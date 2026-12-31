// A friendly bet with Souluna, never for money: will something get done by a date? Bets stay in this browser.
import {api} from './service.js'
import {wellbeingMode} from './wellbeing.js'
const KEY='souluna.bets',MOST=50
const GAMBLE=/赌博|赌场|赌球|赌钱|赌债|戒赌|网赌|赌石|\b(?:casino|gambling|sports bet)/i
const ASK=/对赌|打(?:个|一个|一下)?赌|赌一(?:把|局|下)|(?:你|咱们?|我们)(?:敢不敢|要不要|来)?赌(?!气)|我赌(?!气)|敢不敢赌(?!气)|\b(?:bet (?:me|with me|against me|you|on whether|that i)|(?:make|place) (?:a|me a) bet|wager)\b/i
export const wantsBet=q=>ASK.test(q)&&!GAMBLE.test(q)
// What is left of the question once the request to bet is taken out.
export const goalOf=q=>q.replace(/(?:我想|我要|想|请|帮我)?(?:(?:和|跟|与|同)(?:你|我|AI|ai|灵犀))?(?:签|来|做|打|立)?(?:一?个|一份|一下|一把|一局)?(?:对赌协议|对赌|打赌|打(?:个|一个)赌)|(?:你|咱们?|我们)?(?:敢不敢|要不要|来)?(?:跟我|和我)?(?:打个赌|打一个赌|赌一把|赌一局|赌一下)|^(?:我|你)赌|\b(?:i want to |let['’]s |can we |please )?(?:make|place) (?:a|me a) bet(?: with (?:me|you|souluna))?(?: (?:that|on whether))?|\b(?:i )?(?:want to )?bet (?:with me|against me|me|you)(?: (?:that|on whether))?|\bbet (?:on whether|that)\b/gi,'').replace(/^[\s，,。.：:；;！!？?、]+|[\s，,。.：:；;]+$/g,'').replace(/^(?:赌|看)?我?(?:能不能|会不会|能否)/,'').replace(/[吗嘛么？?]+$/,'')
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())
export const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)}
const fine=b=>b&&typeof b.id==='string'&&/^20\d\d-\d\d-\d\d$/.test(b.by)&&typeof b.goal==='string'&&typeof b.side==='boolean'&&b.odds>=5&&b.odds<=9&&Array.isArray(b.steps)&&['done','why','key','stakes'].every(k=>typeof b[k]==='string')&&[null,true,false].includes(b.result)
export function bets(){try{const x=JSON.parse(localStorage.getItem(KEY));return Array.isArray(x)?x.filter(fine).slice(0,MOST):[]}catch{return []}}
const keep=list=>{try{localStorage.setItem(KEY,JSON.stringify(list.slice(0,MOST)));return true}catch{return false}}
export const due=()=>bets().filter(b=>b.result===null&&b.by<=day())
export function score(){const x=bets().filter(b=>b.result!==null);return {right:x.filter(b=>b.result===b.side).length,all:x.length}}
export function betUI({pop,modal,t,esc,isEn,ready,ask,changed}){
 const $=s=>modal.querySelector(s),en=()=>isEn(),sure=n=>t('五六七八九'[n-5]+'成把握',n*10+'% sure')
 const tally=()=>{const s=score();return s.all?'<p class="tally">'+t('灵犀赌对 <b>'+s.right+'</b> 次，一共 '+s.all+' 次','Souluna was right <b>'+s.right+'</b> of '+s.all+(s.all===1?' time':' times'))+'</p>':''}
 const card=b=>{const over=b.result!==null,late=b.by<=day()
  return '<article class="bet" data-id="'+esc(b.id)+'"><h3>'+esc(b.goal)+'</h3><p class="hint">'+t('到期 ','Due ')+b.by+'</p><p class="side '+(b.side?'yes':'no')+'"><span>'+t('灵犀赌','Souluna bets')+'</span><b>'+t(b.side?'能成':'不成',b.side?'You’ll do it':'You won’t')+'</b><em>'+sure(b.odds)+'</em></p>'
  +'<dl><dt>'+t('怎样算做成','What counts')+'</dt><dd>'+esc(b.done)+'</dd><dt>'+t('为什么这么赌','Why')+'</dt><dd>'+esc(b.why)+'</dd><dt>'+t('会让结果反过来的事','What could flip it')+'</dt><dd>'+esc(b.key)+'</dd><dt>'+t(b.side?'想稳稳做成':'想赢灵犀',b.side?'To make it happen':'To prove Souluna wrong')+'</dt><dd><ol>'+b.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></dd><dt>'+t('彩头（不赌钱）','Stakes (never money)')+'</dt><dd>'+esc(b.stakes)+'</dd></dl>'
  +(over?'<p class="verdict">'+(b.result?t('你做成了。','You did it. '):t('这次没做成。','Not this time. '))+(b.result===b.side?t('灵犀赌对了。','Souluna was right.'):b.result?t('你赢了灵犀！','You beat Souluna!'):t('灵犀赌错了。','Souluna was wrong.'))+'</p>':'<p class="ends">'+(late?t('到期了，做成了吗？','Time’s up. Did you do it?'):t('提前有结果了？','Know the result already?'))+' <button type="button" data-end="1">'+t('做成了','I did it')+'</button> <button type="button" data-end="0">'+t('没做成','I didn’t')+'</button></p>')
  +'<p class="drop"><button type="button" data-'+(over?'undo':'drop')+'>'+(over?t('改结果','Change result'):t('删除这个赌约','Delete this bet'))+'</button>'+(over?' <button type="button" data-drop>'+t('删除','Delete')+'</button>':'')+'</p></article>'}
 function wire(again){
  modal.querySelectorAll('.bet').forEach(a=>{const id=a.dataset.id,set=v=>{keep(bets().map(b=>b.id===id?{...b,result:v}:b));changed();again()}
   a.querySelectorAll('[data-end]').forEach(x=>x.onclick=()=>set(x.dataset.end==='1'))
   const undo=a.querySelector('[data-undo]');if(undo)undo.onclick=()=>set(null)
   const drop=a.querySelector('[data-drop]');drop.onclick=()=>{if(!drop.dataset.sure){drop.dataset.sure=1;drop.textContent=t('再点一次就删除','Press again to delete');return}keep(bets().filter(b=>b.id!==id));changed();again()}})
 }
 function list(){
  const all=bets(),today=day(),rank=b=>b.result!==null?2:b.by<=today?0:1
  all.sort((a,b)=>rank(a)-rank(b)||a.by.localeCompare(b.by))
  pop(t('我的赌约','My bets'),'<div id="bets">'+tally()+(all.length?all.map(b=>'<details'+(rank(b)===0?' open':'')+'><summary><b>'+esc(b.goal)+'</b><span>'+(b.result===null?rank(b)?b.by:t('到期了','Due'):b.result===b.side?t('灵犀赌对','Souluna right'):t('灵犀赌错','Souluna wrong'))+'</span></summary>'+card(b)+'</details>').join(''):'<p>'+t('还没有赌约。','No bets yet.')+'</p>')+'<button type="button" class="primary" id="newBet">'+t('新的赌约','New bet')+'</button><p class="hint">'+t('赌约只存在这个浏览器里，清除浏览数据会一起删掉。','Bets are kept in this browser only and go away if you clear its data.')+'</p></div>')
  $('#newBet').onclick=()=>form();wire(list)
 }
 function show(id){const b=bets().find(x=>x.id===id);if(!b)return list();pop(t('对赌协议','The bet'),'<div id="bets">'+card(b)+'<button type="button" class="pill" id="allBets">'+t('看所有赌约','See all bets')+'</button></div>');$('#allBets').onclick=list;wire(()=>show(id))}
 function form(goal=''){
  const n=bets().length
  pop(t('和灵犀对赌','Bet with Souluna'),'<form id="betAsk"><p class="hint">'+t('赌一件事能不能按时做成，不赌钱。灵犀按你写的情况选一边，说出几成把握。写得越具体，估得越靠谱。','Will it get done on time? No money involved. Souluna takes a side from what you write and says how sure it is. The more specific you are, the better the estimate.')+'</p><label>'+t('你想做成什么','What do you want to get done?')+'<input name="goal" required maxlength="200" value="'+esc(goal)+'" placeholder="'+t('比如：三个月内学会游泳','For example: learn to swim')+'"></label><label>'+t('到哪天','By when?')+'<input name="by" type="date" required min="'+day(1)+'" max="'+day(1090)+'" value="'+day(30)+'"></label><label>'+t('现在做到哪一步（可以不填）','How far along are you? (optional)')+'<input name="now" maxlength="300" placeholder="'+t('比如：上过两节课，会漂浮','For example: two lessons, I can float')+'"></label><label>'+t('最大的阻碍（可以不填）','What’s in the way? (optional)')+'<input name="block" maxlength="300" placeholder="'+t('比如：怕水，周末常加班','For example: scared of deep water')+'"></label><div class="error" role="alert"></div><button class="primary">'+t('开赌','Make the bet')+'</button><p class="hint">'+t('这几项会发给 AI 来写赌约，不含你的生日。请不要写姓名、证件号等隐私。','These answers go to the AI that writes the bet, without your birth details. Please leave out names, ID numbers and other private details.')+'</p></form>'+(n?'<button type="button" class="pill" id="allBets">'+t('我的赌约（'+n+'）','My bets ('+n+')')+'</button>':''))
  const f=$('#betAsk'),say=x=>f.querySelector('.error').textContent=x,go=f.querySelector('.primary');if(n)$('#allBets').onclick=list
  f.onsubmit=async e=>{
   e.preventDefault();const v=Object.fromEntries(['goal','by','now','block'].map(k=>[k,f.elements[k].value.trim()]))
   if(!v.goal)return
   // Someone in danger gets help, not a bet.
   if(['danger','crisis'].includes(wellbeingMode(Object.values(v).join(' ')))){modal.close();ask(v.goal+' '+v.now+' '+v.block);return}
   if(!ready())return say(t('对赌要用 AI，现在没连上，晚点再试。','Bets need the AI, which is not available right now. Please try later.'))
   if(n>=MOST)return say(t('赌约满了，先删掉几个旧的。','Your list is full. Delete a few old bets first.'))
   say('');go.disabled=true;go.textContent=t('灵犀在掂量…','Souluna is thinking it over…')
   let r={};try{const x=await fetch(api+'/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({bet:v,today:day(),language:en()?'English':'中文'}),signal:AbortSignal.timeout(70000)});r=await x.json()}catch{}
   const here=modal.open&&f.isConnected
   if(r.bet){const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8),b={id,goal:v.goal,by:v.by,made:day(),result:null,...r.bet};if(!fine(b)||!keep([b,...bets()])){if(here){go.disabled=false;go.textContent=t('开赌','Make the bet');say(t('没存上，可能是浏览器不让保存。','Could not save it. Your browser may be blocking storage.'))}return}changed();if(here)show(id);return}
   if(!here)return
   go.disabled=false;go.textContent=t('开赌','Make the bet')
   say({topic:t('这件事灵犀不赌。签证、官司、彩票、涨跌、怀孕、别人的心思，还有会伤到人的事，都不拿来赌。换一件你自己能动手做的。','Souluna won’t bet on this. Visas, court cases, lotteries, markets, pregnancy, other people’s feelings and anything harmful are off the table. Pick something you can work on yourself.'),visitor:t('你今天的免费 AI 次数用完了，明天再来。','You have used today’s free AI answers. Come back tomorrow.'),daily:t('今天全站的免费 AI 次数用完了，明天会恢复。','Today’s free AI answers for the whole site are used up and return tomorrow.'),busy:t('点得太快了，等一分钟再试。','Too many requests. Wait a minute and try again.')}[r.reason]||t('这次没写好，再点一次试试。','That did not work. Please try again.'))
  }
 }
 return {form,list}
}
