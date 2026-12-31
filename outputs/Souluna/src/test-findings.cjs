// Chart facts against hand-checked charts. No browser or model needed.
const assert=require('node:assert/strict')
const {outputFiles}=require('esbuild').buildSync({stdin:{contents:"export * from './findings.js'",resolveDir:__dirname},platform:'node',bundle:true,write:false,format:'cjs'})
const m={exports:{}};new Function('module','exports','require',outputFiles[0].text)(m,m.exports,require)
const {findings,showFindings,starQuestion}=m.exports,flights=require('./flights.json')
const db=[...require('./db.json'),...require('./topics.json')],by=Object.fromEntries(db.map(x=>[x.id,x]))
assert.equal(Object.keys(flights).length,144);for(const [z,e] of Object.values(flights))assert(z&&e&&!/[一-鿿]/.test(e))
const zh={t:a=>a,en:false,by,esc:s=>s,keys:['abroad','love','career'],labels:['出国','感情','事业']},en={...zh,t:(_,b)=>b,en:true}
const bz=(p,gods=[],sex='')=>({pillars:p,gods,sex,dayId:'bazi.day.1',near:null})
const ask=(keys,b,w=null,q='',e=zh)=>findings({q,keys},[null,b,w],e).rows.filter(r=>!r.base)
// 子 looks for 寅, 酉 looks for 亥. Here 亥 sits in the hour pillar, so the day branch finds it.
let r=ask(['abroad'],bz(['甲子','丙辰','乙酉','丁亥']));assert.equal(r[0].ok,true);assert.match(r[0].head,/有驿马：在时柱的亥/)
// 巳酉丑 looks for 亥 and 亥卯未 looks for 巳: each needs the other pillar, so this chart has it twice.
r=ask(['abroad'],bz(['乙巳','甲申','丁亥','庚子']));assert.match(r[0].head,/年柱的巳/);assert.match(r[0].head,/日柱的亥/)
r=ask(['abroad'],bz(['甲子','丙子','甲子','甲子']));assert.equal(r[0].ok,false);assert.match(r[0].head,/没有驿马/);assert.match(r[0].text,/20\d\d 年（寅年）/)
const y=+r[0].text.match(/(20\d\d) 年/)[1];assert.equal((y-4)%12,2,'2022 and 2034 are 寅 years');assert(y>=new Date().getFullYear()-1)
r=ask(['love'],bz(['甲午','丙寅','甲子','乙丑'],[{p:2,hidden:true,stem:'癸',index:9},{p:3,hidden:true,stem:'己',index:5}],'1'))
assert(r.some(x=>/夫妻宫（日支）是子，藏正印/.test(x.head)&&/年柱午相冲/.test(x.text)&&/时柱丑相合/.test(x.text)));assert(r.some(x=>x.tag==='配偶星'&&x.ok&&/时柱藏干正财/.test(x.head)))
r=ask(['career'],bz(['甲子','辛未','甲子','甲子'],[{p:1,hidden:false,stem:'辛',index:7}]));assert(r.some(x=>x.ok&&/有正官：月柱天干辛/.test(x.head)));assert(r.some(x=>x.ok===false&&/七杀、食神、伤官/.test(x.head)))
// Aries rising. Sagittarius is house 9, so Jupiter rules it. Jupiter at 275° is in Capricorn, house 10.
const ps=[250,40,60,70,100,275,310,20,340,300],house=i=>Math.floor(ps[i]/30)+1,ruler=[4,3,2,1,0,2,3,4,5,6,6,5]
const w={ps,base:0,aspects:[[0,5,db.find(x=>x.id.startsWith('astro.natal.Sun.')&&x.id.endsWith('trine.Jupiter'))?.id||'astro.natal.Sun.trine.Jupiter',1.2]],houses:ruler.map((idx,i)=>({n:i+1,idx,h:house(idx),entry:db.find(x=>x.source_house===i+1&&x.target_house===house(idx)).id}))}
w.aspects=w.aspects.filter(a=>by[a[2]])
r=ask(['abroad'],null,w);assert(r.some(x=>x.head==='9宫（远行和留学）的宫主星木星落在10宫（俗称 9 飞 10）'&&/名声来得比钱早/.test(x.text)));assert(r.some(x=>x.ok&&x.tag==='9宫太阳'))
for(const k of ['abroad','study','move','love','marriage','career','money','academics','family','friends','growth'])for(const e of [zh,en]){
 const out=findings({q:'',keys:[k]},[null,bz(['乙巳','甲申','丁亥','庚子'],[{p:2,hidden:true,stem:'壬',index:7}],'0'),w],e);assert(out.rows.length>=3,k);const s=JSON.stringify(out.rows.map(({src,...x})=>x));assert(!/undefined|NaN|null null/.test(s),k+s)
 if(e.en)assert(!/[一-鿿]/.test(s.replace(/[甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥]/g,'')),k+s)
}
assert.deepEqual(starQuestion('我有没有驿马星和华盖'),['Traveling Horse','Canopy']);for(const q of ['我要怎么补水','How can I add more Water?','Do I need more wood?'])assert.deepEqual(starQuestion(q),['Balance'],q);for(const q of ['Will I get fired?','Should I get a water sign partner?','How is my money luck?'])assert.deepEqual(starQuestion(q),[],q);assert.equal(ask([],bz(['甲子','丙辰','乙酉','丁亥']),null,'我有华盖吗')[0].tag,'华盖')
assert.match(showFindings(findings({q:'',keys:['abroad']},[null,bz(['甲子','丙辰','乙酉','丁亥']),w],zh),{keys:['abroad']},zh),/你的盘里有什么 · 出国.*找到：驿马/)
assert(db.filter(x=>x.source_house).every(x=>!/可问「|One could ask/.test(x.text)&&x.text.includes(flights[x.source_house+'.'+x.target_house][0])&&x.text_en.includes(flights[x.source_house+'.'+x.target_house][1])),'placement text is filler')
// The Day Master opens the list. Every placement has a plain-language reading in both languages.
assert(findings({q:'',keys:['career']},[null,bz(['甲子','丙辰','乙酉','丁亥']),null],zh).rows[0].base)
for(const [k,[z,e,src]] of Object.entries(flights)){assert(/^[ACIKPS]( [ACIKPS])*$/.test(src),k+' names its sources');assert(z.length>9&&e.length>40&&e.length<300&&!/[一-鿿]/.test(e),k)}
// Sources disagree about these three, so both sides are given, and the longest still fits in what the model is sent.
for(const k of ['7.7','7.11','7.12']){assert(/好的一面：.+另一面：/.test(flights[k][0])&&/The good side: .+The other side: /.test(flights[k][1]),k);assert(flights[k][1].length+110<420,k)}
// Planets in houses: 120 readings, the same text in the library, and links that point at the right pages.
const planets=require('./planets.json');assert.equal(Object.keys(planets).length,120)
for(const [k,[z,e]] of Object.entries(planets)){assert(z.length>12&&e.length>45&&!/[一-鿿]/.test(e),k);const x=by['astro.house.'+k];assert(x.text.includes(z)&&x.text_en.includes(e)&&x.refs.includes('CA'),k)}
r=ask(['abroad'],null,w);const at=h=>r.find(x=>x.head.startsWith(h)).src.map(x=>x[1])
assert(at('太阳就在9宫').includes('https://kerykeion.net/content/learn-astrology/natal-sun-ninth-house')&&at('太阳就在9宫').includes('https://cafeastrology.com/articles/suninhouses.html'))
assert(at('9宫（远行和留学）的宫主星').includes('https://kerykeion.net/content/learn-astrology/natal-ninth-house-ruler-tenth-house'))
const shown=showFindings(findings({q:'',keys:['abroad']},[null,bz(['甲子','丙辰','乙酉','丁亥']),w],zh),{keys:['abroad']},zh);assert.equal((shown.match(/<details class="fold"/g)||[]).length,2);assert(!/<details[^>]* open/.test(shown),'chart sections start closed');assert(!/undefined/.test(shown))
assert(/<details[^>]*data-fold="astro" open/.test(showFindings(findings({q:'',keys:['abroad']},[null,null,w],zh),{keys:['abroad'],open:{astro:true}},zh)),'an opened section stays open')
// Card meanings: 78 cards, both ways up, in both languages, each with a tone.
const plain=require('./plain.json');assert.equal(plain.length,78);for(const c of plain){assert(c.up&&c.rev&&c.pic&&c.tone.length===2);assert(!/[一-鿿]/.test(c.up_en+c.rev_en+c.pic_en));assert(!/[a-z]/i.test(c.up+c.rev+c.pic))}
console.log('PASS chart findings')
// Every Day Master, Ten God, partner palace and star line has at least one practitioner source, over https.
{const p=require('./practice.json'),need=['master','god','palace'].flatMap((k,i)=>(i?'比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印'.split(' '):'甲乙丙丁戊己庚辛壬癸'.split('')).map(x=>k+'.'+x)).concat(['Traveling Horse','Peach Blossom','Canopy','General Star'].map(x=>'star.'+x),['扶抑','冬','夏','从格','五行','空亡'].map(x=>'method.'+x))
assert.deepEqual(Object.keys(p).sort(),need.sort());for(const [k,v] of Object.entries(p))assert(v.length&&v.every(([w,u])=>['dyq','czx','tmy','sky','sc','zym'].includes(w)&&/^https:\/\/\S+$/.test(u)),k);console.log('PASS practitioner sources')}
