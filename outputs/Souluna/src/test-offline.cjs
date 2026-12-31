// Opens the built page from disk. The local model is not needed.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path')
;(async()=>{const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.setDefaultTimeout(8000);p.on('pageerror',e=>errs.push(e.message))
 await p.goto('file://'+path.resolve(__dirname,'../index.html'))
 assert.equal(await p.textContent('.welcome i'),'心有灵犀·一点通');await p.click('#lang');assert.equal(await p.textContent('.welcome i'),'Ask Souluna');await p.click('#lang')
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
 const open=()=>last.locator('.fold[open]').count();assert.equal(await last.locator('.fold').count(),4);assert.equal(await open(),0);assert(!await last.locator('.findings li').first().isVisible())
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
 assert.equal(await last.locator('.forecast:not(.past) li').count(),5);assert.match(await last.locator('.forecast:not(.past)').textContent(),/2028 年（戊申）/);assert.match(await last.locator('.past').textContent(),/往回看 2017–2026[\s\S]*2026 年（丙午） · 今年[\s\S]*对一对/)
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
 // Someone already abroad can say so with one press, and later questions remember it. Career questions use both charts whenever the birthday comes.
 {const q=await b.newPage({viewport:{width:390,height:844}}),asks=[];q.setDefaultTimeout(8000);q.on('pageerror',e=>errs.push(e.message));const html=require('node:fs').readFileSync(path.resolve(__dirname,'../index.html'))
 await q.route('http://127.0.0.1:4999/**',r=>{const u=r.request().url();if(u.endsWith('/status'))return r.fulfill({json:{model:true,local:true,synthesis:true,reading:true,ratings:true,stale:false}});if(!u.endsWith('/ask'))return r.fulfill({contentType:'text/html',body:html})
  const d=r.request().postDataJSON();asks.push(d);return r.fulfill({json:{answer:'第'+asks.length+'次的回答。',citations:[],reading:true,engine:'Gemma · 细批'}})})
 const has=s=>q.waitForFunction(s=>document.querySelector('#chat').textContent.includes(s),s),put=async s=>{await q.fill('#follow input',s);await q.click('#follow button')}
 await q.goto('http://127.0.0.1:4999/');await q.waitForSelector('#ratings');await put('我有没有出国的运气');await q.fill('dialog [name=day]','1990-06-15');await q.fill('dialog [name=time]','08:30');await q.click('dialog #birth .primary');await has('先问一句')
 assert.equal(asks.length,0,'it must ask before answering');assert(!/本地参考/.test(await q.textContent('#chat')));await q.click('.first [data-now=settled]');await has('第1次');assert.deepEqual(asks[0].now,{about:'abroad',is:'settled'})
 await q.click('[data-now=done]');await has('第2次');assert.equal(asks[1].now.is,'done');assert.equal(await q.locator('.usr').count(),1);assert.equal(await q.getAttribute('[data-now=done]','aria-pressed'),'true')
 await put('那移民呢');await has('第3次');assert.equal(asks[2].now.is,'done','the choice must be remembered');await put('我还没出国');await has('第4次');assert.equal(asks[3].now.is,'not')
 assert(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'the choice overflows')
 const years=()=>q.locator('.forecast').last().textContent();await q.click('#fresh');await put('我的事业怎么样？');await has('第5次');const known=await years();assert.equal(asks[4].now,undefined)
 await q.evaluate(()=>localStorage.clear());await q.reload();await q.waitForSelector('#ratings');await put('我的事业怎么样？');await q.fill('dialog [name=day]','1990-06-15');await q.fill('dialog [name=time]','08:30');await q.click('dialog #birth .primary');await has('第6次');assert.equal(await years(),known,'the outlook changed with the order of birthday and question');await q.close()}
 // The public site: says where questions go, uses the online AI, rates answers without sending what was said, and explains it when the free allowance is used up.
 {const q=await b.newPage({viewport:{width:390,height:844}}),asks=[],rates=[];let left=true;q.setDefaultTimeout(8000);q.on('pageerror',e=>errs.push(e.message));const raw=require('node:fs').readFileSync(path.resolve(__dirname,'../index.html'),'utf8'),html=raw.replace(/(site:"https:\/\/itsyaqiu\.github\.io",api:)"[^"]*"/,'$1"https://ai.test"');assert(html.includes('https://ai.test'))
 await q.route('https://itsyaqiu.github.io/**',r=>r.fulfill({contentType:'text/html',body:html}));await q.route('https://ai.test/**',r=>{const h={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'};if(r.request().method()==='OPTIONS')return r.fulfill({status:204,headers:h});if(r.request().url().endsWith('/status'))return r.fulfill({headers:h,json:{model:true,online:true,synthesis:true,reading:true,ratings:true}});if(r.request().url().endsWith('/rate')){rates.push(r.request().postDataJSON());return r.fulfill({headers:h,json:{ok:true}})}asks.push(r.request().postData());return left?r.fulfill({headers:h,json:{answer:'线上的回答。',citations:[],reading:true,engine:'Gemma 4 26B · 细批'}}):r.fulfill({status:503,headers:h,json:{reason:'daily'}})})
 await q.goto('https://itsyaqiu.github.io/souluna/');await q.waitForFunction(()=>/线上 AI/.test(document.querySelector('footer').textContent));assert.match(await q.textContent('.notice'),/会发给 Cloudflare 的 AI，不含出生日期/);assert.equal(await q.locator('#ratings').count(),0)
 await q.fill('#follow input','我的事业怎么样？');await q.click('#follow button');await q.fill('dialog [name=day]','1990-06-15');await q.fill('dialog [name=time]','08:30');await q.click('dialog #birth .primary');await q.waitForFunction(()=>/线上的回答[\s\S]*/.test(document.querySelector('#chat').textContent));assert.match(await q.textContent('#chat'),/线上生成/);
  // A rating sends no words until the box is ticked, and unticking takes them back.
  const noted=s=>q.waitForFunction(s=>document.querySelector('.rate [role=status]').textContent.includes(s),s);assert(!await q.locator('.share').isVisible());await q.click('[data-rate=good]');await noted('已记下');assert.deepEqual({...rates.at(-1),id:0},{id:0,rating:'good',reasons:[],topics:['career'],language:'zh'})
  await q.click('[data-rate=bad]');await q.click('[data-why=vague]');await noted('已记下');assert(!await q.locator('.why textarea').isVisible());assert.deepEqual(rates.at(-1).reasons,['vague']);assert.equal(rates.at(-1).share,undefined)
  await q.check('.share input');await noted('连同问答');assert.equal(rates.at(-1).share.question,'我的事业怎么样？');assert.match(rates.at(-1).share.answer,/线上的回答/);await q.fill('.why textarea','说具体点');await q.click('.why .save');await q.waitForFunction(()=>document.querySelector('.why').hidden);assert.equal(rates.at(-1).share.better,'说具体点')
  assert(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'rating bar overflows');await q.uncheck('.share input');await noted('已记下');assert.equal(rates.at(-1).share,undefined);await q.click('[data-rate=bad]');await noted('怎么样');assert.equal(rates.at(-1).rating,null);assert.equal(new Set(rates.map(x=>x.id)).size,1)
 assert(!/1990|08:30|06-15|"(lat|lon|city|birth|day|ts)":/.test(asks.join('')+JSON.stringify(rates)),'birth details left the browser');
  // Any real question reaches the AI with chart facts, whatever it is about. A greeting does not.
  for(const x of ['我2027年能不能拿到青基','我的猫什么时候回来']){const n=asks.length;await q.fill('#follow input',x);await q.click('#follow button');await q.waitForFunction(x=>[...document.querySelectorAll('.usr')].at(-1).textContent===x&&/线上生成/.test([...document.querySelectorAll('.mixed-answer')].at(-1).textContent),x);assert.equal(asks.length,n+1,x);assert(JSON.parse(asks.at(-1)).facts.length>5,x)}
  {const n=asks.length;await q.click('#fresh');await q.fill('#follow input','你好');await q.click('#follow button');await q.waitForTimeout(300);assert.equal(asks.length,n);assert(!/没能写出/.test(await q.locator('.mixed-answer').last().textContent()))}
  left=false;await q.fill('#follow input','我的财运怎么样？');await q.click('#follow button');await q.waitForFunction(()=>/今天全站的免费 AI 次数用完了/.test(document.querySelector('#chat').textContent));assert(await q.locator('.past').count());assert(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  // Without a birthday there is nothing for the AI to read: say so, and offer both ways on.
  left=true;await q.evaluate(()=>localStorage.clear());const tail=()=>q.locator('.mixed-answer').last();for(const way of ['deal','fill']){const n=asks.length;await q.reload();await q.waitForFunction(()=>/线上 AI/.test(document.querySelector('footer').textContent));await q.fill('#follow input','我的事业怎么样？');await q.click('#follow button');await q.click('#skipBirth');await q.waitForSelector('[data-fill]');assert.equal(asks.length,n);assert.doesNotMatch(await tail().textContent(),/没能写出|本地参考/)
   await q.click('[data-'+way+']');if(way==='fill'){await q.fill('dialog [name=day]','1990-06-15');await q.fill('dialog [name=time]','08:30');await q.click('dialog #birth .primary')}await q.waitForFunction(()=>/线上生成/.test([...document.querySelectorAll('.mixed-answer')].at(-1).textContent));assert.equal(asks.length,n+1);assert(JSON.parse(asks.at(-1)).facts.some(f=>f.source===(way==='deal'?'tarot':'bazi')))}
  await q.close()}
 // 👍 and 👎 save the answer with its question, never the birth details, and can be changed, explained and deleted.
 {const q=await b.newPage({viewport:{width:390,height:844}}),saved=new Map(),bodies=[];let down=false;q.setDefaultTimeout(8000);q.on('pageerror',e=>errs.push(e.message));const html=require('node:fs').readFileSync(path.resolve(__dirname,'../index.html'))
 const sum=()=>{const k=[...saved.values()].map(x=>x.rating);return {good:k.filter(x=>x==='good').length,bad:k.filter(x=>x==='bad').length}}
 await q.route('http://127.0.0.1:4999/**',r=>{const u=r.request().url();if(u.endsWith('/status'))return r.fulfill({json:{model:true,local:true,synthesis:true,reading:true,ratings:true,stale:false}})
  if(u.endsWith('/ratings'))return r.fulfill({json:{rows:[...saved.values()].reverse()}})
  if(u.endsWith('/rate')){if(down)return r.fulfill({status:422,json:{}});const d=r.request().postDataJSON();bodies.push(r.request().postData());if(d.save)saved.set(d.save.id,{...d.save,time:'2026-12-30 09:00'});else if(d.clear)saved.clear();else saved.delete(d.remove);return r.fulfill({json:sum()})}
  if(u.endsWith('/ask'))return r.fulfill({json:{answer:'你的事业比较稳。\n\n等到 2028 年再动。',citations:[],reading:true,engine:'Gemma · 细批'}})
  return r.fulfill({contentType:'text/html',body:html})})
 await q.goto('http://127.0.0.1:4999/');await q.waitForSelector('#ratings');await q.fill('#follow input','我的事业怎么样？');await q.click('#follow button');await q.fill('dialog [name=day]','1990-06-15');await q.fill('dialog [name=time]','08:30');await q.click('dialog #birth .primary')
 const has=s=>q.waitForFunction(s=>document.querySelector('.rate')?.innerText.includes(s),s),on=s=>q.getAttribute(s,'aria-pressed'),only=()=>[...saved.values()][0]
 await q.click('[data-rate=good]');await has('已存到这台电脑');assert.equal(only().question,'我的事业怎么样？');assert(only().facts.length>3);assert.equal(bodies.join('').match(/1990|08:30|06-15|"(lat|lon|city|birth|day|time|ts)":/)?.[0],undefined,'birth details were sent with a rating')
 await q.click('[data-rate=bad]');await q.click('[data-why=vague]');await q.fill('.why textarea','先说<b>大方向');await q.click('.why .save');await q.waitForFunction(()=>document.querySelector('.why').hidden)
 assert.equal(saved.size,1,'a changed mind must not count twice');assert.deepEqual([only().rating,only().reasons,only().better],['bad',['vague'],'先说<b>大方向'])
 down=true;await q.click('[data-rate=good]');await has('没存上');assert.equal(await on('[data-rate=bad]'),'true','a failed save must not look saved');down=false
 assert(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'rating bar overflows')
 await q.click('#ratings');await q.click('#rated summary');assert.match(await q.textContent('#rated'),/空话太多[\s\S]*先说<b>大方向/);await q.click('#dropAll');assert.equal(saved.size,1,'one press must not delete everything');await q.click('#dropAll');await q.waitForFunction(()=>!document.querySelector('#rated details'));assert.equal(saved.size,0)
 await q.click('#close');assert.equal(await on('[data-rate=bad]'),'false','a deleted rating still looks saved');await q.click('[data-rate=good]');await has('已存');await q.click('[data-rate=good]');await has('怎么样');assert.equal(saved.size,0,'a second press takes the rating back');await q.close()}
 // City of birth: three lists, a search box, and birthdays saved with the old numbered list.
 {const q=await b.newPage({viewport:{width:390,height:844}});q.setDefaultTimeout(8000);q.on('pageerror',e=>errs.push(e.message));const url='file://'+path.resolve(__dirname,'../index.html'),v=n=>q.inputValue('#birth [name='+n+']'),at=k=>q.locator('#birth [data-at='+k+']'),saved=()=>q.evaluate(()=>JSON.parse(localStorage.getItem('souluna.birth')))
 await q.goto(url);await q.click('#editMix');assert.deepEqual([await v('city'),await v('zone'),await v('lat')],['cn/北京/北京','Asia/Shanghai','39.9'])
 await at('state').selectOption('江苏');await at('city').selectOption('cn/江苏/苏州市/昆山市');assert.equal(await v('city'),'cn/江苏/苏州市/昆山市');assert.equal(await v('lat'),'31.38')
 await at('land').selectOption('us');assert.equal(await v('city'),'us/CA/Los Angeles');assert.equal(await at('state').locator('option').count(),51);await at('state').selectOption('IN');assert.equal(await v('zone'),'America/Indiana/Indianapolis')
 await q.fill('#birth .find','圣何塞');await q.click('.hits button');assert.deepEqual([await v('city'),await v('zone')],['us/CA/San Jose','America/Los_Angeles']);assert.equal(await at('state').inputValue(),'CA')
 await q.fill('#birth .find','kunshan');await q.press('#birth .find','Enter');assert.equal(await v('city'),'cn/江苏/苏州市/昆山市');assert(await q.locator('#birth').isVisible(),'Enter in the search box must not send the form')
 await q.fill('[name=day]','1990-06-15');await q.fill('[name=time]','08:30');await q.click('#birth .primary');assert.match(await q.textContent('.sessionData'),/昆山市 · 苏州市 · 江苏/);assert.equal((await saved()).city,'cn/江苏/苏州市/昆山市')
 await q.reload();await q.click('#editMix');assert.equal(await at('city').inputValue(),'cn/江苏/苏州市/昆山市');await q.click('#lang');assert.match(await q.textContent('.sessionData'),/Kunshan · Suzhou · Jiangsu/);assert.equal(await v('city'),'cn/江苏/苏州市/昆山市','the language button lost the city')
 assert.equal(await at('land').locator('option[value=custom]').count(),0,'manual entry is gone');await at('land').selectOption('fr');assert(!await at('state').isVisible());assert.deepEqual([await v('city'),await v('zone')],['fr/Paris','Europe/Paris']);await q.click('#lang')
 assert(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'the city lists overflow')
 await q.evaluate(()=>localStorage.setItem('souluna.birth',JSON.stringify({day:'1990-06-15',time:'08:30',city:'17',zone:'America/Los_Angeles',lat:'37.77',lon:'-122.42',rule:'traditional',sex:'',sect:'2'})));await q.reload();assert.match(await q.textContent('.sessionData'),/旧金山 San Francisco · 加利福尼亚/);await q.click('#editMix');assert.equal(await at('city').inputValue(),'us/CA/San Francisco')
 await q.evaluate(()=>localStorage.setItem('souluna.birth',JSON.stringify({day:'1990-06-15',time:'08:30',city:'custom',zone:'Europe/Oslo',lat:'69.65',lon:'18.96',rule:'traditional',sex:'',sect:'2'})));await q.reload();await q.click('#editMix');assert.deepEqual([await v('city'),await v('lat'),await v('zone')],['custom','69.65','Europe/Oslo'],'coordinates typed earlier must survive');await q.close()}
 // Casting: a button with three methods, or the method named in the question. No birth details are needed.
 {const q=await b.newPage({viewport:{width:390,height:844}});q.setDefaultTimeout(8000);q.on('pageerror',e=>errs.push(e.message));await q.goto('file://'+path.resolve(__dirname,'../index.html'));const ask=async s=>{await q.fill('#follow input, .composer textarea, .composer input[name=q]',s);await q.keyboard.press('Enter')},casts=()=>q.locator('.cast').count(),idle=()=>q.waitForFunction(()=>!document.querySelector('#mixCast').disabled)
 await q.click('#mixCast');assert.equal(await q.locator('#castAsk [name=kind]').count(),3);await q.check('#castAsk [value=qm]',{force:true});assert(!await q.locator('#castNums').isVisible());await q.check('#castAsk [value=xlr]',{force:true})
 await q.fill('#castAsk [name=q]','这周面试顺不顺？');await q.fill('#castAsk [name=nums]','3 8');await q.click('#castAsk .primary');assert.match(await q.textContent('#castAsk .error'),/三个/);await q.fill('#castAsk [name=nums]','3 5 5');await q.click('#castAsk .primary');await idle();assert.equal(await casts(),1);assert.equal(await q.locator('.cast .six .on b').textContent(),'小吉');assert(!await q.locator('dialog #birth').count(),'casting needs no birthday')
 for(const [s,k] of [['梅花易数看看这单能不能成','.hexagram'],['奇门遁甲看我该不该跳槽','.nine']]){await ask(s);await idle();assert(await q.locator('.cast '+k).count(),s)}
 assert.equal(await casts(),3);assert(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'a cast overflows');await ask('奇门遁甲是什么？');assert(await q.locator('#castAsk [value=qm]').isChecked());await q.click('#close');await q.click('#lang');await ask('Cast a hexagram about my new job');await idle();assert.equal(await q.locator('.cast').last().locator('.hexagram').count(),3);assert(!/[一-鿿]/.test(await q.locator('.mixed-answer').last().innerText()),'Chinese in an English cast');await q.close()}
 // The headline changes between visits. It greets whoever is signed in, never a name saved with birth details.
 await p.evaluate(()=>localStorage.setItem('souluna.birth',JSON.stringify({...JSON.parse(localStorage.getItem('souluna.birth')),nick:'<b>小秋'})))
 const seen=new Set();for(let i=0;i<6;i++){await p.reload();const h=await p.textContent('.welcome h1');assert(!/小秋|[{}]|undefined/.test(h),h);seen.add(h)}
 assert(seen.size>1,'headline never changes')
 await p.click('#account');await p.click('.switchAuth');await p.fill('.accountBox [name=username]','<i>Rachel');await p.fill('.accountBox [name=password]','test-only-pass');await p.click('.accountBox .authSubmit');await p.waitForFunction(()=>!document.querySelector('.accountBox'))
 {const h=await p.textContent('.welcome h1');assert.match(h,/^(你好|嗨|早上好|下午好|晚上好)，<i>Rachel/);assert(!/小秋|[{}]|undefined/.test(h),h)}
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
