// Opens the built page from disk. The local model is not needed.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path')
;(async()=>{const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.setDefaultTimeout(8000);p.on('pageerror',e=>errs.push(e.message))
 await p.goto('file://'+path.resolve(__dirname,'../index.html'))
 const last=p.locator('.mixed-answer').last()
 const ask=async q=>{const n=await p.locator('.mixed-answer').count();await p.fill('#follow input',q);await p.click('#follow button');await p.waitForFunction(n=>document.querySelectorAll('.mixed-answer').length>n,n);const s=await last.textContent();assert(!/undefined|NaN/.test(s),q);return s}
 assert.match(await ask('我适合换工作吗'),/换|工作|公司/)
 assert.match(await ask('问过了，主管说可以推迟两周'),/升职|岗位|工作/,'reply lost its topic')
 await p.click('#lang');await ask('How is my love life?')
 await p.click('#library');await p.fill('#lookup input','甲木寅月');await p.click('#lookup button')
 assert((await p.textContent('#matches')).includes('classic.climate.Jia.Yin'))
 await p.click('#close')
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'page overflows on mobile');assert.deepEqual(errs,[]);console.log('PASS offline page')
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
