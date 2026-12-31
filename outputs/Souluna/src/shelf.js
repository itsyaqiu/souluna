// The large part of the library: tables nobody needs until they open it. A script tag also works when index.html is opened from a folder.
import {count} from './shelf-count.json'
export {count}
export const shelf={rows:[],failed:false,wait:null,load(){
 return this.wait??=new Promise(done=>{
  const s=document.createElement('script');s.src='library.js'
  s.onload=()=>{this.rows=globalThis.soulunaLibrary||[];this.failed=!this.rows.length;done()}
  s.onerror=()=>{this.failed=true;this.wait=null;s.remove();done()}
  document.head.append(s)
 })
}}
