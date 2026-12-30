const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch({channel:'chrome',headless:true})
try{let p=await b.newPage({viewport:{width:390,height:844}});p.setDefaultTimeout(4500)
const errors=[]
p.on('pageerror',e=>{errors.push(e);console.log(e)})
await p.goto('http://127.0.0.1:4187/');await p.waitForSelector('footer:has-text("Gemma 4")')
const click=s=>p.click(s)
const shot=async n=>{await p.waitForTimeout(480);await p.screenshot({path:'work/new-'+n+'.jpg',quality:85})}
for(let lang of ['zh','en']){
 for(let width of [390,320,820,1200]){
  await p.setViewportSize({width,height:820})
  let stats=await p.locator('.shortcuts button').evaluateAll(bs=>bs.map(b=>[b.innerText,b.offsetTop,b.scrollWidth-b.clientWidth]))
  console.log(lang,width,stats.map(a=>a[2]))
  assert.equal(new Set(stats.map(x=>x[1])).size,3)
  assert.equal(stats.length,12)
  assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
  if(width!==820)await shot(lang+width)
 }
 await p.setViewportSize({width:390,height:844})
 await click('#library');await shot(lang+'lib')
 await click('[data-group="1"]');await p.fill('#lookup input',lang==='zh'?'愚人':'The Fool');await click('#lookup button')
 await click('#matches details:first-child summary');await shot(lang+'search');await p.fill('#lookup input','');await click('#pages button:last-child');assert.match(await p.locator('#pages span').innerText(),/^2 /)
 await click('#close')
 await click('#editMix');await p.fill('[name=day]','1998-05-05');await p.fill('[name=time]','09:20');await click('#birth button')
 await click('.sessionData>summary');await click('.sessionData>details:first-of-type>summary')
 await p.locator('.sessionData').evaluate(e=>e.scrollIntoView());await shot(lang+'bazi')
 await click('.sessionData>details:first-of-type>summary');await click('.sessionData>details:last-of-type>summary')
 await click('[data-tab="1"]');await p.locator('.sessionData').evaluate(e=>e.scrollIntoView());await shot(lang+'astro')
 await click('[data-tab="2"]');await click('#lang')
}
await click('.shortcuts button:nth-child(8)');await p.waitForSelector('#follow button:enabled',{timeout:70000});await p.evaluate(()=>window.scrollTo(0,0));await shot('reply');await click('#fresh');await p.waitForSelector('.welcome')
assert.deepEqual(errors,[])
console.log('PASS')
}finally{await b.close()}})()
