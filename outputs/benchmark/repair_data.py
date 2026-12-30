from bench import p,prompt,records,base
from topics import choose
import json,random
d=p/'repair'
rng=random.Random(914)
rows=[]
test={x['q'] for x in json.loads((base/'route-eval.json').read_text())}
for line in (d/'variants.txt').read_text().splitlines():
 k,*qs=line.split('|')
 record=records['topic.'+k+'.astro']
 assert len(qs)==6
 for i,q in enumerate(qs):
  assert q not in test
  for shift in [0,1,2]:
   perm=[(j+shift)%3 for j in range(3)]
   opts=[record['actions'][j][i%2] for j in perm]
   rows.append({'messages':choose(q,opts,i%2)+[dict(role='assistant',content='ABC'[perm.index(i//2)])]})
for line in (d/'fixes.txt').read_text().splitlines():
 z,f,a,e,g,b=line.split('|')
 for i,(q,x,y) in enumerate([(z,f,a),(e,g,b)]):rows.append(dict(messages=prompt(q,x,i)+[dict(role='assistant',content=y)]))
rng.shuffle(rows)
assert len(rows)==138
(d/'train.jsonl').write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in rows))
(d/'valid.jsonl').write_text((p/'data/valid.jsonl').read_text())
