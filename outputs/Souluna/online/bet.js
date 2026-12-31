// The online counterpart of model/synthesis/bet.py. Wording and rules come from shared.json, and test.mjs compares the two.
import S from './shared.json' with {type:'json'}
import {clean,limit} from './reading.js'
const B=S.bet,re=k=>new RegExp(B.rx[k][0],B.rx[k][1]),REFUSE=re('REFUSE'),PROMISE=re('PROMISE'),HEDGE=re('HEDGE'),NO=re('NO'),AGAINST=re('AGAINST'),LOSS=re('LOSS'),VAGUE=new RegExp(S.rx.VAGUE[0],S.rx.VAGUE[1])
const day=s=>/^20\d\d-\d\d-\d\d$/.test(s)?Date.parse(s+'T00:00:00Z'):NaN
export function votes(casts){const v=casts.map(c=>c.lean>1),n=v.filter(Boolean).length;return [v,n>1,Math.max(n,3-n)]}
function ask([goal,by,now],left,casts,en){
 const [v,side,most]=votes(casts),N=B.names[+en],says=x=>en?x?'yes':'no':x?'成':'不成'
 return (en?[`The bet: ${goal}`,`Result due: ${by}, ${left} days left`,'Situation: '+(now||'not given'),`Souluna bets: ${says(side)} (${most} to ${3-most})`,...casts.map((c,i)=>`${N[i]} says ${says(v[i])}: `+c.facts.join('; '))]
  :[`赌的事：${goal}`,`看结果：${by}，还有 ${left} 天`,'情况：'+(now||'没说'),`灵犀赌：${says(side)}（${most} 比 ${3-most}）`,...casts.map((c,i)=>`${N[i]}说${says(v[i])}：`+c.facts.join('；'))]).join('\n')
}
export const betprompt=(d,left,casts,en,retry='')=>[{role:'system',content:B.rules[+en]},...B.sample[+en].flatMap(([q,a])=>[{role:'user',content:q},{role:'assistant',content:a}]),{role:'user',content:ask(d,left,casts,en)+(retry?(en?'\n\nYour last draft did not work: ':'\n\n上一稿不行：')+retry:'')}]
export function betparse(out,casts,en){
 const note=(z,e)=>[null,en?e:z],K=B.keys[+en],got={},[v,side]=votes(casts)
 out=out.replace(/[*#]+/g,'')
 const marks=[...out.matchAll(new RegExp('(?:^|\\n)[ \\-•]*('+K.join('|')+') ?[:：] *','g'))]
 marks.forEach((m,i)=>{const k=K.indexOf(m[1]),x=out.slice(m.index+m[0].length,marks[i+1]?.index??out.length).trim();got[k]=k===6?x:x.replace(/\s+/g,en?' ':'')})
 if(Object.keys(got).length<7||!Object.values(got).every(Boolean))return note('七行都要写，每行开头的字照写。','write all seven lines, each starting with its own words.')
 const steps=got[6].split(/[；;\n]/).map(x=>x.replace(/^\s*(?:\d+[.、)）]|[-•])\s*|[。.;；\s]+$/g,'')).filter(Boolean).slice(0,3)
 if(steps.length<2)return note('做法写两件，用；隔开。','give two steps separated by ;')
 const call=got[0],text=[0,1,2,3,4,5].map(k=>got[k]).concat(steps).join(' ')
 if(en?/[一-鿿]/.test(text):(text.match(/[一-鿿]/g)||[]).length<60)return note('只用中文。','write in English only.')
 if(call.length>(en?130:34))return note('断语太长，二十个字以内。','the call is too long. Keep it under fifteen words.')
 if(HEDGE.test(call))return note('断语不要含糊，直接说。','no hedging in the call. Say it outright.')
 if(side?AGAINST.test(call):!NO.test(call))return note(`断语要和赌的那一边一致，这次赌的是${side?'成':'不成'}。`,`the call must match the side, which is ${side?'yes':'no'}.`)
 if(LOSS.test(got[1]))return note('“算成”要写成了是什么样，不要写没成的样子。','"Counts as" describes success, not failure.')
 const names=B.luck[+en],own=names.find(n=>casts[0].facts[0].startsWith(n))
 if(own&&(!got[2].toLowerCase().includes(own.toLowerCase())||names.some(n=>n!==own&&got[2].includes(n))))return note(`小六壬起到的是${own}，写出名字，不要提别的结果。`,`Xiao Liu Ren came up ${own}. Name it, and no other result.`)
 if(PROMISE.test(text))return note('不要说一定、肯定、保证。','no promises such as definitely or guaranteed.')
 if(VAGUE.test(text))return note('不要说能量、宇宙这类空话。','no talk of energy or the universe.')
 if(Math.min(...[2,3,4].map(k=>got[k].length))<(en?30:12)||Math.max(...[1,2,3,4,5].map(k=>got[k].length),...steps.map(x=>x.length))>(en?420:170)||/[<>]|(.{4,30})\1\1/.test(text))return note('三种起卦每种一两句，写完整。','give each method one or two full sentences.')
 return [{side,votes:v,call,done:got[1],reads:[got[2],got[3],got[4]],key:got[5],steps},'']
}
export async function bet(infer,data){
 const en=data.language==='English',b=data.bet||{},d=[['goal',200],['by',10],['now',300]].map(([k,n])=>clean(b[k]||'',n)),left=Math.round((day(d[1])-day(data.today))/864e5)
 if(!d[0]||!(left>0&&left<=1100)||!Array.isArray(b.casts)||b.casts.length!==3||b.casts.some((c,i)=>c?.kind!==B.kinds[i]||![0,1,2,3].includes(c.lean)||!Array.isArray(c.facts)||!c.facts.length||c.facts.length>12))throw Error('input')
 const casts=b.casts.map(c=>({lean:c.lean,facts:c.facts.map(x=>clean(x,300))}))
 if(REFUSE.test(d.join(' '))||limit(d[0],en))return {bet:null,reason:'topic'}
 let retry='',got
 for(let i=0;i<3;i++){[got,retry]=betparse(await infer(betprompt(d,left,casts,en,retry),{limit:900,temp:.5}),casts,en);if(got)return {bet:got}}
 return {bet:null,reason:'check'}
}
