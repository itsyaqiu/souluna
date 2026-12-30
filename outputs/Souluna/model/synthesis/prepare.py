from engine import *
import random
rng=random.Random(218)
tr=[];va=[]
lines=(P/'examples.txt').read_text().splitlines()
for i,l in enumerate(lines):
 q,ev,a,*prev=l.split('|')
 clues=ev.split('~')
 assert set(map(int,re.findall(r'\[(\d+)\]',a)))==set(range(1,len(clues)+1))
 valid=i in [18,19,26,27]
 for shift in range(1 if valid else 2):
  facts=clues[shift:]+clues[:shift]
  ans=re.sub(r'\[(\d+)\]',lambda m:'['+str((int(m[1])-1-shift)%len(clues)+1)+']',a)
  (va if valid else tr).append(dict(messages=messages(q,facts,i%2,*prev)+[dict(role='assistant',content=ans)]))
for name,items in [('train',tr),('valid',va)]:
 rng.shuffle(items)
 (P/'data'/f'{name}.jsonl').write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in items))
 print(name,len(items))
