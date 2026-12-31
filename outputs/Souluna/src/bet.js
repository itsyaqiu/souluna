// A bet with Souluna on how one thing turns out, never for money. Three casts vote, the majority is the side, and the reader settles it. Bets stay in this browser.
import {api,site} from './service.js'
import {poster} from './poster.js'
import {wellbeingMode} from './wellbeing.js'
import {newCast,castFacts,castHTML,lean,numbersIn,METHODS} from './castread.js'
import {cast} from './cast.js'
const KEY='souluna.bets',MOST=50
const GAMBLE=/赌博|赌场|赌球|赌钱|赌债|戒赌|网赌|赌石|\b(?:casino|gambling|sports bet)/i
const ASK=/对赌|打(?:个|一个|一下)?赌|赌[一1](?:把|局|下|次|场)|(?:你|咱们?|我们)(?:敢不敢|要不要|来)?赌(?!气)|我赌(?!气)|敢不敢赌(?!气)|\b(?:bet (?:me|with me|against me|you|on whether|that i)|(?:make|place) (?:a|me a) bet|wager)\b/i
export const wantsBet=q=>ASK.test(q)&&!GAMBLE.test(q)
// What is left of the question once the request to bet is taken out.
export const goalOf=q=>q.replace(/(?:我想|我要|想|请|帮我)?(?:(?:和|跟|与|同)(?:你|我|AI|ai|灵犀))?(?:签|来|做|打|立)?(?:一?个|一份|一下|一把|一局)?(?:对赌协议|对赌|打赌|打(?:个|一个)赌)|(?:你|咱们?|我们)?(?:敢不敢|要不要|来)?(?:跟我|和我)?(?:打个赌|打一个赌|赌一把|赌一局|赌一下)|^(?:我|你)赌|\b(?:i want to |let['’]s |can we |please )?(?:make|place) (?:a|me a) bet(?: with (?:me|you|souluna))?(?: (?:that|on whether))?|\b(?:i )?(?:want to )?bet (?:with me|against me|me|you)(?: (?:that|on whether))?|\bbet (?:on whether|that)\b/gi,'').replace(/^[\s，,。.：:；;！!？?、]+|[\s，,。.：:；;]+$/g,'').replace(/^(?:赌|看)?我?(?:能不能|会不会|能否)/,'').replace(/[吗嘛么？?]+$/,'')
// A long message may carry a birth date and other details. Only the question goes into the form.
export function askOf(q){
 const m=q.match(/问题(?:就?是|[:：])\s*[:：]?\s*([^，。,；;！!\n]{2,80})/)
 if(m)return goalOf(m[1])
 const g=goalOf(q);if(g.length<=80)return g
 return goalOf(q.split(/[，。,；;！!\n]/).find(x=>x.length<=80&&!ASK.test(x)&&/能不能|能否|会不会|是否|[吗嘛]|\b(?:will|can) (?:i|we|my)\b/i.test(x))||'')
}
// "3 号" or "5 月 3 日" in the question is when the result comes, so it fills in the date.
export function dateOf(q,now=new Date()){
 const m=q.match(/(?<![\d年月.])(?:(\d{1,2}) ?月 ?)?(\d{1,2}) ?[号日](?![线楼院室])/);if(!m)return ''
 const d=new Date(now.getFullYear(),m[1]?m[1]-1:now.getMonth(),+m[2]);if(d.getDate()!==+m[2])return ''
 if(iso(d)<=iso(now))m[1]?d.setFullYear(d.getFullYear()+1):d.setMonth(d.getMonth()+1)
 return iso(d)
}
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())
export const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)}
const KINDS=['xlr','mh','qm'],CASH=/\d+ ?(?:元|块|万)|块钱|红包|转账|[$¥￥]|\b(?:dollars?|bucks|cash)\b/i
const threeOf=n=>Array.isArray(n)&&n.length===3&&n.every(x=>Number.isInteger(x)&&x>0&&x<1000)
// Bets made before the casts were added have odds, reasons and stakes instead of votes.
const fine=b=>b&&typeof b.id==='string'&&/^20\d\d-\d\d-\d\d$/.test(b.by)&&typeof b.goal==='string'&&typeof b.side==='boolean'&&Array.isArray(b.steps)&&['done','key','stakes'].every(k=>typeof b[k]==='string')&&[null,true,false].includes(b.result)&&(b.votes?b.votes.length===3&&typeof b.call==='string'&&b.reads?.length===3&&typeof b.at?.ts==='number'&&(b.nums==null||threeOf(b.nums)):b.odds>=5&&b.odds<=9&&typeof b.why==='string')
export function bets(){try{const x=JSON.parse(localStorage.getItem(KEY));return Array.isArray(x)?x.filter(fine).slice(0,MOST):[]}catch{return []}}
const keep=list=>{try{localStorage.setItem(KEY,JSON.stringify(list.slice(0,MOST)));return true}catch{return false}}
export const due=()=>bets().filter(b=>b.result===null&&b.by<=day())
export function score(){const x=bets().filter(b=>b.result!==null);return {right:x.filter(b=>b.result===b.side).length,all:x.length}}
// How often each method was right, which is the point of keeping score.
export const byMethod=()=>{const x=bets().filter(b=>b.result!==null&&b.votes);return KINDS.map((k,i)=>[k,x.filter(b=>b.votes[i]===b.result).length,x.length])}
// Qi Men always goes by the hour. The other two can use the reader's own numbers, so two people asking in the same hour get their own casts.
const numsFor=(kind,nums)=>kind==='qm'?null:nums||null
export const castAll=(ts=Date.now(),nums)=>KINDS.map(k=>newCast(k,numsFor(k,nums),ts))
export const threeNumbers=text=>{const n=text.trim().split(/[\s,，、.。;；]+/).filter(Boolean).map(x=>/^\d{1,3}$/.test(x)?+x:NaN);return threeOf(n)?n:null}
// Sent only when the reader ticks the box under a settled bet: the three votes and the result. Never what the bet was about.
const share=(id,b,language)=>fetch(api+'/settle',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,votes:b.votes,result:b.result,own:!!b.nums,language}),signal:AbortSignal.timeout(8000)}).then(r=>r.ok,()=>false)
export function betUI({pop,modal,t,esc,isEn,ready,ask,topics,changed}){
 const $=s=>modal.querySelector(s),en=()=>isEn(),env=()=>({t,en:en(),esc}),name=i=>METHODS[KINDS[i]][+en()],and=x=>x.join(t('、',', '))
 const tally=()=>{const s=score(),m=byMethod();return s.all?'<p class="tally">'+t('灵犀赌对 <b>'+s.right+'</b> 次，一共 '+s.all+' 次','Souluna was right <b>'+s.right+'</b> of '+s.all+(s.all===1?' time':' times'))+'</p>'+(m[0][2]?'<p class="hint">'+m.map(([,r,a],i)=>name(i)+' '+r+'/'+a).join(' · ')+'</p>':''):''}
 // When it loses, it says which methods got it wrong.
 const settle=b=>{
  const won=b.result===b.side,right=won?t('灵犀赌对了。','Souluna was right.'):b.votes?t('灵犀认输。','Souluna lost. '):b.result?t('你赢了灵犀！','You beat Souluna!'):t('灵犀赌错了。','Souluna was wrong.')
  const wrong=b.votes?[0,1,2].filter(i=>b.votes[i]!==b.result).map(name):[],ok=b.votes?[0,1,2].filter(i=>b.votes[i]===b.result).map(name):[]
  return '<p class="verdict">'+(b.result?t('结果：成了。','It happened. '):t('结果：没成。','It did not happen. '))+right+(b.votes?(wrong.length?t('这次看错的是'+and(wrong)+(ok.length?'，看对的是'+and(ok):'')+'。',' Wrong this time: '+and(wrong)+'.'+(ok.length?' Right: '+and(ok)+'.':'')):t('三种都看对了。',' All three methods called it.')):'')+(won&&b.votes&&b.stakes?'<br>'+t('说好的，','As agreed: ')+esc(b.stakes):'')+'</p>'
 }
 const row=(k,v)=>'<dt>'+k+'</dt><dd>'+v+'</dd>',steps=b=>'<ol>'+b.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>'
 const card=b=>{const over=b.result!==null,late=b.by<=day(),n=b.votes?.filter(v=>v===b.side).length
  return '<article class="bet" data-id="'+esc(b.id)+'"><h3>'+esc(b.goal)+'</h3><p class="hint">'+t('看结果 ','Result due ')+b.by+'</p><div class="side '+(b.side?'yes':'no')+'"><span>'+t('灵犀赌','Souluna bets')+'</span><b>'+t(b.side?'能成':'不成',b.side?'Yes':'No')+'</b><em>'+(b.votes?t('三种起卦 '+n+' 比 '+(3-n),n+' of 3 casts'):t('五六七八九'[b.odds-5]+'成把握',b.odds*10+'% sure'))+'</em>'+(b.votes?'<p>'+esc(b.call)+'</p>':'')+'</div>'
  +(b.votes?'<ul class="reads">'+b.reads.map((x,i)=>'<li><b>'+name(i)+'<i class="'+(b.votes[i]?'yes':'no')+'">'+t(b.votes[i]?'说能成':'说不成',b.votes[i]?'says yes':'says no')+'</i></b>'+esc(x)+'</li>').join('')+'</ul><details class="shapes"><summary>'+t('看卦象和盘','See the casts')+'</summary>'+KINDS.map(kind=>castHTML({kind,at:b.at,nums:numsFor(kind,b.nums)},[],env())).join('')+'</details><dl>'+row(t('怎样算成','What counts'),esc(b.done))+row(t('什么会让结果反过来','What could flip it'),esc(b.key))+row(t('现在能做的','What to do now'),steps(b))+(b.stakes?row(t('灵犀赌对了，你就','If Souluna is right, you'),esc(b.stakes)):'')+'</dl>'
   :'<dl>'+row(t('怎样算做成','What counts'),esc(b.done))+row(t('为什么这么赌','Why'),esc(b.why))+row(t('会让结果反过来的事','What could flip it'),esc(b.key))+row(t('可以做的事','Steps'),steps(b))+row(t('彩头（不赌钱）','Stakes (never money)'),esc(b.stakes))+'</dl>')
  +(over?settle(b)+(site&&b.votes?'<label class="share"><input type="checkbox" data-share'+(b.shared?' checked':'')+'><span>'+t('把这次的结果匿名告诉灵犀，用来统计哪种起卦准。只发三种起卦说成还是不成、最后成没成，不发你赌的事。','Share this result anonymously to help count how often each method is right. Only the three votes and the outcome are sent, not what you bet on.')+'</span></label><p class="hint" data-shared role="status"></p>':''):'<p class="ends">'+(late?t('到日子了，成了吗？','Time’s up. Did it happen?'):t('提前有结果了？','Know the result already?'))+' <button type="button" data-end="1">'+t('成了','It did')+'</button> <button type="button" data-end="0">'+t('没成','It didn’t')+'</button></p>')
  +'<p class="drop">'+(b.votes?'<button type="button" data-poster>'+t('生成分享图','Make a picture')+'</button> ':'')+'<button type="button" data-'+(over?'undo':'drop')+'>'+(over?t('改结果','Change result'):t('删除这个赌约','Delete this bet'))+'</button>'+(over?' <button type="button" data-drop>'+t('删除','Delete')+'</button>':'')+'</p></article>'}
 // The picture is made here and only leaves when the reader saves or shares it.
 function draw(b){
  let url='',file=null,turn=0
  pop(t('分享图','Picture to share'),'<div id="poster"><img alt="'+t('赌约的分享图','Picture of the bet')+'"><label class="share"><input type="checkbox"><span>'+t('图上不写赌的是什么事','Leave out what the bet is about')+'</span></label><p class="hint">'+t('图片在你的设备上生成，不会上传。发出去之前，看看有没有不想公开的内容。','The picture is made on your device and is not uploaded. Before you post it, check for anything you would rather keep private.')+'</p><div class="row"><a class="primary" download="souluna-bet.png">'+t('保存图片','Save picture')+'</a> <button type="button" class="pill" data-send hidden>'+t('分享…','Share…')+'</button> <button type="button" class="pill" data-back>'+t('回到赌约','Back to the bet')+'</button></div><p class="error" role="alert"></p></div>')
  const box=$('#poster'),q=s=>box.querySelector(s),hide=q('input')
  const paint=async()=>{const n=++turn,blob=await poster(b,KINDS.map((_,i)=>name(i)),{t,en:en(),hide:hide.checked}).catch(()=>null);if(n!==turn||!box.isConnected)return;if(!blob){q('.error').textContent=t('图片没做出来，换个浏览器试试。','The picture could not be made. Try another browser.');return}
   if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);q('img').src=q('a').href=url;file=new File([blob],'souluna-bet.png',{type:'image/png'});q('[data-send]').hidden=!navigator.canShare?.({files:[file]})}
  hide.onchange=paint;paint()
  q('[data-send]').onclick=()=>navigator.share({files:[file]}).catch(()=>{})
  q('[data-back]').onclick=()=>show(b.id)
 }
 function wire(again){
  modal.querySelectorAll('.bet').forEach(a=>{const id=a.dataset.id,edit=o=>keep(bets().map(b=>b.id===id?{...b,...o}:b)),mine=()=>bets().find(b=>b.id===id)
   // Changing the result or deleting the bet takes a shared result back.
   const back=()=>{const b=mine();if(site&&b?.shared)share(b.shared,{...b,result:null},'')},set=v=>{back();edit({result:v,shared:''});changed();again()}
   const box=a.querySelector('[data-share]');if(box)box.onchange=async()=>{
    const b=mine(),on=box.checked,key=b.shared||crypto.randomUUID(),note=a.querySelector('[data-shared]');box.disabled=true;note.textContent=t('正在发送…','Sending…')
    const ok=await share(key,on?b:{...b,result:null},en()?'en':'zh');if(ok)edit({shared:on?key:''});else box.checked=!on
    box.disabled=false;note.textContent=ok?on?t('谢谢，已发送。取消勾选就会删掉。','Thank you, sent. Untick the box to remove it.'):t('已经删掉了。','Removed.'):t('没发出去，请再试一次。','That did not go through. Please try again.')
   }
   a.querySelectorAll('[data-end]').forEach(x=>x.onclick=()=>set(x.dataset.end==='1'))
   const pic=a.querySelector('[data-poster]');if(pic)pic.onclick=()=>draw(mine())
   const undo=a.querySelector('[data-undo]');if(undo)undo.onclick=()=>set(null)
   const drop=a.querySelector('[data-drop]');drop.onclick=()=>{if(!drop.dataset.sure){drop.dataset.sure=1;drop.textContent=t('再点一次就删除','Press again to delete');return}back();keep(bets().filter(b=>b.id!==id));changed();again()}})
 }
 function list(){
  const all=bets(),today=day(),rank=b=>b.result!==null?2:b.by<=today?0:1
  all.sort((a,b)=>rank(a)-rank(b)||a.by.localeCompare(b.by))
  pop(t('我的赌约','My bets'),'<div id="bets">'+tally()+(all.length?all.map(b=>'<details'+(rank(b)===0?' open':'')+'><summary><b>'+esc(b.goal)+'</b><span>'+(b.result===null?rank(b)?b.by:t('到期了','Due'):b.result===b.side?t('灵犀赌对','Souluna right'):t('灵犀赌错','Souluna wrong'))+'</span></summary>'+card(b)+'</details>').join(''):'<p>'+t('还没有赌约。','No bets yet.')+'</p>')+'<button type="button" class="primary" id="newBet">'+t('新的赌约','New bet')+'</button><p class="hint">'+t('赌约存在这个浏览器里，清除浏览数据会一起删掉。','Bets are kept in this browser and go away if you clear its data.')+'</p></div>')
  $('#newBet').onclick=()=>form();wire(list)
 }
 function show(id){const b=bets().find(x=>x.id===id);if(!b)return list();pop(t('对赌协议','The bet'),'<div id="bets">'+card(b)+'<button type="button" class="pill" id="allBets">'+t('看所有赌约','See all bets')+'</button></div>');$('#allBets').onclick=list;wire(()=>show(id))}
 function form(text=''){
  const n=bets().length,goal=askOf(text),by=dateOf(goal)||day(7)
  pop(t('和灵犀对赌','Bet with Souluna'),'<form id="betAsk"><p class="hint">'+t('说一件很快有结果的事。灵犀当场用小六壬、梅花易数、奇门遁甲各起一次，少数服从多数，直接赌成还是不成。到日子你来对账。不赌钱。','Name something that will have a result soon. Souluna casts Xiao Liu Ren, Plum Blossom and Qi Men on the spot, goes with the majority and says yes or no outright. You settle it on the day. No money.')+'</p><label>'+t('赌什么事','What is the bet?')+'<input name="goal" required maxlength="200" value="'+esc(goal)+'" placeholder="'+t('比如：我能不能过 3 号的 OA','For example: I pass my interview on Friday')+'"></label><label>'+t('哪天看结果','When will you know?')+'<input name="by" type="date" required min="'+day(1)+'" max="'+day(1090)+'" value="'+(by>day(1090)?day(7):by)+'"></label><label>'+t('现在什么情况（可以不填）','How do things stand? (optional)')+'<input name="now" maxlength="300" placeholder="'+t('比如：已经考完了，在等邮件','For example: done, waiting for the email')+'"></label><label>'+t('报三个数（可以不填）','Three numbers of your own (optional)')+'<input name="nums" inputmode="text" autocomplete="off" maxlength="20" value="'+(numbersIn(text,'xlr')||[]).join(' ')+'" placeholder="'+t('心里想着这件事，随口报，比如 3 8 5','Think of the question and pick, for example 3 8 5')+'"><small>'+t('小六壬和梅花易数按你的数起，奇门遁甲按时辰起。不填就都按现在的时间。','Xiao Liu Ren and Plum Blossom use your numbers, Qi Men uses the hour. Left empty, all three use the current time.')+'</small></label><label>'+t('灵犀赌对了，你就…（可以不填）','If Souluna is right, you will… (optional)')+'<input name="stakes" maxlength="100" placeholder="'+t('比如：发条小红书夸它','For example: tell a friend about it')+'"></label><div class="error" role="alert"></div><button class="primary">'+t('起卦，开赌','Cast and bet')+'</button><p class="hint">'+t('起卦是传统玩法，不是真的能预知，别拿它做重要决定。赌的事、日期、情况和卦象会发给 AI，请不要写姓名、生日、证件号。','Casting is a traditional pastime and cannot really see the future, so do not base big decisions on it. The bet, date, situation and casts go to the AI. Please leave out names, birthdays and ID numbers.')+'</p></form>'+(n?'<button type="button" class="pill" id="allBets">'+t('我的赌约（'+n+'）','My bets ('+n+')')+'</button>':''))
  const f=$('#betAsk'),say=x=>f.querySelector('.error').textContent=x,go=f.querySelector('.primary'),idle=()=>{go.disabled=false;go.textContent=t('起卦，开赌','Cast and bet')};if(n)$('#allBets').onclick=list
  f.onsubmit=async e=>{
   e.preventDefault();const v=Object.fromEntries(['goal','by','now','stakes'].map(k=>[k,f.elements[k].value.trim()]))
   if(!v.goal)return
   const said=f.elements.nums.value.trim(),nums=said?threeNumbers(said):null
   // Someone in danger gets help, not a bet.
   if(['danger','crisis'].includes(wellbeingMode([v.goal,v.now,v.stakes].join(' ')))){modal.close();ask(v.goal+' '+v.now+' '+v.stakes);return}
   if(!ready())return say(t('对赌要用 AI，现在没连上，晚点再试。','Bets need the AI, which is not available right now. Please try later.'))
   if(n>=MOST)return say(t('赌约满了，先删掉几个旧的。','Your list is full. Delete a few old bets first.'))
   if(CASH.test(v.stakes))return say(t('不赌钱，换一个别的。','No money, please. Pick something else.'))
   if(said&&!nums)return say(t('数字要正好三个，每个在 1 到 999 之间，用空格隔开。','Please give exactly three numbers from 1 to 999, separated by spaces.'))
   say('');go.disabled=true;go.textContent=t('灵犀在起卦…','Souluna is casting…')
   const cs=castAll(Date.now(),nums),keys=topics(v.goal),casts=cs.map(c=>({kind:c.kind,lean:lean(cast(c)),facts:castFacts(c,keys,env()).slice(0,-1).map(x=>x.text.slice(0,300)).slice(0,12)}))
   let r={};try{const x=await fetch(api+'/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({bet:{goal:v.goal,by:v.by,now:v.now,casts},today:day(),language:en()?'English':'中文'}),signal:AbortSignal.timeout(70000)});r=await x.json()}catch{}
   const here=modal.open&&f.isConnected
   if(r.bet){const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8),b={id,goal:v.goal,by:v.by,made:day(),result:null,stakes:v.stakes,at:cs[0].at,...(nums?{nums}:{}),...r.bet};if(!fine(b)||!keep([b,...bets()])){if(here){idle();say(t('没存上，可能是浏览器不让保存。','Could not save it. Your browser may be blocking storage.'))}return}changed();if(here)show(id);return}
   if(!here)return
   idle()
   say({topic:t('这件事灵犀不赌。签证、官司、彩票、涨跌、怀孕、生病、别人的心思，还有会伤到人的事，都不拿来赌。','Souluna won’t bet on this. Visas, court cases, lotteries, markets, pregnancy, illness, other people’s feelings and anything harmful are off the table.'),visitor:t('你今天的免费 AI 次数用完了，明天再来。','You have used today’s free AI answers. Come back tomorrow.'),daily:t('今天全站的免费 AI 次数用完了，明天会恢复。','Today’s free AI answers for the whole site are used up and return tomorrow.'),busy:t('点得太快了，等一分钟再试。','Too many requests. Wait a minute and try again.')}[r.reason]||t('这次没写好，再点一次试试。','That did not work. Please try again.'))
  }
 }
 return {form,list}
}
