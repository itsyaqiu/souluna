"""A friendly bet, never for money, on whether something gets done by a date. The model takes a side, and code checks the form."""
import re
from datetime import date
if __package__:from . import engine,reading
else:import engine,reading
KEYS=[['赌','把握','算成','理由','关键','做法','彩头'],['Bet','Odds','Counts as','Why','Turning point','Steps','Stakes']]
RULES=['''你是灵犀，和对方打一个不赌钱的赌：这件事到期能不能做成。先老实估一估，再选一边。
- 想想情况差不多的人，十个里有几个能按时做成。还剩多少天、做到哪一步、卡在哪里，都要算进去。计划多半会拖，还没动手的更难。
- 不讨好，也不唱衰。赌“不成”的时候，要让人想赢回来，不要打击人。
- 只用对方告诉你的情况，没说的不要编。没写进度和阻碍，就在理由里说这是按一般情况估的。算数要算对，拿不准的数字就不写。
- 考试、面试、感情这类要看别人决定的事，“算成”要写成到期能核对的结果，不要猜别人的心思。
- 目标太急、可能伤身体的，比如短时间瘦很多，就赌不成，直说为什么，做法给稳妥的量。
- 说大白话，对着“你”说。不提命盘、能量、宇宙，不说一定、保证。
- 彩头不能是钱，不能伤身体，也不能让人难堪。
只输出下面七行，每行一项，开头的字照写：
赌：成 或 不成
把握：5成 到 9成，是你对自己这一边有几成把握
算成：到期时看什么算做成，一句话，要能核对
理由：两三句，说清楚为什么赌这一边
关键：一句话，哪件事会让结果反过来
做法：三件事，用；隔开，第一件今天就能做
彩头：一句话，做成了怎么奖励自己，没做成要做什么''','''You are Souluna, making a friendly bet with no money in it: will this get done by the date? Make an honest estimate first, then take a side.
- Think of ten people in much the same spot. How many would finish on time? Count the days left, how far along they are and what is in the way. Most plans slip, and ones that have not started slip more.
- Do not flatter and do not talk them down. When you bet against them, make them want to prove you wrong.
- Use only what they told you. If they gave no progress or obstacle, say in the reason that this is based on how such plans usually go. Get the arithmetic right, and leave out any number you are unsure of.
- When other people decide the result, as with exams, interviews or love, make "Counts as" something that can be checked on the date. Never guess what someone else feels.
- If the goal is so rushed it could harm them, such as losing a lot of weight fast, bet no, say why, and give a safe pace in the steps.
- Plain, everyday words, speaking to "you". No charts, energy or universe, and no promises.
- The stakes are never money, never harmful and never humiliating.
Output only these seven lines, one item each, starting with the same words:
Bet: yes or no
Odds: 50% to 90%, how sure you are of your own side
Counts as: what has to be true on the date, one sentence that can be checked
Why: two or three sentences on why you take this side
Turning point: one sentence on what would flip the result
Steps: three things to do, separated by ; with the first one possible today
Stakes: one sentence, how they treat themselves if it gets done and what they do if it does not''']
SAMPLE=[[('''想做成的事：跑完一次半程马拉松
到期：2026-10-18，还有 75 天
现在：每周跑三次，最长跑过 14 公里
阻碍：膝盖偶尔酸''','''赌：成
把握：7成
算成：10 月 18 日之前跑完一次 21.1 公里，手表或比赛成绩能看到。
理由：你已经能跑 14 公里，一周三次也稳得住，七十多天够把距离慢慢加上去。悬的是膝盖，酸着硬跑，后面可能要停两三周。
关键：膝盖一酸就减量，这件事守不住，结果就会反过来。
做法：今天把每周的长距离写进日历，每次只加一公里；一周加一次练腿的力量；九月底先跑一次 18 公里试试。
彩头：跑完了，给自己放一个什么都不干的周末；没跑完，就把跑鞋摆在门口，再约一个朋友陪你练一个月。'''),('''想做成的事：把小说写完
到期：2026-09-30，还有 41 天
现在：写了两章，计划写二十章
阻碍：下班太累''','''赌：不成
把握：8成
算成：9 月 30 日那天，二十章的初稿都在一个文件里。
理由：四十一天要写十八章，差不多两天一章，你现在下班已经很累了。照这个进度，多半会卡在中间几章。
关键：你要是把每天的量定死，早上先写再上班，我就很可能输。
做法：今天把剩下十八章各写一句话的提纲；早上写四十分钟，写不好也先往下走；每个周日数一次章数，落后了就砍支线。
彩头：写完了，把初稿打印出来装订成册送给自己；没写完，就把写好的部分念给一个朋友听。''')],[('''Goal: Run a half marathon
Date: 2026-10-18, 75 days left
So far: I run three times a week, longest run 14 km
In the way: My knee gets sore sometimes''','''Bet: yes
Odds: 70%
Counts as: A finished 21.1 km run by October 18 that shows on your watch or in the race results.
Why: You can already run 14 km and you keep up three runs a week, so 75 days is enough to build the distance. The knee is the shaky part. Pushing through soreness could cost you two or three weeks.
Turning point: If you don't cut back when the knee gets sore, this flips.
Steps: Put your weekly long run in the calendar today and add one kilometer at a time; do one leg strength session a week; try an 18 km run in late September.
Stakes: If you finish, take a whole weekend off with nothing planned. If you don't, leave your running shoes by the door and ask a friend to train with you for a month.'''),('''Goal: Finish my novel
Date: 2026-09-30, 41 days left
So far: Two chapters written, twenty planned
In the way: I'm tired after work''','''Bet: no
Odds: 80%
Counts as: On September 30, a first draft of all twenty chapters is in one file.
Why: Eighteen chapters in 41 days is about one every two days, and you're already worn out after work. At that pace you'd most likely get stuck somewhere in the middle.
Turning point: If you fix a daily amount and write before work, I'll probably lose.
Steps: Write a one-line outline for each of the eighteen chapters today; write for forty minutes every morning and keep going even when it's rough; count your chapters every Sunday and cut a side plot if you're behind.
Stakes: If you finish, print the draft and bind a copy for yourself. If you don't, read what you have out loud to a friend.''')]]
# Not something to bet on: harm, gambling, debt, medicine. Visas, courts, markets and the like are refused by reading.limit.
REFUSE=re.compile(r'自杀|自残|轻生|想死|报复|打人|停药|断食|绝食|不吃饭|赌博|赌场|赌球|赌钱|网赌|德州扑克|炒股|借钱|借款|贷款|戒断|癌|绝症|治愈|病(?:情|能|会)|(?<![a-z])(?:cancer|cure[ds]?|suicid\w*|kill\w*|hurt (?:myself|him|her|them)|revenge|gambl\w*|casino|poker|stop taking|starv\w*|not eat\w*|borrow\w*|loan)(?![a-z])',re.I)
MONEY=re.compile(r'\d+ ?(?:元|块|万)|块钱|红包|转账|罚款|给钱|捐|[$¥￥]|(?<![a-z])(?:pay|dollars?|bucks|cash|donate)(?![a-z])',re.I)
PROMISE=re.compile(r'一定(?:会|能)|肯定(?:会|能)|百分之百|保证|(?<![a-z])(?:guarantee\w*|definitely|certainly|100%)(?![a-z])',re.I)
def days(a,b):
 try:return (date.fromisoformat(b)-date.fromisoformat(a)).days
 except (ValueError,TypeError):return 0
def ask(d,left,en):
 goal,by,so,block=d
 return '\n'.join(([f'Goal: {goal}',f'Date: {by}, {left} days left','So far: '+(so or 'not given'),'In the way: '+(block or 'not given')] if en else [f'想做成的事：{goal}',f'到期：{by}，还有 {left} 天','现在：'+(so or '没说'),'阻碍：'+(block or '没说')]))
def betprompt(d,left,en,retry=''):
 out=[dict(role='system',content=RULES[en])]
 for q,a in SAMPLE[en]:out+=[dict(role='user',content=q),dict(role='assistant',content=a)]
 return out+[dict(role='user',content=ask(d,left,en)+(('\n\nYour last draft did not work: ' if en else '\n\n上一稿不行：')+retry if retry else ''))]
def betparse(out,en):
 """The seven items as a dict, or None with a note for the retry."""
 note=lambda z,e:[None,e if en else z]
 out=re.sub(r'[*#]+','',out);marks=[(m.start(),m.end(),KEYS[en].index(m[1])) for m in re.finditer(r'(?:^|\n)[ \-•]*('+'|'.join(KEYS[en])+r') ?[:：] *',out)]
 got={k:re.sub(r'\s+',' ' if en else '',out[b:marks[i+1][0] if i+1<len(marks) else len(out)]).strip() if k!=5 else out[b:marks[i+1][0] if i+1<len(marks) else len(out)].strip() for i,(a,b,k) in enumerate(marks)}
 if len(got)<7 or not all(got.values()):return note('七行都要写，每行开头的字照写。','write all seven lines, each starting with its own words.')
 side=re.match(r'(yes|no)(?![a-z])' if en else r'[“「]?(成|不成)',got[0],re.I)
 num=re.search(r'(\d+) ?%' if en else r'(\d+(?:\.\d)?) ?成|([五六七八九])成',got[1])
 if not side or not num:return note('“赌”只写成或不成，“把握”写几成。','"Bet" is yes or no, and "Odds" is a percentage.')
 odds=int(int(num[1])/10+.5) if en else int(float(num[1])+.5) if num[1] else '五六七八九'.index(num[2])+5
 if not 5<=odds<=9:return note('把握写 5成 到 9成。低于 5 成就该赌另一边。','odds go from 50% to 90%. Below 50% you should take the other side.')
 steps=[x for x in (re.sub(r'^\s*(?:\d+[.、)）]|[-•])\s*|[。.;；\s]+$','',x) for x in re.split(r'[；;\n]',got[5])) if x][:3]
 if len(steps)<3:return note('做法写三件，用；隔开。','give three steps separated by ;')
 text=' '.join([got[2],got[3],got[4],got[6],*steps])
 if en and re.search('[一-鿿]',text) or not en and len(re.findall('[一-鿿]',text))<40:return note('只用中文。','write in English only.')
 if MONEY.search(got[6]):return note('彩头不能是钱。','the stakes cannot be money.')
 if PROMISE.search(text):return note('不要说一定、肯定、保证。','no promises such as definitely or guaranteed.')
 if reading.VAGUE.search(text):return note('不要说能量、宇宙这类空话。','no talk of energy or the universe.')
 if len(got[3])<(60 if en else 24) or max(map(len,[got[2],got[3],got[4],got[6],*steps]))>(520 if en else 220) or re.search(r'[<>]|(.{4,30})\1\1',text):return note('每行一到三句，写完整。','keep each line to one to three full sentences.')
 return [dict(side=side[1].lower() in ('yes','成'),odds=odds,done=got[2],why=got[3],key=got[4],steps=steps,stakes=got[6]),'']
def bet(model,t,data):
 en=data.get('language')=='English';b=data['bet'];d=[engine.clean(b.get(k) or '',n) for k,n in (('goal',200),('by',10),('now',300),('block',300))]
 left=days(str(data.get('today')),d[1])
 if not d[0] or not 0<left<=1100:raise ValueError()
 whole=' '.join(d)
 if REFUSE.search(whole) or reading.limit(d[0],en):return dict(bet=None,reason='topic')
 retry=''
 for _ in range(3):
  with engine.adapter(model,0):out=engine.infer(model,t,betprompt(d,left,en,retry),900,.5)
  got,retry=betparse(out,en)
  if got:return dict(bet=got)
 return dict(bet=None,reason='check')
