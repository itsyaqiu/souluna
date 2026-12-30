// Decide which earlier turns belong to the current message.
export const opener=/^(那|如果|再|可我|可是|但|还有|之前|这|然后|明年|所以|不过|what if|then|and |what about|how about|but |so |next year|why|which)/i
const asks=/[?？]\s*$|吗|呢|怎么|怎样|如何|什么|哪|要不要|该不该|能不能|会不会|^(should|can|could|will|would|do|does|did|is|are|what|when|where|who|how)\b/i
const refers=/他|她|它|这|那|对方|\b(he|she|they|him|her|them|it|this|that)\b/i
// A reply answers or continues the last turn, as opposed to opening a new subject.
export function isReply(q,last,own){
 if(!last)return false
 if(opener.test(q))return true
 if(own.length)return own.some(k=>last.keys.includes(k))||!asks.test(q)
 return !asks.test(q)||refers.test(q)
}
// The question as shown, which may be a translation of what was typed.
export const shownQ=m=>m.said?.[+!!m.en]?.q||m.q
export function historyFor(chat,msg){
 const earlier=chat.slice(0,chat.indexOf(msg))
 if(!msg.reply)return []
 const rows=[]
 for(let i=earlier.length-1;i>=0&&rows.length<3;i--){
  const x=earlier[i]
  if(msg.wellness?x.wellness!=='reflect':x.wellness)break
  const said=x.said?.[+!!msg.en]
  rows.unshift({q:(said?.q||x.q).slice(0,240),a:((said?.generated||x.generated)?.answer||'').replace(/\[\d+\]/g,'').slice(-260)})
  if(!x.reply)break
 }
 return rows
}
