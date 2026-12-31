import {findings,showFindings,starQuestion} from './findings.js'
import {forecast,showForecast,timing,serious} from './forecast.js'
import {greeting,account,label,userName,pickHeadline,headline} from './account.js'
import {compose,convert,generated} from './synthesis.js'
let creative=false,unreachable=false,outdated=false,canRate=false
import {combine,plan,topicsFor,anyTopic,smallTalk,requested,wantsDraw,bareDraw,wantsChart,drawCount} from './mix.js'
import {isReply,shownQ} from './context.js'
import {rate,ratingList} from './feedback.js'
import {lived} from './lived.js'
import {local,site,api,hasAI} from './service.js'
import {situationOf,said as saidSo,choices} from './situation.js'
import baseDB from './core.json'
import {count as shelved,shelf} from './shelf.js'
import classics from './classics.json'
import plain from './plain.json'
import {picker,place,upgrade,fullName} from './places.js'
import {wantsBet,betUI,bets,due} from './bet.js'
import {castRows,wantsCast,bareCast,numbersIn,newCast,castHTML,castText,METHODS,METHODNOTE} from './castread.js'
import {SPREADS,size,layout} from './spread.js'
import {cap} from './names.js'
import {topicRows,detect,readTopic,topicIndex} from './reading.js'
import {wellbeing,wellbeingMode,localReflection} from './wellbeing.js'
const db=[...baseDB,...topicRows,wellbeing,...classics,...castRows]
import routing from '../training/router.json'
function route(q){
 let fs=new Set(),scores=routing.labels.map(()=>0)
 for(let w of q.toLowerCase().match(/[a-z0-9]+|[一-鿿]+/g)||[]){
 if(/^[a-z0-9]/.test(w))fs.add(w)
 else for(let n of [1,2,3])for(let i=0;i+n<=w.length;i++)fs.add(w.slice(i,i+n))}
 for(const f of fs){let v=routing.weights[f];if(Array.isArray(v))v.forEach((x,i)=>scores[i]+=x)}
 let best=Math.max(...scores)
 return best>0?routing.labels[scores.indexOf(best)]:null
}
import {Solar} from 'lunar-javascript'
import {birthClock} from './clock.js'
import {GeoVector,Ecliptic,MakeTime,e_tilt,SiderealTime} from 'astronomy-engine'
const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),by=Object.fromEntries(db.map(x=>[x.id,x])),cards=db.slice(0,78)
let localModel=false;let en=false,mode=0,stage=null,topic=-1,question='',spread='3',history=[],model=false,profile={},section=0
const t=(a,b)=>en?b:a,esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),str=x=>en?x.text_en:x.text,title=x=>en?x.title_en:x.title,body=x=>str(x).replace(/^.*?(｜| \| )/,'')
const icons={cards:'M8 5h12v16H8z M5 18 2 4l12-2',clock:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-5v6l4 2',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',astro:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 0v24M0 12h24M5 5l14 14m-14 0L19 5',ba:'M3 8l5-5h8l5 5v8l-5 5H8l-5-5z M8 9h8m-8 3h3m2 0h3m-8 3h8',love:'M12 21 3 12C-2 5 7 0 12 7 17 0 26 5 21 12Z',work:'M3 7h18v13H3zM8 7V4h8v3M3 12q9 5 18 0M12 13v3',money:'M2 9l5-5h10l5 5-10 12zM2 9h20M7 4l5 17 5-17',self:'M12 2Q22 12 12 20 2 12 12 2M7 10 2 8q0 12 10 12 10 0 10-12l-5 2',spark:'M10 3Q11 12 19 13 11 14 10 22 9 14 1 13 9 12 10 3ZM19 2v6m-3-3h6',arrow:'M3 12h18m-7-7 7 7-7 7',book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15'}
const icon=(key,size=18)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[key]+'"/></svg>'
const star=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-1Q.08-.08 .75 0 .08.08 0 1-.08.08-.75 0-.08-.08 0-1" stroke="none" fill="currentColor"/>`
import logo from './moon-logo.svg'
import moonPath from './moon-path.svg'

function art(i,id=i){
 const color=['#667bfb','#c49c5f','#6197ee'][i]
 return `<svg viewBox="0 0 180 300" xmlns="http://www.w3.org/2000/svg" style="color:#f8d698" fill="none" stroke="currentColor" stroke-width=".8">
 <defs><radialGradient id="g${id}"><stop stop-color="${color}"/><stop offset=".52" stop-color="${['#263eb3','#26398f','#2648a2'][i]}"/><stop offset="1" stop-color="#091949"/></radialGradient><linearGradient id="s${id}" x2=".6" y2="1"><stop stop-color="#fff2b9"/><stop offset="1" stop-color="#dc9953"/></linearGradient></defs>
 <rect width="178" height="298" x="1" y="1" rx="12" fill="url(#g${id})" stroke-width="2"/>
 <rect width="166" height="286" x="7" y="7" rx="8"/><rect width="160" height="280" x="10" y="10" rx="6" opacity=".56"/>
 ${repeat(145,j=>`<circle cx="${15+j*83%150}" cy="${13+(j*j*11+17*j)%273}" r="${j%3*.36+.25}" opacity="${j%8/10+.2}" fill="#fff1cc" stroke="none"/>`)}
 ${repeat(2,k=>`<g transform="rotate(${180*k} 90 150)">
 <path d="M10 72Q12 16 67 10M113 10Q168 16 170 72M10 46Q39 39 46 10M170 46Q141 39 134 10M12 85Q90-50 168 85M12 92Q90-43 168 92"/>
 <path d="M18 18q30 0 0 23Q30 18 18 18M162 18q-30 0 0 23Q150 18 162 18M90 13 80 29 90 47 100 29Z"/>
 <circle cx="90" cy="30" r="14"/>${star(90,30,10)+star(24,24,7)+star(156,24,7)+star(48,73,6)+star(132,73,6)}
 <path d="M90 47v25m-3-13h6"/><circle cx="90" cy="74" r="2" fill="currentColor"/>
 <path d="M22 160Q18 62 87 41M158 160Q162 62 93 41" opacity=".64"/>
 ${repeat(7,j=>star(30+(j*53%120),63+(j*17%47),2+j%4))}</g>`)}
 <g transform="translate(90 150)"><ellipse rx="67" ry="103" opacity=".44"/><circle r="66"/><circle r="61" stroke-dasharray="1 3"/>
 ${repeat(72,j=>`<path transform="rotate(${5*j})" d="M0 -${i==1?34:42}V-${j%6==0?63:48+j%7}" stroke-width="${j%3?.55:1.1}"/>`)}
 ${repeat(4,j=>`<g transform="rotate(${90*j})">${star(0,-65,9)}</g>`)}
 ${i===0?`<circle r="34"/>${repeat(8,j=>`<path transform="rotate(${j*45})" d="M0-55 8-9 0 0-8-9Z" fill="#1c3098"/><path transform="rotate(${j*45})" d="M0-55V0L8-9Z" fill="url(#s${id})"/>`)}<circle r="6" fill="#ffefb0"/>`:i===1?`<circle r="39" fill="#251946"/><path d="M15-33A36 36 0 1 0 34 13A30 30 0 0 1 15-33" fill="url(#s${id})"/><path d="M7-31A33 33 0 1 0 28 17" stroke="#714e48"/>${star(13,-9,14)+star(24,3,4)+star(1,-21,4)}`:`<circle r="33"/>${repeat(16,j=>`<path transform="rotate(${j*22.5})" d="M-5-25Q3-32 0-48Q10-36 5-25" fill="url(#s${id})"/>`)}<circle r="25" fill="url(#s${id})"/><g stroke="#734635" stroke-width="1"><path d="M-19-5q8-6 15 0M4-5q7-6 15 0M-17-2q6 6 12 0M5-2q6 6 12 0M0-4l-2 9h4M-6 11q6 4 12 0"/></g>`}
 </g></svg>`
}
function head(){
 document.title=en?'Souluna · 灵犀':'灵犀 · Souluna';document.body.className=en?'en':'';document.documentElement.lang=en?'en':'zh'
 $('header').innerHTML=`<div class="brand">${logo}<b>灵犀</b><small>Souluna</small></div><div class="right"><button id="hist">${icon('clock')}${t('历史记录','History')}</button><i></i><button id="lang">${icon('globe')}${t('EN','中文')}</button><button id="account">${label(t)}</button></div>`
 $('footer').innerHTML=`<button id="library">${t('✧ 知识库','✧ Library')}</button>${canRate&&local?'<button id="ratings">'+t('我的评价','My ratings')+'</button>':''}${bets().length?'<button id="myBets">'+t('我的赌约','My bets')+'</button>':''}<span>${t('仅供娱乐与自我探索','For reflection and entertainment')}</span><span>●　${creative&&site?t('线上 AI · Gemma 4','Online AI · Gemma 4'):creative?t('本机 AI · Gemma 4','Local AI · Gemma 4'):localModel?t('本机 AI','Local AI'):model?'AI + RAG':t('本地解读','Local reading')}</span>`
 $('#account').onclick=()=>account(t,logo,()=>{saveForm();render()})
 $('#lang').onclick=()=>{saveForm();en=!en;for(const m of mix?.chat||[]){m.want=en;m.stuck=false;if(m.said?.[+en]?.done){m.en=en;m.turning=false;m.generated=m.said[+en].generated}}render()};$('#hist').onclick=hist;$('#library').onclick=library;if(canRate&&local)$('#ratings').onclick=()=>ratingList(pop,{t,esc});if($('#myBets'))$('#myBets').onclick=()=>betBox.list()
}
const names=()=>t(['塔罗占卜','八字命盘','西洋星盘','问灵犀'],['Tarot','BaZi','Astrology','Ask Souluna'])
let context=[]
const use=x=>{if(x&&!context.includes(x))context.push(x);return x}
function info(x,heading,open=false){if(!x)return '';use(x);return `<details ${open?'open':''}><summary>${esc(heading||title(x)||x.id)}</summary><p>${esc(body(x))}</p><small>${x.id}</small></details>`}
function face(idx,slot){
 const x=cards[idx],suit=Math.floor((idx-22)/14),r=(idx-22)%14,mark=idx<22?['✧','∞','☽','♀','♔','⚿','♡','✵','♌','☼','☸','⚖','▽','✝','⚗','♑','ϟ','✯','☾','☀','♎','◎'][idx]:['⚚','','⚔','⛤'][suit]
 let label=idx<22?String(idx):['A','2','3','4','5','6','7','8','9','10','P','N','Q','K'][r]
 return art((idx+1)%3,'z'+slot).replace('</svg>',`<circle cx="90" cy="150" r="53" fill="#14286e"/><circle cx="90" cy="150" r="49" stroke-dasharray="1 3"/><g fill="#ffdc98" stroke="none" text-anchor="middle" font-family="Georgia,serif">${mark?'<text x="90" y="166" font-size="50">'+mark+'︎</text>':'<path d="M72 126h36c0 21-7 31-18 31s-18-10-18-31zM88.500 157h3v14h-3zM78 171h24v4H78z"/>'}<circle cx="90" cy="85" r="13" fill="#14286e"/><text x="90" y="91" font-size="17">${label}</text><rect x="16" y="207" width="148" height="35" rx="5" fill="#201733"/><text x="90" y="229" font-size="${en?14:17}">${title(x)}</text></g></svg>`)
}
function tarot(){
 const where=layout(stage)
 const people=stage.pick.map(({i,rev},j)=>{const x=use(cards[i]),say=plain[i];return {x,rev,name:title(x),word:x[(rev?'reversed':'upright')+(en?'_en':'')],tone:say.tone[+rev],say:cap(say[(rev?'rev':'up')+(en?'_en':'')]),pic:cap(say['pic'+(en?'_en':'')]),pos:t(...where[j].name),about:t(...where[j].about),key:where[j].key}})
 const text=people.map(({name,say,pic,pos,about,rev})=>`<div class="item"><h3>${pos} · ${name} ${rev?t('逆位','reversed'):t('正位','upright')}</h3><p>${about?t('这个位置看的是：'+about+'。','This position shows '+about+'. '):''}<b>${say}${t('。','.')}</b> ${t('牌上画的是：'+pic+'。','On the card: '+pic+'.')}</p></div>`).join('')
 stage.draw=people.map(({pos,name,rev,word,x,say,pic,about,key,tone})=>({label:pos+' · '+name+' '+(rev?t('逆位','reversed'):t('正位','upright')),word,say,pic,about,key,tone,id:x.id}))
 // Pair readings are in the part of the library that loads on demand.
 const pairId=people.length===2?'tarot.pair.'+stage.pick.map(p=>String(p.i+1).padStart(2,'0')).sort().join('.'):'',pairHTML=()=>{const x=pairId&&shelf.rows.find(x=>x.id===pairId);return x?info(x,t('查看双牌联读','Pair reading')):''}
 if(pairId&&!shelf.rows.length)shelf.load().then(()=>{const e=$('[data-pair="'+pairId+'"]');if(e)e.innerHTML=pairHTML()})
 return `<p>${esc(stage.q)}</p><div class="results" style="flex-wrap:wrap">${people.map(({name,rev,pos},i)=>`<div class="block" style="min-width:73px"><small>${pos}</small><div style="transform:rotate(${rev?180:0}deg)">${face(stage.pick[i].i,i)}</div><b>${name}</b>${rev?t('逆位','Reversed'):t('正位','Upright')}</div>`).join('')}</div>`+text+(pairId?'<div data-pair="'+pairId+'">'+pairHTML()+'</div>':'')
}
function localTimes(day,time,zone){
 const format=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})
 function wall(ts){let x=Object.fromEntries(format.formatToParts(ts).map(o=>[o.type,o.value]));return Date.UTC(x.year,x.month-1,x.day,x.hour,x.minute,x.second)}
 let z=Date.parse(day+'T'+time+'Z')
 return [...new Set([-86400000,0,86400000].map(i=>2*z+i-wall(z+i)))].filter(ts=>wall(ts)===z).sort((a,b)=>a-b)
}
// The user's own birth details, kept in this browser only and only if they tick the box.
const birthKey='souluna.birth'
function savedBirth(){
 try{
  const p=JSON.parse(localStorage.getItem(birthKey))
  if(p)p.city=upgrade(p.city)
  const times=p&&place(p.city)?localTimes(p.day,p.time,p.zone):[]
  return times.length?{...p,ts:times[+p.which||0]}:null
 }catch{return null}
}
function saveForm(){if($('#birth'))profile=Object.fromEntries(new FormData($('#birth')))}
function birth(host='#birthHost'){
 const bz=mode===1,brief=host!=='#birthHost',own=mode===3&&savedBirth()
 $(host).innerHTML=`<form id="birth" class="form"><div class="fields">
 <label>${t('出生日期 · 公历','Date of birth')}<input required type="date" min="1901-01-02" max="2099-12-31" name="day"></label>
 <label>${t('出生时间 · 当地钟表','Time of birth (local time)')}<input required type="time" name="time"></label>
 <div class="wide place"></div>
 ${brief?'<details class="wide extra"><summary>'+t('更多设置（一般不用改）','More settings (the defaults usually work)')+'</summary><div class="fields">':''}<label class="wide">${t('历史时区','Time zone at birth')}<input required name="zone" value="Asia/Shanghai" list="zones"><datalist id="zones">${(Intl.supportedValuesOf?.('timeZone')||[]).map(z=>'<option>'+z+'</option>').join('')}</datalist></label>
 ${bz||mode===3?`<label>${t('八字用哪种时间','Time used for BaZi')}<select name="clock"><option value="std">${t('当地时间（默认）','Local time (default)')}</option><option value="sun">${t('真太阳时','True solar time')}</option></select></label>`:''}${bz?`<label>${t('换日规则','Day rollover')}<select name="sect"><option value="2">00:00</option><option value="1">23:00</option></select></label><label>${t('大运参数','Luck pillars')}<select name="sex"><option value="">${t('暂不计算','Skip')}</option><option value="1">${t('男命','Male')}</option><option value="0">${t('女命','Female')}</option></select></label>`:`<label>${t('纬度 · 北正南负','Latitude')}<input required type="number" min="-89.99" max="89.99" step="any" name="lat"></label><label>${t('经度 · 东正西负','Longitude')}<input required type="number" min="-180" max="180" step="any" name="lon"></label><label class="wide">${t('宫主星体系','Rulership')}<select name="rule"><option value="traditional">${t('传统守护星','Traditional')}</option><option value="modern">${t('现代守护星','Modern')}</option></select></label>`}
 ${mode===3?'<label>'+t('性别（用来算十年大运）','Sex (for ten-year luck cycles)')+'<select name="sex"><option value="">'+t('暂不计算','Skip')+'</option><option value="1">'+t('男命','Male')+'</option><option value="0">'+t('女命','Female')+'</option></select></label><label>'+t('八字换日','BaZi day starts at')+'<select name="sect"><option value="2">00:00</option><option value="1">23:00</option></select></label>':''}${brief?'</div></details>':''}<div id="fold" class="wide"></div></div>
 <p class="hint">${bz?'':t('星盘采用热带黄道整宫制。','The birth chart uses the tropical zodiac with whole sign houses. ')}${mode===2?'':t('八字的日柱和时柱按出生地的当地时间排，会自动减去夏令时；立春换年、交节换月。照出生证明上的钟表时间填就行，不用自己换算。','In BaZi, day and hour follow local time at the birthplace, and daylight saving time is taken off for you. Enter the clock time on the birth certificate, with no conversion. Years start at Lichun and months at the solar terms.')} ${t('城市位置来自','City positions from')} <a href="https://www.geonames.org/" target="_blank" rel="noopener">GeoNames</a>${t('（CC BY 4.0，有整理）。',' (CC BY 4.0, adapted).')}</p>
 ${mode===3?'<label class="keep"><input type="checkbox" id="keepBirth" '+(own?'':'checked')+'><span>'+(own?t('用这份替换已保存的生日（看朋友的就别勾）','Replace my saved birthday (leave unchecked if this is for a friend)'):t('记住我的生日，下次不用再填','Remember my birthday for next time'))+'</span></label>'+(own?'<button type="button" id="forgetBirth" class="pill">'+t('删除已保存的生日','Delete saved birthday')+'</button>':''):''}
 <div class="error" role="alert"></div><button class="primary">${icon('spark')}${brief?t('开始解读','Read my chart'):mode===3?t('生成双盘','Calculate both charts'):bz?t('生成八字命盘','Calculate pillars'):t('生成星盘','Calculate chart')}</button></form>`
 let form=$('#birth'),f=form.elements
 function changeCity(c){f.zone.value=c.zone;if(!bz){f.lat.value=c.lat;f.lon.value=c.lon}$('#birth .error').textContent='';$('#fold').innerHTML=''}
 changeCity(picker($('#birth .place'),en,profile.city||'cn/北京/北京',changeCity))
 for(let k in profile)if(f[k]&&k!=='city')f[k].value=profile[k]
 if(own)$('#forgetBirth').onclick=()=>{try{localStorage.removeItem(birthKey)}catch{}saveForm();birth(host)}
 if(brief)form.addEventListener('invalid',e=>{const box=e.target.closest('.extra');if(box)box.open=true},true)
 form.oninput=e=>{if(e.target.name==='which')return;$('#birth .error').textContent='';$('#fold').innerHTML=''}
 form.onsubmit=e=>{e.preventDefault();let p=Object.fromEntries(new FormData(form))
 try{const times=localTimes(p.day,p.time,p.zone)
 if(!times.length)throw Error(t('此时间因时钟跳转不存在，请核对时间。','The clocks changed that day, so this time never happened. Please check it.'))
 if(times.length===2&&!p.which){$('#fold').innerHTML='<label>'+t('这个时间出现两次，请选择对应的 UTC 时刻','The clocks changed that day, so this time happened twice. Which one? (UTC)')+'<select name="which" required><option value="">—</option>'+times.map((ts,i)=>'<option value="'+i+'">'+new Date(ts).toISOString()+'</option>').join('')+'</select></label>';return}
 profile={...p};delete profile.which
 const values={...p,ts:times[+p.which||0]}
 if(mode===3){
  if($('#keepBirth').checked)try{localStorage.setItem(birthKey,JSON.stringify({...values,ts:undefined}))}catch{}
  const prior=mix.birth
  if(prior&&(prior.ts!==values.ts||prior.city!==values.city||prior.lat!=values.lat||prior.lon!=values.lon)){
   mix={mode:3,chat:[],date:new Date().toLocaleString(),active:[true,true,true],draft:mix.draft,hello:mix.hello}
  }
  mix.birth=values
  const pending=mix.chat.at(-1)
  if(pending?.pending){pending.birth=values;pending.pending=pending.waiting=false;pending.generated=null;pending.redo=!pending.factOnly}
  if(modal.open)modal.close()
  if(!history.includes(mix))history.unshift(mix)
  editing=false;render();toLatest();return
 }
 finish(values)
 }catch(e){$('#birth .error').textContent=e instanceof RangeError?t('请检查时区名称','Please check the time zone name.'):e.message}}
}
// The question needs a chart: ask for birth details first, then answer. Closing the box answers without a chart.
function askBirth(msg){
 const state=mix
 pop(t('先填一下出生资料','First, your birth details'),'<p>'+t('要看「'+esc(msg.q)+'」，需要用你的出生信息排星盘和八字。填好后会自动开始解读。','To answer “'+esc(msg.q)+'”, I need your birth details to draw up your chart. Your reading starts as soon as you submit them.')+'</p><div id="birthAsk"></div><button type="button" id="skipBirth" class="pill">'+t('先不填，直接回答','Skip and answer without my chart')+'</button><p class="hint">'+t('不知道出生时间也可以先跳过。'+(site&&hasAI?'出生日期、时间和地点只留在这个浏览器里，发给线上 AI 的是问题和排出来的盘。':'资料只留在这个浏览器里，不会上传。'),'Don’t know your birth time? You can skip this. '+(site&&hasAI?'Your birth date, time and place stay in this browser. The online AI gets your question and the chart results.':'Your details stay in this browser and are never uploaded.'))+'</p>')
 birth('#birthAsk')
 $('#skipBirth').onclick=()=>modal.close()
 modal.addEventListener('close',()=>{
  if(!msg.waiting)return
  saveForm();msg.waiting=false;state.skipped=true;msg.redo=creative
  if(mix===state){mixPage();toLatest()}
 },{once:true})
}
const pad=i=>String(i).padStart(3,'0'),gans='甲乙丙丁戊己庚辛壬癸',branches='子丑寅卯辰巳午未申酉戌亥',gods='比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印'.split(' ')
const pinyin=s=>[...s].map(v=>gans.includes(v)?'Jia Yi Bing Ding Wu Ji Geng Xin Ren Gui'.split(' ')[gans.indexOf(v)]:'Zi Chou Yin Mao Chen Si Wu Wei Shen You Xu Hai'.split(' ')[branches.indexOf(v)]).join(' ')
const fmt8=ts=>new Date(ts+28800000).toISOString().slice(0,19).replace('T',' ')
const wallAt=(ts,min)=>new Date(ts+min*6e4).toISOString().slice(0,19).replace('T',' ')
const eight=wall=>Solar.fromYmdHms(...wall.split(/[- :]/).map(Number)).getLunar()
// Year and month change at a solar term, which is one instant everywhere, so they are read in UTC+8 like the calendar tables.
// Day and hour follow the clock where the person was born.
function birthTime(b){
 const lon=b.lon!=null&&b.lon!==''?+b.lon:place(b.city||'')?.lon,c=birthClock(b.ts,b.zone||'Asia/Shanghai',lon===''?NaN:+lon,b.clock)
 return {...c,wall:wallAt(b.ts,c.shift),other:c.sun===null?null:wallAt(b.ts,Math.round(c.way==='sun'?c.std:c.sun)),old:fmt8(b.ts)}
}
// What was done with the birth time, in one or two sentences.
function clockNote(c){
 const say=[t('日柱和时柱按出生地'+(c.way==='sun'?'真太阳时 ':'当地时间 ')+c.wall.slice(0,16)+' 排','Day and hour use '+(c.way==='sun'?'true solar time':'local time')+' at the birthplace, '+c.wall.slice(0,16))+(c.dst>0?t('，已减去夏令时 '+c.dst+' 分钟',', with '+c.dst+' minutes of daylight saving time taken off'):'')+t('。','.')]
 const slot=w=>Math.floor((+w.slice(11,13)+1)/2)%12
 if(c.other&&slot(c.other)!==slot(c.wall))say.push(c.way==='sun'?t('按当地标准时间是 '+c.other.slice(11,16)+'，时柱会不同。','By standard time it is '+c.other.slice(11,16)+', which gives a different hour pillar.'):t('按真太阳时是 '+c.other.slice(11,16)+'，时柱会不同，可以在“更多设置”里换。','By true solar time it is '+c.other.slice(11,16)+', which gives a different hour pillar. You can switch under More settings.'))
 return say.join(t('',' '))
}
function bazi(){
 const clock=stage.clockAt=birthTime(stage),lunar=eight(clock.wall),c0=eight(fmt8(stage.ts)).getEightChar(),c1=lunar.getEightChar();c1.setSect(+stage.sect)
 const part=k=>k==='Year'||k==='Month'?c0:c1,c={getDay:()=>c1.getDay(),getMonth:()=>c0.getMonth(),getYun:(...a)=>c0.getYun(...a)}
 for(const k of ['Year','Month','Day','Time']){c['get'+k]=()=>part(k)['get'+k]();c['get'+k+'HideGan']=()=>part(k)['get'+k+'HideGan']()}
 let day=c.getDay(),month=c.getMonth(),id='bazi.',r=gans.indexOf(day[0]),m=db.find(x=>x.day_stem===day[0]&&x.month_branch===month[1])
 let god=v=>v==='日主'?t('日主','Day Master'):en?title(by[id+pad(23+gods.indexOf(v))]):v
 let blocks=['Year','Month','Day','Time'].map((s,i)=>{let v=c['get'+s]();return `<div class="block"><small>${t('年月日时'[i]+'柱',['Year','Month','Day','Hour'][i])}</small><b>${v[0]}<br>${v[1]}</b>${en?pinyin(v)+'<br>':''}${i===2?god('日主'):god(gods[((Math.floor(gans.indexOf(v[0])/2)-Math.floor(r/2)+5)%5)*2+(gans.indexOf(v[0])+r)%2])}<br><small>${t('藏 ','Hidden ')}${c['get'+s+'HideGan']().map(z=>en?pinyin(z):z).join(' ')}</small></div>`}).join('')
 const l8=eight(fmt8(stage.ts)),near=[l8.getPrevJie(),l8.getNextJie()].map(j=>({name:j.getName(),stamp:j.getSolar().toYmdHms()})).map(j=>({...j,gap:Math.abs(stage.ts-Date.parse(j.stamp.replace(' ','T')+'+08:00'))})).sort((a,b)=>a.gap-b.gap)[0]
 const warn=near.gap<180000,edge=[near.stamp+' '+near.name+'（UTC+8），年柱或月柱在这一刻换。',near.stamp+' (UTC+8): the year or month pillar changes at this moment.']
 stage.pillars=['Year','Month','Day','Time'].map(k=>c['get'+k]())
 stage.monthId=m.id;stage.dayId=db.find(x=>x.day_pillar===day).id
 stage.near=warn?edge:null;stage.clockNote=clockNote(clock)
 stage.gods=[]
 for(const [p,k] of ['Year','Month','Day','Time'].entries()){
 const stems=[stage.pillars[p][0],...c['get'+k+'HideGan']()]
 stems.forEach((stem,j)=>{if(!j&&p===2)return;const u=gans.indexOf(stem)
 stage.gods.push({p,hidden:j>0,stem,index:((Math.floor(u/2)-Math.floor(r/2)+5)%5)*2+(u+r)%2})})
 }
 stage.luck=stage.sex==='1'||stage.sex==='0'?c.getYun(+stage.sex,2).getDaYun(10).slice(1).map(x=>({gz:x.getGanZhi(),from:x.getStartYear(),to:x.getEndYear()})):null
 let yun=stage.sex!==''?'<h3>'+t('大运 · 起始年','Decade pillars · start year')+'</h3><div class="four">'+c.getYun(+stage.sex,2).getDaYun(9).slice(1).map(x=>'<div class="block">'+x.getGanZhi()+'<br><small>'+x.getStartYear()+'</small></div>').join('')+'</div>':''
 return `<p class="meta">${esc(clockNote(clock))} ${t('换日','Rollover')} ${stage.sect==2?'00:00':'23:00'}</p>${warn?'<p class="error">'+t('靠近交节，请核对出生秒数，年柱或月柱可能不同。','Near a boundary. Check birth seconds and alternate pillars.')+'</p>':''}<div class="four">${blocks}</div>${yun}`+info(by[id+pad(r+1)],t('日主 · ','Day Master · ')+title(by[id+pad(r+1)]),true)+info(m,null,true)+info(db.find(x=>x.day_pillar===day))+info(by[id+pad(33+r)])+'<p class="hint">'+t('最近的交节：','Nearest solar term: ')+esc(edge[+en])+'</p>'
}
const planets='Sun Moon Mercury Venus Mars Jupiter Saturn Uranus Neptune Pluto'.split(' '),signs='Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'.split(' '),symbols='☉☽☿♀♂♃♄♅♆♇',rad=Math.PI/180
const wrap=x=>(x%360+360)%360,sign=x=>Math.floor(x/30),pos=x=>title(by['astro.'+pad(sign(x)+1)])+' '+(Math.floor(x%30*100)/100).toFixed(2)+'°',pn=i=>title(by['astro.'+pad(13+i)])
function wheel(base,ps,aspects,asc){
 let ang=x=>(180+base*30-x)*rad,xy=(x,r)=>[210+Math.cos(ang(x))*r,210+Math.sin(ang(x))*r]
 let line=(a,b,c,w=1)=>`<path d="M${a}L${b}" stroke="${c}" stroke-width="${w}"/>`
 let lab=(a,s,z,c)=>`<text x="${a[0]}" y="${a[1]}" dominant-baseline="central" text-anchor="middle" font-size="${z}" fill="${c}">${s}</text>`
 let used=[]
 return `<svg viewBox="0 0 420 420" class="wheel" style="font-family:Georgia,serif">${[202,170,140,86].map(r=>'<circle cx="210" cy="210" r="'+r+'" fill="none" stroke="#edd49c88"/>').join('')}${repeat(12,i=>line(xy(i*30,86),xy(i*30,202),'#eddaa655')+lab(xy(i*30+15,186),'♈♉♊♋♌♍♎♏♐♑♒♓'[i]+'︎',19,'#ffdda3')+lab(xy(i*30+15,155),(i-base+12)%12+1,13,'#e6d8ff'))}${repeat(120,i=>line(xy(i*3,166),xy(i*3,170),'#ffe2a6'))}${aspects.map(([i,j,o])=>line(xy(ps[i],86),xy(ps[j],86),o.angle%90===0?'#ffc863cc':'#92d6ffee')).join('')}${ps.map((x,i)=>{let r=128;while(used.some(([a,b])=>Math.hypot(xy(x,r)[0]-a,xy(x,r)[1]-b)<19))r-=20;used.push(xy(x,r));return line(xy(x,84),xy(x,91),'#fff',2)+lab(xy(x,r),symbols[i]+'︎',19,'#fff')}).join('')}${line(xy(asc,170),xy(asc,208),'#fff',2)}</svg>`
}
function astro(){
 const d=MakeTime(new Date(stage.ts)),a=(SiderealTime(d)*15+Number(stage.lon))*rad,e=e_tilt(d).tobl*rad,phi=stage.lat*rad
 let asc=wrap(Math.atan2(Math.cos(a),-Math.sin(a)*Math.cos(e)-Math.tan(phi)*Math.sin(e))/rad),mc=wrap(Math.atan2(Math.sin(a),Math.cos(a)*Math.cos(e))/rad)
 const ps=planets.map(v=>Ecliptic(GeoVector(v,d,true)).elon),base=sign(asc),house=x=>(sign(x)-base+12)%12+1
 stage.axes='ASC '+pos(asc)+' · MC '+pos(mc);stage.positions=ps.map((v,i)=>pn(i)+' '+pos(v)+' H'+house(v));let as=[]
 ps.forEach((x,i)=>ps.forEach((y,j)=>{if(j<=i)return;let delta=Math.abs(wrap(x-y+180)-180),angle=[0,60,90,120,180].find(n=>Math.abs(n-delta)<=6),r=by['astro.natal.'+planets[i]+'.'+({0:'conjunct',60:'sextile',90:'square',120:'trine',180:'opposite'})[angle]+'.'+planets[j]]
 if(r)as.push([i,j,r,Math.abs(angle-delta)])}))
 const loc=ps.map((v,i)=>{let s=use(by['astro.sign.'+planets[i]+'.'+signs[sign(v)]]),h=use(by['astro.house.'+planets[i]+'.'+house(v)])
 return `<details><summary>${symbols[i]}︎ ${pn(i)}　${pos(v)} · ${t('第'+house(v)+'宫','H'+house(v))}</summary><p>${body(s)}</p><p>${body(h)}</p><small>${s.id} · ${h.id}</small></details>`}).join('')
 stage.ps=ps;stage.base=base;stage.aspects=as.sort((a,b)=>a[3]-b[3]).map(([i,j,r,err])=>[i,j,r.id,err]);stage.houses=[];stage.rulers=[];const rul=repeat(12,i=>{let si=(base+i)%12,ruler=db.find(x=>x.traditional&&x.title_en.startsWith(signs[si]+' '))[stage.rule],idx=planets.indexOf(ruler),v=ps[idx],h=house(v),entry=db.find(x=>x.source_house===i+1&&x.target_house===h)
 let label=t('第'+(i+1)+'宫','H'+(i+1))+' · '+title(by['astro.'+pad(si+1)])+' → '+pn(idx)+' · '+pos(v)+' → '+t(h+'宫','H'+h);stage.houses.push({n:i+1,si,label,idx,h,entry:entry.id});stage.rulers.push(label);return info(entry,label)})
 let aspects=as.sort((a,b)=>a[3]-b[3]).map(([i,j,r,err])=>info(r,title(r)+' · '+err.toFixed(2)+'°')).join('')
 return `<p class="meta">${t('热带黄道 · 整宫制','Tropical · Whole sign')} · ${stage.rule==='modern'?t('现代','Modern'):t('传统','Traditional')}</p>${wheel(base,ps,as,asc)}<p class="axes"><span>ASC　${pos(asc)}</span><span>MC　${pos(mc)}</span></p><div class="tabs">${t(['行星落位','宫主星飞宫','相位 · 容许度 6°'],['Planets','House rulers','Aspects · 6°']).map((v,i)=>`<button data-tab="${i}" class="${section===i?'active':''}">${v}</button>`).join('')}</div>`+[loc,rul,aspects||'—'][section]
}
function normalize(s){return s.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g,'')}
function find(q,domain,source=db,k=8){
 const qn=normalize(q),tokens=[...new Set(q.toLowerCase().match(/[a-z]+|\d+|[\u4e00-\u9fff]/g)||[])].filter(t=>!['in','the','what','is','of','and','my','的','我','了','呢'].includes(t))
 if(!qn)return []
 let scores=[],intent=route(q)
 for(const x of source){
 if(domain&&x.domain!==domain)continue
 const terms=[x.title,x.title_en,...x.aliases||[],...x.aliases_en||[],x.term,x.stamp&&x.text_en.split(' ')[2],x.stamp?.slice(0,10)].filter(Boolean).map(normalize),s=(x.text+x.text_en).toLowerCase()
 const count=tokens.filter(v=>s.includes(v)).length
 let score=Math.max(0,...terms.map(v=>v===qn?1000:v.length>1&&qn.includes(v)?v.length*4:v.includes(qn)?6:0))+count*2
 if(s.includes(q.toLowerCase()))score+=20
 if(x.stamp&&qn.includes(x.stamp.slice(0,4)))score+=30
 if(x.stamp&&!qn.includes(x.stamp.slice(0,4)))score*=.1
 if(score)scores.push([score+(intent===routing.routes[x.id]?Math.min(6,score*.35):0),x])
 }
 return scores.sort((a,b)=>b[0]-a[0]).slice(0,k).map(r=>r[1])
}
function pop(title,content){modal.innerHTML='<div class="row"><h2>'+title+'</h2><button id="close" aria-label="Close">✕</button></div>'+content;$('#close').onclick=()=>modal.close();if(!modal.open)modal.showModal()}
function hist(){
 pop(t('历史记录','History'),'<p class="hint">'+t('仅本次页面会话保留，刷新即清除。','Kept until you reload the page.')+'</p>'+history.map((x,i)=>`<button data-history="${i}" class="history">${names()[x.mode]} · ${esc(x.chat?.length&&shownQ(x.chat.at(-1))||x.birth?.day||t('抽牌','Card draw'))}<br><small>${x.date}</small></button>`).join('')+(history.length?'<button class="pill" id="clear">'+t('清空记录','Clear history')+'</button>':''))
 document.querySelectorAll('[data-history]').forEach(x=>x.onclick=()=>{stage=history[+x.dataset.history];mode=stage.mode;if(mode===3){mix=stage;stage=null;editing=false}section=0;modal.close();render()})
 if($('#clear'))$('#clear').onclick=()=>{history=[];stage=null;mix=null;editing=false;profile={};modal.close();openMix()}
}
function library(){
 const groups=['','tarot','bazi','astro','cast','dialogue']
 const labels=t(['全部','塔罗','八字','星盘','起卦','问答'],['All','Tarot','BaZi','Astrology','Casting','Q&A'])
 pop(t('双语知识库','Bilingual library'),`<form class="row" id="lookup"><input name="q" type="search" aria-label="${t('搜索知识库','Search library')}" placeholder="${t('搜索牌名、十神、宫主星…','Search cards, Ten Gods, house rulers…')}"><button class="primary">${t('查询','Search')}</button></form><div class="shelves">${labels.map((l,i)=>'<button data-group="'+i+'">'+l+'</button>').join('')}</div><p id="library-count" role="status"></p><div id="matches"></div><div id="pages"></div>`)
 let group=0,page=0
 function show(next=0){
  page=next
  const v=$('#lookup').q.value.trim(),domain=groups[group]
  const entries=[...db,...shelf.rows].filter(x=>!domain||x.domain===domain),total0=entries.length+(shelf.rows.length?0:shelved[domain||'all'])
  const featured=topicOrder.map(i=>i===7?wellbeing:by['topic.'+topicList[i]+'.astro'])
  const all=v?find(v,domain,entries,entries.length):group?entries:featured
  page=Math.max(0,Math.min(page,Math.ceil(all.length/12)-1))
  const rows=all.slice(page*12,page*12+12)
  document.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.group===group))
  $('#library-count').textContent=v?t('相关条目 · '+all.length,all.length+' matches'):t((group?'分类浏览':'精选专题')+'　·　共 '+total0.toLocaleString('en-US')+' 条',(group?'Browse':'Featured topics')+' · '+total0.toLocaleString('en-US')+' entries')+(shelf.rows.length?'':shelf.failed?t(' · 其余条目没有加载出来，重新打开知识库再试',' · The rest did not load. Reopen the library to try again'):t(' · 正在加载其余条目…',' · Loading the rest…'))
  $('#matches').innerHTML=rows.map(x=>`<details class="entry"><summary><span>${esc(title(x)||x.id)}</span><small>${labels[groups.indexOf(x.domain)]||''}</small></summary><p>${esc(body(x))}</p><small>${esc(x.id)} ${(x.sources||[]).map((u,i)=>'<a rel="noopener" target="_blank" href="'+esc(u)+'">['+(i+1)+']</a>').join(' ')}</small></details>`).join('')||t('没有找到相关内容，试试其他关键词。','No results. Try another keyword.')
  const total=Math.ceil(all.length/12)
  $('#pages').innerHTML=total>1?`<button ${page?'':'disabled'}>${t('上一页','Previous')}</button><span>${page+1} / ${total}</span><button ${page+1<total?'':'disabled'}>${t('下一页','Next')}</button>`:''
  $('#pages').querySelectorAll('button').forEach((button,i)=>button.onclick=()=>show(page+(i?1:-1)))
  modal.scrollTop=0
 }
 document.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{group=+b.dataset.group;show()})
 $('#lookup').onsubmit=e=>{e.preventDefault();show()}
 $('#lookup').q.oninput=e=>{if(!e.target.value)show()}
 const box=$('#lookup');show();if(!shelf.rows.length)shelf.load().then(()=>{if(box.isConnected)show(page)})
}
function proof(o,opened=false){
 const ids=[...new Set(o.refs||[])].filter(id=>by[id])
 return '<details class="proof" '+(opened?'open':'')+'><summary>'+t('为什么这么判断？','Why this reading?')+'</summary>'+
 [[t('实际依据','What this is based on'),o.facts],[t('为什么看这些','Why these matter'),o.why],[t('判断边界','Limits'),[o.caution]]].map(([key,values])=>values?.length?'<h4>'+key+'</h4><ul>'+values.filter(Boolean).map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul>':'').join('')+
 (ids.length?'<h4>'+t('核对知识条目','Sources')+'</h4>'+ids.map(id=>{let x=by[id];return '<details><summary>'+esc(title(x)||id)+' <small>'+id+'</small></summary><p>'+esc(body(x))+'</p><small>'+esc((x.refs||[]).join(' · '))+'</small></details>'}).join(''):'')+'</details>'
}
function overview(){
 const facts=mode===0?stage.draw.map(x=>x.label+' · '+x.word):mode===1?[stage.pillars.join(' · '),stage.clockNote+' '+(stage.sect==2?'00:00':'23:00')]:[stage.axes,t('热带黄道 · 整宫制','Tropical · Whole sign')+' · '+stage.rule]
 const why=t(['按抽取顺序、牌位与朝向读取对应牌义。','按立春换年、交节换月，再以日干对照藏干和十神。','从上升星座起排十二宫。用宫头星座找守护星，再按星体黄经查落宫。主要相位容许度为 6°。'],['Read each card in its original position and orientation.','Use Lichun, Jie boundaries and relationships to the day stem.','Whole signs start at the rising sign. Use signs for rulership and longitude for placement. Major aspects use a 6° orb.'])[mode]
 const refs=mode===0?stage.draw.map(x=>x.id):mode===1?[stage.dayId,stage.monthId,'bazi.044','bazi.045']:['astro.043','astro.044','astro.058','astro.042']
 return {facts,why:[why],refs,caution:t('解读用于自我探索，不能证明未来事件或他人的想法。','Symbols cannot prove what will happen or what someone else is thinking.')}
}
const topicLabels=()=>t(['出国','留学','移民','感情','婚姻','事业','财运','身心健康','学业','家庭','人际关系','个人成长'],['Going abroad','Study abroad','Immigration','Love','Marriage','Career','Money','Wellbeing','Academics','Family','Social life','Personal growth'])
const topicOrder=[3,4,5,6,0,1,2,7,8,9,10,11]
const topicList=['abroad','study','move','love','marriage','career','money',null,'academics','family','friends','growth']
function displayPart(x){
 const label=en?x.headlineEn:x.headline
 return '<section class="topic-answer"><h3>'+esc(label)+'</h3><p>'+esc(x.text)+'</p><p class="step">'+esc(x.steps[x.idx])+'</p>'+proof({...x,refs:[...x.refs,'guide.'+x.key+'.'+x.idx]},false)+'</section>'
}
function compatibleStep(q,key,n){
 const tag={abroad:[/派|公司|雇主|posting|employer|work|business/i,/游|出行|行程|旅行|trip|visit|travel/i],study:[/递交|材料|录取|文书|apply|forms|application|admi/i,/学费|费用|花费|钱|cost|afford|fees/i],move:[/签证|审批|居留|等待|visa|application|permit/i,/适应|支持|人脉|support|adapt|adjust/i],love:[/复合|分手|前任|重新开始|回头|ex\b|breakup|reconnect/i,/吵|分歧|矛盾|分手|分开|argu|fight/i],marriage:[/准备|婚前|合适|生活|ready|before/i,/离婚|破裂|分开|divorc|end/i],career:[/辞|跳|去留|换|quit|resign|change|new job/i,/面试|应聘|interview|application/i],money:[/基金|股票|彩票|交易|invest|trade|stock|profit/i,/共同|分摊|合租|share|split/i]}
 return tag[key][n-1].test(q)
}
function isBroad(q){return /运气|财运|运势|怎样|如何|怎么样|运好|luck|how is|how's/i.test(q)}
function isKnown(q,key){return by['topic.'+key+'.astro'].questions.some(l=>l.includes(q))}
let mix=null,editing=false
function openMix(){
 mode=3;stage=null;editing=false
 mix={mode:3,chat:[],active:[true,true,true],draft:'',date:new Date().toLocaleString(),birth:savedBirth()||undefined,hello:pickHeadline()}
 render()
}
// Run fn with the interface language of one message. An answer stays in the language of its question.
function inLang(l,fn){const keep=en;en=l??en;try{return fn()}finally{en=keep}}
// The drawn cards as pictures, with position and meaning.
function spreadHTML(d,slot){
 return '<section class="spread"><h3>'+t('你抽到的牌','Your cards')+'</h3><div>'+d.pick.map(({i,rev},j)=>'<figure><div class="face'+(rev?' rev':'')+'">'+face(i,slot+'-'+j)+'</div><figcaption><small>'+esc(d.draw[j].label.split(' · ')[0])+'</small><b>'+esc(d.draw[j].label.split(' · ')[1])+'</b><span>'+esc(d.draw[j].say)+'</span></figcaption></figure>').join('')+'</div>'+(d.draw.some(x=>x.about)?'<p class="positions">'+d.draw.filter(x=>x.about).map(x=>'<b>'+esc(x.label.split(' · ')[0])+'</b> '+esc(x.about)).join(t('；','; '))+t('。','.')+'</p>':'')+'</section>'
}
// The answer opens each reply, so show the question and the lines right below it.
function toLatest(){[...document.querySelectorAll('#chat .usr')].at(-1)?.scrollIntoView({block:'start'})}
function materialize(b,d){
 const prev={stage,context,section}
 try{
  section=0;context=[]
  const build=(m,data,fn)=>{
   if(!data)return null
   stage={...data,mode:m}
   stage.reportHTML=fn()
   return stage
  }
  const geo=b&&[b.lat,b.lon].every(v=>v!==''&&v!=null&&Number.isFinite(+v))
  return [build(0,d,tarot),build(1,b,bazi),build(2,geo?b:null,astro)]
 }finally{stage=prev.stage;context=prev.context;section=prev.section}
}
function mixPage(){
 const state=mix
 const b=state.birth,d=state.deck
 const cache=new Map()
 function charts(b,d){
  const id=en?'en':'zh';if(!cache.has(id))cache.set(id,new Map())
  const own=cache.get(id);if(!own.has(b))own.set(b,new Map())
  const map=own.get(b)
  if(!map.has(d))map.set(d,materialize(b,d))
  return map.get(d)
 }
 const src=charts(b,d)
 const labels=names()
 const currentKey=()=>state.chat.slice().reverse().find(x=>x.keys.length)?.keys||state.previous||detect(d?.q||'')
 
 // Why there is no AI answer on the public site, in words a visitor can use.
 const noAI=m=>!site||!m.why||m.why==='nothing'?'':{visitor:t('你今天的免费 AI 次数用完了，明天可以再来。先看看命盘里算出来的内容。','You have used today’s free AI answers. Come back tomorrow. Here is what your chart shows meanwhile.'),daily:t('今天全站的免费 AI 次数用完了，明天会恢复。先看看命盘里算出来的内容。','Today’s free AI answers for the whole site are used up and return tomorrow. Here is what your chart shows meanwhile.'),busy:t('问得有点快，等一分钟再试。','That was a little fast. Try again in a minute.'),network:t('没连上线上 AI，可能是网络不稳定。先看看命盘里算出来的内容。','Could not reach the online AI. Your connection may be unstable. Here is what your chart shows meanwhile.')}[m.why]||t('AI 这次没能写出合格的回答，可以换个说法再问一次。','The AI could not write a sound answer this time. Try asking it another way.')
 // Without a chart or cards the online AI has nothing to read, so offer both.
 const needsData=m=>site&&m.why==='nothing'&&!m.birth&&!m.wellness&&!smallTalk(m.q)&&m===state.chat.at(-1)?'<div class="standing first"><p>'+t('AI 要看着命盘或牌才能解读。选一样，就接着回答这个问题。','The AI reads from your chart or from cards. Pick one and it will answer this question.')+'</p><button type="button" data-fill>'+t('填出生资料','Add birth details')+'</button><button type="button" data-deal>'+t('抽牌来看','Draw cards')+'</button></div>':''
 const envNow=()=>({t,en,by,esc,proof,names:names(),labels:topicLabels(),keys:topicList})
 const written=m=>m.generated&&!m.waiting&&!m.loading&&!m.turning
 function transcript(){
  const shown=[]
  $('#chat').innerHTML=state.chat.map(m=>inLang(m.en,()=>{
   const env=envNow()
   const selected=charts(m.birth,m.deck).map((c,i)=>m.ids.includes(i)?c:null)
   // Chart facts come first. A follow-up on the same topic does not repeat them.
   const mark=JSON.stringify([m.keys,m.specific&&m.ids,m.birth?.ts]),stars=starQuestion(m.q)
   let facts=''
   if(!m.waiting&&!m.wellness&&m.birth&&(!m.cast||m.ids.length)&&(m.keys.length||stars.length)&&(stars.length||!shown.includes(mark))){
    const f=findings(m,m.specific?selected:charts(m.birth,m.deck),env);facts=showFindings(f,m,env);m.factRefs=f.refs;if(facts)shown.push(mark)
   }
   const ahead=!m.waiting&&!m.wellness&&!m.factOnly&&selected.some((c,i)=>i&&c)&&(facts||timing(m.q))?showForecast(forecast(m,selected,env),m,env):''
   const dealt=selected[0]&&!m.waiting&&!m.wellness&&(m.drawn||!shown.includes(m.deck))?spreadHTML(selected[0],shown.length+'-'+state.chat.indexOf(m)):''
   if(selected[0])shown.push(m.deck)
   const thrown=m.cast&&!m.waiting&&!m.wellness&&!shown.includes(m.cast)?castHTML(m.cast,m.keys,env):''
   if(m.cast)shown.push(m.cast)
   const text=m.holding?'<div class="standing first"><p>'+(m.about==='marriage'?t('先问一句：你现在结婚了吗？盘里看不出来，说清楚了才能讲到点子上。','One quick question first: are you married? The chart cannot show it, and the reading depends on it.'):t('先问一句：你现在人在哪？盘里看不出来，说清楚了才能讲到点子上。','One quick question first: where are you now? The chart cannot show it, and the reading depends on it.'))+'</p>'+choices(m.about,t).map(([k,v])=>'<button type="button" data-now="'+k+'">'+v+'</button>').join('')+'<button type="button" class="skip" data-now="ask">'+t('先不说，都讲讲','Skip, cover both')+'</button></div>':m.factOnly&&facts?proof({facts:[],refs:m.factRefs}):m.waiting?'<p role="status">'+t('等你填好出生资料，就开始解读…','Waiting for your birth details…')+'</p>':generated(m,env)||(noAI(m)?'<p class="hint">'+noAI(m)+'</p>'+(m===state.chat.at(-1)&&!['visitor','daily'].includes(m.why)?'<div class="standing"><button type="button" data-again>'+t('再试一次','Try again')+'</button></div>':''):'')+needsData(m)+(m.wellness?localReflection(m,env):'<small>'+(site?t('基础解读 · 预先写好的文字，不是 AI 写的','Basic reading · Prewritten, not by AI'):t('本地参考 · 未使用自由生成','General guidance · Not written by AI'))+'</small>'+(m.cast?castText(m.cast,m.keys,env):combine(m,selected,env)))
   return '<div class="bubble usr">'+esc(shownQ(m))+'</div>'+(m.asking?'<p class="hint turning" role="status">'+(m.want?'Translating into English…':'正在翻译成中文…')+'</p>':'')+'<div class="mixed-answer"><div class="signature">'+logo+'<b>'+t('灵犀','Souluna')+'</b></div>'+(m.about&&written(m)?'<div class="standing"><span>'+t('你现在的情况：','Where you are now:')+'</span>'+choices(m.about,t).map(([k,v])=>'<button type="button" data-now="'+k+'" aria-pressed="'+(m.now===k)+'">'+v+'</button>').join('')+(m.now==='ask'?'<small>'+t('选一下，会按你的情况重讲。','Pick one for a reading that fits.')+'</small>':'')+'</div>':'')+dealt+thrown+(m.factOnly?facts+text:((facts||dealt||ahead||thrown)?'<h3 class="together">'+t('结合你的问题看','Your reading')+'</h3>':'')+text+facts+ahead)+(canRate&&written(m)?'<div class="rate"></div>':'')+'</div>'
  })).join('')
  // Remember what the reader opened, because the chat is drawn again after every message.
  const groups=[...document.querySelectorAll('#chat .mixed-answer')]
  groups.forEach((g,i)=>{
   const m=state.chat[i];if(!m)return
   g.querySelectorAll('[data-now]').forEach(b=>b.onclick=()=>{
    if(state.busy||state.turning||!m.holding&&m.now===b.dataset.now)return
    m.now=(state.now??={})[m.about]=b.dataset.now;m.asked=true;m.holding=false
    // The old answer goes, the question keeps both languages.
    if(m.said)for(const k of Object.keys(m.said))m.said[k]={q:m.said[k].q}
    m.generated=null;run(m)
   })
   const on=(s,f)=>{const x=g.querySelector(s);if(x)x.onclick=()=>{if(!state.busy)f()}}
   on('[data-again]',()=>{m.why='';run(m)})
   on('[data-fill]',()=>{m.why='';m.waiting=m.pending=true;transcript();askBirth(m)})
   on('[data-deal]',()=>submit(shownQ(m),true))
   const bar=g.querySelector('.rate');if(bar)rate(bar,m,state,()=>ratingList(pop,{t,esc}))
   const past=g.querySelector('.forecast.past');if(past)lived(past,m,{t:(a,b)=>m.en?b:a,en:!!m.en})
   g.querySelectorAll('[data-fold]').forEach(d=>d.ontoggle=()=>{(m.open??={})[d.dataset.fold]=d.open})
   g.querySelectorAll('[data-cite]').forEach(b=>b.onclick=()=>{
    const box=g.querySelector('.refs'),row=box.querySelectorAll('li')[b.dataset.cite]
    box.open=true;row.scrollIntoView({block:'center'});box.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));row.classList.add('on')
   })
  })
 }
 const home=!state.chat.length
 main.innerHTML=`<article class="report combined ${home?'landing':'conversation'}">
 ${outdated?'<p class="outdated" role="status">'+t('灵犀更新了，但还在用旧程序回答。请双击“打开灵犀.command”换上新版，再刷新网页。','Souluna has been updated, but the old version is still answering. Double-click “打开灵犀.command” to switch, then refresh this page.')+'</p>':''}
 ${home?'':'<div class="chat-heading"><h1>'+t('与你的对话','Your conversation')+'</h1><button id="fresh" type="button">＋ '+t('新对话','New chat')+'</button></div>'}
 ${home?`<div class="welcome"><i>${t('心有灵犀·一点通','Ask Souluna')}</i>
 <h1>${headline(state.hello,userName(),en,esc)}</h1>
 <p>${t(...greeting)}</p></div>
 <aside class="moon-path" aria-hidden="true">${moonPath}</aside>`:''}
 <div class="follow">
 ${due().length?'<button type="button" id="dueBets">'+t('有 '+due().length+' 个赌约到期了，来看看谁赢了','A bet is due. See who won')+'</button>':''}
 <div id="chat" aria-live="polite"></div>
 <div class="composer"><form id="follow" class="row"><input aria-label="${t('提问','Question')}" name="q" required maxlength="500" value="${esc(state.draft)}" placeholder="${t('写下你想问的事…','Ask your question here…')}"><button class="primary" aria-label="Send">${icon('arrow')}</button></form>
 <div class="attachments"><button id="editMix" type="button" class="pill" aria-expanded="${editing}"><span aria-hidden="true">${editing?'−':'＋'}</span>${editing?t('收起资料','Close form'):b?t('修改出生资料','Edit birth details'):t('添加出生资料','Add birth details')}</button>
 <div class="draw-tool"><button id="mixDraw" class="pill">${icon('cards')}${d?t('重新抽牌','Redraw'):t('抽牌','Draw')}</button><button id="mixCast" type="button" class="pill">${icon('ba')}${t('起卦','Cast')}</button><button id="mixBet" type="button" class="pill">${icon('spark')}${t('对赌','Bet')}</button></div></div>
 </div>
 ${site?'<p class="hint notice">'+(creative?t('回答由线上 AI 书写。你的问题、上文和用到的命盘、牌面或卦象会发给 Cloudflare 的 AI，不含出生日期、时间和地点。灵犀不保存问答，除非你评价时勾选分享。请不要写姓名、证件号等隐私。','Answers are written by an online AI. Your question, earlier messages and the chart, card or casting results used are sent to Cloudflare’s AI, without your birth date, time or place. Souluna does not store them unless you choose to share one when you rate it. Please leave out names, ID numbers and other private details.'):unreachable?t('没连上线上 AI，可能是网络不稳定，刷新可以再试。现在的回答是预先写好的文字，命盘是按你的资料算的。','Could not reach the online AI. Your connection may be unstable, so refresh to try again. For now, answers use prewritten text, and charts are calculated from your details.'):t('线上版暂时没有 AI，回答是预先写好的文字。命盘、往回看和往后五年都是按你的资料算的。','The online version has no AI for now, so answers use prewritten text. Charts, past years and the next five years are calculated from your details.'))+'</p>':''}
 <div class="topics shortcuts">${topicOrder.map(i=>'<button data-mix-topic="'+i+'">'+topicLabels()[i]+'</button>').join('')}</div>
 </div><div class="more"><div id="birthHost"></div>
 ${b||d?`<details class="sessionData"><summary><b>${t('命盘与牌面','Charts and cards')}</b><span>${esc([b&&b.day+' · '+b.time+' · '+fullName(place(b.city),en),d&&d.pick.length+t(' 张牌',' cards')].filter(Boolean).join('　'))}</span></summary>
 ${[0,1,2].filter(i=>src[i]).map(i=>'<details><summary>'+labels[i]+'</summary><div id="full'+i+'">'+src[i].reportHTML+'</div></details>').join('')}</details>`:''}
 ${home&&!b&&!d?'':`<small>${t('同一问题沿用原牌，刷新页面会清空对话。','Follow-ups keep the same cards. Reloading clears the chat.')}</small>`}</div></article>`
 const form=$('#follow')
 if(!home)$('#fresh').onclick=()=>{openMix();window.scrollTo(0,0)}
 form.q.oninput=()=>state.draft=form.q.value
 form.querySelector('button').disabled=!!state.busy
 if(editing)birth()
 if(state.chat.at(-1)?.pending&&!editing)$('#editMix').classList.add('needed')
 $('#editMix').onclick=()=>{if(!editing&&b)profile={...b};else saveForm();editing=!editing;mixPage();if(editing)$('#birth').scrollIntoView({block:'nearest'})}
 if(src[2])$('#full2').onclick=e=>{
  const button=e.target.closest('[data-tab]')
  if(!button)return
  const old={stage,context,section}
  try{stage=src[2];context=[];section=+button.dataset.tab;$('#full2').innerHTML=astro()}
  finally{stage=old.stage;context=old.context;section=old.section}
 }
 $('#mixDraw').onclick=()=>{if(state.busy)return;if(editing)saveForm();const v=form.q.value.trim();openDraw(bareDraw(v)?'':v)}
 // Cards answer a question: the one being typed, the last one asked, or one we ask for now.
 function lastQ(){return !state.chat.length||state.chat.at(-1).waiting?'':shownQ(state.chat.at(-1))}
 function openDraw(typed=''){
  pop(t('抽牌','Draw cards'),'<form id="drawAsk"><label>'+t('你想问什么','Your question')+'<input name="q" required maxlength="500" value="'+esc(typed||lastQ())+'" placeholder="'+t('比如：我该不该换工作？','For example: should I change jobs?')+'"></label><label>'+t('抽几张','How many cards')+'<select name="kind">'+SPREADS.map(([k,,z,e])=>'<option value="'+k+'"'+(k===spread?' selected':'')+'>'+t(z,e)+'</option>').join('')+'</select></label><button class="primary">'+t('抽牌并解读','Draw my cards')+'</button></form><button type="button" id="drawToday" class="pill">'+t('没有具体问题，看看今天的提示','No question? Draw for today')+'</button>')
  const f=$('#drawAsk'),go=q=>{spread=f.elements.kind.value;modal.close();submit(q,true)}
  f.onsubmit=e=>{e.preventDefault();const v=f.q.value.trim();if(v)go(v)}
  $('#drawToday').onclick=()=>go(t('今天有什么要提醒我的？','What should I keep in mind today?'))
 }
 // One question, one of three methods. Numbers are optional and only used by the two that can read them.
 function openCast(kind='xlr',typed=''){
  const last=lastQ()
  pop(t('起卦','Cast a reading'),'<form id="castAsk"><fieldset class="methods"><legend>'+t('用哪种方法','Method')+'</legend>'+Object.keys(METHODS).map(k=>'<label><input type="radio" name="kind" value="'+k+'"'+(k===kind?' checked':'')+'><span>'+METHODS[k][+en]+'</span></label>').join('')+'</fieldset><p class="hint" id="castNote"></p><label>'+t('你想问什么','Your question')+'<input name="q" required maxlength="500" value="'+esc(typed||last)+'" placeholder="'+t('比如：这周面试顺不顺？','For example: how will my interview go this week?')+'"></label><label id="castNums">'+t('报数（可以不填，不填就按现在的时间）','Numbers (optional, otherwise the current time is used)')+'<input name="nums" inputmode="numeric" autocomplete="off"></label><div class="error" role="alert"></div><button class="primary">'+t('起卦并解读','Cast and read')+'</button></form>')
  const f=$('#castAsk'),kindOf=()=>f.elements.kind.value
  const show=()=>{const k=kindOf();$('#castNote').textContent=t(...METHODNOTE[k]);$('#castNums').hidden=k==='qm';f.nums.placeholder=k==='xlr'?t('三个数，比如 3 8 5','Three numbers, such as 3 8 5'):t('一到三个数，比如 3 8 5','One to three numbers, such as 3 8 5')}
  f.onchange=show;show()
  f.onsubmit=e=>{
   e.preventDefault();const k=kindOf(),raw=k==='qm'?'':f.nums.value.trim(),n=raw?(raw.match(/\d+/g)||[]).map(Number):null
   if(n&&(k==='xlr'?n.length!==3:!n.length||n.length>3)||n?.some(x=>x<1||x>999)){f.querySelector('.error').textContent=k==='xlr'?t('请填三个 1 到 999 的数，或者留空。','Enter three numbers from 1 to 999, or leave it empty.'):t('请填一到三个 1 到 999 的数，或者留空。','Enter one to three numbers from 1 to 999, or leave it empty.');return}
   const v=f.q.value.trim();if(!v)return
   modal.close();submit(v,false,newCast(k,n))
  }
 }
 $('#mixBet').onclick=()=>{if(state.busy)return;if(editing)saveForm();betBox.form(form.q.value.trim())}
 if($('#dueBets'))$('#dueBets').onclick=()=>betBox.list()
 $('#mixCast').onclick=()=>{if(state.busy)return;if(editing)saveForm();openCast('xlr',form.q.value.trim())}
 document.querySelectorAll('[data-mix-topic]').forEach(btn=>btn.onclick=()=>{
  if(state.busy)return
  const key=topicList[btn.dataset.mixTopic]
  form.q.value=(key?by['topic.'+key+'.astro']:wellbeing).questions[0][+en]
  form.requestSubmit()
 })
 async function run(msg){
  if(!creative)return
  // Ask before answering. An answer that guesses wrong here is no use to anyone.
  if(msg.now==='ask'&&!msg.asked&&state.now?.[msg.about]!=='ask'){msg.holding=true;transcript();toLatest();return}
  msg.loading=true;state.busy=true
  form.querySelector('button').disabled=true
  $('#editMix').disabled=$('#mixDraw').disabled=$('#mixCast').disabled=$('#mixBet').disabled=true
  transcript()
  try{await inLang(msg.en,()=>compose(state,msg,charts(msg.birth,msg.deck).map((v,i)=>msg.ids.includes(i)?v:null),envNow()))}
  catch(e){msg.generated=null;msg.why=['TypeError','TimeoutError','AbortError'].includes(e?.name)?'network':e?.message}
  finally{
   msg.loading=false;state.busy=false
   if(mix===state){
    if(form.isConnected){
     form.querySelector('button').disabled=false
     $('#editMix').disabled=$('#mixDraw').disabled=$('#mixCast').disabled=$('#mixBet').disabled=false
     transcript()
    }else mixPage()
    toLatest()
   }
  }
 }
 if(state.busy)$('#editMix').disabled=$('#mixDraw').disabled=$('#mixCast').disabled=$('#mixBet').disabled=true
 transcript()
 state.redraw=transcript
 turnAll()
 // After the language button: put earlier questions and answers into the new language, newest first, and keep both versions.
 async function turnAll(){
  if(!creative||state.turning)return
  state.turning=true
  const redraw=()=>{if(mix===state)state.redraw()}
  try{
   for(let m;m=state.chat.slice().reverse().find(m=>m.want!=null&&m.want!==m.en&&!m.stuck&&!m.loading&&!m.redo&&!m.holding);){
    const from=m.en,to=m.want,said=m.said??={},v=m.generated
    said[+from]={q:said[+from]?.q||m.q,generated:v,done:true}
    if(said[+to]?.done){m.en=to;m.generated=said[+to].generated;redraw();continue}
    try{
     const job=await inLang(to,()=>convert(m,charts(m.birth,m.deck).map((x,i)=>m.ids.includes(i)?x:null),envNow()))
     const q=said[+to]?.q||(m.asking=true,redraw(),await job.question());said[+to]={q};m.asking=false
     if(m.want!==to)continue
     m.en=to;m.turning=!!v;redraw()
     const answer=v&&await inLang(to,()=>job.answer(v))
     said[+to]={q,generated:answer,done:true};if(m.en===to)m.generated=answer
    }catch{if(m.want===to)m.stuck=true}
    finally{m.turning=m.asking=false;redraw()}
   }
  }finally{state.turning=false}
 }
 const retry=state.chat.at(-1)
 if(retry?.redo&&!state.busy){retry.redo=false;run(retry)}
 form.onsubmit=e=>{e.preventDefault();submit(form.q.value.trim())}
 // The spread chosen last is kept when it already has the number of cards asked for.
 function kindFor(n){return size(spread)===n||n===4?spread:String(n)}
 function submit(q,drawn=false,cast=null){
  if(!q||state.busy)return
  if(!drawn&&!cast&&wantsBet(q)){betBox.form(q);state.draft=form.q.value='';return}
  const named=drawn||cast?'':wantsCast(q)
  if(named&&bareCast(q)){openCast(named);state.draft=form.q.value='';return}
  const last=state.chat.at(-1),deal=drawCount(q),asked=!drawn&&!cast&&!named&&wantsDraw(q)
  if(asked&&bareDraw(q)){if(deal)spread=kindFor(deal);if(deal&&lastQ())submit(lastQ(),true);else{openDraw();state.draft=form.q.value=''}return}
  const kind=asked&&deal?kindFor(deal):spread
  if(asked)drawn=true
  if(!drawn&&!cast&&last&&/^(为什么|依据呢|怎么判断|why|how did you decide)[？?。!！ ]*$/i.test(q)){
   const group=$('#chat').lastElementChild
   group.querySelectorAll('.proof').forEach(x=>x.open=true);group.scrollIntoView();state.draft=form.q.value='';return
  }
  let wellness=wellbeingMode(q)
  const closed=['limit','danger','crisis'].includes(wellness)// Not a matter for cards or casting.
  if(closed){drawn=false;cast=null}else if(named)cast=newCast(named,numbersIn(q,named))
  if(drawn||cast)wellness=''
  const own=topicsFor(q,[])
  const reply=!drawn&&!cast&&isReply(q,last,own)&&!!wellness===!!last.wellness
  // A reply without its own topic keeps the chart evidence of the turn it answers.
  const inherit=reply&&!wellness&&!own.length&&!requested(q).length&&last.keys.length>0
  let keys=wellness||starQuestion(q).length&&!own.length?[]:inherit?last.keys:topicsFor(q,currentKey())
  if(creative&&!keys.length&&!wellness&&!drawn&&!starQuestion(q).length)keys=anyTopic(q)
  const method=wellness?{ids:[],kind:'wellbeing',specific:true,draw:false}:inherit?{ids:last.ids,kind:last.kind,specific:last.specific,draw:false}:plan(q,keys,last,d)
  // A follow-up stays with the cast it is about, unless it asks for the charts.
  if(reply&&last.cast&&!wellness&&!wantsChart(q)&&!requested(q).length)cast=last.cast
  if(creative&&!method.ids.length&&!method.specific&&!cast){
   if(last&&(reply||/^(那|再|如果|what if|then|so |and )/i.test(q)))method.ids=last.ids
   else method.ids=b?[2,1]:[]
  }
  if(cast)Object.assign(method,{ids:cast===last?.cast?last.ids:requested(q).filter(i=>i),specific:true,draw:false})
  else if(drawn){
   const pool=Array.from({length:78},(_,i)=>i)
   state.deck={q,tag:'',kind,pick:Array.from({length:size(kind)},()=>({i:pool.splice(Math.floor(Math.random()*pool.length),1)[0],rev:Math.random()<.5}))}
   Object.assign(method,{ids:[0,...(/命盘/.test(q)?[2,1]:requested(q).filter(i=>i))],specific:true,draw:false})
  }else if(wantsChart(q)&&!wellness&&!requested(q).length){
   Object.assign(method,{ids:[2,1],specific:false,draw:false})
  }else if((b||method.ids.some(i=>i))&&keys.length&&!wellness&&!requested(q).length&&(!method.specific||timing(q)))method.ids=[...new Set([...method.ids,2,1])]// Use both charts, also when the birth details are only about to be asked for.
  const {ids}=method
  const auto=method.draw&&(keys.length>0||/用.{0,3}塔罗|塔罗.{0,4}[看算占测]|(?:use|with|by) (?:the )?tarot|tarot reading/i.test(q))&&!/第[一二三四五1-5]张|(?:first|second|third|fourth|fifth) card/i.test(q)
  if(auto){
   const pool=Array.from({length:78},(_,i)=>i)
   state.deck={auto:true,q,tag:'',kind:spread,pick:Array.from({length:size(spread)},()=>({i:pool.splice(Math.floor(Math.random()*pool.length),1)[0],rev:Math.random()<.5}))}
  }
  const pending=!b&&ids.some(i=>i!==0)
  const actual=charts(b,state.deck)
  const primary=ids.map(i=>actual[i]).find(Boolean)
  const context=last&&/^(那|再|and |what about|how about|when|next year)/i.test(q)&&keys.some(k=>last.keys.includes(k))?last.q+' '+q:q
  const defaults=keys.map(k=>topicIndex(k,q)||(!detect(q).length&&last?.keys.includes(k)?last.defaults[last.keys.indexOf(k)]:0))
  const msg={q,context,keys,wellness,reply,...method,draw:auto,birth:b,deck:state.deck,pending,defaults,picks:[],a:'answer',drawn,cast,en:/[一-鿿]/.test(q)?false:/[a-z]{2}/i.test(q)?true:en}
  // Whether they are already abroad or married is not in the chart. Remember what they said, and offer a choice if they have not.
  const about=wellness||cast&&!method.ids.length?undefined:situationOf(keys)
  if(about){state.now??={};const now=saidSo(q,about);if(now)state.now[about]=now;msg.about=about;msg.now=state.now[about]||'ask'}
  state.chat.push(msg);state.draft=form.q.value=''
  if(!history.includes(state))history.unshift(state)
  if(editing)saveForm()
  // Ask once per chat, and again only when the question names the chart itself.
  msg.waiting=pending&&(!state.skipped||requested(q).some(i=>i!==0)||starQuestion(q).length>0)
  msg.factOnly=!keys.length&&starQuestion(q).length>0
  if(msg.waiting)editing=false
  msg.redo=!msg.waiting&&!(msg.factOnly&&b)&&creative&&!['limit','danger','crisis'].includes(wellness)
  mixPage()
  if(msg.waiting){askBirth(msg);return}
  toLatest()
 }
}

function render(){head();mixPage()}
const betBox=betUI({pop,modal,t,esc,isEn:()=>en,ready:()=>creative,ask:q=>{const f=$('#follow');f.q.value=q;f.requestSubmit()},topics:q=>detect(q),changed:()=>{saveForm();render()}})
openMix()
if(hasAI)fetch(api+'/status').then(r=>r.json()).then(r=>{model=r.model===true;localModel=r.local===true;creative=(localModel||site&&r.online===true)&&r.synthesis===true;canRate=(local||site)&&r.ratings===true;outdated=local&&creative&&(r.reading!==true||r.stale===true);if(model){saveForm();render()}}).catch(()=>{if(site){unreachable=true;saveForm();render()}})
