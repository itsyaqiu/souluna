from pathlib import Path
import re,json,html
P=Path(__file__).parent
h=html.escape
def load(name):return [json.loads(x) for x in (P/name).read_text().splitlines()]
rows=load('final4.jsonl')
prior=load('live.jsonl')
assert len(rows)==18
count=0
body=''
for i,r in enumerate(rows):
 a=r['answer']
 matches=re.findall(r'[「“]([^」”]+)[」”]\[(\d+)\]',a)
 assert len(matches)==len(re.findall(r'\[\d+\]',a))
 for fragment,n in matches:
  assert fragment in r['clues'][int(n)-1]['text']
  count+=1
 topic='原有回归题' if i<8 else ['基准场景','仅换牌','仅换宫位','仅换八字线索','仅换现实条件'][(i-8)%5]
 body+=f'<section><small>{i+1:02} · {topic}</small><h2>{h(r["question"])}</h2>'+h(r['prior'])
 for j,c in enumerate(r['clues']):body+=f'<aside>[{j+1}] {h(c["text"])}</aside>'
 body+='<p>'+h(a or '未通过检查，网页会改用本地参考。原因代码 '+r.get('reason',''))+'</p>'
 if i<8:body+='<details><summary>上版结果</summary>'+h(prior[i]['answer'] or '已拦截')+'</details>'
 body+='</section>'
ok=sum(bool(x['answer']) for x in rows)
print(ok,count)
page=(P/'report.html').read_text().split('<h1>')[0]
page+=f'<h1>灵犀 · 第四轮中英文复测</h1><p>18 道开发题中，{ok} 道生成回答，{18-ok} 道被拦截。{count} 处编号旁的引文均可在对应资料中逐字找到。这只核对原文，无法证明推论合理。</p>'
page+='<p>前八题可展开旧版结果。第 9 至 13 题和第 14 至 18 题分别用中文和英文，每次对照该语言的第一题。只替换给模型的某一条线索或现实条件，观察具体行动是否改变。均为合成情境，未使用真实个人信息。未做独立盲评。</p>'
(P/'report4.html').write_text(page+body+'</html>')
