const {chromium}=require('playwright-core'),assert=require('node:assert')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
 let p=await browser.newPage({viewport:{width:390,height:844}});p.setDefaultTimeout(6000)
 const errors=[];let n=0,c=0
 p.on('pageerror',e=>{errors.push(e.message);console.log('ERROR',e.message)})
 p.on('response',async r=>{if(r.url().endsWith('/ask')){let obj=await r.json();if(obj.choices)c++;else if(!obj.answer)errors.push('missing model response')}})
 await p.goto('http://127.0.0.1:4187/')
 await p.waitForSelector('footer:text("本机 AI")')
 async function ask(q){
 const before=await p.locator('#chat .usr').count()
 await p.fill('#follow input',q);await p.click('#follow button')
 await p.waitForFunction(b=>document.querySelectorAll('#chat .usr').length>b&&!document.querySelector('#follow button').disabled,before,{timeout:20000})
 const row=p.locator('#chat > :last-child')
 const txt=await row.innerText()
 assert(await row.locator('.proof').count()||await row.evaluate(el=>el.matches('.proof')),q)
 return txt
 }
 for(let mode of [2,1,0]){
 await p.click('[data-go="'+mode+'"]')
 if(mode){await p.fill('[name=day]','1998-05-05');await p.fill('[name=time]','09:20');await p.click('#birth button')}else{await p.fill('textarea','我有没有出国的运气');await p.click('#draw');assert(await p.locator('article > .topic-answer').count())}
 for(let lang=0;lang<2;lang++){
 if(lang)await p.click('#lang')
 const qs=lang?['Can I go abroad?','Can I study abroad?','Will my immigration application succeed?','Does he love me?','When will I marry?','Will I be promoted?','Will I get rich?']:['我有没有出国的运气','我能去留学吗','我能移民吗','我的感情如何','我几岁结婚','我的事业怎么样','我今年财运如何']
 for(let i=0;i<7;i++){
 let text=await ask(qs[i])
 const row=p.locator('#chat > :last-child');assert(await row.locator('h3').count(),qs[i])
 await row.locator('summary').first().click()
 text=await row.innerText();let key=['abroad','study','move','love','marriage','career','money'][i];assert(text.includes('topic.'+key+'.'+['tarot','bazi','astro'][mode]),text)
 assert(!text.includes('undefined')&&!text.includes('NaN')&&!text.includes('你没有「出国'),text)
 if(!lang&&i===0)console.log(mode,text.slice(0,180))
 if(i===0&&mode===2&&!lang){await row.scrollIntoViewIfNeeded();await p.waitForTimeout(220);await p.screenshot({path:'topic-test.png'})}
 n++
 }
 }
 await p.click('#lang')
 if(mode===2){
 await ask('那明年呢？')
 await p.locator('#chat > :last-child summary').first().click()
 assert((await p.locator('#chat > :last-child').innerText()).includes('次限月亮'))
 await ask('我出国留学的事业机会呢？')
 assert((await p.locator('#chat > :last-child').innerText()).includes('事业'))
 await ask('我是一定能拿到签证吗')
 assert((await p.locator('#chat > :last-child').innerText()).includes('无法判断'))
 await ask('为什么？')
 await p.locator('#chat > :last-child summary').first().click()
 assert((await p.locator('#chat > :last-child').innerText()).includes('topic.move.astro'))
 await ask('我昨晚吃了啥');assert((await p.locator('#chat .bubble').last().innerText()).includes('没有找到'))
 await ask('我的七宫主星落在哪？')
 }
 }
 console.log({n,c,errors});assert(!errors.length&&c>=42)
 }finally{await browser.close()}
})()
