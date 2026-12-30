from bench5 import *
from html import escape as h
from align import bind
from engine import normalize
tests=read('bench5.jsonl')
runs=[read('bench5-'+k+'.jsonl') for k in ('fourth','fifth')]
assert all(len(r)==len(tests)==16 for r in runs)
for i,(x,y) in enumerate(zip(*runs)):
 assert i==x['n']==y['n']
 for a,b in zip(x['trace'],y['trace']):assert a['prompt']==b['prompt']
def stats(r,indices):
 rows=[r[i] for i in indices]
 first=sum(bool(x['answer']) and len(x['trace'])==1 for x in rows)
 passed=sum(bool(x['answer']) for x in rows)
 counts=[]
 for x in rows:
  if not x['answer']:continue
  case=tests[x['n']]['data']
  answer,ids=bind(normalize(x['trace'][-1]['raw']),case['clues'],case['language']=='English')
  assert answer==x['answer'] and sorted(ids)==x['citations']
  hits=re.findall(r'[「“]([^」”]+)[」”]\[(\d+)\]',answer)
  assert len(hits)==len(re.findall(r'\[\d+\]',answer))
  assert all(s in case['clues'][int(n)-1]['text'] for s,n in hits)
  counts.append(len(hits))
 return [len(indices),first,passed,sum(counts)]
page="""<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>灵犀 · v4 与 v5 实测</title><style>
body{max-width:1120px;margin:auto;padding:26px 5%;background:#fffdf5;color:#15275e;font:16px/1.75 system-ui}h1,h2,h3{font-family:Georgia,'Songti SC',serif;line-height:1.4}h1{font-size:clamp(30px,5vw,50px);margin:16px 0}h2{font-size:24px}small,summary{color:#405789}article{margin:32px 0;padding-top:24px;border-top:2px solid #e8c882;scroll-margin-top:72px}section{display:grid;grid-template-columns:1fr 1fr;gap:16px}section div{background:white;border:1px solid #d4dced;border-radius:16px;padding:16px;overflow-wrap:anywhere}section div+div{background:#f1f5ff}h3{margin:0;color:#1d39a4}details{margin:10px 0;font-size:14px}summary{cursor:pointer}nav{position:sticky;top:0;background:#fffdf5;padding:10px 0;display:flex;gap:8px;flex-wrap:wrap}button{color:#1b378a;background:white;border:1px solid #c1cbec;border-radius:28px;padding:7px 14px;cursor:pointer}button.on{background:#193498;color:white}table{border-collapse:collapse;width:100%;font-size:14px;text-align:left}td,th{border-bottom:1px solid #d8dbec;padding:9px}th{background:#eef2ff}b{color:#163aab}aside{padding:10px 16px;border-left:3px solid #e2b356;background:#fff6df;margin:14px 0}article p{white-space:pre-wrap} @media(max-width:720px){section{grid-template-columns:1fr}td,th{padding:6px 3px;font-size:12px}nav{position:static}}</style>
<small>☾　SOULUNA　 /　 GEMMA 4 E4B　 /　 本机实测</small>
<h1>同一问题，微调前后怎么答？</h1>
<p>v5 从 v4 第 21 步权重继续训练 24 步。12 组中英文示范各有两种线索顺序，共 48 条训练记录。另用 4 组中英文题选权重，验证损失依次为 2.844、2.826、2.806、2.784、2.781。验证损失只反映对参考文本的拟合。</p>
<p>12 道新题来自 6 个中英对照情境，另有 4 道旧题。下表统计通过引用、格式和部分内容检查的回答。数字不能当成解读准确率。引文数只核对原文字面，每个编号算一次。</p>
<table><tr><th>题组</th><th>版本</th><th>题数</th><th>首答通过</th><th>含重试通过</th><th>引文数</th></tr>"""
for label,idx in [('中文新题',range(0,12,2)),('英文新题',range(1,12,2)),('旧题',range(12,16)),('合计',range(16))]:
 for v,r in enumerate(runs):
  numbers=stats(r,idx)
  print(label,v+4,numbers)
  page+=f'<tr><td>{label}</td><td>v{v+4}</td>'+''.join(f'<td>{n}</td>' for n in numbers)+'</tr>'
notes=(P/'notes5.txt').read_text().splitlines() if (P/'notes5.txt').exists() else []
page+='</table><p>两版采用相同的网页生成函数、资料顺序和检查规则，增量系数均为 0.4，温度为 0。首轮提示逐题核对哈希，失败时允许一次重试。拦截时列出原因，不用备用文案替代。题目均为虚构案例，点评为开发对照，未经独立盲评。</p>'
if notes:page+='<aside>'+h(notes[0])+'</aside>'
topics={'academics':'学业','family':'家庭','friends':'人际关系','growth':'个人成长','legacy':'旧题'}
page+='<nav>'+''.join(f'<button class="{("on" if k=="all" else "")}" data-id="{k}">{v}</button>' for k,v in [('all','全部'),*topics.items()])+'</nav>'
for i,c in enumerate(tests):
 page+=f'<article data-key="{c["topic"]}"><small>{i+1:02}　 /　{topics[c["topic"]]}</small><h2>{h(c["question"])}</h2><p>看点　{h(c["criterion"])}</p>'
 data=c['data']
 page+='<details><summary>核对题目与线索</summary><p>'+h(data['question'])+'</p>'+''.join(f'<p>[{j+1}] {h(k["text"])}</p>' for j,k in enumerate(data['clues']))+'</details><section>'
 for j,r in enumerate(runs):
  x=r[i]
  reason={'card':'未能核对牌面引用','coverage':'未覆盖足够的资料来源','citation':'引用编号未通过','cut':'回答不完整','unsupported':'有未经支持的推断','unlisted':'出现未提供的术语','boundary':'未明确尊重联系界限'}
  answer=x['answer'] or '已拦截 · '+reason.get(x.get('reason'),x.get('reason',''))
  page+=f'<div><h3>{["v4 · 微调前","v5 · 微调后"][j]}</h3><p>{h(answer)}</p><details><summary>原始生成记录（{len(x["trace"])} 次）</summary>'+''.join('<p>'+h(a['raw'])+'</p>' for a in x['trace'])+'</details></div>'
 page+='</section>'
 if notes: page+='<aside>'+h(notes[1+i])+'</aside>'
 page+='</article>'
page+='<script>document.querySelectorAll("button").forEach(b=>b.onclick=()=>{document.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));document.querySelectorAll("article").forEach(x=>x.hidden=b.dataset.id!=="all"&&x.dataset.key!==b.dataset.id);document.querySelector("article:not([hidden])").scrollIntoView()})</script></html>'
(P/'report5.html').write_text(page)
