const assert=require('node:assert/strict'),es=require('esbuild')
const bundle=es.buildSync({entryPoints:[__dirname+'/reading.js'],platform:'node',bundle:true,write:false,format:'cjs'}).outputFiles[0].text
const exportsObj={};new Function('module','require',bundle)(exportsObj,require)
const {detect,readTopic}=exportsObj.exports
const by=Object.fromEntries(require('./topics.json').map(x=>[x.id,x]))
for(const q of ['我有出国的运气吗','我有出 国的运气吗','我有出國的運氣嗎','Will I get a chance to go abroad?'])assert.deepEqual(detect(q),['abroad'])
const chart={mode:2,base:4,rule:'traditional',ps:[51,144,67,61,98,72,280,284,285,222],aspects:[],positions:Array(10).fill('test'),houses:Array.from({length:12},(_,i)=>({n:i+1,idx:[3,8].includes(i)?4:3,si:(4+i)%12,h:12}))}
for(let en of [false,true]){
 const a=readTopic('abroad','',chart,en,by)
 assert.match(a.text,en?/Aries.*Mars.*12.*Jupiter.*11/:/白羊座.*火星.*12.*木星.*11/)
 assert(!a.text.includes('undefined'))
 console.log(a.text)
}
