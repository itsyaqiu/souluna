from bench import p,base
import json
from mlx_lm import load
import mlx.core as mx,mlx.nn as nn
from selection import select
path=p/'selected'
items=[x for x in map(json.loads,(base/'topics.jsonl').read_text().splitlines()) if x['id'].endswith('.astro')]
questions=[x for x in json.loads((base/'route-eval.json').read_text()) if x['model']=='adapter']
def run(lora):
 model,t=load('work/qwen4',adapter_path=str(lora));model.eval()
 def loss(file):
  total=0;n=0
  for v in map(json.loads,file.read_text().splitlines()):
   m=v['messages'];pri=t.apply_chat_template(m[:-1],add_generation_prompt=True,tokenize=True);ids=t.apply_chat_template(m,tokenize=True)
   assert pri==ids[:len(pri)]
   x=mx.array(ids); logit=model(x[None,:-1])[0,len(pri)-1:].astype(mx.float32)
   total+=nn.losses.cross_entropy(logit,x[len(pri):],reduction='sum').item();n+=len(ids)-len(pri)
  return total/n
 results=[]
 for i,x in enumerate(questions):
  actions=next(r['actions'] for r in items if r['topic']==x['key'])
  results.append(select(model,t,x['q'],[v[i%2] for v in actions],bool(i%2)))
 return dict(route=sum(v==q['target'] for v,q in zip(results,questions)),old_test=loss(base/'topic-data/test.jsonl'),validation=loss(p/'data/valid.jsonl'),choices=results)
scores={d.name:run(d) for d in [base/'adapter',path]}
print(scores);(p/'checks.json').write_text(json.dumps(scores,indent=2))
