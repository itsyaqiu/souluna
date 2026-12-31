import {strategy} from './intent.js'
import {detect,readTopic} from './reading.js'
const sources=[/塔罗|塔羅|牌面|第[一二三四五1-5]张|tarot|(?<!\b(?:green|credit|debit|bank|gift|id|sim|business|report)[ -])\bcards?\b/i,/八字|四柱|日主|日干|day master|day stem|ba\s*zi|four pillars|华盖|華蓋|将星|將星|用神|喜神|忌神|身[强弱旺]|五行|[补缺][木火土金水](?!星)|(?:add|need|get|boost|balance|increase)\b[^.?!]{0,14}\b(?:wood|fire|earth|metal|water)\b(?! sign)|my elements|favou?rable elements?|useful god|balancing elements?/i,/星盘|星盤|占星|宫主|house ruler|astrolog|natal chart|birth chart/i]
export function requested(q){return sources.flatMap((r,i)=>r.test(q)?[i]:[])}
// Cards are drawn only when the words ask for a draw. Everything else is read from the birth charts.
const NODRAW=/(?:不|别|没|不要|不想|不用|不是|不需要|没让你|没叫你|没说要?)\s*(?:再|给我|帮我|想|要)?\s*[抽翻]|no cards|(?:don't|do not|not|without) (?:draw|pull)/i
const DRAW=/[抽翻摸](?![到的过了中])[^，。？！,.?!]{0,8}牌|(?:重新|再)抽(?![到的过了中])|抽\s*[一二两三四五1-5]\s*张|\b(?:draw|pull|pick|deal)\b[^.?!]{0,20}(?<!\b(?:green|credit|debit|bank|gift|id|sim|business|report) )\bcards?\b/i
export const wantsDraw=q=>DRAW.test(q)&&!NODRAW.test(q)
// "Draw three cards" with no question in it.
export const bareDraw=q=>wantsDraw(q)&&!q.replace(/[一二两三四五1-5]\s*张|帮我|给我|麻烦|可以|能不能|重新|塔罗|一次|一下|看看|[请你我想要再来抽翻摸牌吧啊呢吗能个]|\b(?:please|can|could|you|i|want|to|draw|pull|pick|deal|me|for|my|a|the|some|new|again|one|two|three|five|tarot|cards?)\b/gi,'').replace(/[^\p{L}\p{N}]/gu,'')
export function drawCount(q){
 const m=q.match(/(?<!第)([一二两三四五1-5])\s*张|\b(a|one|two|three|four|five|[1-5])\s+(?:\w+\s+)?cards?\b/i)
 if(!m)return 0
 return Number(m[1]||m[2])||{一:1,二:2,两:2,三:3,四:4,五:5,a:1,one:1,two:2,three:3,four:4,five:5}[(m[1]||m[2]).toLowerCase()]
}
// 算 means working it out from the charts. 打算, 算了 and the like are other words.
export const wantsChart=q=>/(?<![打就总不合划预结暗盘失])算(?![了是不数法])|\bcalculate\b|\bmy (?:birth )?charts?\b/i.test(q)
export const together=q=>/综合|綜合|混合|结合|一起看|三个都|三种都|combine|all three|together|integrat/i.test(q)
export function scope(q,active){
 const ids=requested(q)
 if(!ids.length)return /三个都|三种都|三者|all three/i.test(q)?[0,1,2]:active
 if(/不看|(?<![要用])不[要用]|去掉|排除|without|exclude|ignore/i.test(q))return active.filter(i=>!ids.includes(i))
 if(/只看|单看|仅看|only|alone/i.test(q)||ids.length>1)return ids
 return /加上|再看|加进|也看|加入|结合|一起|add|include|also|with/i.test(q)?[...new Set([...active,...ids])]:ids
}
// Research grants, academic titles and public posts are work. A home purchase is money.
const WORK=/青基|优青|杰青|国自然|国社科|自科|社科基金|自然科学基金|面上项目|基金(?:项目|申请|评审)|科研|课题|本子|职称|副?教授|副高|正高|讲师|博后|博士后|评上|公务员|考公|国考|省考|编制|考编|上岸|事业单位|项目|客户|老板|领导|\b(?:grants?|funding|fellowship|tenured?|professor(?:ship)?|postdoc|research|civil service|boss|clients?)\b/i
const HOME=/[买卖]房|[买卖]车|房贷|首付|\bmortgage\b|\b(?:buy|sell)(?:ing)? (?:a |my |the )?(?:house|home|flat|apartment|car)\b/i
// Greetings and thanks need no reading.
export const smallTalk=q=>/^(?:你好|您好|哈喽|哈啰|嗨|在吗|在么|早上好|晚上好|谢谢|多谢|好的?|嗯+|测试|试试|hi|hello|hey|thanks?|thank you|ok(?:ay)?|test(?:ing)?)[啊呀吗哦你\s\p{P}]*$/iu.test(q.trim())||!/\p{L}/u.test(q)
// With an AI to answer, any real question gets a reading. One without a known subject is read from the person's own chart.
export const anyTopic=q=>smallTalk(q)||/宫主|house ruler|日主|日干|day master|day stem|第[一二三四五1-5]张|(?:first|second|third|fourth|fifth) card/i.test(q)?[]:['growth']
export function topicsFor(q,prev){
 let ids=detect(q,prev)
 const own=detect(q,[]).length>0
 if(!own&&WORK.test(q))ids=['career']
 else if(!own&&HOME.test(q))ids=['money']
 if(/进公司|入职|企业|\bfor work\b|\boffer\b|工作机会|海外任职|职业选择|换公司|岗位|轮岗|getting a job/i.test(q)&&!ids.includes('career'))ids=[...ids,'career']
 if((/^(那|如果|再|what about|how about|and |what if)/i.test(q))&&prev.some(k=>['abroad','move','study'].includes(k))&&ids.some(k=>['love','marriage','career'].includes(k)))ids=[...new Set([...prev,...ids])]
 if(/只看|仅看|only/i.test(q)&&requested(q).length&&!detect(q).length&&prev.length&&!/日主|宫主|第.张|day master|house ruler/i.test(q))return prev
 if(!ids.length&&/拉黑|blocked me|别再联系|不要联系|联系他|联系她|她说|恋人|no contact|asked me not to|要不要联系|发消息|他在想|她在想|要主动|该主动|约会|这段感情|能和好|会和好|在乎我|还喜欢|reach out|text (him|her)|still care|back together/i.test(q))return ['love']
 if(!ids.length&&/offer|换公司|升官|换行业|上班|岗位|简历|录用|resign|switch companies|job search/i.test(q))return ['career']
 if(!ids.length&&prev.length&&/怎么办|怎么做|哪个更|下一步|next step|what should i do/i.test(q))return prev
 if(ids.length)return ids
 // A general fortune question covers work and love.
 if(/运势|运气|走势|命运|命好|命怎么样|我的命|fortune|horoscope|my luck|my future|year ahead/i.test(q)&&!/今天|today/i.test(q))return ['career','love']
 if(/宫主|house ruler|日主|日干|day master|day stem|第[一二三四五1-5]张|(?:first|second|third|fourth|fifth) card/i.test(q))return []
 if(prev.length&&(requested(q).length||together(q)||/^(那|再|详细|说说|why|how about|and |tell me more)/i.test(q)))return prev
 return []
}
function lookup(q,charts,env){
 const {t,by,proof,names,esc,en}=env
 const [cards,east,west]=charts
 const rows=[]
 const add=(mode,text,why,refs)=>rows.push({text,why,refs})
 const number=v=>Number(v)||'一 二 三 四 五 六 七 八 九 十 十一 十二'.split(' ').indexOf(v)+1
 const h=q.match(/(十二|十一|[一二三四五六七八九十]|\d{1,2})(?:st|nd|rd|th)?\s*(?:宫|house)/i)
 if(west&&h){
  const x=west.houses[number(h[1])-1]
  if(x)add(2,x.label,t('先看宫头星座，查它的守护星，再核对这颗星实际落在哪一宫。','Read the sign, identify its ruler and locate that planet in the chart.'),[x.entry])
 }
 if(east&&/日主|日干|day master|day stem/i.test(q)){
  const stem=east.pillars[2][0],r=by['bazi.'+String(1+'甲乙丙丁戊己庚辛壬癸'.indexOf(stem)).padStart(3,'0')]
  add(1,t('日柱是'+east.pillars[2]+'，日主是'+r.title+'。','Day pillar '+east.pillars[2]+' · Day Master '+r.title_en+'.'),t('日主取日柱的第一个字。','The first character of the day pillar is its stem.'),[r.id,east.dayId])
 }
 const card=q.match(/([一二三四五1-5])\s*张|\b(first|second|third|fourth|fifth)\s*card|\bcard\s*([1-5])/i)
 if(cards&&card){
  const i=card[2]?['first','second','third','fourth','fifth'].indexOf(card[2].toLowerCase()):number(card[1]||card[3])-1
  const c=cards.draw[i]
  if(c)add(0,c.label+'：'+c.say,t('沿用本次抽牌的顺序和正逆位。','Uses the original order and orientation.'),[c.id])
  else add(0,t('这次只抽了'+cards.draw.length+'张，找不到指定牌位。','The requested position is outside this spread.'),t('沿用原牌。','Original draw retained.'),[])
 }
 return rows
}
export function plan(q,keys,last,deck){
 const follow=/^(那|如果|再|然后|为什么|下一步|怎么做|怎么判断|还有|and |what if|what about|how about|when|so |why|tell me more)/i.test(q)
 const specific=requested(q).length||/三个都|三种都|三者|all three/i.test(q)
 let kind=keys.length?strategy(q,keys,follow?last?.kind:null):'unknown'
 const base={now:[2,1],place:[2],cycle:[1],life:[2,1],decision:[2,1],unknown:[]}[kind]
 const same=last&&keys.some(k=>last.keys.includes(k))
 const prior=same&&(follow||/加上|结合|加入|include|add /i.test(q))?last.ids:base
 let ids=specific?scope(q,prior):base
 if(!specific&&follow&&same)ids=last.specific?last.ids:[...new Set([...last.ids,...base])]
 if(NODRAW.test(q))ids=ids.filter(i=>i!==0)
 if(!specific&&same&&follow&&last.ids.includes(0)&&!ids.includes(0)&&!NODRAW.test(q))ids=[...ids,0]
 const use=ids.includes(0)
 // Naming tarot reuses the cards already drawn for this subject and deals new ones for another.
 const draw=use&&(!deck||!follow&&keys.length>0&&!topicsFor(deck.q||'',[]).some(k=>keys.includes(k))&&!/原牌|上次|刚才|抽到|same cards|previous draw/i.test(q))
 return {ids,kind,specific:!!specific||!!(follow&&same&&last.specific),draw}
}
function practical(m,t,by){
 const has=k=>m.keys.includes(k),both=(a,b)=>has(a)&&has(b)
 const q=m.context||m.q
 if(/明年|今年|next year|this year|20\d\d/i.test(m.q)){
  if(has('career')&&(has('abroad')||has('move')))return t('如果你想在那一年去海外工作，先从希望入职的月份往前倒推，留出投简历、面试和搬家的时间。最先要问清的是目标公司什么时候招人。','Work back from your preferred start month that year. Allow time for applications, interviews and relocation. Start by asking when the employer opens recruitment.')
  if(has('study'))return t('先查目标学校那一届的申请截止日，再往前排语言考试和推荐信的时间。先做最早截止的那件事。','Check the application deadline for that intake, then work back to language tests and references. Start with the earliest deadline.')
  if(has('abroad')||has('move'))return t('先选一个最早能出发的月份，再核对那时的预算、假期和住处。哪一项还没着落，就从那一项开始。','Pick the earliest workable month and check your budget, leave and housing for that date. Start with whatever is still uncertain.')
  if(has('career'))return t('可以先查那一年的招聘或评审窗口，再倒推什么时候要交出一份能展示能力的成果。','Check the hiring or review cycle for that year, then plan when you need a concrete example of your work.')
 }
 if(both('study','career'))return t('先找一份你毕业后最想做的工作。看看招聘要求里，你缺的是必须拿到的学位，还是能独立做完项目的经验。前者更值得考虑读书，后者可以先争取一份能练手的工作。','Find a role you would want after graduation. If it requires a degree you lack, look at courses. If it asks for projects you have not done, look for a job that gives you that experience.')
 if(both('career','abroad')||both('career','move'))return t('值得先看看海外岗位，暂时不用急着决定搬家。拿一份真实的职位介绍，问自己一句，如果它就在现在的城市，我还愿意做吗？如果答案是肯定的，再核对收入能否覆盖当地生活费。','Explore a real overseas opening before committing to a move. Would you still take it in your current city? If so, check how far the pay would go in the new location.')
 if((has('love')||has('marriage'))&&(has('move')||has('abroad')||has('study')))return t('先分开问两件事。你们各自想不想去？如果只有一个人能先过去，两个人愿意分开多久？有了各自的答案，再谈一起定居。','Ask each other whether you both want to move and how long you would live apart if one of you had to go first. Discuss a shared home once you know both answers.')
 if(both('money','career'))return t('把新旧岗位的到手收入、通勤和加班时间放在一起比。多拿的钱是否值得多花的时间，往往比涨薪幅度更能帮你做决定。','Compare take-home pay, travel and overtime in both roles. Would the extra pay be worth the extra hours?')
 if(both('love','marriage'))return t('适不适合结婚，可以先看你们遇到分歧后怎么处理。挑一件具体的事，比如房租怎么分，看看能不能谈出双方都愿意遵守的办法。','Look at how you handle disagreement before deciding about marriage. Try discussing one real issue, like shared rent, and see whether you can agree on a plan both of you will follow.')
 if(/不要联系|别再联系|别找|拉黑|拒绝联系|no contact|blocked me|not to contact|not to visit/i.test(q))return t('请尊重对方明确提出的界限，先不要联系或上门。任何牌面都不能代替对方的同意。','Respect their stated boundary. Do not contact or visit them. A reading cannot give consent on their behalf.')
 if(has('love')&&/主动|联系|消息|text |reach out/i.test(q))return t('如果对方没有明确拒绝联系，可以发一条轻松、容易回复的消息，然后给对方留时间。如果之前已经连续几次没有回应，先停一停，别靠反复发消息来确认心意。','If they haven’t asked for distance, try one low-pressure message and give them time. If several messages have already gone unanswered, pause rather than sending more to test their feelings.')
 if(has('love')&&/喜欢|爱我|复合|想我|联系|主动|前任|在乎|消息|love me|like me|text|reach out|ex\b|reconcil/i.test(q))return t('看不出对方心里到底怎么想。更值得看的是，最近有没有双方主动联系、说到做到的例子。如果一直是你在推动，先想清楚自己希望得到怎样的回应。','I can’t tell how they feel. Look at who initiates contact and follows through. If you are doing all the work, decide what a reciprocal response would look like for you.')
 if(has('move')&&/签证|居留|获批|绿卡|visa|residen|approved/i.test(q))return t('这些线索不能判断你能否获批或留下。先把已经收到的正式通知和仍在等待的结果分开，别把等待当成拒绝。','A reading cannot determine approval or permission to stay. Separate official notices from pending decisions. A wait alone does not mean refusal.')
 if(has('career')&&/offer|录用通知|接不接/i.test(q))return t('先问清试用期的目标、实际工时和到手收入，再和你想换工作的原因对照。如果新岗位没有解决最困扰你的问题，就值得再谈谈。','Check expectations, actual hours and take-home pay. Compare them with your reason for changing jobs. If the offer leaves your main concern unresolved, discuss it before deciding.')
 if(has('career')&&/跳槽|换工作|离职|辞职|换公司|转行|quit|resign|change jobs|switch careers/i.test(q))return t('先弄清楚你想离开的是这家公司，还是这类工作。试着把最想改变的三件事写下来，再拿它们去问下一家公司的面试官。','Work out whether you want to leave this employer or this kind of work. List three things you would change and ask about them in your next interview.')
 const lines=m.keys.slice(0,2).map((k,j)=>{
  const r=by['topic.'+k+'.astro']
  return r.actions[m.picks[j]??m.defaults[j]??0][t(0,1)]
 })
 return lines.join(t('',' '))
}
export function combine(m,charts,env){
 const {t,en,by,esc,proof}=env
 const [deck,east,west]=charts
 const direct=lookup(m.q,charts,env)
 const has=k=>m.keys.includes(k)
 const missing=m.ids.some(i=>i!==0&&!charts[i])
 const noBirth=missing&&!east&&!west
 const aim=t({abroad:'出国的机会',study:'留学的准备',move:'长期安家的条件',love:'两个人怎样相处',marriage:'共同生活的准备',career:'工作是否合适',money:'收入和开销',academics:'学习和复习',family:'家里的安排',friends:'朋友和同事之间的相处',growth:'自己的目标和习惯'},{abroad:'opportunities abroad',study:'study plans',move:'settling in a new place',love:'how you relate',marriage:'sharing a life',career:'job fit',money:'income and expenses',academics:'learning and review',family:'family arrangements',friends:'social connections',growth:'personal goals and habits'})
 const focus=m.keys.slice(0,2).map(k=>aim[k]).join(t('和',' and '))
 const rows=m.keys.flatMap(k=>charts.filter(Boolean).map(c=>readTopic(k,m.context||m.q,c,en,by)).filter(Boolean))
 const reasons=direct.map(x=>x.why)
 if(has('study')&&has('career'))reasons.push(t('读书花的是时间和学费，工作积累的是经验。先查目标岗位缺哪一项，才知道哪条路更值。','Study costs time and tuition, while work builds experience. The missing requirement is what makes one route more useful.'))
 else if(has('career')&&(has('abroad')||has('move')))reasons.push(t('新鲜感可能来自换地方，也可能来自岗位本身。把地点拿掉再比较，更容易分清你想改变什么。','A new place and a new role can both feel exciting. Removing the location helps isolate what you actually want to change.'))
 else if(has('love')&&/联系|主动|消息|复合|还爱|love me|reach out|text |reconcil/i.test(m.context||m.q))reasons.push(t('对方是否愿意继续交流，要看实际回应。一张牌没法告诉你另一个人心里在想什么。','Whether they want contact depends on their response. A card cannot reveal someone else’s thoughts.'))
 else if(has('abroad'))reasons.push(t('旅行、读书和外派都算出国，但要准备的条件不同，所以先看哪条路最容易开始。','Travel, study and an overseas posting require different preparations. Start with the route you can realistically pursue.'))
 else if(has('money'))reasons.push(t('有进账和能存下钱是两件事，先把固定支出算进去，才看得出手里有多少余地。','Income and savings differ. Regular expenses tell you how much room you actually have.'))
 for(const k of m.keys.slice(0,2)){
  if(!['academics','family','friends','growth'].includes(k))continue
  const r=by['topic.'+k+'.astro']
  reasons.push(r.missing[+en])
 }
 const tips=[]
 const main=has('abroad')?'abroad':m.keys[0]
 const timing=/今年|明年|哪年|什么时候|何时|20\d\d|when\b|next year|this year/i.test(m.q)
 if(main&&west){
  const x=west.houses[by['topic.'+main+'.astro'].houses[0]-1]
  const areas=t(['你自己的意愿','可用的预算','日常沟通','家里的安排','兴趣和相处时的乐趣','每天的分工','共同做决定的人','双方的共同开支','学习和远行','职业发展','朋友和社群','出发前的准备'],['your own priorities','your budget','communication','home arrangements','what you enjoy together','daily routines','who shares this decision','shared expenses','study and travel','career growth','your network','preparation behind the scenes'])
  const area=areas[x.h-1]
  const ruler=by['astro.'+String(13+x.idx).padStart(3,'0')][en?'title_en':'title']
  reasons.push(t('看'+aim[main]+'时，我参考了第'+x.n+'宫。它的主星'+ruler+'在第'+x.h+'宫，提示可以留意'+area+'。','For '+aim[main]+', I checked house '+x.n+'. Its ruler '+ruler+' is in house '+x.h+', suggesting a closer look at '+area+'.'))
  if(m.keys.length===1&&!timing&&main!=='abroad'&&main!=='move'&&main!=='love')tips.push(t('具体到你，可以多留意'+area+'。','For your situation, pay particular attention to '+area+'.'))
  if((main==='abroad'||main==='move')&&x.h===11)tips.push(t('可以先找有海外经历的朋友打听实际情况。','Ask someone in your network who has lived abroad about their experience.'))
  else if(main==='abroad'&&x.h===12)tips.push(t('可以先把证件、请假和住处这几件事查清楚。','Check documents, time off and accommodation first.'))
  else if(main==='abroad'&&x.h===10)tips.push(t('不妨先问问现有团队有没有海外项目。','Ask your current team about international projects.'))
 }
 if(main&&east){
  const r=readTopic(main,m.q,east,en,by)
  if(east.near)reasons.push(t('出生时刻靠近交节，暂不依据年柱或月柱下判断。','The birth time is near a seasonal boundary, so I have not relied on the year or month pillar.'))
  else if(['abroad','move'].includes(main)){
   const hit=r.facts.some(f=>/见于|Traveling Horse .* · (Year|Month|Day|Hour)/.test(f))
   reasons.push(hit?t('出生资料里也有传统上代表变动的“驿马”，但换城市或换岗位也算变动，不能凭它断定你会出国。','The travel marker can also represent changing jobs or cities. It does not establish a move abroad.'):t('按出生年份和日期都没查到传统上代表变动的“驿马”，但这不能排除出国机会。','Neither birth-year nor birth-day checks found the traditional travel marker. Its absence cannot rule out a trip.'))
  }else if(['love','marriage'].includes(main))reasons.push(t('日柱中的“'+east.pillars[2][1]+'”只能用来聊你自己的相处体验，不能代替对方的回答。','The '+east.pillars[2][1]+' day branch concerns your own experience. It cannot speak for another person.'))
  else{
   const g=by['topic.'+main+'.bazi'].gods
   const match=east.gods.find(x=>g.includes(x.index))
   const tag=match&&by['bazi.'+String(match.index+23).padStart(3,'0')][en?'title_en':'title']
   const angle=t({study:'能获得的学习支持',academics:'学习和表达',family:'家庭分工与支持',friends:'同伴合作与表达',growth:'怎样探索和坚持',money:'哪些收入稳定、哪些只是偶尔有',career:match?.index>=6?'你需要承担的职责':'你能拿出哪些实际成果'},{study:'support for learning',academics:'learning and expression',family:'sharing responsibilities',friends:'cooperation and communication',growth:'exploration and practice',money:'regular versus occasional income',career:match?.index>=6?'the responsibilities you would take on':'what you can demonstrate through your work'})[main]
   reasons.push(tag?t('命盘里的“'+tag+'”常用来讨论'+angle+'，这也是我建议你核实的地方。','The traditional meaning of '+tag+' draws attention to '+angle+'. That is worth checking in practice.'):t('盘里没找到和这个问题直接相关的十神，无法据此推断结果。','The relevant markers were absent. That does not settle the outcome.'))
  }
 }
 if(main&&deck){
  const c=(deck.draw.find(x=>['next','block'].includes(x.key))||deck.draw[0])
  reasons.push(t((m.draw?'这次为你的问题抽到的':'沿用的')+'「'+c.label+'」说的是：'+c.say+'。对得上就参考，对不上不用硬套。',(m.draw?'The new draw':'The existing draw')+' includes '+c.label+': '+c.say+'. Use it if it fits and set it aside if it does not.'))
 }
 let answer=direct.map(x=>x.text).join(t('。',' '))
 if(direct.length&&main)answer+=t('。',' ')
 if(timing&&west&&rows.length)reasons.push(t('本次只能参考一个时间点，无法代表全年，也不能保证事情会发生。','A single snapshot cannot represent a whole year or guarantee an event.'))
 if(main){
  const next=practical(m,t,by)
  const bound=by['topic.'+main+'.astro'].limit[+en]
  const short=timing?t('现在没法定出具体日期。','I can’t establish a specific date.'):m.keys.length===1&&main!=='love'&&main!=='move'&&!/看不出|不能判断|cannot determine|can’t tell/i.test(next)?bound:''
  answer=[answer,short,next,...tips].filter(Boolean).join(t('',' '))
  if(!rows.length)reasons.push(t('目前没有个人盘面，以上建议只根据你的问题。','This is practical guidance from your question alone.'))
 }else if(!direct.length){
  answer=missing?t('我需要出生日期、当地时间和城市才能核对这项信息。','I need the birth date, local time and city to check that.'):t('你最想弄清的是哪件事？比如“我要不要换工作？”或者“我该主动联系他吗？”','What decision is on your mind? For example, “Should I change jobs?” or “Should I reach out?”')
  reasons.push(t('还没有足够的信息把问题和具体依据联系起来，我不想替你猜。','I need a clearer question before selecting evidence.'))
 }
 if(noBirth&&main)reasons.push(t('补充出生日期、时间和城市后，我会接着回答这个问题。','Add your birth date, time and city to continue this question.'))
 if(!main&&!direct.length&&m.ids.includes(0)&&!deck){
  answer=t('还没有抽牌记录，无法核对这个牌位。','There is no draw to check yet.')
  reasons.splice(0,reasons.length,t('你问的是已有的牌，我不会用新抽的牌代替。','You asked about an existing card, so I haven’t replaced it with a new one.'))
 }
 const unique=v=>[...new Set(v.filter(Boolean))]
 const facts=unique([...direct.map(x=>x.text),...rows.flatMap(r=>r.facts)])
 const refs=unique([...m.keys.map((k,j)=>`guide.${k}.${m.defaults[j]||0}`),...direct.flatMap(x=>x.refs),...rows.flatMap(r=>r.refs)])
 const audit=facts.length?proof({facts,refs,why:[],caution:unique(rows.map(r=>r.caution)).slice(0,2).join(' ')||t('仅用于自我探索。','For reflection only.')}).replace(t('为什么这么判断？','Why this reading?'),t('核对原始依据','Check the details')):''
 return '<p class="answer">'+esc(answer)+'</p><div class="reason"><b>'+t('为什么这么判断？','Why this answer?')+'</b><p>'+esc(unique(reasons).join(t('',' ')))+'</p>'+audit+'</div>'
}
