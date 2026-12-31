// Birth time: daylight saving, local time and true solar time. Day Master strength: worked examples.
const assert=require('node:assert/strict')
const load=f=>{const r=require('esbuild').buildSync({entryPoints:[f],platform:'node',bundle:true,write:false,format:'cjs'}),m={exports:{}};new Function('module','exports','require',r.outputFiles[0].text)(m,m.exports,require);return m.exports}
const {birthClock,saving,offset,sundial}=load('clock.js'),C=load('cast.js'),{strength,favor,HIDE,element}=load('strength.js'),at=s=>Date.parse(s)
// China moved its clocks from 1986 to 1991. Noon on the clock was 11:00 by standard time.
let c=birthClock(at('1988-07-01T03:00:00Z'),'Asia/Shanghai',116.4);assert.deepEqual([c.off,c.dst,c.std,c.shift],[540,60,480,480])
assert.equal(birthClock(at('1988-12-01T04:00:00Z'),'Asia/Shanghai',116.4).dst,0);assert.equal(birthClock(at('1995-07-01T04:00:00Z'),'Asia/Shanghai',116.4).dst,0)
// New York in July is UTC-4 on the clock and UTC-5 by standard time. Wartime clocks ran ahead all year.
c=birthClock(at('1990-07-01T14:00:00Z'),'America/New_York',-74);assert.deepEqual([c.dst,c.std],[60,-300]);assert.equal(saving(at('1943-01-15T12:00:00Z'),'America/New_York'),60);assert.equal(saving(at('1943-07-01T12:00:00Z'),'Asia/Shanghai'),60)
assert.equal(offset(at('1990-01-01T00:00:00Z'),'Asia/Kolkata'),330);assert.equal(saving(at('1990-01-01T00:00:00Z'),'Australia/Sydney'),60);assert.equal(saving(at('1990-07-01T00:00:00Z'),'America/Phoenix'),0)
// The sundial runs about 14 minutes slow in mid February and 16 minutes fast in early November.
for(const [d,m] of [['02-11',-14.2],['04-15',0],['05-14',3.7],['07-26',-6.5],['09-01',0],['11-03',16.4],['12-25',0]])assert(Math.abs(sundial(at('2020-'+d+'T12:00:00Z'))-m)<.8,d+' '+sundial(at('2020-'+d+'T12:00:00Z')))
// Urumqi is at 87.6 degrees east, about two hours behind Beijing time. Without a longitude, standard time is used.
c=birthClock(at('2000-04-15T04:00:00Z'),'Asia/Shanghai',87.6,'sun');assert(Math.abs(c.shift-350)<=1,c.shift);assert.equal(birthClock(at('2000-04-15T04:00:00Z'),'Asia/Shanghai',NaN,'sun').way,'std')
// Casting uses the same rule for the clock where the reader is.
let w=C.moment(at('2026-07-01T18:30:00Z'),'America/Los_Angeles');assert.deepEqual([w.d,w.h,w.n,w.dst],[1,10,30,60]);w=C.moment(at('2026-12-31T18:30:00Z'),'America/Los_Angeles');assert.deepEqual([w.d,w.h,w.dst],[31,10,undefined])
// 扶抑: Jia in spring with Wood all round is strong, Jia in autumn with Metal is weak. Winter without Fire asks for Fire.
let s=strength(['甲子','丙寅','甲子','戊辰']);assert.equal(s.level,'strong');assert.deepEqual(s.good.map(x=>'木火土金水'[x]).sort().join(''),[...'火土金'].sort().join(''))
s=strength(['庚申','乙酉','甲戌','辛未']);assert.equal(s.level,'weak');assert.deepEqual(s.good,[4,0]);assert.equal(favor(s,'壬子'),1);assert.equal(favor(s,'甲寅'),1);assert.equal(favor(s,'庚申'),-1);assert.equal(favor(s,'壬申'),0)
s=strength(['癸亥','甲子','癸丑','壬子']);assert(['strong','special'].includes(s.level));if(s.level==='strong')assert(s.good.includes(1))
assert.equal(strength(['甲寅','乙卯','甲寅','甲子']).level,'special','an all Wood chart gets no verdict');assert.equal(strength(['甲寅','乙卯','甲寅','甲子']).good.length,0)
for(const g of '甲乙丙丁戊己庚辛壬癸')for(const m of Object.keys(HIDE)){const x=strength([g+'子','丙'+m,g+'丑','丁'+m]);assert(Math.abs(x.sum.reduce((a,b)=>a+b)-100)<.01);assert(!x.good.some(v=>x.bad.includes(v)));if(x.level==='weak')assert(x.good.includes(element(g)))}
console.log('PASS birth clock and strength')
