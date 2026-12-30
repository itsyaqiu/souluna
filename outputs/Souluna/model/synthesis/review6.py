from bench6 import *
import random
rng=random.Random(917)
versions=['fourth','fifth','sixth']
runs=[read('bench6-'+k+'.jsonl') for k in versions]
tot=[[0,0,0] for i in versions]
scores=[]
for i in range(16,28):
 order=rng.sample(range(3),3)
 if i>=min(map(len,runs)):break
 marks=(P/'marks6.txt').read_text().splitlines() if (P/'marks6.txt').exists() else []
 if i-16>=len(marks):
  print(i+1)
  for j in order:print(runs[j][i]['answer'] or '-')
 else:
  row=[None]*3
  for v,m in zip(order,marks[i-16].split()):
   assert m in ['00','01','10','11'] and (runs[v][i]['answer'] or m=='00')
   row[v]=m
   for j,b in enumerate([int(m[0]),int(m[1]),int(m=='11')]):tot[v][j]+=b
  assert None not in row
  scores.append(row)
if len(scores)==12:
 print(tot)
 (P/'scores6.json').write_text(json.dumps(dict(scores=scores,total=tot)))
