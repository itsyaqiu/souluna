from bench5 import *
from fourth import build
from align import bind
from focus_v4 import focus
from engine import review
import random
(P/'seven').mkdir(exist_ok=True)
data={'train':[],'valid':[]}
rng=random.Random(77)
lines=(P/'cases7.txt').read_text().splitlines()
for n in range(20):
 vals=lines[3*n].split('|')
 kinds=['astro','bazi','tarot'] if n>=8 and n not in [16,17] else ['astro' if n in (0,1,2,16) else 'tarot' if n in (6,7) else 'bazi']
 for i in range(2):
  q,a=lines[3*n+1+i].split('|')
  assert not any(x['question']==q for x in read('bench7.jsonl'))
  clues=[dict(source=k,text=vals[2*j+i]) for j,k in enumerate(kinds)]
  ans,ids=bind(a,clues,i)
  assert len(ids)==len(clues) and not review(ans,clues,i),(n,ans,review(ans,clues,i))
  split='train' if n<16 else 'valid'
  for j in range(2 if n<16 and len(clues)>1 else 1):
   c=clues[j:]+clues[:j]
   m=build(q,c,i)
   if not j:
    f=focus(m,q,'',c,i,False,0)
    m=[f[0],f[-1]]
   data[split].append(dict(messages=m+[dict(role='assistant',content=a)]))
for k,v in data.items():
 rng.shuffle(v)
 print(k,len(v))
 write('seven/'+k+'.jsonl',v)
