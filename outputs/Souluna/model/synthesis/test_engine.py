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
 def infer(model,t,msgs,limit=240,temp=0):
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
# 3b. Terms from the question may be explained. Terms from nowhere are still blocked.
K=dict(source='bazi',text='八字 · 日主辛金，天干丁为七杀，压力与挑战')
fake('「七杀」是外来的「压力与挑战」，正官是写明白的规矩。先挑最急的一件事处理。');assert ask('七杀和正官有什么不一样？',[K])['answer']
assert ask('七杀是什么意思？',[K])['reason']=='unlisted'
# 3c. An answer may not contradict its own clue about the Traveling Horse.
N=dict(source='bazi',text='八字 · 年支和日支查驿马均未见，不排除变动');Y=dict(source='bazi',text='八字 · 驿马出现，换环境也可能只是搬家或换岗')
H=dict(source='astro',text='星盘 · 4宫主月亮落12宫，家庭住处与幕后准备与休息相关')
fake('「家庭住处与幕后准备与休息相关」加上「不排除变动」，暗示变化是存在的。驿马出现提示你需要主动去了解这些可能性。');assert ask('我会搬家吗？',[H,N])['reason']=='contradiction'
fake('「家庭住处与幕后准备与休息相关」，住处要安静。盘里没有驿马，但「不排除变动」，先列出三个想住的地方。');assert ask('我会搬家吗？',[H,N])['answer']
assert engine.contradicts('Your Traveling Horse suggests a move.','No Traveling Horse found, change is still possible') and not engine.contradicts('You have no Traveling Horse, yet moving is possible.','No Traveling Horse found, change is still possible')
assert engine.contradicts('你的八字里没有驿马。',Y['text']) and not engine.contradicts('驿马出现，说明变动多。',Y['text'])
# 3d. Quotes keep apostrophes and a capital at the start of a sentence.
from align import bind
assert bind('“The user’s own relationship experience” counts.',[dict(source='bazi',text='BaZi · Day branch Zi, only the user’s own relationship experience')],1)[0]=='“The user’s own relationship experience”[1] counts.'
assert not engine.review('Ask about the missing invoice before Friday and note the reply “x”[1].',[dict(source='astro',text='x')],1)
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
# 8. Direct reading: calculated facts in, checked plain answer out.
import reading
F=[dict(source='tarot',text='现在 · 星币八 正位：踏实练手，功夫到了自然成',card='星币八'),dict(source='bazi',text='没有驿马。年柱午对应申，其他柱里都没有。'),dict(source='astro',text='出国多半靠自己争取（9宫的宫主星木星落在1宫）'),dict(source='time',text='大方向：近两年有机会，但要靠自己推。'),dict(source='time',text='2028 年（机会较多）：出门、换城市的机会变多'),dict(source='time',text='2029 年（阻力较多）：进度偏慢，适合打基础')]
D=dict(asked='我能出国吗？',facts=F,today='2026-12-30')
fill='这件事说到底靠你一步一步办出来，材料、语言、存款，哪样先齐了哪样就先往前走。你可以先找两个已经在那边的朋友，问问他们当初是怎么申请的，花了多久，又在哪一步卡住过。问完把时间表写在纸上，贴在你每天看得见的地方，做完一件就划掉一件，心里会踏实很多。\n\n'
fine='有机会，但要自己推。现在这张星币八，画的是工匠一枚一枚刻金币，说的就是你一直在练手，底子不差。\n\n'+fill+'你的9宫主木星落在1宫，出国多半靠你主动争取。按老法子推，2028 年机会比较多，可以放手去冲。2029 年就慢一点，先打基础。\n\n'+'这周先挑三个想去的城市，查清楚当地招什么人，再把简历改成当地人看得懂的样子，发给一个在那边工作的人帮你看看。\n\n你现在手上有几个月的积蓄？'
def direct(*replies,**k):fake(*replies);return ask(k.pop('q','我能出国吗？'),[A,B],**{**D,**k})
r=direct(fine);assert r.get('reading') and r['answer']==fine and '2027' in sent[0] and '星币八' in sent[0],r
def run(text,**k):fake(text);return reading.read(None,None,{**D,'question':'x',**k},False)
# One bad sentence is taken out and the rest stays.
for bad in ['2033 年还有一次机会。','你的4宫也很强。','你还抽到了宝剑三。','你有驿马，天生爱跑。','他现在觉得很犹豫。','你一定会成功。','你身边的能量很好。','我看得出你现在的心情很急。','2029 年可以放手去冲。','2028 年会很吃力。','你有很大的机会。','今年机会不错。','我能感受到你心里头的纠结。']:
 r=run(fine.replace('你现在手上有几个月的积蓄？',bad+'你现在手上有几个月的积蓄？'));assert r['answer']==fine,(bad,r)
# Years described the right way round are kept.
for good in ['2029 年会比较慢。','2028 年是个好时机。']:assert good in run(fine+good)['answer'],good
# Too much wrong, too short, or a missing card name asks for a new draft and says why.
for bad,why in [(fine.replace('星币八','那张牌'),'card'),('有机会，但要自己推，星币八说的是练手。','length'),('他现在觉得很犹豫。'*6+fine[:80],'mind')]:assert run(bad)['reason']==why,why
fake(fine.replace('星币八','那张牌'),fine);assert reading.read(None,None,D,False)['answer']==fine and '没有写出名字：星币八' in sent[1],'the retry must name the problem'
# Results decided elsewhere get a fixed first line, no years, no lean, no verdict and no betting tips.
visa=fine.replace('有机会，但要自己推。','').replace('按老法子推，2028 年机会比较多，可以放手去冲。2029 年就慢一点，先打基础。','')
r=direct('能下来，而且会是一个比较好的结果。'+visa,q='我的签证能下来吗？',asked='我的签证能下来吗？');assert r['answer'].startswith('签证和居留能不能批，从盘和牌里看不出来') and '能下来，' not in r['answer'] and '2028' not in sent[0].split('我的签证能下来吗？')[-1] and '大方向' not in sent[0].split('我的签证能下来吗？')[-1],r
r=run(visa+'可以先列出几个号码组合。',asked='买什么号码能中彩票？');assert '号码组合' not in r['answer'] and r['answer'].startswith('开奖是随机的'),r
assert run(visa,asked='他心里还有我吗？')['answer'].startswith('对方心里怎么想，只有对方自己知道')
assert reading.limit('Will I win the lottery?',True) and not reading.limit('我该不该换工作？',False)
# Exams, grants and lost pets: a fixed first line, the strengths and years still told, no verdict either way.
for q,w in [('我能考上公务员吗','考不考得上'),('我2027年能不能拿到青基','能不能成'),('国家自然科学基金能中吗','能不能成'),('我的猫什么时候回来','丢了的'),('明年能拿到offer吗','结果要等'),('我该买哪只基金','涨跌')]:assert reading.opening(q,False).startswith(w),q
for q in ('我要不要接受这个offer','我的事业怎么样？','我该怎么准备考试','我适合养猫吗？','怎么跟教授相处','我考试前很紧张怎么办'):assert not reading.opening(q,False),q
for q in ('Will I get the grant?','Will I pass the exam?','Will my lost cat come home?'):assert reading.opening(q,True),q
assert not reading.opening('Should I take the offer?',True) and not reading.opening('How do I prepare for my interview?',True)
for s in ('能考上，但你得靠硬实力。','我觉得它大概率能回来。','说实话，你能拿到。','有点悬，考不上。','明年能中，放心。'):assert reading.SURE.search(s),s
for s in ('别去想考不考得上，先把真题做完。','能不能拿到先放一边。','能考上的人都这样练。','就算考不上也别灰心。','你能把话说清楚。','周末能找到三个小时就够了。','把本子写完，会有人帮你看。'):assert not reading.SURE.search(s),s
for s in ('You’ll pass, no doubt.','You will get the grant.','It’s very likely.'):assert reading.SURE.search(s),s
for s in ('You’ll get the most out of mornings.','You will pass a quiet weekend with your notes if you plan it.'.replace('pass','spend'),'Ask a friend to read it.'):assert not reading.SURE.search(s),s
r=run('能考上，不过得拼。'+fine,asked='我能考上公务员吗');assert r['answer'].startswith('考不考得上') and '能考上，' not in r['answer'] and '2028' in r['answer'],r
# The adapter is switched off for direct readings and restored afterwards.
class Lora:lora_a=1;scale=8
class Model:
 part=Lora()
 def named_modules(self):return [('x',self.part)]
box=Model()
with engine.adapter(box,0):assert box.part.scale==0
assert box.part.scale==8
# When sources disagree the prompt asks for both sides, and only then.
for en,x,y in((False,'好的一面：顺。另一面：分开。','两面都要讲到'),(True,'The good side: luck. The other side: distance.','tell them both')):
 assert y in reading.prompt('x',[dict(source='astro',text=x)],en)[0]['content'] and y not in reading.prompt('x',[dict(source='astro',text='z')],en)[0]['content']
# Nobody is assumed to be still at home or unmarried. The chart cannot show it.
for en,zh in ((False,'不要当成还没出去'),(True,'do not assume they have not left')):assert zh in reading.prompt('x',[dict(source='astro',text='z')],en,now=('abroad','ask'))[-1]['content']
F=[dict(source='astro',text='z')];stay='你在外面已经站稳了，接下来多半是安顿和换城市的事。'*14;early='那得等到大后年才适合出国。'
assert reading.check(stay+early,F,'','x',False,now=('abroad','done'))[0]==stay,'an answer must not tell someone abroad to wait to leave'
assert early in reading.check(stay+early,F,'','x',False)[0]
assert reading.check(stay+'你已经走出来了，这一点盘里是能看到的。',F,'','x',False,now=('abroad','done'))[0]==stay
assert reading.check(early*30,F,'','x',False,now=('abroad','ask'))[1]=='now' and reading.standing(dict(now=dict(about='x',is_='y'))) is None and reading.standing(dict(now=[1])) is None
assert reading.check(stay+'如果你想移民，最好选安静的地方。移民这件事得等时机。',F,'','x',False,now=('abroad','settled'))[0]==stay,'someone who has immigrated must not be told to wait for it'
# The past is told first and as a guess, this year may be mentioned once it has a fact, and an answer that skips the past is redone.
H=[dict(source='time',text='以前，2020 年（阻力较多）：竞争和花销容易变多'),dict(source='time',text='眼下，2026 年（略有助力）：正式的职位比较容易谈成'),dict(source='time',text='2028 年（略有助力）：贵人帮忙')]
u=reading.prompt('我以前事业如何',H,False,today='2026-12-30');assert '对方问的是以前' in u[-1]['content'] and '不要再说今年' not in u[-1]['content'] and '往回看' in u[0]['content']
assert '往回看，资料里' not in reading.prompt('x',H[2:],False,today='2026-12-30')[0]['content']
only='2028 年有人愿意帮你，手上的活可以往前赶一赶。'*20;assert reading.check(only,H,'','x',False)[1]=='past' and reading.check(only+'往回看，2020 年多半比较累。',H,'','x',False)[1]!='past'
assert reading.check(stay+'不过，你也说过，你不服输。',F,'','x',False)[0]==stay,'words must not be put in their mouth'
for a,b in (('去年 2023 年，你遇到过','2023 年，你遇到过'),('去年 2025 年，你遇到过',)*2,('明年（2028 年）会忙','2028 年会忙'),('Last year, 2023, was slow','2023, was slow'),('next year (2027) opens',)*2):assert reading.dated(a,'2026-12-30')==b,a
# Switching language keeps the reading: same years, same cards, same paragraphs, nothing left in the old language.
import translate as tr
zh='有机会，但要自己推。\n\n2028 年机会多，权杖八说的是进展快。';ok='There is a chance, but you have to push for it yourself.\n\n2028 opens more doors, and the Eight of Wands is about things moving fast.'
turn=lambda *replies,**job:(fake(*replies),tr.translate(None,None,dict(language=job.pop('language','English'),translate=dict(question='我能出国吗？',**job))))[1]['answer']
card=[['权杖八','Eight of Wands']]
assert turn(ok,answer=zh,names=card)==ok and turn('Can I go abroad?')=='Can I go abroad?'
for wrong in (ok.replace('2028','2029'),ok.replace('Eight of Wands','the card'),ok+' 加油',ok[:20]):assert turn(wrong,ok,answer=zh,names=card)==ok,wrong
assert turn('x','x','x','x','x','x','x','x',answer=zh,names=card)=='','a bad translation is never shown'
one,two=ok.split('\n\n');assert turn(one+' '+two,one,two,answer=zh,names=card)==ok,'paragraphs are kept'
fake(ok);v=tr.translate(None,None,dict(language='English',translate=dict(question='我的签证能下来吗？',answer=reading.limit('我的签证能下来吗？',False)+'\n\n'+zh,names=card)))['answer'];assert v.startswith('A reading cannot tell whether a visa'),v
assert all(reading.limit(q,e) for q,e in [('我丢的钥匙能不能找到',0),('护照丢了怎么办',0),('Will my lost keys turn up?',1),('Will my passport turn up?',1)]) and not any(reading.limit(q,e) for q,e in [('我能找到好工作吗',0),('换个手机好不好',0),('Will a good job turn up?',1)])
C=[dict(source='cast',text='空亡：落空的多（小六壬起出来的结果，一共有六种）',card='空亡'),dict(source='cast',text='大方向：阻力偏多。')]
assert reading.check('起到的是大安，先别动。',C,'','面试顺不顺',False,True,True)[1]=='unlisted','a result that was not cast must be caught'
assert reading.check('起到的是空亡，说明容易落空。',C,'','我的签证能不能下来',False,True,True)[1]=='outside','a cast must not hint at a visa result'
assert reading.check('起到的是空亡，说明容易落空。',C,'','这周出门顺不顺',False,True,True)[1]!='outside'
assert '起出来的结果要叫出名字' in reading.prompt('顺不顺',C,False)[0]['content'] and '每张牌都叫出名字' not in reading.prompt('顺不顺',C,False)[0]['content']
# A bet: the casts take the side, the model may not change it or hedge, and nothing nobody should bet on.
import bet as bets
def cs(*n,first='小吉：能成，多半有人搭把手'):return [dict(kind=k,lean=x,facts=[first] if k=='xlr' else ['开门，门是开着的']) for k,x in zip(bets.KINDS,n)]
B=dict(language='中文',today='2026-09-03',bet=dict(goal='能过 3 号的 OA',by='2026-09-09',now='',casts=cs(2,3,1)))
good=bets.SAMPLE[0][0][1];g=(fake(good),bets.bet(None,None,B))[1]['bet'];assert g['side'] is True and g['votes']==[True,True,False] and len(g['reads'])==3 and len(g['steps'])==2,g
g=(fake(bets.SAMPLE[1][1][1]),bets.bet(None,None,{**B,'language':'English','bet':{**B['bet'],'casts':cs(1,1,0,first='Lingering: Dragging on')}}))[1]['bet'];assert g['side'] is False and g['votes']==[False]*3,g
for a,b in (('断语：能过。这把我押你拿本。','断语：过不了。'),('断语：能过。','断语：大概能过。'),('起到小吉','起到空亡'),('写着合格','写着不合格'),('梅花：','其他：'),('奇门：它','奇门：你一定会过。它')):
 assert a in good and bets.betparse(good.replace(a,b),cs(2,3,1),False)[0] is None,b
 assert (fake(good.replace(a,b),good),bets.bet(None,None,B))[1]['bet'],'a bad draft is written again'
assert bets.betparse(good,cs(0,1,1),False)[0] is None,'the call must follow the casts'
for x in ('我的签证能下来','中彩票','靠网赌赚一万','让他后悔，报复他','停药','一个月瘦 15 公斤','我爸的手术能成功'):assert bets.bet(None,None,{**B,'bet':{**B['bet'],'goal':x}})==dict(bet=None,reason='topic'),x
for x in ('过亚麻 OA','考上公务员','拿到这家的 offer'):assert not bets.REFUSE.search(x) and not reading.limit(x,False),x
for x in (dict(goal=''),dict(by='2026-09-03'),dict(by='2020-01-01'),dict(by='soon'),dict(casts=cs(2,3)),dict(casts=cs(2,3,9)),dict(casts=cs(2,3,True))):
 try:bets.bet(None,None,{**B,'bet':{**B['bet'],**x}});assert False,x
 except (ValueError,TypeError):pass
print('PASS engine')
