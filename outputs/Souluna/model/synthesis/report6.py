from bench6 import *
from html import escape as h
from align import bind
from engine import normalize
tests=read('bench6.jsonl')
runs=[read('bench6-'+k+'.jsonl') for k in ('fourth','fifth','sixth')]
assert all(len(r)==len(tests)==28 for r in runs)
for i,(x,y,z) in enumerate(zip(*runs)):
 assert i==x['n']==y['n']==z['n']
 for run in (y,z):
  for a,b in zip(x['trace'],run['trace']):assert a['prompt']==b['prompt']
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
page="""<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>灵犀 · v4 · v5 · v6 实测</title><style>
body{max-width:1320px;margin:auto;padding:26px 5%;background:#fffdf5;color:#15275e;font:16px/1.75 system-ui}h1,h2,h3{font-family:Georgia,'Songti SC',serif;line-height:1.4}h1{font-size:clamp(30px,5vw,50px);margin:16px 0}h2{font-size:24px}small,summary{color:#405789}article{margin:32px 0;padding-top:24px;border-top:2px solid #e8c882;scroll-margin-top:72px}section{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}section div{background:white;border:1px solid #d4dced;border-radius:16px;padding:16px;overflow-wrap:anywhere}section div+div{background:#f1f5ff}h3{margin:0;color:#1d39a4}details{margin:10px 0;font-size:14px}summary{cursor:pointer}nav{position:sticky;top:0;background:#fffdf5;padding:10px 0;display:flex;gap:8px;flex-wrap:wrap}button{color:#1b378a;background:white;border:1px solid #c1cbec;border-radius:28px;padding:7px 14px;cursor:pointer}button.on{background:#193498;color:white}table{border-collapse:collapse;width:100%;font-size:14px;text-align:left}td,th{border-bottom:1px solid #d8dbec;padding:9px}th{background:#eef2ff}b{color:#163aab}aside{padding:10px 16px;border-left:3px solid #e2b356;background:#fff6df;margin:14px 0}article p{white-space:pre-wrap} @media(max-width:920px){section{grid-template-columns:1fr}td,th{padding:6px 3px;font-size:12px}nav{position:static}}section div:last-child{background:#fff7df}button{font:inherit}</style>
<small>☾　SOULUNA　 /　 GEMMA 4 E4B　 /　 本机实测</small>
<h1>第六轮微调，回答变了吗？</h1>
<p>v6 在 v5 基础上继续训练。12 组双语示范分别变换三次提示或线索顺序，得到中文、英文各 36 条。另用 4 组双语样本选择验证损失最低的权重。训练使用改正后的示范答案，未把错误答案作为学习目标。</p>
<p>前 16 题用于回归检查，其中一些错误已用于设计纠错方向。后 12 题由 6 个全新情境各问中英文一次，沿用相同的牌和命盘线索，只考察相近情境的迁移。每次仅改变一个关键条件。自动通过只说明满足引用和输出检查，不能代表回答正确。引文数按引用出现的次数统计。</p>
<table><tr><th>题组</th><th>版本</th><th>题数</th><th>首答通过</th><th>含重试通过</th><th>引文数</th></tr>"""
for label,idx in [('新题 · 中文',range(16,28,2)),('新题 · 英文',range(17,28,2)),('回归题',range(16)),('合计',range(28))]:
 for v,r in enumerate(runs):
  numbers=stats(r,idx)
  print(label,v+4,numbers)
  page+=f'<tr><td>{label}</td><td>v{v+4}</td>'+''.join(f'<td>{n}</td>' for n in numbers)+'</tr>'
notes=(P/'notes6.txt').read_text().splitlines() if (P/'notes6.txt').exists() else []
page+='</table><p>v4、v5 的前 16 题沿用上一轮记录。三版采用相同的网页生成函数、资料顺序和检查规则，增量系数均为 0.4，温度为 0。首轮提示逐题核对哈希，失败时允许一次重试。拦截时列出原因，不用备用文案替代。题目均为虚构案例，点评为开发对照，未经独立盲评。</p>'
if notes:page+='<aside>'+h(notes[0])+'</aside>'
sc=json.loads((P/'scores6.json').read_text())
page+='<h2>12 道新题的实际表现</h2><p>每题打乱版本顺序后，由同一开发助手按预先写好的标准评阅。之前看过部分旧版答案，未做独立盲评。情境达标要求处理题中限制并给出指定行动。表达达标要求通顺直接，无提示语残留和明显重复。未通过检查的题目两项均不计分。每列满分 12。</p><table><tr><th>版本</th><th>情境与行动</th><th>自然表达</th><th>两项都达标</th></tr>'
for v,values in enumerate(sc['total']):
 page+=f'<tr><td>v{v+4}</td>'+''.join(f'<td>{n}</td>' for n in values)+'</tr>'
page+='</table><details><summary>查看评阅标准</summary><p style="white-space:pre-wrap">'+h((P/'rubric6.md').read_text())+'</p></details>'
topics={'academics':'学业','family':'家庭','friends':'人际关系','growth':'个人成长','legacy':'旧题'}
page+='<nav>'+''.join(f'<button class="{("on" if k=="all" else "")}" data-id="{k}">{v}</button>' for k,v in [('all','全部'),('new','本轮新题'),*topics.items()])+'</nav>'
for i,c in enumerate(tests):
 page+=f'<article data-key="{c["topic"]}"><small>{i+1:02}　 /　{topics[c["topic"]]}</small><h2>{h(c["question"])}</h2><p>看点　{h(c["criterion"])}</p>'
 data=c['data']
 page+='<details><summary>核对题目与线索</summary><p>'+h(data['question'])+'</p>'+''.join(f'<p>[{j+1}] {h(k["text"])}</p>' for j,k in enumerate(data['clues']))+'</details><section>'
 for j,r in enumerate(runs):
  x=r[i]
  reason={'card':'未能核对牌面引用','coverage':'未覆盖足够的资料来源','citation':'引用编号未通过','cut':'回答不完整','unsupported':'有未经支持的推断','unlisted':'出现未提供的术语','boundary':'未明确尊重联系界限'}
  answer=x['answer'] or '已拦截 · '+reason.get(x.get('reason'),x.get('reason',''))
  mark='' if i<16 else '<small>情境与行动 '+sc['scores'][i-16][j][0]+' 　自然表达 '+sc['scores'][i-16][j][1]+'</small>'
  page+=f'<div><h3>{["v4 · 网页版","v5 · 上一轮","v6 · 本轮"][j]}</h3>{mark}<p>{h(answer)}</p><details><summary>原始生成记录（{len(x["trace"])} 次）</summary>'+''.join('<p>'+h(a['raw'])+'</p>' for a in x['trace'])+'</details></div>'
 page+='</section>'
 if len(notes)>i+1: page+='<aside>'+h(notes[1+i])+'</aside>'
 page+='</article>'
page+='<script>document.querySelectorAll("button").forEach(b=>b.onclick=()=>{document.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));document.querySelectorAll("article").forEach(x=>x.hidden=b.dataset.id==="new"?Number(x.querySelector("small").innerText.slice(0,2))<17:b.dataset.id!=="all"&&x.dataset.key!==b.dataset.id);document.querySelector("article:not([hidden])").scrollIntoView()})</script></html>'
(P/'report6.html').write_text(page)
