from pathlib import Path
import json,random
from prompts import prompt
p=Path(__file__).parent
domains=['astro','bazi','tarot']
def choose(q,labels,en):
 return [{'role':'system','content':('Select the most relevant next step. Return only A, B or C.' if en else '选出最切合问题的下一步。只回答 A、B 或 C。')},{'role':'user','content':q+'\n'+'\n'.join(a+'. '+b for a,b in zip('ABC',labels))}]
if __name__=='__main__':
 rng=random.Random(72)
 lines=[x.split('|') for x in (p/'topics.txt').read_text().splitlines() if x]; assert len(lines)==63
 rows=[];samples={'train':[],'valid':[],'test':[]}
 for i in range(7):
  h,*r=lines[i*9:i*9+9];key,z,e,houses,bodies,gods=h
  for j,d in enumerate(domains):
   ref=[['A3','A4','A6','A7'],['B3','B4','B5'],['T']][j]+['P']
   rows.append(dict(id='topic.'+key+'.'+d,domain=d,topic=key,category='专题解读',title=z+' · '+['星盘','八字','塔罗'][j],title_en=e+' · '+['Astrology','BaZi','Tarot'][j],aliases=[z],aliases_en=[e],text=z+'｜'+r[j][0]+r[3][0]+r[4][0],text_en=e+' | '+r[j][1]+' '+r[3][1]+' '+r[4][1],refs=ref,reason=r[j],limit=r[3],missing=r[4],houses=list(map(int,houses.split())),planets=bodies.split(),gods=list(map(int,gods.split())),actions=[x[2:] for x in r[5:]],questions=[x[:2] for x in r[5:]]))
  for n,x in enumerate(r[5:]):
   rows.append(dict(id=f'guide.{key}.{n}',topic=key,domain='dialogue',category='专题追问',title=x[0],title_en=x[1],text=x[0]+'｜'+r[3][0]+x[2],text_en=x[1]+' | '+r[3][1]+' '+x[3],refs=['P'],aliases=[z],aliases_en=[e]))
   for lang in [0,1]:
    for j,d in enumerate(domains):
     f=r[j][lang]+' '+r[4][lang]
     ans=r[3][lang]+' '+r[j][lang]+' '+x[lang+2]
     names=[['星盘','八字','塔罗'],['Astrology','BaZi','Tarot']][lang]
     m=prompt(names[j]+' · '+x[lang],f,bool(lang))
     samples['train'].append({'messages':m+[{'role':'assistant','content':ans}]})
    for v in range(2):
     perm=[0,1,2];rng.shuffle(perm)
     samples['train'].append({'messages':choose(x[lang],[r[k+5][lang+2] for k in perm],bool(lang))+[{'role':'assistant','content':'ABC'[perm.index(n)]}]})
 for s in ['valid','test']:
  for i,x in enumerate((p/(s+'_topics.txt')).read_text().splitlines()):
   k,q,f,a,eng=x.split('|')
   assert k in {r['topic'] for r in rows}
   samples[s].append(dict(messages=prompt(q,f,eng=='en')+[dict(role='assistant',content=a)]))
 # Prior examples help retain explanations outside the seven topics.
 samples['train']+=rng.sample([json.loads(x) for x in (p/'data/train.jsonl').read_text().splitlines()],30)
 folder=p/'topic-data';folder.mkdir(exist_ok=True)
 for s,ls in samples.items():
  rng.shuffle(ls);(folder/(s+'.jsonl')).write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in ls));print(s,len(ls))
 for a,b in [('train','test'),('train','valid'),('test','valid')]:
  assert not set(x['messages'][1]['content'] for x in samples[a])&set(x['messages'][1]['content'] for x in samples[b])
 (p/'../src/topics.json').write_text(json.dumps(rows,ensure_ascii=False,indent=1))
 (p/'topics.jsonl').write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in rows))
