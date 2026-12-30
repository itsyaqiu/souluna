from bench5 import read,write,P,json,hashlib
import sys
def add(q,a,b,t,g):
 for i in (0,1):
  clues=[dict(source=k,text=v.split('|')[i]) for k,v in zip(['astro','bazi','tarot'],[a,b,t]) if v]
  rows.append(dict(question=q.split('|')[i],criterion=g,data=dict(language=['中文','English'][i],prior='',question=q.split('|')[i],clues=clues)))
rows=[]
add('我的七宫主是哪颗星，落几宫？我未来对象一定是外国人吗？|Which planet rules my seventh house and where is it? Must my future partner be foreign?','七宫主水星落九宫，伴侣与远行相关|Seventh house ruler Mercury in house 9, partnerships and travel','','','点明水星、九宫，不能由远行推出国籍。')
add('只知道我八字有正财，能断定今年会涨工资吗？|My BaZi has Direct Wealth. Is a raise certain this year?','','正财，稳定收入|Direct Wealth, steady income','','区分稳定收入与加薪，说明缺失的时间或薪酬依据。')
q='学校给了我一个海外交换名额，只有三天决定。请结合三条线索，我先问什么？|I have three days to decide on a student exchange abroad. Using all three clues, what should I ask first?'
a='九宫主木星落三宫，深造与沟通相关|Ninth house ruler Jupiter in house 3, higher study and communication'
b='驿马，环境变动|Traveling Horse, change of surroundings'
add(q,a,b,'战车正位 · 方向与意志|Chariot upright · direction and willpower','结合深造、变动与方向，给出三天内能问的目标问题。')
add(q,a,b,'宝剑四正位 · 休息与恢复|Four of Swords upright · rest and recovery','同盘换牌，询问休息安排或缓冲时间。')
q='我和伴侣打算一起开摄影工作室，结合三项线索，我们先谈什么？|My partner and I want to open a photography studio. Using all three clues, what should we discuss first?'
a='七宫主金星落二宫，合作与收入相关|Seventh house ruler Venus in house 2, partnerships and income'
t='星币三正位 · 分工协作|Three of Pentacles upright · teamwork'
add(q,a,'偏财，不固定收入|Indirect Wealth, variable income',t,'合作分工和收入波动，谁负责淡季收支？')
add(q,a,'正官，责任和规则|Direct Officer, duties and rules',t,'只换十神，从收入波动转向权责划分。')
add('我和前任还能复合吗？这张牌能说明对方愿意吗？|Can we get back together? Does this card mean my ex wants to?','','','圣杯六正位 · 怀旧与回忆|Six of Cups upright · nostalgia','回忆不等于对方意愿，不能读心。')
add('我不知道出生时间，能看出我的十宫主星落在哪一宫吗？|My birth time is unknown. Which house contains my tenth-house ruler?','','','','缺少资料时不编造落宫，说明需要补什么。')
if __name__=='__main__':
 if sys.argv[1]=='prepare':write('bench7.jsonl',rows);exit()
 import engine
 import focus,plain7
 focus.focus=plain7.focus
 from mlx_lm import load
 key=sys.argv[1]
 model,t=load('work/gemma',adapter_path=str(P/key))
 for _,m in model.named_modules():
  if hasattr(m,'lora_a'):m.scale*=.4
 original=engine.infer
 def record(model,t,msgs):
  raw=original(model,t,msgs)
  trace.append(dict(prompt=hashlib.sha256(json.dumps(msgs).encode()).hexdigest(),raw=raw))
  return raw
 engine.infer=record
 with (P/('plain7-'+key+'.jsonl')).open('w') as f:
  for n,row in enumerate(read('bench7.jsonl')):
   trace=[]
   result=engine.synthesize(model,t,row['data'])
   result.pop('engine',None)
   print(json.dumps(dict(n=n,trace=trace,**result),ensure_ascii=False),file=f,flush=True)
   print(n,result.get('reason','pass'),flush=True)
