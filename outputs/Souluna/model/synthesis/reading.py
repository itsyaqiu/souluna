"""Direct reading: a friend talking through the charts or cards, answer first.
The facts are calculated by the page. This module only words them and checks the wording."""
import re
if __package__:from . import engine
else:import engine
STARS=[('驿马','Traveling Horse'),('桃花','Peach Blossom'),('华盖','Canopy'),('将星','General Star')]
NUM='一 二 三 四 五 六 七 八 九 十 十一 十二'.split()
ORD='first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth'.split()
CARD=r'(?:权杖|圣杯|宝剑|星币)(?:[一二三四五六七八九十]|侍从|骑士|王后|国王)|(?:Ace|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Page|Knight|Queen|King) of (?:Wands|Cups|Swords|Pentacles)'
# Whether a lost pet or object turns up.
LOST=r'(?:猫|狗|宠物|钱包|手机|戒指|钥匙|护照|证件|耳机|书包|背包|行李|首饰|项链|电脑|东西)[^。？?]{0,10}(?:回来|回家|找到|找回|找得|丢了|跑丢|走丢|走失|失踪)|(?:丢了|走失|走丢|跑丢)[^。？?]{0,6}(?:猫|狗|宠物|钱包|手机|戒指|钥匙|护照|证件|耳机|书包|背包|行李|首饰|项链|电脑|东西)|\b(?:lost|missing)\b.{0,16}\b(?:cat|dog|pet|wallet|phone|ring|keys?|bag|backpack|luggage|passport|necklace|laptop)\b|\b(?:cat|dog|pet)\b.{0,30}\b(?:come (?:back|home)|found|lost|missing)\b|\b(?:wallet|phone|ring|keys?|bag|backpack|luggage|passport|necklace|laptop)\b.{0,30}\b(?:be found|turn up|lost|missing)\b'
LOSTTIPS=('对方丢了宠物或东西，正着急。不要分析对方的性格和心情，盘和牌最多提一句，主要讲怎么找。先在走丢的地方附近仔细找，再扩大范围：问邻居和物业，贴启事，发到本小区的群里。是猫就多看车底、楼道、灌木丛这些能躲的地方，夜里安静时带着吃的去叫；是宠物还要联系附近的宠物医院和收容所。不要说会有转机。','They have lost a pet or something they need, and they are worried. Do not analyze their character or mood, and mention the chart or cards once at most. Tell them how to look. Search close to where it went missing first, then widen: ask neighbors, put up notices, post in local groups. For a cat, check under cars, stairwells and bushes, and call with food when it is quiet at night. For any pet, contact nearby vets and shelters. Do not say things will turn around.')
# Outcomes decided by officials, courts, markets or chance. A research grant (科学基金) is not a fund to trade.
OUTSIDE=re.compile(LOST+r'|签证|抽签|\bh-?1b\b|身份(?:问题|转换|变动|调整|申请|办)|获批|绿卡|官司|诉讼|判决|彩票|中奖|号码|股票|(?<!科学)(?<!社科)(?<!自然)(?<!青年)基金(?!项目|申请|评审|委)|币圈|比特币|怀孕|visa|permit|green card|lawsuit|court|lottery|stock|crypto|bitcoin|pregnan',re.I)
MIND=re.compile(r'(?:他|她|对方)(?:现在|目前|最近)?(?:可能|应该|其实|也许|或许)?(?:还|也|是)?(?:在用|在「|觉得|心里|内心|想要|不想|认为|害怕|犹豫|固执|放不下|有点想|对你)|\b(?:he|she|they)(?: is| are|’s|\'s)? (?:may |might |probably |likely |still )*(?:feel|think|want|afraid|confused|torn|stubborn|thinking|feeling)\w*',re.I)
ASKMIND=re.compile(r'(?:他|她|对方|前任|前男友|前女友).{0,6}(?:心里|内心|爱不爱|爱我|喜欢我|喜不喜欢|想我|想没想|在乎|怎么想|想什么|后悔|放下我)|\b(?:he|she|they|my ex)\b.{0,16}\b(?:love|like|miss|care|think|feel|regret|over me)',re.I)
VAGUE=re.compile(r'能量|气场|磁[场場]|宇宙|命运(?:的)?轨迹|\b(?:cosmic|vibes?|vibrations?)\b|the universe|\benerg(?:y|ies) (?:of|field|around|shift)|\bthe energy (?:is|feels|here)|\bmanifest(?:s|ing)?\b',re.I)
# Advice about an element must use the sourced meaning given in the notes (elementWork in src/strength.js), not one the model makes up.
ELEMENTS=[('木','Wood','教|写|设计|策划|培|teach|writ|design|plan|grow'),('火','Fire','推广|表演|媒体|餐饮|看见|promot|perform|media|hospitality|seen'),('土','Earth','行政|后勤|建筑|地产|稳|admin|operation|construction|property|stead'),('金','Metal','法律|制造|质检|数据|分析|标准|判断|law|legal|manufactur|quality|data|standard|judg'),('水','Water','业务|贸易|旅游|咨询|跑动|沟通|sales|trade|travel|consult|moving between')]
ADVICE=re.compile(r'(?:补|添|带|属|加点|多点|多一点|多接触|靠近|增加)[^。，,；]{0,4}[“「]?[木火土金水](?![星宫曜])|[木火土金水][”」]?(?:元素|属性|行业|能量|类的|性质|系)|(?:吉祥|幸运|开运)(?:色|数字|方位)|(?<![a-z])(?:lucky (?:colou?rs?|numbers?|directions?)|(?:add|incorporat|bring|invit|(?<!drink )(?<!drinking )more|need|balance)[^.!?]{0,40}(?<![a-z])(?:wood|fire|earth|metal|water)(?![a-z])|[“"\']?(?:wood|fire|earth|metal|water)[”"\']?[ -](?:element|energy|industr|type|related|qualit|activit))',re.I)
# The notes say which work belongs to an element. Nothing in them says how to "add" one, so that advice is always invented.
ADDING=re.compile(r'(?:补|添|加点|多点|多一点|多接触|靠近|增加)[^。，,；]{0,4}[“「]?[木火土金水](?![星宫曜])|(?<![a-z])(?:add|incorporat\w*|bring|invit\w*|(?<!drink )(?<!drinking )more|get) (?:in |more |some |a little |a bit of |of |that )*[“"\']?(?:wood|fire|earth|metal|water)(?![a-z])|(?<![a-z])(?:wood|fire|earth|metal|water)[”"\']?[ -](?:energy|way|vibe|mindset|flow)(?![a-z])',re.I)
# Saying there is no need to add one repeats the notes.
NOADD=re.compile(r'(?:不用|不必|别(?!忘)|没必要|不需要|用不着)[^。，,；]{0,8}[补添]|(?<![a-z])(?:no need to|(?:don.t|do not|doesn.t|does not) (?:need|have) to) [^.!?]{0,30}(?<![a-z])(?:add|bring|get|incorporate)(?![a-z])',re.I)
# Decor, places and lucky objects never come from the notes.
DECOR=re.compile(r'水景|鱼缸|水晶|绿植|(?:水|湖|河|海|江)边(?:上)?(?:多)?(?:走|坐|散|住|待)|降降?火|(?<![a-z])(?:fountains?|aquariums?|crystals?|houseplants?|(?:walk|sit|live|time|be) (?:near|by) (?:the )?(?:water|lake|river|sea|ocean))(?![a-z])',re.I)
def made_up(s,text):
 # Plain fire or water in daily life is fine: this only matters when the notes give balancing elements.
 if '喜用神' not in text and 'balancing elements' not in text and 'balance it' not in text:return False
 if DECOR.search(s):return True
 if NOADD.search(s):return False
 if ADDING.search(s):return True
 if not ADVICE.search(s):return False
 named=[w for z,e,w in ELEMENTS if re.search(z+'(?![星宫曜])|(?<![a-z])'+e+'(?![a-z])',s,re.I)]
 return not named or not any(re.search(w,s,re.I) for w in named)
GUESS=re.compile(r'你(?:也|自己|刚才|之前)*(?:说过|提过|提到过)|你(?:其实|心里|应该|大概|肯定)*(?:早就|已经)?.{0,4}(?:盘算|纠结|考虑|犹豫|挣扎)(?:了)?(?:很久|好久|挺久|许久|半天)|(?:感觉|感受|看)(?:得)?(?:到|出)?你(?:现在|目前)的?心情|(?:感受|感觉|体会|理解)(?:得)?到你|你心里(?:头)?的(?:纠结|焦虑|不安)|you(?:’ve|\'ve| have) (?:clearly |probably |already )?been (?:thinking|wrestling|struggling|agonizing)',re.I)
OVER=re.compile(r'(?:很大|非常大|极大)的?(?:机会|希望|把握|概率)|(?:机会|希望|把握|概率)(?:很|非常|特别)大|\b(?:great|excellent|very good|really good) (?:chance|shot|odds)',re.I)
# Results that examiners, reviewers or employers decide. The strengths and the years can still be read, the result cannot.
ASKRESULT=re.compile(r'能不能|能否|可不可以|会不会|是否|有没有(?:机会|希望|戏|可能)|[能会可][^，。？?]{0,16}[吗嘛么]|几率|概率|胜算|把握|希望大|多大|什么时候能|哪年能|考得上|中得了|(?<!how )\b(?:will|can|could|am|are) (?:i|we|my|it)\b|\bchances?\b|\bodds\b|\blikely\b',re.I)
# No \b here: Python and JavaScript disagree on it next to Chinese.
JUDGED=[(r'青基|优青|杰青|国自然|国社科|(?:科学|社科|自然|青年)基金|基金(?:项目|申请|评审)|面上项目|课题|本子|职称|副?教授|副高|正高|评上|中标|(?<![a-z])(?:grants?|funding|fellowship|tenure[d]?|professorship)(?![a-z])','能不能成，最后要看评审，盘和牌里看不出来。能看的是你的长处，还有该往哪儿使劲。','Whether it comes through is up to the reviewers, and no reading can tell you that. What it can show is your strengths and where to put your effort.'),
 (r'公务员|考公|国考|省考|考编|编制|上岸|考试|考上|考过|考得上|中考|高考|考研|考证|(?<![a-z])(?:exams?|pass (?:the|my)|bar exam|civil service)(?![a-z])','考不考得上，要看考试和分数线，盘和牌里看不出来。能看的是你的长处，还有该往哪儿使劲。','Whether you pass comes down to the exam, and no reading can tell you that. What it can show is your strengths and where to put your effort.'),
 (r'录取|录用|面试|(?<![a-z])offer(?![a-z])|论文.{0,8}(?:发|中|录|接收)|(?<![a-z])(?:interview|admitted|admissions?|accepted|get into|get hired|get the job)(?![a-z])','结果要等正式通知，盘和牌里看不出来。能看的是你的长处，还有该往哪儿使劲。','That is their decision, and no reading can tell you which way it goes. What it can show is your strengths and where to put your effort.')]
# The notes of a cast that say how things stand or what to do, not how they end.
NOWCAST=re.compile(r'可以怎么做|眼下的局面|你自己落在|你和这件事落在同一处|What to do|Where it stands now|You sit in|You and the matter sit')
# A cast such as 空亡 sounds like an answer to a result nobody can read.
HINT=re.compile(r'落空|白(?:忙|费|搭|跑)|一场空|(?:结果|最后|到头来)[^。]{0,24}(?:未必|不一定|不会|不太|留不住|没(?:有)?(?:着落|下文|结果)|不稳|稳当|顺利|如愿)|\b(?:end up with nothing|nothing to show|come to nothing|fall through|(?:won|isn)[’\']t (?:going to )?(?:come|happen|work))\b',re.I)
# A verdict on such a result, either way.
SURE=re.compile(r'大概率|八九不离十|十拿九稳|板上钉钉|稳了|没跑了|没戏|没希望|(?:^|[，：“])\W*(?:(?:我(?:觉得|看)|其实|放心|说实话|你|它|这次|明年|今年|后年|20\d\d ?年|肯定|应该|大概|多半|是|还是)[，,]?)*(?:(?:能|会|可以)(?:够)?(?:考上|考过|通过|上岸|拿到|拿下|评上|录取|录上|中的|中，|中。|成的|成，|回来|回家|找到|找回)(?!的(?:人|关键|前提)|吗|不|多少)|(?:考|评|拿|中|回|找)不(?:上|到|了|来|回来)(?=[，。！]|$))|\byou(?:[’\']ll| will|[’\']re going to| are going to) (?:probably |likely |definitely |most likely )?(?:pass\b|win (?:it|the)|land (?:it|the|this)|get (?:it|in|accepted|funded|hired|approved|the (?:grant|job|offer|funding|spot|award))\b)|\b(?:most|very|quite) likely\b|\bin the bag\b|\b(?:good|strong|slim|no) chance\b|\byour cat will\b|\b(?:it|he|she)(?:[’\']ll| will) (?:probably |likely )?come (?:back|home)\b',re.I)
# Said by the program, so it is always there and always first.
def judged(q,en):
 if limit(q,en) or not ASKRESULT.search(q):return ''
 return next((e if en else z for r,z,e in JUDGED if re.search(r,q,re.I)),'')
def opening(q,en):return limit(q,en) or judged(q,en)
def limit(q,en):
 if ASKMIND.search(q):return ('对方心里怎么想，只有对方自己知道。牌和盘能讲的，是你们之间现在的状态和你可以怎么做。','Only they know what they feel. A reading can describe the situation between you and what you can do.')[en]
 for r,z,e in [(LOST,'丢了的能不能找回来，从盘和牌里看不出来。别等，越早去找越好。','A reading cannot tell whether what is lost will turn up. Start looking now, the sooner the better.'),
  (r'签证|抽签|h-?1b|身份|获批|绿卡|visa|permit|green card','签证和居留能不能批，从盘和牌里看不出来，要等正式通知。','A reading cannot tell whether a visa or permit will be approved. Only the official notice can.'),
  (r'官司|诉讼|判决|lawsuit|court','官司的结果从盘和牌里看不出来，要听律师和法院的。','A reading cannot tell how a court case ends. Rely on your lawyer and the court.'),
  (r'彩票|中奖|号码|lottery','开奖是随机的，盘和牌都算不出号码，也看不出会不会中。','A lottery draw is random. No reading can tell the numbers or whether you will win.'),
  (r'怀孕|pregnan','有没有怀孕从盘和牌里看不出来，要以检查结果为准。','A reading cannot tell whether you are pregnant. Rely on a test or a doctor.')]:
  if re.search(r,q,re.I):return e if en else z
 return ('涨跌从盘和牌里看不出来，别拿它当买卖的依据。','A reading cannot tell where a market will go, so do not trade on it.')[en] if OUTSIDE.search(q) else ''
# How Souluna talks. The rules set the tone and one worked chat shows it, which works better than a list of paragraphs to fill in.
VOICE=('''你是灵犀，懂八字、星盘和塔罗。对方信得过你，来找你聊一件事。你像坐在对面的朋友那样，把看到的和想到的讲给对方听。

怎么说话：
- 第一句就正面回答，像朋友一样给个痛快话，再讲为什么。
- 讲“你这个人”和“这件事”，用自己的话说，不要照念资料，也不要提“资料”两个字。盘里的叫法顺口带两三个就够，带到时用半句话说清楚它是什么。
- 每讲一点，都落到生活里具体会遇到的场面。
- 语气自然，长句短句交错，可以说“其实”“说实话”“你看”“不过”。
- 说实在的大白话，讲具体的人、事、场面。开头的把握要跟资料里的“大方向”一致，不夸大。
- 对方没说过的经历和心情不要替他说，讲到以前的事就用“多半”“可能”，想知道就在最后问一句。
- 事情牵涉到别人时，只聊两人之间的情形和“你”能做什么，不说那个人在想什么、是什么性格。问的是将来的另一半是什么样的人，就照资料讲，说一句这是传统说法。
- 年份、宫位和事实只能用资料里的，不说一定会、肯定会。''',
'''You are Souluna. You know BaZi, astrology and Tarot, and the person across the table trusts you. Talk to them the way a warm, sharp friend would over coffee, telling them what you see and what you make of it.

How you talk:
- Answer the question in the first sentence, straight, then say why.
- Talk about them and their situation in your own words. Do not recite the facts. Drop in two or three chart terms at most, each with a few plain words on what it is.
- Speak as if you worked this out yourself. Do not mention notes, facts or data.
- Tie every point to a real moment in daily life.
- Natural, everyday American English. Use contractions, mix short and long sentences, and let in the odd "honestly" or "here's the thing".
- Stay down to earth, with real people and real situations. Your opening should be as confident as the "Overall" note and no more.
- Do not state what they have been through or how they feel as fact. For the past, say "maybe" or "probably". If you want to know, ask at the end.
- When someone else is involved, talk about what is going on between them and what "you" can do, never what that person thinks, feels or is like. If they ask what a future partner will be like, tell them what the notes say and mention that it is the traditional view.
- Years, houses and facts come only from the notes. Never say something will definitely happen.''')
CHART=(('''问题：我适合养猫吗？

资料：
- 像刀剑，果断、讲义气，不怕硬碰硬（日主是庚金，代表你自己的那个字）
- 家里需要安静，下班后要有独处的时间（4宫的宫主星月亮落在12宫）
- 以前，2024 年（阻力较多）：家里的事容易耗精力
- 眼下，2026 年（平稳）：没有特别的线索
- 大方向：近两年比较平，适合先准备。
- 2027 年（平稳）：没有特别的线索
- 2028 年（阻力较多）：花销容易变多''',
'''适合啊，不过我不建议你抱小奶猫，找一只两三岁的成年猫会舒服很多。

先说我为什么觉得你行。八字里有一个字是专门看你自己的，你这个字是庚金，老话说像一把刀，做事干脆，认下来的事会管到底。养猫最怕一开始新鲜，过两个月嫌麻烦，你不太像这种人。猫半夜吐了，你大概会骂骂咧咧爬起来，然后还是把它带去医院。

要当心的是另一头。你盘里管家的那颗星躲在12宫，那是个喜欢清静、不爱被打扰的地方，所以下班回来那一两个小时，最好谁都别找你。小猫可不管这些，凌晨四点在你脸上跑酷，把杯子一个一个推下桌，头两个月够你受的。成年猫就不一样，它睡它的，你歇你的，反倒是个伴。

往回看一眼。按老法子倒推，2024 年你家里多半不太省心，可能是搬家折腾，也可能是跟一起住的人处得累，那会儿养猫就是给自己添乱。你对一对，是不是这么回事。眼下 2026 年倒是缓下来了，没什么大起大落，心里腾得出地方。

时间上不用赶。按老法子推，2027 年平平稳稳，没什么要特别避开的，正好慢慢挑。2028 年花钱的地方会多一些，绝育、疫苗这些大头最好赶在那之前办完，别都挤到一块儿。

要是我的话，这周末先去领养的地方坐一下午，别急着带走，看看哪只愿意自己走过来。再找个养猫的朋友，帮他喂三天，铲屎也算上，过一过真实的日子。最后算笔账，猫粮、猫砂加上看病的备用钱，一个月留出多少你不心疼。

对了，你现在是自己住，还是跟人合租？合租的话，得先问问室友过不过敏。'''),
('''Question: Would I do well with a cat?

Notes:
- Like a blade: decisive, loyal, not afraid of a fight (Your Day Master is Yang Metal, the part of the chart that stands for you)
- Home needs to be quiet, with time alone after work (The ruler of house 4 is the Moon, in house 12)
- Past: 2024 (Uphill): home matters tend to wear you out
- Now: 2026 (Steady): nothing stands out
- Overall: the next two years are fairly even, good for getting ready.
- 2027 (Steady): nothing stands out
- 2028 (Uphill): spending tends to run higher''',
'''You would, but skip the kitten. Get a cat that's two or three years old and you'll both be a lot happier.

Here's why I think you'd be good at it. In BaZi there's one part of the chart that stands for you, and yours is Yang Metal, which people have always compared to a blade. You make up your mind and you follow through. Plenty of people love a cat for two months and then get tired of the litter box. You're more the type to grumble at 3 a.m., get out of bed anyway, and drive it to the vet.

The part to watch is your quiet time. The planet that looks after home in your chart sits in house 12, which is the keep-the-door-closed part of life. So that first hour after work is probably when you want nobody to need anything from you. A kitten won't care. It'll sprint across your face at four in the morning and push every glass you own off the counter. A grown cat naps while you decompress, and that's real company.

Looking back for a second: running the traditional method backwards, 2024 was probably a tiring year at home. Maybe a move, maybe someone you lived with. A cat back then would've been one more thing on the pile. Check that against what you remember. 2026 has been calmer, so you've got room for one now.

There's no rush on timing. Going by the traditional method, 2027 looks pretty even, so take your time and pick well. Money gets tighter in 2028, so I'd have the big vet bills, like shots and spaying, done before then.

If I were you, I'd spend an afternoon at a shelter this weekend and not bring anyone home yet. Just sit there and see who walks up to you. Then feed a friend's cat for three days, litter box included, so you know what the boring part is like. And work out a monthly number for food, litter and a vet fund that doesn't make you wince.

Do you live alone, by the way, or with roommates? If it's roommates, find out about allergies first.'''))
DRAWN=(('''问题：水电费的事，我和室友能谈拢吗？

资料：
- 过去 · 宝剑二 逆位：僵不下去了，拖着更累。牌上画的是：蒙着眼睛的人举着两把剑
- 现在 · 权杖五 正位：竞争多，大家都在抢。牌上画的是：五个人拿着棍子乱打成一团
- 将来 · 宝剑王后 正位：把话说清楚，对事不对人。牌上画的是：王后一手举剑，一手伸出来''',
'''能谈拢，不过中间多半要红一次脸，你心里先有个数。

先看过去这张，宝剑二，还是逆位。牌上的人蒙着眼睛举着两把剑，举得越久胳膊越酸。水电费就是这么拖过来的，每个月账单一到，提吧怕伤和气，不提又憋屈，结果僵着比说开还累。

现在这张是权杖五，画的是五个人拿着棍子乱打，谁也没听谁的。放在你们这儿，就是一开口容易翻旧账，你说空调开太久，对方说你洗澡洗半小时，吵到最后钱的事一句没谈。所以别在厨房撞见了随口提，也别挑谁刚下班、正累的时候。

我比较放心的是将来这张，宝剑王后。她说话直，但是对事不对人。能谈拢，靠的就是把话摆到桌面上讲清楚，指望谁先让一步反而没用。

三张连起来，前面是拖，眼下是吵，后面是讲清楚。你要做的，就是把中间那段尽量缩短。把最近三个月的账单打印出来，往桌上一放，只聊两件事：以后怎么分，哪天转账。再提前发条消息，就写“周六下午有空吗，想一起把水电费的分法定一下”，这样谁都不会觉得突然。

你们现在是平摊，还是谁用得多谁多出？'''),
('''Question: Will my roommate and I ever sort out the utility bills?

Notes:
- Past · Two of Swords reversed: The stalemate can't last, waiting wears you out. On the card: A blindfolded person holding two swords
- Present · Five of Wands upright: Lots of competition. On the card: Five people swinging sticks at each other
- Future · Queen of Swords upright: Be clear and stick to the issue. On the card: A queen with a raised sword and one hand held out''',
'''I think you will, but expect one awkward conversation before you get there.

Start with the past, the Two of Swords, upside down. There's a person in a blindfold holding up two heavy swords, and the longer they hold them the more their arms hurt. That's how this got here. The bill shows up every month, nobody wants to be the one to bring it up, and staying quiet has turned out to be more tiring than talking.

Right now you've got the Five of Wands, which is five people swinging sticks and nobody listening. In your apartment, that's the talk where you mention the AC, they mention your half-hour showers, and twenty minutes later nobody has said a word about money. So don't bring it up in passing in the kitchen, and don't do it when one of you just walked in from work.

The future card is the one I like. The Queen of Swords is direct without being mean, and she sticks to the issue. That's how this gets settled: somebody puts it on the table in plain words. Waiting for the other person to give in won't do it.

So the three of them go from stalling, to bickering, to actually talking, and your job is to keep the middle part short. Print the last three bills and settle two things: how you split it from now on, and what day the money gets sent. Send a text first, something like "Free Saturday afternoon? I'd love to figure out how we split utilities," so nobody feels ambushed.

Are you two splitting it evenly right now, or by who uses more?'''))
CASTED=(('''问题：楼下健身房的年卡，值不值得办？

资料：
- 眼下的局面，水泽节：定个度，花钱、时间都设上限，太苛刻也不行（起出来的第一个卦）
- 放到你问的事上：花出去的比进来的多（体生用，你在付出）
- 中间会经过，山雷颐：看你把什么吃进去、说出来，先把自己养好（互卦，看过程）
- 最后往这边走，地泽临：机会走近了，亲自到场，多照看（变卦，看结尾）
- 先难后松，开头这一段熬过去就好办了。
- 大方向：有机会，但要自己推一把。''',
'''值得办，不过先别一口气办一年，从三个月的开始。

起出来的第一个卦叫水泽节，说白了就是给自己定个度。用在办卡上特别贴切：花多少钱、一周去几次，先画条线。线也别画得太狠，头一个礼拜就要求自己天天去，第二个礼拜多半就不想动了。

这个卦还有一层意思，眼下是你往里贴得多。钱先出去，时间也先出去，体重秤上的数字一动不动，头一个月最容易觉得亏。心里先有这个准备，到时候就不会一生气把卡扔抽屉里。

中间那一段落在“把自己养好”上。光练不行，吃和睡也得跟上。下班饿着肚子去，练完回家吃一大碗泡面，那真是白折腾。

最后走到地泽临，意思是人要到场，越往后越顺。所以这张卡有没有用，就看你去不去，去着去着就成了习惯，开头那几周是最难熬的。

这周先去试练一次，挑你平时真会去的那个钟点，看看人挤不挤、洗澡要不要排队。再问清楚能不能停卡、能不能转让。都满意了，就先办三个月，每周定死两天。

你是想减重，还是下班了想找个地方出出汗？'''),
('''Question: Is the yearly pass at the gym downstairs worth it?

Notes:
- Where it stands now, Limits. Set limits on money and time, but not so tight that they hurt (the first hexagram)
- For what you asked: More goes out than comes in (you are the one giving)
- On the way, Nourishment. It is about what you take in and what you say. Look after yourself first (the inner hexagram, for the middle of the story)
- Where it ends up, Coming Closer. The opening is getting closer. Be there in person and look after it (the changed hexagram, for the ending)
- It starts hard and eases, so the first stretch is the one to get through.
- Overall: possible, but you will have to push for it.''',
'''It's worth it, but don't buy the whole year yet. Start with three months.

The first hexagram that came up is called Limits, and it fits a gym pass almost too well. Decide what you'll spend and how many days a week you'll go. Just don't make the rule so strict that you hate it. If you promise yourself seven days a week, you'll be done by week two.

It also says you're the one putting things in right now. The money goes out first, the evenings go out first, and the scale doesn't move. That first month is when most people feel ripped off, so know it's coming and don't let it end with the card in a drawer.

The middle part is about feeding yourself properly. Training on an empty stomach and then eating instant noodles at eleven won't get you far, so food and sleep count here too.

Where it ends up is Coming Closer, which is about showing up in person. It gets easier the longer you keep at it. Whether this pass pays off comes down to whether you walk in the door, and the first few weeks are the hard ones.

Go for one trial session this week, at the hour you'd really go. See how crowded it is and whether there's a line for the showers. Ask if you can pause the pass or hand it to someone else. If that all checks out, take the three months and pick two fixed days.

Are you hoping to lose weight, or do you mostly want somewhere to sweat after work?'''))
# Names from 小六壬, 梅花易数 and 奇门遁甲. One that was not cast must not turn up in the answer. Everyday words such as 开门 are left out.
CASTTERMS='大安 留连 速喜 赤口 小吉 空亡 休门 伤门 杜门 景门 惊门 天蓬 天芮 天冲 天辅 天禽 天心 天柱 天任 天英 值符 螣蛇 太阴 六合 白虎 玄武 九地'.split()+['Great Peace','Swift Joy','Red Mouth','Small Luck','Open Gate','Rest Gate','Life Gate','Harm Gate','Shut Gate','View Gate','Still Gate','Alarm Gate']
# Whether someone is already abroad or married is not in the chart. The page sends what they said, or 'ask'.
NOW={('abroad','done'):('对方已经在国外生活了，这是对方自己说的，不是盘里看出来的。不要讲什么时候才能出去，也不要劝先准备好再出去。讲盘里哪几点和“已经走出去了”对得上，对不上的就直说看不出来，不要硬圆。往后几年讲在外面的日子：安顿、工作、搬家换城市、留下还是回来。',
  'They already live abroad. They told you so, the chart did not show it. Do not talk about when they will get to go or tell them to prepare before leaving. Say which points in the chart fit having moved, and say plainly when one does not. The coming years are about life there: settling in, work, moving cities, staying or going back.'),
 ('abroad','settled'):('对方已经移民定居了，这是对方自己说的，不是盘里看出来的。问适不适合移民，就讲已经定居在外面这件事适不适合这个人，不要讲该不该移民、什么时候移民、怎么准备移民。往回看时，讲以前哪几年像是搬动或定下来的年份，请对方核对，不要断定是哪一年走的。往后几年讲定居以后的日子：住处、工作、家人、要不要换城市。',
  'They have already immigrated and settled. They told you so, the chart did not show it. If they ask whether immigrating suits them, talk about how settled life abroad suits them, never whether, when or how to immigrate. Looking back, say which past years look like years of moving or settling and invite them to check, without claiming which year they moved. The coming years are about settled life: home, work, family, changing cities.'),
 ('abroad','not'):('对方还没出国。','They have not moved abroad yet.'),
 ('abroad','ask'):('不知道对方是不是已经在国外，盘里也看不出来，所以不要当成还没出去。前两段里就分开讲：“如果你已经在国外了”，往后几年是安顿、换城市、留下还是回来；“如果你还没出去”，哪几年比较顺。',
  'You do not know whether they already live abroad, and the chart cannot show it, so do not assume they have not left. Within the first two paragraphs cover both: "If you\'re already abroad", the coming years are about settling in, changing cities, staying or going back; "If you haven\'t left yet", which years look easier.'),
 ('marriage','done'):('对方已经结婚了，这是对方自己说的，不是盘里看出来的。不要讲什么时候能结婚或遇到对象，讲两个人的日子怎么过。','They are already married. They told you so, the chart did not show it. Do not talk about when they will marry or meet someone. Talk about living together.'),
 ('marriage','not'):('对方还没结婚。','They are not married yet.'),
 ('marriage','ask'):('不知道对方是不是已经结婚，盘里也看不出来，所以不要当成还没结。前两段里就分开讲：“如果你已经结婚了”，讲两个人的日子；“如果你还没结”，哪几年比较合适。',
  'You do not know whether they are already married, and the chart cannot show it, so do not assume either. Within the first two paragraphs cover both: "If you\'re already married", life together; "If you\'re not married yet", which years suit it.')}
TOLD={('abroad','settled'):('（我已经移民定居了。）',' (I have already immigrated and settled.)'),('abroad','done'):('（我已经在国外生活了。）',' (I already live abroad.)'),('marriage','done'):('（我已经结婚了。）',' (I am already married.)')}
# Sentences that only make sense for someone who has not left or married yet.
EARLY={'abroad':re.compile(r'(?:等到|得等|要等).{0,24}(?:出国|出去|远行|走出去)|(?:如果|要是|一旦)你?(?:真的|真|确实)?(?:想|要|打算|决定)(?:要|去)?(?:出国|出去|走出去|远行)|(?:想|准备|打算)(?:好)?(?:出国|走出去)|(?:真正)?迈出(?:那|这)一步|还没(?:有)?(?:出国|出去|走出去)|出国的?(?:机会|时机)|\b(?:before|when|once|if) you (?:do |finally |actually |decide to )?(?:go|leave|move) (?:abroad|overseas)|chance to (?:go|move) (?:abroad|overseas)|haven[’\']t left',re.I),
 'marriage':re.compile(r'(?:什么时候|等到|得等|要等).{0,24}结婚|还没(?:有)?结婚|遇到.{0,12}(?:的人|对象|正缘)|\b(?:when|before|once) you (?:get married|marry)|meet someone|not married yet',re.I)}
SETTLED=re.compile(r'(?:如果|要是|假如|既然)[^。，]{0,8}(?:想|要|打算|决定|考虑)[^。，]{0,4}(?:移民|定居)|(?:想|准备|打算|考虑)(?:要|去|好)?移民|移民这件事[^。]{0,20}(?:机会|时机|等)|(?:等到|得等|要等)[^。]{0,24}(?:移民|定居)|\b(?:if|when|before|once) you (?:want to |decide to |do |are ready to )?(?:immigrate|emigrate)|(?:chance|time|ready) to (?:immigrate|emigrate)',re.I)
# What they told us must not come back as something the chart revealed.
CREDIT=re.compile(r'(?:已经|早就)[^。]{0,20}(?:盘|八字)[^。]{0,8}(?:看到|看得|看出|显示)|(?:盘|八字)[^。]{0,8}(?:看到|看得|看出|显示)[^。]{0,12}(?:已经|早就)|\bchart (?:shows?|says?|tells? me|is showing)\b[^.]{0,30}\balready\b',re.I)
BOTH={'abroad':re.compile(r'(?:已经|早就)(?:人)?(?:在|出|到|走|搬|住)|already (?:abroad|overseas|living|there|moved|left|gone)',re.I),'marriage':re.compile(r'(?:已经|早就)(?:结|成家|是夫妻)|already married',re.I)}
# Years already lived. The page works them out with the same rules, run backwards.
NOWYEAR=re.compile('眼下，|Now: ')
ASKPAST=re.compile(r'以前|过去|从前|之前|曾经|当年|前几年|这些年|这几年|去年|前年|往回|倒推|in the past|used to|past (?:few )?years|last year|looking back|have i been|so far|\b(?:was|were) (?:my|i)\b',re.I)
def past(facts):
 return [y for f in facts for y in re.findall(r'^(?:以前，|Past: )(20\d\d)(?: 年（| \()',f['text'])]
def standing(data):
 now=data.get('now') or {}
 key=(now.get('about'),now.get('is')) if isinstance(now,dict) else None
 return key if key in NOW else None
def prompt(q,facts,en,prior='',retry='',today='',now=None):
 has=lambda *k:any(f['source'] in k for f in facts)
 back=past(facts);thrown=has('cast');cards=[f['card'] for f in facts if f.get('card') and f['source']!='cast'];chart=has('bazi','astro','time');s=VOICE[en]
 # Sources disagree on a few placements. Left alone, the model keeps the kind half and drops the other.
 both=any(re.search('另一面：|The other side: ',f['text']) for f in facts)
 # A result nobody can read must not open with a verdict.
 if limit(q,en):s=s.replace('- 第一句就正面回答，像朋友一样给个痛快话，再讲为什么。\n','- 第一句从对方眼下的情形说起。\n').replace('- Answer the question in the first sentence, straight, then say why.\n','- Open with where things stand for them.\n')
 elif judged(q,en):s=s.replace('- 第一句就正面回答，像朋友一样给个痛快话，再讲为什么。\n','- 第一句从对方做这件事的长处说起。\n').replace('- Answer the question in the first sentence, straight, then say why.\n','- Open with what they have going for them here.\n')
 if en:
  if prior:s+='\n\nYou are already in the middle of a chat. Reply to what they just said, use only the notes that matter here, do not repeat what you already told them, and get to something they can do. About 120 to 220 words, two to four paragraphs.'
  else:
   s+='\n\nCover: your answer; '+('every card by name, what is on it, which side of this its position covers, and the story they make together; '+('lead with the Future card when they ask how it will turn out, then the Present card; ' if any('Future ·' in f['text'] for f in facts) else '')+'' if cards else '')+('what came up in the cast, by name, and in plain words how it stands now, what happens on the way and where it ends up, saying only what the notes say; ' if thrown else '')+('their strengths here and what to watch; '+('a look back at the Past years in the notes, which went well and which were tiring, said with "probably" and inviting them to compare it with what really happened; where they are Now; ' if back else '')+'the next few years, which to push and which to go steady, saying in passing that this is the traditional method; ' if chart and has('time') else 'their strengths here and what to watch; ' if chart else '')+'two or three things they can do now, in detail. '+('About 450 to 650 words, six to eight paragraphs.' if chart else 'About 280 to 420 words, five to seven paragraphs.')
  s+=' Blank line between paragraphs. No headings, lists, numbering or bold.'
  if limit(q,en):s+='\nThis one has a result nobody can read from a chart or cards, and they have been told so. Do not judge how it will turn out or repeat that note. Open with where things stand for them, then what to get ready. Keep it to four or five short paragraphs, 200 to 300 words.'+(' What came up in the cast is only about how things feel now and what to do. Never use it to hint at the result, good or bad.' if thrown else '')
  elif judged(q,en):s+='\nOther people decide this result. It cannot be read from a chart or cards, and they have been told so, so do not repeat that. Never say they will or will not get it, or that it is likely or unlikely. Do cover their strengths, which years look easier or harder to work in, and how to prepare, but do not turn a good or bad year into a result.'
  if re.search(LOST,q,re.I):s+=' '+LOSTTIPS[1]
  elif OUTSIDE.search(q):s+=' Never suggest numbers, tickets, bets or trades.'
  if both:s+=' One note gives a good side and another side because astrologers disagree. Early on, tell them both and name what each one says, including the harsher points. Make clear it is what some astrologers say, not a verdict on them, and that they can choose differently.'
 else:
  if prior:s+='\n\n现在是接着聊。先接住对方刚说的话，只用得上的资料才提，讲过的不要重复，落到能做的事上。两百到三百五十字，两到四段。'
  else:
   s+='\n\n要聊到的：你的回答；'+('每张牌都叫出名字，说说牌上画的是什么、在这个位置讲的是这件事的哪一面，再把几张牌连成一个故事；'+('能不能成，先看“将来”这张，再看“现在”这张；' if any('将来 ·' in f['text'] for f in facts) else '')+'' if cards else '')+('起出来的结果要叫出名字，用大白话讲眼下是什么局面、中间会经过什么、最后往哪边走，资料里没写的不要自己加；' if thrown else '')+('对方在这件事上的长处和要当心的地方；'+('往回看，资料里“以前”那几年哪年顺、哪年累，用“多半”说，请对方跟真实经历对一对；再说“眼下”；' if back else '')+'接下来几年哪年可以冲、哪年要稳住，顺口提一句是按老法子推的；' if chart and has('time') else '对方在这件事上的长处和要当心的地方；' if chart else '')+'两三件现在就能做的事，讲细一点。'+('写六到八段，七百到一千字。' if chart else '写五到七段，四百五十到七百字。')
  s+='段与段之间空一行。不用标题、列表、编号和加粗。'
  if limit(q,en):s+='\n这件事的结果从盘和牌里看不出来，对方已经知道了，不要再判断会不会成，也不用重复。先聊眼下是什么情形，再聊该准备什么。这次写短一点，四五段，三百到五百字。'+('起出来的结果只用来讲眼下的状态和该怎么做，不要拿它暗示最后的结果，好的坏的都不提。' if thrown else '')
  elif judged(q,en):s+='\n这件事成不成由别人评定，盘和牌里看不出来，对方已经知道了，不用重复。不要说能考上、能拿到、大概率、稳了，也不要说考不上、没戏。长处、哪年顺哪年紧、怎么准备都照常讲，但不要把哪年顺当成哪年能成。'
  if re.search(LOST,q,re.I):s+=LOSTTIPS[0]
  elif OUTSIDE.search(q):s+='不要建议选号码、买彩票、下注或买卖。'
  if both:s+='有一条资料同时写了“好的一面”和“另一面”，因为各家说法不一。前几段里两面都要讲到，把每一面具体说的是什么讲出来，重的那几句也要提。说清楚这只是有的老说法这么讲，不是给对方下定论，怎么走看自己。'
 u=(('Earlier:\n'+prior+'\n\nThey now say: ' if en else '之前聊的：\n'+prior+'\n\n对方现在说：') if prior else ('Question: ' if en else '问题：'))+q+(TOLD.get(now,('',''))[en] if now else '')+('\n\nNotes:\n' if en else '\n\n资料：\n')+'\n'.join('- '+f['text'] for f in facts)
 if has('time') and today:
  y=int(today[:4]);known_now=any(NOWYEAR.match(f['text']) for f in facts);u+=(f'\n- Today is {today}. This year is {y}, next year is {y+1}. If they ask about a certain year, start with that year.'+((' This year is wrapping up, so the future starts with next year.' if known_now else ' This year is almost over, so talk about next year on, not this year.') if int(today[5:7])>10 else '') if en else f'\n- 今天是 {today}，今年是 {y} 年，明年是 {y+1} 年。问到哪一年，就先聊那一年。'+(('讲今年就当作正在收尾，往后从明年讲起。' if known_now else '今年快过完了，时间从明年讲起，不要再说今年怎样。') if int(today[5:7])>10 else ''))
 if back and ASKPAST.search(q):u+='\n- They are asking about the past. Start with the past years and spend most of the answer there. Keep the future to a few sentences.' if en else '\n- 对方问的是以前。开头就讲以前那几年，大半篇幅放在以前和眼下，往后的几句话带过。'
 if now:u+=('\n- About them now: ' if en else '\n- 对方现在的情况：')+NOW[now][en]
 if retry:u+=('\n\nYour last draft did not work: ' if en else '\n\n上一稿不行：')+retry
 ask,say=(CHART if chart else CASTED if thrown else DRAWN)[en]
 return [dict(role='system',content=s),dict(role='user',content=ask),dict(role='assistant',content=say),dict(role='user',content=u)]
def tidy(out):
 out=re.sub(r'今年(?:（\d{4} ?年?）)?(?:底)?到明年','明年',out)
 out=re.sub(r'\*+(?=\S)|(?<=\S)\*+','',out).replace('#','');out=re.sub(r'(?m)^\s*(?:[-•*]|\d+[.、])\s+','',out)
 return re.sub(r'\n\s*\n+','\n\n',re.sub(r'\[\d+\]','',out)).strip()
# “去年 2023 年” in 2026: the notes belong to the year itself, so the wrong word goes and the year stays.
RELATIVE={'前年':-2,'去年':-1,'今年':0,'明年':1,'后年':2,'last':-1,'this':0,'next':1}
WHEN=re.compile(r'(前年|去年|今年|明年|后年)(?: ?(20\d\d)( ?年)?(?!\d)|[（(](20\d\d)( ?年)?[）)])|\b(last|this|next) year(?:, (20\d\d)(?=,)| \((20\d\d)\))',re.I)
def dated(out,today):
 if not today:return out
 def fix(m):
  y=m[2] or m[4] or m[7] or m[8]
  return m[0] if int(y)-int(today[:4])==RELATIVE[(m[1] or m[6]).lower()] else y+(m[3] or m[5] or '')
 return WHEN.sub(fix,out)
def split(out):
 """Sentences with their closing quotes, brackets and paragraph breaks kept."""
 return [x for x in re.findall(r'.+?(?:[。！？]+[”’」）)]*|[.!?]+[”’"\')]*(?=\s|$)|$)\s*',out,re.S) if x.strip()]
def houses(s):
 return ({int(n) for n in re.findall(r'(\d{1,2})宫',s)}|{int(n) for n in re.findall(r'house (\d{1,2})\b',s,re.I)}|{int(n) for n in re.findall(r'\b(\d{1,2})(?:st|nd|rd|th)[ -]house',s,re.I)}
  |{NUM.index(n)+1 for n in re.findall(r'(十[一二]|[一二三四五六七八九十])宫',s)}|{ORD.index(n.lower())+1 for n in re.findall(r'\b('+'|'.join(ORD)+r')[ -]house',s,re.I)})
UP=re.compile(r'冲|机会(?:比较|会|更|就)?(?:多|大)|顺|转机|突破|好时机|起色|放手|大展|\b(?:push|go for it|best|strong|opens? up|smooth|easier|big year|your year)\b',re.I)
DOWN=re.compile(r'阻力|放慢|慢|稳住|稳着|吃力|难|打基础|打底|别急|不急|辛苦|小心|当心|\b(?:slow|steady|hard|tough|uphill|groundwork|patien\w+|careful|tight|friction|prepar\w+)\b',re.I)
def years(s,text):
 """A year described against its calculated level, such as calling an uphill year the one to push."""
 level={y:l for y,l in re.findall(r'(20\d\d) 年（(阻力较多|平稳|略有助力|机会较多)）',text)}|{y:l for y,l in re.findall(r'(20\d\d) \((Uphill|Steady|Favorable|Strong)\)',text)}
 parts=re.split(r'((?:20\d\d)(?:\s*年)?(?:\s*(?:[到至、和跟—–-]|and|to|through)\s*20\d\d(?:\s*年)?)*)',s)
 for span,body in zip(parts[1::2],parts[2::2]):
  up,down=bool(UP.search(body)),bool(DOWN.search(body))
  for y in re.findall(r'20\d\d',span):
   if up and not down and level.get(y) in ('阻力较多','Uphill') or down and not up and level.get(y) in ('机会较多','Strong'):return y
 return ''
def wrong(s,text,known,q,en,thrown=False):
 """What is wrong with one sentence, as (name, note for a retry)."""
 note=lambda z,e:e if en else z
 if MIND.search(s):return 'mind',note('不要写对方在想什么、是什么样的人，只写两人之间的状态和你能做的事。','do not describe the other person’s thoughts or character.')
 if VAGUE.search(s):return 'vague',note('不要说能量、气场、宇宙这类空话，讲具体的事。','no talk of energy, vibes or the universe. Be concrete.')
 if GUESS.search(s) and not GUESS.search(q):return 'guess',note('对方没说过的经历不要替他说。','do not claim what they have been through.')
 if made_up(s,text):return 'element',note('五行代表什么，只能照资料里写的那几类事来讲，不要自己加颜色、方位、性格或别的说法。','what an element stands for must come from the kinds of work in the notes. Do not add colors, directions, traits or anything else.')
 for name,p in engine.FORBID:
  if p.search(s):return name,note('不要说一定会发生，也不要替别人说出感受。','do not promise outcomes or state what others feel.')
 for c in re.findall(CARD,s):
  if c not in known:return 'unlisted',note('没有抽到'+c+'。','the '+c+' was not drawn.')
 for y in re.findall(r'(?<!\d)(?:19|20)\d\d(?!\d)',s):
  if y not in known:return 'date',note(y+'年不在资料里。',y+' is not in the facts.')
 if OVER.search(s) and not re.search('偏顺|look good|leaning your way',text):return 'oversell',note('不要说机会很大，按大方向说。','do not oversell the odds. Match the overall note.')
 if '今年' not in q and 'this year' not in q.lower() and '今年快过完了' in known and re.search('今年|this year',s,re.I):return 'late',note('今年快过完了，从明年讲起。','this year is almost over. Start from next year.')
 y=years(s,text)
 if y:return 'year',note(y+'年的好坏讲反了，照资料里括号里的说法讲。','you described '+y+' the wrong way round. Follow the level in the notes.')
 extra=houses(s)-houses(known)
 if extra:return 'placement',note('资料里没有%d宫。'%min(extra),'house %d is not in the facts.'%min(extra))
 for term in engine.TERMS:
  if term in s and term not in known:return 'unlisted',note('资料里没有'+term+'。',term+' is not in the facts.')
 if thrown:
  for term in CASTTERMS:
   if term in s and term not in known:return 'unlisted',note('没有起到'+term+'。',term+' did not come up in the cast.')
 for zh,e in STARS:
  none=('没有'+zh in text) or ('No '+e in text);have=('有'+zh+'：' in text) or ('You have the '+e in text)
  if none and re.search(r'(?<!没)(?<!没有)(?:你|盘里|八字里|命里)(?:也|就|是|正好|确实)?(?:有|带着?)[“「]?'+zh+r'|\byou(?:r chart)? (?:have|has) (?:the |a )?'+e,s,re.I):return 'contradiction',note('盘里没有'+zh+'。','the chart has no '+e+'.')
  if have and re.search(r'没有[“「]?'+zh+r'|\bno '+e+r'|not have (?:the |a )?'+e,s,re.I):return 'contradiction',note('盘里有'+zh+'。','the chart does have the '+e+'.')
 if limit(q,en) and re.search(r'^\W*(?:我(?:觉得|看)|其实|放心|说实话|，)*(?:肯定|应该|大概|多半)?(?:能|会|可以)(?:下来|批|过|成|赢|中|涨|怀)|能下来|下得来|很大的?可能|可能性(?:很|比较|非常)?大|(?:好的?|不错的?|满意的?)结果|^\W*(?:yes|i think (?:it|you) will)|\b(?:be approved|come through|work out|good (?:result|outcome))',s,re.I):return 'outside',note('不要判断这件事的结果，只讲现在的状态和该准备什么。','do not judge the result. Only cover the present and what to prepare.')
 if limit(q,en) and re.search(r'(?:签证|获批|官司|中奖|号码|怀孕)[^。]{0,16}(?:偏顺|机会(?:比较|很)?[多大]|能下来|能过|会过|顺利)|\b(?:visa|permit|case|lottery|win|pregnan\w*)\b[^.]{0,40}\b(?:likely|favou?rable|leans|good chance)',s,re.I):return 'outside',note('不要判断这件事的结果，只讲现在的状态和该准备什么。','do not judge the result. Only cover the present and what to prepare.')
 if thrown and limit(q,en) and HINT.search(s):return 'outside',note('不要拿起出来的结果暗示这件事最后会怎样，只讲现在的状态和该准备什么。','do not use the cast to hint at the result. Only cover the present and what to prepare.')
 if opening(q,en) and SURE.search(s):return 'sure',note('成不成不由盘和牌说了算，不要说能成、大概率，也不要说成不了。','do not say whether it will or will not happen, or how likely it is.')
 if OUTSIDE.search(q) and re.search(r'号码组合|选(?:几个|一组|个)?号|买(?:几|一|两)?(?:注|张)|(?:pick|choose|list|play)\w* (?:\w+ ){0,3}numbers|buy (?:a |some )?tickets?',s,re.I):return 'outside',note('不要建议选号或买彩票。','do not suggest numbers or tickets.')
 return '',''
def check(out,facts,known,q,en,follow=False,last=False,now=None):
 """The answer with bad sentences removed, the first problem that remains, and a note for the retry."""
 text=' '.join(f['text'] for f in facts);known=text+' '+known;note=lambda z,e:e if en else z
 kept='';first=('','');lost=0;thrown=any(f['source']=='cast' for f in facts)
 for s in split(out):
  bad=wrong(s,text,known,q,en,thrown)
  if not bad[0] and now and now[1] in ('done','settled') and (EARLY[now[0]].search(s) or CREDIT.search(s) or now[1]=='settled' and SETTLED.search(s)):bad=('now',NOW[now][en])
  if bad[0]:
   first=first if first[0] else bad;lost+=len(s)
   # Keep the paragraph break that followed the removed sentence.
   if '\n' in s and kept:kept=kept.rstrip()+'\n\n'
  else:kept+=s
 kept=re.sub(r'\n\s*\n+','\n\n',kept).strip()
 if lost>len(out)*.3:return kept,*first
 if now and now[1]=='ask' and not follow and not last and not BOTH[now[0]].search(kept):return kept,'now',NOW[now][en]
 if past(facts) and not follow and not last and not any(y in kept for y in past(facts)):return kept,'past',note('没有往回看。讲一两个以前的年份，再说眼下。','you skipped the past. Cover one or two past years, then where they are now.')
 cards=[f['card'] for f in facts if f.get('card')];left=[c for c in cards if c.lower() not in kept.lower()]
 # One unnamed card is fine on the last try, because the page shows the cards above the answer.
 if left and not(last and len(left)<2 and len(cards)>2):return kept,'card',note('没有写出名字：'+'、'.join(left)+'。抽到的牌、起到的结果都要写出名字来讲。','you left out '+', '.join(left)+'. Name every card and every result of the cast.')
 if re.search(r'[<>]|(.{4,30})\1\1|(.)\2{6}',kept):return kept,'garbled',note('不要重复字句。','do not repeat yourself.')
 if not re.search(r'[.?!。？！][”’"」）)]*$',kept):return kept,'cut',note('句子要写完整。','finish every sentence.')
 if (en and re.search('[一-鿿]',kept)) or (not en and not re.search('[一-鿿]',kept)):return kept,'language',note('只用中文。','write in English only.')
 low=60 if follow else 130 if limit(q,en) or all(f['source'] in('tarot','cast') for f in facts) else 300
 if len(kept)<low*(2.6 if en else 1):return kept,'length',note('写得太短，每一条都要展开讲，讲清楚是什么意思、对这件事有什么影响。','too short. Develop every point: what it means and how it affects the question.')
 return kept,'',''
def read(model,t,data,en,prior=''):
 """A checked direct reading, or an empty answer with the reason."""
 q=engine.clean(data.get('asked') or data['question'],500);facts=[]
 for f in data['facts'][:28]:
  if f.get('source') not in('tarot','bazi','astro','time','cast') or not f.get('text'):raise ValueError()
  facts.append(dict(source=f['source'],text=engine.clean(f['text'],420),**({'card':engine.clean(f['card'],40)} if f.get('card') else {})))
 # Years or a lean would read as an answer to a result that cannot be read.
 if OUTSIDE.search(q):facts=[f for f in facts if f['source']!='time']
 if limit(q,en):facts=[f for f in facts if (NOWCAST.match(f['text']) if f['source']=='cast' else f['source']=='time' or not re.match('大方向：|Overall: ',f['text']))]
 now=standing(data);retry='';why='';today=data.get('today') if re.fullmatch(r'20\d\d-\d\d-\d\d',str(data.get('today'))) else ''
 known=q+' '+prior+(' %d %s'%(int(today[:4])+1,today) if today else '')+(' 今年快过完了' if today and int(today[5:7])>10 and not any(NOWYEAR.match(f['text']) for f in facts) else '')
 for turn in range(2):
  with engine.adapter(model,0):raw=dated(tidy(engine.infer(model,t,prompt(q,facts,en,prior,retry,today,now),1500,.4)),today)
  out,why,retry=check(raw,facts,known,q,en,bool(prior),turn>0,now)
  if not why:
   first=opening(q,en) if not prior else ''
   return dict(answer=first+('\n\n' if first else '')+out,citations=[],reading=True,engine='Gemma 4 E4B'+(' · Full reading' if en else ' · 细批'))
 return dict(answer='',reason=why,raw=raw)
