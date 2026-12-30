const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});try{
const p=await b.newPage({viewport:{width:1200,height:850}});p.setDefaultTimeout(6500)
const errors=[],requests=[]
p.on('pageerror',e=>errors.push(e));p.on('request',r=>{if(r.url().endsWith('/ask'))requests.push(r.postDataJSON())})
await p.goto('http://127.0.0.1:4187/');await p.waitForSelector('footer:has-text("Gemma 4")')
for(let en of [0,1]){
 if(en)await p.click('#lang')
 for(let i=8;i<12;i++){
 await p.click('#editMix');await p.fill('[name=day]','1998-05-05');await p.fill('[name=time]','09:20');await p.click('#birth button')
 await p.locator('.shortcuts button').nth(i).click()
 await p.waitForSelector('#follow button:enabled',{timeout:73000})
 const text=await p.locator('.mixed-answer').last().innerText()
 console.log(i,requests.at(-1).question,requests.at(-1).clues.length,text.slice(0,170));assert.match(requests.at(-1).question,/参考角度|Reflection prompts/);assert(!/undefined|NaN/.test(text))
 await p.click('#fresh')
 }
}
assert.deepEqual(errors,[]);console.log('PASS')
}finally{await b.close()}})()
