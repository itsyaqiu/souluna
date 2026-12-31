import topics from './topics.json'
import {GeoVector,Ecliptic,MakeTime,SearchSunLongitude} from 'astronomy-engine'
export const topicRows=topics
const topicRules={
 academics:/学业|学习|成绩|考试|备考|复习|做题|作业|挂科|选专业|选课|转专业|高考|考研|学科|备战期末|上课|论文|学習|學業|\b(?:academics?|grades?|exams?|homework|revision|coursework|schoolwork|majors?|study habits|studying for|learning style|classroom|finals|thesis)\b|way i study|study (?:better|more effectively|for )/i,
 family:/家庭|家里人|家人|父母|亲子|爸妈|爸爸|妈妈|家务|兄弟姐妹|孩子|家长|婆媳|搬回家|\b(?:family|families|parents?|mother|father|mother-in-law|dad|mom|mum|siblings?|chores|household|children|kids?)\b/i,
 friends:/人际|人際|朋友(?!圈广告)|友谊|友情|同事|同学|社交|闺蜜|室友|圈子|融入|同伴|团队关系|\b(?:friends?|friendships?|social life|social circle|coworkers?|colleagues?|roommates?|interpersonal|classmates?|new group|fit in|peers?)\b/i,
 growth:/个人成长|自我成长|自我提升|自我探索|改变自己|自信|自律|拖延|习惯|長處|长处|人生方向|自我价值|personal growth|self[- ](?:improvement|confidence|development|discovery|worth)|improve myself|procrastinat|\b(?:habits?|confidence|strengths?)\b/i,
 study:/学位|游学|交换生|留学|海外(?:读|念|求学|学业|申请)|出国(?:去)?(?:读|上学|学习|念|深造|进修)|国外.{0,6}(读|念|大学|学校|硕士|博士|研究生|上学|求学|进修)|奖学金|大学录取|申研|读研|讀書|留學|study(?:ing)? (?:abroad|overseas|in )|international student|overseas (?:stud|degree|school|education|university)|admission|scholarship|student visa|university|grad school|degree abroad|education abroad|study permit|exchange program|\bphd\b/i,
 move:/移民|身份(?:问题|转换|变动|调整|申请|办)|\bh-?1b\b|\bopt\b|\bstem opt\b|\bperm\b|定居|绿卡|永居|签证|居留|入籍|搬到国外|长期住|長居|移居|移民|簽證|移民|海外生活|润出去|immigra|migrat|relocat|residen(?:t|cy|ce)|settle|move abroad|moving abroad|live abroad|living abroad|green card|\bvisa\b|\bPR\b/i,
 marriage:/结婚|婚姻|离婚|嫁|娶|合婚|婚配|夫妻|订婚|求婚|婚期|领证|正缘|配偶|老公|老婆|婚后|結婚|婚礼|成家|领证|婚運|婚运|marri|marry|wedding|divorc|spouse|husband|wife|engagement|propos(?:e|al)/i,
 love:/感情|恋爱|爱情|暧昧|谈恋|心动|相亲|复合|前任|回头|桃花|脱单|对象|喜欢我|好感|是否爱|他爱|她爱|重新开始|爱我|想我|另一半|男友|女友|男女朋友|伴侣|男朋友|女朋友|分手|出轨|吵架|挽回|单身|戀愛|愛情|关系|romance|romantic|dating|\bpartners?\b(?!\s+(?:firm|company))|\blove\b|like me back|crush|relationship|reconcil|break ?up|\bex\b|feelings|soulmate|likes? me|loves? me|dating|reconnect|boyfriend|girlfriend|come back|text me/i,
 career:/实习|秋招|春招|内推|应聘|当经理|跳槽|升迁|职业|事业|工作|升职|跳槽|加薪|面试|辞职|加班|裁员|晋升|转行|转岗|创业|求职|裸辞|找工|失业|职场|外派|升迁|事業|换岗|career|\bjobs?\b|\bintern(?:ship)?s?\b|interview|employ|work(?:ing)? (?:abroad|overseas)|manager|hired|promotion|promoted|raise\b|quit|resign|layoff|start (?:a|my own) business|own business|entrepreneur|job offer/i,
 money:/财运|发财|赚钱|钱|财富|收入|财务|偏财|正财|投资|破财|股票|理财|工资|彩票|存款|开销|借贷|买卖|收益|中奖|財運|财富|生意|money|financ|profit|wealth|income|salary|saving|invest|stock|lottery|rich\b|cash|debt|expenses?|spending|trade\b|budget/i,
 abroad:/(?:去|到|在|飞|搬到)\s?(?:日本|美国|英国|加拿大|澳洲|澳大利亚|新西兰|新加坡|德国|法国|荷兰|韩国|泰国|欧洲|北美|东南亚|迪拜)|\b(?:to|in) (?:Japan|America|the US|the UK|Britain|Canada|Australia|New Zealand|Singapore|Germany|France|Korea|Europe|Dubai)\b|驿马|驛馬|travell?ing horse|去外国|去國外|出国|出國|出不了国|出得了国|出不出国|国外发展|远行|国外|海外|远行|远游|出境|出差|旅行|旅游|异国|外国|远方|出洋|外派|abroad|overseas|travel|go out of the country|international trip|foreign (country|countries)|another country|outside my country|cross.border|expat/i}
const second=[/外派|派我|employer|assignment/i,/录取|申请|申请材料|admi|application/i,/签证|审批|绿卡|永居|visa|approval|residency/i,/复合|分手|前任|回头|\bex\b|break.?up|come back/i,/适合|准备|ready|compatible/i,/跳槽|换工|离职|辞职|裸辞|quit|change job/i,/投资|股票|中奖|理财|彩票|invest|stock|lottery|trade/i]
const third=[/旅行|旅游|时间|travel|trip/i,/钱|费用|学费|预算|cost|tuition/i,/适应|安顿|adjust/i,/冲突|吵|argue|argument/i,/离婚|破裂|divorce/i,/面试|interview/i,/共同|shared/i]
const keys=['abroad','study','move','love','marriage','career','money']
export function detect(q,prev=[]){
 if(prev.includes('move')&&/^(?:(?:那|所以)?我们(?:俩)?能(?:一起)?留下来吗|(?:so )?(?:can|could|will) we stay (?:there|here)(?: together)?)[?？!！.。 ]*$/i.test(q.trim()))return ['move']
 q=q.normalize('NFKC').replace(/([一-鿿])\s+(?=[一-鿿])/g,'$1')
 const matches=Object.keys(topicRules).filter(k=>topicRules[k].test(k==='friends'?q.replace(/[男女]朋友/g,''):q))
 const drop=k=>{const i=matches.indexOf(k);if(i>=0)matches.splice(i,1)}
 if(matches.includes('friends')&&!topicRules.love.test(q.replace(/人际关系|同事关系|朋友关系|社交关系|interpersonal relationships?|relationships? with (?:my )?(?:friends|coworkers|colleagues)|reconnect|吵架/ig,'')))drop('love')
 if(matches.includes('family')&&!topicRules.love.test(q.replace(/家庭关系|亲子关系|family relationships?|吵架|reconnect/ig,'')))drop('love')
 if(matches.includes('academics')&&!/出国|留学|海外|国外|奖学金|abroad|overseas|scholarship|international student/i.test(q))drop('study')
 if(matches.includes('study')&&/study(?:ing)? (?:abroad|overseas)|留学|出国读/i.test(q)&&!/(考试|复习|成绩|选专业|学业|exam|grade|major)/i.test(q))drop('academics')
 if(matches.includes('friends')&&/朋友.{0,4}复合|[男女]朋友/.test(q)&&!/人际|同事|友谊/.test(q))drop('friends')
 if(matches.includes('study')||matches.includes('move')){
  if(!/出国运|旅行|travel|trip/i.test(q)&&matches.includes('abroad'))matches.splice(matches.indexOf('abroad'),1)
 }
 if(/出国.{0,3}工作|海外工作|外派|work(?:ing)? (abroad|overseas)/i.test(q)&&matches.includes('abroad'))matches.unshift(...matches.splice(matches.indexOf('abroad'),1))
 if(!matches.length&&/^(那|还有|然后|为什么|怎么判断|什么时候|多久|哪年|今年|明年|何时|真的吗|凭什么|so (?:can|will|could|would|do|does|what|how|when)\b|why\b|when\b|how so|what about|what if|and |next year|this year)/i.test(q.trim()))return prev
 return matches
}
const worlds=['tarot','bazi','astro']
const areas=[['个人选择','资源与收入','沟通学习','家庭住处','爱好与恋爱','日常分工','合作关系','共同开销','远行深造','工作角色','朋友社群','独处休息'],['personal choices','resources','communication','home','creative life and dating','daily routines','partnerships','shared expenses','travel and higher education','career','social circles','private time']]
const pnames='Sun Moon Mercury Venus Mars Jupiter Saturn Uranus Neptune Pluto'.split(' ')
const zsign='白羊 金牛 双子 巨蟹 狮子 处女 天秤 天蝎 射手 摩羯 水瓶 双鱼'.split(' ')
const ep='Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'.split(' ')
const zpl='太阳 月亮 水星 金星 火星 木星 土星 天王星 海王星 冥王星'.split(' ')
const pad=i=>String(i).padStart(3,'0')
function yearWindow(q,x,t){
 const y=Number(q.match(/(?:19|20)\d\d/)?.[0])||new Date().getFullYear()+(/明年|next year/i.test(q)?1:0)
 if(y<1901||y>2099||y<new Date(x.ts).getUTCFullYear())return t('这个年份不在可核对范围。','The year is outside the supported interval.')
 let natal=new Date(x.ts),from=new Date(natal);from.setUTCFullYear(y);from.setUTCDate(from.getUTCDate()-4)
 let sol=SearchSunLongitude(x.ps[0],from,9)
 if(!sol)return t('未能定位返照时刻。','Return time unavailable.')
 const phase=MakeTime(new Date(x.ts+(+sol.date-x.ts)/365.2422))
 const pm=Ecliptic(GeoVector('Moon',phase,true)).elon
 const loc=v=>((Math.floor(v/30)-x.base+12)%12+1)
 const trans=[5,6].map(i=>Ecliptic(GeoVector(pnames[i],sol,true)).elon)
 const day=sol.date.toISOString().slice(0,16).replace('T',' ')
 return t('按 '+y+' 年太阳返照瞬间取样（'+day+' UTC）。行运木星、土星分别落本命第'+loc(trans[0])+'、'+loc(trans[1])+'宫。按一日一年折算，次限月亮落本命第'+loc(pm)+'宫。这是单一时点，不能据此定事件日期。','At the '+y+' solar return ('+day+' UTC), Jupiter and Saturn occupy natal houses '+loc(trans[0])+' and '+loc(trans[1])+'. The day-for-year progressed Moon occupies natal house '+loc(pm)+'. This snapshot cannot date an event.')
}
const extraCases={
 academics:[/考试|备考|复习|考研|高考|exam|revision|finals/i,/选课|专业|major|choose a course/i],
 family:[/家务|分担|分工|chores|household/i,/同住|搬回|move back|live with/i],
 friends:[/同事|拒绝|界限|边界|coworker|colleague|boundar/i,/融入|圈子|new group|fit in/i],
 growth:[/拖延|习惯|坚持|habit|procrastinat/i,/自信|长处|strength|confidence/i]
}
export function topicIndex(key,q){
 const n=keys.indexOf(key),tests=extraCases[key]||[second[n],third[n]]
 return tests[0]?.test(q)?1:tests[1]?.test(q)?2:0
}
export function readTopic(key,q,chart,en,by){
 const mode=chart.mode,lang=+en,t=(z,e)=>en?e:z,r=by['topic.'+key+'.'+worlds[mode]],refs=[r.id],facts=[],why=[r.reason[lang]],steps=r.actions.map(x=>x[lang])
 const idx=topicIndex(key,q)
 const timing=/哪年|哪月|什么时候|几月|多久|今年|明年|今年|何时|流年|行运|20\d\d|when\b|next year|this year|what year|timing/i.test(q)
 let intro='',meaning='',caution=r.missing[lang]
 if(mode===2){
  const {houses,ps,positions,aspects}=chart
  if(!houses?.length||!ps?.length)return null
  const links=r.houses.map(n=>houses[n-1])
  facts.push(t('热带黄道 · 整宫制 · '+(chart.rule==='modern'?'现代':'传统')+'守护星','Tropical · Whole signs · '+chart.rule+' rulers'))
  for(const x of links){
   facts.push(x.label)
   refs.push(x.entry,'astro.'+pad(24+x.n),'astro.'+pad(46+x.si))
  }
  const x=links[0],occupants=ps.map((v,i)=>[i,(Math.floor(v/30)-chart.base+12)%12+1]).filter(([i,h])=>h===x.n).map(([i])=>i)
  const name=i=>en?pnames[i]:zpl[i]
  intro=t('第'+x.n+'宫的主星是'+name(x.idx)+'，落在第'+x.h+'宫。','The ruler of house '+x.n+' is '+name(x.idx)+' in house '+x.h+'.')
  meaning=x.n===x.h?t('可以从'+areas[0][x.n-1]+'本身找线索，不代表事情一定顺利。','Focus on '+areas[1][x.n-1]+' directly. This does not guarantee an easy outcome.'):t('可以把'+areas[0][x.n-1]+'和'+areas[0][x.h-1]+'放在一起考虑。','Explore how '+areas[1][x.n-1]+' relates to '+areas[1][x.h-1]+'.')
  const specific={
   abroad:{9:['可以先问自己，想远行是为了看看新地方，还是为了学习一项技能？两种目标的准备方式不同。','Would you travel to explore a new place or learn a specific skill? Each calls for different preparation.'],10:['可以看看公司外派、跨国项目这样的工作机会。','Look into work assignments or international projects.'],7:['可以留意合作项目或伴侣的安排是否涉及海外。','Consider whether a partnership involves international travel.'],4:['可以把短期旅行和以后住在哪里分开考虑。','Distinguish a temporary trip from choosing a home.']},
   love:{7:['可以看看彼此的好感有没有变成双方都愿意做的约定。','See whether attraction has led to mutual commitments.']},
   marriage:{10:['比如工作时间变了，两个人打算怎么安排见面和家庭责任？','How would you share time and responsibilities if work schedules changed?']},
   career:{7:['客户合作和一对一沟通可能值得重点考虑。','Look at client work and one-to-one collaboration.']},
   money:{10:['可以对照实际岗位和收入变化，看看多承担的工作有没有对应回报。','Compare changes in duties with changes in pay.']},
   study:{3:['可以先检查日常学习习惯和语言准备是否跟得上课程。','Compare language skills and everyday study habits with course demands.']},
   move:{9:['这让异地安家的问题值得讨论，和能否获批是两件事。','Consider building a home abroad separately from official approval.']}}
  meaning=specific[key]?.[x.h]?.[lang]||meaning
  if(key==='abroad'){
   intro=t('占星里，第九宫看远行。你的第九宫是'+zsign[x.si]+'座，宫主星'+name(x.idx)+'落在第'+x.h+'宫。','In astrology, the ninth house covers long journeys. Yours is in '+ep[x.si]+', ruled by '+name(x.idx)+' in house '+x.h+'.')
   if(x.h===12)meaning=t('第十二宫常和幕后准备有关。放到出国这件事上，可以先看看哪些准备工作还没做完，比如办证、请假或安排住处。','The twelfth house is associated with behind-the-scenes work. For travel, check what still needs arranging, such as documents, time off or accommodation.')
   if(!occupants.length)why.push(t('第九宫虽然没有行星，仍然可以看它的宫主星。空宫不代表没有出国机会。','An empty ninth house still has a ruler. It does not rule out a trip.'))
   const jh=(Math.floor(ps[5]/30)-chart.base+12)%12+1
   if(jh===11&&x.idx!==5){
    meaning+=t('木星落在第11宫，和朋友、社群有关。可以问问有海外经历的朋友，有没有适合你的项目。',' Jupiter in house 11 brings in friends and groups. Ask someone with overseas experience about programs worth exploring.')
    why.push(t('把木星和第11宫放在一起看，是为了提示可以向谁打听信息，不能据此认定有人会发来邀请。','Jupiter in the eleventh suggests where to look for information. It does not establish that someone will invite you.'))
   }
   if(x.idx===links[1].idx)why.push(t('第四宫看住处，第九宫看远行。两宫都由'+name(x.idx)+'守护，所以也可以一起考虑离家多久、住在哪里。','The fourth house concerns home and the ninth travel. Both are ruled by '+name(x.idx)+', so consider how long you would be away and where you would stay.'))
  }
  facts.push(t('第'+x.n+'宫内：','Occupants of H'+x.n+': ')+(occupants.length?occupants.map(name).join(' · '):t('无；仍可查宫主星。','none. Its ruler still applies.')))
  const pids=r.planets.map(v=>pnames.indexOf(v))
  for(const i of new Set([...pids,...occupants])){
   facts.push(positions[i]);refs.push('astro.'+pad(13+i),'astro.house.'+pnames[i]+'.'+((Math.floor(ps[i]/30)-chart.base+12)%12+1))
  }
  const focus=new Set([x.idx,...pids]),related=new Set([...focus,...links.map(a=>a.idx),...occupants])
  let matches=aspects.filter(([i,j])=>related.has(i)&&related.has(j)&&(focus.has(i)||focus.has(j)||[x.idx,links[1].idx].every(k=>i===k||j===k)))
  if(!matches.length)matches=aspects.filter(([i,j])=>i===x.idx||j===x.idx)
  const a=matches.slice(0,3)
  for(const [i,j,id,err] of a){
   const row=by[id];refs.push(id)
   facts.push(t(row.title+'，偏差 '+err.toFixed(2)+'°（容许度 6°）',row.title_en+', deviation '+err.toFixed(2)+'° (6° orb)'))
  }
  if(!a.length)facts.push(t('没有命中上述筛选的主要相位，不能据此否定机会。','No matching major aspects. Their absence does not rule anything out.'))
  if(['abroad','move'].includes(key)){
 const [x1,x2]=links
 if(x1.idx!==x2.idx){
 const gap=Math.abs(((ps[x1.idx]-ps[x2.idx]+540)%360)-180)
 const test=[0,60,90,120,180].find(v=>Math.abs(gap-v)<=6)
 facts.push(t('第四、九宫主星夹角 '+gap.toFixed(2)+'°，'+(test===undefined?'未落入五种主要相位的 6° 范围。':'接近 '+test+'° 相位。'),'H4–H9 ruler separation '+gap.toFixed(2)+'° · '+(test===undefined?'no major aspect within 6°.':'near '+test+'°.')))
 if(test!==undefined)why.push(t('家和远行在这张盘里有直接联系，可以想想长期离家时，住处和家人照顾怎么安排。','Home and travel are linked symbolically. Consider housing and care responsibilities while away.'))
 else why.push(t('两颗主星没有主要相位，不代表不能出国。仅凭这条线索无法把远行和定居画等号。','A missing major aspect cannot rule out travel. Travel and settlement remain separate questions.'))
 }
 }
 if(links[0].idx===links[1].idx){if(key!=='abroad')why.push(t('前两个宫共用一颗主星，只算一条线索。','The first two houses share a ruler. Count this connection once.'))}
  else if(a.some(([i,j])=>[i,j].includes(x.idx)&&[i,j].includes(links[1].idx)))why.push(t('前两个宫的主星之间有主要相位，所以额外对照这两个生活领域。','A major aspect links the first two rulers. This gives a reason to compare their life areas.'))
  const hard=a.some(v=>[90,180].includes(by[v[2]].angle)),easy=a.some(v=>[60,120].includes(by[v[2]].angle))
  if(hard||easy)why.push(t(hard&&easy?'有配合也有拉扯，分开看哪些条件已具备、哪些还要协调。':hard?'刑或冲可以提示需要协调的地方，不能解释成一定会失败。':'拱或六合可以提示可利用的支持，不能当成成功保证。',hard&&easy?'There are both supportive and tense contacts. Check what is ready and what needs work.':hard?'A square or opposition can suggest competing needs, not failure.':'A trine or sextile suggests possible support, not guaranteed success.'))
  if(timing){facts.push(yearWindow(q,chart,t));refs.push('astro.solar.01','astro.progress.01','astro.tr.03')}
 }else if(mode===1){
  const {pillars:p,gods,near}=chart;if(!p?.length)return null
  const titles=t(['年','月','日','时'],['Year','Month','Day','Hour'])
  if(chart.clockNote)facts.push(chart.clockNote);facts.push(t('四柱','Pillars')+' '+p.join(' · ')+t('，换日 ',' · rollover ')+(chart.sect==2?'00:00':'23:00'))
  const dm=by['bazi.'+pad(1+'甲乙丙丁戊己庚辛壬癸'.indexOf(p[2][0]))]
  refs.push(dm.id,chart.monthId)
  facts.push(t('日主 '+dm.title+'，月支 '+p[1][1],'Day Master '+dm.title_en+', month branch '+p[1][1]))
  if(['move','abroad'].includes(key)){
   let found=[]
   for(let n of [0,2]){
    let b=p[n][1],row=Object.values(by).find(x=>x.star==='Traveling Horse'&&x.anchor_group.includes(b))
    refs.push(row.id)
    let hits=p.flatMap((v,i)=>i!==n&&v[1]===row.target_branch?[titles[i]]:[])
    if(hits.length)found.push(b)
    facts.push(t(titles[n]+'支 '+b+' 查驿马 '+row.target_branch+'，'+(hits.length?'见于'+hits.join('、')+'柱':'其他三支未见'),titles[n]+' '+b+' → Traveling Horse '+row.target_branch+' · '+(hits.join(', ')||'not found in other branches')))
   }
   intro=found.length?t('按年支和日支分开查，这张盘里能找到驿马。','A Traveling Horse appears in this chart.'):t('按年支和日支分开查，这张盘里没有找到驿马。','The year and day checks found no Traveling Horse.')
   meaning=t('换城市或换工作也可能符合“变动”这个主题，不能直接理解成跨国。','Even a change of job or city could fit a theme of movement. It need not involve a border.')
  }else if(['love','marriage'].includes(key)){
   intro=t('你的日支是'+p[2][1]+'，传统上用它来聊伴侣相处。','Your day branch is '+p[2][1]+', a traditional starting point for partnership questions.')
   refs.push('bazi.match.02',chart.dayId)
   meaning=t('这里只看到了你一个人的盘。','Only one chart is available.')
   if(key==='love'){
    const x=Object.values(by).find(x=>x.star==='Peach Blossom'&&x.anchor_group.includes(p[2][1]))
    refs.push(x.id);facts.push(t('按日支查桃花 '+x.target_branch+'，','Peach Blossom from day branch: '+x.target_branch+' · ')+(p.some((a,i)=>i!==2&&a[1]===x.target_branch)?t('其他支有对应。','match'):t('其他支未见。','no match')))
   }
  }else{
   let a=gods.filter(o=>r.gods.includes(o.index))
   for(const k of r.gods)refs.push('bazi.'+pad(k+23))
   for(const o of a){let item=by['bazi.'+pad(o.index+23)];facts.push(t(titles[o.p]+'柱'+(o.hidden?'藏干':'天干')+o.stem+' · '+item.title,titles[o.p]+(o.hidden?' hidden stem ':' stem ')+o.stem+' · '+item.title_en))}
   intro=a.length?t('按日主对照天干和藏干，可以看到','Relative to the day stem, the chart includes ')+[...new Set(a.map(o=>by['bazi.'+pad(o.index+23)][en?'title_en':'title']))].join('、')+t('。','.'):t('这组十神在当前天干和藏干里没有出现。','These Ten Gods were not found among the visible or hidden stems.')
   meaning=r.reason[lang]
  }
  if(near){facts.push(near[lang]);caution=t('出生时间接近交节，需先核对年柱、月柱。','Birth is close to a Jie boundary. Verify year and month first.');intro='';meaning=''}
  if(timing)caution+=' '+t('本次未叠加完整大运流年，不给出具体事件时间。','No full luck-cycle overlay was used. Event dates are not inferred.')
 }else{
  if(!chart.draw?.length)return null
  for(const card of chart.draw){facts.push(card.label+' · '+card.word);refs.push(card.id)}
  const a=chart.draw[0],b=chart.draw.at(-1)
  intro=a.label+t('：'+a.say+'。',': '+a.say+'.')
  meaning=a!==b?t('再看'+b.label+'：'+b.say+'。','Then '+b.label+': '+b.say+'.'):r.reason[lang]
  const barrier=chart.draw.find(x=>x.key==='block')
  if(chart.draw.length===3&&barrier){
 refs.push('tarot.079')
 why.push(t('阻碍位的“'+barrier.say+'”是值得核实的顾虑，不能直接当成事情会失败。','In the obstacle position, “'+barrier.say+'” is worth checking. It does not mean things will fail.'))
 }
 if(chart.draw.some(x=>x.key==='next'))refs.push('tarot.082')
 if(chart.draw.some(x=>x.key==='need'))refs.push('tarot.080')
 if(chart.draw.length===1)refs.push('tarot.081')
  why.push(t('按照原牌位和正逆位解读，追问没有重新抽牌。','The original positions and orientations were kept. No redraw.'))
 }
 if(timing)caution+=' '+t('没有可靠依据推算具体日期或成功率。','A date or percentage cannot be inferred reliably.')
 if(/^(?:他|她)|出轨|背叛|cheat|betray/i.test(q)&&key==='love')caution+=t(' 不要把猜测当成对方已经做过的事。',' Do not treat a suspicion as proof of someone’s actions.')
 return {key,idx,steps,limit:r.limit[lang],headline:r.title.split(' · ')[0],headlineEn:r.title_en.split(' · ')[0],facts,why,caution,refs:[...new Set(refs)].filter(id=>by[id]),text:[r.limit[lang],intro,meaning].filter(Boolean).join(en?' ':'')}
}
