import random,json
from pathlib import Path
P=Path(__file__).parent
def prompt(q,clues,en,prior=''):
 system=('Answer in plain English in 3–4 sentences. Start with the actual constraint without a citation. Connect the exact card theme with a specific chart theme in one explanation when both exist. Quote short exact phrases from distinct sources in “ ” without numbers. Use only supplied clues. Show how the card changes one practical action. Respect consent. Never predict outcomes or guess feelings.' if en else '用通俗中文写三四句。第一句回应现实限制，不加引用。把具体牌意和命盘特点放在一起解释，有两类资料就各摘一处原文用「」括起，不写编号。只引用给出的线索。给出与这张牌直接相关的具体行动。尊重本人意愿，不预测结果，不揣测他人。')
 text=(prior+'\n' if prior else '')+q+'\n'+'\n'.join(clues)
 return [dict(role='system',content=system),dict(role='user',content=text)]
if __name__=='__main__':
 d=P/'grounded';d.mkdir(exist_ok=True)
 r=random.Random(43)
 for split,lines in [('train',(P/'pairs.txt').read_text().splitlines()[:-4]),('valid',(P/'pairs.txt').read_text().splitlines()[-4:])]:
  data=[]
  for i,line in enumerate(lines):
   q,a,b,t,y=line.split('|');en=i%2
   for j in range(2):
    c=list(zip(['Chart','BaZi','Tarot'] if en else ['星盘','八字','牌面'],[a,b,t]))
    if j:r.shuffle(c)
    data.append(dict(messages=prompt(q,[k+' · '+v for k,v in c],en)+[dict(role='assistant',content=y)]))
  r.shuffle(data)
  (d/(split+'.jsonl')).write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in data))

def marked(q,clues,en,prior='',retry=False):
 def line(c):
  s=c['text']
  name={'astro':'Chart','bazi':'BaZi','tarot':'Tarot'} if en else {'astro':'星盘','bazi':'八字','tarot':'牌面'}
  prefix=name[c['source']]
  s=s.removeprefix(prefix+' · ')
  part=s.split(' · ')[-1]
  part=part.split('，')[-1].split(', ')[-1]
  part=part.split(' suggests ')[-1].split(' links ')[-1].split(' connects ')[-1].split(' can suggest ')[-1].split(' can symbolize ')[-1]
  return prefix+' · '+s[:-len(part)]+('“'+part+'”' if en else '「'+part+'」')
 msgs=prompt(q,[line(c) for c in clues],en,prior)
 demo=(P/'pairs.txt').read_text().splitlines()[(4 if retry else 16)+int(en)].split('|')
 example=prompt(demo[0],demo[1:-1],en)
 msgs[-1]['content']+=('\nOnly answer this situation: ' if en else '\n只回答这一件事：')+prior+' '+q
 msgs[-1]['content']+=('\nCopy two marked expressions exactly, including the card theme if available. Make the final step specific to that theme. No example facts.' if en else '\n照抄两个带引号的短语，保留引号，有牌就必须用牌的短语。最后的行动要具体体现这张牌的特点。不要照搬示例内容。')
 return [msgs[0],example[1],dict(role='assistant',content=demo[-1]),msgs[1]]
