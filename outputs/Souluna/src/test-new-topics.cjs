const assert=require('node:assert/strict')
const result=require('esbuild').buildSync({stdin:{contents:"export * from './reading.js';export {topicsFor} from './mix.js'",resolveDir:__dirname},platform:'node',bundle:true,write:false,format:'cjs'})
const m={exports:{}}
new Function('module','exports','require',result.outputFiles[0].text)(m,m.exports,require)
const {topicsFor,topicRows,topicIndex}=m.exports
for(const r of topicRows.slice(42).filter(x=>x.domain==='astro')){
 r.questions.forEach((pair,i)=>pair.forEach(q=>{
  assert.deepEqual(topicsFor(q,[]),[r.topic],q)
  assert.equal(topicIndex(r.topic,q),i,q)
 }))
 assert.deepEqual(topicsFor('那下一步呢？',[r.topic]),[r.topic])
}
for(let [q,keys] of [['我和同事的人际关系',['friends']],['我和男朋友吵架',['love']],['Study abroad',['study']],['How can I balance exams and family chores?',['academics','family']],['我和父母为选专业吵架',['academics','family']],['我准备留学但父母不同意',['family','study']],['How do I set boundaries with friends?',['friends']]])assert.deepEqual(topicsFor(q,[]),keys,q)
console.log('Bilingual shortcuts, topic and follow-up checks passed')
