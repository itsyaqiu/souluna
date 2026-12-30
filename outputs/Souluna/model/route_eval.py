import sys,json
from pathlib import Path
from mlx_lm import load
from selection import select
p=Path(__file__).parent
cases="""abroad|去外地看看还是去找工作，我还没定|I am torn between travel and working abroad|老板让我去海外部门待一阵子|My boss mentioned a posting overseas|我想安排一次欧洲旅行，几月去|Could I plan a trip to Europe in May
study|去英国念这个学位值不值|Does this degree abroad fit my goals|还要提交什么申请材料|Which application forms should I prepare|上学要花一大笔钱吗|Can I afford to study abroad
move|以后想在国外安家，需要想什么|How do I plan for a new home overseas|还没收到签证结果怎么办|My residence permit decision is pending|搬过去人生地不熟怎么办|How do I build a support network in a new place
love|怎么确定他对我有好感|Can I tell if she likes me|分开后还能重新开始吗|Can we reconnect after a breakup|我们一直有矛盾|We keep arguing about little things
marriage|我们几岁结婚|When should we get married|想婚前谈谈日子怎么过|What should we agree on before getting married|我们会离婚吗|Are we about to divorce
career|我能当经理吗|Will I make manager this year|想辞职找下家|Is it time to look for a new job|应聘要准备什么|How should I prepare for an interview
money|每月收入都花光了|My paycheck disappears every month|买基金能赚钱么|Could I turn a profit trading shares|合租的钱怎么算|How should roommates split bills"""
data=[json.loads(l) for l in (p/'topics.jsonl').read_text().splitlines()]
out=[]
for name in ['previous','adapter']:
 model,tok=load(sys.argv[1],adapter_path=str(p/name))
 for line in cases.splitlines():
  k,*questions=line.split('|');opts=next(r['actions'] for r in data if r['id']=='topic.'+k+'.astro')
  for j,q in enumerate(questions):
   i=select(model,tok,q,[v[j%2] for v in opts],bool(j%2))
   out.append(dict(model=name,q=q,target=j//2,predicted=i,key=k))
 print(name,sum(v['target']==v['predicted'] for v in out if v['model']==name),'/42',flush=True)
 del model
(p/'route-eval.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
