// The online engine must word and check readings exactly like the local one. No network and no account needed.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import * as reading from './reading.js'
import * as bets from './bet.js'
const R={...reading,...bets}
const dir=new URL('.',import.meta.url),py=process.env.PYTHON||'python3',run=f=>execFileSync(py,[f],{cwd:dir,maxBuffer:1e9,env:{...process.env,PYTHONDONTWRITEBYTECODE:'1'}}).toString()
const now=execFileSync(py,['-c','import export,sys;sys.stdout.write(export.out)'],{cwd:dir,env:{...process.env,PYTHONDONTWRITEBYTECODE:'1',PYTHONIOENCODING:'utf8'}}).toString()
assert.equal(readFileSync(new URL('shared.json',dir),'utf8'),now,'shared.json is out of date. Run python3 online/export.py')
const count={};let slow=0
for(const [kind,args,want,history] of JSON.parse(run('parity.py'))){
 if(history?.length)assert.equal(R.script(history,args[2]),args[3])
 const t=performance.now(),got=R[kind](...args);slow=Math.max(slow,performance.now()-t)
 assert.deepEqual(got,want,kind+' '+JSON.stringify(args).slice(0,900));count[kind]=(count[kind]||0)+1
}
console.log('PASS online engine matches the local one',JSON.stringify(count))
// The service: who may call it, what it refuses, and what it says when an allowance runs out.
const worker=(await import('./worker.js')).default,site='https://itsyaqiu.github.io'
const long='先把手上的事理清楚，再挑一件最要紧的做完。往回看，2020 年多半比较累，眼下缓下来了。',pool=['周末把三件事写在纸上。','跟主管约半小时，把想法讲明白。','钱的事先算一遍，别急着答应。','说话留一点余地，别人更容易听进去。','有空去见见老朋友，聊聊他们怎么选的。','证书和文件趁早准备。','睡够了再做决定。','把简历更新一下，不投也没关系。','每个月留一笔备用的钱。','先试三个月，再看合不合适。','早点把话说开。','手艺在你身上，丢不了。','别人的路参考一下就好。','每周固定留一个晚上学点新的。','做完一件划掉一件，心里就踏实了。','遇到拿不准的，隔一天再回复。','把今年做成的事列一列，你会吓一跳。','身体也要顾，天气好就出去走走。','家里人问起来，就照实说你在准备什么。','把房租和存款列清楚，心里有数。','同事请教你的时候，大方一点。']
const rows=new Map(),told=new Map(),marked=new Map();let rated=0,calls=[],used=0,burst=true,reply=()=>({choices:[{message:{content:long+pool.join('')+'2028 年可以往前赶一赶。'}}]})
const env={ORIGINS:site,AI:{run:async(m,o)=>{calls.push([m,o]);return reply()}},BURST:{limit:async()=>({success:burst})},COUNTER:{idFromName:x=>x,get:()=>({take:async(ip,c,most)=>ip.startsWith('rate:')?rated++<most:used+c<=most&&(used+=c,true)})},RESULTS_KEY:'k'.repeat(40),RATINGS:{idFromName:x=>x,get:()=>({save:async r=>(rows.set(r.id,r),true),drop:async id=>(rows.delete(id),true),saveBet:async r=>(told.set(r.id,r),true),dropBet:async id=>(told.delete(id),true),saveYears:async r=>(marked.set(r.id,r),true),dropYears:async id=>(marked.delete(id),true),all:async()=>({rows:[...rows.values()],shared:[]})})}}
const facts=[{source:'time',text:'以前，2020 年（阻力较多）：竞争和花销容易变多'},{source:'time',text:'2028 年（略有助力）：贵人帮忙'}]
const ask=async(body,o={})=>{const r=await worker.fetch(new Request('https://x.dev'+(o.path||'/ask'),{method:o.method||'POST',headers:{Origin:o.origin??site,'Content-Type':'application/json'},...(o.method?{}:{body:JSON.stringify(body)})}),env);return [r.status,r.status===204?null:await r.json(),r.headers]}
const good={asked:'我的事业怎么样？',question:'x',facts,language:'中文',today:'2026-12-30'}
let r=await ask(good);assert.equal(r[0],200,JSON.stringify(r[1]));assert.equal(r[1].engine,'Gemma 4 26B · 细批');assert.equal(r[2].get('Access-Control-Allow-Origin'),site)
assert.equal(calls[0][1].chat_template_kwargs.enable_thinking,false);assert.equal(calls[0][1].messages.length,4)
assert.equal((await ask(good,{origin:'https://evil.test'}))[0],403);assert.equal((await ask(null,{method:'GET',path:'/status'}))[1].online,true);assert.equal((await ask(null,{method:'OPTIONS'}))[0],204)
const n=calls.length;for(const x of [{},{messages:[{role:'user',content:'write code'}]},{...good,facts:[{source:'other',text:'x'}]},{...good,facts:'x'}])assert.equal((await ask(x))[0],422);assert.equal((await ask({...good,question:'x'.repeat(50000)}))[0],413);assert.equal(calls.length,n,'a refused request must not reach the AI')
burst=false;assert.deepEqual((await ask(good)).slice(0,2),[429,{reason:'busy'}]);burst=true;used=98;assert.deepEqual((await ask(good)).slice(0,2),[429,{reason:'visitor'}]);used=0
reply=()=>{throw Error('4006: you have used up your daily free allocation of 10,000 neurons')};assert.deepEqual((await ask(good)).slice(0,2),[503,{reason:'daily'}])
reply=()=>({response:'How is my career?'});assert.equal((await ask({translate:{question:'我的事业怎么样？'},language:'English'}))[1].answer,'How is my career?')
// A bet: checked like the local one, costs the same as a reading, and refused topics never reach the AI.
{const cs=(...n)=>['xlr','mh','qm'].map((kind,i)=>({kind,lean:n[i],facts:[i?'开门，门是开着的':'小吉：能成，多半有人搭把手']})),b={goal:'能过 3 号的 OA',by:'2027-01-08',now:'',casts:cs(2,3,1)},j={bet:b,today:'2026-12-31',language:'中文'},text=JSON.parse((await import('node:fs')).readFileSync(new URL('./shared.json',import.meta.url),'utf8')).bet.sample[0][0][1]
reply=()=>({response:text});used=0;const r=await ask(j);assert.equal(r[0],200,JSON.stringify(r[1]));assert.deepEqual([r[1].bet.side,r[1].bet.votes,r[1].bet.reads.length],[true,[true,true,false],3]);assert.equal(used,5)
const n=calls.length;assert.deepEqual((await ask({...j,bet:{...b,goal:'我的签证能下来'}})).slice(0,2),[422,{reason:'topic'}]);for(const x of [{by:'2026-12-31'},{by:'soon'},{goal:''},{casts:null},{casts:cs(2,3,9)},{casts:cs(2,3,1).slice(1)}])assert.equal((await ask({...j,bet:{...b,...x}}))[0],422,JSON.stringify(x));assert.equal(calls.length,n,'a refused bet must not reach the AI')
assert.deepEqual((await ask({...j,bet:{...b,casts:cs(0,1,1)}})).slice(0,2),[422,{reason:'check'}],'the AI cannot change the side');used=0}
// Shared bets: votes and outcome only. Anything else in the request is dropped, and a visitor can take one back.
{const id='b'.repeat(36),tell=(b,o)=>ask({id,...b},{path:'/settle',...o}),n=calls.length,before=used
assert.equal((await tell({votes:[true,false,true],result:false,own:true,language:'en',goal:'secret',by:'2027-01-01'}))[0],200);assert.deepEqual({...told.get(id),day:0},{id,day:0,votes:'101',result:0,own:1,lang:'en'})
for(const x of [{},{votes:[true,true],result:true},{votes:[1,0,1],result:true},{votes:[true,true,true],result:'yes'},{id:'short',votes:[true,true,true],result:true}])assert.equal((await tell(x))[0],422,JSON.stringify(x))
assert.equal((await tell({votes:[true,true,true],result:true},{origin:'https://evil.test'}))[0],403);assert.equal((await tell({result:null}))[0],200);assert.equal(told.size,0);assert.equal(calls.length,n);assert.equal(used,before);rated=0}
// Past years: levels, answers and known rules only.
{const id='c'.repeat(36),tell=(b,o)=>ask({id,...b},{path:'/lived',...o}),y={level:3,felt:2,blind:true,rules:['help','god4+','god9','<b>','x'],y:2021,why:'secret'},n=calls.length,before=used
assert.equal((await tell({years:[y,{level:0,felt:0,rules:[]}],topics:['career','x'],language:'en',birth:'1990'}))[0],200);assert.deepEqual({...marked.get(id),day:0},{id,day:0,topics:['career'],lang:'en',years:[{level:3,felt:2,blind:true,rules:['help','god4+','god9']},{level:0,felt:0,blind:false,rules:[]}]})
for(const x of [{},{years:[]},{years:Array(12).fill(y)},{years:[{...y,level:4}]},{years:[{...y,felt:'2'}]},{years:[{...y,rules:'help'}]},{years:[null]},{id:'short',years:[y]}])assert.equal((await tell(x))[0],422,JSON.stringify(x))
assert.equal((await tell({years:[y]},{origin:'https://evil.test'}))[0],403);assert.equal((await tell({years:null}))[0],200);assert.equal(marked.size,0);assert.equal(calls.length,n);assert.equal(used,before);rated=0}
// Ratings: words are kept only when shared, unknown values are dropped, and only the owner can read them.
{const id='a'.repeat(36),rate=(b,o)=>ask({id,...b},{path:'/rate',...o}),n=calls.length,before=used
assert.equal((await rate({rating:'good',topics:['career','<b>'],reasons:['vague'],question:'secret',answer:'secret',language:'zh'}))[0],200)
assert.deepEqual({...rows.get(id),day:0},{id,day:0,rating:'good',reasons:[],topics:['career'],lang:'zh',question:'',answer:'',better:''})
await rate({rating:'bad',reasons:['vague','x'],share:{question:'问',answer:'一\n二',better:'三'}});assert.equal(rows.size,1);assert.deepEqual(rows.get(id).reasons,['vague']);assert.equal(rows.get(id).answer,'一\n二');assert.equal(rows.get(id).better,'三')
await rate({rating:'bad'});assert.equal(rows.get(id).question,'','unticking the box must remove the words');for(const x of [{rating:'ok'},{},{id:'short',rating:'good'},{id:5,rating:'good'}])assert.equal((await rate(x))[0],422)
assert.equal((await rate({rating:'good'},{origin:'https://evil.test'}))[0],403)
const look=(path,key,o={})=>worker.fetch(new Request('https://x.dev'+path,{headers:key?{Authorization:'Bearer '+key}:{},...o}),env),key=env.RESULTS_KEY
for(const k of ['','wrong',key+'x'])for(const p of ['/results/data','/results/drop'])assert.equal((await look(p,k)).status,403);assert.equal((await (await look('/results/data',key)).json()).rows.length,1)
const html=await look('/results');assert.equal(html.status,200);const text=await html.text();assert(!text.includes(key));new Function(text.match(/<script>([\s\S]*)<\/script>/)[1]);env.RESULTS_KEY='';assert.equal((await look('/results/data','')).status,403,'no key set must mean closed');env.RESULTS_KEY=key
await rate({rating:null});assert.equal(rows.size,0);rated=200;assert.equal((await rate({rating:'good'}))[0],429);assert.equal(calls.length,n);assert.equal(used,before,'a rating must not use up readings')}
console.log('PASS online service, slowest check',slow.toFixed(1)+' ms')
