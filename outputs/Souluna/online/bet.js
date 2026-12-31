// The online counterpart of model/synthesis/bet.py. Wording and rules come from shared.json, and test.mjs compares the two.
import S from './shared.json' with {type:'json'}
import {clean,limit} from './reading.js'
const B=S.bet,re=(k,f='')=>new RegExp(B.rx[k][0],B.rx[k][1]+f),REFUSE=re('REFUSE'),MONEY=re('MONEY'),PROMISE=re('PROMISE'),VAGUE=new RegExp(S.rx.VAGUE[0],S.rx.VAGUE[1])
const day=s=>/^20\d\d-\d\d-\d\d$/.test(s)?Date.parse(s+'T00:00:00Z'):NaN
const ask=([goal,by,so,block],left,en)=>(en?[`Goal: ${goal}`,`Date: ${by}, ${left} days left`,'So far: '+(so||'not given'),'In the way: '+(block||'not given')]:[`想做成的事：${goal}`,`到期：${by}，还有 ${left} 天`,'现在：'+(so||'没说'),'阻碍：'+(block||'没说')]).join('\n')
export const betprompt=(d,left,en,retry='')=>[{role:'system',content:B.rules[+en]},...B.sample[+en].flatMap(([q,a])=>[{role:'user',content:q},{role:'assistant',content:a}]),{role:'user',content:ask(d,left,en)+(retry?(en?'\n\nYour last draft did not work: ':'\n\n上一稿不行：')+retry:'')}]
export function betparse(out,en){
 const note=(z,e)=>[null,en?e:z],K=B.keys[+en],got={}
 out=out.replace(/[*#]+/g,'')
 const marks=[...out.matchAll(new RegExp('(?:^|\\n)[ \\-•]*('+K.join('|')+') ?[:：] *','g'))]
 marks.forEach((m,i)=>{const k=K.indexOf(m[1]),v=out.slice(m.index+m[0].length,marks[i+1]?.index??out.length);got[k]=k===5?v.trim():v.replace(/\s+/g,en?' ':'').trim()})
 if(Object.keys(got).length<7||!Object.values(got).every(Boolean))return note('七行都要写，每行开头的字照写。','write all seven lines, each starting with its own words.')
 const side=got[0].match(en?/^(yes|no)(?![a-z])/i:/^[“「]?(成|不成)/),num=got[1].match(en?/(\d+) ?%/:/(\d+(?:\.\d)?) ?成|([五六七八九])成/)
 if(!side||!num)return note('“赌”只写成或不成，“把握”写几成。','"Bet" is yes or no, and "Odds" is a percentage.')
 const odds=en?Math.floor(+num[1]/10+.5):num[1]?Math.floor(+num[1]+.5):'五六七八九'.indexOf(num[2])+5
 if(odds<5||odds>9)return note('把握写 5成 到 9成。低于 5 成就该赌另一边。','odds go from 50% to 90%. Below 50% you should take the other side.')
 const steps=got[5].split(/[；;\n]/).map(x=>x.replace(/^\s*(?:\d+[.、)）]|[-•])\s*|[。.;；\s]+$/g,'')).filter(Boolean).slice(0,3)
 if(steps.length<3)return note('做法写三件，用；隔开。','give three steps separated by ;')
 const parts=[got[2],got[3],got[4],got[6],...steps],text=parts.join(' ')
 if(en?/[一-鿿]/.test(text):(text.match(/[一-鿿]/g)||[]).length<40)return note('只用中文。','write in English only.')
 if(MONEY.test(got[6]))return note('彩头不能是钱。','the stakes cannot be money.')
 if(PROMISE.test(text))return note('不要说一定、肯定、保证。','no promises such as definitely or guaranteed.')
 if(VAGUE.test(text))return note('不要说能量、宇宙这类空话。','no talk of energy or the universe.')
 if(got[3].length<(en?60:24)||Math.max(...parts.map(x=>x.length))>(en?520:220)||/[<>]|(.{4,30})\1\1/.test(text))return note('每行一到三句，写完整。','keep each line to one to three full sentences.')
 return [{side:['yes','成'].includes(side[1].toLowerCase()),odds,done:got[2],why:got[3],key:got[4],steps,stakes:got[6]},'']
}
export async function bet(infer,data){
 const en=data.language==='English',b=data.bet||{},d=[['goal',200],['by',10],['now',300],['block',300]].map(([k,n])=>clean(b[k]||'',n)),left=Math.round((day(d[1])-day(data.today))/864e5)
 if(!d[0]||!(left>0&&left<=1100))throw Error('input')
 if(REFUSE.test(d.join(' '))||limit(d[0],en))return {bet:null,reason:'topic'}
 let retry='',got
 for(let i=0;i<3;i++){[got,retry]=betparse(await infer(betprompt(d,left,en,retry),{limit:900,temp:.5}),en);if(got)return {bet:got}}
 return {bet:null,reason:'check'}
}
