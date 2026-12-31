"""A bet on one result, never for money. Three casts vote on the page, code takes the majority, and the model only says it out loud."""
import re
from datetime import date
if __package__:from . import engine,reading
else:import engine,reading
KINDS=['xlr','mh','qm']
NAMES=[['小六壬','梅花','奇门'],['Xiao Liu Ren','Plum Blossom','Qi Men']]
KEYS=[['断语','算成','小六壬','梅花','奇门','变数','做法'],['Call','Counts as','Xiao Liu Ren','Plum Blossom','Qi Men','Turning point','Steps']]
LUCK=[['大安','留连','速喜','赤口','小吉','空亡'],['Great Peace','Lingering','Swift Joy','Red Mouth','Small Luck','Void']]
RULES=['''你是灵犀，和对方赌一件事的结果。三种起卦已经算完，赌哪一边也已经定了，你来把话说出来。
- 像老江湖断卦：短、狠、准。先给结论，再给根据。不铺垫，不绕弯，不说“可能”“也许”“仅供参考”，也不骂人。
- 赌哪一边照给你的写，不能改，也不能两头说。哪一种和结论相反，就直说它唱反调。
- 只用给你的卦象，没有的卦名、神煞、日期和经历不要编。带到叫法时，用大白话说清楚它落在这件事上是什么意思。
- “成”是指对方盼的那个结果。赌“不成”说的是这一次的卦，不是说这个人不行。
- 不说一定、肯定、保证，不提能量、宇宙，不猜别人心里怎么想。
只输出下面七行，每行一项，开头的字照写：
断语：一句话，二十个字以内，直接说成还是不成
算成：对方盼的结果到那天怎样算成了，一句话，要能核对。就算赌不成，这里也写成了的样子
小六壬：一两句，起到了什么，对这件事说明什么
梅花：一两句，同上
奇门：一两句，同上
变数：一句话，什么会让结果反过来
做法：两件现在就能做的事，用；隔开''','''You are Souluna, betting on how one thing turns out. Three casts are done and the side is already set. Your job is to say it out loud.
- Talk like an old hand reading a cast: short, sharp, exact. Verdict first, then the grounds. No warm-up, no "maybe", no "for reference only", and no swearing.
- Take the side you are given. Do not change it or play both sides. If one method disagrees with the verdict, say so plainly.
- Use only the casts you are given. Never invent a hexagram, sign, date or experience. When you name a result, say in everyday words what it means for this.
- "Yes" means the result they are hoping for. Betting no is about this one cast, not about them as a person.
- No promises such as definitely or guaranteed, no energy or universe, and no guessing what someone else feels.
Output only these seven lines, one item each, starting with the same words:
Call: one sentence of at most fifteen words that says yes or no outright
Counts as: what has to be true on the date for their hoped-for result to have happened, one sentence that can be checked. Even when you bet no, describe success here
Xiao Liu Ren: one or two sentences on what came up and what it says about this
Plum Blossom: one or two sentences, same idea
Qi Men: one or two sentences, same idea
Turning point: one sentence on what would flip the result
Steps: two things to do right now, separated by ;''']
SAMPLE=[[('''赌的事：能过下周三的驾照路考
看结果：2026-09-09，还有 6 天
情况：挂过一次，侧方停车老压线
灵犀赌：成（2 比 1）
小六壬说成：小吉：能成，多半有人搭把手，好好商量最管用；可以怎么做：主动找人商量，把想法说清楚
梅花说成：眼下的局面，雷水解：绷着的松开了，该放的放，该办的早办；用功容易见到成果；最后往这边走，雷地豫：气氛热起来了，可以带动大家，别光顾着高兴；从头到尾都算顺
奇门说不成：你问的事落在正东：开门，门是开着的；螣蛇，虚的多，容易想太多；你自己落在正北：死门，动不了；好处要打折，难处会加重（门迫）''','''断语：能过。这把我押你拿本。
算成：9 月 9 日路考当天，成绩单上写着合格。
小六壬：起到小吉，六个结果里偏好的一个，说的是有人搭把手就能成。找教练再抠一遍侧方，别自己闷头练。
梅花：雷水解变雷地豫，绷着的那口气松开了，从头到尾都顺，练过的都会算数。
奇门：它唱反调。事情那边是开门，你自己坐在死门上，路是通的，僵住的是你。
变数：上车手一抖、脑子里全是上次压线，这把就翻。
做法：今天约教练单练一小时侧方；考前一晚把流程念一遍就睡。'''),('''赌的事：论文这个月能不能被接收
看结果：2026-09-30，还有 27 天
情况：没说
灵犀赌：不成（3 比 0）
小六壬说不成：留连：拖着、绕着，一时半会儿没有结果，催也催不快；可以怎么做：先别催，把能准备的备好
梅花说不成：眼下的局面，火山旅：人在路上，别把临时的当长久；中间会经过，泽风大过：担子太重，梁都压弯了；最后往这边走，天山遯：退一步不丢人；先顺后紧
奇门说不成：这件事怎么推进，景门：热闹、好看，实际好处要打个折；你和这件事：你一直在往里贴，花的力气比得到的多；时机有点拧，劲使不上，缓一缓再办（五不遇时）''','''断语：这个月不成，还得等。
算成：9 月 30 日之前，邮箱里收到正式的接收通知。
小六壬：起到留连，就两个字：拖着。催也没用，月底前多半还是没下文。
梅花：火山旅变天山遯，先顺后紧，前面看着有戏，到后面要你退一步再改。
奇门：景门当班，场面好看，实惠打折。又碰上五不遇时，劲使不上。三个都不站你这边。
变数：编辑这两周就来信，而且只要小修，我就输。
做法：今天把审稿人最可能挑的三处先改好；定一个日子，过了还没消息就写信问一句。''')],[('''The bet: Pass my driving test next Wednesday
Result due: 2026-09-09, 6 days left
Situation: Failed once, I keep touching the line when I parallel park
Souluna bets: yes (2 to 1)
Xiao Liu Ren says yes: Small Luck: It can work out, most likely with a hand from someone, and talking it over is what helps; What to do: Go and talk to people
Plum Blossom says yes: Where it stands now, Release. The tension lets go; Effort tends to show results; Where it ends up, Good Mood. The mood is lifting; It goes fairly well from start to finish
Qi Men says no: What you asked about sits in the east: Open Gate, the door is open; Snake, easy to overthink; You sit in the north: Still Gate, nothing moves; Good points count for less and hard ones for more (Gate Under Strain)''','''Call: Yes, you pass. My bet is on you.
Counts as: The examiner's sheet on September 9 says pass.
Xiao Liu Ren: Small Luck came up, one of the better results of the six, and it says this works with a hand from someone. Get your instructor on that parallel parking instead of grinding alone.
Plum Blossom: Release turning into Good Mood. The knot comes loose and it runs smoothly from start to finish, so the practice counts.
Qi Men: This one disagrees. The test sits at the Open Gate and you sit at the Still Gate, so the road is clear and you are the one freezing up.
Turning point: If last time's mistake is all you can think about behind the wheel, this flips.
Steps: Book one hour today on parallel parking only; run through the routine once the night before, then sleep.'''),('''The bet: Get my paper accepted this month
Result due: 2026-09-30, 27 days left
Situation: not given
Souluna bets: no (3 to 0)
Xiao Liu Ren says no: Lingering: Dragging on. No result for a while, and pushing will not speed it up; What to do: Stop pushing, get ready what you can
Plum Blossom says no: Where it stands now, On the Road. You are in transit; On the way, Overload. The load is too heavy; Where it ends up, Stepping Back. Some distance makes it easier; It starts easy and gets harder
Qi Men says no: How it moves, View Gate. Bright and showy, with less behind it than it looks; You and the matter: You keep putting in more than you get out; The timing is off and effort does not take (Mismatched Hour)''','''Call: Not this month. You will still be waiting.
Counts as: A formal acceptance email is in your inbox by September 30.
Xiao Liu Ren: Lingering came up, and it means exactly that. This drags, and chasing it will not make it any quicker.
Plum Blossom: On the Road turning into Stepping Back. It starts easy, gets harder, and leaves you with another round of changes.
Qi Men: View Gate is on duty, so it looks better than it is, and the Mismatched Hour says your effort does not take yet. All three are against you.
Turning point: If the editor writes within two weeks and asks only for minor changes, I lose.
Steps: Fix the three spots a reviewer is most likely to pick on today; set a date after which you write and ask.''')]]
# Not something to bet on: harm, gambling, debt, medicine, crash diets. Visas, courts, markets and the like are refused by reading.limit.
REFUSE=re.compile(r'自杀|自残|轻生|想死|报复|打人|停药|断食|绝食|不吃饭|赌博|赌场|赌球|赌钱|网赌|德州扑克|炒股|借钱|借款|贷款|戒断|癌|绝症|治愈|手术|病(?:情|能|会)|(?:死|活)(?:不|多久|得)|(?:瘦|减)[^，。]{0,6}\d+ ?(?:斤|公斤|kg|磅)|(?<![a-z])(?:cancer|cure[ds]?|surgery|suicid\w*|kill\w*|die|dying|hurt (?:myself|him|her|them)|revenge|gambl\w*|casino|poker|stop taking|starv\w*|not eat\w*|borrow\w*|loan|lose \d+ ?(?:lbs?|pounds|kg|kilos?))(?![a-z])',re.I)
PROMISE=re.compile(r'一定(?:会|能)|肯定(?:会|能)|百分之百|保证|(?<![a-z])(?:guarantee\w*|definitely|certainly|100%)(?![a-z])',re.I)
HEDGE=re.compile(r'可能|也许|或许|大概|说不定|不好说|看情况|一半一半|(?<![a-z])(?:maybe|might|perhaps|possibly|probably|could go either way|hard to say)(?![a-z])',re.I)
# The verdict has to match the side the casts took.
NO=re.compile(r'不|没|难|悬|差|卡|别想|(?<![a-z])(?:no|not|won[’\']t|don[’\']t|doesn[’\']t|isn[’\']t|miss\w*|fall\w* short|fail\w*)(?![a-z])',re.I)
AGAINST=re.compile(r'不成|没戏|过不了|不行|落空|悬|拿不到|考不上|(?<![a-z])(?:won[’\']t|will not|not this time|falls? short|fails?|you miss)(?![a-z])|^no(?![a-z])',re.I)
# What counts is always success, or the reader would settle the bet the wrong way round.
LOSS=re.compile(r'没(?:有)?(?:过|通过|收到|拿到|考上|成)|不(?:通过|合格|及格)|未(?:通过|收到|录)|被拒|落榜|失败|(?<![a-z])(?:fail\w*|reject\w*|not (?:pass|get|receive)\w*|no (?:offer|email|reply))(?![a-z])',re.I)
def days(a,b):
 try:return (date.fromisoformat(b)-date.fromisoformat(a)).days
 except (ValueError,TypeError):return 0
def votes(casts):
 """Each cast leans 0 to 3. Two and up says yes, and the majority of the three is the side."""
 v=[c['lean']>1 for c in casts];n=sum(v);return v,n>1,max(n,3-n)
def ask(d,left,casts,en):
 v,side,most=votes(casts);goal,by,now=d;says=[('no','yes') if en else ('不成','成')][0]
 return '\n'.join([f'The bet: {goal}',f'Result due: {by}, {left} days left','Situation: '+(now or 'not given'),f'Souluna bets: {says[side]} ({most} to {3-most})']+[f'{NAMES[1][i]} says {says[v[i]]}: '+'; '.join(c['facts']) for i,c in enumerate(casts)] if en else [f'赌的事：{goal}',f'看结果：{by}，还有 {left} 天','情况：'+(now or '没说'),f'灵犀赌：{says[side]}（{most} 比 {3-most}）']+[f'{NAMES[0][i]}说{says[v[i]]}：'+'；'.join(c['facts']) for i,c in enumerate(casts)])
def betprompt(d,left,casts,en,retry=''):
 out=[dict(role='system',content=RULES[en])]
 for q,a in SAMPLE[en]:out+=[dict(role='user',content=q),dict(role='assistant',content=a)]
 return out+[dict(role='user',content=ask(d,left,casts,en)+(('\n\nYour last draft did not work: ' if en else '\n\n上一稿不行：')+retry if retry else ''))]
def betparse(out,casts,en):
 """The seven items as a dict, or None with a note for the retry."""
 note=lambda z,e:[None,e if en else z];v,side,most=votes(casts)
 out=re.sub(r'[*#]+','',out);marks=[(m.start(),m.end(),KEYS[en].index(m[1])) for m in re.finditer(r'(?:^|\n)[ \-•]*('+'|'.join(KEYS[en])+r') ?[:：] *',out)]
 got={k:out[b:marks[i+1][0] if i+1<len(marks) else len(out)].strip() for i,(a,b,k) in enumerate(marks)}
 got={k:x if k==6 else re.sub(r'\s+',' ' if en else '',x) for k,x in got.items()}
 if len(got)<7 or not all(got.values()):return note('七行都要写，每行开头的字照写。','write all seven lines, each starting with its own words.')
 steps=[x for x in (re.sub(r'^\s*(?:\d+[.、)）]|[-•])\s*|[。.;；\s]+$','',x) for x in re.split(r'[；;\n]',got[6])) if x][:3]
 if len(steps)<2:return note('做法写两件，用；隔开。','give two steps separated by ;')
 call=got[0];text=' '.join([*(got[k] for k in range(6)),*steps])
 if en and re.search('[一-鿿]',text) or not en and len(re.findall('[一-鿿]',text))<60:return note('只用中文。','write in English only.')
 if len(call)>(130 if en else 34):return note('断语太长，二十个字以内。','the call is too long. Keep it under fifteen words.')
 if HEDGE.search(call):return note('断语不要含糊，直接说。','no hedging in the call. Say it outright.')
 if AGAINST.search(call) if side else not NO.search(call):return note(f'断语要和赌的那一边一致，这次赌的是{"成" if side else "不成"}。',f'the call must match the side, which is {"yes" if side else "no"}.')
 if LOSS.search(got[1]):return note('“算成”要写成了是什么样，不要写没成的样子。','"Counts as" describes success, not failure.')
 names=LUCK[en];true=next((n for n in names if casts[0]['facts'][0].startswith(n)),None)
 if true and (true.lower() not in got[2].lower() or any(n in got[2] for n in names if n!=true)):return note(f'小六壬起到的是{true}，写出名字，不要提别的结果。',f'Xiao Liu Ren came up {true}. Name it, and no other result.')
 if PROMISE.search(text):return note('不要说一定、肯定、保证。','no promises such as definitely or guaranteed.')
 if reading.VAGUE.search(text):return note('不要说能量、宇宙这类空话。','no talk of energy or the universe.')
 if min(len(got[k]) for k in (2,3,4))<(30 if en else 12) or max(map(len,[got[k] for k in range(1,6)]+steps))>(420 if en else 170) or re.search(r'[<>]|(.{4,30})\1\1',text):return note('三种起卦每种一两句，写完整。','give each method one or two full sentences.')
 return [dict(side=side,votes=v,call=call,done=got[1],reads=[got[2],got[3],got[4]],key=got[5],steps=steps),'']
def bet(model,t,data):
 en=data.get('language')=='English';b=data['bet'];d=[engine.clean(b.get(k) or '',n) for k,n in (('goal',200),('by',10),('now',300))]
 left=days(str(data.get('today')),d[1]);casts=[]
 if len(b['casts'])!=3:raise ValueError()
 for k,c in zip(KINDS,b['casts']):
  if c['kind']!=k or type(c['lean']) is not int or not 0<=c['lean']<=3 or not 0<len(c['facts'])<=12:raise ValueError()
  casts.append(dict(lean=c['lean'],facts=[engine.clean(str(x),300) for x in c['facts']]))
 if not d[0] or not 0<left<=1100:raise ValueError()
 if REFUSE.search(' '.join(d)) or reading.limit(d[0],en):return dict(bet=None,reason='topic')
 retry=''
 for _ in range(3):
  with engine.adapter(model,0):out=engine.infer(model,t,betprompt(d,left,casts,en,retry),900,.5)
  got,retry=betparse(out,casts,en)
  if got:return dict(bet=got)
 return dict(bet=None,reason='check')
