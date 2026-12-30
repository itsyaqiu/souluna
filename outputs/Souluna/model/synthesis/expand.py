"""Bilingual editorial records for Souluna. Run with work/ml/bin/python."""
from pathlib import Path
import json
P=Path(__file__).parent
src=P.parents[1]/'src'
def pair(s): 
 v=s.split('|')
 assert len(v)==2
 return v
rows=json.loads((src/'topics.json').read_text())
names=['academics','family','friends','growth']
rows=[x for x in rows if x['topic'] not in names]
def add(key,label,houses,planets,gods,limit,check,angles,cases):
 z,e=pair(label)
 reasons=list(map(pair,angles))
 cases=[line.split('|') for line in cases]
 assert all(len(r)==4 for r in cases)
 actions=[x[2:] for x in cases];questions=[x[:2] for x in cases]
 for (domain,cn,en),why in zip([('astro','星盘','Astrology'),('bazi','八字','BaZi'),('tarot','塔罗','Tarot')],reasons):
  rows.append(dict(id=f'topic.{key}.{domain}',domain=domain,topic=key,category='专题解读',title=z+' · '+cn,title_en=e+' · '+en,aliases=[z],aliases_en=[e],text=z+'｜'+why[0]+pair(limit)[0]+pair(check)[0],text_en=e+' | '+' '.join([why[1],pair(limit)[1],pair(check)[1]]),reason=why,limit=pair(limit),missing=pair(check),houses=houses,planets=planets,gods=gods,actions=actions,questions=questions,refs=['P']))
 for i,(q,u,a,b) in enumerate(cases):
  rows.append(dict(id=f'guide.{key}.{i}',domain='dialogue',topic=key,category='情境问答',title=q,title_en=u,aliases=[z],aliases_en=[e],text=q+'｜'+a+pair(limit)[0],text_en=u+' | '+b+' '+pair(limit)[1],refs=['P']))
add('academics','学业|Academics',[3,9,6],['Mercury','Jupiter'],[8,9,2,3],
'不能凭这些线索断定分数、录取或学习能力。|These symbols cannot establish grades, admission or ability.',
'先确认目标、剩余时间和最近一次作业的反馈。|Check the goal, time available and feedback on the last assignment.',[
'第三宫可用来聊平时怎么学，第九宫看进修方向，第六宫看安排。第三宫主落十一宫时，可以比较自学和同伴讨论的效果。|House 3 frames everyday learning, 9 further study and 6 routines. If the third ruler falls in 11, compare studying alone with discussing work with peers.',
'可以借印星讨论资料和指导，借食伤讨论把知识讲出来的过程。看懂例题和独立解题是两件事。|Resource can prompt questions about guidance and materials. Output invites a check on explaining a concept without looking at the example.',
'复习时，星币八可以提示重复练习，隐士提示独立复盘。若阻碍位是星币八，检查是否一直在重复已经会的题型。|For revision, the Eight of Pentacles suggests practice and the Hermit a private review. In the obstacle position, check whether you keep drilling only familiar problems.'],[
'我的学习方法哪里可以改一改？|How can I improve the way I study?|合上笔记，试着把今天学的一点讲给同学听。卡住的那一步就是下次复习的起点。|Close your notes and explain one idea to a classmate. Start your next review where the explanation broke down.',
'考试快到了，复习怎么安排？|How should I prepare for my exam?|从最近一次练习中挑三道错题，分清没读懂题、忘了步骤和来不及做，先练最常出错的那一类。|Take three recent mistakes. Separate misreading, missing a step and running out of time. Practise the most frequent issue first.',
'我该怎么选专业？|How do I choose a major?|找两个专业各一份入门作业，分别试做半小时，记下遇到困难后还想继续的是哪一份。|Try an introductory assignment from each major for half an hour. Which one still holds your interest when you get stuck?'])
add('family','家庭|Family',[4,3,6],['Moon','Saturn'],[7,9,0,1],
'无法替家人判断他们的想法，也不能推断家庭成员的健康。|A reading cannot reveal relatives’ thoughts or health.',
'区分谁已经答应了什么，哪些还只是期待。|Separate confirmed commitments from expectations.',[
'第四宫看家和归属感，第三宫看沟通，第六宫看日常分工。四宫主落六宫时，可把笼统的家庭压力拆成具体的家务和时间。|House 4 concerns home, 3 communication and 6 routines. A fourth ruler in 6 invites a closer look at which chores take time.',
'借正官讨论约定，印星讨论支持，比劫讨论分担。谁实际有空应当直接核实，不能从十神推出谁必须照顾谁。|Officer can frame agreements, Resource support and peer stars shared tasks. Ask who has time rather than assigning family duties by a chart.',
'权杖十可以提示责任集中，正义可以提示重谈分工。若家人已答应帮忙，进一步核对交接细节。|The Ten of Wands can flag concentrated duties and Justice can invite a review of fairness. If help is confirmed, clarify the handoff.'],[
'我和家人意见不合，怎么开口？|How can I talk through a family disagreement?|先挑一件最近发生的事，说清它给你带来的影响。请家人也说说他们最担心的地方，先确认双方说的是同一件事。|Pick one recent incident and describe its effect on you. Ask what worried your family most and check that you are discussing the same issue.',
'家务总落在我身上，怎么分担？|How can we share household chores more fairly?|把这周谁做了什么、花了多久列出来，连提醒和采购也算上。先协商一项能完整交出去的事情。|List tasks and time this week, including reminders and shopping. Agree on one responsibility another person can own from start to finish.',
'父母希望我搬回家，我该答应吗？|Should I move back in with my parents?|先问清他们需要的是陪伴还是实际帮忙。把同住、定期探望和临时帮忙三种安排的时间成本分别算一下。|Ask whether they want company or practical help. Compare the time involved in living together, regular visits and occasional help.'])
add('friends','人际关系|Friendships',[11,3,7],['Mercury','Venus'],[0,1,2,3],
'不能据此判断谁真心、谁在背后议论你。|A reading cannot identify hidden motives or gossip.',
'先看具体说过什么、做过什么，以及对方有没有提出界限。|Start with observable words, actions and boundaries.',[
'第十一宫看朋友圈与群体，第三宫看沟通，第七宫看一对一合作。十一宫主落三宫时，可以对照群聊和单独交谈的差别。|House 11 frames groups, 3 communication and 7 partnerships. With the eleventh ruler in 3, compare a group chat with a private exchange.',
'借比肩讨论平等，劫财讨论共同投入，食伤讨论表达。不要用单一十神给朋友贴标签。|Peer stars prompt questions about equality and shared effort. Output can frame self-expression. A single marker cannot define a friend.',
'圣杯三可以提示友伴支持，月亮提醒你区分事实和猜测。对方已拒绝联系时，任何牌面都不能代替许可。|The Three of Cups suggests friendship. The Moon invites separating facts from guesses. No card overrides a request for space.'],[
'我和朋友渐渐疏远了，该怎么相处？|How can I reconnect with a friend I am drifting away from?|如果对方没有要求保持距离，可以发一次不催回复的邀请。对方没回应时就先停下来，别把沉默当成定论。|If they have not asked for space, send one low-pressure invitation. Pause if they do not respond. Silence alone does not tell you why.',
'同事把事情都推给我，我怎么拒绝？|How do I set boundaries with a coworker?|先确认这件事由谁负责，再说清你能帮到哪一步。比如可以帮忙看一遍初稿，但不能代写。|Check who owns the task and name the limit of your help. You might review a draft without writing it for them.',
'在新圈子里很难融入怎么办？|How can I feel more at ease in a new group?|先选一个你愿意反复参加的小活动，从和一个人聊共同兴趣开始，不必第一次就认识所有人。|Choose a small recurring activity you enjoy. Start with one conversation about a shared interest. You do not need to meet everyone at once.'])
add('growth','个人成长|Personal growth',[1,6,9],['Sun','Saturn'],[8,2,3,7],
'这些线索不能定义你的性格或限制潜力。|These themes do not define personality or potential.',
'用一次小尝试检验想法，并约好回顾的时间。|Try a small experiment and set a review date.',[
'第一宫对应主动选择，第六宫对应习惯，第九宫对应想探索的方向。一宫主落六宫时，可以把愿望换成能在日常重复的小动作。|House 1 suggests agency, 6 habits and 9 exploration. A first ruler in 6 invites turning an intention into a repeatable action.',
'偏印可提示独立探索，食伤可提示表达，正官可提示规则。比较你在自由探索和固定期限下各完成过什么。|Indirect Resource suggests independent exploration, Output expression and Officer structure. Compare what you have finished with open time versus a deadline.',
'愚人提示低成本试一次，战车提示收窄方向，节制提示调整节奏。用现实中能否坚持来检验哪种建议合适。|The Fool suggests a small experiment, the Chariot a narrower direction and Temperance an adjustment of pace. Check what is sustainable in real life.'],[
'我想改变自己，从哪里开始？|Where do I start with personal growth?|选一个你希望下周变得不一样的具体场景。把第一步缩到十分钟以内，试完记一句感受。|Choose one situation you want to change next week. Make the first step shorter than ten minutes and note how it feels.',
'总是拖延，怎么坚持一个习惯？|How do I stick to a habit when I procrastinate?|回想上次中断的那一天。是没时间、忘记了，还是第一步太大？只改一个环节，试一周再看。|Think back to the last time you stopped. Was it a lack of time, a missed reminder or a step that felt too big? Change one thing for a week.',
'我缺少自信，怎么找到自己的长处？|How do I recognise my strengths when I lack confidence?|挑一件你确实做完的小事，写下最难的一步和你用了什么方法。再找一次用过同样方法的经历。|Pick a small task you finished. Write down the hardest step and how you handled it, then look for another time that skill helped.'])
(src/'topics.json').write_text(json.dumps(rows,ensure_ascii=False,indent=1)+'\n')
