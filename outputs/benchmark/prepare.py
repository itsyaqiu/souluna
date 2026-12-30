from bench import p,prompt,cases,base
from collections import Counter
import random,json
train=[];valid=[];rng=random.Random(293)
counts=Counter()
def add(k,msg,a):
 target=valid if counts[k]>=6 else train
 target.append({'messages':msg+[dict(role='assistant',content=a)]})
 counts[k]+=1
for l in (p/'cases.txt').read_text().splitlines():
 k,z,f,a,e,g,b=l.split('|')
 for i,(q,x,y) in enumerate([(z,f,a),(e,g,b)]):add(k,prompt(q,x,i),y)
for l in (p/'dialogues.txt').read_text().splitlines():
 r=l.split('|')
 assert len(r)==10
 for i in range(2):
  q,f,a,u,b=r[i*5:i*5+5]
  add('follow',prompt(q,f,i)+[dict(role='assistant',content=a),dict(role='user',content=u)],b)
print(counts,len(train),len(valid))
assert len(train)==48 and len(valid)==16
prior=[x for x in map(json.loads,(base/'topic-data/train.jsonl').read_text().splitlines()) if x['messages'][-1]['content'] in ('A','B','C')]
for en in (False,True):
 train.extend(rng.sample([x for x in prior if x['messages'][0]['content'].startswith('Select')==en],8))
folder=p/'data';folder.mkdir(exist_ok=True)
for name,rows in [('train',train),('valid',valid)]:
 rng.shuffle(rows)
 (folder/(name+'.jsonl')).write_text(''.join(json.dumps(r,ensure_ascii=False)+'\n' for r in rows))
def questions(rows):return {r['messages'][1]['content'].splitlines()[0] for r in rows}
assert not (questions(train)&(questions(valid)|questions(cases)))
