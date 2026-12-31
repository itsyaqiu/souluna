// "Was it right?" for past years. The reader says how a year went, and the page compares that with what the rules said.
// Asking how it went, and not whether we were right, is what makes a comparison with guessing possible.
// Marks stay in memory and go away on reload, like the chat. On the public page they can be shared, without birth details, years or the question.
import {api,site} from './service.js'
const kept=new Map(),side=l=>l>1?2:l// Four levels on our side, three answers on the reader's.
export function matched(marks){
 const n=marks.length,hit=marks.filter(x=>side(x.level)===x.felt).length
 // What the same guesses would get if they were shuffled among these years.
 const guess=n?[0,1,2].reduce((a,c)=>a+marks.filter(x=>side(x.level)===c).length*marks.filter(x=>x.felt===c).length/n,0):0
 return {n,hit,guess}
}
export const payload=(id,marks,topics,language)=>({id,topics,language,years:marks.map(({level,felt,blind,rules})=>({level,felt,blind,rules}))})
const post=body=>fetch(api+'/lived',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(8000)}).then(r=>r.ok,()=>false)
export const FELT=[['不顺','Rough'],['一般','So-so'],['顺','Good']]
export function lived(box,m,{t,en}){
 const key=(m.birth?.ts||0)+'|'+m.keys.slice(0,2).join()
 if(!kept.has(key))kept.set(key,{marks:new Map(),cover:false,id:'',note:'',queue:Promise.resolve()})
 const r=kept.get(key),list=()=>[...r.marks.values()],find=s=>box.querySelector(s)
 const draw=()=>{
  if(!box.isConnected)return
  box.classList.toggle('covered',r.cover)
  find('[data-cover]').setAttribute('aria-pressed',String(r.cover))
  box.querySelectorAll('li[data-y]').forEach(li=>{const v=r.marks.get(li.dataset.y);li.classList.toggle('told',!!v);li.querySelectorAll('[data-felt]').forEach(b=>b.setAttribute('aria-pressed',String(v?.felt===+b.dataset.felt)))})
  const {n,hit,guess}=matched(list()),few=n<4
  find('.score').textContent=n?t('你标了 '+n+' 年，对上 '+hit+' 年。','You marked '+n+(n===1?' year':' years')+', and '+hit+' matched. ')+(few?t('标满 4 年，就能和瞎猜比一比。','Mark 4 to compare it with guessing.'):t('把这些推算打乱了瞎猜，平均能对上 '+guess.toFixed(1)+' 年。年份少，差一两年说明不了什么。','Shuffling the same forecasts at random would match '+guess.toFixed(1)+' on average. With so few years, a gap of one or two means nothing.')):''
  const s=find('.share');if(s){s.hidden=few&&!r.id;s.querySelector('input').checked=!!r.id}
  const o=find('[data-told]');if(o)o.textContent=r.note
 }
 // One request at a time, so that the last choice is the one that stays.
 const send=on=>r.queue=r.queue.then(async()=>{
  const id=r.id||crypto.randomUUID(),ok=await post(on?payload(id,list(),m.keys.slice(0,2),en?'en':'zh'):{id,years:null})
  if(ok)r.id=on?id:''
  r.note=ok?on?t('谢谢，已发送。取消勾选就会删掉。','Thank you, sent. Untick the box to remove it.'):t('已经删掉了。','Removed.'):t('没发出去，请再试一次。','That did not go through. Please try again.');draw()
 })
 find('[data-cover]').onclick=()=>{r.cover=!r.cover;draw()}
 box.querySelectorAll('[data-felt]').forEach(b=>b.onclick=()=>{
  const li=b.closest('li'),y=li.dataset.y,old=r.marks.get(y),felt=+b.dataset.felt
  if(old?.felt===felt)r.marks.delete(y)
  // Blind only if the forecast was still covered when the year was first marked.
  else r.marks.set(y,{level:+li.dataset.l,felt,blind:old?old.blind:r.cover,rules:li.dataset.r.split(' ').filter(Boolean)})
  draw();if(r.id)send(r.marks.size>0)
 })
 const s=find('.share input');if(s)s.onchange=()=>{r.note=t('正在发送…','Sending…');draw();s.checked=!r.id;send(!r.id)}
 draw()
}
// The controls inside the "Looking back" section.
export const livedTop=({t})=>'<div class="ask"><p>'+t('那几年实际怎么样？标一标，看这套说法对你准不准。','How did those years really go? Mark them to see how well this fits you.')+'</p><button type="button" class="pill" data-cover aria-pressed="false">'+t('先遮住推算，我自己标','Hide the forecasts while I mark')+'</button></div>'
export const livedRow=(y,{t})=>'<span class="felt" role="group" aria-label="'+t(y+' 年实际怎么样',"How "+y+" went")+'">'+[2,1,0].map(k=>'<button type="button" data-felt="'+k+'" aria-pressed="false">'+t(...FELT[k])+'</button>').join('')+'</span>'
export const livedEnd=({t})=>'<p class="score" role="status"></p>'+(site?'<label class="share" hidden><input type="checkbox"><span>'+t('匿名分享这些标记，帮忙统计哪条规则准。只发每年推算的好坏、你标的结果、用到的规则、话题和语言，不发年份、生日和问题。','Share these marks anonymously to help count which rules work. Only the forecast level, your answer, the rules used, the topic and the language are sent, not the years, your birthday or your question.')+'</span></label><p class="hint" data-told role="status"></p>':'')
