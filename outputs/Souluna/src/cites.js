// Where each traditional meaning comes from, with a link the reader can open.
// The wording on the page is our own. A source here means another author says something similar, not that it is accurate.
const W='first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth'.split(' '),N='1st 2nd 3rd 4th 5th 6th 7th 8th 9th 10th 11th 12th'.split(' ')
const kery=x=>['Kerykeion','https://kerykeion.net/content/learn-astrology/'+x]
const wiki=(z,e,p)=>[[z,e],'https://zh.wikisource.org/wiki/'+encodeURI(p)]
const books={
 DT:wiki('《滴天髓阐微》','Di Tian Sui (classic)','滴天髓闡微'),YH:wiki('《渊海子平》','Yuan Hai Zi Ping (classic)','淵海子平'),SM:wiki('《三命通会》卷二','San Ming Tong Hui, vol. 2 (classic)','三命通會/卷二'),
 Y:['Skillon · Peter Yap','https://www.skillon.com/bazi-feng-shui.cfm/topic/2733/BaZi-A-Deeper-Understanding-of-the-Ten-Gods'],
 V:[['看中国 · 十神详解','Secret China · Ten Gods'],'https://www.secretchina.com/news/b5/2014/04/11/536903.html'],
 N:[['新浪 · 十天干','Sina · Ten Stems'],'https://sina.cn/news/detail/5273589855290252.html'],
 D:['DEV · Day Masters','https://dev.to/han_han_31f4e9c28f1c00b8e/how-to-find-your-day-master-the-10-types-explained-n90'],
 E:[['网易号 · 日坐十神','NetEase · Partner palace'],'https://www.163.com/dy/article/F29VGDF305483PLJ.html'],
 YX:wiki('《玉匣记》李淳风六壬时课','Yu Xia Ji (almanac)','玉匣記'),MH1:wiki('《梅花易数》卷一','Mei Hua Yi Shu, vol. 1','梅花易數/卷一'),MH2:wiki('《梅花易数》卷二','Mei Hua Yi Shu, vol. 2','梅花易數/卷二'),DX:wiki('《周易》大象','I Ching, Great Image','周易/大象'),TZ:wiki('《奇门遁甲统宗》','Qi Men Dun Jia Tong Zong','奇門遁甲統宗'),YB:wiki('《烟波钓叟歌》','Song of the Misty Waves','煙波釣叟歌'),
 WT:[['韦特《塔罗图解》','Waite, Pictorial Key to the Tarot'],'https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot']}
export const fromBooks=s=>s.split(' ').map(k=>books[k])
export const fromHouses=(n,h,s)=>s.split(' ').map(k=>({
 A:['Astrofix','https://astrofix.net/ruler-of-the-'+N[n-1]+'-house-in-houses-astrology/'],
 C:['Cafe Astrology','https://cafeastrology.com/natal/rulersofhousesinhouses.html'],
 I:[['爱星盘','Ixingpan'],'https://www.ixingpan.com/article/2010.html'],
 K:kery('natal-'+W[n-1]+'-house-ruler-'+W[h-1]+'-house'),
 P:['The Astrology Podcast','https://theastrologypodcast.com/transcripts/tap-ep-442-transcript-the-rulers-of-the-houses-in-astrology/'],
 S:[['新浪','Sina'],'https://www.sina.cn/news/detail/5259446818967156.html']})[k])
export const fromPlanet=(body,h)=>{const b=body.toLowerCase();return [['Cafe Astrology','https://cafeastrology.com/'+(['moon','mercury','venus','mars'].includes(b)?'natal/':'articles/')+b+'inhouses.html'],kery('natal-'+b+'-'+W[h-1]+'-house')]}
export const link=([name,url],en)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+(Array.isArray(name)?name[+en]:name)+'</a>'
export const cite=(src,{t,en})=>src?.length?'<cite>'+t('来源：','Source: ')+src.map(x=>link(x,en)).join(t('、',', '))+'</cite>':''
// Which facts a paragraph talks about: a named card, a year, a star, or enough of the same uncommon words.
const grams=(s,en)=>new Set(en?(s.toLowerCase().match(/[a-z]{4,}/g)||[]).map(w=>w.replace(/(?:ing|ed|es|s)$/,'')):(s.match(/[一-鿿]+/g)||[]).flatMap(r=>[...r].slice(1).map((c,i)=>r[i]+c)))
const common=en=>en?/^(?:your|with|that|this|have|from|when|what|they|them|about|house|ruler|people|thing|need|like|make|good|more|than|time|want|traditional|chart|life|into|also|other|often|year|love|work)$/:/^(?:你的|自己|喜欢|容易|传统|统上|上看|看作|有时|时候|别人|什么|这个|一个|事情|很多|可能|也容|宫主|主星|落在|俗称|的宫|的时|说法|老说|看重|不太|真正)$/
export function mark(paragraphs,facts,en){
 const sets=facts.map(f=>grams(f.text,en)),count=new Map()
 for(const s of sets)for(const g of s)count.set(g,(count.get(g)||0)+1)
 return paragraphs.map((p,n)=>{
  if(!n&&/盘和牌里看不出来|盘和牌都算不出|^A (?:reading cannot|lottery draw)|no reading can tell/.test(p))return []// The fixed first line about results draws on nothing.
  if(n&&n===paragraphs.length-1&&/[?？]\s*$/.test(p))return []// The closing question draws on nothing.
  const own=grams(p,en),scored=[]
  facts.forEach((f,i)=>{
   if(!f.label)return
   let score=0
   if(f.card)score=p.includes(f.card)?9:0
   else if(f.source==='time'){const y=f.text.match(/^20\d\d/);score=y&&p.includes(y[0])?9:0}
   else{
    if(f.tag&&p.includes(f.tag))score=9
    else for(const g of sets[i])if(own.has(g)&&!common(en).test(g)&&count.get(g)<3)score++
   }
   if(score>=(en?3:4))scored.push([score,i])
  })
  return scored.sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]).sort((a,b)=>a-b)
 })
}
