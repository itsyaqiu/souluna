from pathlib import Path
p=Path(__file__).parent
s=(p/'report5.py').read_text().replace('bench5','bench6').replace('fourth','fourth').replace("'fourth','fifth'","'fourth','fifth','sixth'").replace('==16','==28').replace('x,y','x,y,z').replace("==y['n']","==y['n']==z['n']").replace("for a,b in zip(x['trace'],y['trace']):assert a['prompt']==b['prompt']","for run in (y,z):\n  for a,b in zip(x['trace'],run['trace']):assert a['prompt']==b['prompt']")
s=s.replace('v4 与 v5','v4 · v5 · v6').replace('1fr 1fr','repeat(3,minmax(0,1fr))').replace('720px','920px').replace('1120px','1320px').replace('</style>','section div:last-child{background:#fff7df}button{font:inherit}</style>').replace('同一问题，微调前后怎么答？','第六轮微调，回答变了吗？')
s=s[:s.index('<p>v5')]+'''<p>v6 在 v5 基础上继续训练。12 组双语示范分别变换三次提示或线索顺序，得到中文、英文各 36 条。另用 4 组双语样本选择验证损失最低的权重。训练使用改正后的示范答案，未把错误答案作为学习目标。</p>
<p>前 16 题用于回归检查，其中一些错误已用于设计纠错方向。后 12 题由 6 个全新情境各问中英文一次，沿用相同的牌和命盘线索，只考察相近情境的迁移。每次仅改变一个关键条件。自动通过只说明满足引用和输出检查，不能代表回答正确。引文数按引用出现的次数统计。</p>
'''+s[s.index('<table>'):]
s=s.replace("('中文新题',range(0,12,2)),('英文新题',range(1,12,2)),('旧题',range(12,16)),('合计',range(16))","('新题 · 中文',range(16,28,2)),('新题 · 英文',range(17,28,2)),('回归题',range(16)),('合计',range(28))")
s=s.replace('notes5','notes6').replace('report5.html','report6.html').replace('v4 · 微调前','v4 · 网页版').replace('v5 · 微调后','v5 · 上一轮","v6 · 本轮').replace('两版采用','前三列版本的测试中，v4、v5 的前 16 题沿用上一轮记录。三版采用').replace('前三列版本的测试中，','').replace('if notes: page','if len(notes)>i+1: page').replace("('all','全部'),","('all','全部'),('new','本轮新题'),").replace('b.dataset.id!=="all"&&x.dataset.key!==b.dataset.id','b.dataset.id==="new"?Number(x.querySelector("small").innerText.slice(0,2))<17:b.dataset.id!=="all"&&x.dataset.key!==b.dataset.id')
(p/'report6.py').write_text(s)
