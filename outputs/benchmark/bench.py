import sys,json,time,re,os
from pathlib import Path
p=Path(__file__).resolve().parent
base=p.parent/'Souluna/model'
sys.path.insert(0,str(base))
from prompts import prompt
records={v['id']:v for v in map(json.loads,(base/'topics.jsonl').read_text().splitlines())}
cases=[]
for line in (p/'questions.txt').read_text().splitlines():
 k,d,z,a,e,b=line.split('|')
 r=records['topic.'+k+'.'+d]
 for i,(q,f) in enumerate([(z,a),(e,b)]):
  extra=r['reason'][i]
  if k=='move':extra=['宝剑六可象征过渡，星币四可提示守住资源。','Six of Swords can suggest transition and Four of Pentacles holding on to resources.'][i]
  if k=='love':extra=['圣杯六可象征怀旧，宝剑皇后提示清楚交流和界限。','Six of Cups can suggest nostalgia and Queen of Swords clarity and boundaries.'][i]
  if k=='money':extra=['二宫看个人资源，八宫涉及共有资金，偏财可联想非固定收入，星币三可象征协作。','House two concerns personal resources, eight shared funds, Indirect Wealth variable income and Three of Pentacles teamwork.'][i]
  m=prompt(q,f+['\n参考含义：','\nSymbol guide: '][i]+extra,i)
  m[0]['content']+=[' 请点明具体依据，区分已有信息和猜测。',' Cite specific clues and distinguish evidence from guesses.'][i]
  cases.append(dict(id=k+['-zh','-en'][i],messages=m))
if __name__=='__main__':
 from mlx_lm import load,generate
 from mlx_lm.sample_utils import make_sampler
 name=sys.argv[1]
 adapter={'qwen':str(base/'adapter'),'new':str(p/'selected'),'fix':str(p/'repaired')}.get(name)
 model,t=load('work/'+('qwen4' if adapter else name),adapter_path=adapter)
 file=Path('work')/(name+'-runs.jsonl')
 done={json.loads(l)['id'] for l in file.read_text().splitlines()} if file.exists() else set()
 for row in cases:
  if row['id'] in done:continue
  start=time.monotonic()
  s=t.apply_chat_template(row['messages'],add_generation_prompt=True,tokenize=False,reasoning_effort='low',enable_thinking=False)
  a=generate(model,t,prompt=s,max_tokens=768 if name=='gpt' else 300,sampler=make_sampler(temp=0),verbose=False)
  if name=='gpt':
   if 'final<|message|>' not in a:
    raise ValueError('No final channel. Check tokenizer and budget')
   a=a.split('final<|message|>')[-1]
  if name=='gemma' and '<channel|>' in a:a=a.split('<channel|>')[-1]
  a=a.strip()
  assert a and '<|channel|>' not in a and '<|channel>' not in a
  with file.open('a') as out:print(json.dumps(dict(id=row['id'],answer=a,seconds=round(time.monotonic()-start,2)),ensure_ascii=False),file=out)
  print(row['id'],len(a),flush=True)
