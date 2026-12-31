// Counts how much each visitor, and everyone together, has used today. Addresses are scrambled with a random key that is deleted, with the counts, the next day.
import {DurableObject} from 'cloudflare:workers'
export class Counter extends DurableObject{
 async take(ip,cost,most,busy){
  const s=this.ctx.storage
  let key=await s.get('key')
  if(!key){key=crypto.randomUUID();await s.put('key',key);await s.setAlarm(Date.now()+26*36e5)}
  const raw=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key+ip))),id='v'+[...raw.slice(0,12)].map(x=>x.toString(16).padStart(2,'0')).join('')
  const used=await s.get(id)||0
  // `busy` lowers the limit per visitor once the whole site has used a certain amount.
  const all=busy?await s.get('all')||0:0
  if(used+cost>(busy&&all>=busy.after?Math.min(most,busy.most):most))return false
  await s.put(id,used+cost)
  if(busy)await s.put('all',all+cost)
  return true
 }
 async alarm(){await this.ctx.storage.deleteAll()}
}
