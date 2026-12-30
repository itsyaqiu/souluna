const {Solar}=require('lunar-javascript'),A=require('astronomy-engine'),fs=require('fs')
const out='../',db=[],J='小寒 立春 惊蛰 清明 立夏 芒种 小暑 立秋 白露 寒露 立冬 大雪'.split(' '),E='Xiaohan Lichun Jingzhe Qingming Lixia Mangzhong Xiaoshu Liqiu Bailu Hanlu Lidong Daxue'.split(' ')
const H='https://www.hko.gov.hk/',refs={hk:H+'sc/gts/time/conversion.htm',spring:H+'en/gts/astron2024/files/2024cal02.pdf',dst:H+'tc/gts/time/Summertime.htm',cn:'https://github.com/eggert/tz/blob/main/asia',lunar:'https://github.com/6tail/lunar-javascript',astro:'https://github.com/cosinekitty/astronomy',pole:'https://www.astro.com/swisseph/swisseph.pdf',waite:'https://en.wikisource.org/wiki/Page:The_Pictorial_Key_to_the_Tarot.pdf/113',met:'https://www.metmuseum.org/ko/perspectives/tarot',si:'https://zh.wikisource.org/zh-hans/三命通會_(四庫全書本)/卷02',b:'https://zh.wikisource.org/wiki/三命通會/卷二'}
function note(domain,id,text,text_en,keys,more={}){db.push({id:'edge.'+id,domain,text,text_en,sources:keys.split(' ').map(x=>refs[x]),...more})}
let fmt=t=>new Date(t+28800000).toISOString().slice(0,19).replace('T',' ')
let solar=t=>Solar.fromYmdHms(...fmt(t).split(/[- :]/).map(Number)).getLunar().getEightChar()
for(let y=1901;y<=2100;y++){
 let q=Solar.fromYmd(y,6,15).getLunar().getJieQiTable()
 J.forEach((s,i)=>{
 let stamp=q[s].toYmdHms(),t=Date.parse(stamp.replace(' ','T')+'+08:00'),lon=(285+i*30)%360,at=+A.SearchSunLongitude(lon,new Date(t-86400000),2).date,delta=Math.round((at-t)/1000)
 let m=[-120000,120000].map(offset=>{let c=solar(t+offset);return c.getYear()+' '+c.getMonth()})
 if(m[0]===m[1])throw Error(stamp)
 let extra=y==2024&&i===1
 note('bazi',y+'.'+(i+1),stamp+' '+s+'（UTC+8），节前两分钟与节后两分钟的年柱、月柱为 '+m.join(' → ')+'。独立太阳黄经求解与历法库时刻相差 '+Math.abs(delta)+' 秒。',stamp+' '+E[i]+' (UTC+8). Year and month pillars two minutes before and after: '+m.join(' → ')+'. Independent solar longitude and calendar estimates differ by '+Math.abs(delta)+' seconds.','lunar astro'+(extra?' spring':''),{term:s,stamp,solar_deg:lon,independent:fmt(at),delta_seconds:delta,before:m[0],after:m[1],kind:'computed'})
 })
}
for(let y=1986;y<=1991;y++)for(let start of [true,false]){
 let month=start?y==1986?5:4:9,day=y===1986&&start?4:11
 while(new Date(Date.UTC(y,month-1,day)).getUTCDay()!==0)day++
 let date=new Date(Date.UTC(y,month-1,day)).toISOString().slice(0,10),time=start?'02:30':'01:30'
 note('astro',date,date+' 上海 '+time+(start?' 是夏令时跳过的时间。请复核钟表记录。':' 出现两次，需在 UTC+9、UTC+8 中确认。'),date+' Shanghai '+time+(start?' was skipped. Check the recorded clock time.':' occurred twice. Resolve UTC+9 versus UTC+8.'),'cn',{date,zone:'Asia/Shanghai',kind:'timezone',time,count:start?0:2})
}
note('astro','hk79','1979 年香港在 5 月 13 日至 10 月 21 日实行夏令时间。7 月 1 日中午应按 UTC+9 换算。','Hong Kong observed summer time from May 13 to October 21 in 1979. Use UTC+9 for July 1 at noon.','dst')
note('bazi','near','香港天文台标出 2083 立春、2051 与 2084 春分等临近午夜的日期风险。以实际时刻和时区比较，春分不是本库切月点。','HKO flags dates close to midnight including Lichun 2083 and the March equinox in 2051 and 2084. Compare instants. The equinox does not start a month here.','hk')
note('bazi','clock','《三命通会》四库本卷二讨论一昼夜百刻的计时语境。校读时应先确认具体版本和单位，不能直接把所有刻数按十五分钟代入现代排盘。','The Siku edition of San Ming Tong Hui, volume 2, discusses a hundred ke per day. Check units and edition before treating a ke as fifteen minutes.','si b')
note('astro','pole','高纬度采用 Placidus 或 Koch 宫制时，Swiss Ephemeris 可能退回 Porphyry。对照盘前需先核对返回状态。本页只用整宫制。','Swiss Ephemeris can fall back to Porphyry at polar latitudes for Placidus or Koch. Check status before comparing charts. This app uses whole signs.','pole')
note('tarot','eight','韦特在力量牌章节说明了与正义的编号调整。本库力量 VIII、正义 XI。导入别的牌组先确认牌名与编号。','Waite discusses switching Strength and Justice. Here Strength is VIII and Justice XI. Verify names and numbering before importing other decks.','waite')
note('tarot','sola','大都会艺术博物馆将 Sola-Busca 介绍为早期完整的 78 张牌组。不能仅凭 78 张就认定使用韦特图像或释义。','The Met discusses the complete early Sola-Busca deck. A count of 78 alone does not identify Waite imagery or meanings.','met')
fs.writeFileSync(out+'boundary.jsonl',db.map(r=>JSON.stringify(r)).join('\n')+'\n')
console.log(db.length,Math.max(...db.filter(x=>x.term).map(x=>Math.abs(x.delta_seconds))),db.find(x=>x.id==='edge.2024.2'))
