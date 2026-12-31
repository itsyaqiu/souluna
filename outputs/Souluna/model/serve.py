"""Loopback-only Souluna server. This process makes no model API requests."""
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from concurrent.futures import ThreadPoolExecutor
import json,re,os,sys
from pathlib import Path
from mlx_lm import load,generate
from mlx_lm.sample_utils import make_sampler
from prompts import prompt
from selection import select
from synthesis.engine import synthesize
from synthesis.translate import translate
from synthesis.bet import bet
import ratings
rules={r['topic']:r for r in map(json.loads,(Path(__file__).parent/'topics.jsonl').read_text().splitlines()) if r['domain']=='astro'}
root=Path(__file__).resolve().parent
base=sys.argv[1] if len(sys.argv)>1 else str(root.parents[2]/'work/qwen4')
worker=ThreadPoolExecutor(max_workers=1)
creative=Path(base).name=='gemma' and (root/'synthesis/fourth/adapters.safetensors').exists()
adapter=root/('synthesis/fourth' if creative else 'adapter')
model,tok=worker.submit(load,base,adapter_path=str(adapter)).result()
if creative:
    for _,module in model.named_modules():
        if hasattr(module,"lora_a"):module.scale *= 0.4
CODE=[root/f for f in ('serve.py','prompts.py','selection.py','ratings.py')]+[root/'synthesis'/f'{n}.py' for n in ('engine','reading','translate','align','focus','ground','history','retrieve','bet')]
stamp=lambda:max(f.stat().st_mtime for f in CODE if f.exists())
STARTED=stamp()
port=int(os.environ.get('PORT',4187))
host='127.0.0.1:'+str(port)
def answer(payload):
    en=payload.get('language')=='English'
    q=payload['question'].strip()[:350]
    facts=payload.get('facts','')[:660]
    if not facts or not q:raise ValueError()
    facts=re.sub(r'<\|.*?\|>','',facts)
    q=re.sub(r'<\|.*?\|>','',q)
    msg=prompt(q,facts,en)
    text=tok.apply_chat_template(msg,tokenize=False,add_generation_prompt=True)
    out=generate(model,tok,prompt=text,max_tokens=175,sampler=make_sampler(temp=0),verbose=False).strip()
    if '<' in out or '>' in out:return ''
    out=re.sub(r'(?:先先|了了|的的)',lambda m:m[0][0],out)
    if not en and re.search('[一-鿿]',out) is None:raise ValueError()
    if en and re.search('[一-鿿]',out):raise ValueError()
    if re.search(r'(.{6,})\1\1|注定|必然会|一定会|保证你|you must break up|you will definitely',out,re.I):raise ValueError()
    if not out.endswith(tuple('。？！.!?」”')):
        out=out[:max([out.rfind(c) for c in '。？！.!?'])+1]
    parts=re.findall(r'[^。！？.!?]+[。！？.!?]+',out)
    parts=list(dict.fromkeys(t.strip() for t in parts))
    out=(' ' if en else '').join(parts[:3])
    out=re.sub('^(先看结论|先讲结论|结论|小建议|建议)[：:] *','',out)
    if re.search('他还会回头|(?:他|她|对方)(?:一定|肯定|可能|还|依然|仍然|其实|心里|很|也)*(?:留恋|想你|爱你|喜欢你|想复合|想和好|后悔|舍不得)|他可能会回头',out):
        return '从这些信息里，没法知道对方心里在想什么。你可以先看看，最近有没有双方主动沟通、一起解决问题的实际行动。'
    if re.search(r'\b(he|she|they) (still |may |might |really )*(love[s]? you|miss(es)? you|want[s]? you back)',out,re.I):
        return 'Only they can tell you how they feel. What have they actually said or done recently?'

    return out.strip()
class Handler(BaseHTTPRequestHandler):
    timeout=15
    def reply(self,value,status=200,kind=''):
        raw=value if isinstance(value,bytes) else json.dumps(value,ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type',kind or ('text/html' if isinstance(value,bytes) else 'application/json')+'; charset=utf-8')
        self.send_header('Content-Length',str(len(raw)))
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Frame-Options','DENY')
        self.end_headers()
        self.wfile.write(raw)
    def do_GET(self):
        if self.headers.get('Host')!=host:return self.reply({},403)
        if self.path in ('/','/index.html'):return self.reply((root.parent/'index.html').read_bytes())
        if self.path=='/library.js':return self.reply((root.parent/'library.js').read_bytes(),kind='text/javascript; charset=utf-8')
        if self.path=='/status':return self.reply(dict(model=True,local=True,synthesis=creative,version=4 if creative else 1,reading=creative,ratings=True,stale=stamp()>STARTED))
        if self.path=='/ratings':return self.reply(ratings.listing())
        self.reply({},404)
    def do_POST(self):
        if self.path not in ('/ask','/rate') or self.headers.get('Host')!=host or self.headers.get('Origin')!='http://'+host or self.headers.get('Content-Type')!='application/json':return self.reply({},403)
        try:
            n=int(self.headers['Content-Length'])
            if not 0<n<=65536:return self.reply({},413)
            data=json.loads(self.rfile.read(n))
            if self.path=='/rate':return self.reply(ratings.handle(data))
            if 'translate' in data:
                if not creative:return self.reply({},409)
                return self.reply(worker.submit(translate,model,tok,data).result(timeout=65))
            if 'bet' in data:
                if not creative:return self.reply({},409)
                return self.reply(worker.submit(bet,model,tok,data).result(timeout=65))
            if 'clues' in data:
                if not creative:return self.reply({},409)
                return self.reply(worker.submit(synthesize,model,tok,data).result(timeout=65))
            if 'choices' in data:
                en=data.get('language')=='English'
                q=re.sub(r'<\|.*?\|>','',data['question'][:350])
                choices=[]
                for x in data['choices'][:7]:
                    options=[v[int(en)] for v in rules[x['key']]['actions']]
                    if options!=x['options']:raise ValueError()
                    choices.append(worker.submit(select,model,tok,q,options,en).result(timeout=15))
                return self.reply({'choices':choices})
            self.reply({'answer':worker.submit(answer,data).result(timeout=60)})
        except Exception:self.reply({},422)
    def log_message(self,*args):pass
if __name__=='__main__':
    print('Souluna on http://'+host,flush=True)
    ThreadingHTTPServer(('127.0.0.1',port),Handler).serve_forever()
