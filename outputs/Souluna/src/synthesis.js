import {readTopic} from './reading.js'
import {historyFor,shownQ} from './context.js'
import {api,site} from './service.js'
import {findings} from './findings.js'
import {forecast,serious,levels,looksBack} from './forecast.js'
import {cap} from './names.js'
import {mark,cite as sourceLine,fromBooks} from './cites.js'
import {castFacts} from './castread.js'
const pad=x=>String(x).padStart(3,'0')
// Send chart facts and definitions only. The model never receives suggested answers.
export function collect(m,charts,{en,by,t}){
 const [d,b,w]=charts,rows=[]
 const add=(source,text,refs=[],star=null)=>{
  const name=t({tarot:'牌面',bazi:'八字',astro:'星盘'},{tarot:'Tarot',bazi:'BaZi',astro:'Chart'})[source]
  const line=name+' · '+text
  const guides=m.keys.map(k=>by['topic.'+k+'.'+source]).filter(x=>x&&['academics','family','friends','growth'].includes(x.topic))
  if(text&&!rows.some(r=>r.text===line))rows.push({source,text:line,star,refs:[...new Set([...refs,...guides.map(x=>x.id)])]})
 }
 const label=x=>x?.[en?'title_en':'title']
 const areas=t(['自主选择','个人收入','日常沟通','家庭住处','创作和恋爱','工作日程','伴侣与合作','共同开销','远行与深造','事业发展','朋友和社群','幕后准备与休息'],['choices','personal income','communication','home','creativity and dating','daily work','partnerships','shared expenses','travel and study','career','network','private preparation and rest'])
 const keys=m.keys.slice(0,3)
 if(keys.includes('academics'))areas[2]=t('日常学习','everyday learning')
 if(keys.includes('family'))areas[5]=t('日常分工','daily responsibilities')
 if(keys.includes('friends'))areas[6]=t('一对一合作','one-to-one cooperation')
 if(keys.includes('growth'))areas[5]=t('日常习惯','daily habits')
 if(w){
  const numbers=keys.map(k=>by['topic.'+k+'.astro'].houses[0])
  const specific=m.q.match(/(十二|十一|[一二三四五六七八九十]|\d{1,2})(?:st|nd|rd|th)?\s*(?:宫|house)/i)
  if(specific)numbers.unshift(+specific[1]||'一 二 三 四 五 六 七 八 九 十 十一 十二'.split(' ').indexOf(specific[1])+1)
  if(!numbers.length)numbers.push(1)
  for(const n of [...new Set(numbers)].slice(0,2)){
   const h=w.houses[n-1]
   if(!h)continue
   const star=label(by['astro.'+pad(13+h.idx)])
   add('astro',t(n+'宫主'+star+'落'+h.h+'宫，'+(n===h.h?areas[n-1]+'是重点':areas[n-1]+'与'+areas[h.h-1]+'相关'),'House '+n+' ruler '+star+' in house '+h.h+', '+(n===h.h?areas[n-1]:areas[n-1]+' and '+areas[h.h-1])),[h.entry,'astro.'+pad(24+n)],h.idx)
  }
 }
 if(b&&!b.near){
  const dm=label(by['bazi.'+pad(1+'甲乙丙丁戊己庚辛壬癸'.indexOf(b.pillars[2][0]))])
  if(!keys.length||/日主|day master/i.test(m.q))add('bazi',t('日柱'+b.pillars[2]+'，日主'+dm,'Day pillar '+b.pillars[2]+', Day Master '+dm),[b.dayId])
  for(const key of keys){
   const r=by['topic.'+key+'.bazi']
   if(['abroad','move'].includes(key)){
    const f=readTopic(key,m.q,b,en,by)
    const present=f.facts.some(x=>/见于|Traveling Horse .* · (Year|Month|Day|Hour)/.test(x))
    add('bazi',present?t('驿马出现，换环境也可能只是搬家或换岗','Traveling Horse present, change may be local'):t('年支和日支查驿马均未见，不排除变动','No Traveling Horse found, change is still possible'),f.refs)
   }else if(['marriage','love'].includes(key)){
    add('bazi',t('日支'+b.pillars[2][1]+'，只能参考本人的相处体验','Day branch '+b.pillars[2][1]+', your own side of the relationship'),[b.dayId,r.id])
   }else{
    const x=b.gods.find(a=>r.gods.includes(a.index))
    if(!x)continue
    const id='bazi.'+pad(23+x.index)
    const meaning=t(['同伴','协作','自我表达','表达意见','不固定收入','稳定进账','压力与挑战','责任和规则','自主学习','学习支持'],['peers','collaboration','creative expression','expressing opinions','variable income','regular income','pressure and challenges','duties and rules','independent learning','study support'])[x.index]
    add('bazi',t('日主'+dm+'，'+(x.hidden?'藏干':'天干')+x.stem+'为'+label(by[id])+'，'+meaning,'Day Master '+dm+', '+(x.hidden?'hidden':'visible')+' '+label(by[id])+', '+meaning),[id,r.id])
   }
  }
 }
 if(d){
  const theme=keys.map(k=>({marriage:'love',love:'love',career:'career',money:'money'})[k]).find(Boolean)
  for(const card of d.draw){
   const topic=theme&&by['tarot.'+theme+'.'+card.id.slice(-2)]
   const focus=topic?.[en?'focus_en':'focus']
   add('tarot',card.label+(focus?' · '+focus:'')+' · '+card.word,focus?[card.id,topic.id]:[card.id])
  }
 }
 if(w&&keys.length&&/明年|今年|20\d\d|next year|this year/i.test(m.q)){
  const f=readTopic(keys[0],m.q,w,en,by)
  const stamp=f.facts.find(x=>/太阳返照|solar return/.test(x))
  if(stamp)rows.unshift({source:'astro',text:stamp,refs:['astro.solar.01']})
 }
 if(rows.length>4){
  const groups=['astro','bazi','tarot'].map(k=>rows.filter(r=>r.source===k))
  const core=groups.flatMap((g,i)=>g.length?[i===2&&g.length===3?g[1]:g[0]]:[])
  const advice=groups[2].at(-1)
  if(advice&&!core.includes(advice))core.push(advice)
  for(const r of rows)if(!core.includes(r)&&core.length<5)core.push(r)
  return core
 }
 return rows
}
export const addsElement=q=>q.trim().length<=(/[一-鿿]/.test(q)?16:60)&&/(?:怎么|怎麼|如何|怎样|用什么|要不要|可以|需要).{0,6}[补補添加][^。]{0,3}[木火土金水](?!星)|^[补補][木火土金水](?!星)|\b(?:how|should|can|what)\b.*\b(?:add|get|bring|balance|increase|boost|need)\b.*\b(?:wood|fire|earth|metal|water)\b(?! sign)/i.test(q)
const bodies='Sun Moon Mercury Venus Mars Jupiter Saturn Uranus Neptune Pluto'.split(' ')
// Link public-domain passages to the evidence in use so readers can check them.
// They are shown as sources, not sent to the model: in testing it copied them into answers.
export function cite(clues,charts,by){
 const [d,b,w]=charts,attach=(clue,row)=>{if(row)clue.refs=[...new Set([...clue.refs,row.id])]}
 for(const c of clues){
  if(c.source==='tarot'&&d){
   const card=d.draw.find(x=>c.text.includes(x.label))
   attach(c,card&&by['classic.tarot.'+card.id.slice(-3)])
  }
  if(c.source==='bazi'&&b&&!b.near){
   attach(c,Object.values(by).find(x=>x.stem===b.pillars[2][0]&&x.branch===b.pillars[1][1]))
   attach(c,Object.values(by).find(x=>x.id.startsWith('classic.dts.')&&x.stem===b.pillars[2][0]))
  }
  if(c.source==='astro'&&c.star!=null&&w)attach(c,by['classic.astro.'+bodies[c.star]])
  for(const id of [...c.refs]){
   const [,kind,n]=id.match(/^(bazi|astro)\.(\d{3})$/)||[]
   if(kind==='bazi'&&+n>22&&+n<33)attach(c,Object.values(by).find(x=>x.god&&x.god===by[id]?.title))
   if(kind==='astro'&&+n>24&&+n<37)attach(c,by['classic.house.'+String(n-24).padStart(2,'0')])
  }
 }
 return clues
}
export function generated(m,{esc,t,proof,by,en}){
 if(m.turning)return '<p role="status">'+t('正在翻译成中文…','Translating into English…')+'</p>'
 if(m.loading)return '<p role="status">'+t('正在细看你的资料，大约需要十几秒…','Taking a close look. This takes about 15 seconds…')+'</p>'
 if(!m.generated)return ''
 const v=m.generated
 const facts=v.facts?v.facts.map(x=>x.text):v.clues.map((x,i)=>'['+(i+1)+'] '+x.text)
 if(!facts.length)facts.push(t('仅根据你的问题和相关上文，尚未使用个人盘面。','Only your question and relevant prior context were used. No chart or cards were used.'))
 const used=v.facts?v.clues:v.clues.filter((x,i)=>v.citations.includes(i+1))
 const caution=m.wellness?t('只讨论作息和感受，不作医学诊断。','This reflection on routines and feelings is not a medical assessment.'):v.facts?t('盘面、牌面、卦和年份由程序算出，AI 只负责讲解。这是传统说法，不保证会发生。','The app works out the charts, cards, casts and years. The AI only explains them. This is a traditional reading, not a guarantee.'):t('引号里是资料原文，其余是模型的解读，不能预测结果。','Words in quotation marks come from your chart or cards. The rest is the AI’s interpretation and cannot predict outcomes.')
 const refs=[...used.flatMap(x=>x.refs),...(m.factRefs||[])]
 const why=[]
 for(const [j,k] of m.keys.entries()){
  if(!['academics','family','friends','growth'].includes(k))continue
  const guide='guide.'+k+'.'+(m.defaults[j]||0)
  refs.push(guide)
  why.push(by['topic.'+k+'.astro'].missing[+en])
 }
 // Bare numbers mean nothing to a reader. Say in words what the answer drew on.
 const answer=esc(v.answer).replace(/\s*\[\d+\]/g,'')
 const notes=!v.facts&&used.length?'<div class="notes"><b>'+t('这段话参考了','What this draws on')+'</b><ul>'+used.map(x=>'<li>'+esc(x.text)+'</li>').join('')+'</ul></div>':''
 // Numbers show which chart facts a paragraph draws on. They are matched by the program, not written by the model.
 const paragraphs=answer.split(/\n+/),marks=v.facts?v.marks||marksOf(v,en):[],order=[...new Set(marks.flat())]
 const listed=order.length?'<details class="refs" data-fold="refs"'+(m.open?.refs?' open':'')+'><summary><b>'+t('参考来源','References')+'</b><span>'+t(order.length+' 条',String(order.length))+'</span></summary><ol>'+order.map(i=>'<li><b>'+esc(v.facts[i].label)+'</b>'+(v.facts[i].note?'<span>'+esc(v.facts[i].note)+'</span>':'')+(sourceLine(v.facts[i].src,{t,en})||(v.facts[i].note?'':'<span>'+t('由本项目按常见传统说法撰写。','Written for this app from common tradition.')+'</span>'))+'</li>').join('')+'</ol><small>'+t('编号由程序对照得出，说明这段话用到了哪条资料。有来源不代表说得准。','The app matches these numbers to show what each paragraph draws on. A source does not make a reading accurate.')+'</small></details>':''
 const stuck=m.stuck?'<p class="hint">'+t('这条没能翻译，先显示原文。点两下语言按钮可以重试。','This answer could not be translated, so the original is shown. Press the language button twice to retry.')+'</p>':''
 return stuck+'<article class="free"><small>'+esc(v.engine)+(site?t(' · 线上生成',' · Online'):t(' · 本机生成',' · On device'))+'</small>'+paragraphs.map((s,i)=>'<p class="answer">'+s+(marks[i]||[]).slice().sort((a,b)=>order.indexOf(a)-order.indexOf(b)).map(x=>'<button type="button" class="cite" data-cite="'+order.indexOf(x)+'" aria-label="'+t('参考来源 ','Reference ')+(order.indexOf(x)+1)+'">'+(order.indexOf(x)+1)+'</button>').join('')+'</p>').join('')+notes+listed+
 (m.pending?'<p class="hint">'+t('尚未使用出生资料，补充后会重新解读。','No birth chart was used. Add your birth details for a fuller reading.')+'</p>':'')+
 (m.birth&&v.near?'<p class="hint">'+t('出生接近交节，未使用八字。','You were born close to a solar-term change, so BaZi was left out.')+'</p>':'')+
 proof({facts,refs,caution,why})+'</article>'
}
// The future card counts most, then the present one. Advice and choice spreads have no overall lean.
export function tilt(draw){
 const get=k=>draw?.find(x=>x.key===k)?.tone,next=get('next'),now=get('now')??get('one')
 if(next==null&&(now==null||draw.length>1))return null
 const n=next==null?now*2:next*2+now
 return n<0?0:n<2?1:n<4?2:3
}
// Plain facts for a direct reading: the cards, what the charts show, and the calculated outlook.
export function evidence(m,charts,env){
 const {t,en}=env,facts=[],add=(source,text,card,ref)=>facts.push({source,text:text.slice(0,420),...(card?{card}:{}),...ref})
 if(serious(m.q+' '+(m.context||''))||!m.keys.length&&!charts[0]&&!m.cast)return []
 if(m.cast)facts.push(...castFacts(m.cast,m.keys,env).map(f=>({...f,text:f.text.slice(0,420)})))
 for(const c of charts[0]?.draw||[]){const [,name]=c.label.split(' · ');add('tarot',c.label+(en?': ':'：')+c.say+t('。牌上画的是：','. On the card: ')+c.pic+(c.about?t('。这个位置看的是：','. This position shows ')+c.about:''),name.replace(/ (正位|逆位|upright|reversed)$/,''),{label:c.label,src:fromBooks('WT'),note:t('白话牌意由本项目撰写，画面和背景参考韦特。','Plain-language meanings were written for this app, with Waite as background.')})}
 // How the cards lean overall, so the first sentence does not promise more than the cards do.
 const lean=tilt(charts[0]?.draw)
 if(lean!=null)add('tarot',t('大方向：'+['阻力偏多，不容易，要换个做法','有好有坏，看接下来怎么做','有机会，但要自己推一把','偏顺，值得去争取'][lean]+'。','Overall: '+['an uphill climb, so a different approach is needed','mixed, and what you do next matters','possible, but you will have to push for it','leaning your way, worth going for'][lean]+'.'))
 if(m.keys.length&&(charts[1]||charts[2])){
  const rows=findings(m,charts,env).rows
  for(const [s,n] of m.reply?[['bazi',2],['astro',2]]:[['bazi',8],['astro',6]])for(const r of rows.filter(r=>r.source===s&&!r.quiet).slice(0,n))
   // What it means comes first and the chart term second, so the model talks about life instead of reciting terms.
   add(s,(r.base?t('说的是你自己：','About you: '):'')+(r.ok===false?r.head+t('。','. ')+r.text:r.text.replace(/[。.]$/,'')+t('（',' (')+r.head+t('）',')')),undefined,{label:r.head,tag:r.tag,src:r.src})
  const f=forecast(m,charts,env)
  if(f){
   // What was and what is, then what may come. A follow-up only looks back when it asks to.
   const line=(r,lead)=>add('time',lead+r.y+t(' 年（'+levels[r.level][0]+'）：',' ('+levels[r.level][1]+'): ')+(r.plain.map(x=>cap(x)).join(t('；','. '))||t('平平稳稳，没什么特别的','nothing stands out')),undefined,{label:r.y+t(' 年：',': ')+t(...levels[r.level]),note:t('用同一套规则倒着推的，可以和你的真实经历对一对。','The same rules run backwards, so you can compare it with what really happened.')})
   if(!m.reply||looksBack(m.q)){
    const named=f.past.filter(r=>m.q.includes(r.y)),seen=new Set([...f.good,...f.hard,...named])
    for(const r of f.past)if(seen.has(r)&&r.y!==f.thisYear)line(r,t('以前，','Past: '))
    if(f.before)add('time',t('以前，'+f.before.from+'–'+f.before.to+' 年那十年的大方向：','Past: those ten years, '+f.before.from+'–'+f.before.to+', as a whole: ')+f.before.text)
    const now=f.past.find(r=>r.y===f.thisYear);if(now)line(now,t('眼下，','Now: '))
   }
   add('time',f.sum.replace('倾向：','大方向：'))
   for(const r of m.reply?f.rows.slice(0,3):f.rows)add('time',r.y+t(' 年（'+levels[r.level][0]+'）：',' ('+levels[r.level][1]+'): ')+(r.plain.map(x=>cap(x)).join(t('；','. '))||t('平平稳稳，没什么特别的','nothing stands out')),undefined,{label:r.y+t(' 年：',': ')+t(...levels[r.level]),note:t('由程序按流年、木星和土星的位置推算，规则由本项目拟定。','Calculated from year pillars and the positions of Jupiter and Saturn, using rules written for this app.')})
   if(f.theme)add('time',f.theme)
  }
 }
 return facts
}
const marksOf=(v,en)=>mark(v.answer.replace(/\s*\[\d+\]/g,'').split(/\n+/),v.facts,en)
// Put a finished answer into the language of `env`. Chart facts are worked out again, only the prose is translated.
export async function convert(msg,charts,env){
 const ask=async job=>{
  const r=await fetch(api+'/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({translate:job,today:new Date().toLocaleDateString('en-CA'),language:env.en?'English':'中文'}),signal:AbortSignal.timeout(70000)})
  const answer=r.ok&&(await r.json()).answer
  if(!answer)throw Error('translation')
  return answer
 }
 return {question:()=>ask({question:msg.q}),answer:async v=>{
  const clues=cite(collect(msg,charts,env),charts,env.by),facts=v.facts&&evidence(msg,charts,env)
  const old=(v.facts||[]).filter(x=>x.card),now=(facts||[]).filter(x=>x.card),names=old.length===now.length?old.map((x,i)=>[x.card,now[i].card]):[]
  const answer=await ask({question:msg.q,answer:v.answer.replace(/\s*\[\d+\]/g,''),names})
  // Same paragraphs and same facts, so the reference numbers carry over.
  const marks=facts&&facts.length===v.facts.length?v.marks||marksOf(v,!env.en):undefined,same=marks&&marks.length===answer.split(/\n+/).length
  return {...v,translated:true,answer,clues,facts,marks:same?marks:undefined,engine:v.facts?v.engine.replace(/ · .*/,env.en?' · Full reading':' · 细批'):v.engine}
 }}
}
export async function compose(state,msg,charts,env){
 const clues=cite(collect(msg,charts,env),charts,env.by),facts=evidence(msg,charts,env)

 // The online AI only explains charts and cards. With neither there is nothing to send, which is not a failed answer.
 if(site&&!facts.length)throw Error('nothing')
 // The sources never say how to add an element. The sourced rows answer this better than an AI that would improvise.
 if(charts[1]&&!charts[1].near&&addsElement(msg.q))throw Error('nothing')
 const history=historyFor(state.chat,msg)
 const topics=msg.keys.filter(k=>['academics','family','friends','growth'].includes(k))
 const angles=topics.slice(0,2).map(k=>{
  const topic=env.by['topic.'+k+'.astro']
  return topic.missing[+env.en]+' '+topic.limit[+env.en]
 })
 const asked=shownQ(msg),question=angles.length?asked+'\n'+env.t('参考角度（非个人事实）：','Reflection prompts (not personal facts): ')+angles.join(' '):asked
 const response=await fetch(api+'/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
  question,asked,...(msg.about?{now:{about:msg.about,is:msg.now}}:{}),facts:facts.map(({source,text,card})=>({source,text,...(card?{card}:{})})),today:new Date().toLocaleDateString('en-CA'),history,language:env.en?'English':'中文',clues:clues.map(({text,source})=>({text,source}))
 }),signal:AbortSignal.timeout(70000)})
 if(!response.ok)throw Error((await response.json().catch(()=>({}))).reason||'unavailable')
 const result=await response.json()
 if(!result.answer||(!result.reading&&clues.length&&!result.citations?.length))throw Error('validation')
 msg.generated={...result,clues,facts:result.reading?facts:null,near:!!charts[1]?.near}
}
