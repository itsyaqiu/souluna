"""Prints what the local engine says for many inputs. test.mjs compares the online version with it."""
import itertools,json,sys
from pathlib import Path
P=Path(__file__).resolve().parent
sys.path.insert(0,str(P.parent/'model/synthesis'))
import reading,translate,engine,bet
from history import turns,script
T='2026-12-30'
zh=[dict(source='bazi',text='说话太尖时容易得罪人（日主是辛金）'),dict(source='astro',text='没有驿马。远行那一块偏静（9宫的宫主星木星落在1宫）'),dict(source='time',text='以前，2020 年（阻力较多）：竞争和花销容易变多'),dict(source='time',text='眼下，2026 年（略有助力）：正式的职位比较容易谈成'),dict(source='time',text='大方向：近两年有机会，但要靠自己推。'),dict(source='time',text='2028 年（机会较多）：贵人帮忙'),dict(source='time',text='2030 年（阻力较多）：竞争变多')]
en=[dict(source='bazi',text='Blunt words can cost you friends (Your Day Master is Xin Metal)'),dict(source='astro',text='You have the Traveling Horse: change comes easily (The ruler of house 9 is Jupiter, in house 1)'),dict(source='time',text='Past: 2020 (Uphill): more competition'),dict(source='time',text='Overall: openings in the next two years'),dict(source='time',text='2028 (Strong): mentors help'),dict(source='time',text='2030 (Uphill): more spending')]
cards=[[dict(source='tarot',text='过去 · 权杖八 正位：进展很快',card='权杖八'),dict(source='tarot',text='现在 · 星币八 逆位：练手',card='星币八'),dict(source='tarot',text='将来 · 圣杯二 正位：两边对等',card='圣杯二')],[dict(source='tarot',text='Future · Eight of Wands upright: fast',card='Eight of Wands')]]
casts=[dict(source='cast',text='小吉：走得顺，有人帮（起出来的结果）',card='小吉'),dict(source='cast',text='大方向：有机会，但要自己推一把。')],[dict(source='cast',text='Small Luck: it moves along',card='Small Luck'),dict(source='cast',text='Overall: possible, but push for it.')]
both=[dict(source='astro',text='好的一面：顺。另一面：分开。')],[dict(source='astro',text='The good side: luck. The other side: distance.')]
asks=[['我的事业怎么样？','我以前事业如何？','我的签证能下来吗？','买什么号码能中彩票？','他心里还有我吗？','我适合移民定居吗','我2027年能不能拿到青基','我的猫什么时候回来'],['How is my career?','How was my career so far?','Will my visa be approved?','Should I buy bitcoin?','Does he still love me?','Should I move abroad?','Will I pass the civil service exam?','Will my missing cat come home?']]
S=[['2028 年可以放手去冲。','2030 年适合放手去冲。','2028 年最好放慢，别急。','2027 年会很顺。','2020 年那会儿多半比较累。','今年事情慢慢收尾。','他现在心里很犹豫。','这是宇宙给你的能量。','你也说过，你不服输。','你一定会成功。','你盘里有驿马，适合走动。','你盘里没有驿马。','9宫和1宫说的是远行。','你的10宫很强。','土星在压着你。','机会很大。','权杖八说的是进展很快。','星币八在讲练手。','圣杯二是两边对等。','宝剑三出来了。','签证应该能下来。','可以买几注号码。','你已经在外面站稳了。','如果你已经结婚了，就好好过日子。','等到大后年再出国。','如果你想移民，就选安静的地方。','你已经走出来了，盘里能看到。','先把手上的三件事写下来，周末挑一件做完。','能下来，而且结果不错。','he said hello.','没写完的句子','能考上，但你得靠硬实力。','它大概率能回来。','别去想考不考得上，先把真题做完。','小吉是说走得顺。','起到的是空亡，先别动。','费了不少心力，最后的结果未必稳当。','容易落空。'],
 ['2028 is the year to push.','2030 is your big year, so go for it.','Take 2028 slow and be careful.','2027 looks fine.','2020 was probably tiring.','This year is wrapping up.','He probably feels confused.','The universe has good vibes for you.','You have clearly been struggling.','You will definitely make it.','You have the Traveling Horse in your chart.','There is no Traveling Horse here.','House 9 and house 1 are about travel.','Your 10th house is strong.','Saturn is slowing you down.','You have a great chance.','The Eight of Wands is about speed.','The Two of Cups shows up.','Your visa will be approved.','Buy a few tickets.',"If you're already abroad, settle in.","If you're already married, talk more.",'When you move abroad, pack light.','If you want to immigrate, pick a quiet place.','The chart shows you already left.','Write down three tasks and finish one this weekend.','加油','Unfinished sentence','You’ll pass if you keep going.','It’s very likely to work out.','Worry about the practice tests, not the result.','Small Luck means it moves along.','Red Mouth warns about arguments.','You may end up with nothing to show for it.','Right now the energy is empty.']]
rows=[]
for e in (0,1):
 F=[zh,en][e];sets=[F,F[:2],cards[e],cards[e]+F,both[e],casts[e],casts[e]+F,[f for f in F if not f['text'].startswith(('以前','眼下','Past'))]]
 for q,f,now,prior in itertools.product(asks[e],sets,[None,*reading.NOW],['','X']):
  h=[dict(q='旧的问题' if not e else 'Old one',a='旧的回答。' if not e else 'Old answer.')] if prior else [];pr=script(turns(dict(history=h),engine.clean),bool(e))
  rows.append(['prompt',[q,f,bool(e),pr,'retry' if prior else '',T if len(f)!=2 else '2026-05-01',now and '.'.join(now)],reading.prompt(q,f,bool(e),pr,'retry' if prior else '',T if len(f)!=2 else '2026-05-01',now),h])
 pad=S[e][27 if not e else 25]
 for q,f,now in itertools.product(asks[e],sets[:4]+[casts[e]],[None,*reading.NOW]):
  for i,s in enumerate(S[e]):
   for text,last,follow in ((s,True,True),(' '.join([S[e][(i*7+j*5)%len(S[e])] for j in range(9)])+'\n\n'+s,i%2==0,i%3==0)):
    known=q+' 2027 '+T+(' 今年快过完了' if i%2 else '')
    rows.append(['check',[text,f,known,q,bool(e),follow,last,now and '.'.join(now)],list(reading.check(text,f,known,q,bool(e),follow,last,now))])
# Advice about elements, with and without balancing elements in the notes.
for e,ss in enumerate((['多添点水，比如条理和流动。','水是业务、贸易这类在人和事之间跑动的事，可以多补点水。','你的幸运色是蓝色。','水星落在你的3宫。','多喝点水，早点睡。','你盘里缺水，生在夏天。','适合做金属性的工作，像法律、质检。','补点土，多穿黄色。','属木的事，教书写作都算。','平时多去水边走走。','办公室放点绿植。','不用为了补水去换工作。','平时多添水。'],['Try to add more "Water" elements, such as structure and flow.','Bring in more Water: sales, trade and travel all count.','Your lucky color is blue.','Your Day Master is Ding Fire, which burns steadily.','Drink more water.','Metal-related work, such as law and quality checks, suits you.','You need more Earth energy, so wear yellow.','Spend time near the water.','Put a fountain on your desk.','You don’t need to add Water by changing jobs.','That is the Water way, so travel more.','Try to find a way to incorporate more "Water" energy, maybe travel.'])):
 for f in ([dict(source='bazi',text=('日主偏弱，喜用神是水、木','Your Day Master is on the weak side, and Water and Wood help balance it')[e])],[dict(source='bazi',text='x')]):
  for s in ss:rows.append(['check',[s,f,'','',bool(e),True,True,None],list(reading.check(s,f,'','',bool(e),True,True,None))])
for x in ('**今年底到明年**\n\n\n- 第一条[1]\n2. 第二条 #','* one\n\n\n\n**two** [3]'):rows.append(['tidy',[x],reading.tidy(x)])
for x in ('去年 2023 年还行，去年 2025 年也行','明年（2028 年）和明年（2027 年）','今年2026年，去年2024','Last year, 2023, was slow. Last year, 2025, was not.','Next year (2029) or next year (2027)','last year, 2027 looks fine'):
 for t in (T,''):rows.append(['dated',[x,t],reading.dated(x,t)])
src='有机会，但要自己推。\n\n2028 年机会多，权杖八说的是进展快，这件事要慢慢来，不要着急，先把手上的做完。';ok='There is a chance, but push for it.\n\n2028 opens doors, and the Eight of Wands is about things moving fast, so finish what is on your desk first and take your time.'
for o in (ok,ok.replace('2028','2029'),ok.replace('Eight of Wands','card'),ok+' 加油','short','',ok*9):rows.append(['bad',[src,o,True,[['权杖八','Eight of Wands']]],translate.bad(src,o,True,[('权杖八','Eight of Wands')])])
for e in (0,1):
 first=[['小吉：能成，多半有人搭把手'],['Small Luck: It can work out']][e];sets=[[dict(lean=n,facts=f) for n,f in zip(ns,(first,['a','b'],['c']))] for ns in ((2,3,1),(1,1,1),(3,2,2),(0,3,1))]
 for d in (['过路考','2027-03-01',''],['Pass my test','2027-03-01','two lessons']):
  for r in ('','x'):
   for c in sets:rows.append(['betprompt',[d,60,c,bool(e),r],bet.betprompt(d,60,c,bool(e),r)])
 yes,no=bet.SAMPLE[e][0][1],bet.SAMPLE[e][1][1];K=bet.KEYS[e];L=yes.split('\n')
 odd=[yes,no,yes.replace('\n','\n\n'),'**'+L[0]+'**\n'+'\n'.join('- '+x for x in L[1:]),'\n'.join(L[:5]),'']+[yes.replace(L[i],K[i]+': '+v) for i,v in ((0,'可能能过'),(0,'maybe you pass'),(0,'过不了，别想了'),(0,"No, you won't pass"),(0,'能过，'*20),(0,'Yes. '*40),(0,'拿下。'),(0,'Yes, it is yours.'),(2,'起到空亡，这次白忙，别抱希望了，先放放。'),(2,'Void came up, and it says there is nothing here for you.'),(1,'1 月 3 日收到没通过的邮件。'),(1,'The examiner says you fail.'),(2,'短'),(3,'你一定能做成，这件事跑不了，放心大胆去做吧。'),(3,'this will definitely work out for you in the end, so go.'),(4,'宇宙会帮你，这件事跑不了，放心大胆去做。'),(5,'中文 mixed'),(4,'x'*600),(6,'one'),(6,'one; two'),(6,'\n1. 一件\n2. 两件\n3. 三件。'))]
 for o in odd:
  for c in sets:rows.append(['betparse',[o,c,bool(e)],bet.betparse(o,c,bool(e))])
json.dump(rows,sys.stdout,ensure_ascii=False)
