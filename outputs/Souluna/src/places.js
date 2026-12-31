// Where someone was born: country, then province or state, then city. Each choice gives a time zone and coordinates.
// Lines in the lists are name|spelling|lat|lon for China and name|lat|lon|zone|Chinese name|thousands of people for everywhere else.
import cn from './china.json'
import us from './usa.json'
import world from './world.json'
export const lands=[['cn','中国','China'],['us','美国','United States'],...world.lands.map(([c,z,e])=>[c.toLowerCase(),z,e])]
// Hong Kong, Macau and Taiwan follow the provinces and carry their own time zones.
const china=[...cn.china,...cn.region]
// An id is a path such as cn/江苏/苏州市/昆山市 or us/CA/San Jose, so a longer list later does not move anyone's city.
const kept=new Map(),once=(k,f)=>kept.get(k)||(kept.set(k,f()),kept.get(k))
export const states=land=>land==='cn'?china.map(([z,e])=>[z,z,e]):land==='us'?us.states.map(([c,z,e])=>[c,z,e]).sort((a,b)=>a[2]<b[2]?-1:1):[]
const nation=land=>world.lands.find(x=>x[0].toLowerCase()===land)
const rows=(text,zones,at)=>text.split('\n').map(l=>{const [en,lat,lon,z,zh,big]=l.split('|');return {id:at+'/'+en,zh:zh||'',en,zone:zones[z],lat:+lat,lon:+lon,big:+big||0}})
export const cities=(land,state='')=>once(land+'/'+state,()=>{
 if(land==='us'){
  const s=us.states.find(x=>x[0]===state)
  return s?rows(s[3],us.zones,'us/'+state):[]
 }
 if(land!=='cn'){const n=nation(land);return n?rows(n[3],world.zones,land):[]}
 const s=china.find(x=>x[0]===state);if(!s)return []
 let above=null
 return s.at(-1).split('\n').map(l=>{
  const deep=l[0]==='>',[zh,en,lat,lon]=l.slice(+deep).split('|'),c={zh,en,zone:s.length>3?s[2]:'Asia/Shanghai',lat:+lat,lon:+lon,big:deep?0:1}
  if(deep){c.above=above;c.id=above.id+'/'+zh}else{c.id=land+'/'+state+'/'+zh;above=c}
  return c
 })
})
export function place(id){
 const [land,state]=String(id).split('/')
 return land==='custom'?{id:'custom',zh:'自定义',en:'Custom',zone:'',lat:'',lon:''}:cities(land,['cn','us'].includes(land)?state:'').find(c=>c.id===id)
}
// Birthdays saved before this list used a number. Coordinates once typed by hand (custom) still work but can no longer be chosen.
const old=['cn/北京/北京','cn/上海/上海','cn/广东/广州市','cn/广东/深圳市','cn/四川/成都市','cn/重庆/重庆','cn/浙江/杭州市','cn/江苏/南京市','cn/湖北/武汉市','cn/陕西/西安市','cn/香港/香港','cn/台湾/台北市','sg/Singapore','my/Kuala Lumpur','jp/Tokyo','gb/London','us/NY/New York City','us/CA/San Francisco','us/CA/Los Angeles','ca/Toronto','ca/Vancouver','au/Sydney','custom']
export const upgrade=id=>/^\d+$/.test(id)?old[id]:id
export const cityName=(c,en)=>en?c.en:c.zh?c.zh+(c.id.startsWith('cn/')?'':' '+c.en):c.en
const stateName=(id,en)=>{const [land,s]=id.split('/'),r=['cn','us'].includes(land)?states(land).find(x=>x[0]===s):lands.find(x=>x[0]===land);return r?r[en?2:1]:''}
export const fullName=(c,en)=>[cityName(c,en),c.above&&cityName(c.above,en),stateName(c.id,en)].filter((x,i,a)=>x&&a.indexOf(x)===i).join(' · ')
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\s'’.\-\u0300-\u036f]/g,'')
export function search(q,most=8){
 const zh=/[一-鿿]/.test(q),n=plain(q);if(!n||!zh&&n.length<2)return []
 const all=once('all',()=>lands.flatMap(([l])=>!['cn','us'].includes(l)?cities(l):states(l).flatMap(([s])=>cities(l,s))).map(c=>[c,plain(c.zh),plain(c.en)]))
 const found=[]
 for(const [c,a,b] of all){
  const s=zh?a:b,at=s.indexOf(n);if(at<0||!zh&&at>0&&n.length<4)continue
  const exact=s===n||zh&&s.replace(/[市县区旗州]$/,'')===n
  // Prefecture-level Chinese cities count as large, so 苏州 comes before a namesake county.
  found.push([(exact?4000:at===0?2000:0)+(c.above?0:c.id.startsWith('cn/')?1000:Math.min(c.big,1500)),c])
 }
 return found.sort((a,b)=>b[0]-a[0]||a[1].en.length-b[1].en.length).slice(0,most).map(x=>x[1])
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
// The three lists and the search box. `changed(place)` runs whenever the city changes.
export function picker(box,en,id,changed){
 const t=(a,b)=>en?b:a,opt=(v,s,on)=>'<option value="'+esc(v)+'"'+(on?' selected':'')+'>'+esc(s)+'</option>'
 box.innerHTML='<label class="wide">'+t('出生城市','City of birth')+'<input type="search" class="find" autocomplete="off" placeholder="'+t('输入城市名快速查找，或在下面选','Type a city name, or choose below')+'"></label><div class="wide hits" role="status"></div><label>'+t('国家或地区','Country or region')+'<select data-at="land"></select></label><label data-row="state"><span></span><select data-at="state"></select></label><label class="wide" data-row="city">'+t('城市','City')+'<select data-at="city"></select></label><p class="wide hint note" hidden>'+t('新疆出生：上面按北京时间算。如果记录的是新疆时间，请在“历史时区”里改成 Asia/Urumqi。','Born in Xinjiang: this uses Beijing time. If your record uses Xinjiang time, change the time zone to Asia/Urumqi.')+'</p><input type="hidden" name="city">'
 const $=s=>box.querySelector(s),land=$('[data-at=land]'),state=$('[data-at=state]'),city=$('[data-at=city]'),find=$('.find'),hits=$('.hits')
 function draw(id){
  const c=place(id)||place('cn/北京/北京'),[l,s]=c.id.split('/')
  const item=([k,z,e])=>opt(k,t(z,e),k===l),far=lands.slice(2).sort((a,b)=>en?a[2].localeCompare(b[2],'en'):a[1].localeCompare(b[1],'zh-Hans-CN'))
  land.innerHTML=(l==='custom'?opt(l,t('以前手动填写的坐标','Coordinates typed earlier'),true):'')+lands.slice(0,2).map(item).join('')+'<optgroup label="'+t('其他国家和地区，按拼音排','Other countries and regions')+'">'+far.map(item).join('')+'</optgroup>'
  const rows=states(l);$('[data-row=state]').hidden=!rows.length;$('[data-row=city]').hidden=l==='custom'
  $('[data-row=state] span').textContent=l==='us'?t('州','State'):t('省级地区','Province or region')
  state.innerHTML=rows.map(([k,z,e])=>opt(k,t(z,e)+(l==='us'&&!en?' '+e:''),k===s)).join('')
  const list=l==='custom'?[]:cities(l,rows.length?s:'')
  if(l!=='cn'&&list.length){
   const top=list.length<16?[]:list.filter(x=>x.big>=50).sort((a,b)=>b.big-a.big).slice(0,15)
   city.innerHTML=(top.length?'<optgroup label="'+t('较大的城市','Largest cities')+'">'+top.map(x=>opt(x.id,cityName(x,en))).join('')+'</optgroup>':'')+'<optgroup label="'+t('全部，按字母排','All, A to Z')+'">'+list.map(x=>opt(x.id,cityName(x,en))).join('')+'</optgroup>'
  }else{
   let html='',i=0
   while(i<list.length){const c=list[i++],kids=[];while(list[i]?.above)kids.push(list[i++]);html+=kids.length?'<optgroup label="'+esc(cityName(c,en))+'">'+opt(c.id,cityName(c,en)+t('（市区或不确定）',' (city, or not sure)'))+kids.map(x=>opt(x.id,cityName(x,en))).join('')+'</optgroup>':opt(c.id,cityName(c,en))}
   city.innerHTML=html
  }
  if(l!=='custom')city.value=c.id
  $('[name=city]').value=c.id;$('.note').hidden=!c.id.startsWith('cn/新疆/')
  return c
 }
 // A state opens on its largest city, a province on its first.
 const first=(l,s)=>cities(l,s).reduce((a,b)=>b.big>a.big?b:a).id
 const go=id=>{hits.innerHTML='';changed(draw(id))}
 land.onchange=()=>land.value!=='custom'&&go(first(land.value,({us:'CA',cn:'北京'})[land.value]||''))
 state.onchange=()=>go(first(land.value,state.value));city.onchange=()=>go(city.value)
 find.oninput=e=>{
  e.stopPropagation();const q=find.value.trim(),r=search(q)
  hits.innerHTML=r.map(c=>'<button type="button" data-id="'+esc(c.id)+'">'+esc(fullName(c,en))+'</button>').join('')||(q.length>1?t('没找到，可以在下面选离得最近的城市。','No match. Choose the nearest city below.'):'')
  hits.querySelectorAll('button').forEach(b=>b.onclick=()=>{find.value='';go(b.dataset.id)})
 }
 find.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!e.isComposing)hits.querySelector('button')?.click()}}
 return draw(id)
}
