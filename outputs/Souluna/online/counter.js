// Counts how much each visitor has used today. Addresses are scrambled with a random key that is deleted, with the counts, the next day.
import {DurableObject} from 'cloudflare:workers'
export class Counter extends DurableObject{
 async take(ip,cost,most){
  const s=this.ctx.storage
  let key=await s.get('key')
  if(!key){key=crypto.randomUUID();await s.put('key',key);await s.setAlarm(Date.now()+26*36e5)}
  const raw=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key+ip))),id='v'+[...raw.slice(0,12)].map(x=>x.toString(16).padStart(2,'0')).join('')
  const used=await s.get(id)||0
  if(used+cost>most)return false
  await s.put(id,used+cost)
  return true
 }
 async alarm(){await this.ctx.storage.deleteAll()}
}
