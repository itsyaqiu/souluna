// Souluna's online AI: a small Cloudflare Worker in front of Workers AI.
// It builds the prompt itself, so it cannot be used as a general chatbot. It keeps no questions, answers or chart facts,
// except a question and answer that a visitor chooses to share with a rating, and the votes and outcome of a bet they choose to share, and past years they mark and choose to share.
import {read,translate,clean} from './reading.js'
import {bet} from './bet.js'
import {page} from './results.js'
const MODEL='@cf/google/gemma-4-26b-a4b-it'
// A reading costs 5 points and one translated message 1, so each visitor gets about 20 readings a day.
// The free allowance covers about 270 answers a day for everyone together. Once BUSY points are used, each visitor gets about 5, so a busy day reaches more people.
// The DAILY variable replaces the limit, which is how the limit is tested after publishing.
const DAILY=100,BUSY={after:900,most:25},COST={read:5,translate:1,bet:5},RATES=200
const allowed=(origin,env)=>env.ORIGINS.split(',').includes(origin)
const say=(value,status,origin)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...(origin?{'Access-Control-Allow-Origin':origin,Vary:'Origin'}:{})}})
const infer=env=>async(messages,{limit,temp})=>{
 const r=await env.AI.run(MODEL,{messages,max_completion_tokens:limit,temperature:temp,top_p:.9,chat_template_kwargs:{enable_thinking:false}})
 return String(r?.choices?.[0]?.message?.content??r?.response??'').split('<channel|>').at(-1).trim()
}
const REASONS=['off','vague','wrong','chart','hard','stiff'],TOPICS=['abroad','study','move','love','marriage','career','money','academics','family','friends','growth']
const pick=(v,list)=>Array.isArray(v)?list.filter(x=>v.includes(x)):[]
const store=env=>env.RATINGS.get(env.RATINGS.idFromName('all'))
const isId=v=>typeof v==='string'&&/^[\w-]{20,64}$/.test(v)
// Returns the row to keep, 'drop' to take a rating back, or null when the input is wrong.
function rating(d,day){
 if(!isId(d?.id))return null
 if(d.rating===null)return 'drop'
 if(!['good','bad'].includes(d.rating))return null
 const bad=d.rating==='bad',s=d.share&&typeof d.share==='object'?d.share:null,long=v=>String(v??'').replace(/[^\S\n]+/g,' ').slice(0,6000).trim()
 return {id:d.id,day,rating:d.rating,reasons:bad?pick(d.reasons,REASONS):[],topics:pick(d.topics,TOPICS),lang:d.language==='en'?'en':'zh',question:s?clean(s.question,500):'',answer:s?long(s.answer):'',better:s&&bad?clean(s.better,2000):''}
}
// A settled bet: what each of the three casts said and what happened. What the bet was about is never sent.
function settled(d,day){
 if(!isId(d?.id))return null
 if(d.result===null)return 'drop'
 if(typeof d.result!=='boolean'||!Array.isArray(d.votes)||d.votes.length!==3||!d.votes.every(v=>typeof v==='boolean'))return null
 return {id:d.id,day,votes:d.votes.map(Number).join(''),result:+d.result,own:+(d.own===true),lang:d.language==='en'?'en':'zh'}
}
// Past years a visitor marked: what the rules said, how it went, and which rules were used. No years, birthday or question.
const RULE=/^(?:horse|moved|bloom|join|half|clash|spouse|help|excess|drain|jupiter|saturn|god\d[+-]?)$/
function lived(d,day){
 if(!isId(d?.id))return null
 if(d.years===null)return 'drop'
 if(!Array.isArray(d.years)||!d.years.length||d.years.length>11)return null
 const years=d.years.map(y=>Number.isInteger(y?.level)&&y.level>=0&&y.level<4&&[0,1,2].includes(y.felt)&&Array.isArray(y.rules)?{level:y.level,felt:y.felt,blind:y.blind===true,rules:[...new Set(y.rules.filter(r=>typeof r==='string'&&RULE.test(r)))].slice(0,12)}:null)
 return years.includes(null)?null:{id:d.id,day,topics:pick(d.topics,TOPICS),lang:d.language==='en'?'en':'zh',years}
}
// Compares hashes, so the time taken says nothing about the key.
async function owner(request,env){
 if(!env.RESULTS_KEY)return false
 const hash=async v=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)))
 const [a,b]=await Promise.all([hash(request.headers.get('Authorization')||''),hash('Bearer '+env.RESULTS_KEY)])
 return a.reduce((n,x,i)=>n|x^b[i],0)===0
}
async function results(request,env,path){
 if(path==='/results'&&request.method==='GET')return new Response(page,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'none'"}})
 if(!(await env.BURST.limit({key:'results:'+(request.headers.get('CF-Connecting-IP')||'local')})).success)return say({},429)
 if(!await owner(request,env))return say({},403)
 if(path==='/results/data'&&request.method==='GET')return say(await store(env).all(),200)
 if(path==='/results/drop'&&request.method==='POST'){const d=await request.json().catch(()=>null);return isId(d?.id)?(await store(env).drop(d.id),say({ok:true},200)):say({},422)}
 return say({},404)
}
// Cloudflare's own daily free allowance has run out, as opposed to any other failure.
const spent=e=>/4006|3036|daily free allocation|neurons/i.test(String(e?.message||e))
export default {
 async fetch(request,env){
  const origin=request.headers.get('Origin')||'',path=new URL(request.url).pathname
  if(path==='/results'||path.startsWith('/results/'))return results(request,env,path)
  if(!allowed(origin,env))return say({},403)
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400',Vary:'Origin'}})
  if(request.method==='GET'&&path==='/status')return say({model:true,online:true,synthesis:true,reading:true,ratings:true,bets:true},200,origin)
  if(request.method!=='POST'||!['/ask','/rate','/settle','/lived'].includes(path)||!/^application\/json/.test(request.headers.get('Content-Type')||''))return say({},404,origin)
  const text=await request.text()
  if(text.length>40000)return say({reason:'size'},413,origin)
  let data;try{data=JSON.parse(text)}catch{return say({reason:'input'},422,origin)}
  const ip=request.headers.get('CF-Connecting-IP')||'local',day=new Date().toISOString().slice(0,10),counter=env.COUNTER.get(env.COUNTER.idFromName(day))
  if(path!=='/ask'){
   const kind=path.slice(1),r={rate:rating,settle:settled,lived}[kind](data,day)
   if(!r)return say({reason:'input'},422,origin)
   // Counted apart from readings: rating an answer never uses up someone's readings.
   if(!await counter.take('rate:'+ip,1,RATES))return say({reason:'visitor'},429,origin)
   return await(r==='drop'?store(env)[{rate:'drop',settle:'dropBet',lived:'dropYears'}[kind]](data.id):store(env)[{rate:'save',settle:'saveBet',lived:'saveYears'}[kind]](r))?say({ok:true},200,origin):say({reason:'full'},503,origin)
  }
  const job=data?.translate?'translate':data?.bet&&typeof data.bet==='object'?'bet':Array.isArray(data?.facts)&&data.facts.length?'read':''
  if(!job)return say({reason:'input'},422,origin)
  if(!(await env.BURST.limit({key:ip})).success)return say({reason:'busy'},429,origin)
  if(!await counter.take(ip,COST[job],+env.DAILY||DAILY,env.DAILY?null:BUSY))return say({reason:'visitor'},429,origin)
  try{
   const r=await({read,translate,bet})[job](infer(env),data)
   return r.answer||r.bet?say(r,200,origin):say({reason:r.reason||'check'},422,origin)
  }catch(e){return spent(e)?say({reason:'daily'},503,origin):say({reason:e?.message==='input'?'input':'model'},e?.message==='input'?422:502,origin)}
 }
}
