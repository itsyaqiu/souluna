// The online counterpart of model/synthesis/reading.py and translate.py. Wording and rules come from shared.json.
// test.mjs runs both versions on the same inputs and fails when they differ.
import S from './shared.json' with {type:'json'}
const re=([p,f],more='')=>new RegExp(p,f+more),R=Object.fromEntries(Object.entries(S.rx).map(([k,v])=>[k,re(v)]))
const early=Object.fromEntries(Object.entries(S.early).map(([k,v])=>[k,re(v)])),both=Object.fromEntries(Object.entries(S.both).map(([k,v])=>[k,re(v)]))
const FORBID=S.forbid.map(([n,...p])=>[n,re(p)]),all=(p,s,i=0)=>[...s.matchAll(p)].map(m=>m[i])
export const clean=(s,n)=>String(s??'').replace(/[<>\x00-\x1f]|\[\d+\]/g,' ').slice(0,n).trim()
const LOST=new RegExp(S.lost,'i'),JUDGED=S.judged.map(([r,z,e])=>[new RegExp(r,'i'),z,e])
export function limit(q,en){
 if(R.ASKMIND.test(q))return en?'Only they know what they feel. A reading can describe the situation between you and what you can do.':'对方心里怎么想，只有对方自己知道。牌和盘能讲的，是你们之间现在的状态和你可以怎么做。'
 for(const [r,z,e] of [[LOST,'丢了的能不能找回来，从盘和牌里看不出来。别等，越早去找越好。','A reading cannot tell whether what is lost will turn up. Start looking now, the sooner the better.'],
  [/签证|抽签|h-?1b|身份|获批|绿卡|visa|permit|green card/i,'签证和居留能不能批，从盘和牌里看不出来，要等正式通知。','A reading cannot tell whether a visa or permit will be approved. Only the official notice can.'],
  [/官司|诉讼|判决|lawsuit|court/i,'官司的结果从盘和牌里看不出来，要听律师和法院的。','A reading cannot tell how a court case ends. Rely on your lawyer and the court.'],
  [/彩票|中奖|号码|lottery/i,'开奖是随机的，盘和牌都算不出号码，也看不出会不会中。','A lottery draw is random. No reading can tell the numbers or whether you will win.'],
  [/怀孕|pregnan/i,'有没有怀孕从盘和牌里看不出来，要以检查结果为准。','A reading cannot tell whether you are pregnant. Rely on a test or a doctor.']])if(r.test(q))return en?e:z
 return R.OUTSIDE.test(q)?en?'A reading cannot tell where a market will go, so do not trade on it.':'涨跌从盘和牌里看不出来，别拿它当买卖的依据。':''
}
export function judged(q,en){
 if(limit(q,en)||!R.ASKRESULT.test(q))return ''
 const row=JUDGED.find(([r])=>r.test(q))
 return row?en?row[2]:row[1]:''
}
export const opening=(q,en)=>limit(q,en)||judged(q,en)
export function standing(d){const n=d.now,k=n&&typeof n==='object'?n.about+'.'+n.is:'';return Object.hasOwn(S.now,k)?k:null}
const past=facts=>facts.flatMap(f=>all(/^(?:以前，|Past: )(20\d\d)(?: 年（| \()/g,f.text,1))
export function prompt(q,facts,en,prior='',retry='',today='',now=null){
 const L=+en,has=(...k)=>facts.some(f=>k.includes(f.source)),back=past(facts).length>0,thrown=has('cast'),cards=facts.some(f=>f.card&&f.source!=='cast'),chart=has('bazi','astro','time'),lim=limit(q,en),jud=judged(q,en)
 let s=S.voice[L]
 const twoSides=facts.some(f=>/另一面：|The other side: /.test(f.text)),future=facts.some(f=>f.text.includes(en?'Future ·':'将来 ·'))
 if(lim)s=s.replace('- 第一句就正面回答，像朋友一样给个痛快话，再讲为什么。\n','- 第一句从对方眼下的情形说起。\n').replace('- Answer the question in the first sentence, straight, then say why.\n','- Open with where things stand for them.\n')
 else if(jud)s=s.replace('- 第一句就正面回答，像朋友一样给个痛快话，再讲为什么。\n','- 第一句从对方做这件事的长处说起。\n').replace('- Answer the question in the first sentence, straight, then say why.\n','- Open with what they have going for them here.\n')
 if(en){
  if(prior)s+='\n\nYou are already in the middle of a chat. Reply to what they just said, use only the notes that matter here, do not repeat what you already told them, and get to something they can do. About 120 to 220 words, two to four paragraphs.'
  else s+='\n\nCover: your answer; '+(cards?'every card by name, what is on it, which side of this its position covers, and the story they make together; '+(future?'lead with the Future card when they ask how it will turn out, then the Present card; ':''):'')+(thrown?'what came up in the cast, by name, and in plain words how it stands now, what happens on the way and where it ends up, saying only what the notes say; ':'')+(chart&&has('time')?'their strengths here and what to watch; '+(back?'a look back at the Past years in the notes, which went well and which were tiring, said with "probably" and inviting them to compare it with what really happened; where they are Now; ':'')+'the next few years, which to push and which to go steady, saying in passing that this is the traditional method; ':chart?'their strengths here and what to watch; ':'')+'two or three things they can do now, in detail. '+(chart?'About 450 to 650 words, six to eight paragraphs.':'About 280 to 420 words, five to seven paragraphs.')
  s+=' Blank line between paragraphs. No headings, lists, numbering or bold.'
  if(lim)s+='\nThis one has a result nobody can read from a chart or cards, and they have been told so. Do not judge how it will turn out or repeat that note. Open with where things stand for them, then what to get ready. Keep it to four or five short paragraphs, 200 to 300 words.'+(thrown?' What came up in the cast is only about how things feel now and what to do. Never use it to hint at the result, good or bad.':'')
  else if(jud)s+='\nOther people decide this result. It cannot be read from a chart or cards, and they have been told so, so do not repeat that. Never say they will or will not get it, or that it is likely or unlikely. Do cover their strengths, which years look easier or harder to work in, and how to prepare, but do not turn a good or bad year into a result.'
  if(LOST.test(q))s+=' '+S.losttips[1]
  else if(R.OUTSIDE.test(q))s+=' Never suggest numbers, tickets, bets or trades.'
  if(twoSides)s+=' One note gives a good side and another side because astrologers disagree. Early on, tell them both and name what each one says, including the harsher points. Make clear it is what some astrologers say, not a verdict on them, and that they can choose differently.'
 }else{
  if(prior)s+='\n\n现在是接着聊。先接住对方刚说的话，只用得上的资料才提，讲过的不要重复，落到能做的事上。两百到三百五十字，两到四段。'
  else s+='\n\n要聊到的：你的回答；'+(cards?'每张牌都叫出名字，说说牌上画的是什么、在这个位置讲的是这件事的哪一面，再把几张牌连成一个故事；'+(future?'能不能成，先看“将来”这张，再看“现在”这张；':''):'')+(thrown?'起出来的结果要叫出名字，用大白话讲眼下是什么局面、中间会经过什么、最后往哪边走，资料里没写的不要自己加；':'')+(chart&&has('time')?'对方在这件事上的长处和要当心的地方；'+(back?'往回看，资料里“以前”那几年哪年顺、哪年累，用“多半”说，请对方跟真实经历对一对；再说“眼下”；':'')+'接下来几年哪年可以冲、哪年要稳住，顺口提一句是按老法子推的；':chart?'对方在这件事上的长处和要当心的地方；':'')+'两三件现在就能做的事，讲细一点。'+(chart?'写六到八段，七百到一千字。':'写五到七段，四百五十到七百字。')
  s+='段与段之间空一行。不用标题、列表、编号和加粗。'
  if(lim)s+='\n这件事的结果从盘和牌里看不出来，对方已经知道了，不要再判断会不会成，也不用重复。先聊眼下是什么情形，再聊该准备什么。这次写短一点，四五段，三百到五百字。'+(thrown?'起出来的结果只用来讲眼下的状态和该怎么做，不要拿它暗示最后的结果，好的坏的都不提。':'')
  else if(jud)s+='\n这件事成不成由别人评定，盘和牌里看不出来，对方已经知道了，不用重复。不要说能考上、能拿到、大概率、稳了，也不要说考不上、没戏。长处、哪年顺哪年紧、怎么准备都照常讲，但不要把哪年顺当成哪年能成。'
  if(LOST.test(q))s+=S.losttips[0]
  else if(R.OUTSIDE.test(q))s+='不要建议选号码、买彩票、下注或买卖。'
  if(twoSides)s+='有一条资料同时写了“好的一面”和“另一面”，因为各家说法不一。前几段里两面都要讲到，把每一面具体说的是什么讲出来，重的那几句也要提。说清楚这只是有的老说法这么讲，不是给对方下定论，怎么走看自己。'
 }
 let u=(prior?(en?'Earlier:\n'+prior+'\n\nThey now say: ':'之前聊的：\n'+prior+'\n\n对方现在说：'):en?'Question: ':'问题：')+q+(S.told[now]?.[L]??'')+(en?'\n\nNotes:\n':'\n\n资料：\n')+facts.map(f=>'- '+f.text).join('\n')
 if(has('time')&&today){
  const y=+today.slice(0,4),late=+today.slice(5,7)>10,here=facts.some(f=>R.NOWYEAR.test(f.text))
  u+=en?`\n- Today is ${today}. This year is ${y}, next year is ${y+1}. If they ask about a certain year, start with that year.`+(late?here?' This year is wrapping up, so the future starts with next year.':' This year is almost over, so talk about next year on, not this year.':''):`\n- 今天是 ${today}，今年是 ${y} 年，明年是 ${y+1} 年。问到哪一年，就先聊那一年。`+(late?here?'讲今年就当作正在收尾，往后从明年讲起。':'今年快过完了，时间从明年讲起，不要再说今年怎样。':'')
 }
 if(back&&R.ASKPAST.test(q))u+=en?'\n- They are asking about the past. Start with the past years and spend most of the answer there. Keep the future to a few sentences.':'\n- 对方问的是以前。开头就讲以前那几年，大半篇幅放在以前和眼下，往后的几句话带过。'
 if(now)u+=(en?'\n- About them now: ':'\n- 对方现在的情况：')+S.now[now][L]
 if(retry)u+=(en?'\n\nYour last draft did not work: ':'\n\n上一稿不行：')+retry
 const [ask,say]=(chart?S.chart:thrown?S.casted:S.drawn)[L]
 return [{role:'system',content:s},{role:'user',content:ask},{role:'assistant',content:say},{role:'user',content:u}]
}
export function tidy(out){
 out=out.replace(/今年(?:（\d{4} ?年?）)?(?:底)?到明年/g,'明年').replace(/\*+(?=\S)|(?<=\S)\*+/g,'').replaceAll('#','').replace(/^\s*(?:[-•*]|\d+[.、])\s+/gm,'')
 return out.replace(/\[\d+\]/g,'').replace(/\n\s*\n+/g,'\n\n').trim()
}
// “去年 2023 年” in 2026: the notes belong to the year itself, so the wrong word goes and the year stays.
export const dated=(out,today)=>!today?out:out.replace(re(S.rx.WHEN,'g'),(m,w,y1,n1,y2,n2,e,y3,y4)=>{const y=y1||y2||y3||y4;return y-today.slice(0,4)===S.relative[(w||e).toLowerCase()]?m:y+(n1||n2||'')})
const split=out=>all(/.+?(?:[。！？]+[”’"」）)]*|[.!?]+[”’"')]*(?=\s|$)|$)\s*/gs,out).filter(x=>x.trim())
const ORD=S.ord.join('|')
const houses=s=>new Set([...all(/(\d{1,2})宫/g,s,1).map(Number),...all(/house (\d{1,2})\b/gi,s,1).map(Number),...all(/\b(\d{1,2})(?:st|nd|rd|th)[ -]house/gi,s,1).map(Number),...all(/(十[一二]|[一二三四五六七八九十])宫/g,s,1).map(n=>S.num.indexOf(n)+1),...all(new RegExp('\\b('+ORD+')[ -]house','gi'),s,1).map(n=>S.ord.indexOf(n.toLowerCase())+1)])
function years(s,text){
 const level=Object.fromEntries([...text.matchAll(/(20\d\d) 年（(阻力较多|平稳|略有助力|机会较多)）/g),...text.matchAll(/(20\d\d) \((Uphill|Steady|Favorable|Strong)\)/g)].map(m=>[m[1],m[2]]))
 const parts=s.split(/((?:20\d\d)(?:\s*年)?(?:\s*(?:[到至、和跟—–-]|and|to|through)\s*20\d\d(?:\s*年)?)*)/)
 for(let i=1;i<parts.length;i+=2){
  const up=R.UP.test(parts[i+1]),down=R.DOWN.test(parts[i+1])
  for(const y of all(/20\d\d/g,parts[i]))if(up&&!down&&['阻力较多','Uphill'].includes(level[y])||down&&!up&&['机会较多','Strong'].includes(level[y]))return y
 }
 return ''
}
function madeUp(s,text){
 if(!['喜用神','balancing elements','balance it'].some(x=>text.includes(x)))return false
 if(R.DECOR.test(s))return true
 if(R.NOADD.test(s))return false
 if(R.ADDING.test(s))return true
 if(!R.ADVICE.test(s))return false
 const named=S.elements.filter(([z,e])=>new RegExp(z+'(?![星宫曜])|(?<![a-z])'+e+'(?![a-z])','i').test(s))
 return !named.some(([,,w])=>new RegExp(w,'i').test(s))
}
function wrong(s,text,known,q,en,thrown){
 const note=(z,e)=>en?e:z,low=q.toLowerCase()
 if(R.MIND.test(s))return ['mind',note('不要写对方在想什么、是什么样的人，只写两人之间的状态和你能做的事。','do not describe the other person’s thoughts or character.')]
 if(R.VAGUE.test(s))return ['vague',note('不要说能量、气场、宇宙这类空话，讲具体的事。','no talk of energy, vibes or the universe. Be concrete.')]
 if(R.GUESS.test(s)&&!R.GUESS.test(q))return ['guess',note('对方没说过的经历不要替他说。','do not claim what they have been through.')]
 if(madeUp(s,text))return ['element',note('五行代表什么，只能照资料里写的那几类事来讲，不要自己加颜色、方位、性格或别的说法。','what an element stands for must come from the kinds of work in the notes. Do not add colors, directions, traits or anything else.')]
 for(const [n,p] of FORBID)if(p.test(s))return [n,note('不要说一定会发生，也不要替别人说出感受。','do not promise outcomes or state what others feel.')]
 for(const c of all(re(S.rx.CARD,'g'),s))if(!known.includes(c))return ['unlisted',note('没有抽到'+c+'。','the '+c+' was not drawn.')]
 for(const y of all(/(?<!\d)(?:19|20)\d\d(?!\d)/g,s))if(!known.includes(y))return ['date',note(y+'年不在资料里。',y+' is not in the facts.')]
 if(R.OVER.test(s)&&!/偏顺|look good|leaning your way/.test(text))return ['oversell',note('不要说机会很大，按大方向说。','do not oversell the odds. Match the overall note.')]
 if(!q.includes('今年')&&!low.includes('this year')&&known.includes('今年快过完了')&&/今年|this year/i.test(s))return ['late',note('今年快过完了，从明年讲起。','this year is almost over. Start from next year.')]
 const y=years(s,text)
 if(y)return ['year',note(y+'年的好坏讲反了，照资料里括号里的说法讲。','you described '+y+' the wrong way round. Follow the level in the notes.')]
 const have=houses(known),extra=[...houses(s)].filter(n=>!have.has(n))
 if(extra.length)return ['placement',note('资料里没有'+Math.min(...extra)+'宫。','house '+Math.min(...extra)+' is not in the facts.')]
 for(const t of S.terms)if(s.includes(t)&&!known.includes(t))return ['unlisted',note('资料里没有'+t+'。',t+' is not in the facts.')]
 if(thrown)for(const t of S.castterms)if(s.includes(t)&&!known.includes(t))return ['unlisted',note('没有起到'+t+'。',t+' did not come up in the cast.')]
 for(const [zh,e] of S.stars){
  const none=text.includes('没有'+zh)||text.includes('No '+e),there=text.includes('有'+zh+'：')||text.includes('You have the '+e)
  if(none&&new RegExp('(?<!没)(?<!没有)(?:你|盘里|八字里|命里)(?:也|就|是|正好|确实)?(?:有|带着?)[“「]?'+zh+'|\\byou(?:r chart)? (?:have|has) (?:the |a )?'+e,'i').test(s))return ['contradiction',note('盘里没有'+zh+'。','the chart has no '+e+'.')]
  if(there&&new RegExp('没有[“「]?'+zh+'|\\bno '+e+'|not have (?:the |a )?'+e,'i').test(s))return ['contradiction',note('盘里有'+zh+'。','the chart does have the '+e+'.')]
 }
 const outside=['outside',note('不要判断这件事的结果，只讲现在的状态和该准备什么。','do not judge the result. Only cover the present and what to prepare.')]
 if(limit(q,en)&&(/^\W*(?:我(?:觉得|看)|其实|放心|说实话|，)*(?:肯定|应该|大概|多半)?(?:能|会|可以)(?:下来|批|过|成|赢|中|涨|怀)|能下来|下得来|很大的?可能|可能性(?:很|比较|非常)?大|(?:好的?|不错的?|满意的?)结果|^\W*(?:yes|i think (?:it|you) will)|\b(?:be approved|come through|work out|good (?:result|outcome))/i.test(s)
  ||/(?:签证|获批|官司|中奖|号码|怀孕)[^。]{0,16}(?:偏顺|机会(?:比较|很)?[多大]|能下来|能过|会过|顺利)|\b(?:visa|permit|case|lottery|win|pregnan\w*)\b[^.]{0,40}\b(?:likely|favou?rable|leans|good chance)/i.test(s)))return outside
 if(thrown&&limit(q,en)&&R.HINT.test(s))return ['outside',note('不要拿起出来的结果暗示这件事最后会怎样，只讲现在的状态和该准备什么。','do not use the cast to hint at the result. Only cover the present and what to prepare.')]
 if(opening(q,en)&&R.SURE.test(s))return ['sure',note('成不成不由盘和牌说了算，不要说能成、大概率，也不要说成不了。','do not say whether it will or will not happen, or how likely it is.')]
 if(R.OUTSIDE.test(q)&&/号码组合|选(?:几个|一组|个)?号|买(?:几|一|两)?(?:注|张)|(?:pick|choose|list|play)\w* (?:\w+ ){0,3}numbers|buy (?:a |some )?tickets?/i.test(s))return ['outside',note('不要建议选号或买彩票。','do not suggest numbers or tickets.')]
 return ['','']
}
export function check(out,facts,known,q,en,follow=false,last=false,now=null){
 const text=facts.map(f=>f.text).join(' '),note=(z,e)=>en?e:z,[about,is]=(now||'').split('.');known=text+' '+known
 let kept='',first=['',''],lost=0;const thrown=facts.some(f=>f.source==='cast')
 for(const s of split(out)){
  let bad=wrong(s,text,known,q,en,thrown)
  if(!bad[0]&&['done','settled'].includes(is)&&(early[about].test(s)||R.CREDIT.test(s)||is==='settled'&&R.SETTLED.test(s)))bad=['now',S.now[now][+en]]
  if(bad[0]){if(!first[0])first=bad;lost+=s.length;if(s.includes('\n')&&kept)kept=kept.trimEnd()+'\n\n'}else kept+=s
 }
 kept=kept.replace(/\n\s*\n+/g,'\n\n').trim()
 if(lost>out.length*.3)return [kept,...first]
 if(is==='ask'&&!follow&&!last&&!both[about].test(kept))return [kept,'now',S.now[now][+en]]
 if(past(facts).length&&!follow&&!last&&!past(facts).some(y=>kept.includes(y)))return [kept,'past',note('没有往回看。讲一两个以前的年份，再说眼下。','you skipped the past. Cover one or two past years, then where they are now.')]
 const cards=facts.filter(f=>f.card).map(f=>f.card),left=cards.filter(c=>!kept.toLowerCase().includes(c.toLowerCase()))
 if(left.length&&!(last&&left.length<2&&cards.length>2))return [kept,'card',note('没有写出名字：'+left.join('、')+'。抽到的牌、起到的结果都要写出名字来讲。','you left out '+left.join(', ')+'. Name every card and every result of the cast.')]
 if(/[<>]|(.{4,30})\1\1|(.)\2{6}/.test(kept))return [kept,'garbled',note('不要重复字句。','do not repeat yourself.')]
 if(!/[.?!。？！][”’"」）)]*$/.test(kept))return [kept,'cut',note('句子要写完整。','finish every sentence.')]
 if(en===/[一-鿿]/.test(kept))return [kept,'language',note('只用中文。','write in English only.')]
 const low=follow?60:limit(q,en)||facts.every(f=>['tarot','cast'].includes(f.source))?130:300
 if(kept.length<low*(en?2.6:1))return [kept,'length',note('写得太短，每一条都要展开讲，讲清楚是什么意思、对这件事有什么影响。','too short. Develop every point: what it means and how it affects the question.')]
 return [kept,'','']
}
export function script(history,en){
 const rows=(Array.isArray(history)?history:[]).slice(-3).filter(x=>x&&typeof x==='object').map(x=>({q:clean(x.q,240),a:clean(x.a,260)})).filter(x=>x.q)
 if(!rows.length)return ''
 return [en?'Earlier conversation (do not ask again about anything settled here):':'之前的对话（已经说清的事不要再问）：',...rows.flatMap(x=>[(en?'User: ':'用户：')+x.q,...(x.a?[(en?'You: ':'你的回答：')+x.a]:[])]),en?'Now the user says:':'现在用户说：'].join('\n')
}
// `infer(messages,{limit,temp})` asks the model and returns its text.
export async function read(infer,data,name='Gemma 4 26B'){
 const en=data.language==='English',q=clean(data.asked||data.question,500),prior=script(data.history,en)
 if(!q||!Array.isArray(data.facts)||!data.facts.length)throw Error('input')
 let facts=data.facts.slice(0,28).map(f=>{if(!['tarot','bazi','astro','time','cast'].includes(f?.source)||!f.text)throw Error('input');return {source:f.source,text:clean(f.text,420),...(f.card?{card:clean(f.card,40)}:{})}})
 if(R.OUTSIDE.test(q))facts=facts.filter(f=>f.source!=='time')
 const lim=limit(q,en);if(lim)facts=facts.filter(f=>f.source==='cast'?f.text.search(R.NOWCAST)===0:f.source==='time'||!/^(?:大方向：|Overall: )/.test(f.text))
 const now=standing(data),today=/^20\d\d-\d\d-\d\d$/.test(data.today)?data.today:'',late=today&&+today.slice(5,7)>10
 const known=q+' '+prior+(today?` ${+today.slice(0,4)+1} ${today}`:'')+(late&&!facts.some(f=>R.NOWYEAR.test(f.text))?' 今年快过完了':'')
 let why='',retry=''
 for(let turn=0;turn<2;turn++){
  const raw=dated(tidy(await infer(prompt(q,facts,en,prior,retry,today,now),{limit:1500,temp:.4})),today);let out
  ;[out,why,retry]=check(raw,facts,known,q,en,!!prior,turn>0,now)
  if(!why)return {answer:(prior||!opening(q,en)?'':opening(q,en)+'\n\n')+out,citations:[],reading:true,engine:name+(en?' · Full reading':' · 细批')}
 }
 return {answer:'',reason:why}
}
const HAN=/[一-鿿]/g,digits=s=>[...new Set(all(/(?<!\d)20\d\d(?!\d)/g,s))].sort().join()
export function bad(src,out,en,names){
 const n=p=>(out.match(p)||[]).length
 if(!out||/[<>]|(.{6,40})\1\1/.test(out))return 'garbled'
 if(en?n(HAN):n(HAN)<n(/[A-Za-z]/g))return 'language'
 if(digits(src)!==digits(out))return 'year'
 if(names.some(([a,b])=>src.toLowerCase().includes(a.toLowerCase())&&!out.toLowerCase().includes(b.toLowerCase())))return 'card'
 const size=out.length/Math.max(1,src.length)
 return src.length>40&&!(en?1.4<size&&size<7:.15<size&&size<.8)?'length':''
}
export async function translate(infer,data){
 const en=data.language==='English',job=data.translate,today=/^20\d\d-\d\d-\d\d$/.test(data.today)?data.today:'',q=clean(job.question,500),names=(Array.isArray(job.names)?job.names:[]).slice(0,10).map(([a,b])=>[clean(a,40),clean(b,40)])
 const piece=async(src,names)=>{
  const pairs=[...names,...S.words.map(([z,e])=>en?[z,e]:[e,z]),...(en?S.gods:[])].filter(p=>src.toLowerCase().includes(p[0].toLowerCase()))
  const rules=S.rules[+!en]+(today?S.today[+!en].replace('{}',today):'')+(pairs.length?(en?' Use these words: ':'用这些译名：')+pairs.map(p=>p.join(' = ')).join('; '):'')
  for(const temp of [.2,.5]){const out=tidy(await infer([{role:'system',content:rules},{role:'user',content:src}],{limit:1500,temp}));if(!bad(src,out,en,names))return out}
  return ''
 }
 if(!('answer' in job)){if(!q)throw Error('input');return {answer:(await piece(q,[])).replaceAll('\n',' ')}}
 let parts=String(job.answer).slice(0,6000).split('\n').filter(x=>x.trim()).map(x=>clean(x,1200)),head=[]
 if(parts.length&&q&&parts[0]===opening(q,!en)){head=[opening(q,en)];parts=parts.slice(1)}
 let done=parts.length?(await piece(parts.join('\n\n'),names)).split('\n').filter(x=>x.trim()):[]
 if(done.length!==parts.length){done=[];for(const x of parts){const y=await piece(x,names);if(!y)return {answer:''};done.push(y)}}
 return {answer:[...head,...done].join('\n\n')}
}
