import json,html
from pathlib import Path
P=Path(__file__).parent
h=html.escape
cases=json.loads((P/'holdout.json').read_text())
runs={n:list(map(json.loads,(P/(n+'.jsonl')).read_text().splitlines())) for n in ['live','base','adapter','second']}
assert all(len(x)==len(cases) for x in runs.values())
page="""<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>灵犀 · 跨体系问答复测</title><style>body{font:16px/1.8 system-ui;max-width:820px;margin:40px auto;background:#141226;color:#ede7fc;padding:0 18px}h1,h2,summary,strong{color:#f4d498}h2{font-size:19px}section{padding:16px 24px;background:#221e39;border-radius:18px;margin:26px 0}aside{color:#c8bfdd}p{white-space:pre-line}summary{cursor:pointer}details{border-top:1px solid #594d72;padding:10px 0}small{color:#c6b7ea}</style>
<small>SOULUNA　/　GEMMA 4 E4B</small><h1>跨体系问答复测</h1><p>两轮共 72 步。网页使用第一轮第 28 步。以下八题由本机生成，七题通过编号等自动检查，一题被拦截。通过检查不代表内容正确。训练和测试仅使用虚构案例。</p>
<p>重点比较第 1、2 题的家庭安排，以及第 3、4 题的牌面变化。第 1 题把用户提到的照护安排也标为牌面依据，第 4 题虽换了牌，建议仍与第 3 题相似。第 6 题的行政审批推断被拦截。请把这些当作需要改进的案例。</p>
<aside>网页服务增加了示范、上下文和引用检查。展开下方原始回答可比较相同提示下的模型变化。八题用于开发复测，不是独立准确率测试。</aside>"""
for i,(q,clues,en,*prev) in enumerate(cases):
 row=runs['live'][i]
 page+=f'<section><h2>{i+1:02}　{h(q)}</h2><aside>'+h(' '.join(prev))+''.join(f'<div>[{j+1}] {h(c)}</div>' for j,c in enumerate(clues))+'</aside><p><strong>本机服务复测</strong></p><p>'+h(row.get('answer') or '未通过检查，未发布模型原文。网页会显示带标识的本地参考。')+'</p>'
 for k,name in [('base','训练前'),('adapter','第一轮 · 采用的权重'),('second','第二轮 · 候选权重')]:
  page+='<details><summary>'+name+' · 未过滤原文</summary><p>'+h(runs[k][i]['answer'])+'</p></details>'
 page+='</section>'
(P/'report.html').write_text(page+'</html>')
print('passed',sum(bool(x['answer']) for x in runs['live']))
