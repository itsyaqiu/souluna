const assert=require('node:assert/strict')
const {outputFiles}=require('esbuild').buildSync({stdin:{contents:"export * from './context.js';export {cite} from './synthesis.js';export {topicsFor} from './mix.js'",resolveDir:__dirname},platform:'node',bundle:true,write:false,format:'cjs'})
const m={exports:{}};new Function('module','exports','require',outputFiles[0].text)(m,m.exports,require)
const {isReply,historyFor,cite,topicsFor}=m.exports
const last={q:'公司给我一个轮岗名额，该去吗？',keys:['career','abroad']}
for(const [q,want] of [['问过了，主管说可以推迟两周。',true],['三天内要答复',true],['对，是他提的分手',true],['那我该怎么说？',true],['他会同意吗？',true],['我的财运怎么样？',false],['我什么时候能结婚？',false],['I already asked, they said yes.',true],['How is my love life?',false]])assert.equal(isReply(q,last,topicsFor(q,[])),want,q)
assert.equal(isReply('问过了',undefined,[]),false)
const chat=[{q:'旧话题',keys:['love'],generated:{answer:'旧'}},{q:'一',keys:[],generated:{answer:'先问主管[1]，能推迟吗？'}},{q:'二',keys:[],reply:true,generated:null},{q:'三',keys:[],reply:true}]
assert.deepEqual(historyFor(chat,chat[3]),[{q:'一',a:'先问主管，能推迟吗？'},{q:'二',a:''}])
assert.deepEqual(historyFor(chat,chat[1]),[])
const rows=require('./classics.json'),by=Object.fromEntries(rows.map(x=>[x.id,x]))
assert.equal(rows.filter(x=>x.id.startsWith('classic.tarot.')).length,78)
for(const s of '甲乙丙丁戊己庚辛壬癸')for(const b of '寅卯辰巳午未申酉戌亥子丑')assert.equal(rows.filter(x=>x.stem===s&&x.branch===b).length,1,s+b)
const clues=cite([{source:'tarot',text:'牌面 · 建议 · 星币三正位 · 分工协作',refs:[]},{source:'bazi',text:'八字',refs:[]},{source:'astro',text:'星盘',star:3,refs:[]}],[{draw:[{id:'tarot.067',label:'建议 · 星币三正位'}]},{pillars:['甲子','丙寅','甲午','甲子'],near:null},{}],by)
assert.deepEqual(clues.map(c=>c.refs),[['classic.tarot.067'],['classic.climate.Jia.Yin','classic.dts.Jia'],['classic.astro.Venus']])
for(const x of require('./db.json'))by[x.id]??=x
const linked=cite([{source:'bazi',text:'正官',refs:['bazi.030']},{source:'astro',text:'十二宫',star:null,refs:['astro.036']}],[null,null,null],by)
assert.deepEqual(linked.map(c=>c.refs),[['bazi.030','classic.god.DirectOfficer'],['astro.036','classic.house.12']])
for(const x of rows)if(/^classic\.(climate|dts|god)/.test(x.id))assert.ok(x.text.indexOf('原文')>x.text.indexOf('｜')+15,x.id+' must explain before quoting')
console.log('PASS context and sources')
