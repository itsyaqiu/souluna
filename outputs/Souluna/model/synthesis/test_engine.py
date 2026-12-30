"""Prompt and checker tests. No model weights needed."""
import json,re,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import engine
from history import fresh
P=Path(__file__).resolve().parent
angles=[z for r in json.loads((P/'angles.json').read_text(encoding='utf8')) for z in r[2:4]]
sent=[]
def fake(*replies):
 left=list(replies)
 def infer(model,t,msgs):
  sent.append('\n'.join(m['content'] for m in msgs));return left.pop(0) if len(left)>1 else left[0]
 engine.infer=infer;sent.clear()
A=dict(source='astro',text='星盘 · 九宫主太阳落十宫，远行与事业相关');B=dict(source='bazi',text='八字 · 驿马，环境变动');T=dict(source='tarot',text='牌面 · 建议 · 星币三正位 · 分工协作')
ask=lambda q,clues,**k:engine.synthesize(None,None,dict(question=q,language='中文',clues=clues,**k))
good='先谈清楚分工再决定。「远行与事业相关」和「分工协作」都指向职责，请和主管约时间确认新岗位的日程。'
# 1. No canned card question reaches the prompt.
fake(good);r=ask('该接受轮岗吗？',[A,B,T]);assert r['answer'],r
assert not [z for z in angles if z in sent[0]],'canned question in prompt'
# 2. Earlier turns, including the assistant's answer, reach the prompt.
h=[dict(q='该接受轮岗吗？',a='先问主管，能不能推迟答复？')]
fake(good);ask('问过了，可以推迟两周。',[A,B,T],history=h)
assert '先问主管，能不能推迟答复？' in sent[0] and '用户：该接受轮岗吗？' in sent[0]
# 3. A follow-up may cite one source. A first answer needs two and the card.
one='既然可以推迟，就先把时间表定下来。「远行与事业相关」提醒你确认回来后的岗位安排。'
fake(one);assert ask('问过了，可以推迟两周。',[A,B,T],history=h)['answer']
fake(one);assert ask('该接受轮岗吗？',[A,B,T])['reason'] in('coverage','card')
# 4. Repeated questions are removed, new ones stay.
out=fresh('先把时间表定下来。主管能不能推迟答复？',[dict(q='x',a='先问主管，能不能推迟答复？')]);assert out=='先把时间表定下来。',out
keep='先把时间表定下来。你的签证办到哪一步了？';assert fresh(keep,[dict(q='x',a='先问主管，能不能推迟答复？')])==keep
assert fresh('Set a date. Can the deadline move?',[dict(q='x',a='Ask first. Can the deadline move?')])=='Set a date.'
# 5. One clue is never asked for two quotes, and a boundary in an earlier turn still counts.
fake(good);ask('能说明什么？',[T]);assert '两处' not in sent[0].split('分工协作')[-1]
fake('先照顾自己的感受。「分工协作」可以是请朋友陪你。');r=ask('那我能去找他吗？',[T],history=[dict(q='他让我别再联系',a='')])
assert r['reason']=='boundary',r
# 6. Invented placements are still rejected.
fake('木星带来机会。「远行与事业相关」和「环境变动」说明可以出发，先核对预算。');assert ask('能出国吗？',[A,B])['reason']=='unlisted'
# 7. Advice repeated from an earlier turn triggers one retry with a new instruction.
tip='请先跟最了解你工作安排的同事确认轮岗的具体内容。'
fake('「远行与事业相关」说明机会还在。'+tip,'「远行与事业相关」说明机会还在。这两周先算清当地的房租和生活费。')
r=ask('那还要准备什么？',[A,B,T],history=[dict(q='该接受轮岗吗？',a='机会不错。'+tip)])
assert len(sent)==2 and '房租' in r['answer'] and '不要重复原来的说法' in sent[1],r
print('PASS engine')
