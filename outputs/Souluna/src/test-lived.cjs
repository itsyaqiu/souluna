// Marking past years: the score, the comparison with guessing, and what may leave the browser. Also line breaks on the bet picture.
const assert=require('node:assert/strict')
const load=f=>{const r=require('esbuild').buildSync({entryPoints:[f],loader:{'.svg':'text'},platform:'node',bundle:true,write:false,format:'cjs'}),m={exports:{}};new Function('module','exports','require',r.outputFiles[0].text)(m,m.exports,require);return m.exports}
const {matched,payload}=load('lived.js'),{wrap}=load('poster.js'),y=(level,felt)=>({level,felt,blind:true,rules:['help']})
assert.deepEqual(matched([]),{n:0,hit:0,guess:0})
assert.deepEqual(matched([y(3,2),y(2,2),y(1,1),y(0,0)]),{n:4,hit:4,guess:1.5})
// Always saying "good" to someone whose years were all good is no better than guessing.
assert.deepEqual(matched([y(3,2),y(3,2),y(2,2)]),{n:3,hit:3,guess:3});assert.deepEqual(matched([y(0,2),y(3,0)]),{n:2,hit:0,guess:1})
const p=payload('i',[{...y(3,2),y:'2021',birth:1}],['career'],'zh');assert.deepEqual(p,{id:'i',topics:['career'],language:'zh',years:[{level:3,felt:2,blind:true,rules:['help']}]})
const w=s=>[...s].reduce((n,c)=>n+(c>'⺀'?2:1),0)
assert.deepEqual(wrap(w,'我能不能考过三号的笔试',12,3),['我能不能考过','三号的笔试']);assert.deepEqual(wrap(w,'I pass my driving test on Friday',12,3),['I pass my','driving test','on Friday'])
assert.deepEqual(wrap(w,'一二三四五六七八九十',8,2),['一二三四','五六七…']);for(const l of wrap(w,'a'.repeat(50),12,9))assert(w(l)<=12);assert.deepEqual(wrap(w,'好的，走吧',4,3),['好的，','走吧'])
console.log('PASS past years and picture')
