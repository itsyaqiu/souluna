"""Compare adapters on held-out questions. From the project root:
python bench8.py out.jsonl fourth eighth   (names are folders with adapters.safetensors)"""
import json,re,sys,time
from pathlib import Path
import engine
from history import stale
from build8 import parse
from dialogue_bench import payload
P=Path(__file__).resolve().parent
angles=json.loads((P/'angles.json').read_text())
norm=lambda s:re.sub(r'[\s？?。，,、.「」“”"]','',s).lower()
def cases():
 for *_,d,_ in parse('cases8-test.txt'):yield 'new',d,None
 for *_,d,_ in parse('cases9-test.txt'):yield 'test9',d,None
 for l in (P/'bench7.jsonl').read_text().splitlines():yield 'round7',json.loads(l)['data'],None
 for c in json.loads((P/'dialogue-bench.json').read_text()):yield 'followup',payload(c,'new'),c['again']
def score(d,r,raws,again):
 a=r['answer'];past=d.get('history') or []
 return dict(ok=bool(a),first=bool(a) and len(raws)==1,ask=bool(re.search(r'[?？]["”」]?(\[\d+\])*$',(a or raws[-1]).strip())),again=bool(again and re.search(again,a or raws[-1],re.I)),repeat=bool(stale(a,past)),copied=any(norm(z) in norm(a) for x in angles for z in x[2:4]))
if __name__=='__main__':
 from mlx_lm import load
 out=open(sys.argv[1],'w');names=sys.argv[2:]
 model,t=load(str(P.parents[3]/'work/gemma'),adapter_path=str(P/names[0]))
 for _,m in model.named_modules():
  if hasattr(m,'lora_a'):m.scale=8.0
 rows=[]
 for n in names:
  model.load_weights(str(P/n/'adapters.safetensors'),strict=False);start=time.time()
  for i,(kind,d,again) in enumerate(cases()):
   raws=[];real=engine.infer
   engine.infer=lambda *a:raws.append(real(*a)) or raws[-1]
   try:r=engine.synthesize(model,t,d)
   finally:engine.infer=real
   rows.append(dict(model=n,n=i,kind=kind,context=' / '.join([h['q']+' -> '+h['a'] for h in d.get('history') or []]+[c['text'] for c in d['clues']]),q=d['question'].split('\n')[0],answer=r['answer'],reason=r.get('reason',''),raw=raws[-1],**score(d,r,raws,again)))
   print(json.dumps(rows[-1],ensure_ascii=False),file=out,flush=True)
  for kind in ('new','test9','round7','followup'):
   x=[r for r in rows if r['model']==n and r['kind']==kind]
   print(n,kind,len(x),{k:sum(r[k] for r in x) for k in('ok','first','ask','again','repeat','copied')},flush=True)
  print(n,'seconds',round(time.time()-start),flush=True)
