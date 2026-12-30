from ground import *
def build(q,clues,en,prior='',retry=False):
 msg=marked(q,clues,en,prior,retry)
 return [msg[0],msg[-1]]
if __name__=='__main__':
 d=P/'four';d.mkdir(exist_ok=True)
 rng=random.Random(393)
 for name,lines in [('train',(P/'pairs.txt').read_text().splitlines()[:-4]+(P/'more.txt').read_text().splitlines()),('valid',(P/'pairs.txt').read_text().splitlines()[-4:])]:
  data=[]
  for i,line in enumerate(lines):
   q,a,b,t,y=line.split('|')
   for rotation in range(2):
    c=[dict(source=k,text=v) for k,v in zip(['astro','bazi','tarot'],[a,b,t])]
    if rotation:rng.shuffle(c)
    data.append(dict(messages=build(q,c,i%2)+[dict(role='assistant',content=y)]))
  rng.shuffle(data)
  (d/(name+'.jsonl')).write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in data))
