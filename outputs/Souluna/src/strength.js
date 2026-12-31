// 喜用神 by the 扶抑 method: is the Day Master strong or weak, and which elements balance it. 调候 adds fire in winter and water in summer.
// Schools weigh this differently. The points below are this project's choice and are explained in knowledge/bazi.md.
const S='甲乙丙丁戊己庚辛壬癸',E='木火土金水'
export const HIDE={子:'癸',丑:'己癸辛',寅:'甲丙戊',卯:'乙',辰:'戊乙癸',巳:'丙庚戊',午:'丁己',未:'己丁乙',申:'庚壬戊',酉:'辛',戌:'戊辛丁',亥:'壬甲'}
const SHARE={1:[1],2:[.7,.3],3:[.6,.3,.1]},STEM=[5,10,0,10],BRANCH=[8,40,15,12]
export const element=s=>Math.floor(S.indexOf(s)/2)
export const elementNames=[[...E],['Wood','Fire','Earth','Metal','Water']]
// What each element stands for, by the kind of work. Three practitioners agree on these parts. The same words are the ones the AI may use, see ELEMENTS in model/synthesis/reading.py.
export const elementWork=[['教书、写作、设计、策划这类慢慢养出来的事','things you grow: teaching, writing, design and planning'],['推广、表演、媒体、餐饮这类让人看见的事','being seen: promotion, performing, media and hospitality'],['行政、后勤、建筑、地产这类让事情稳下来的事','keeping things steady: administration, operations, construction and property'],['法律、制造、质检、数据分析这类按标准做判断的事','judging by a standard: law, manufacturing, quality checks and data analysis'],['业务、贸易、旅游、咨询这类在人和事之间跑动的事','moving between people and places: sales, trade, travel and consulting']]
export function strength(pillars){
 const sum=[0,0,0,0,0],me=element(pillars[2][0])
 pillars.forEach(([a,b],i)=>{sum[element(a)]+=STEM[i];[...HIDE[b]].forEach((s,j)=>sum[element(s)]+=BRANCH[i]*SHARE[HIDE[b].length][j])})
 const at=n=>(me+n)%5,help=sum[me]+sum[at(4)],month=pillars[1][1]
 // Nearly all one way may be a 从格 or 专旺格, which turns the rule around. Practitioners judge those by hand, so no answer is given.
 const level=help>=88||help<=12?'special':help>=55?'strong':help<=45?'weak':'even'
 let good=level==='strong'?[at(1),at(2),at(3)]:level==='weak'?[at(4),me]:[],bad=level==='strong'?[me,at(4)]:level==='weak'?[at(1),at(2),at(3)]:[]
 const need='亥子丑'.includes(month)&&sum[1]<5?1:'巳午未'.includes(month)&&sum[4]<5?4:-1
 if(need>=0&&level!=='special'){good=[...new Set([...good,need])];bad=bad.filter(x=>x!==need)}
 return {me,help:Math.round(help),level,good,bad,season:level==='special'?-1:need,sum}
}
// A year or a luck decade: 1 when stem and branch both help, -1 when both work against the chart.
export function favor(s,gz){
 const n=[element(gz[0]),element(HIDE[gz[1]][0])].reduce((a,x)=>a+(s.good.includes(x)?1:s.bad.includes(x)?-1:0),0)
 return n===2?1:n===-2?-1:0
}
export const listOf=(xs,en)=>xs.map(x=>elementNames[+!!en][x]).join(en?' and ':'、').replace(/ and (?=.* and )/g,', ')
