from fourth import build,P
from align import bind
import json,random,re
src=P.parents[1]/'src'
db=json.loads((src/'db.json').read_text())
topics=json.loads((src/'topics.json').read_text())
cards={x['title']:x for x in db[:78]}
gods={r['id']:r for r in db}
areas=['自主选择|choices','个人收入|personal income','日常沟通|communication','家庭住处|home','创作和恋爱|creativity and dating','日常安排|daily routines','合作关系|partnerships','共同开销|shared expenses','远行与深造|travel and study','事业发展|career','朋友和社群|network','幕后准备与休息|private preparation and rest']
meanings=['同伴|peers','协作|collaboration','自我表达|creative expression','表达意见|expressing opinions','不固定收入|variable income','稳定进账|regular income','压力与挑战|pressure and challenges','责任和规则|duties and rules','自主学习|independent learning','学习支持|study support']
folder=P/'new-topics';folder.mkdir(exist_ok=True)
lines=(P/'new-cases.txt').read_text().splitlines()
assert len(lines)==48
train=[];valid=[];index=[]
for i in range(16):
 k,h,j,g,card=lines[3*i].split('|')
 h,j,g=map(int,(h,j,g))
 row=next(x for x in topics if x['id']==f'topic.{k}.astro')
 assert h==row['houses'][0] and g in row['gods']
 god=gods[f'bazi.{23+g:03}']
 c=cards[card];hold=i%4==3
 for lang in (0,1):
  q,a=lines[3*i+lang+1].split('|')
  tag='_en' if lang else ''
  area=areas[j-1].split('|')[lang]
  astro=(f'House {h} ruler in house {j}, ' if lang else f'{h}宫主落{j}宫，')+area
  bazi=god['title'+tag]+(', ' if lang else '，')+meanings[g].split('|')[lang]
  tarot=c['title'+tag]+(' upright · ' if lang else '正位 · ')+c['upright'+tag]
  clues=[dict(source=s,text=v) for s,v in zip(['astro','bazi','tarot'],[astro,bazi,tarot])]
  checked,ids=bind(a,clues,bool(lang))
  assert len(ids)>=2 and 3 in ids and checked.count('[')==2,(q,checked)
  index.append(dict(topic=k,language='en' if lang else 'zh',split='valid' if hold else 'train',question=q,clues=clues,answer=checked))
  for r in range(1 if hold else 2):
   c2=clues[r:]+clues[:r]
   (valid if hold else train).append(dict(messages=build(q,c2,bool(lang))+[dict(role='assistant',content=a)]))
def dump(f,ls):
 (folder/f).write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in ls))
random.Random(825).shuffle(train)
dump('train.jsonl',train);dump('valid.jsonl',valid);dump('examples.jsonl',index)
dump('rag.jsonl',[x for x in topics if x['topic'] in ('academics','family','friends','growth')])
print(len(train),len(valid),len(index))
import html
escape=html.escape
titles=['学业 · Academics','家庭 · Family','人际关系 · Social life','个人成长 · Personal growth']
page="""<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>灵犀 · 中英文训练样本</title>
<style>body{max-width:1000px;margin:36px auto;padding:0 18px;color:#182b68;background:#fffdf5;font:16px/1.7 system-ui}h1,h2{font-family:Georgia,"Songti SC",serif}h2{border-bottom:2px solid #f2ca76}article{display:grid;grid-template-columns:1fr 1fr;gap:24px;background:white;border:1px solid #dadeef;border-radius:14px;padding:18px;margin-bottom:16px}small{color:#485e89}aside{font-size:14px;background:#f2f6ff;padding:10px}p{margin:8px 0}h3{font-size:17px}nav a{display:inline-block;padding:5px 10px;color:#213fb0}@media(max-width:680px){article{grid-template-columns:1fr}}</style>
<small>SOULUNA　 /　 TRAINING DATA</small><h1>四个新主题的双语训练样本</h1><p>每组左右对照，编号只对应本题的虚构线索。以下是人工编写的目标回答，不是模型实测输出。每个主题的最后一组只用于验证。</p>"""
page+='<nav>'+''.join(f'<a href="#t{i}">{v}</a>' for i,v in enumerate(titles))+'</nav>'
for i in range(16):
 if not i%4:page+=f'<h2 id="t{i//4}">{titles[i//4]}</h2>'
 page+='<article>'
 for x in index[2*i:2*i+2]:
  page+=f"""<section lang="{x['language']}"><small>{i+1:02}　{('训练 · Train' if x['split']=='train' else '验证 · Validation')}</small><h3>{escape(x['question'])}</h3><aside>"""+'<br>'.join(f"[{n}] {escape(c['text'])}" for n,c in enumerate(x['clues'],1))+'</aside><p>'+escape(x['answer'])+'</p></section>'
 page+='</article>'
(folder/'examples.html').write_text(page+'</html>')
