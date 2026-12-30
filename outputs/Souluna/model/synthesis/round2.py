from engine import *
import random
d=P/'extra';d.mkdir(exist_ok=True)
rng=random.Random(331)
tr=list(map(json.loads,(P/'data/train.jsonl').read_text().splitlines()))
for i,line in enumerate((P/'contrast.txt').read_text().splitlines()):
 q,ev,a,*prev=line.split('|')
 clues=ev.split('~')
 for shift in range(2):
  ans=re.sub(r'\[(\d+)\]',lambda m:'['+str((int(m[1])-1-shift)%len(clues)+1)+']',a)
  tr.append(dict(messages=messages(q,clues[shift:]+clues[:shift],i%2,*prev)+[dict(role='assistant',content=ans)]))
rng.shuffle(tr)
(d/'train.jsonl').write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in tr))
(d/'valid.jsonl').write_bytes((P/'data/valid.jsonl').read_bytes())
print(len(tr))
