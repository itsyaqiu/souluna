// Where the AI is. On this computer the local server answers. On the public site it is the online service, once online.json names it.
import online from './online.json'
const here=typeof location==='undefined'?{}:location
export const local=here.protocol==='http:'&&here.hostname==='127.0.0.1'
export const site=here.origin===online.site
export const api=site?online.api:''
export const hasAI=local||site&&!!online.api
