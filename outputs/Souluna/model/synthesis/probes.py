from pathlib import Path
import json,re
from urllib.request import urlopen,Request
P=Path(__file__).parent
def probes():
 types=['abt','abt','abt','abt','at','ab','at','abt']
 for i,(q,c,en,*prior) in enumerate(json.loads((P/'holdout.json').read_text())):
  yield q,c,en,' '.join(prior),types[i]
 for en in [False,True]:
  q,a,b,t=('I can take a weekend market stall for my illustrations. I have no helper. Should I book?','Chart · House 10 ruler Venus in house 5, career and creativity','BaZi · variable income','Tarot · Advice · Four of Swords upright · rest') if en else ('周末有个市集摊位可以卖我的插画，我一个人看摊，该报名吗？','星盘 · 10宫主金星落5宫，事业发展与创作相关','八字 · 偏财，不固定收入','牌面 · 建议 · 宝剑四正位 · 休息整顿')
  yield q,[a,b,t],en,'','abt'
  yield q,[a,b,'Tarot · Advice · Five of Pentacles upright · scarcity and isolation' if en else '牌面 · 建议 · 星币五正位 · 资源匮乏与孤立'],en,'','abt'
  yield q,['Chart · House 10 ruler Venus in house 11, career and network' if en else '星盘 · 10宫主金星落11宫，事业发展与朋友和社群相关',b,t],en,'','abt'
  yield q,[a,'BaZi · collaboration' if en else '八字 · 劫财，协作',t],en,'','abt'
  yield q.replace('no helper','a helper and a prepaid booth').replace('我一个人看摊','朋友能来换班，摊费已付'),[a,b,t],en,'','abt'
def payload(q,c,en,prior,types):
 return dict(question=q,language='English' if en else '中文',prior=prior,clues=[dict(source={'a':'astro','b':'bazi','t':'tarot'}[k],text=v) for k,v in zip(types,c)])
if __name__=='__main__':
 import sys
 base='http://127.0.0.1:'+sys.argv[1]
 with (P/sys.argv[2]).open('w') as f:
  for i,case in enumerate(probes()):
   data=payload(*case)
   result=json.load(urlopen(Request(base+'/ask',data=json.dumps(data).encode(),headers={'Origin':base,'Content-Type':'application/json'}),timeout=70))
   print(json.dumps(dict(i=i,**data,**result),ensure_ascii=False),file=f,flush=True)
