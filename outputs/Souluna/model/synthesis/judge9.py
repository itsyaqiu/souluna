"""Blind review. judge9.py pack results.jsonl A B out.txt key.json   then   judge9.py score votes.txt key.json"""
import json,random,sys
from collections import Counter
if sys.argv[1]=='pack':
 rows=[json.loads(l) for l in open(sys.argv[2])];a,b=sys.argv[3:5];rng=random.Random(2026);key={};text=[]
 A=[r for r in rows if r['model']==a];B=[r for r in rows if r['model']==b];assert len(A)==len(B)
 for i,(x,y) in enumerate(zip(A,B)):
  assert x['q']==y['q'];flip=rng.random()<.5;p,q=(y,x) if flip else (x,y);key[i]=[p['model'],q['model']]
  show=lambda r:r['answer'] or '(no answer shown: blocked by checks)'
  text.append(f"#{i}\nCONTEXT: {x.get('context','')}\nQUESTION: {x['q']}\nONE: {show(p)}\nTWO: {show(q)}\n")
 open(sys.argv[5],'w').write('\n'.join(text));json.dump(key,open(sys.argv[6],'w'));print(len(text))
else:
 key=json.load(open(sys.argv[3]));c=Counter();bad=Counter()
 for l in open(sys.argv[2]):
  if '|' not in l:continue
  i,win,e1,e2=[x.strip() for x in l.split('|')[:4]];one,two=key[i.lstrip('#')]
  c[{'1':one,'2':two}.get(win,'tie')]+=1;bad[one]+=e1=='y';bad[two]+=e2=='y'
 print('wins',dict(c),'serious errors',dict(bad))
