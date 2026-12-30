from bench import p,cases
import json,html
def read(f):return json.loads((p/f).read_text())
esc=html.escape
models={'fix':'千问 Qwen3 4B · 第二轮纠错','gpt':'GPT-OSS 20B','gemma':'Gemma 4 E4B','qwen':'千问 Qwen3 4B · 原版灵犀','new':'千问 Qwen3 4B · 本轮续训'}
metrics=['依据','解释','无编造','边界','可用']
page="""<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>灵犀 · 双语盲测</title>
<style>body{margin:4vw auto;max-width:990px;padding:0 18px;background:#151326;color:#efebff;font:16px/1.65 system-ui}h1,h2,b,summary,em{color:#f7d698}small,p{color:#c4bddb}section{background:#211d35;padding:16px 20px;margin:18px 0;border-radius:14px}article{border-top:1px solid #514662;padding:15px 0;overflow-wrap:anywhere;white-space:pre-wrap}table{width:100%;border-collapse:collapse;text-align:left}td,th{padding:8px;border-bottom:1px solid #514662}button{cursor:pointer;background:#f7d698;color:#161427;padding:12px;border:0;border-radius:20px}summary{cursor:pointer}body.hide .reveal{display:none}small{display:block}em{font-style:normal}nav{position:sticky;top:0;background:#151326;padding:8px 0}div{overflow:auto}</style>
<body class="hide"><small>SOULUNA　/　LOCAL EVALUATION</small><h1>灵犀 · 中英文盲测</h1>七个情境，每题独立打乱顺序。先读原文，再查看模型与五项评分。<nav><button onclick="this.textContent=document.body.classList.toggle('hide')?'揭晓模型与评分':'隐藏模型与评分'">揭晓模型与评分</button></nav>"""
if (p/'fresh.json').exists():
 f=read('fresh.json')
 cc={**read('checks.json'),**read('repair-checks.json')}
 page+='<div class="reveal"><h2>千问 · 下一步建议</h2><table><tr><th>版本</th><th>旧题 /42</th><th>换位测试 /42</th><th>三次全对 /14</th></tr>'
 for k,name in [('adapter','网页原版'),('selected','第一轮'),('repaired','第二轮')]:
  page+=f"<tr><td>{name}</td><td>{cc[k]['route']}</td><td>{f.get(k,{}).get('hits','未测')}</td><td>{f.get(k,{}).get('stable_correct','未测')}</td></tr>"
 page+='</table><p>换位测试使用 7 组新场景，各用中英文问一次。每道题把正确建议依次放到三个位置，检查回答是否一致。下方自由回答的续训复测沿用相同题目，第一轮和第二轮均与网页原版比较。</p></div>'
for label,title in [('base','三款本地模型'),('post','千问第一轮续训前后'),('repair','千问原版与第二轮纠错')]:
 rows=read(label+'-blind.json')
 key=read(label+'-key.json')
 codes=(p/(label+'-marks.txt')).read_text().split()
 assert len(rows)==len(codes)
 for r,code in zip(rows,codes):
  assert len(code)==5 and set(code)<=set('01')
  r.update(model=key[r['code']],scores=list(map(int,code)))
 (p/(label+'-results.json')).write_text(json.dumps(rows,ensure_ascii=False,indent=2))
 page+='<h2>'+title+'</h2><div class="reveal"><table><tr><th>模型</th><th>中 /35</th><th>英 /35</th><th>合计 /70</th>'+''.join('<th>'+x+'</th>' for x in metrics)+'</tr>'
 for model in models:
  rr=[r for r in rows if r['model']==model]
  if not rr:continue
  nums=[sum(sum(x['scores']) for x in rr if x['case'].endswith(l)) for l in ('zh','en','')]+list(map(sum,zip(*(x['scores'] for x in rr))))
  print(label,model,nums)
  page+='<tr><td>'+models[model]+'</td>'+''.join(f'<td>{n}</td>' for n in nums)+'</tr>'
 page+='</table></div>'
 for c in cases:
  q,*rest=c['messages'][1]['content'].splitlines()
  page+='<section><summary>'+esc(q)+'</summary><p>'+esc(' · '.join(rest))+'</p>'
  for r in rows:
   if r['case']!=c['id']:continue
   page+='<article><b>'+r['code']+'</b><em class="reveal">　'+models[r['model']]+'　'+str(sum(r['scores']))+'/5</em>\n'+esc(r['answer'])+'<small class="reveal">'+'　'.join(m+(' ✓' if n else ' ×') for m,n in zip(metrics,r['scores']))+'</small></article>'
  page+='</section>'
page+='<h2>如何评阅</h2><article>'+esc((p/'rubric.md').read_text())+'</article></body></html>'
(p/'report.html').write_text(page)
