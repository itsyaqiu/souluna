// Session only. Never store prompts, birth data, generated text, or free-form notes.
const tags=['helpful','mismatch','evidence','jargon','repetition','calculation']
const records=new Map()
export function feedback(stage,en){
 const box=document.querySelector('#review')
 const last=stage.chat.at(-1)
 if(!box)return
 box.replaceChildren()
 if(!last||last.a==='…')return
 const t=(a,b)=>en?b:a
 const labels=t(['符合情况','与实际不符','依据不足','看不懂','内容重复','排盘有误'],['Fits my situation','Does not fit','Missing evidence','Too technical','Repetitive','Chart error'])
 const existing=records.get(last)
 box.innerHTML='<summary>'+t('评价上一条回答','Rate the last answer')+(existing?' ✓':'')+'</summary><p class="hint">'+t('仅在本页暂存体系、主题、界面语言和标签。刷新即清空，不含出生信息、问题和回答。不会上传或自动训练。','Only the system, topic, interface language and tag stay in this tab until refresh. No birth details, questions or answers. No upload or automatic training.')+'</p><div class="topics">'+labels.map((v,i)=>'<button type="button" data-rating="'+i+'" aria-pressed="'+(existing?.tag===tags[i])+'">'+v+'</button>').join('')+'</div><label><input type="checkbox" id="permit"> '+t('同意将本条匿名标签用于人工审核及后续改进','Allow this anonymous tag to be reviewed for improvements')+'</label><div class="topics"><button type="button" id="record" disabled>'+t('保存到本页','Save in tab')+'</button><button type="button" id="exportRatings">'+t('导出本页反馈','Export feedback')+' ('+records.size+')</button><button type="button" id="eraseRatings">'+t('清空反馈','Clear feedback')+'</button></div><span role="status"></span>'
 let tag=existing?.tag
 const save=box.querySelector('#record'),check=box.querySelector('#permit')
 const sync=()=>{save.disabled=!tag||!check.checked}
 check.onchange=sync
 for(const b of box.querySelectorAll('[data-rating]'))b.onclick=()=>{
  tag=tags[b.dataset.rating];for(const x of box.querySelectorAll('[data-rating]'))x.setAttribute('aria-pressed',String(b===x));sync()
 }
 const redraw=msg=>{feedback(stage,en);box.querySelector('[role=status]').textContent=msg}
 save.onclick=()=>{
  if(!tag||!check.checked)return
  records.set(last,{system:['tarot','bazi','astro','combined'][stage.mode],topics:last.keys||[],ui:en?'en':'zh',tag,consent:true,review:'pending',training:false})
  redraw(t('已暂存，导出后可供审核。','Saved locally for export and review.'))
 }
 const exp=box.querySelector('#exportRatings')
 exp.disabled=!records.size
 exp.onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([...records.values()].map(x=>JSON.stringify(x)+'\n'),{type:'application/x-ndjson'}))
  a.download='souluna-feedback.jsonl';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 box.querySelector('#eraseRatings').onclick=()=>{records.clear();redraw(t('已清空。','Feedback cleared.'))}
}
