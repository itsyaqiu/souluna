// The past ten years, this year and the next five for a topic, by traditional rules: year pillars, luck decades, and Jupiter and Saturn transits.
// Everything here is calculated. The model only gets to retell it.
import {GeoVector,Ecliptic,MakeTime} from 'astronomy-engine'
import {topicRows} from './reading.js'
import {fold} from './findings.js'
import {livedTop,livedRow,livedEnd} from './lived.js'
import {strength,favor,listOf,element,HIDE} from './strength.js'
import {stem,branch as br,pillar,nth,cap} from './names.js'
const S='甲乙丙丁戊己庚辛壬癸',B='子丑寅卯辰巳午未申酉戌亥',DAY=864e5
export const timing=q=>/哪年|哪月|几月|几号|什么时候|多久|今年|明年|后年|何时|流年|运势|走势|预测|20\d\d|\bwhen\b|next year|this year|what year|timing|predict|forecast|how long/i.test(q)
export const looksBack=q=>/以前|过去|从前|之前|曾经|当年|前几年|这些年|这几年|去年|前年|往回|倒推|in the past|used to|past (?:few )?years|last year|looking back|have i been|so far|\b(?:was|were) (?:my|i)\b/i.test(q)
// Safety matters and stated boundaries are not fortune-telling questions.
export const serious=q=>/打我|打了我|家暴|推了我|威胁我|跟踪|强迫|自杀|自残|不想活|活不下去|轻生|hit me|beat me|abus|threaten|stalk|suicid|kill myself|self.harm|别再联系|别找|不要联系|拉黑|拒绝联系|no contact|blocked me|not to contact|not to visit/i.test(q)
const godYear=[
 ['有同辈帮忙，但也容易各做各的','peers can help, though everyone has their own agenda'],['竞争和花销容易变多','more competition and spending'],['适合拿手艺和作品说话','a good year to show your craft and work'],['想法多、敢突破，和上级容易有摩擦','bold ideas, with some friction around bosses'],['机动收入和外面的机会变多','more outside opportunities and side income'],['稳定收入这一块有起色','steadier income'],['压力和竞争变大，也会推着你往上走','more pressure and competition, which can push you up'],['正式的职位、名分、合同比较容易谈成','formal roles, titles and contracts come forward'],['适合学冷门本事、换赛道','a good time to learn a niche skill or change direction'],['证书、文书和贵人帮忙比较明显','credentials, paperwork and mentors work in your favor']]
const weights={career:{7:2,4:1,5:1,9:1,2:1,6:1,1:-1,3:-1},money:{4:2,5:2,2:1,3:1,0:-1,1:-1},study:{9:2,8:1,7:1,1:-1},academics:{9:2,8:1,7:1,1:-1},friends:{0:1,2:1,1:-1},growth:{8:1,2:1,9:1,6:1},family:{9:1,0:1,3:-1}}
const area=[['自己','self'],['收入','income'],['学习和沟通','learning'],['家和住处','home'],['恋爱','romance'],['日常工作','daily work'],['伴侣','partnership'],['共同财务','shared money'],['远行和留学','travel and study abroad'],['事业','career'],['朋友圈子','friends'],['独处和幕后','private matters']]
export const levels=[['阻力较多','Uphill'],['平稳','Steady'],['略有助力','Favorable'],['机会较多','Strong']]
const level=n=>n<0?0:n===0?1:n<3?2:3
const cache={}
function sky(from,steps=330){
 const key=Math.floor(from/DAY/30)
 return cache[key+'/'+steps]??=['Jupiter','Saturn'].map(p=>Array.from({length:steps},(_,i)=>{const at=key*30*DAY+i*6*DAY;return [at,Math.floor(Ecliptic(GeoVector(p,MakeTime(new Date(at)),true)).elon/30)]}))
}
// Months spent in one sign. A short retrograde exit does not split the stay.
export function stays(now,sign,planet,steps){
 const out=[]
 for(const [at,s] of sky(now,steps)[planet]){if(s!==sign)continue;const l=out.at(-1);if(l&&at-l[1]<270*DAY)l[1]=at;else out.push([at,at])}
 return out.filter(([a,b])=>b-a>45*DAY&&b>now)
}
export function forecast(m,charts,{t,en,by},now=Date.now()){
 const [,b,w]=charts,L=+!!en,keys=m.keys.slice(0,2),bz=b&&!b.near?b:null
 if(!keys.length||!bz&&!w||serious(m.q))return null
 const d=new Date(now),y0=d.getUTCFullYear()+(d.getUTCMonth()>9?1:0)// Late in the year, start with the next one.
 const has=(...k)=>k.some(x=>keys.includes(x)),god=i=>by['bazi.'+String(23+i).padStart(3,'0')][L?'title_en':'title']
 const month=ms=>{const x=new Date(ms);return t(x.getUTCFullYear()+'年'+(x.getUTCMonth()+1)+'月',['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][x.getUTCMonth()]+' '+x.getUTCFullYear())}
 // The main house of each topic counts most. The second one only adds Jupiter's support.
 const LOOK=1100*DAY,list2=keys.map(k=>topicRows.find(r=>r.topic===k&&r.domain==='astro').houses),main=[...new Set(list2.map(h=>h[0]))]
 // Looking back starts three years early, so a long stay keeps its true first month.
 const passesFrom=(at,steps)=>w?[...new Set([...main,...list2.map(h=>h[1])])].flatMap(n=>(main.includes(n)?[0,1]:[0]).flatMap(p=>stays(at,(w.base+n-1)%12,p,steps).map(([a,z])=>({n,p,a,z})))):[]
 const master=bz&&S.indexOf(bz.pillars[2][0]),branch=bz&&bz.pillars.map(x=>x[1])
 const rel=u=>((Math.floor(u/2)-Math.floor(master/2)+5)%5)*2+(u+master)%2
 const look=star=>new Set([0,2].map(n=>Object.values(by).find(x=>x.star===star&&x.anchor_group?.includes(branch[n]))?.target_branch).filter(Boolean))
 const horse=bz&&has('abroad','move','study')?look('Traveling Horse'):new Set(),bloom=bz&&has('love','marriage')?look('Peach Blossom'):new Set()
 const own=bz&&bz.pillars.length===4?strength(bz.pillars):null
 const make=(y,passes,old)=>{
  const s=(y-4)%10,v=(y-4)%12,why=[],plain=[],rules=[];let score=0
  // The page shows the full reason. The model gets the last part, in everyday words.
  const add=(code,n,z,e,pz,pe)=>{score+=n;rules.push(code);why.push(t(z,e));plain.push(t(pz,pe))}
  if(bz){
   const g=rel(s),dayV=B.indexOf(branch[2])
   if(horse.has(B[v]))add('horse',2,'流年'+B[v]+'补上驿马，出行、搬家、换城市的线索变强','the year branch, '+br(B[v],en)+', brings in your Traveling Horse, a sign of travel and moving','出门、搬家、换城市的机会变多','more chances to travel, move or change cities')
   else if(has('abroad','move')&&(v+6)%12===dayV)add('moved',1,'流年'+B[v]+'冲日支'+branch[2]+'，传统上看作容易换环境','the year branch, '+br(B[v],en)+', clashes with your day branch, traditionally a change of scenery','容易换个环境','a change of scenery is likely')
   if(bloom.has(B[v]))add('bloom',2,'流年'+B[v]+'是你的桃花，认识人和被注意到的机会多','the year branch, '+br(B[v],en)+', is your Peach Blossom, so you meet more people and get noticed','认识人的机会多，容易被注意到','you meet more people and get noticed')
   if(has('love','marriage')){
    if((v+dayV)%12===1)add('join',has('marriage')?2:1,'流年'+B[v]+'和夫妻宫相合，关系比较容易走近','the year branch, '+br(B[v],en)+', combines with your partner palace, which brings people closer','关系比较容易走近','it is easier to get close')
    if(v!==dayV&&v%4===dayV%4)add('half',1,'流年'+B[v]+'和夫妻宫半合，相处比较容易有进展','the year branch, '+br(B[v],en)+', partly combines with your partner palace, which helps a relationship move forward','相处比较容易有进展','a relationship moves forward more easily')
    if((v+6)%12===dayV)add('clash',-1,'流年'+B[v]+'冲夫妻宫，容易有变动，要多磨合','the year branch, '+br(B[v],en)+', clashes with your partner palace, so expect some changes and be patient','两个人容易有变动，要多磨合','expect some changes between you two, so be patient')
    if(bz.sex==='1'&&(g===4||g===5)||bz.sex==='0'&&(g===6||g===7))add('spouse',2,'流年天干'+S[s]+'是你的配偶星，感情的事比较容易摆上台面','the year stem, '+stem(S[s],en)+', is your partner star, so relationships come out into the open','感情的事容易摆上台面','relationships come out into the open')
   }
   const f=own?favor(own,S[s]+B[v]):0
   // For a strong chart the unfavorable elements pile on, for a weak one they drain.
   const elems=[element(S[s]),element(HIDE[B[v]][0])].filter((x,i,a)=>a.indexOf(x)===i),full=own?.level==='strong'
   if(f>0)add('help',1,'这年天干地支走'+listOf(elems)+'，正是你的喜用神，底气比较足','the year brings '+listOf(elems,true)+', which balances your chart','这一年底气比较足','you have more behind you this year')
   if(f<0&&full)add('excess',-1,'这年天干地支走'+listOf(elems)+'，你盘里本来就多，容易用力过头','the year brings more '+listOf(elems,true)+', which your chart already has plenty of','这一年容易用力过头，先别急着加码','it is easy to overdo things this year, so do not rush to take on more')
   if(f<0&&!full)add('drain',-1,'这年天干地支走'+listOf(elems)+'，比较耗你，别把摊子铺太大','the year brings '+listOf(elems,true)+', which wears you down','这一年比较耗精力，别把摊子铺太大','this year takes more out of you, so do not spread yourself thin')
   const n=Math.max(...keys.map(k=>weights[k]?.[g]??-9))
   if(n>-9)add('god'+g+(n>0?'+':n<0?'-':''),n,'流年天干'+S[s]+'是'+god(g)+'，'+godYear[g][0],'the year stem, '+stem(S[s],en)+', acts as your '+god(g)+': '+godYear[g][1],godYear[g][0],godYear[g][1])
  }
  // The BaZi year runs from early February to early February.
  const from=Date.UTC(y,1,4),to=Date.UTC(y+1,1,4)
  for(const x of passes){
   if(Math.min(to,x.z)-Math.max(from,x.a)<120*DAY)continue
   const start=!old&&x.a-now<20*DAY?t('现在',''):month(x.a)
   const when=t('（'+start+'到'+month(x.z)+'）',(start?' ('+start+' to ':' (through ')+month(x.z)+')')
   if(x.p===0)add('jupiter',main.includes(x.n)?2:1,'木星走到你的'+x.n+'宫（'+area[x.n-1][0]+'）'+when+'，传统上看作这一块机会变多','Jupiter moves through your '+nth(x.n)+' house ('+area[x.n-1][1]+')'+when+', traditionally a time when more doors open',area[x.n-1][0]+'这一块机会变多'+when,'more doors open in '+area[x.n-1][1]+when)
   else add('saturn',-1,'土星走在你的'+x.n+'宫（'+area[x.n-1][0]+'）'+when+'，进度偏慢、要求偏高，适合打基础','Saturn moves through your '+nth(x.n)+' house ('+area[x.n-1][1]+')'+when+', so things move slowly and ask more of you, which suits laying groundwork',area[x.n-1][0]+'这一块走得慢、要求高，适合打基础'+when,area[x.n-1][1]+' moves slowly and asks more of you, a time for groundwork'+when)
  }
  return {y,name:S[s]+B[v],score,level:level(score),why,plain,rules}
 }
 const ahead=passesFrom(now),rows=Array.from({length:5},(_,i)=>make(y0+i,ahead))
 // Nothing before the age of 16, and none without a birth year. The last row is the current year when the outlook starts with the next one.
 const born=new Date((b||w).ts??NaN).getUTCFullYear(),first=Math.max(y0-10,born+16)
 let past=[]
 if(first<y0){const at=Date.UTC(first,1,4)-LOOK,behind=passesFrom(at,Math.ceil((Date.UTC(y0,1,4)+LOOK-at)/DAY/6));past=Array.from({length:y0-first},(_,i)=>make(first+i,behind,true))}
 const pick=(a,sign)=>a.filter(r=>r.score*sign>0).sort((p,q)=>(q.score-p.score)*sign||q.y-p.y).slice(0,2).sort((p,q)=>p.y-q.y)
 const tied=sign=>{const top=Math.max(...past.map(r=>r.score*sign)),a=top>0?past.filter(r=>r.score*sign===top):[];return a.length&&a.length<4?a:null}
 const good=pick(past,1),hard=pick(past,-1),decade=y=>bz?.luck?.find(x=>x.from<=y&&y<=x.to)
 const top=Math.max(...rows.map(r=>r.score)),best=top>0?rows.filter(r=>r.score===top):[],low=rows.filter(r=>r.score<0)
 const strong=rows.filter(r=>r.level===3)
 const near=rows[0].score+rows[1].score,lean=near>=4?t('近两年偏顺，值得主动推进','the next two years look good, so go for it'):near>0?t('近两年有机会，但要靠自己推','there are openings in the next two years, but you will have to go after them'):near===0?t('近两年比较平，适合先准备','the next two years look quiet, a good time to prepare'):t('近两年阻力偏多，要放慢、先打基础','the next two years look like an uphill climb, so slow down and lay the groundwork')
 const luck=bz?.luck?.find(x=>x.from<=y0&&y0<=x.to)
 const list=a=>a.map(r=>t(r.y+' 年',String(r.y))).join(t('、',', '))
 return {rows,past,good,hard,thisYear:d.getUTCFullYear(),lean,theme:luck?t('现在这十年（'+luck.from+'–'+luck.to+' 年）的大方向：','These ten years ('+luck.from+'–'+luck.to+') as a whole: ')+godYear[rel(S.indexOf(luck.gz[0]))][+L]:'',best,strong,low,
  // Past luck decades, so that a reader who gave their sex can compare whole periods.
  eras:[...new Set(past.map(r=>decade(r.y)))].filter(Boolean).map(l=>t(l.from+'–'+l.to+' 年走'+l.gz+'大运，底色是：',pillar(l.gz,en)+' luck cycle, '+l.from+'–'+l.to+': ')+godYear[rel(S.indexOf(l.gz[0]))][+L]),
  before:[...new Set(past.map(r=>decade(r.y)))].filter(l=>l&&l!==luck).slice(-1).map(l=>({from:l.from,to:l.to,text:godYear[rel(S.indexOf(l.gz[0]))][+L]}))[0],
  // Naming two years out of many equal ones would sound more exact than it is.
  back:past.length?(tied(1)?t('线索最多的是 '+list(tied(1))+'。','Your best years: '+list(tied(1))+'. '):t('好的年份比较平均，没有特别突出的一年。','The good years are about even, and none stands out. '))+(tied(-1)?t('比较吃力的是 '+list(tied(-1))+'。','Harder going: '+list(tied(-1))+'.'):''):'',
  sum:t('倾向：','Overall, ')+lean+t('。','. ')+(strong.length?t('机会较多的是 '+list(strong)+(strong.length>best.length?'，其中 '+list(best)+'线索最多':'')+'。','Your strongest years: '+list(strong)+(strong.length>best.length?', especially '+list(best):'')+'. '):best.length?t('线索最多的是 '+list(best)+'。','Your best window: '+list(best)+'. '):t('五年里没有特别突出的一年。','No single year stands out. '))+(low.length?t('要放慢的是 '+list(low)+'。','Take it slower in '+list(low)+'.'):''),
  luck:luck?t('现在的大运是'+luck.gz+'（'+luck.from+'–'+luck.to+' 年），天干是'+god(rel(S.indexOf(luck.gz[0])))+'，这十年的底色是：'+godYear[rel(S.indexOf(luck.gz[0]))][0]+(own&&favor(own,luck.gz)?favor(own,luck.gz)>0?'。这步大运是你的喜用神，整体比较撑得住':own.level==='strong'?'。这步大运里你本来就多的五行又添了，稳着走更好':'。这步大运比较耗你，稳着走更好':'')+'。','You are in your '+pillar(luck.gz,en)+' luck cycle ('+luck.from+'–'+luck.to+'). Its stem acts as your '+god(rel(S.indexOf(luck.gz[0])))+', so the theme of these ten years is: '+godYear[rel(S.indexOf(luck.gz[0]))][1]+(own&&favor(own,luck.gz)?favor(own,luck.gz)>0?'. Its elements balance you, so it supports you overall':own.level==='strong'?'. It adds elements you already have plenty of, so a steady pace works better':'. Its elements wear you down, so a steady pace works better':'')+'.'):'',
  needSex:!!bz&&bz.sex!=='1'&&bz.sex!=='0'}
}
export function showForecast(f,m,{t,en,esc,keys,labels}){
 if(!f)return ''
 const topic=m.keys.slice(0,2).map(k=>labels[keys.indexOf(k)]).filter(Boolean).join(t('、',' and '))
 const row=(r,old)=>'<li class="l'+r.level+'"'+(old===true?' data-y="'+r.y+'" data-l="'+r.level+'" data-r="'+r.rules.join(' ')+'"':'')+'><b>'+r.y+t(' 年（',' (')+pillar(r.name,en)+t('）',')')+(r.y===f.thisYear?t(' · 今年',' · this year'):'')+' <em>'+t(...levels[r.level])+'</em></b><span>'+esc(r.why.length?r.why.map(x=>cap(x)).join(t('；','. '))+t('。','.'):t('没有特别的线索。','Nothing stands out.'))+'</span>'+(old===true?livedRow(r.y,{t}):'')+'</li>'
 // The past comes first: it is the part a reader can check.
 const back=f.past.length?'<section class="findings forecast past">'+fold('past',t('往回看','Looking back')+' '+f.past[0].y+'–'+f.past.at(-1).y+(topic?' · '+esc(topic):''),f.back,(f.eras.length?'<p>'+f.eras.map(x=>esc(x)).join('<br>')+'</p>':'')+livedTop({t})+'<ul>'+f.past.slice().reverse().map(r=>row(r,true)).join('')+'</ul>'+livedEnd({t})+'<small>'+t('用同一套规则倒着推，不是查到了你的经历。和真实情况对一对，就知道这套说法对你准不准。','The same rules run backwards. This is not a record of your life. Compare it with what really happened to see how well the method fits you.')+'</small>',m,esc)+'</section>':''
 return back+'<section class="findings forecast">'+fold('time',t('往后五年的走势','The next five years')+(topic?' · '+esc(topic):''),f.sum,(f.luck?'<p>'+esc(f.luck)+'</p>':'')+
 '<ul>'+f.rows.map(r=>row(r)).join('')+'</ul>'+
 '<small>'+t('按流年'+(f.luck?'、大运':'')+'和木星、土星的行运推算，每年从二月立春算起。喜用神按扶抑法算，只看年份的天干和地支是不是都帮你，各派算法不同。这是传统推算，不保证会发生。','Based on year pillars'+(f.luck?', luck cycles':'')+' and Jupiter and Saturn transits. BaZi years start in early February. Balancing elements use the support-and-restrain method and only count when both halves of the year agree. Schools differ. This is a traditional forecast, not a guarantee.')+(f.needSex?t('在出生资料的“更多设置”里填性别，还能看十年大运。',' Add your sex under More settings to see your ten-year luck cycles.'):'')+'</small>',m,esc)+'</section>'
}
