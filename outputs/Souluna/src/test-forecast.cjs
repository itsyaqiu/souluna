// The five-year outlook against hand-checked years and known planet dates.
const assert=require('node:assert/strict')
const {outputFiles}=require('esbuild').buildSync({stdin:{contents:"export * from './forecast.js'",resolveDir:__dirname},platform:'node',bundle:true,write:false,format:'cjs'})
const m={exports:{}};new Function('module','exports','require',outputFiles[0].text)(m,m.exports,require)
const {forecast,showForecast,stays,timing,serious,looksBack}=m.exports
const db=[...require('./db.json'),...require('./topics.json')],by=Object.fromEntries(db.map(x=>[x.id,x]))
const zh={t:a=>a,en:false,by,esc:s=>s,keys:['abroad'],labels:['出国']},en={...zh,t:(_,b)=>b,en:true,labels:['Abroad']},now=Date.UTC(2026,11,30)
const bz=(p,x={})=>({pillars:p,gods:[],sex:'',near:null,...x}),run=(keys,b,w=null,e=zh,q='')=>forecast({q,keys},[null,b,w],e,now)
// Jupiter: Leo Jun 2026 - Jul 2027, Libra Aug 2028 - Sep 2029 with a short retrograde. Saturn leaves Aries in Apr 2028.
const ym=x=>new Date(x).toISOString().slice(0,7)
assert.equal(ym(stays(now,4,0)[0][1]),'2027-07');assert.deepEqual(stays(now,6,0)[0].map(ym),['2028-08','2029-09']);assert.equal(ym(stays(now,0,1)[0][1]),'2028-04')
const chart=['庚午','壬午','辛亥','壬辰']
let r=run(['abroad'],bz(chart));assert.deepEqual(r.rows.map(x=>x.y+x.name),['2027丁未','2028戊申','2029己酉','2030庚戌','2031辛亥'])
assert.match(r.rows[1].why.join(),/申补上驿马/);assert.deepEqual(r.best.map(x=>x.y),[2028])
// For a Xin day master: Ding is Seven Killings, Wu Direct Resource, Geng Rob Wealth.
r=run(['career'],bz(chart));assert.match(r.rows[0].why.join(),/丁是七杀/);assert.match(r.rows[1].why.join(),/戊是正印/);assert.match(r.rows[3].why.join(),/走金、土，正是你的喜用神/);assert.equal(r.rows[3].level,1,'a weak Xin gets support from 庚戌, which offsets the rivalry')
r=run(['career'],bz(['甲寅','乙卯','甲寅','甲子']));assert.match(r.rows[3].why.join(),/庚|七杀/)
// A Zi day branch: Wu clashes, Chou combines. 2026 is Wu, so a run from January 2026 starts there.
r=forecast({q:'',keys:['marriage']},[null,bz(['甲子','丙子','甲子','甲子']),null],zh,Date.UTC(2026,0,10));assert.equal(r.rows[0].name,'丙午');assert.match(r.rows[0].why.join(),/午冲夫妻宫/)
// Cancer rising: Jupiter in Libra is house 4, Saturn in Aries is house 10 and already there.
const w={base:3,ps:[],houses:[],aspects:[]};r=run(['move'],null,w);assert.match(r.rows[1].why.join(),/4宫（家和住处）（2028年8月到2029年9月）/)
r=run(['career'],null,w);assert.match(r.rows[0].why.join(),/土星走在你的10宫（事业）（现在到2028年4月）/);assert(r.rows[0].score<0)
r=run(['career'],bz(chart,{sex:'0',luck:[{gz:'戊寅',from:2024,to:2033}]}));assert.match(r.luck,/戊寅（2024–2033 年），天干是正印/);assert(!r.needSex)
for(const k of ['abroad','study','move','love','marriage','career','money','academics','family','friends','growth'])for(const e of [zh,en]){
 const x=run([k],bz(chart),w,e),s=showForecast(x,{keys:[k]},e);assert.equal(x.rows.length,5);assert(!/undefined|NaN|null/.test(s),k)
 if(e.en)assert(!/[一-鿿]/.test(s.replace(/[甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥]/g,'')),k+s)
}
assert.equal(run(['love'],bz(chart),w,zh,'他让我别再联系他'),null);assert.equal(run([],bz(chart),w),null);assert.equal(run(['career'],bz(chart,{near:['x','x']})),null)
assert(timing('我什么时候能结婚')&&timing('能预测一下吗')&&!timing('我适合创业吗'));assert(serious('他拉黑我了')&&!serious('我适合创业吗'))
r=forecast({q:'',keys:['money']},[null,bz(chart),{base:4,ps:[]}],zh,now);assert(r.strong.every(x=>r.sum.includes(x.y)),'a strong year is missing from the summary')
// Looking back: ten years up to this one, nothing before 16, real planet dates, and no two years picked out of many equal ones.
const lived=bz(chart,{ts:Date.UTC(1990,5,15)});r=run(['career'],lived,{...w,ts:lived.ts});assert.deepEqual([r.past.length,r.past[0].y,r.past.at(-1).y,r.thisYear],[10,2017,2026,2026])
assert.match(r.past.find(x=>x.y===2022).why.join(),/木星走到你的10宫（事业）（2022年5月到2023年5月）/);assert.match(r.past.at(-1).why.join(),/丙是正官.*土星走在你的10宫（事业）（2025年5月到2028年4月）/);assert(!r.past.some(x=>/现在/.test(x.why.join())))
assert.match(r.back,/线索最多的是 2018 年。比较吃力的是 2020 年、2025 年/);assert.equal(run(['career'],bz(chart,{ts:Date.UTC(2005,5,15)})).past[0].y,2021);assert.equal(run(['career'],bz(chart)).past.length,0)
for(const e of [zh,en]){const s=showForecast(run(['career'],lived,{...w,ts:lived.ts},e),{keys:['career']},e);assert(!/undefined|NaN|null/.test(s));if(e.en)assert(!/[一-鿿]/.test(s.replace(/[甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥]/g,'')),s)}
assert(looksBack('我以前事业怎么样')&&looksBack('How was my career?')&&!looksBack('我的事业怎么样'))
console.log('PASS outlook')
