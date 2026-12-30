const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{const b=await chromium.launch({channel:'chrome',headless:true})
try{const p=await b.newPage({viewport:{width:390,height:844}})
p.setDefaultTimeout(5000)
p.on('pageerror',e=>console.log(e))
await p.goto('http://127.0.0.1:4187/index.html')
let last=''
for(let i=0;i<4;i++){
 const text=await p.innerText('.welcome p');console.log(text);assert.notEqual(last,text);last=text;await p.reload()}
await p.click('#account');await p.screenshot({path:'../../work/login6.png'})
await p.click('.switchAuth')
async function enter(password){await p.fill('[name=username]','Luna');await p.fill('[name=password]',password);await p.click('.authSubmit')}
await enter('test-only-93')
await p.waitForSelector('#account:has-text("我的账号")')
await p.click('#account');await p.click('.authSubmit');await p.waitForSelector('#account:has-text("登录")')
await p.click('#lang');await p.click('#account');await enter('wrong-pwd')
await p.waitForSelector('[role=alert]:has-text("Incorrect")');await enter('test-only-93');await p.waitForSelector('#account:has-text("Account")')
for(const width of [320,390,768,1300]){await p.setViewportSize({width,height:850});assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))}
console.log('pass')
}finally{await b.close()}})()
