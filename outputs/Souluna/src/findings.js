// "What your charts show": facts computed from the birth details. No model output is used here.
import flights from './flights.json'
import planets from './planets.json'
import {fromBooks,practice,fromHouses,fromPlanet,cite} from './cites.js'
import {topicRows} from './reading.js'
import {strength,listOf,elementWork,elementNames} from './strength.js'
import {stem,branch as br,nth,cap,the,masterOf} from './names.js'
const S='甲乙丙丁戊己庚辛壬癸',B='子丑寅卯辰巳午未申酉戌亥',pad=i=>String(i).padStart(3,'0')
const bodies='Sun Moon Mercury Venus Mars Jupiter Saturn Uranus Neptune Pluto'.split(' ')
export const starQuestion=q=>[[/驿马|驛馬|travell?ing horse/i,'Traveling Horse'],[/桃花|peach blossom/i,'Peach Blossom'],[/华盖|華蓋|canopy/i,'Canopy'],[/将星|將星|general star/i,'General Star'],[/喜用神|用神|喜神|忌神|身强|身弱|身旺|日主[强弱旺]|五行|[补缺][木火土金水](?!星)|(?:add|need|get|boost|balance|increase)\b[^.?!]{0,14}\b(?:wood|fire|earth|metal|water)\b(?! sign)|my elements|favou?rable elements?|useful god|balancing elements?/i,'Balance']].filter(([r])=>r.test(q)).map(x=>x[1])
const starName={'Traveling Horse':'驿马','Peach Blossom':'桃花','Canopy':'华盖','General Star':'将星'}
const starText={
 'Traveling Horse':['传统上看作变动多的标志，常应在出差、搬家、换城市或远行上','Traditionally a sign of movement: work trips, moving house, changing city or long journeys'],
 'Peach Blossom':['传统上看作人缘和异性缘好，容易让人注意到你','Traditionally a sign of charm and attention from others'],
 'Canopy':['传统上看作喜欢独处、有艺术或钻研的天分','Traditionally a sign of solitude, art and deep study'],
 'General Star':['传统上看作有主见、能带人','Traditionally a sign of leadership and firm views']}
const starFor={abroad:['Traveling Horse'],move:['Traveling Horse'],study:['Traveling Horse','Canopy'],love:['Peach Blossom'],marriage:['Peach Blossom'],career:['General Star'],academics:['Canopy'],friends:['Peach Blossom'],growth:['Canopy','General Star']}
// Traditional life areas of the four pillars.
const pillar=[['年柱','Year','早年和老家','early life and family background'],['月柱','Month','青年时期和工作','young adulthood and work'],['日柱','Day','自己和伴侣','yourself and your partner'],['时柱','Hour','往后的日子和晚辈','later life and the next generation']]
const godText=[["朋友和同辈能帮上忙，自己也有主见。另一面是容易固执，也可能和同辈争同一份资源", "peers help you, and you know your own mind. The flip side is stubbornness and rivalry over the same things"],
 ["敢闯，适合创业和拉人脉。另一面是花钱冲动，和人合伙时钱要说清", "you are bold and good at networking or starting a business. The flip side is impulsive spending, so be clear about shared money"],
 ["有才华，脾气温和，会享受生活，喜欢的事容易做好。另一面是太安逸，会错过机会", "you are talented, easygoing and enjoy life. The flip side is getting too comfortable and missing chances"],
 ["聪明、会表达、敢创新。另一面是傲气和没耐心，容易顶撞上级", "you are clever, expressive and inventive. The flip side is pride and impatience, and clashes with bosses"],
 ["工资以外的收入，脑子活，出手大方。另一面是容易冒险投资", "income beyond a salary, quick thinking and generosity. The flip side is risky investments"],
 ["稳定的收入，也会打理钱。另一面是太拼，或者把钱看得太重", "steady income and good money habits. The flip side is overwork or caring too much about money"],
 ["有胆量、果断，在压力大、竞争强的地方反而能出成绩。另一面是冲动，爱硬碰硬", "you are brave and decisive, and do well under pressure and competition. The flip side is recklessness and head-on conflict"],
 ["守规矩、负责任，容易得到信任和升职，考公、进大机构也看它。另一面是压力大，被规矩框住", "you are responsible and earn trust and promotion. It is also linked to civil service and large organizations. The flip side is stress and feeling boxed in by rules"],
 ["直觉好、想法特别，适合研究、艺术和冷门技能。另一面是想太多、多疑，容易一个人闷着", "you have good instincts and unusual ideas, which suit research, art or niche skills. The flip side is overthinking, suspicion and isolation"],
 ["爱学习，升学和考试多看它，也容易遇到肯帮你的长辈和老师。另一面是依赖别人，或者拖着不动", "you like to learn, do well with study and exams, and attract helpful mentors. The flip side is depending on others or putting things off"]]
const palaceText=[['像朋友一样平等相处，都不喜欢被管，大事要先说好谁拿主意','equal and friend-like, and neither likes being managed, so agree on who decides the big things'],['两个人都有主见，钱和分工要说清','two strong wills, so be clear about money and roles'],['感情细腻，相处浪漫，愿意花心思让对方开心','a romantic, thoughtful bond where making each other happy matters'],['说话直接，眼光高、要求也多，吵架时先停一停再开口','direct talk and high standards, so pause before you speak in an argument'],['看重大方、会生活的人，花钱上要有共识','drawn to generous people, and spending needs agreement'],['很重视伴侣和家，过日子踏实，花钱会精打细算，也别省过了头','you value your partner and home and are careful with money, so do not be too frugal'],['伴侣多半个性强、有魄力，也容易有压力，需要好好说话、互相留空间','a partner with a strong will, and some pressure, so talk kindly and leave each other room'],['看重名分和责任，关系踏实，也别让规矩多过热情','commitment and duty matter, and the bond is steady, so do not let rules crowd out warmth'],['需要独处和精神上的共鸣，话要主动说出口','time alone and a meeting of minds, so say things aloud'],['看重照顾和包容，也别变成谁当谁的家长','care and tolerance, without one of you acting as the parent']]
const area=[['自己和性格','self'],['收入','income'],['学习和沟通','learning and communication'],['家和住处','home'],['恋爱和创作','romance and creativity'],['日常工作','daily work'],['伴侣和合作','partnership'],['共同财务','shared money'],['远行和留学','travel and higher study'],['事业','career'],['朋友和圈子','friends and groups'],['独处和幕后','solitude and private matters']]
export function findings(m,charts,{t,en,by}){
 const [,b,w]=charts,L=+!!en,rows=[],refs=[],asked=starQuestion(m.q),keys=m.keys.slice(0,2),all=Object.values(by)
 const add=(source,ok,tag,head,text,src)=>{if(!rows.some(r=>r.head===head))rows.push({source,ok,tag,head,text,src})}
 const god=i=>by['bazi.'+pad(23+i)][L?'title_en':'title'],planet=i=>by['astro.'+pad(13+i)][L?'title_en':'title']
 const now=new Date(Date.now()-34*864e5).getUTCFullYear()// The BaZi year turns in early February.
 if(b?.near)add('bazi',null,'',t('出生时间太靠近交节，八字先不下结论','Your birth is too close to a solar-term boundary for a firm BaZi reading'),t('请先核对准确的出生时间。','Please confirm the exact birth time first.'))
 else if(b){
  const p=b.pillars,branch=p.map(x=>x[1])
  for(const star of [...new Set([...asked,...keys.flatMap(k=>starFor[k]||[])])]){
   const name=t(starName[star],star),spots=new Map(),targets=[]
   for(const n of [0,2]){
    const row=all.find(x=>x.star===star&&x.anchor_group?.includes(branch[n]));if(!row)continue
    refs.push(row.id);targets.push([n,row.target_branch])
    branch.forEach((v,i)=>{if(i!==n&&v===row.target_branch)spots.set(i,v)})
   }
   if(!targets.length)continue
   const base=targets.map(([n,v])=>t(pillar[n][0]+branch[n]+'对应'+v,'your '+pillar[n][1]+' branch, '+br(branch[n],en)+', points to '+br(v,en))).join(t('，','; '))
   if(spots.size){
    const where=[...spots].map(([i,v])=>t(pillar[i][0]+'的'+v,pillar[i][1]+' pillar, '+br(v,en))).join(t('、',', '))
    add('bazi',true,name,t('有'+name+'：在'+where,'You have the '+star+': '+where),starText[star][L]+t('。落在','. Here it relates to ')+[...spots.keys()].map(i=>pillar[i][2+L]).join(t('、',' and '))+t('这一块。','.'),[...practice('star',star),...fromBooks('SM')])
   }else{
    let extra=''
    if(star==='Traveling Horse'||star==='Peach Blossom'){
     const years=[...new Set(targets.map(x=>x[1]))].map(v=>{let y=now;while(B[(y+8)%12]!==v)y++;return [y,v]}).sort((x,y)=>x[0]-y[0])
     extra=t('传统上会等流年补上，最近的是 ','Traditionally, you then look for years that bring it in. The next ones are ')+years.map(([y,v])=>t(y+' 年（'+v+'年）',y+' ('+br(v,en)+')')).join(t('、',', '))+t('。','.')
    }
    add('bazi',false,name,t('没有'+name,'No '+star),cap(base)+t('，其他柱里都没有。',', but none of the other pillars have it. ')+extra,fromBooks('SM'))
   }
  }
  if(keys.some(k=>k==='love'||k==='marriage')){
   const d=B.indexOf(branch[2]),main=b.gods.find(g=>g.p===2&&g.hidden),clash=[],join=[]
   branch.forEach((v,i)=>{if(i===2)return;const o=B.indexOf(v);if((o+6)%12===d)clash.push(i);if((o+d)%12===1)join.push(i)})
   const at=a=>a.map(i=>t(pillar[i][0]+branch[i],'your '+pillar[i][1]+' branch, '+br(branch[i],en))).join(t('、',', '))
   refs.push(b.dayId)
   add('bazi',null,'',t('夫妻宫（日支）是'+branch[2]+(main?'，藏'+god(main.index):''),'Your partner palace (day branch) is '+br(branch[2],en)+(main?', with '+god(main.index)+' inside':'')),(main?t('相处的主题：','Relationship theme: ')+palaceText[main.index][L]+t('。','. '):'')+(clash.length?t('和'+at(clash)+'相冲，传统上看作聚少离多或容易有变动，需要多磨合。','It clashes with '+at(clash)+'. Traditionally that means time apart or changes that take patience. '):'')+(join.length?t('和'+at(join)+'相合，传统上看作关系比较容易黏在一起。','It combines with '+at(join)+'. Traditionally that means a natural pull to stay together.'):'')+(!clash.length&&!join.length?t('没有和其他柱相冲或六合，比较平稳。','It neither clashes nor combines with your other pillars, which reads as steady.'):''),main?practice('palace',main.index):undefined)
   if(b.sex==='1'||b.sex==='0'){
    const want=b.sex==='1'?[5,4]:[7,6],hit=b.gods.filter(g=>want.includes(g.index)),label=t('配偶星','Partner star')
    add('bazi',!!hit.length,label,hit.length?t('有配偶星：','Partner star present: ')+[...new Set(hit.map(g=>t(pillar[g.p][0]+(g.hidden?'藏干':'天干')+god(g.index),god(g.index)+' in the '+pillar[g.p][1]+' pillar'+(g.hidden?' (hidden)':''))))].join(t('、',', ')):t('四柱里没看到配偶星（'+want.map(god).join('、')+'）','No partner star ('+want.map(god).join(', ')+') in the four pillars'),hit.length?(hit.some(g=>!g.hidden)?t('出现在天干，传统上看作感情线索比较明显。','It is out in the open, so relationships are a visible theme for you.'):t('只藏在地支里，传统上看作缘分来得慢一些、比较低调。','It is tucked away in the branches, traditionally a sign that love comes later or more quietly.')):t('传统上会看大运和流年来补，不等于没有姻缘。','You would then look at later luck cycles. It does not mean you will not find someone.'))
   }
  }
  const want=[...new Set(keys.filter(k=>!['abroad','move','love','marriage'].includes(k)).flatMap(k=>topicRows.find(r=>r.topic===k&&r.domain==='bazi').gods))],miss=[]
  for(const i of want){
   refs.push('bazi.'+pad(23+i));const hit=b.gods.filter(g=>g.index===i)
   if(!hit.length){miss.push(god(i));continue}
   add('bazi',true,god(i),t('有'+god(i)+'：','You have '+god(i)+': ')+[...new Set(hit.map(g=>t(pillar[g.p][0]+(g.hidden?'藏干':'天干')+g.stem,stem(g.stem,en)+' in the '+pillar[g.p][1]+' pillar'+(g.hidden?' (hidden)':''))))].join(t('、',', ')),cap(godText[i][L])+(hit.some(g=>!g.hidden)?t('。在天干，表现得比较明显。','. It is out in the open, so people notice it.'):t('。只在藏干，平时不太外露。','. It is hidden, so it shows less in daily life.')),[...practice('god',i),...fromBooks('YH')])
  }
  if(miss.length)add('bazi',false,miss.join(t('、',', ')),t('四柱里没有：','Not in the four pillars: ')+miss.join(t('、',', ')),t('只说明这类主题不突出，不代表做不到。','These themes are less prominent. It does not mean you cannot do them.'))
 }
 if(w&&keys.length){
  const house=i=>(Math.floor(w.ps[i]/30)-w.base+12)%12+1,rule=[]
  const topics=keys.map(k=>topicRows.find(r=>r.topic===k&&r.domain==='astro'))
  const houses=[...new Set(topics.flatMap(r=>r.houses.slice(0,keys.length>1?1:2)))],own=[...new Set(topics.flatMap(r=>r.planets.slice(0,1)))].map(x=>bodies.indexOf(x))
  for(const n of houses){
   const h=w.houses[n-1];refs.push(h.entry);rule.push(h.idx)
   add('astro',null,'',t(n+'宫（'+area[n-1][0]+'）的宫主星'+planet(h.idx)+'落在'+h.h+'宫（俗称 '+n+' 飞 '+h.h+'）','The ruler of your '+nth(n)+' house ('+area[n-1][1]+'), '+the(planet(h.idx))+', sits in your '+(h.h===n?'own ':'')+nth(h.h)+' house'),flights[n+'.'+h.h][L]+t('。','.'),fromHouses(n,h.h,flights[n+'.'+h.h][2]))
   const inside=w.ps.map((_,i)=>i).filter(i=>house(i)===n)
   for(const i of inside){refs.push('astro.house.'+bodies[i]+'.'+n);add('astro',true,t(n+'宫'+planet(i),planet(i)+' in the '+nth(n)+' house'),t(planet(i)+'就在'+n+'宫（'+area[n-1][0]+'）里',cap(the(planet(i)))+' is right in your '+nth(n)+' house ('+area[n-1][1]+')'),planets[bodies[i]+'.'+n][L]+t('。','.'),fromPlanet(bodies[i],n))}
   if(!inside.length&&n===houses[0])add('astro',false,t(n+'宫行星','planets in the '+nth(n)+' house'),t(n+'宫里没有行星','No planets in your '+nth(n)+' house'),t('很常见，看上面宫主星落在哪里就行。','This is common. The house ruler above tells the story instead.'))
  }
  for(const i of own){const n=house(i);if(houses.includes(n))continue;refs.push('astro.house.'+bodies[i]+'.'+n);add('astro',null,'',t(planet(i)+'落在'+n+'宫（'+area[n-1][0]+'）',cap(the(planet(i)))+' is in your '+nth(n)+' house ('+area[n-1][1]+')'),planets[bodies[i]+'.'+n][L]+t('。','.'),fromPlanet(bodies[i],n))}
  for(const [i,j,id,off] of w.aspects.filter(([i,j])=>i===rule[0]||j===rule[0]).slice(0,2)){
   const a=by[id].angle,o=i===rule[0]?j:i,easy=[60,120].includes(a),hard=[90,180].includes(a);refs.push(id)
   const kind=t({0:'合相',60:'六合',90:'刑',120:'拱',180:'冲'},{0:'conjunct',60:'sextile',90:'square',120:'trine',180:'opposite'})[a]
   add('astro',null,'',t(houses[0]+'宫主'+planet(rule[0])+'和'+planet(o)+'成'+kind+'（差 '+off.toFixed(1)+'°）',cap(the(planet(rule[0])))+', ruler of your '+nth(houses[0])+' house, is '+kind+' '+the(planet(o))+' ('+off.toFixed(1)+'° orb)'),easy?t(planet(o)+'落在'+house(o)+'宫（'+area[house(o)-1][0]+'），这一块比较容易帮上忙。',cap(the(planet(o)))+' is in your '+nth(house(o))+' house ('+area[house(o)-1][1]+'), so that area tends to help.'):hard?t(planet(o)+'落在'+house(o)+'宫（'+area[house(o)-1][0]+'），两边容易拉扯，需要多协调。',cap(the(planet(o)))+' is in your '+nth(house(o))+' house ('+area[house(o)-1][1]+'), so the two can pull against each other.'):t('两颗星挨在一起，两件事常一起出现：'+area[house(o)-1][0]+'。','The two work as a pair, so this often shows up around '+area[house(o)-1][1]+'.'))
  }
 }
 if(b&&!b.near&&keys.length)rows.unshift({source:'bazi',ok:null,tag:'',base:true,head:t('日主是','Your Day Master is ')+by['bazi.'+pad(1+S.indexOf(b.pillars[2][0]))][L?'title_en':'title']+t('，也就是盘里看你自己的那个字',' (the part of the chart that stands for you)'),text:t('传统上','Traditionally ')+masterOf(b.pillars[2][0],L)+t('。','.'),src:[...practice('master',S.indexOf(b.pillars[2][0])),...fromBooks('DT')]})
 if(b&&!b.near&&(keys.length||asked.includes('Balance'))&&b.pillars.length===4){
  const s=strength(b.pillars),good=listOf(s.good,en),bad=listOf(s.bad,en),name=t({strong:'日主偏强',weak:'日主偏弱',even:'日主不强不弱',special:'日主的力量几乎一边倒'}[s.level],{strong:'Your Day Master is on the strong side',weak:'Your Day Master is on the weak side',even:'Your Day Master is about balanced',special:'Your chart leans almost entirely one way'}[s.level])
  const how={strong:t('力气足，要有地方用。多表达、多做事、多担责任，比一个人闷着好','You have energy to spare and need somewhere to put it. Making things, earning and taking on responsibility suit you better than holding back'),weak:t('先把自己养足再往外冲。多学东西，多找肯帮你的长辈和同伴，别一个人硬扛','Build yourself up before you push. Learning, mentors and good company help more than carrying it alone'),even:t('没有特别缺的，年份好坏对你影响小一些','Nothing is badly missing, so good and bad years swing you less'),special:t('这种盘老师傅要当面细看，规则可能反过来，这里不下结论','Practitioners judge charts like this by hand, because the usual rule may be reversed. No conclusion is drawn here')}[s.level]
  rows.splice(keys.length?1:0,0,{source:'bazi',ok:null,tag:'',base:true,quiet:!good,head:name+(good?t('，喜用神是'+good,', and '+good+(s.good.length>1?' help':' helps')+' balance it'):''),text:how+t('。','.')+(s.season>=0?(s.season===1?t('你生在冬天，盘里又缺火，所以火也算进来。',' You were born in winter with little Fire in the chart, so Fire counts too.'):t('你生在夏天，盘里又缺水，所以水也算进来。',' You were born in summer with little Water in the chart, so Water counts too.')):'')+(bad?s.level==='strong'?t(bad+'已经够多了，不用再添。',' You already have plenty of '+bad+'.'):t('比较耗你的是'+bad+'。',' '+bad+(s.bad.length>1?' wear':' wears')+' you down more.'):''),src:[...practice('method',s.season>=0&&good?(s.season===1?'冬':'夏'):s.level==='special'?'从格':'扶抑')]})
 }
 if(b&&!b.near&&b.pillars.length===4&&(asked.includes('Balance')||keys.some(k=>['career','money','academics','study','growth'].includes(k)))){
  const s=strength(b.pillars),at=rows.findIndex(r=>r.src&&r.head.includes(t('喜用神是','balance it'))||r.head.includes('helps balance it'))
  if(s.good.length)rows.splice(at+1,0,{source:'bazi',ok:null,tag:'',base:true,head:t('喜用神落在做事上，是这几类','In work, your balancing elements are'),text:s.good.map(x=>elementNames[L][x]+t('是',' is ')+elementWork[x][L]).join(t('；','. '))+t('。做的事对得上就算，不看公司叫什么，也不用为了补五行去换工作。','. What you do counts, not what the company is called, and there is no need to change jobs to add an element.'),src:practice('method','五行')})
 }
 const lead=w&&keys.length?w.houses[topicRows.find(r=>r.topic===keys[0]&&r.domain==='astro').houses[0]-1]:null
 return {lead:lead&&t(lead.n+'宫主落在'+lead.h+'宫',nth(lead.n)+' house ruler in the '+nth(lead.h)),rows,clock:b?.clockNote||'',refs:[...new Set(refs)].filter(id=>by[id])}
}
// Closed until clicked. The summary line says what is inside. `m.open` remembers what the reader opened.
export const fold=(key,title,sum,body,m,esc)=>'<details class="fold" data-fold="'+key+'"'+(m.factOnly||m.open?.[key]?' open':'')+'><summary><b>'+title+'</b>'+(sum?'<span>'+esc(sum)+'</span>':'')+'</summary>'+body+'</details>'
export function showFindings(f,m,{t,en,esc,keys,labels}){
 if(!f.rows.length)return ''
 const topic=m.keys.slice(0,2).map(k=>labels[keys.indexOf(k)]).filter(Boolean).join(t('、',' and '))
 const group=(s,title)=>{
  const x=f.rows.filter(r=>r.source===s);if(!x.length)return ''
  const tags=ok=>x.filter(r=>r.ok===ok&&r.tag).map(r=>r.tag).join(t('、',', ')),yes=tags(true),no=tags(false)
  const sum=[yes&&t('找到：','Found: ')+yes,s==='astro'&&f.lead,no&&t('没有：','Not found: ')+no].filter(Boolean).join(t('；','. '))
  return fold(s,title,sum,'<ul>'+x.map(r=>'<li class="'+(r.ok===true?'yes':r.ok===false?'no':'')+'"><b>'+esc(r.head)+'</b><span>'+esc(r.text)+'</span>'+cite(r.src,{t,en})+'</li>').join('')+'</ul><small>'+t('位置由你的出生资料直接算出，含义是传统说法。没有标来源的，由本项目按常见说法撰写。'+(s==='bazi'?'命理师的说法是网上公开的文章，用自己的话写，不代表准。喜用神用的是扶抑法，再看冬夏调候，各派算法不同。'+f.clock:''),'Placements are calculated from your birth details. Meanings are traditional. Lines without a source were written for this app from common tradition.'+(s==='bazi'?' Practitioner sources are public articles, reworded here, and do not prove a reading right. Balancing elements use the support-and-restrain method with a seasonal check, and schools differ. '+f.clock:''))+'</small>',m,esc)
 }
 return '<section class="findings"><h3>'+t('你的盘里有什么','What your charts show')+(topic?' · '+esc(topic):'')+'</h3>'+group('bazi',t('八字','BaZi'))+group('astro',t('星盘','Birth chart'))+'</section>'
}
