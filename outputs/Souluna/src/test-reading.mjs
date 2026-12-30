import {writeFileSync} from 'node:fs'
const origin='http://127.0.0.1:4187'
const rows=[]
const relationship=['我的七宫主星落在哪？这和异地恋有什么关系，能断定会嫁到国外吗？','Where is my seventh-house ruler? Does this suggest long-distance love or guarantee marriage abroad?']
const love=['星盘 · 七宫主金星落九宫，伴侣关系与远行、深造相关','Chart · Seventh house ruler Venus in house 9, partnerships linked to travel and higher education']
const q=['我该接受海外工作吗？请结合八字、星盘和这张牌，解释为什么。','Should I take a job abroad? Explain how my BaZi, chart and card fit together.']
const chart=['星盘 · 九宫主木星落十宫，远行与事业相关','Chart · Ninth house ruler Jupiter in house 10, travel linked to career']
const bazi=['八字 · 驿马，环境变动，不能单凭驿马断定移民','BaZi · Traveling Horse, a change of surroundings, insufficient to predict immigration']
for(const [question,clues] of [[relationship,{astro:love}],[['八字里有驿马就一定能移民吗？还缺什么依据？','Does a Traveling Horse in my BaZi guarantee immigration? What evidence is missing?'],{bazi}],...[['牌面 · 建议 · 战车正位 · 方向与意志','Tarot · Advice · Chariot upright · direction and willpower'],['牌面 · 建议 · 宝剑四正位 · 休息与恢复','Tarot · Advice · Four of Swords upright · rest and recovery']].map(tarot=>[q,{astro:chart,bazi,tarot}])]){
for(let i=0;i<2;i++){
const data={language:['中文','English'][i],question:question[i],prior:'',clues:Object.entries(clues).map(([source,v])=>({source,text:v[i]}))}
const res=await fetch(origin+'/ask',{method:'POST',headers:{'content-type':'application/json',origin},body:JSON.stringify(data)})
if(!res.ok)throw Error(res.status)
const result=await res.json()
rows.push([data.question,...data.clues.map(c=>c.text),result.answer||'未通过检查 · '+result.reason].join('\n\n'))
console.log(result.answer||result.reason)
writeFileSync('../reading-check.md','# 灵犀 v4 · 本地解读复测\n\n虚构盘面，固定输入。仅测生成与引用，未测排盘计算和自动检索。\n\n'+rows.map((s,i)=>'## '+(i+1)+'\n\n'+s).join('\n\n'))
}}
