"""Round 8 data. Prompts come from the live engine, and every target must pass its checks."""
import json,random,re
from pathlib import Path
import engine
P=Path(__file__).resolve().parent;R=P.parents[1]/'src'
by={x['id']:x for f in ('db.json','topics.json') for x in json.loads((R/f).read_text())}
cards={x['title']:x for k,x in by.items() if re.fullmatch(r'tarot\.\d{3}',k)}
S='甲乙丙丁戊己庚辛壬癸';GODS='比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印'.split()
POS={'现状':'Situation','阻碍':'Obstacle','建议':'Advice','资源':'Resource','核心':'Focus'}
# Same wording as collect() in src/synthesis.js.
AREAS=(['自主选择','个人收入','日常沟通','家庭住处','创作和恋爱','工作日程','伴侣与合作','共同开销','远行与深造','事业发展','朋友和社群','幕后准备与休息'],['choices','personal income','communication','home','creativity and dating','daily work','partnerships','shared expenses','travel and study','career','network','private preparation and rest'])
CHANGE={'academics':(2,'日常学习','everyday learning'),'family':(5,'日常分工','daily responsibilities'),'friends':(6,'一对一合作','one-to-one cooperation'),'growth':(5,'日常习惯','daily habits')}
MEAN=(['同伴','协作','自我表达','表达意见','不固定收入','稳定进账','压力与挑战','责任和规则','自主学习','学习支持'],['peers','collaboration','creative expression','expressing opinions','variable income','regular income','pressure and challenges','duties and rules','independent learning','study support'])
def name(i,en):return by[i]['title_en' if en else 'title']
def clues(spec,en):
 spec,_,topic=spec.partition('@');a,b,t=(spec.split('|')+['',''])[:3];out=[]
 areas=list(AREAS[en])
 if topic:areas[CHANGE[topic][0]]=CHANGE[topic][1+en]
 if a:
  n,star,h=re.fullmatch(r'(\d+)(\D+)(\d+)',a).groups();n,h=int(n),int(h)
  s=next(x for k,x in by.items() if re.fullmatch(r'astro\.0(1[3-9]|2[0-2])',k) and x['title']==star)
  link=areas[n-1] if n==h else areas[n-1]+[('与'),' and '][en]+areas[h-1]
  out.append(dict(source='astro',text=f"Chart · House {n} ruler {s['title_en']} in house {h}, {link}" if en else f"星盘 · {n}宫主{star}落{h}宫，{link}{'是重点' if n==h else '相关'}"))
 if b:
  d=S.index(b[0]);dm=name('bazi.%03d'%(d+1),en);r=b[1:]
  if r.startswith('日支'):x=['日支%s，只能参考本人的相处体验','Day branch %s, only the user’s own relationship experience'][en]%(r[2] if not en else 'Zi Chou Yin Mao Chen Si Wu Wei Shen You Xu Hai'.split()['子丑寅卯辰巳午未申酉戌亥'.index(r[2])])
  elif r=='驿马+':x=['驿马出现，换环境也可能只是搬家或换岗','Traveling Horse present, change may be local'][en]
  elif r=='驿马-':x=['年支和日支查驿马均未见，不排除变动','No Traveling Horse found, change is still possible'][en]
  else:
   g=GODS.index(r);god=name('bazi.%03d'%(23+g),en);stem=S[((d//2+g//2)%5)*2+((d+g)%2)]
   x=f'Day Master {dm}, visible {god}, {MEAN[1][g]}' if en else f'日主{dm}，天干{stem}为{god}，{MEAN[0][g]}'
  out.append(dict(source='bazi',text=['八字 · ','BaZi · '][en]+x))
 if t:
  pos,c=t.split(' ');up=c[-1]=='+';c=cards[c[:-1]]
  out.append(dict(source='tarot',text=f"Tarot · {POS[pos]} · {c['title_en']} {'upright' if up else 'reversed'} · {c['upright_en' if up else 'reversed_en']}" if en else f"牌面 · {pos} · {c['title']} {'正位' if up else '逆位'} · {c['upright' if up else 'reversed']}"))
 return out,topic
def parse(path):
 for g,block in enumerate((P/path).read_text().strip().split('\n\n')):
  spec,*lines=block.split('\n')
  for l in lines:
   en=int(l[0]=='E');talk,_,answer=l[3:].partition(' || ');turns=[x.strip() for x in talk.split(' | ')]
   assert len(turns)%2 and l[:3] in('Z: ','E: '),l
   c,topic=clues(spec,en);q=turns[-1]
   if topic:
    x=by['topic.'+topic+'.astro'];q+=['\n参考角度（非个人事实）：','\nReflection prompts (not personal facts): '][en]+x['missing'][en]+' '+x['limit'][en]
   yield g,en,dict(question=q,language=['中文','English'][en],clues=c,history=[dict(q=a,a=b) for a,b in zip(turns[::2],turns[1::2])]),answer.strip()
def capture(data,answer):
 seen=[];real=engine.infer
 engine.infer=lambda m,t,msgs:seen.append(msgs) or answer
 try:r=engine.synthesize(None,None,data)
 finally:engine.infer=real
 return seen,r
if __name__=='__main__':
 rows={'train':[],'valid':[]};bad=[]
 old={json.loads(l)['question'] for f in ('bench5.jsonl','bench6.jsonl','bench7.jsonl') for l in (P/f).read_text().splitlines()}
 old|={x[k] for x in json.loads((P/'dialogue-bench.json').read_text()) for k in('q1','q2')}
 test=[d for *_,d,_ in parse('cases8-test.txt')];old|={d['question'] for d in test}|{h['q'] for d in test for h in d['history']}
 topics={}
 for g,en,d,a in parse('cases8.txt'):
  assert not ({d['question']}|{h['q'] for h in d['history']})&old,d['question']
  seen,r=capture(d,a)
  if len(seen)!=1 or not r['answer']:bad.append((d['question'],r.get('reason'),a));continue
  # Keep a first question and its follow-up in the same split.
  key=(d['history'] or [dict(q=d['question'].split('\n')[0])])[0]['q'];key=topics.setdefault((en,key),sum(k[0]==en for k in topics))
  rows['valid' if key%9==4 else 'train'].append(dict(messages=seen[0]+[dict(role='assistant',content=a)]))
 for b in bad:print('REJECTED',*b,sep=' | ')
 assert not bad,len(bad)
 (P/'eight').mkdir(exist_ok=True)
 for k,v in rows.items():
  random.Random(88).shuffle(v);print(k,len(v))
  (P/'eight'/(k+'.jsonl')).write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in v))
