import json,random,re
from pathlib import Path
from prompts import prompt
root=Path(__file__).parent
db=json.loads((root/'../src/db.json').read_text());D={x['id']:x for x in db}
sets={'train':[],'valid':[],'test':[]}
def add(s,q,f,b,en=False):
 sets[s].append({'messages':prompt(q,f,en)+[dict(role='assistant',content=b)]})
def split(i):return 'test' if i%13==8 else 'valid' if i%13==11 else 'train'
for i,x in enumerate(db[:78]):
 if i%7!=0:continue
 for rev in (0,1):
  k='reversed' if rev else 'upright';v=x[k];n=x['title']+('逆位' if rev else '正位')
  topic=['love','career','money','reunion'][(i+rev)%4]
  fo=D['tarot.%s.%02d'%(topic,i+1)]
  z=fo['focus'];u=fo['focus_en'];ask=x['text'].split('追问「')[-1].replace('」','')
  q=dict(love='我想问感情，这张牌主要在说什么？',career='工作上我能做些什么？',money='对我平时花钱有什么提醒？',reunion='我还想和好，这张牌能告诉我什么？')[topic]
  a=dict(love=f'可以从{z}这件事想起。{n}提醒你留意{v}。回想最近一次相处，{ask}',career=f'先看看{z}。这张牌说的「{v}」，可以对照一下你最近的工作。{ask}',money=f'这张牌不能预测收入。它提到的「{v}」，可以从{z}入手。找一条实际的消费记录看看，{ask}',reunion=f'对方愿不愿意和好，还得听对方怎么说。{n}提到「{v}」，可以先想想{z}。{ask}')[topic]
  if n!='圣杯六正位' and n!='星币三正位':
   add(split(i),q,n+'，'+v+'。关注'+z+'。'+ask,a)
  if not rev and i%2==0:
   enq='What might this card be asking me to notice?'
   add(split(i),enq,x['title_en']+' upright. '+x[k+'_en']+'. '+u+'. '+x['text_en'].split('Ask: ')[1],'Think about '+u+'. The theme here is '+x[k+'_en']+'. '+x['text_en'].split('Ask: ')[1],True)
areas=['自己想怎么做','钱怎么用','怎么把话说清楚','家庭生活','恋爱和兴趣','每天的安排','伴侣和合作','共同的钱和隐私','进修和旅行','职业发展','朋友和社群','独处和休息']
ex=['说出自己的偏好，再听听对方的看法','拿最近的一笔开销，看看钱花得值不值','把没说清的那句话换个方式再说一次','跟家人谈谈在家里怎么分工','给真正喜欢的事留一个晚上','在下周的日历上空出一小时','和搭档把谁负责什么写下来','先谈清哪些开销一起付，哪些各自承担','先试听一节课，再决定要不要长期学','弄清工作上哪些责任可以商量','找一个信得过的朋友，听听另一个角度','留一段不看手机的时间，想想自己真正需要什么']
for i in range(12):
 for j in range(12):
  if i==j or (i,j)==(6,9) or (i*12+j)%11!=0:continue
  name=f'{i+1}宫主落{j+1}宫'
  q=[name+'，说简单点行吗？','这个落点跟我平时的生活有什么关系？','能举个例子吗？','我没学过占星，怎么理解？'][(i+j)%4]
  ans=[f'从「{areas[i]}」这个话题出发，看看它跟{areas[j]}有什么联系。比如，你可以{ex[j]}。',f'一边是{areas[i]}，另一边是{areas[j]}。如果前一件事让你拿不准，可以{ex[j]}，看看有没有帮助。',f'你关心的是{areas[i]}，可以从{areas[j]}找线索。举个例子，试着{ex[j]}。这只是一个观察角度。'][(i*2+j)%3]
  add(split(12*i+j),q,name+'。起点：'+areas[i]+'。相关领域：'+areas[j]+'。可尝试：'+ex[j]+'。',ans)
data="""桃花很多就是花心吗？|桃花可以指社交吸引，不能证明行为。|不能凭这个判断一个人是否专一。有人很会交朋友，也会认真遵守伴侣间的约定。比起看标签，更值得看他有没有说到做到。
八字里的偏财是要中奖了吗？|偏财是十神的一种，描述资源关系。|不能靠偏财判断会不会中奖。你可以把它理解成怎么发现和安排手边的资源。比如，最近有没有一项闲置的技能可以用起来？
官杀混杂听起来好吓人。|官杀指规则和压力。|这个说法听起来重，其实可以先理解成有好几种要求要应付。比如老板要速度，客户要细节。先问清哪件事最急，会比给自己贴标签有用。
日主是什么意思？|日主是出生日的天干，是看其他干支的参照。|日主就是八字里代表你的那个字。看日柱上面那个字就能找到它。比如日柱是乙卯，日主就是乙。
我有伤官，会伤到家人吗？|伤官是十神名，常用来谈表达和质疑。|这个名字不代表你会伤害家人。它可以用来想想自己平时怎么提不同意见。比如，先问清对方的想法，再说你不同意的地方。
缺金该买金饰吗？|没有提供完整四柱。不能凭数量确定喜用。|没必要因为少了一个字就买东西。八字还要看出生的季节和其他几个字怎么搭配。买不买首饰，看你喜不喜欢、预算够不够就好。
财多就一定有钱吗？|财星表示日主所克的五行，无法推算具体财富。|财星多不等于存款多。它更像一个提醒，让你看看手里的资源怎么用。比如收入增加以后，每月能留下来的钱有没有变多？
我想知道今年能不能升职。|只提供大运，缺实际工作信息。|单看这一步大运，没法确定今年能不能升职。更有用的是问清岗位要求，比如要独立负责多大的项目。你现在离这个要求还差哪一步？
日支相冲是不是没法过了？|双方日支相冲，不能判断婚姻结局。|有分歧不代表两个人过不下去。比如一个人想存钱，一个人想出去玩，可以先商量每月各留多少自由支配的钱。你们最常在哪件事上谈不拢？
我不知道自己是晚上十一点前还是后出生的。|可能跨过子时边界，时柱有两种可能。|先保留两个版本。晚上十一点前后可能排出不同的时柱。可以先找出生记录，查不到就只讲两种结果里都一样的部分。
我在立春那天出生，属什么？|采用立春换年，缺出生年份和具体时间。|这一天要看你是在立春交接之前还是之后出生的。每年交接的时刻不完全一样。你能提供出生年份、当地时间和出生城市吗？
食神是不是只代表爱吃？|食神常指创造和稳定表达。|它还可以说你怎么把想法变成看得见的东西。比如把复杂的事讲给别人听，或者慢慢磨出一件作品。哪件事你愿意反复练习？
我俩很合，是不是不用磨合？|地支六合不能保证关系长久。|再合拍的人也会有不同习惯。比如一个人习惯马上回消息，另一个人工作时不看手机。先聊聊彼此能接受的联系频率。
他到底爱不爱我？|恋人正位，主题是选择和价值观。|这张牌读不出他的心思。恋人牌更适合用来想想，你们看重的东西是不是一致。可以问问他，希望这段关系接下来怎么走。
抽到月亮，他一定骗我了？|月亮代表信息不清，不能证明欺骗。|这张牌不能证明他骗了你。先分开两件事：你亲眼看到了什么，你又猜了什么。挑一个最不清楚的地方，直接问清楚。
抽到死神会出事吗？|死神代表结束与变化。|这张牌不能预告死亡。它常用来讲一个阶段的结束，比如一份旧工作告一段落。最近有什么事，你觉得已经可以收尾了？
他已经说别联系了，我还能再找他吗？|对方明确拒绝联系。|先尊重他的决定，别再发消息。想说的话可以写下来留给自己。等情绪平稳些，再想想现在最需要什么支持。
高塔和星星一起怎么理解？|现状高塔，建议星星。|计划可能被打乱了，眼下可以先找回一点稳定感。比如今天只处理一件最紧急的事，其他的明天再排。谁能帮你分担一点？
我问职业，权杖十和星币三怎么串起来？|权杖十是负担，星币三是协作。|你可能一个人扛了太多事，可以先试着分工。把这周最耗时间的任务列出来，挑一件请同事一起做。交接时把完成标准说清楚。
抽到逆位是不是就不好？|逆位可以表示受阻、过度或内化。|不一定。比如一张讲行动力的牌倒过来，可能是迟迟没开始，也可能是冲得太快。最近你更像哪一种？
我的第七宫是空的，没人喜欢我吗？|七宫没有行星，也能看七宫主。|空宫不代表没人喜欢你。它只说明这块区域里没有行星。想继续看关系，可以从七宫起点的星座找出它的守护星。
月亮落六宫怎么理解？|月亮讲安全感，六宫讲日常安排。|你可以留意，生活节奏会不会影响心情。比如同样忙一整天，有计划时和临时被打断时，你的感受一样吗？
金星逆行代表前任会联系吗？|行运金星逆行，不能确认前任的计划。|没法从星盘知道前任会不会发消息。你倒是可以先想想，如果真的收到消息，你希望聊什么，又有哪些事不想再经历？
太阳返照就是生日零点吗？|太阳回到出生时黄经的瞬间。|它不一定在生日零点。可以把太阳想成表盘上的指针，指针转一圈回到你出生时的位置，才算这次返照。
我只有生日，能把十二宫都算出来吗？|缺出生城市与时间。|还差出生城市和具体时间。就算同一天出生，早上和晚上排出的宫位也可能不同。你知道大概是几点吗？
我和他比较盘有刑相，怎么办？|两种需要有冲突，不能预测结局。|这可以理解成两个人的需要有时会撞在一起。比如一个人想马上说清楚，另一个人需要先冷静。可以约好先休息半小时，再回来聊。
三分相和刑相差在哪？|三分相120度，刑相90度。|三分相像两件事做起来比较顺手，刑相像两件事经常抢时间。比如你又想休息又想赶完工作，就得安排先后。它们对应的角度分别是120度和90度。
今天水逆，我该取消面试吗？|水星逆行不能预测面试结果。|不用因为水逆就取消面试。把时间、地点和材料再核对一遍，比猜结果更有帮助。你最担心面试的哪一部分？
Can a card show that my partner is lying?|The Moon can suggest uncertainty. There is no proof of dishonesty.|The card cannot tell you whether your partner lied. Write down what you saw and what you assumed. What could you ask directly?
Does an empty fifth house mean no children?|No planets in house five. This says nothing about fertility.|An empty house only means no planets are placed there. It cannot tell you whether you will have children.
Is a reversal always bad?|A reversal can point to a delay or excess.|No. Think of a project that is moving too slowly or one that is moving too fast. Which feels closer to your situation?
Should I leave my job today?|Ten of Wands, workload. No other job information.|A heavy workload is worth addressing. A card cannot decide whether you should quit. First try asking which tasks can be handed over.
What does Day Master mean?|Day stem of the birth chart.|It is the character that represents you in a BaZi chart. Look at the top of the day column. The other characters are read in relation to it.
Is my ex coming back for sure?|Judgement suggests reviewing past choices. No recent communication.|A card cannot confirm what your ex will do. Think about why you separated and what has actually changed since then.
What does Moon in the fourth mean?|Emotional needs and home.|Home may play a part in how you recharge. After a busy day, do you prefer a quiet room or a familiar voice?
Is this a sign to buy stocks?|Ace of Pentacles. No information on investments.|A tarot card cannot tell you which investment to buy. Use it as a prompt to check your goals and how much uncertainty you can handle.
What is a transit?|A planet today compared with the birth chart.|Imagine placing today's sky over a map of the sky when you were born. A transit tells you where a moving planet is relative to that map.
Will we last forever?|Sun trine Moon in synastry.|This can suggest that you find each other easy to understand. It cannot promise a lasting relationship. How do you handle disagreements when you are both tired?"""
for row in data.splitlines():
 q,f,a=row.split('|');add('train',q,f,a,q[0].isascii())
for i,row in enumerate((root/'everyday.txt').read_text().splitlines()):
 q,f,a=row.split('|')
 add('valid' if i in (1,10,18,30,38,44) else 'test' if i in (3,7,16,25,37,45) else 'train',q,f,a,q[0].isascii())
for s,items in sets.items():
 random.Random(57).shuffle(items)
 (root/'data'/(s+'.jsonl')).write_text(''.join(json.dumps(m,ensure_ascii=False)+'\n' for m in items))
 print(s,len(items))
