from bench5 import *
from fourth import build
from align import bind
from focus_v4 import focus
import random
folder=P/'six';folder.mkdir(exist_ok=True)
rng=random.Random(343)
lines=(P/'cases6.txt').read_text().splitlines()
out={'train':[],'valid':[]}
cases=read('bench6.jsonl')
for n,line in enumerate(lines):
 en=n%2
 if en:q,a=line.split('|')
 else:k,q,a=line.split('|')
 data=cases[int(k)+en]['data']
 assert all(q!=t['question'] for t in cases)
 c=data['clues']
 assert bind(a,c,en)[1] in ({1,3},{2,3}),(n,bind(a,c,en))
 split='train' if n<24 else 'valid'
 for i in range(3 if split=='train' else 1):
  clues=c[i:]+c[:i]
  question=q if i==1 else q+'\n'+data['question'].split('\n')[1]
  msg=build(question,clues,en)
  if i!=1:msg=focus(msg,question,'',clues,en,False,0)[::1];msg=[msg[0],msg[-1]]
  out[split].append(dict(messages=msg+[dict(role='assistant',content=a)]))
for s,rows in out.items():
 rng.shuffle(rows)
 write('six/'+s+'.jsonl',rows)
 print(s,len(rows),max(len(x['messages'][1]['content']) for x in rows))
