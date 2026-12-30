from engine import *
from urllib.request import urlopen,Request
base='http://127.0.0.1:4188'
types=['abt','abt','abt','abt','at','ab','at','abt']
with (P/'live3.jsonl').open('w') as f:
 for i,row in enumerate(json.loads((P/'holdout.json').read_text())):
  q,clues,en,*prev=row
  payload=dict(language='English' if en else '中文',question=q,prior=' '.join(prev),clues=[dict(source={'a':'astro','b':'bazi','t':'tarot'}[c],text=x) for c,x in zip(types[i],clues)])
  res=json.load(urlopen(Request(base+'/ask',data=json.dumps(payload).encode(),headers={'Origin':base,'Content-Type':'application/json'}),timeout=65))
  print(json.dumps(dict(i=i,**res),ensure_ascii=False),file=f,flush=True)
