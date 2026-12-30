// Opens the built page from disk. The local model is not needed.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path')
;(async()=>{const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.setDefaultTimeout(8000);p.on('pageerror',e=>errs.push(e.message))
 await p.goto('file://'+path.resolve(__dirname,'../index.html'))
 const last=p.locator('.mixed-answer').last()
 const ask=async q=>{const n=await p.locator('.mixed-answer').count();await p.fill('#follow input',q);await p.click('#follow button');if(await p.locator('#skipBirth').isVisible()){await p.click('#skipBirth');await p.waitForFunction(()=>!/等你填好|Waiting for your birth/.test(document.querySelector('#chat').textContent))}await p.waitForFunction(n=>document.querySelectorAll('.mixed-answer').length>n,n);const s=await last.textContent();assert(!/undefined|NaN/.test(s),q);return s}
 assert.match(await ask('我适合换工作吗'),/换|工作|公司/)
 assert.match(await ask('问过了，主管说可以推迟两周'),/升职|岗位|工作/,'reply lost its topic')
 await p.click('#lang');await ask('How is my love life?')
 await p.click('#library');await p.fill('#lookup input','甲木寅月');await p.click('#lookup button')
 assert((await p.textContent('#matches')).includes('classic.climate.Jia.Yin'))
 await p.click('#close')
 // A question that needs a chart opens the birth form, and the reading uses it.
 await p.reload();const send=async q=>{await p.fill('#follow input',q);await p.click('#follow button')}
 await send('帮我看一下我的出国缘分');assert(await p.locator('dialog #birth').isVisible(),'birth form did not open')
 assert.match(await last.textContent(),/等你填好/)
 await p.keyboard.press('Escape');await p.waitForFunction(()=>!/等你填好/.test(document.querySelector('.mixed-answer').textContent))
 await send('我的婚姻运怎么样？');assert(!await p.locator('dialog[open]').count(),'asked again after the user skipped')
 await send('我的八字日主是什么？');assert(await p.locator('dialog #birth').isVisible(),'a chart question must ask again')
 await p.fill('dialog [name=day]','1990-06-15');await p.fill('dialog [name=time]','08:30');await p.click('dialog #birth .primary')
 await p.waitForFunction(()=>!document.querySelector('dialog[open]'));assert.match(await last.textContent(),/日主/);assert(await p.locator('.sessionData').count(),'charts missing after the form')
 await send('我什么时候能结婚？');assert(!await p.locator('dialog[open]').count(),'asked although details are known')
 // BaZi, birth chart and outlook are closed until clicked, and stay open once opened.
 const open=()=>last.locator('.fold[open]').count();assert.equal(await last.locator('.fold').count(),3);assert.equal(await open(),0);assert(!await last.locator('.findings li').first().isVisible())
 await last.locator('[data-fold=astro] summary').click();assert(await last.locator('[data-fold=astro] li').first().isVisible());assert(await last.locator('[data-fold=astro] cite a[href^="https://"]').count()>1)
 await send('我的事业怎么样？');assert.equal(await open(),0);assert.equal(await p.locator('.fold[open]').count(),1,'an opened section closed itself')
 // The remembered birthday survives a reload, a friend's does not replace it, and it can be deleted.
 const day=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('souluna.birth')||'{}').day)
 assert.equal(await day(),'1990-06-15');await p.reload()
 await send('帮我看一下我的出国缘分');assert(!await p.locator('dialog[open]').count(),'asked again although the birthday is saved');assert(await p.locator('.sessionData').count())
 assert.match(await last.locator('.findings:not(.forecast)').textContent(),/没有驿马[\s\S]*9宫（远行和留学）的宫主星/)
 await send('我有没有华盖');assert.match(await last.locator('.findings:not(.forecast)').textContent(),/华盖/);assert(!/七杀|宫主/.test(await last.locator('.findings:not(.forecast)').textContent()),'unrelated facts shown')
 await send('我的事业方向');assert.match(await last.locator('.findings:not(.forecast)').textContent(),/八字[\s\S]*星盘/)
 await p.click('#editMix');assert.equal(await p.inputValue('[name=day]'),'1990-06-15');assert(!await p.isChecked('#keepBirth'))
 await p.fill('[name=day]','1985-02-03');await p.click('#birth .primary');assert.equal(await day(),'1990-06-15','a friend replaced the saved birthday')
 // Drawing cards always reads them against a question.
 await p.reload();await p.click('#mixDraw');assert(await p.locator('#drawAsk').isVisible(),'a draw without a question must ask for one')
 await p.fill('#drawAsk input','我该不该换工作？');await p.click('#drawAsk button');assert.equal(await last.locator('.spread figure').count(),3);assert.deepEqual(await last.locator('.spread figcaption small').allTextContents(),['过去','现在','将来']);assert.match(await last.locator('.positions').textContent(),/怎么走到这一步/);assert(!/[a-z]{3}/i.test(await last.locator('.spread').innerText()),'Chinese cards must not carry English');assert.match(await p.locator('.usr').last().textContent(),/换工作/);assert(!/undefined/.test(await last.textContent()))
 await p.selectOption('#spread','1');await p.click('#mixDraw');assert.equal(await p.locator('.usr').count(),2,'a second draw rereads the last question');assert.equal(await last.locator('.spread figure').count(),1)
 // The outlook names five years. Safety questions never get cards or charts.
 await send('我适合去日本发展吗？');if(await p.locator('dialog[open]').count()){await p.fill('dialog [name=day]','1990-06-15');await p.fill('dialog [name=time]','08:30');await p.click('dialog #birth .primary');await p.waitForFunction(()=>!document.querySelector('dialog[open]'))}
 assert.equal(await last.locator('.forecast li').count(),5);assert.match(await last.locator('.forecast').textContent(),/2028 年（戊申）/)
 for(const [q,want] of [['老公昨晚打了我，怎么办？',/110[\s\S]*12338/],['我不想活了',/12356/],['My husband hit me',null]]){await p.fill('#follow input',q);await p.click('#mixDraw');const s=await last.textContent();if(want)assert.match(s,want);assert(/先保证安全|先陪着你|safe/i.test(s),q);assert(!await last.locator('.spread,.findings').count(),q)}
 await send('他打我电话我没接到，我们还有机会吗？');assert(!/先保证安全/.test(await last.textContent()),'a phone call is not violence')
 // The language button also turns questions and answers already on the page. The model is faked here.
 {const q=await b.newPage(),jobs=[];q.setDefaultTimeout(8000);const html=require('node:fs').readFileSync(path.resolve(__dirname,'../index.html'))
 await q.route('http://127.0.0.1:4999/**',async r=>{const u=r.request().url();if(u.endsWith('/status'))return r.fulfill({json:{model:true,local:true,synthesis:true,reading:true,stale:false}});if(!u.endsWith('/ask'))return r.fulfill({contentType:'text/html',body:html})
  const d=r.request().postDataJSON(),t=d.translate;if(t){jobs.push(t);await new Promise(f=>setTimeout(f,150));return r.fulfill({json:{answer:t.answer?'Your career looks steady.\n\nWait until 2028 to move.':'How is my career?'}})}
  return r.fulfill({json:{answer:'你的事业比较稳。\n\n等到 2028 年再动。',citations:[],reading:true,engine:'Gemma · 细批'}})})
 await q.goto('http://127.0.0.1:4999/');await q.waitForTimeout(300);await q.fill('#follow input','我的事业怎么样？');await q.click('#follow button');await q.fill('dialog [name=day]','1990-06-15');await q.fill('dialog [name=time]','08:30');await q.click('dialog #birth .primary')
 const has=s=>q.waitForFunction(s=>document.querySelector('#chat').textContent.includes(s),s),chat=()=>q.locator('#chat').textContent()
 await has('比较稳');await q.click('#lang');await has('looks steady');assert.equal(await q.locator('.usr').textContent(),'How is my career?');assert.equal(await q.locator('[data-cite]').count(),1,'references carry over');assert(!/[一-鿿]{3}/.test((await chat()).replace(/\([一-鿿]+\)/g,'')),'Chinese left after switching')
 const n=jobs.length;await q.click('#lang');await has('比较稳');assert.equal(await q.locator('.usr').textContent(),'我的事业怎么样？');await q.click('#lang');await has('looks steady');assert.equal(jobs.length,n,'both versions are kept')
 await q.click('#lang');await q.fill('#follow input','我的财运怎么样？');await q.click('#follow button');await q.waitForFunction(()=>document.querySelectorAll('.usr').length===2&&!/细看/.test(document.querySelector('#chat').textContent))
 await q.click('#lang');await q.click('#lang');await q.waitForTimeout(900);assert(!/looks steady|How is/.test(await chat()),'a quick double press mixed languages');await q.close()}
 // The headline changes between visits and greets a remembered name as plain text.
 await p.evaluate(()=>localStorage.setItem('souluna.birth',JSON.stringify({...JSON.parse(localStorage.getItem('souluna.birth')),nick:'<b>小秋'})))
 const seen=new Set();for(let i=0;i<6;i++){await p.reload();const h=await p.textContent('.welcome h1');assert.match(h,/^(你好|嗨|早上好|下午好|晚上好)，<b>小秋/);assert(!/[{}]|undefined/.test(h),h);seen.add(h.split('小秋')[1])}
 assert(seen.size>1,'headline never changes')
 await p.click('#editMix');await p.click('#forgetBirth');assert.equal(await day(),undefined);await p.click('#editMix')
 await p.reload();await p.evaluate(()=>localStorage.setItem('souluna.birth','{"day":"bad","city":"0"}'));await p.reload();assert(!await p.locator('.sessionData').count(),'bad saved data must be ignored');assert(!/小秋/.test(await p.textContent('.welcome h1')))
 await send('要不要联系他');assert(await p.locator('dialog #birth').isVisible(),'a question is read from the charts, so ask for birth details')
 await p.fill('dialog [name=day]','1990-06-15');await p.fill('dialog [name=time]','08:30');await p.click('dialog #birth .primary');await p.waitForFunction(()=>!document.querySelector('dialog[open]'))
 // Cards appear only when asked for, and 算 always goes back to the charts.
 const spread=()=>last.locator('.spread figure').count()
 assert.equal(await spread(),0);await send('你算一下我是否已经移民还是以后会移民');assert.equal(await spread(),0);assert(await last.locator('.findings:not(.forecast)').count())
 await send('抽一张牌看看我的感情');assert.equal(await spread(),1);assert(!await last.locator('.findings').count())
 await send('抽三张牌');assert.equal(await spread(),3);assert.match(await p.locator('.usr').last().textContent(),/感情/)
 await send('那你算一下明年');assert.equal(await spread(),0);assert(await last.locator('.findings').count(),'算 after a draw must use the charts')
 await p.click('#fresh');await send('抽牌');assert(await p.locator('#drawAsk').isVisible(),'a bare draw asks for a question');await p.keyboard.press('Escape')
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'page overflows on mobile');assert.deepEqual(errs,[]);console.log('PASS offline page')
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
