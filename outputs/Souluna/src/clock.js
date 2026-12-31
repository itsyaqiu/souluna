// The clock time to read a birth chart by: the local clock with daylight saving time taken off, or true solar time.
// Daylight saving is a clock set ahead of the time kept both before and after. clock.json lists the periods that rule cannot see, such as wartime years.
import odd from './clock.json'
const DAY=864e5,MIN=6e4,formats={}
export function offset(ts,zone){
 const f=formats[zone]??=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})
 const x=Object.fromEntries(f.formatToParts(ts).map(o=>[o.type,o.value]));return Math.round((Date.UTC(x.year,x.month-1,x.day,x.hour,x.minute,x.second)-Math.floor(ts/1000)*1000)/MIN)
}
export const seasonal=(ts,at)=>{const now=at(ts),low=s=>Math.min(...Array.from({length:31},(_,i)=>at(ts+s*i*10*DAY)));return now-Math.max(low(-1),low(1))}
// Minutes the clock was ahead because of daylight saving time.
export function saving(ts,zone){
 const row=odd[zone]?.find(([a,b])=>ts>=a*MIN&&ts<b*MIN)
 return row?row[2]:seasonal(ts,t=>offset(t,zone))
}
// Equation of time in minutes: how far a sundial runs ahead of an even clock. Good to about half a minute.
export function sundial(ts){const d=(ts-Date.UTC(2000,0,1,12))/DAY,g=(357.529+.98560028*d)*Math.PI/180,q=280.459+.98564736*d,l=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*Math.PI/180,e=.40909,ra=Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l))*180/Math.PI;return (((q-ra)%360+540)%360-180)*4}
// `shift` is added to UTC to get the wall time used for the day and hour pillars.
export function birthClock(ts,zone,lon,way){
 const off=offset(ts,zone),dst=saving(ts,zone),std=off-dst,sun=Number.isFinite(lon)?lon*4+sundial(ts):null
 return {off,dst,std,sun,way:way==='sun'&&sun!==null?'sun':'std',shift:Math.round(way==='sun'&&sun!==null?sun:std)}
}
