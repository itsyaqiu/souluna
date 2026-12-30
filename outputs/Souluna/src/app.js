import {greeting,account,label} from './account.js'
import {compose,generated} from './synthesis.js'
let creative=false
import {combine,plan,topicsFor,requested} from './mix.js'
import {isReply} from './context.js'
import {feedback} from './feedback.js'
import baseDB from './db.json'
import classics from './classics.json'
import {topicRows,detect,readTopic,topicIndex} from './reading.js'
import {wellbeing,wellbeingMode,localReflection} from './wellbeing.js'
const db=[...baseDB,...topicRows,wellbeing,...classics]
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
 $('footer').innerHTML=`<button id="library">${t('✧ 知识库','✧ Library')}</button><span>${t('仅供娱乐与自我探索','For reflection and entertainment')}</span><span>●　${creative?t('本机 AI · Gemma 4','Local AI · Gemma 4'):localModel?t('本机 AI','Local AI'):model?'AI + RAG':t('本地解读','Local reading')}</span>`
 $('#account').onclick=()=>account(t,logo)
 $('#lang').onclick=()=>{saveForm();en=!en;render()};$('#hist').onclick=hist;$('#library').onclick=library
}
const names=()=>t(['塔罗占卜','八字命盘','西洋星盘','问灵犀'],['Tarot','BaZi','Astrology','Ask Souluna'])
let context=[]
const use=x=>{if(x&&!context.includes(x))context.push(x);return x}
function info(x,heading,open=false){if(!x)return '';use(x);return `<details ${open?'open':''}><summary>${esc(heading||title(x)||x.id)}</summary><p>${esc(body(x))}</p><small>${x.id}</small></details>`}
function face(idx,slot){
 const x=cards[idx],suit=Math.floor((idx-22)/14),r=(idx-22)%14,mark=idx<22?['✧','∞','☽','♀','♔','⚿','♡','✵','♌','☼','☸','⚖','▽','✝','⚗','♑','ϟ','✯','☾','☀','♎','◎'][idx]:['⚚','♧','⚔','⛤'][suit]
 let label=idx<22?String(idx):['A','2','3','4','5','6','7','8','9','10','P','N','Q','K'][r]
 return art((idx+1)%3,'z'+slot).replace('</svg>',`<circle cx="90" cy="150" r="53" fill="#14286e"/><circle cx="90" cy="150" r="49" stroke-dasharray="1 3"/><g fill="#ffdc98" stroke="none" text-anchor="middle" font-family="Georgia,serif"><text x="90" y="166" font-size="50">${mark}︎</text><text x="90" y="91" font-size="18">${label}</text><rect x="16" y="207" width="148" height="35" rx="5" fill="#201733"/><text x="90" y="229" font-size="14">${x.title_en}</text></g></svg>`)
}
function tarot(){
 let labels=({1:t(['启示'],['Focus']),2:t(['阻碍','资源'],['Obstacle','Resource']),3:t(['现状','阻碍','建议'],['Situation','Obstacle','Advice']),5:t(['核心','A 机会','A 成本','B 机会','B 成本'],['Need','A gain','A cost','B gain','B cost'])})[stage.pick.length]
 let people=stage.pick.map(({i,rev},j)=>{let x=use(cards[i]),f=use(by['tarot.'+stage.tag+'.'+String(i+1).padStart(2,'0')]);return {x,rev,name:title(x),word:x[(rev?'reversed':'upright')+(en?'_en':'')],focus:f?.[en?'focus_en':'focus'],pos:labels[j]}})
 let text=people.map(({name,word,focus,pos,x,rev},j)=>`<div class="item"><h3>${pos} · ${name}</h3><p>${t(['启示','现状','核心'].includes(pos)?'可以从「'+word+'」理解当下。':pos==='阻碍'?'留意「'+word+'」在什么情况下会成为阻力。':pos==='建议'?'围绕「'+word+'」试着做一个小调整。':'这张牌提示你关注「'+word+'」。',pos==='Obstacle'?'Consider when '+word+' could get in the way.':pos==='Advice'?'Try a small adjustment around '+word+'.':'Explore '+word+'.')} ${focus?t('结合你的问题，重点看看'+focus+'。','Pay attention to '+focus+'.'):''}${t(x.text.split('追问')[1],x.text_en.split('Ask: ')[1])}</p></div>`).join('')
 stage.draw=people.map(({pos,name,rev,word,x})=>({label:pos+' · '+name+' '+(rev?t('逆位','reversed'):t('正位','upright')),word,id:x.id}))
 let pair=people.length===2?by['tarot.pair.'+stage.pick.map(p=>String(p.i+1).padStart(2,'0')).sort().join('.')]:null
 return `<p>${esc(stage.q)}</p><div class="results" style="flex-wrap:wrap">${people.map(({name,rev,pos},i)=>`<div class="block" style="min-width:73px"><small>${pos}</small><div style="transform:rotate(${rev?180:0}deg)">${face(stage.pick[i].i,i)}</div><b>${name}</b>${rev?t('逆位','Reversed'):t('正位','Upright')}</div>`).join('')}</div>`+text+info(pair,t('查看双牌联读','Pair reading'))
}
const cities=[
['北京','Beijing','Asia/Shanghai',39.904,116.407],['上海','Shanghai','Asia/Shanghai',31.23,121.47],['广州','Guangzhou','Asia/Shanghai',23.13,113.26],['深圳','Shenzhen','Asia/Shanghai',22.54,114.06],['成都','Chengdu','Asia/Shanghai',30.57,104.07],['重庆','Chongqing','Asia/Shanghai',29.56,106.55],['杭州','Hangzhou','Asia/Shanghai',30.27,120.15],['南京','Nanjing','Asia/Shanghai',32.06,118.8],['武汉','Wuhan','Asia/Shanghai',30.59,114.3],['西安','Xi’an','Asia/Shanghai',34.34,108.94],['香港','Hong Kong','Asia/Hong_Kong',22.32,114.17],['台北','Taipei','Asia/Taipei',25.03,121.57],['新加坡','Singapore','Asia/Singapore',1.35,103.82],['吉隆坡','Kuala Lumpur','Asia/Kuala_Lumpur',3.14,101.69],['东京','Tokyo','Asia/Tokyo',35.68,139.69],['伦敦','London','Europe/London',51.507,-.128],['纽约','New York','America/New_York',40.71,-74.01],['旧金山','San Francisco','America/Los_Angeles',37.77,-122.42],['洛杉矶','Los Angeles','America/Los_Angeles',34.05,-118.24],['多伦多','Toronto','America/Toronto',43.65,-79.38],['温哥华','Vancouver','America/Vancouver',49.28,-123.12],['悉尼','Sydney','Australia/Sydney',-33.87,151.21],['自定义','Custom','Asia/Shanghai',0,0]]
function localTimes(day,time,zone){
 const format=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})
 function wall(ts){let x=Object.fromEntries(format.formatToParts(ts).map(o=>[o.type,o.value]));return Date.UTC(x.year,x.month-1,x.day,x.hour,x.minute,x.second)}
 let z=Date.parse(day+'T'+time+'Z')
 return [...new Set([-86400000,0,86400000].map(i=>2*z+i-wall(z+i)))].filter(ts=>wall(ts)===z).sort((a,b)=>a-b)
}
function saveForm(){if($('#birth'))profile=Object.fromEntries(new FormData($('#birth')))}
function birth(){
 const bz=mode===1
 $('#birthHost').innerHTML=`<form id="birth" class="form"><div class="fields">
 <label>${t('出生日期 · 公历','Birth date')}<input required type="date" min="1901-01-02" max="2099-12-31" name="day"></label>
 <label>${t('出生时间 · 当地钟表','Local clock time')}<input required type="time" name="time"></label>
 <label class="wide">${t('出生城市','Birthplace')}<select name="city">${cities.map(([a,b],i)=>'<option value="'+i+'">'+t(a,b)+'</option>').join('')}</select></label>
 <label class="wide">${t('历史时区','IANA time zone')}<input required name="zone" value="Asia/Shanghai" list="zones"><datalist id="zones">${(Intl.supportedValuesOf?.('timeZone')||[]).map(z=>'<option>'+z+'</option>').join('')}</datalist></label>
 ${bz?`<label>${t('换日规则','Day rollover')}<select name="sect"><option value="2">00:00</option><option value="1">23:00</option></select></label><label>${t('大运参数','Luck pillars')}<select name="sex"><option value="">${t('暂不计算','Skip')}</option><option value="1">${t('男命','Male')}</option><option value="0">${t('女命','Female')}</option></select></label>`:`<label>${t('纬度 · 北正南负','Latitude')}<input required type="number" min="-89.99" max="89.99" step="any" name="lat"></label><label>${t('经度 · 东正西负','Longitude')}<input required type="number" min="-180" max="180" step="any" name="lon"></label><label class="wide">${t('宫主星体系','Rulership')}<select name="rule"><option value="traditional">${t('传统守护星','Traditional')}</option><option value="modern">${t('现代守护星','Modern')}</option></select></label>`}
 ${mode===3?'<label>'+t('大运参数','Luck pillars')+'<select name="sex"><option value="">'+t('暂不计算','Skip')+'</option><option value="1">'+t('男命','Male')+'</option><option value="0">'+t('女命','Female')+'</option></select></label><label>'+t('八字换日','BaZi day rollover')+'<select name="sect"><option value="2">00:00</option><option value="1">23:00</option></select></label>':''}<div id="fold" class="wide"></div></div>
 <p class="hint">${bz?t('出生瞬间统一换算为北京时间 UTC+8，按立春换年、交节换月。未校正真太阳时。','Uses fixed UTC+8 for all four pillars, Lichun and Jie boundaries. No solar-time correction.'):t('星盘采用热带黄道整宫制，八字按 UTC+8 排盘。','Tropical whole signs for astrology. BaZi uses UTC+8.')}</p>
 <div class="error" role="alert"></div><button class="primary">${icon('spark')}${mode===3?t('生成双盘','Calculate both charts'):bz?t('生成八字命盘','Calculate pillars'):t('生成星盘','Calculate chart')}</button></form>`
 let form=$('#birth'),f=form.elements
 function changeCity(){const [,,zone,lat,lon]=cities[f.city.value];f.zone.value=zone;if(!bz){f.lat.value=lat;f.lon.value=lon}if(+f.city.value===cities.length-1){f.zone.value='';if(!bz)f.lat.value=f.lon.value=''}}
 if(profile.city)f.city.value=profile.city;changeCity()
 for(let k in profile)if(f[k])f[k].value=profile[k]
 f.city.onchange=changeCity
 form.oninput=e=>{if(e.target.name==='which')return;$('#birth .error').textContent='';$('#fold').innerHTML=''}
 form.onsubmit=e=>{e.preventDefault();let p=Object.fromEntries(new FormData(form))
 try{const times=localTimes(p.day,p.time,p.zone)
 if(!times.length)throw Error(t('此时间因时钟跳转不存在，请核对时间。','Skipped local time. Check the recorded time.'))
 if(times.length===2&&!p.which){$('#fold').innerHTML='<label>'+t('这个时间出现两次，请选择对应的 UTC 时刻','Two possible instants. Select UTC time')+'<select name="which" required><option value="">—</option>'+times.map((ts,i)=>'<option value="'+i+'">'+new Date(ts).toISOString()+'</option>').join('')+'</select></label>';return}
 profile={...p};delete profile.which
 const values={...p,ts:times[+p.which||0]}
 if(mode===3){
  const prior=mix.birth
  if(prior&&(prior.ts!==values.ts||prior.city!==values.city||prior.lat!=values.lat||prior.lon!=values.lon)){
   mix={mode:3,chat:[],date:new Date().toLocaleString(),active:[true,true,true],draft:mix.draft}
  }
  mix.birth=values
  const pending=mix.chat.at(-1)
  if(pending?.pending){pending.birth=values;pending.pending=false;pending.generated=null;pending.redo=true}
  if(!history.includes(mix))history.unshift(mix)
  editing=false;render();$('#chat').lastElementChild?.scrollIntoView({block:'nearest'});return
 }
 finish(values)
 }catch(e){$('#birth .error').textContent=e instanceof RangeError?t('请检查时区名称','Check the time zone identifier.'):e.message}}
}
const pad=i=>String(i).padStart(3,'0'),gans='甲乙丙丁戊己庚辛壬癸',branches='子丑寅卯辰巳午未申酉戌亥',gods='比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印'.split(' ')
const pinyin=s=>[...s].map(v=>gans.includes(v)?'Jia Yi Bing Ding Wu Ji Geng Xin Ren Gui'.split(' ')[gans.indexOf(v)]:'Zi Chou Yin Mao Chen Si Wu Wei Shen You Xu Hai'.split(' ')[branches.indexOf(v)]).join(' ')
const fmt8=ts=>new Date(ts+28800000).toISOString().slice(0,19).replace('T',' ')
function solar(ts){return Solar.fromYmdHms(...fmt8(ts).split(/[- :]/).map(Number)).getLunar().getEightChar()}
function bazi(){
 let c=solar(stage.ts);c.setSect(+stage.sect)
 let day=c.getDay(),month=c.getMonth(),id='bazi.',r=gans.indexOf(day[0]),m=db.find(x=>x.day_stem===day[0]&&x.month_branch===month[1])
 let god=v=>v==='日主'?t('日主','Day Master'):en?title(by[id+pad(23+gods.indexOf(v))]):v
 let blocks=['Year','Month','Day','Time'].map((s,i)=>{let v=c['get'+s]();return `<div class="block"><small>${t('年月日时'[i]+'柱',['Year','Month','Day','Hour'][i])}</small><b>${v[0]}<br>${v[1]}</b>${en?pinyin(v)+'<br>':''}${god(c['get'+s+'ShiShenGan']())}<br><small>${t('藏 ','Hidden ')}${c['get'+s+'HideGan']().map(z=>en?pinyin(z):z).join(' ')}</small></div>`}).join('')
 let near=db.filter(x=>x.term&&x.stamp.slice(0,4)===fmt8(stage.ts).slice(0,4)).sort((a,b)=>Math.abs(stage.ts-Date.parse(a.stamp.replace(' ','T')+'+08:00'))-Math.abs(stage.ts-Date.parse(b.stamp.replace(' ','T')+'+08:00')))[0]
 let warn=Math.abs(stage.ts-Date.parse(near.stamp.replace(' ','T')+'+08:00'))<180000
 stage.pillars=['Year','Month','Day','Time'].map(k=>c['get'+k]())
 stage.monthId=m.id;stage.dayId=db.find(x=>x.day_pillar===day).id
 stage.near=warn?[near.text,near.text_en]:null
 stage.gods=[]
 for(const [p,k] of ['Year','Month','Day','Time'].entries()){
 const stems=[stage.pillars[p][0],...c['get'+k+'HideGan']()]
 stems.forEach((stem,j)=>{if(!j&&p===2)return;const u=gans.indexOf(stem)
 stage.gods.push({p,hidden:j>0,stem,index:((Math.floor(u/2)-Math.floor(r/2)+5)%5)*2+(u+r)%2})})
 }
 let yun=stage.sex!==''?'<h3>'+t('大运 · 起始年','Decade pillars · start year')+'</h3><div class="four">'+c.getYun(+stage.sex,2).getDaYun(9).slice(1).map(x=>'<div class="block">'+x.getGanZhi()+'<br><small>'+x.getStartYear()+'</small></div>').join('')+'</div>':''
 return `<p class="meta">UTC+8 · ${fmt8(stage.ts)} · ${t('换日','Rollover')} ${stage.sect==2?'00:00':'23:00'}</p>${warn?'<p class="error">'+t('靠近交节，请核对出生秒数，年柱或月柱可能不同。','Near a boundary. Check birth seconds and alternate pillars.')+'</p>':''}<div class="four">${blocks}</div>${yun}`+info(by[id+pad(r+1)],t('日主 · ','Day Master · ')+title(by[id+pad(r+1)]),true)+info(m,null,true)+info(db.find(x=>x.day_pillar===day))+info(by[id+pad(33+r)])+info(near,t('最近交节 · 算法对照','Nearest Jie · cross-check'),warn)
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
 pop(t('历史记录','History'),'<p class="hint">'+t('仅本次页面会话保留，刷新即清除。','Kept for this session only. Reload to clear.')+'</p>'+history.map((x,i)=>`<button data-history="${i}" class="history">${names()[x.mode]} · ${esc(x.chat?.at(-1)?.q||x.birth?.day||t('抽牌','Card draw'))}<br><small>${x.date}</small></button>`).join('')+(history.length?'<button class="pill" id="clear">'+t('清空记录','Clear history')+'</button>':''))
 document.querySelectorAll('[data-history]').forEach(x=>x.onclick=()=>{stage=history[+x.dataset.history];mode=stage.mode;if(mode===3){mix=stage;stage=null;editing=false}section=0;modal.close();render()})
 if($('#clear'))$('#clear').onclick=()=>{history=[];stage=null;mix=null;editing=false;profile={};modal.close();openMix()}
}
function library(){
 const groups=['','tarot','bazi','astro','dialogue']
 const labels=t(['全部','塔罗','八字','星盘','问答'],['All','Tarot','BaZi','Astrology','Q&A'])
 pop(t('双语知识库','Bilingual library'),`<form class="row" id="lookup"><input name="q" type="search" aria-label="${t('搜索知识库','Search library')}" placeholder="${t('搜索牌名、十神、宫主星…','Search cards, Ten Gods, house rulers…')}"><button class="primary">${t('查询','Search')}</button></form><div class="shelves">${labels.map((l,i)=>'<button data-group="'+i+'">'+l+'</button>').join('')}</div><p id="library-count" role="status"></p><div id="matches"></div><div id="pages"></div>`)
 let group=0,page=0
 function show(next=0){
  page=next
  const v=$('#lookup').q.value.trim(),domain=groups[group]
  const entries=db.filter(x=>!domain||x.domain===domain)
  const featured=topicOrder.map(i=>i===7?wellbeing:by['topic.'+topicList[i]+'.astro'])
  const all=v?find(v,domain,entries,entries.length):group?entries:featured
  page=Math.max(0,Math.min(page,Math.ceil(all.length/12)-1))
  const rows=all.slice(page*12,page*12+12)
  document.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.group===group))
  $('#library-count').textContent=v?t('相关条目 · '+all.length,all.length+' matches'):t((group?'分类浏览':'精选专题')+'　·　共 '+entries.length.toLocaleString('en-US')+' 条',(group?'Browse':'Featured topics')+' · '+entries.length.toLocaleString('en-US')+' entries')
  $('#matches').innerHTML=rows.map(x=>`<details class="entry"><summary><span>${esc(title(x)||x.id)}</span><small>${labels[groups.indexOf(x.domain)]||''}</small></summary><p>${esc(body(x))}</p><small>${esc(x.id)} ${(x.sources||[]).map((u,i)=>'<a rel="noopener" target="_blank" href="'+esc(u)+'">['+(i+1)+']</a>').join(' ')}</small></details>`).join('')||t('没有找到相关内容，试试其他关键词。','No results. Try another keyword.')
  const total=Math.ceil(all.length/12)
  $('#pages').innerHTML=total>1?`<button ${page?'':'disabled'}>${t('上一页','Previous')}</button><span>${page+1} / ${total}</span><button ${page+1<total?'':'disabled'}>${t('下一页','Next')}</button>`:''
  $('#pages').querySelectorAll('button').forEach((button,i)=>button.onclick=()=>show(page+(i?1:-1)))
  modal.scrollTop=0
 }
 document.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{group=+b.dataset.group;show()})
 $('#lookup').onsubmit=e=>{e.preventDefault();show()}
 $('#lookup').q.oninput=e=>{if(!e.target.value)show()}
 show()
}
function proof(o,opened=false){
 const ids=[...new Set(o.refs||[])].filter(id=>by[id])
 return '<details class="proof" '+(opened?'open':'')+'><summary>'+t('为什么这么判断？','Why this reading?')+'</summary>'+
 [[t('实际依据','What was used'),o.facts],[t('为什么看这些','How this relates'),o.why],[t('判断边界','Limits'),[o.caution]]].map(([key,values])=>values?.length?'<h4>'+key+'</h4><ul>'+values.filter(Boolean).map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul>':'').join('')+
 (ids.length?'<h4>'+t('核对知识条目','Check the sources')+'</h4>'+ids.map(id=>{let x=by[id];return '<details><summary>'+esc(title(x)||id)+' <small>'+id+'</small></summary><p>'+esc(body(x))+'</p><small>'+esc((x.refs||[]).join(' · '))+'</small></details>'}).join(''):'')+'</details>'
}
function overview(){
 const facts=mode===0?stage.draw.map(x=>x.label+' · '+x.word):mode===1?[stage.pillars.join(' · '),'UTC+8 · '+(stage.sect==2?'00:00':'23:00')]:[stage.axes,t('热带黄道 · 整宫制','Tropical · Whole sign')+' · '+stage.rule]
 const why=t(['按抽取顺序、牌位与朝向读取对应牌义。','按立春换年、交节换月，再以日干对照藏干和十神。','从上升星座起排十二宫。用宫头星座找守护星，再按星体黄经查落宫。主要相位容许度为 6°。'],['Read each card in its original position and orientation.','Use Lichun, Jie boundaries and relationships to the day stem.','Whole signs start at the rising sign. Use signs for rulership and longitude for placement. Major aspects use a 6° orb.'])[mode]
 const refs=mode===0?stage.draw.map(x=>x.id):mode===1?[stage.dayId,stage.monthId,'bazi.044','bazi.045']:['astro.043','astro.044','astro.058','astro.042']
 return {facts,why:[why],refs,caution:t('解读用于自我探索，不能证明未来事件或他人的想法。','Symbolism cannot establish future events or another person’s thoughts.')}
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
 mix={mode:3,chat:[],active:[true,true,true],draft:'',date:new Date().toLocaleString()}
 render()
}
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
  if(!cache.has(b))cache.set(b,new Map())
  const map=cache.get(b)
  if(!map.has(d))map.set(d,materialize(b,d))
  return map.get(d)
 }
 const src=charts(b,d)
 const labels=names()
 const currentKey=()=>state.chat.slice().reverse().find(x=>x.keys.length)?.keys||state.previous||detect(d?.q||'')
 
 const env={t,en,by,esc,proof,names:labels,labels:topicLabels(),keys:topicList}
 function transcript(){
  $('#chat').innerHTML=state.chat.map(m=>{
   const selected=charts(m.birth,m.deck).map((c,i)=>m.ids.includes(i)?c:null)
   const text=generated(m,env)||(m.wellness?localReflection(m,env):'<small>'+t('本地参考 · 未使用自由生成','Local guidance · No model generation')+'</small>'+combine(m,selected,env))
   return '<div class="bubble usr">'+esc(m.q)+'</div><div class="mixed-answer"><div class="signature">'+logo+'<b>'+t('灵犀','Souluna')+'</b></div>'+text+'</div>'
  }).join('')
  feedback(state,en)
 }
 const home=!state.chat.length
 main.innerHTML=`<article class="report combined ${home?'landing':'conversation'}">
 ${home?'':'<div class="chat-heading"><h1>'+t('与你的对话','Your conversation')+'</h1><button id="fresh" type="button">＋ '+t('新对话','New chat')+'</button></div>'}
 ${home?`<div class="welcome"><i>Ask Souluna</i>
 <h1>${t('你的下一步，<br>想往<span>哪里</span>走<em>？</em>','Where will you<br>go <span>next</span><em>?</em>')}</h1>
 <p>${t(...greeting)}</p></div>
 <aside class="moon-path" aria-hidden="true">${moonPath}</aside>`:''}
 <div class="follow">
 <div id="chat" aria-live="polite"></div><details id="review"></details>
 <div class="composer"><form id="follow" class="row"><input aria-label="${t('提问','Question')}" name="q" required maxlength="500" value="${esc(state.draft)}" placeholder="${t('写下你想问的事…','Ask your question here…')}"><button class="primary" aria-label="Send">${icon('arrow')}</button></form>
 <div class="attachments"><button id="editMix" type="button" class="pill" aria-expanded="${editing}"><span aria-hidden="true">${editing?'−':'＋'}</span>${editing?t('收起资料','Close form'):b?t('修改出生资料','Edit birth details'):t('添加出生资料','Add birth details')}</button>
 <div class="draw-tool"><select id="spread" aria-label="${t('牌阵','Spread')}">${[1,2,3,5].map(n=>'<option value="'+n+'" '+(+spread===n?'selected':'')+'>'+t(n+' 张',n===1?'1 card':n+' cards')+'</option>').join('')}</select><button id="mixDraw" class="pill">${icon('cards')}${d?t('重新抽牌','Redraw'):t('抽牌','Draw')}</button></div></div>
 </div>
 <div class="topics shortcuts">${topicOrder.map(i=>'<button data-mix-topic="'+i+'">'+topicLabels()[i]+'</button>').join('')}</div>
 </div><div class="more"><div id="birthHost"></div>
 ${b||d?`<details class="sessionData"><summary><b>${t('命盘与牌面','Charts and cards')}</b><span>${esc([b&&b.day+' · '+b.time+' · '+cities[b.city][+en],d&&d.pick.length+t(' 张牌',' cards')].filter(Boolean).join('　'))}</span></summary>
 ${[0,1,2].filter(i=>src[i]).map(i=>'<details><summary>'+labels[i]+'</summary><div id="full'+i+'">'+src[i].reportHTML+'</div></details>').join('')}</details>`:''}
 ${home&&!b&&!d?'':`<small>${t('同一问题沿用原牌，刷新页面会清空记录。','Follow-ups keep the same cards. Reloading clears the session.')}</small>`}</div></article>`
 const form=$('#follow')
 if(!home)$('#fresh').onclick=()=>{openMix();window.scrollTo(0,0)}
 form.q.oninput=()=>state.draft=form.q.value
 form.querySelector('button').disabled=!!state.busy
 if(editing)birth()
 if(state.chat.at(-1)?.pending&&!editing)$('#editMix').classList.add('needed')
 $('#editMix').onclick=()=>{if(!editing&&b)profile={...b};else saveForm();editing=!editing;mixPage();if(editing)$('#birth').scrollIntoView({block:'nearest'})}
 $('#spread').onchange=e=>spread=e.target.value
 if(src[2])$('#full2').onclick=e=>{
  const button=e.target.closest('[data-tab]')
  if(!button)return
  const old={stage,context,section}
  try{stage=src[2];context=[];section=+button.dataset.tab;$('#full2').innerHTML=astro()}
  finally{stage=old.stage;context=old.context;section=old.section}
 }
 $('#mixDraw').onclick=()=>{
  const pool=Array.from({length:78},(_,i)=>i)
  if(editing)saveForm()
  const pick=Array.from({length:+spread},()=>({i:pool.splice(Math.floor(Math.random()*pool.length),1)[0],rev:Math.random()<.5}))
  state.deck={pick,q:state.draft,tag:''}
  if(!history.includes(state))history.unshift(state)
  mixPage()
  const panel=$('.sessionData');panel.open=true;panel.querySelector('details').open=true;panel.scrollIntoView({block:'nearest'})
 }
 document.querySelectorAll('[data-mix-topic]').forEach(btn=>btn.onclick=()=>{
  if(state.busy)return
  const key=topicList[btn.dataset.mixTopic]
  form.q.value=(key?by['topic.'+key+'.astro']:wellbeing).questions[0][+en]
  form.requestSubmit()
 })
 async function run(msg){
  const selected=charts(msg.birth,msg.deck).map((v,i)=>msg.ids.includes(i)?v:null)
  if(!creative)return
  msg.loading=true;state.busy=true
  form.querySelector('button').disabled=true
  $('#editMix').disabled=$('#mixDraw').disabled=true
  transcript()
  try{await compose(state,msg,selected,env)}
  catch{msg.generated=null}
  finally{
   msg.loading=false;state.busy=false
   if(mix===state){
    if(form.isConnected){
     form.querySelector('button').disabled=false
     $('#editMix').disabled=$('#mixDraw').disabled=false
     transcript()
    }else mixPage()
    $('#chat').lastElementChild?.scrollIntoView({block:'nearest'})
   }
  }
 }
 if(state.busy)$('#editMix').disabled=$('#mixDraw').disabled=true
 transcript()
 const retry=state.chat.at(-1)
 if(retry?.redo&&!state.busy){retry.redo=false;run(retry)}
 form.onsubmit=async e=>{
  e.preventDefault()
  const q=form.q.value.trim()
  if(!q||state.busy)return
  const last=state.chat.at(-1)
  if(last&&/^(为什么|依据呢|怎么判断|why|how did you decide)[？?。!！ ]*$/i.test(q)){
   const group=$('#chat').lastElementChild
   group.querySelectorAll('.proof').forEach(x=>x.open=true);group.scrollIntoView();state.draft=form.q.value='';return
  }
  const wellness=wellbeingMode(q)
  const own=topicsFor(q,[])
  const reply=isReply(q,last,own)&&!!wellness===!!last.wellness
  // A reply without its own topic keeps the chart evidence of the turn it answers.
  const inherit=reply&&!wellness&&!own.length&&!requested(q).length&&last.keys.length>0
  const keys=wellness?[]:inherit?last.keys:topicsFor(q,currentKey())
  const method=wellness?{ids:[],kind:'wellbeing',specific:true,draw:false}:inherit?{ids:last.ids,kind:last.kind,specific:last.specific,draw:false}:plan(q,keys,last,d)
  if(creative&&!method.ids.length&&!method.specific){
   if(last&&/^(那|再|如果|what if|then|so |and )/i.test(q))method.ids=last.ids
   else method.ids=[...(b?[2,1]:[]),...(state.deck&&!state.deck.auto?[0]:[])]
  }
  const {ids}=method
  const auto=method.draw&&keys.length>0&&!/第[一二三四五1-5]张|(?:first|second|third|fourth|fifth) card/i.test(q)
  if(auto){
   const pool=Array.from({length:78},(_,i)=>i)
   state.deck={auto:true,q,tag:'',pick:Array.from({length:+spread},()=>({i:pool.splice(Math.floor(Math.random()*pool.length),1)[0],rev:Math.random()<.5}))}
  }
  const pending=!b&&ids.some(i=>i!==0)
  const actual=charts(b,state.deck)
  const primary=ids.map(i=>actual[i]).find(Boolean)
  const context=last&&/^(那|再|and |what about|how about|when|next year)/i.test(q)&&keys.some(k=>last.keys.includes(k))?last.q+' '+q:q
  const defaults=keys.map(k=>topicIndex(k,q)||(!detect(q).length&&last?.keys.includes(k)?last.defaults[last.keys.indexOf(k)]:0))
  const msg={q,context,keys,wellness,reply,...method,draw:auto,birth:b,deck:state.deck,pending,defaults,picks:[],a:'answer'}
  state.chat.push(msg);state.draft=form.q.value=''
  if(!history.includes(state))history.unshift(state)
  if(editing)saveForm()
  msg.redo=creative&&wellness!=='limit'
  mixPage()
  $('#chat').lastElementChild.scrollIntoView({block:'nearest'})
 }
}

function render(){head();mixPage()}
openMix()
if(location.protocol==='http:'&&location.hostname==='127.0.0.1')fetch('/status').then(r=>r.json()).then(r=>{model=r.model===true;localModel=r.local===true;creative=localModel&&r.synthesis===true;if(model){saveForm();render()}}).catch(()=>{})
