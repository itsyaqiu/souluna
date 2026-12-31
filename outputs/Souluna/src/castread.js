// Says in plain words what a cast shows, for the page and for the AI. Meanings come from divination.json, the arithmetic from cast.js.
import D from './divination.json'
import {cast,bearing,TRI,PHASE,moment} from './cast.js'
import {cite,fromBooks,practice} from './cites.js'
import {cap} from './names.js'
export const castRows=D.rows
export const METHODS={xlr:['小六壬','Xiao Liu Ren'],mh:['梅花易数','Plum Blossom'],qm:['奇门遁甲','Qi Men Dun Jia']}
const NAMED=[['qm',/奇门|奇門|\bqi ?men\b/i],['xlr',/小六壬|\bxiao ?liu ?ren\b/i],['mh',/梅花(?:易|心易|占|起|算|卦|数|测|看)|(?:用|以)梅花|\bplum blossom\b|\bmei ?hua\b|起(?:个|一|一个)?卦|[占算](?:个|一|一个)卦|\bcast (?:a |an |the |me a )?hexagram\b/i]]
const NOT=/(?:不要?|别|不想|不用|无需|没让你)(?:再|给我)?(?:用|看|算|起|占)?[^，。,.？?！!]{0,3}(?:奇门|奇門|六壬|梅花|卦)|\b(?:no|not|without|don['’]t (?:use|cast))\b[^.?!,]{0,14}(?:qi ?men|liu ?ren|plum blossom|hexagram)/i
// These methods run only when they are named.
export const wantsCast=q=>NOT.test(q)?'':NAMED.find(([,r])=>r.test(q))?.[0]||''
const ABOUT=/是什么|什么是|什么意思|啥意思|怎么[算用起学看](?:的|呢|啊)?[？?。]*$|原理|准不准|准吗|靠谱|区别|\bwhat(?:['’]s| is| are)\b[^?]{0,12}(?:qi ?men|liu ?ren|plum blossom|mei ?hua)|\bhow (?:does|do)\b[^?]{0,30}\bwork|\baccurate\b/i
// Named without a question to answer, or asked what it is.
export const bareCast=q=>ABOUT.test(q)||!q.replace(/奇门遁甲|奇门|奇門遁甲|奇門|小六壬|梅花易数|梅花心易|梅花|起(?:个|一|一个)?卦|[占算](?:个|一|一个)卦|帮我|给我|麻烦|可以|能不能|重新|一次|一下|看看|[请你我想要再来用以算占测看起吧啊呢吗能个]|\b(?:please|can|could|you|i|want|to|do|use|try|cast|with|by|for|me|my|a|an|the|hexagram|reading|again|qi ?men(?: dun ?jia)?|xiao ?liu ?ren|plum blossom(?: numerology| oracle)?|mei ?hua(?: yi ?shu)?)\b/gi,'').replace(/[^\p{L}]/gu,'')
// Numbers the reader gives: two or three in a row, such as 3 8 5.
export function numbersIn(q,kind){
 const m=q.match(/(?<![\d.])([1-9]\d{0,2})[\s,，、]+([1-9]\d{0,2})(?:[\s,，、]+([1-9]\d{0,2}))?(?![\d.年月日号点:：])/)
 const n=m?m.slice(1).filter(Boolean).map(Number):null
 return kind==='mh'?n:kind==='xlr'&&n?.length===3?n:null
}
export const newCast=(kind,nums,ts)=>({kind,at:moment(ts),nums:nums||null})
const SIDE={1:['正北','north'],2:['西南','southwest'],3:['正东','east'],4:['东南','southeast'],6:['西北','northwest'],7:['正西','west'],8:['东北','northeast'],9:['正南','south']}
const SEAT={1:5,2:7,3:3,4:4,6:0,7:1,8:6,9:2},GATEPHASE={休门:'水',生门:'土',伤门:'木',杜门:'木',景门:'火',死门:'土',惊门:'金',开门:'金'}
const PAIR={乙辛:'flee',辛乙:'wild',癸丁:'coil',丁癸:'river',丙庚:'heat',庚丙:'frost',庚癸:'block',庚壬:'knot',庚己:'cut'}
const PIN={甲:'Jia',乙:'Yi',丙:'Bing',丁:'Ding',戊:'Wu',己:'Ji',庚:'Geng',辛:'Xin',壬:'Ren',癸:'Gui'}
const TOPIC={career:'work',study:'study',academics:'study',money:'money',love:'love',marriage:'love',abroad:'travel',move:'travel',family:'home',friends:'people'}
const FLOW=['feed','same','rule','drain','ruled'],press=(a,b)=>['木土','土水','水火','火金','金木'].includes(a+b)
const PUNISH={戊:3,己:2,庚:8,辛:9,壬:4,癸:4},TOMB={乙:2,丙:6,丁:6},LATE=['乙未','壬辰','丙戌','辛丑']
// The books kept here do not explain an empty palace, so this one rests on practitioners.
D.qm.sign.void=['Empty Place',-1,'这块地方暂时是空的，好的坏的都不容易落实，过一阵再看','this place is empty for now, so neither the good nor the bad settles yet and it is worth another look later','空亡']
export const patterns=(r,p)=>{
 const c=r.cells[p],out=[];for(const a of c.sky)for(const b of c.earth){if(PAIR[a+b])out.push(PAIR[a+b]);if(a===r.lead&&b==='丙')out.push('dragon');if(a==='丙'&&b===r.lead)out.push('bird')}
 if(press(GATEPHASE[c.gate],PHASE[SEAT[p]]))out.push('press')
 // A 仪 in the palace its hidden branch punishes, a 奇 in its tomb, and a palace whose branches are missing from the current ten.
 if([...c.sky].some(s=>PUNISH[s]===p))out.push('punish')
 if([...c.sky].some(s=>TOMB[s]===p))out.push('tomb')
 if(c.empty)out.push('void')
 return [...new Set(out)]
}
// Where the four levels start. The middle one is each method's own midpoint over two years of hours, so that half the casts lean each way.
const CUT={mh:[-1.5,.75,2.75],qm:[-2.75,-.75,1]},total=(kind,n)=>CUT[kind].filter(x=>n>=x).length
// The raw score of a cast, before the cutoffs.
export function weigh(r){
 if(r.kind==='xlr')return {2:3,1:2,'-1':1,'-2':0}[D.small[r.at][2]]
 if(r.kind==='mh'){const b=k=>D.bear[k][0];return b(r.helps[0][2])+b(r.helps[3][2])+(b(r.helps[1][2])+b(r.helps[2][2]))/4+(r.strong?.5:0)}
 const c=r.cells[r.matter],signs=patterns(r,r.matter).reduce((n,k)=>n+D.qm.sign[k][1],0)
 return D.qm.gate[r.gate][1]+D.qm.gate[c.gate][1]/2+[...c.star.matchAll(/天./g)].reduce((n,[s])=>n+D.qm.star[s][1]/2,0)/(c.star.length/2)+D.qm.god[c.god][1]/2+signs*.75-(r.still||r.against?1:0)-(r.clash?1:0)-(LATE.includes(r.time)?1:0)
}
export const lean=r=>r.kind==='xlr'?weigh(r):total(r.kind,weigh(r))
const LEANS=[['阻力偏多，不容易，要换个做法','有好有坏，看接下来怎么做','有机会，但要自己推一把','偏顺，值得去争取'],['an uphill climb, so a different approach is needed','mixed, and what you do next matters','possible, but you will have to push for it','leaning your way, worth going for']]
const cache=new WeakMap(),solve=c=>{if(!cache.has(c))cache.set(c,cast(c));return cache.get(c)}
export function castFacts(c,keys,{t,en}){
 const r=solve(c),L=+!!en,out=[],topic=TOPIC[keys[0]]||'matter',own=t('白话由本项目撰写，按原书的意思改写。','Plain wording written for this app from the old text.')
 const add=(text,label,books,card)=>out.push({source:'cast',text,label,src:books&&fromBooks(books),note:books?own:'',...(card?{card}:{})})
 const wrap=(say,term)=>(en?cap(say):say)+t('（'+term+'）',' ('+term+')')
 if(r.kind==='xlr'){
  const x=D.small[r.at],name=x[L]
  add(name+t('：',': ')+wrap(x[3+L],t('小六壬起出来的结果，一共有六种','the Xiao Liu Ren result, one of six')),t('小六壬 · ','Xiao Liu Ren · ')+name,'YX',name)
  add(t('可以怎么做：','What to do: ')+x[5+L],t('怎么做','What to do'),'YX')
 }
 if(r.kind==='mh'){
  const hex=x=>en?D.hexa[x.name][0]:x.full,mean=x=>D.hexa[x.name][1+L],how=k=>D.topics[topic][1+FLOW.indexOf(k)][L],[now,,,later]=r.helps
  add(t('眼下的局面，','Where it stands now, ')+hex(r.base)+t('：','. ')+wrap(mean(r.base),t('起出来的第一个卦','the first hexagram')),t('现在 · ','Now · ')+hex(r.base),'MH1 DX',hex(r.base))
  add(t('放到你问的事上：','For what you asked: ')+wrap(how(now[2]),t({feed:'用生体，事情帮着你',same:'体用比和，两边合拍',rule:'体克用，你拿得住',drain:'体生用，你在付出',ruled:'用克体，事情压着你'}[now[2]],{feed:'the matter supports you',same:'evenly matched',rule:'you have the upper hand',drain:'you are the one giving',ruled:'the matter presses on you'}[now[2]])),t('体用 · 现在','You and the matter · now'),'MH2')
  if(r.inner.name!==r.base.name)add(t('中间会经过，','On the way, ')+hex(r.inner)+t('：','. ')+wrap(mean(r.inner),t('互卦，看过程','the inner hexagram, for the middle of the story')),t('过程 · ','On the way · ')+hex(r.inner),'MH2 DX')
  add(t('最后往这边走，','Where it ends up, ')+hex(r.end)+t('：','. ')+wrap(mean(r.end),t('变卦，看结尾','the changed hexagram, for the ending')),t('结尾 · ','Ending · ')+hex(r.end),'MH2 DX',hex(r.end))
  const good=k=>D.bear[k][0]>0,a=good(now[2]),b=good(later[2])
  add(a&&b?t('从头到尾都算顺。','It goes fairly well from start to finish.'):a?t('先顺后紧，好处早点落实，别拖到后面。','It starts easy and gets harder, so secure the good part early.'):b?t('先难后松，开头这一段熬过去就好办了。','It starts hard and eases, so the first stretch is the one to get through.'):t('前后都费力，先把目标改小一点。','It takes effort all the way, so make the goal smaller first.'),t('先后','Order of things'),'MH2')
  const seen=new Set();for(const [k,x,h] of r.helps)if(['feed','ruled'].includes(h)&&!seen.has(x)&&seen.size<2){seen.add(x);const v=D.tri[x];add(wrap(v[(h==='feed'?3:5)+L],h==='feed'?t(v[0]+'卦生体',v[2]+' supports you'):t(v[0]+'卦克体',v[2]+' presses on you')),t(v[0]+'卦（'+v[1]+'）',v[2]),'MH2')}
  if(r.strong)add(t('你这阵子底气比较足，扛得住（体卦正当季）','You have some strength behind you right now (your trigram is in season)'),t('当季','In season'),'MH2')
 }
 if(r.kind==='qm'){
  const Q=D.qm,name=(k,x)=>en?Q[k][x][0]:x,m=r.cells[r.matter],y=r.cells[r.you],stars=x=>x.match(/天./g),side=p=>SIDE[p][L],say=(k,x)=>name(k,x)+t('，',', ')+Q[k][x][2+L]
  const stand=c=>[say('gate',c.gate),say('star',stars(c.star).at(-1)),say('god',c.god)].join(t('；','; '))
  add(t('这件事怎么推进，','How it moves, ')+name('gate',r.gate)+t('：','. ')+wrap(Q.gate[r.gate][2+L],t('这个时辰当班的门','the gate on duty this hour')),t('值使 · ','Gate on duty · ')+name('gate',r.gate),'TZ',name('gate',r.gate))
  if(r.lord!==r.matter)add(t('整个局面，','The overall picture, ')+name('star',r.star)+t('：','. ')+wrap(Q.star[r.star][2+L],t('这个时辰当班的星','the star on duty this hour')),t('值符 · ','Star on duty · ')+name('star',r.star),'TZ')
  add(t('你问的事落在','What you asked about sits in the ')+side(r.matter)+t('：',': ')+stand(m),t('这件事 · ','The matter · ')+side(r.matter),'TZ')
  if(r.you!==r.matter){
   add(t('你自己落在','You sit in the ')+side(r.you)+t('：',': ')+stand(y),t('你 · ','You · ')+side(r.you),'TZ')
   add(t('你和这件事：','You and the matter: ')+(en?cap:String)(D.bear[bearing(SEAT[r.you],SEAT[r.matter])][1+L]),t('你和这件事','You and the matter'),'TZ')
  }else add(t('你和这件事落在同一处，绕不开，得自己拿主意（日干和时干同宫）','You and the matter sit in the same place, so it comes down to your own decision (day and hour share a palace)'),t('同宫','Same place'),'TZ')
  const use={money:['money','生门'],travel:['travel','开门'],people:['people','休门']}[topic]
  if(use){const p=Object.keys(r.cells).find(k=>r.cells[k].gate===use[1]),c=r.cells[p],s=stars(c.star).at(-1);add(t(Q.use[use[0]][2]+'，它落在',cap(Q.use[use[0]][3])+'. It is in the ')+side(p)+t('：',': ')+say('star',s)+t('；','; ')+say('god',c.god),t(use[1]+' · ',Q.gate[use[1]][0]+' · ')+side(p),'TZ')}
  const signs=[...new Set([...patterns(r,r.matter),...(r.still?['still']:r.against?['against']:[]),...(r.clash?['clash']:[]),...(LATE.includes(r.time)?['late']:[])])].sort((a,b)=>Q.sign[a][1]-Q.sign[b][1])
  for(const k of signs.slice(0,4)){const v=Q.sign[k];add(wrap(v[2+L],t(v[4],v[0])),t(v[4],v[0]),v[5]);if(k==='void')out.at(-1).src=practice('method','空亡')}
 }
 out.push({source:'cast',text:t('大方向：','Overall: ')+LEANS[L][lean(r)]+t('。','.')})
 return out
}
const line=(on,mark)=>'<i class="'+(on==='1'?'yang':'yin')+(mark?' moving':'')+'"></i>'
export function castHTML(c,keys,{t,en,esc}){
 const r=solve(c),L=+!!en,w=c.at,k=r.clock,two=n=>String(n).padStart(2,'0'),stamp=w.y+'-'+two(w.m)+'-'+two(w.d)+' '+two(w.h)+':'+two(w.n)
 const how=c.nums?t('按你报的数 ','From your numbers ')+c.nums.join(', '):t('按提问的时间 ','From the time you asked, ')+stamp+t('（农历'+(k.leap?'闰':'')+k.month+'月'+k.date+'日 '+k.branch+'时'+(w.dst?'，已减去夏令时':'')+'）',' (lunar month '+k.month+', day '+k.date+', hour '+(k.hour+1)+' of 12'+(w.dst?', daylight saving time taken off':'')+')')
 let body=''
 if(r.kind==='xlr'){
  const names=c.nums?t(['第一个数','第二个数','第三个数'],['1st number','2nd number','3rd number']):t(['月','日','时'],['Month','Day','Hour'])
  body='<ol class="six">'+D.small.map((x,i)=>'<li'+(i===r.at?' class="on"':'')+'><b>'+esc(x[L])+'</b><small>'+r.path.map((p,j)=>p===i?names[j]:'').filter(Boolean).join(' · ')+'</small></li>').join('')+'</ol><p><b>'+esc(D.small[r.at][L])+'</b>'+t('：',': ')+esc(D.small[r.at][3+L])+t('。','.')+'</p>'
 }
 if(r.kind==='mh'){
  const fig=(x,title,moving)=>{const h=D.hexa[x.name];return '<figure><small>'+title+'</small><div class="hexagram" role="img" aria-label="'+esc(en?h[0]:x.full)+'">'+[5,4,3,2,1,0].map(i=>line(x.lines[i],i===moving-1)).join('')+'</div><b>'+esc(en?h[0]:x.full)+'</b><span>'+esc(h[1+L])+'</span></figure>'}
  body='<div class="figures">'+fig(r.base,t('现在 · 本卦','Now'),r.moving)+fig(r.inner,t('过程 · 互卦','On the way'))+fig(r.end,t('结尾 · 变卦','Ending'))+'</div><p class="hint">'+t('金色是变动的那一爻（第'+r.moving+'爻）。'+TRI[r.self]+'卦代表你，'+TRI[r.other]+'卦代表你问的事。','The gold line is the one that changes (line '+r.moving+' from the bottom). '+D.tri[r.self][2]+' stands for you and '+D.tri[r.other][2]+' for what you asked.')+'</p>'
 }
 if(r.kind==='qm'){
  const Q=D.qm,n=(g,x)=>en?Q[g][x][0].replace(/ (Gate|Star)$/,''):x,stem=s=>en?[...s].map(x=>PIN[x]).join(' '):s
  body='<div class="nine">'+[4,9,2,3,5,7,8,1,6].map(p=>{if(p===5)return '<div class="mid"><b>'+t((r.yang?'阳遁':'阴遁')+r.ju+'局',(r.yang?'Yang ':'Yin ')+r.ju)+'</b><small>'+t(r.term+' '+'上中下'[r.part]+'元<br>'+r.day+'日 '+r.time+'时','Day '+stem(r.day[0])+'<br>Hour '+stem(r.time[0]))+'</small></div>';const c=r.cells[p],tags=[p===r.matter&&t('这件事','Matter'),p===r.you&&t('你','You')].filter(Boolean);return '<div'+(tags.length?' class="on"':'')+'><small>'+SIDE[p][L]+(tags.length?' · <em>'+tags.join(' ')+'</em>':'')+'</small><span>'+n('god',c.god)+'</span><b>'+n('gate',c.gate)+'</b><span>'+c.star.match(/天./g).map(s=>n('star',s)).join(' ')+'</span><small>'+stem(c.sky)+' / '+stem(c.earth)+'</small></div>'}).join('')+'</div><p class="hint">'+t('每格从上到下是神、门、星、天盘和地盘的干。这个时辰当班的是'+r.gate+'和'+r.star+'。','Each square lists the spirit, gate, star, and the sky and earth stems. On duty this hour: '+Q.gate[r.gate][0]+' and '+Q.star[r.star][0]+'.')+'</p>'
 }
 return '<section class="cast '+r.kind+'"><h3>'+METHODS[r.kind][L]+'</h3><p class="hint">'+esc(how)+'</p>'+body+'</section>'
}
// Shown when no AI answers: the same facts as short lines.
export function castText(c,keys,env){
 const {t,esc}=env,f=castFacts(c,keys,env)
 return '<p class="answer"><b>'+esc(f.at(-1).text)+'</b></p><ul class="castlines">'+f.slice(0,-1).map(x=>'<li>'+esc(x.text)+cite(x.src,env)+'</li>').join('')+'</ul><p class="hint">'+t('这是传统说法，不保证会发生。','This is a traditional reading, not a guarantee.')+'</p>'
}
export const METHODNOTE={
 xlr:['从农历的月、日、时辰一格一格数过去，落在六个结果里的一个。最快，适合问一件小事。出自《玉匣记》里的“李淳风六壬时课”。','Counts through the lunar month, day and hour and lands on one of six results. The quickest, good for one small question. From the almanac Yu Xia Ji.'],
 mh:['用提问的时间或你报的数字起一个卦，看现在、过程和结尾，再看这件事是帮你还是压着你。出自《梅花易数》。','Builds a hexagram from the time you ask or from numbers you give, then reads now, the way there and the ending. From Mei Hua Yi Shu.'],
 qm:['按提问的时辰排一张九宫盘，看你和这件事各落在哪里、碰上什么门。各派排法不同，这里用时家转盘、拆补定局。出自《奇门遁甲统宗》和《烟波钓叟歌》。','Lays out a nine-square board for the hour you ask and looks at where you and the matter fall. Schools differ. This app uses the hourly rotating board with the chai bu rule.']}
