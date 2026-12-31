// 👍 and 👎 under each AI answer. Birth date, time and place are never sent.
// On this computer the local server keeps them in one file, with the question, answer and chart facts.
// The public page sends only the rating, reasons, topics and language, plus the question and answer if the visitor ticks the box.
import {historyFor,shownQ} from './context.js'
import {api,site} from './service.js'
const reasons=[['off','没答到我的问题','Missed my question'],['vague','空话太多','Too vague'],['wrong','和我的情况不符','Does not fit me'],['chart','命盘或牌说错了','Chart or card is wrong'],['hard','看不懂','Hard to understand'],['stiff','语气生硬','Sounds robotic']]
const where='work/ratings/ratings.jsonl'
// One rating per written answer, so the Chinese and English versions are rated separately.
const kept=new WeakMap(),live=new Map()
let total=null,queue=Promise.resolve()
const post=job=>queue=queue.catch(()=>{}).then(async()=>{
 const r=await fetch(api+'/rate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(job),signal:AbortSignal.timeout(8000)})
 if(!r.ok)throw Error('not saved')
 const sum=await r.json();return total=site?null:sum
})
export function rate(box,m,state,openList){
 const v=m.generated,en=!!m.en,t=(a,b)=>en?b:a
 if(!kept.has(v)){const r={id:crypto.randomUUID(),rating:null,reasons:[],better:'',draft:'',open:false,share:false,note:''};kept.set(v,r);live.set(r.id,r)}
 const r=kept.get(v)
 r.box=box
 box.innerHTML='<div class="thumbs"><button type="button" data-rate="good" aria-label="'+t('这条回答好','Good answer')+'">👍</button><button type="button" data-rate="bad" aria-label="'+t('这条回答不好','Bad answer')+'">👎</button><span role="status"></span><button type="button" class="kept"></button></div><form class="why"><p>'+t('哪里不好？可以多选。','What went wrong? Pick any that apply.')+'</p><div class="topics">'+reasons.map(([k,zh,e])=>'<button type="button" data-why="'+k+'">'+t(zh,e)+'</button>').join('')+'</div><label class="say">'+t('它应该怎么说？（可不填）','What should it have said? (optional)')+'<textarea maxlength="2000" rows="3"></textarea></label><button class="save">'+t('保存','Save')+'</button></form>'+(site?'<label class="share"><input type="checkbox">'+t('把这条问题和回答也发给灵犀，帮助改进。勾选前请确认里面没有隐私。','Also share this question and answer to help improve Souluna. Check first that they hold nothing private.')+'</label>':'')
 const find=s=>box.querySelector(s),area=find('textarea'),form=find('form')
 area.value=r.draft
 const sync=()=>{
  if(r.box!==box)return
  box.querySelectorAll('[data-rate]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rate===r.rating)))
  box.querySelectorAll('[data-why]').forEach(b=>b.setAttribute('aria-pressed',String(r.reasons.includes(b.dataset.why))))
  form.hidden=!(r.open&&r.rating==='bad')
  // On the public page typed text is sent only together with the shared question and answer.
  if(site){const s=find('.share');s.hidden=!r.rating;s.firstChild.checked=r.share;find('.say').hidden=!r.share}
  find('[role=status]').textContent=r.note==='error'?t('没存上，请再点一次。','Not saved. Please try again.'):r.note==='busy'?t('正在保存…','Saving…'):site?r.rating?r.share?t('谢谢，已连同问答一起发送','Thank you. Sent with the question and answer'):t('谢谢，已记下','Thank you, noted'):t('这条回答怎么样？','How was this answer?'):r.rating?t('已存到这台电脑','Saved on this computer'):t('这条回答怎么样？只存在这台电脑。','How was this answer? Saved on this computer only.')
  const n=total&&total.good+total.bad
  find('.kept').hidden=!n;find('.kept').textContent=n?t('共 '+n+' 条',n+' in total'):''
 }
 r.sync=sync
 const store=change=>{
  const before={rating:r.rating,reasons:r.reasons,better:r.better,share:r.share}
  Object.assign(r,change,{note:'busy'});r.sync()
  const facts=(v.facts||v.clues||[]).map(({source,text,card})=>({source,text,...(card?{card}:{})}))
  const job=site?{id:r.id,rating:r.rating,reasons:r.reasons,topics:m.keys,language:en?'en':'zh',...(r.rating&&r.share?{share:{question:shownQ(m),answer:v.answer,better:r.better}}:{})}:r.rating?{save:{id:r.id,rating:r.rating,reasons:r.reasons,better:r.better,question:shownQ(m),answer:v.answer,history:historyFor(state.chat,m),facts,topics:m.keys,language:en?'en':'zh',engine:v.engine||'',translated:!!v.translated}}:{remove:r.id}
  const turn=r.turn=(r.turn||0)+1
  return post(job).then(()=>{if(r.turn===turn)r.note=''},()=>{if(r.turn===turn)Object.assign(r,before,{note:'error'})}).then(()=>live.forEach(x=>x.sync?.()))
 }
 box.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{
  const next=b.dataset.rate===r.rating?null:b.dataset.rate
  r.open=next==='bad'
  store({rating:next,reasons:[],better:'',...(next?{}:{share:false})})
 })
 if(site)find('.share input').onchange=e=>store({share:e.target.checked,better:''})
 box.querySelectorAll('[data-why]').forEach(b=>b.onclick=()=>{const k=b.dataset.why;store({reasons:r.reasons.includes(k)?r.reasons.filter(x=>x!==k):[...r.reasons,k]})})
 area.oninput=()=>r.draft=area.value
 form.onsubmit=e=>{e.preventDefault();store({better:site&&!r.share?'':area.value.trim()}).then(()=>{if(r.note!=='error'){r.open=false;r.sync()}})}
 find('.kept').onclick=openList
 sync()
}
// Everything saved so far, with a way to delete one rating or all of them.
export async function ratingList(pop,{t,esc}){
 const root=()=>document.querySelector('#rated')
 pop(t('我的评价','My ratings'),'<div id="rated"><p role="status">'+t('正在读取…','Loading…')+'</p></div>')
 const show=async()=>{
  let rows
  try{await queue.catch(()=>{});const r=await fetch('/ratings');if(!r.ok)throw 0;rows=(await r.json()).rows}
  catch{if(root())root().innerHTML='<p role="status">'+t('读取失败，请确认本机 AI 还开着。','Could not load. Check that the local AI is still running.')+'</p>';return}
  if(!root())return
  const good=rows.filter(x=>x.rating==='good').length
  total={good,bad:rows.length-good};live.forEach(x=>x.sync?.())
  root().innerHTML='<p>'+t('存在这台电脑的 ','Stored on this computer in ')+'<code>'+where+'</code>'+t('，不会上传，也不会自动训练。里面有问题、回答、相关上文和用到的命盘线索，没有你填的出生日期、时间和地点。','. Nothing is uploaded or used for training automatically. Each entry holds the question, the answer, related earlier messages and the chart facts used, not the birth date, time or place you entered.')+'</p><p role="status">👍 '+good+'　👎 '+(rows.length-good)+'</p>'+rows.map((x,i)=>'<details class="entry"><summary><span>'+(x.rating==='good'?'👍 ':'👎 ')+esc(x.question)+'</span><small>'+esc(x.time)+'</small></summary>'+(x.reasons.length?'<p><b>'+x.reasons.map(k=>esc(t(...reasons.find(r=>r[0]===k)?.slice(1)||[k,k]))).join(t('、',', '))+'</b></p>':'')+(x.better?'<p>'+t('应该这样说：','Should have said: ')+esc(x.better)+'</p>':'')+x.answer.split(/\n+/).map(s=>'<p>'+esc(s)+'</p>').join('')+'<button type="button" data-drop="'+i+'">'+t('删除这条','Delete this')+'</button></details>').join('')+(rows.length?'<button type="button" id="dropAll" class="pill">'+t('全部删除','Delete all')+'</button>':'')
  const gone=(job,ids)=>post(job).then(()=>{for(const id of ids){const r=live.get(id);if(r)Object.assign(r,{rating:null,reasons:[],better:'',draft:'',open:false,note:''})}return show()},()=>{const s=root()?.querySelector('[role=status]');if(s)s.textContent=t('没删掉，请再试一次。','Not deleted. Please try again.')})
  root().querySelectorAll('[data-drop]').forEach(b=>b.onclick=()=>gone({remove:rows[b.dataset.drop].id},[rows[b.dataset.drop].id]))
  const all=root().querySelector('#dropAll')
  if(all)all.onclick=()=>{
   if(!all.dataset.sure){all.dataset.sure=1;all.textContent=t('再点一次，删除全部 '+rows.length+' 条','Press again to delete all '+rows.length);return}
   gone({clear:true},[...live.keys()])
  }
 }
 await show()
}
