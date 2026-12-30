"""Follow-up check. Usage from the project root: python dialogue_bench.py new|old out.jsonl [folder]"""
import sys,json,re
from pathlib import Path
here=Path(__file__).resolve().parent
code=Path(sys.argv[3]) if len(sys.argv)>3 else here
sys.path.insert(0,str(code))
CL={'abt1':[('astro','九宫主太阳落十宫，远行与事业相关','Ninth house ruler Sun in house 10, travel and career'),('bazi','驿马，环境变动','Traveling Horse, change of surroundings'),('tarot','战车正位 · 方向与意志','Chariot upright · direction and willpower')],
't6':[('tarot','圣杯六正位 · 怀旧与回忆','Six of Cups upright · nostalgia')],
'abt3':[('astro','七宫主金星落二宫，合作与收入相关','Seventh house ruler Venus in house 2, partnerships and income'),('bazi','偏财，不固定收入','Indirect Wealth, variable income'),('tarot','星币三正位 · 分工协作','Three of Pentacles upright · teamwork')],
'abt4':[('astro','九宫主木星落三宫，深造与沟通相关','Ninth house ruler Jupiter in house 3, higher study and communication'),('bazi','驿马，环境变动','Traveling Horse, change of surroundings'),('tarot','宝剑四正位 · 休息与恢复','Four of Swords upright · rest and recovery')],'':[]}
opener=re.compile(r'^(那|如果|再|可我|可是|但|还有|之前|这|然后|明年|what if|then|and |what about|how about|but |so |next year|why|which)',re.I)
def payload(c,mode):
 d=dict(question=c['q2'],language='English' if c['en'] else '中文',clues=[dict(source=s,text=e if c['en'] else z) for s,z,e in CL[c['clues']]])
 if mode=='new':d['history']=[dict(q=c['q1'],a=c['a1'])]
 else:d['prior']=c['q1'] if opener.match(c['q2']) else ''
 return d
if __name__=='__main__':
 import engine
 from mlx_lm import load
 root=here.parents[3]
 model,t=load(str(root/'work/gemma'),adapter_path=str(here/'fourth'))
 for _,m in model.named_modules():
  if hasattr(m,'lora_a'):m.scale*=.4
 rows=[]
 for c in json.loads((here/'dialogue-bench.json').read_text()):
  raws=[];real=engine.infer
  engine.infer=lambda *a:raws.append(real(*a)) or raws[-1]
  try:r=engine.synthesize(model,t,payload(c,sys.argv[1]))
  finally:engine.infer=real
  rows.append(dict(q=c['q2'],answer=r['answer'],reason=r.get('reason',''),again=bool(re.search(c['again'],r['answer'] or raws[-1],re.I)),raw=raws[-1]))
 Path(sys.argv[2]).write_text('\n'.join(json.dumps(x,ensure_ascii=False) for x in rows))
 print(sys.argv[1],'pass',sum(bool(x['answer']) for x in rows),'/',len(rows),'asks again',sum(x['again'] for x in rows))
