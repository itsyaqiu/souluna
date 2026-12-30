import {readTopic} from './reading.js'
import {historyFor} from './context.js'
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
    add('bazi',t('日支'+b.pillars[2][1]+'，只能参考本人的相处体验','Day branch '+b.pillars[2][1]+', only the user’s own relationship experience'),[b.dayId,r.id])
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
 if(m.loading)return '<p role="status">'+t('正在核对资料，整理回答…','Checking your details and composing a reply…')+'</p>'
 if(!m.generated)return ''
 const v=m.generated
 const facts=v.clues.map((x,i)=>'['+(i+1)+'] '+x.text)
 if(!facts.length)facts.push(t('仅根据你的问题和相关上文，尚未使用个人盘面。','Only your question and relevant prior context were used. No chart or cards were used.'))
 const used=v.clues.filter((x,i)=>v.citations.includes(i+1))
 const caution=m.wellness?t('只讨论作息和感受，不作医学诊断。','This reflection on routines and feelings is not a medical assessment.'):t('编号只标记引号内的资料原文。如何理解这些线索是模型的解读，不能预测结果。','Numbers identify quoted words only. The interpretation is uncertain and cannot predict outcomes.')
 const refs=used.flatMap(x=>x.refs)
 const why=[]
 for(const [j,k] of m.keys.entries()){
  if(!['academics','family','friends','growth'].includes(k))continue
  const guide='guide.'+k+'.'+(m.defaults[j]||0)
  refs.push(guide)
  why.push(by['topic.'+k+'.astro'].missing[+en])
 }
 const answer=esc(v.answer).replace(/\[(\d+)\]/g,'<sup>[$1]</sup>')
 return '<article class="free"><small>'+esc(v.engine)+t(' · 本机生成',' · On device')+'</small><p class="answer">'+answer+'</p>'+
 (m.pending?'<p class="hint">'+t('尚未使用出生资料，补充后会重新解读。','No birth chart used yet. Add birth details for a new reading.')+'</p>':'')+
 (m.birth&&v.near?'<p class="hint">'+t('出生接近交节，未使用八字。','Near a solar term boundary. BaZi omitted.')+'</p>':'')+
 proof({facts,refs,caution,why})+'</article>'
}
export async function compose(state,msg,charts,env){
 const clues=cite(collect(msg,charts,env),charts,env.by)

 const history=historyFor(state.chat,msg)
 const topics=msg.keys.filter(k=>['academics','family','friends','growth'].includes(k))
 const angles=topics.slice(0,2).map(k=>{
  const topic=env.by['topic.'+k+'.astro']
  return topic.missing[+env.en]+' '+topic.limit[+env.en]
 })
 const question=angles.length?msg.q+'\n'+env.t('参考角度（非个人事实）：','Reflection prompts (not personal facts): ')+angles.join(' '):msg.q
 const response=await fetch('/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
  question,history,language:env.en?'English':'中文',clues:clues.map(({text,source})=>({text,source}))
 }),signal:AbortSignal.timeout(70000)})
 if(!response.ok)throw Error('unavailable')
 const result=await response.json()
 if(!result.answer||(clues.length&&!result.citations?.length))throw Error('validation')
 msg.generated={...result,clues,near:!!charts[1]?.near}
}
