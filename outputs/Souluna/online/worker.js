// Souluna's online AI: a small Cloudflare Worker in front of Workers AI.
// It builds the prompt itself, so it cannot be used as a general chatbot. It keeps no questions, answers or chart facts.
import {read,translate} from './reading.js'
const MODEL='@cf/google/gemma-4-26b-a4b-it'
// A reading costs 5 points and one translated message 1, so each visitor gets about 20 readings a day.
// The DAILY variable replaces the limit, which is how the limit is tested after publishing.
const DAILY=100,COST={read:5,translate:1}
const allowed=(origin,env)=>env.ORIGINS.split(',').includes(origin)
const say=(value,status,origin)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...(origin?{'Access-Control-Allow-Origin':origin,Vary:'Origin'}:{})}})
const infer=env=>async(messages,{limit,temp})=>{
 const r=await env.AI.run(MODEL,{messages,max_completion_tokens:limit,temperature:temp,top_p:.9,chat_template_kwargs:{enable_thinking:false}})
 return String(r?.choices?.[0]?.message?.content??r?.response??'').split('<channel|>').at(-1).trim()
}
// Cloudflare's own daily free allowance has run out, as opposed to any other failure.
const spent=e=>/4006|3036|daily free allocation|neurons/i.test(String(e?.message||e))
export default {
 async fetch(request,env){
  const origin=request.headers.get('Origin')||'',path=new URL(request.url).pathname
  if(!allowed(origin,env))return say({},403)
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400',Vary:'Origin'}})
  if(request.method==='GET'&&path==='/status')return say({model:true,online:true,synthesis:true,reading:true},200,origin)
  if(request.method!=='POST'||path!=='/ask'||!/^application\/json/.test(request.headers.get('Content-Type')||''))return say({},404,origin)
  const text=await request.text()
  if(text.length>40000)return say({reason:'size'},413,origin)
  let data;try{data=JSON.parse(text)}catch{return say({reason:'input'},422,origin)}
  const job=data?.translate?'translate':Array.isArray(data?.facts)&&data.facts.length?'read':''
  if(!job)return say({reason:'input'},422,origin)
  const ip=request.headers.get('CF-Connecting-IP')||'local'
  if(!(await env.BURST.limit({key:ip})).success)return say({reason:'busy'},429,origin)
  const day=new Date().toISOString().slice(0,10),counter=env.COUNTER.get(env.COUNTER.idFromName(day))
  if(!await counter.take(ip,COST[job],+env.DAILY||DAILY))return say({reason:'visitor'},429,origin)
  try{
   const r=await(job==='read'?read:translate)(infer(env),data)
   return r.answer?say(r,200,origin):say({reason:r.reason||'check'},422,origin)
  }catch(e){return spent(e)?say({reason:'daily'},503,origin):say({reason:e?.message==='input'?'input':'model'},e?.message==='input'?422:502,origin)}
 }
}
