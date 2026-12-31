// When a bet is offered, what it is about, and how it is scored.
const assert=require('node:assert/strict'),store={};globalThis.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v}
const r=require('esbuild').buildSync({entryPoints:['bet.js'],loader:{'.svg':'text'},platform:'node',bundle:true,write:false,format:'cjs'}),m={exports:{}};new Function('module','exports','require',r.outputFiles[0].text)(m,m.exports,require)
const {wantsBet,goalOf,askOf,dateOf,byMethod,castAll,threeNumbers,score,due,bets,day}=m.exports
for(const [q,goal] of [['和我对赌，我能不能考过雅思',"考过雅思"],['我想签一个对赌协议：三个月学会游泳','三个月学会游泳'],['我赌我能跑完半马','我能跑完半马'],['跟你打个赌，我年底前能写完论文','我年底前能写完论文'],['对赌',''],['Bet me that I can finish my novel','I can finish my novel'],["Let's make a bet: learn to swim by May",'learn to swim by May']]){assert(wantsBet(q),q);assert.equal(goalOf(q),goal,q)}
for(const q of ['我老公赌博怎么办','他总是跟我赌气','我想戒赌','我的事业怎么样','赌场工作适合我吗','I work at a casino','a better job','How is my career?'])assert(!wantsBet(q),q)
const b=(o)=>({id:'x'+Math.random(),goal:'g',by:'2030-01-01',made:'2026-01-01',result:null,side:true,odds:7,done:'',why:'',key:'',steps:[],stakes:'',...o})
store['souluna.bets']=JSON.stringify([b({result:true}),b({result:false}),b({side:false,result:false}),b({by:day()}),b({by:day(1)}),b({odds:99}),null,{x:1}])
assert.equal(bets().length,5);assert.deepEqual(score(),{right:2,all:3});assert.equal(due().length,1);store['souluna.bets']='not json';assert.deepEqual(bets(),[])
// A long message with a birth date in it: only the question is kept, and its day becomes the date.
const long='请你用 梅花易数和小六壬、奇门遁甲的方式进行测算，现在是下午。问题是我能过3号的笔试吗，我性别:女，我的出生日期是：2001年7月9日，敢不敢和我赌一次，赌对了我给你宣传！\n1.用简洁犀利的语言回答'
assert(wantsBet(long));assert.equal(askOf(long),'我能过3号的笔试');assert.equal(askOf('敢不敢跟我赌一把，我能不能拿到offer'),'拿到offer');assert(askOf('我赌'+'很长的话，'.repeat(40)).length<=80)
const now=new Date(2026,11,31);for(const [q,want] of [['我能过3号的笔试','2027-01-03'],['5月20日的面试','2027-05-20'],['12月31号出结果','2027-12-31'],['2001年7月9日出生',''],['坐3号线去面试',''],['31号','2027-01-31'],['学会游泳','']])assert.equal(dateOf(q,now),want,q)
// New bets carry three votes, and each method is scored on its own.
const v=(votes,result,o)=>({id:'y'+Math.random(),goal:'g',by:'2027-01-03',made:'2026-12-31',result,side:votes.filter(Boolean).length>1,votes,call:'能过。',done:'',key:'',reads:['a','b','c'],steps:[],stakes:'',at:castAll()[0].at,...o})
store['souluna.bets']=JSON.stringify([v([true,true,false],true),v([true,false,false],true),v([true,true,true],null),v([true,true],true),v([true,true,true],true,{at:null}),b({result:true})])
assert.equal(bets().length,4);assert.deepEqual(score(),{right:2,all:3});assert.deepEqual(byMethod(),[['xlr',2,2],['mh',1,2],['qm',0,2]])
// Own numbers change the two methods that use them, and Qi Men keeps to the hour.
for(const [x,want] of [['3 8 5',[3,8,5]],['3，8、5',[3,8,5]],['3 8',null],['3 8 5 1',null],['0 1 2',null],['三 八 五',null],['1000 2 3',null],['',null]])assert.deepEqual(threeNumbers(x),want,x)
assert.deepEqual(castAll(Date.UTC(2027,0,3),[3,8,5]).map(c=>c.nums),[[3,8,5],[3,8,5],null]);assert.equal(new Set(castAll().map(c=>c.at.ts)).size,1)
store['souluna.bets']=JSON.stringify([v([true,true,false],null,{nums:[3,8,5]}),v([true,true,false],null,{nums:[3,8]}),v([true,true,false],null,{nums:'x'})]);assert.equal(bets().length,1)
console.log('PASS bets')
