from bench import p,records,base
from selection import select
import json,gc
from mlx_lm import load
import mlx.core as mx
def run(path):
 model,t=load('work/qwen4',adapter_path=str(path))
 rows=[]
 for line in (p/'fresh.txt').read_text().splitlines():
  k,n,z,e=line.split('|')
  opt=records['topic.'+k+'.astro']['actions']
  for i,q in enumerate([z,e]):
   assert all(q not in x.read_text() for x in [p/'repair/train.jsonl',p/'data/train.jsonl',base/'topic-data/train.jsonl'])
   picks=[]
   for offset in range(3):
    choices=[opt[(j+offset)%3][i] for j in range(3)]
    picks.append((select(model,t,q,choices,i)+offset)%3)
   rows.append(dict(q=q,target=int(n),picks=picks))
 return dict(hits=sum(v==r['target'] for r in rows for v in r['picks']),stable_correct=sum(all(v==r['target'] for v in r['picks']) for r in rows),rows=rows)
results={}
for d in [base/'adapter',p/'repaired']:
 results[d.name]=run(d)
 gc.collect();mx.clear_cache()
 print(d.name,results[d.name]['hits'],results[d.name]['stable_correct'],flush=True)
(p/'fresh.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
