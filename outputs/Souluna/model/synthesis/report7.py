from bench5 import read,P,json,re
from html import escape as h
from engine import normalize
from align import bind
tests=read('bench7.jsonl')
runs=[read(k+'7-'+v+'.jsonl') for k in ['bench','plain'] for v in ['fourth','seventh']]
for r in runs:assert len(r)==len(tests)==16
for i in range(16):
 for j in [0,2]:
  for a,b in zip(runs[j][i]['trace'],runs[j+1][i]['trace']):assert a['prompt']==b['prompt']
 for r in runs:
  x=r[i]
  assert x['n']==i
  if not x['answer'] or i>=14:continue
  v,ids=bind(normalize(x['trace'][-1]['raw']),tests[i]['data']['clues'],i%2)
  assert v==x['answer'] and sorted(ids)==x['citations']
  assert all(s in tests[i]['data']['clues'][int(j)-1]['text'] for s,j in re.findall(r'[「“]([^「“」”]+)[」”]\[(\d+)\]',v))
def stats(r):
 return [sum(bool(r[i]['answer']) for i in idx) for idx in (range(0,16,2),range(1,16,2),range(16))]+[sum(len(x.get('citations',[]))==3 for x in r[4:12])]
labels=['v4 · 网页提示','v7 · 网页提示','v4 · 精简提示','v7 · 精简提示']
html='<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>灵犀 · v4 与 v5 实测</title><style>\nbody{max-width:1120px;margin:auto;padding:26px 5%;background:#fffdf5;color:#15275e;font:16px/1.75 system-ui}h1,h2,h3{font-family:Georgia,\'Songti SC\',serif;line-height:1.4}h1{font-size:clamp(30px,5vw,50px);margin:16px 0}h2{font-size:24px}small,summary{color:#405789}article{margin:32px 0;padding-top:24px;border-top:2px solid #e8c882;scroll-margin-top:72px}section{display:grid;grid-template-columns:1fr 1fr;gap:16px}section div{background:white;border:1px solid #d4dced;border-radius:16px;padding:16px;overflow-wrap:anywhere}section div+div{background:#f1f5ff}h3{margin:0;color:#1d39a4}details{margin:10px 0;font-size:14px}summary{cursor:pointer}nav{position:sticky;top:0;background:#fffdf5;padding:10px 0;display:flex;gap:8px;flex-wrap:wrap}button{color:#1b378a;background:white;border:1px solid #c1cbec;border-radius:28px;padding:7px 14px;cursor:pointer}button.on{background:#193498;color:white}table{border-collapse:collapse;width:100%;font-size:14px;text-align:left}td,th{border-bottom:1px solid #d8dbec;padding:9px}th{background:#eef2ff}b{color:#163aab}aside{padding:10px 16px;border-left:3px solid #e2b356;background:#fff6df;margin:14px 0}article p{white-space:pre-wrap} @media(max-width:720px){section{grid-template-columns:1fr}td,th{padding:6px 3px;font-size:12px}nav{position:static}}</style>\n'.replace('v4 与 v5','第七轮').replace('1fr 1fr','repeat(2,minmax(0,1fr))')
html+='<small>☾　SOULUNA　 /　 GEMMA 4 E4B　 /　 07</small><h1>换了牌，建议也变了吗？</h1>'
html+='<p>从网页 v4 继续训练。16 组中英文示范，三体系题另换一次线索顺序与提示，共 48 条。另有 4 组双语验证题。下列 8 组双语测试未直接用于本轮训练或选权重，但部分符号组合和解读方向相近。虚构盘面由测试直接输入，未测试排盘与检索。</p>'
html+='<p>同组使用相同输入，核对首轮提示摘要，温度 0，微调系数 0.4，允许一次重试。网页提示沿用原有示例及反思问题。精简提示去掉这些示例和问题，并要求逐类引用、直接作答。最后两题无盘面，四组均使用原有的缺资料提示。精简提示是看过基线后设计的探索性测试。</p>'
html+='<table><tr><th>对照</th><th>中文 /8</th><th>英文 /8</th><th>通过 /16</th><th>三类引文齐全 /8</th></tr>'
for label,r in zip(labels,runs):
 print(label,stats(r))
 html+='<tr><td>'+label+'</td>'+''.join(f'<td>{n}</td>' for n in stats(r))+'</tr>'
html+='</table><p>通过指网页自动检查放行。三类齐全要求在同一条回答中找到三类资料的原文。二者都无法证明解读正确或可以预测现实。点评为开发复核，未作独立盲评。</p>'
notes=(P/'notes7.txt').read_text().splitlines() if (P/'notes7.txt').exists() else []
if notes:html+='<aside>'+h(notes[0])+'</aside>'
html+='<nav><button onclick="show(2)">全部</button><button onclick="show(0)">中文</button><button onclick="show(1)">English</button><button onclick="show(3)">三体系对照</button></nav>'
for i,t in enumerate(tests):
 html+=f'<article><small>{i+1:02}　/　{t["data"]["language"]}</small><h2>{h(t["question"])}</h2><p>看点　{h(t["criterion"])}</p>'
 for j,c in enumerate(t['data']['clues']):html+=f'<small>[{j+1}] {h(c["text"])}</small><br>'
 for j,r in enumerate(runs):
  x=r[i]
  if j%2==0:html+='<section style="margin-top:12px">'
  html+=f'<div><h3>{labels[j]}</h3><p>'+h(x['answer'] or '未通过检查 · '+x['reason'])+'</p><details><summary>生成原文</summary>'+''.join('<p>'+h(a['raw'])+'</p>' for a in x['trace'])+'</details></div>'
  if j%2:html+='</section>'
 if len(notes)>i+1:html+='<aside>'+h(notes[i+1])+'</aside>'
 html+='</article>'
html+='<script>function show(n){document.querySelectorAll("article").forEach((a,i)=>a.hidden=n===3?i<4||i>11:n!==2&&i%2!==n);document.querySelector("article:not([hidden])").scrollIntoView()}</script></html>'
(P/'report7.html').write_text(html)
