const assert=require('node:assert/strict')
const {outputFiles}=require('esbuild').buildSync({stdin:{contents:"export * from './context.js';export {cite,addsElement} from './synthesis.js';export {topicsFor,plan,wantsDraw,bareDraw,wantsChart,drawCount} from './mix.js'",resolveDir:__dirname},platform:'node',bundle:true,write:false,format:'cjs'})
const m={exports:{}};new Function('module','exports','require',outputFiles[0].text)(m,m.exports,require)
const {isReply,historyFor,cite,topicsFor,plan,wantsDraw,bareDraw,wantsChart,drawCount}=m.exports
const last={q:'公司给我一个轮岗名额，该去吗？',keys:['career','abroad']}
for(const [q,want] of [['问过了，主管说可以推迟两周。',true],['三天内要答复',true],['对，是他提的分手',true],['那我该怎么说？',true],['他会同意吗？',true],['我的财运怎么样？',false],['我什么时候能结婚？',false],['I already asked, they said yes.',true],['How is my love life?',false]])assert.equal(isReply(q,last,topicsFor(q,[])),want,q)
assert.equal(isReply('问过了',undefined,[]),false)
const chat=[{q:'旧话题',keys:['love'],generated:{answer:'旧'}},{q:'一',keys:[],generated:{answer:'先问主管[1]，能推迟吗？'}},{q:'二',keys:[],reply:true,generated:null},{q:'三',keys:[],reply:true}]
assert.deepEqual(historyFor(chat,chat[3]),[{q:'一',a:'先问主管，能推迟吗？'},{q:'二',a:''}])
assert.deepEqual(historyFor(chat,chat[1]),[])
// Charts by default. Cards only when the words ask for them.
for(const q of ['你算一下我是否已经移民还是以后会移民','我要不要接受这个offer','最近感情怎么样','现在换工作合适吗','要不要联系他','Will I get my green card this year?','Should I take the offer or stay?']){const r=plan(q,topicsFor(q,[]),undefined,null);assert(!wantsDraw(q)&&!r.ids.includes(0)&&!r.draw&&r.ids.length,q)}
const old={q:'我该不该换工作？',keys:['career'],ids:[0],specific:true,kind:'now'},deck={q:old.q,pick:[]}
assert.deepEqual(plan('我的事业怎么样',['career'],old,deck).ids.includes(0),false,'a new question goes back to the charts')
assert.deepEqual(plan('那明年呢',['career'],old,deck).ids,[0],'a follow-up keeps the cards')
assert.equal(plan('用塔罗看看我的事业',['career'],old,deck).draw,false);assert.equal(plan('用塔罗看看我的感情',['love'],old,deck).draw,true,'cards for another subject are dealt again')
for(const q of ['帮我抽牌看看感情','抽三张牌','再抽一次','抽一张看看我该不该去','重新抽牌','能不能帮我抽张牌','翻牌看看','Draw three cards about my job','Can you pull a card for me?'])assert(wantsDraw(q),q)
for(const q of ['不要抽牌，算一下我的事业','不是抽牌的意思','我抽到的牌是什么意思','抽到好牌能去找他吗','刚才抽了什么牌','我的绿卡能抽中吗','没让你抽牌',"Don't draw cards",'How do I pick a credit card?'])assert(!wantsDraw(q),q)
for(const q of ['抽牌','帮我抽三张牌','再抽一次','请给我抽一张牌吧','Can you draw a card for me please?'])assert(bareDraw(q),q)
for(const q of ['抽牌看看感情','抽一张看看我该不该去','Draw three cards about my job'])assert(!bareDraw(q),q)
assert.deepEqual(['抽三张牌','抽一张看看','抽两张','第二张是什么','抽牌','draw five cards','pull a card'].map(drawCount),[3,1,2,0,0,5,1])
for(const q of ['你算一下我的事业','帮我算算','算命','那你再算一下明年'])assert(wantsChart(q),q)
for(const q of ['我打算换工作','算了吧','就算分手','这样划算吗','预算不够','算不算喜欢','这算是暗恋吗'])assert(!wantsChart(q),q)
const rows=require('./classics.json'),by=Object.fromEntries(rows.map(x=>[x.id,x]))
assert.equal(rows.filter(x=>x.id.startsWith('classic.tarot.')).length,78)
for(const s of '甲乙丙丁戊己庚辛壬癸')for(const b of '寅卯辰巳午未申酉戌亥子丑')assert.equal(rows.filter(x=>x.stem===s&&x.branch===b).length,1,s+b)
const clues=cite([{source:'tarot',text:'牌面 · 建议 · 星币三正位 · 分工协作',refs:[]},{source:'bazi',text:'八字',refs:[]},{source:'astro',text:'星盘',star:3,refs:[]}],[{draw:[{id:'tarot.067',label:'建议 · 星币三正位'}]},{pillars:['甲子','丙寅','甲午','甲子'],near:null},{}],by)
assert.deepEqual(clues.map(c=>c.refs),[['classic.tarot.067'],['classic.climate.Jia.Yin','classic.dts.Jia'],['classic.astro.Venus']])
for(const x of require('./db.json'))by[x.id]??=x
const linked=cite([{source:'bazi',text:'正官',refs:['bazi.030']},{source:'astro',text:'十二宫',star:null,refs:['astro.036']}],[null,null,null],by)
assert.deepEqual(linked.map(c=>c.refs),[['bazi.030','classic.god.DirectOfficer'],['astro.036','classic.house.12']])
for(const x of rows)if(/^classic\.(climate|dts|god)/.test(x.id))assert.ok(x.text.indexOf('原文')>x.text.indexOf('｜')+15,x.id+' must explain before quoting')
// Reference numbers follow what a paragraph says: a named card, a year, a star or the same uncommon words.
const {mark}=(()=>{const o=require('esbuild').buildSync({entryPoints:[__dirname+'/cites.js'],bundle:true,write:false,format:'cjs'}).outputFiles[0].text,x={exports:{}};new Function('module','exports',o)(x,x.exports);return x.exports})()
const notes=[{source:'astro',label:'a',text:'心不太安于日常，向往远方和不同的文化。不开心时容易想“换个地方就好了”（月亮就在9宫）'},{source:'bazi',label:'b',tag:'驿马',text:'没有驿马。传统上会等流年补上'},{source:'time',label:'c',text:'2028 年（机会较多）：适合搬家'},{source:'time',text:'大方向：近两年偏顺'},{source:'tarot',label:'d',card:'权杖八',text:'过去 · 权杖八'}]
assert.deepEqual(mark(['能不能成，最后要看评审，盘和牌里看不出来。盘里没有驿马。','盘里没有驿马。','好。'],notes,false)[0],[],'the fixed first line has no source')
assert.deepEqual(mark(['你不开心的时候，总想着换个地方就好了。','盘里没有驿马。','等到 2028 年再动。','权杖八说的是进展快。','先把钱算清楚。','你想搬去远方，换个地方就好了吗，不开心？'],notes,false),[[0],[1],[2],[4],[],[]])
// Already abroad or married: taken from a statement, never from a question, and left open otherwise.
{const o=require('esbuild').buildSync({entryPoints:[__dirname+'/situation.js'],bundle:true,write:false,format:'cjs'}).outputFiles[0].text,x={exports:{}};new Function('module','exports',o)(x,x.exports);const {said}=x.exports
for(const [k,q,w] of [['abroad','我已经出国了','done'],['abroad','我已经移民了','settled'],['abroad','我移民五年了，适合定居吗','settled'],['abroad','我有绿卡了，之后呢','settled'],['abroad','我适合移民定居吗',null],['abroad','什么时候能拿到绿卡',null],['abroad','I already immigrated','settled'],['abroad','I have a green card','settled'],['abroad','Will I get my green card?',null],['abroad','但是我已经在国外了呢','done'],['abroad','我现在在美国读书，之后呢','done'],['abroad','我来美国三年了','done'],['abroad','出国五年了，要不要回国','done'],['abroad','我有没有出国的运气',null],['abroad','你算一下我是否已经移民还是以后会移民',null],['abroad','我什么时候能出国','not'],['abroad','我还没出国','not'],['abroad','我想去美国工作三年',null],['abroad','我适合出国吗',null],['abroad','I already moved overseas','done'],['abroad',"I'm already living abroad, what next?",'done'],['abroad','Have I got luck abroad?',null],['abroad','Should I move abroad?',null],['abroad',"I haven't moved abroad yet",'not'],['marriage','我的婚姻怎么样',null],['marriage','我结婚三年了，婚姻怎么样','done'],['marriage','我什么时候能结婚','not'],['marriage','我和我老公的婚姻','done'],['marriage','How is my marriage?',null],['marriage','我结婚了吗',null],['marriage','我现在有男朋友，适合结婚吗','not']]){const g=said(q,k);assert.equal(g,w,q)}}
console.log('PASS context and sources')
{const f=m.exports.addsElement;for(const q of ['那我要怎么补水','补水','怎么加点木','How can I add more Water?','What should I do to get more fire?'])assert(f(q),q);for(const q of ['我的财运怎么样','水星逆行怎么办','我想换到咨询行业，可以帮我看看明年合不合适，顺便补补水吗','How is my money luck?','Should I get a water sign partner?'])assert(!f(q),q)}
