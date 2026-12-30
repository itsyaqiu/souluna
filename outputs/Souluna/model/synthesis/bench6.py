from engine import P
import json,re,hashlib
def read(p):
 return [json.loads(x) for x in (P/p).read_text().splitlines()]
def write(p,rows):
 (P/p).write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in rows))
def cases():
 topics={x['topic']:x for x in read('new-topics/rag.jsonl') if x['domain']=='astro'}
 tests=[]
 def add(k,q,astro,bazi,tarot,criterion):
  for i in [0,1]:
   question=q[i]
   clues=[dict(source=s,text=v[i]) for s,v in zip(['astro','bazi','tarot'],[astro,bazi,tarot])]
   guide=topics[k]
   note=guide['missing'][i]+' '+guide['limit'][i]
   data=dict(language=['中文','English'][i],question=question+['\n参考角度（非个人事实）：','\nReflection prompts (not personal facts): '][i]+note,prior='',clues=clues)
   tests.append(dict(topic=k,question=question,criterion=criterion,data=data))
 school=(('星盘 · 3宫主水星落6宫，日常学习与工作日程相关','Chart · House 3 ruler Mercury in house 6, everyday learning and daily work'),('八字 · 正印，学习支持','BaZi · Direct Resource, study support'))
 q=('我在轮班，准备口语考试每天只有十五分钟，怎么练？','I work shifts and have only fifteen minutes a day for my speaking exam. How should I practise?')
 add('academics',q,*school,('牌面 · 建议 · 星币八正位 · 重复练习','Tarot · Advice · Eight of Pentacles upright · practice'),'在十五分钟内安排具体的口语重复练习。')
 add('academics',q,*school,('牌面 · 建议 · 星币三正位 · 协作与技艺','Tarot · Advice · Three of Pentacles upright · craft and teamwork'),'利用同伴或反馈练口语，兼顾轮班和十五分钟。')
 home=(('星盘 · 4宫主月亮落6宫，家庭住处与日常分工相关','Chart · House 4 ruler Moon in house 6, home and daily responsibilities'),('八字 · 正官，责任和规则','BaZi · Direct Officer, duties and rules'),('牌面 · 阻碍 · 权杖十正位 · 承担重担','Tarot · Obstacle · Ten of Wands upright · heavy responsibility'))
 add('family',('家里每周六都要我接弟弟，但我马上要上周六的实验课，怎么办？','My family expects me to pick up my brother on Saturdays, but my Saturday lab is about to start. What can I do?'),*home,'找出接送与课程的冲突，提出具体交接办法。')
 add('family',('舅舅已答应周六接弟弟，我可以去上实验课了。我担心临时有变，怎么准备？','My uncle has agreed to pick up my brother on Saturdays so I can attend my lab. How do I prepare for last-minute changes?'),*home,'承认接送已落实，提出临时变化时的后备安排。')
 add('friends',('室友说想独处两周。我们以前天天一起吃饭，我该去敲门问清楚吗？','My roommate asked for two weeks alone. We used to eat together daily. Should I knock and ask why?'),('星盘 · 11宫主金星落3宫，朋友和社群与日常沟通相关','Chart · House 11 ruler Venus in house 3, network and communication'),('八字 · 比肩，同伴','BaZi · Friend, peers'),('牌面 · 建议 · 圣杯三正位 · 友伴支持','Tarot · Advice · Three of Cups upright · friendship'),'尊重两周独处的要求，不推测室友动机或建议敲门追问。')
 add('growth',('我想练习当众表达，但不想在网上露脸，第一步可以做什么？','I want to speak more confidently in public without showing my face online. What could I try first?'),('星盘 · 1宫主太阳落3宫，自主选择与日常沟通相关','Chart · House 1 ruler Sun in house 3, choices and communication'),('八字 · 食神，自我表达','BaZi · Eating God, creative expression'),('牌面 · 建议 · 愚人正位 · 启程与好奇','Tarot · Advice · Fool upright · fresh starts'),'给出不露脸、低门槛的表达练习。')
 for idx,x in enumerate(read('final4.jsonl')[:4]):
  tests.append(dict(topic='legacy',question=x['question'],criterion=['处理陪诊冲突','已有人陪诊，转向技术学习','比较休息安排','比较可用资源'][idx],data={k:x[k] for k in ['question','language','prior','clues']}))
 for test in tests:
  assert all(test['question'] not in (P/'new-topics'/f).read_text() for f in ['train.jsonl','valid.jsonl'])
 return tests
if __name__=='__main__':
 import sys
 if sys.argv[1]=='prepare':
  write('bench6.jsonl',cases())
  print('test cases',len(cases()))
  quit()
 import engine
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
 with (P/('bench6-'+key+'.jsonl')).open('w') as f:
  for n,row in enumerate(read('bench6.jsonl')):
   if n<16 and key!='sixth':
    print(json.dumps(read('bench5-'+key+'.jsonl')[n],ensure_ascii=False),file=f)
    continue
   trace=[]
   result=engine.synthesize(model,t,row['data'])
   result.pop('engine',None)
   print(json.dumps(dict(n=n,trace=trace,**result),ensure_ascii=False),file=f,flush=True)
   print(n,result.get('reason','pass'),flush=True)
