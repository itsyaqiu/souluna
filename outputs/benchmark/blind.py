from bench import cases,p
import random,json,sys
from pathlib import Path
label=sys.argv[1]
models=['qwen','gemma','gpt'] if label=='base' else ['qwen','fix' if label=='repair' else 'new']
def read(n):
 d={r['id']:r['answer'] for r in map(json.loads,Path('work/'+n+'-runs.jsonl').read_text().splitlines())}
 assert len(d)==len(cases)
 return d
pool={n:read(n) for n in models}
dest=p/(label+'-blind.json')
assert not dest.exists()
rng=random.SystemRandom()
key={};data=[]
for c in cases:
 rng.shuffle(models)
 for model in models:
  id=label+str(len(data)+1).zfill(2)
  key[id]=model
  data.append(dict(code=id,case=c['id'],answer=pool[model][c['id']]))
(p/(label+'-key.json')).write_text(json.dumps(key,indent=2))
dest.write_text(json.dumps(data,ensure_ascii=False,indent=2))
for d in data:print(d['code'],d['case'],d['answer'].replace('\n',' '))
