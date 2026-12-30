const lines=[
 ['最近有什么事，让你拿不定主意？','What’s been on your mind lately?'],
 ['今天，想为哪件事抽张牌？','What would you draw a card for today?'],
 ['最近总想起的那个人，你想问些什么？','What would you ask about the person on your mind?'],
 ['关于下一份工作，你最想知道什么？','What are you curious about in your next job?'],
 ['想聊聊感情，还是看看事业？','Love or work — where shall we start?'],
 ['翻开星盘，你最想先看哪一宫？','Which house in your chart would you explore first?'],
 ['这段关系里，你最想弄明白什么？','What feels unclear in this relationship?'],
 ['最近，有没有一个想去很久的地方？','Is there a place you keep dreaming of going?'],
 ['如果只抽一张牌，你会问什么？','One card, one question. What would you ask?'],
 ['关于自己的八字，你一直好奇什么？','What have you always wondered about your BaZi chart?'],
 ['有哪两个选择，让你来回犹豫？','Which two choices are you torn between?'],
 ['最近的变化里，哪一件最牵动你？','Which recent change has stayed with you?']
]
function draw(){
 let last
 try{last=localStorage.getItem('souluna.greeting')}catch{}
 const pool=lines.filter((_,i)=>String(i)!==last)
 const line=pool[Math.floor(Math.random()*pool.length)]
 try{localStorage.setItem('souluna.greeting',lines.indexOf(line))}catch{}
 return line
}
export const greeting=draw()
let user=''
export const userName=()=>user
// Home headline: two lines without a name, or a greeting plus one line with a name. {} marks the highlight.
const headlines=[
 ['你的下一步，','想往{哪里}走','下一步去{哪里}','Where will you','go {next}','Where to {next}'],
 ['今天的你，','想聊点{什么}','今天聊点{什么}','What would you like','to {talk} about','Shall we {talk}'],
 ['心里那件事，','想从{哪里}说起','从{哪里}说起','That thing on your mind,','where does it {begin}','Where to {begin}'],
 ['两个选择，','你更偏向{哪边}','在为{什么}犹豫','Two choices.','Which one {pulls} you','Still {deciding}'],
 ['最近的你，','过得{怎么样}','最近{怎么样}','How have you','{been} lately','How {are} you'],
 ['如果问一张牌，','你会问{什么}','想问牌{什么}','One card today.','What will you {ask}','What to {ask}'],
 ['翻开你的星盘，','先看{哪一页}','先看星盘{哪里}','Your chart is open.','Where do we {look}','Where to {look}'],
 ['有个问题，','放在心里{多久}了','有{什么}心事','A question you carry.','How {long} has it been','What’s on your {mind}']
]
export function pickHeadline(){
 let last
 try{last=+(localStorage.getItem('souluna.headline')??-1)}catch{}
 const pool=headlines.map((_,i)=>i).filter(i=>i!==last),i=pool[Math.floor(Math.random()*pool.length)]
 try{localStorage.setItem('souluna.headline',i)}catch{}
 return {i,hello:Math.floor(Math.random()*3)}
}
export function headline({i,hello},name,en,esc){
 const h=new Date().getHours(),part=h>=5&&h<12?0:h>=12&&h<18?1:2
 const greet=en?['Hello','Hi','Hey'][hello]+', ':['你好','嗨',['早上好','下午好','晚上好'][part]][hello]+'，'
 const row=headlines[i].slice(en?3:0,en?6:3),mark=s=>s.replace('{','<span>').replace('}','</span>')
 return (name?greet+esc(name)+'<br>'+mark(row[2]):row[0]+'<br>'+mark(row[1]))+(en?'<em>?</em>':'<em>？</em>')
}
export function label(t){return user?t('我的账号','Account'):t('登录','Sign in')}
async function verifier(password,salt){
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits'])
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},key,256)
 return btoa(String.fromCharCode(...new Uint8Array(bits)))
}
export function account(t,logo,signedIn){
 const d=document.createElement('dialog')
 d.className='accountBox'
 d.setAttribute('aria-labelledby','authTitle')
 document.body.append(d)
 d.onclose=()=>d.remove()
 function show(create=false){
 const submit=create?t('创建账号','Create account'):t('登录','Sign in')
 d.innerHTML=`<button class="dismiss" aria-label="${t('关闭','Close')}">×</button>
 <div class="authLogo">${logo}<span>Souluna</span></div>
 <h2 id="authTitle">${user?t('我的账号','My account'):create?t('初次见面','Welcome to Souluna'):t('欢迎回来','Welcome back')}</h2>
 ${user?`<p id="nickname"></p><p class="localNote">${t('退出后，本页的对话和命盘都会清空。','Signing out clears this page’s chats and charts.')}</p><button class="authSubmit">${t('退出登录','Sign out')}</button>`:`
 <form><label>${t('用户名','Username')}<input name="username" autocomplete="username" maxlength="32" required placeholder="${t('你的名字或昵称','Your name or nickname')}"></label>
 <label>${t('密码','Password')}<input name="password" type="password" autocomplete="${create?'new':'current'}-password" minlength="8" maxlength="128" required placeholder="${t('至少 8 个字符','At least 8 characters')}"></label>
 <div role="alert"></div><button class="authSubmit">${submit}</button></form>
 <button class="switchAuth">${create?t('已有账号？去登录','Already registered? Sign in'):t('第一次来？创建账号','New here? Create an account')}</button>
 <p class="localNote">${t('账号仅保存在此浏览器。刷新后需重新登录，对话不会保存。生日只有你勾选“记住”才会留在此浏览器。','Accounts stay in this browser. Reloading signs you out and clears chats. Your birthday stays only if you choose to remember it.')}</p>
 <button class="guest">${t('先随便看看','Continue as guest')}</button>`}`
 d.querySelector('.dismiss').onclick=()=>d.close()
 if(user){
 d.querySelector('#nickname').textContent=user
 d.querySelector('.authSubmit').onclick=()=>location.reload()
 return
 }
 d.querySelector('.guest').onclick=()=>d.close()
 d.querySelector('.switchAuth').onclick=()=>show(!create)
 const f=d.querySelector('form'),btn=f.querySelector('button'),error=f.querySelector('[role=alert]')
 f.onsubmit=async e=>{
 e.preventDefault()
 if(btn.disabled)return
 const name=f.elements.username.value.trim().normalize('NFC')
 if(!name){error.textContent=t('请输入用户名','Enter a username');return}
 btn.disabled=true
 try{
 const id='souluna.local.'+name.toLowerCase()
 const saved=JSON.parse(localStorage.getItem(id))
 const salt=saved?new Uint8Array(saved.salt):crypto.getRandomValues(new Uint8Array(16))
 const hash=await verifier(f.elements.password.value,salt)
 if(!f.isConnected||!d.open)return
 if(create){
 if(localStorage.getItem(id)){error.textContent=t('这个名字已注册，请直接登录。','That name is taken. Try signing in.');return}
 localStorage.setItem(id,JSON.stringify({salt:[...salt],hash}))
 }else if(!saved||saved.hash!==hash){error.textContent=t('用户名或密码不对，请重试。','Incorrect username or password.');return}
 user=name
 document.querySelector('#account').textContent=label(t)
 d.close()
 signedIn?.()
 }catch{error.textContent=t('无法使用本地账号，请检查浏览器存储设置。','Local accounts unavailable. Check browser storage settings.')}
 finally{btn.disabled=false}
 }
 }
 show()
 d.showModal()
}
