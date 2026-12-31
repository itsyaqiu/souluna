// Works out 小六壬, 梅花易数 and 奇门遁甲 from a moment or from numbers. Only arithmetic here, no meanings.
// Rules and their sources: knowledge/divination/README.md
import {Solar} from 'lunar-javascript'
import {offset,saving} from './clock.js'
const S='甲乙丙丁戊己庚辛壬癸',B='子丑寅卯辰巳午未申酉戌亥',mod=(n,m)=>((n%m)+m)%m
export const LUCK=['大安','留连','速喜','赤口','小吉','空亡']
// 先天 numbers 1-8. Lines run from the bottom up, 1 is a solid line.
export const TRI=['乾','兑','离','震','巽','坎','艮','坤'],LINES=['111','110','101','100','011','010','001','000']
const NAMES='乾,履,同人,无妄,姤,讼,遯,否,夬,兑,革,随,大过,困,咸,萃,大有,睽,离,噬嗑,鼎,未济,旅,晋,大壮,归妹,丰,震,恒,解,小过,豫,小畜,中孚,家人,益,巽,涣,渐,观,需,节,既济,屯,井,坎,蹇,比,大畜,损,贲,颐,蛊,蒙,艮,剥,泰,临,明夷,复,升,师,谦,坤'.split(',')
const FACE=['天','泽','火','雷','风','水','山','地']
export const PHASE=['金','金','火','木','木','水','土','土']
// The day starts at 23:00, when 子时 begins.
export function clock(w){
 const next=w.h===23,d=new Date(Date.UTC(w.y,w.m-1,w.d+ +next)),l=Solar.fromYmd(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()).getLunar()
 const hour=Math.floor((w.h+1)/2)%12,day=l.getDayInGanZhi()
 return {month:Math.abs(l.getMonth()),leap:l.getMonth()<0,date:l.getDay(),year:B.indexOf(l.getYearZhi())+1,hour,branch:B[hour],day,time:S[(S.indexOf(day[0])%5*2+hour)%10]+B[hour]}
}
export function small(w,nums){
 const c=clock(w),steps=nums?.length===3?nums:[c.month,c.date,c.hour+1];let at=0
 const path=steps.map((n,i)=>at=mod(at+n-1,6))
 return {kind:'xlr',path,at,steps,byNumber:nums?.length===3,clock:c}
}
const figure=(up,low)=>({up,low,name:NAMES[up*8+low],full:up===low?NAMES[up*8+low]+'为'+FACE[up]:FACE[up]+FACE[low]+NAMES[up*8+low],lines:LINES[low]+LINES[up]})
const from=lines=>figure(LINES.indexOf(lines.slice(3)),LINES.indexOf(lines.slice(0,3)))
// How the matter (用) bears on the asker (体).
export function bearing(self,other){
 const a='木火土金水'.indexOf(PHASE[self]),b='木火土金水'.indexOf(PHASE[other]),d=mod(b-a,5)
 return ['same','drain','rule','ruled','feed'][d]
}
export function plum(w,nums){
 const c=clock(w),h=c.hour+1;let up,low,sum
 if(nums?.length>=3){[up,low]=nums;sum=nums[2]}
 else if(nums?.length===2){[up,low]=nums;sum=up+low+h}
 else if(nums?.length===1){up=nums[0];low=h;sum=up+h}
 else{up=c.year+c.month+c.date;low=sum=up+h}
 const base=figure(mod(up-1,8),mod(low-1,8)),moving=mod(sum-1,6),flip=[...base.lines].map((x,i)=>i===moving?String(1-x):x).join('')
 // 乾 and 坤 have no inner figure of their own, so it is taken from the changed one.
 const core=['乾','坤'].includes(base.name)?flip:base.lines,inner=from(core.slice(1,4)+core.slice(2,5)),end=from(flip),lowMoves=moving<3
 const self=lowMoves?base.up:base.low,other=lowMoves?base.low:base.up,later=lowMoves?end.low:end.up
 const season='木木土火火土金金土水水土'['寅卯辰巳午未申酉戌亥子丑'.indexOf(monthBranch(w))]
 return {kind:'mh',base,inner,end,moving:moving+1,self,other,later,helps:[['other',other],['innerUp',inner.up],['innerLow',inner.low],['later',later]].map(([k,x])=>[k,x,bearing(self,x)]),strong:PHASE[self]===season,season,used:nums?.length?nums.slice(0,3):null,clock:c}
}
const bj=ts=>new Date(ts+288e5).toISOString().slice(0,19).split(/[-T:]/).map(Number)
const lunarAt=ts=>Solar.fromYmdHms(...bj(ts)).getLunar()
const monthBranch=w=>lunarAt(w.ts).getMonthZhiExact()
// 节气 → 上元, 中元, 下元 局数. The first half of the list is 阳遁.
const JU={冬至:174,小寒:285,大寒:396,立春:852,雨水:963,惊蛰:174,春分:396,清明:417,谷雨:528,立夏:417,小满:528,芒种:639,夏至:936,小暑:825,大暑:714,立秋:258,处暑:147,白露:936,秋分:714,寒露:693,霜降:582,立冬:693,小雪:582,大雪:471}
export const TERMS=Object.keys(JU),STARS=',天蓬,天芮,天冲,天辅,天禽,天心,天柱,天任,天英'.split(','),GATES=',休门,死门,伤门,杜门,,开门,惊门,生门,景门'.split(','),GODS='值符,螣蛇,太阴,六合,白虎,玄武,九地,九天'.split(',')
const RING=[1,8,3,4,9,2,7,6],HOLD='戊己庚辛壬癸',ORDER='戊己庚辛壬癸丁丙乙',home=p=>p===5?2:p
export const headOf=gz=>{const s=S.indexOf(gz[0]),b=B.indexOf(gz[1]);return mod(b-s,12)}// branch of the 甲 that opens this ten
const hides=gz=>HOLD[[0,10,8,6,4,2].indexOf(headOf(gz))]
export function gates(w){
 const c=clock(w),term=lunarAt(w.ts).getPrevJieQi(false).getName(),i=TERMS.indexOf(term),yang=i<12
 // 拆补: the solar term in force, and the 甲 or 己 day that opens the current five days.
 const first=mod(B.indexOf(c.day[1])-S.indexOf(c.day[0])%5,12),part=[0,2,1][first%3],ju=+String(JU[term])[part]
 return board({yang,ju,time:c.time,day:c.day,term,part,clock:c})
}
export function board({yang,ju,time,day,...rest}){
 const step=yang?1:-1,earth={};[...ORDER].forEach((s,i)=>earth[mod(ju-1+step*i,9)+1]=s)
 const at=s=>+Object.keys(earth).find(p=>earth[p]===s),lead=hides(time),from=at(lead),stem=time[0]==='甲'?lead:time[0]
 const turn=RING.indexOf(home(at(stem)))-RING.indexOf(home(from)),cells={}
 for(const p of RING)cells[p]={p,earth:earth[p]+(p===2?earth[5]:'')}
 for(const p of RING){const to=cells[RING[mod(RING.indexOf(p)+turn,8)]];to.star=STARS[p]+(p===2?'天禽':'');to.sky=earth[p]+(p===2?earth[5]:'')}
 const hours=S.indexOf(time[0]),gate=home(mod(from-1+step*hours,9)+1),spin=RING.indexOf(gate)-RING.indexOf(home(from))
 for(const p of RING)cells[RING[mod(RING.indexOf(p)+spin,8)]].gate=GATES[p]
 const lord=home(at(stem));GODS.forEach((g,i)=>cells[RING[mod(RING.indexOf(lord)+step*i,8)]].god=g)
 const none=[10,11].map(k=>mod(headOf(time)+k,12)),seat=[1,8,8,3,4,4,9,2,2,7,6,6]
 for(const b of none)cells[seat[b]].empty=true
 const self=day[0]==='甲'?hides(day):day[0],find=s=>RING.find(p=>cells[p].sky.includes(s))
 return {kind:'qm',yang,ju,time,day,...rest,lead,cells,star:STARS[from],gate:GATES[home(from)],lord,chief:gate,you:find(self),matter:find(stem),self,stem,still:turn%8===0,against:mod(turn,8)===4,clash:S.indexOf(time[0])===(S.indexOf(day[0])+6)%10}
}
export const cast=c=>({xlr:small,mh:plum,qm:gates})[c.kind](c.at,c.nums)
// The clock where the reader is, plus the exact instant for solar terms.
// Daylight saving time is taken off, because the twelve hours follow the sun and not the law.
const here=()=>Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'
export const moment=(ts=Date.now(),zone=here())=>{const dst=saving(ts,zone),d=new Date(ts+(offset(ts,zone)-dst)*6e4);return {ts,y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate(),h:d.getUTCHours(),n:d.getUTCMinutes(),...(dst>0?{dst}:{})}}
