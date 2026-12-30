// Local nearest-example classifier. Only the user's question is compared.
const examples={
 now:['要不要联系他','想给她发消息','他还爱我吗','他在想什么','我们还能复合吗','该不该辞职','接受这个offer吗','今天面试要注意什么','现在怎么办','这周该做什么','最近的感情','我该主动吗','should i reach out','does he still love me','can we get back together','should I resign','should i accept this offer','what can i do today','next step','this week'],
 place:['我适合在哪里发展','我的另一半是什么样的人','我的恋爱模式','为什么总遇到同样的关系','我应该怎么跟伴侣相处','我的事业方向','什么样的工作适合我','relationship patterns','what kind of partner suits me','what career suits me','where should i live','career direction'],
 cycle:['我的财运怎么样','今年收入如何','靠什么赚钱','什么时候升职','我有哪些天赋','职业发展节奏','我的事业运','正财和偏财','how is my income','money prospects','career luck','promotion timing','earning potential','my strengths'],
 life:['有没有出国的运气','我适合留学吗','适合去海外发展吗','要不要移民','长期定居','未来婚姻怎么样','我什么时候能结婚','我的感情运势','长期发展','can i go abroad','study abroad','move overseas','long term outlook','will i get married','future relationships','settle abroad'],
 decision:['选工作还是读研','要不要换城市工作','去国外工作还是留在国内','应该跟他结婚吗','要不要和他一起出国','现在换工作合适吗','要不要转行','should i move for work','study or work','should we marry','should i switch careers','move with my partner','which job should i take']
}
function tokens(s){
 const set=new Set()
 for(const word of s.toLowerCase().match(/[a-z]+|[一-鿿]+/g)||[]){
  if(/^[a-z]/.test(word)){if(!/^(i|me|my|a|the|is|do|in|to|of|it)$/.test(word))set.add(word)}
  else for(const n of [2,3])for(let i=0;i+n<=word.length;i++)set.add(word.slice(i,i+n))
 }
 return set
}
const bank=Object.entries(examples).flatMap(([k,v])=>v.map(s=>[k,tokens(s)]))
function nearest(q){
 const a=tokens(q)
 let max=.26,kind=''
 for(const [k,b] of bank){
  const score=[...a].filter(f=>b.has(f)).length/Math.sqrt(a.size*b.size)
  if(score>max){kind=k;max=score}
 }
 return kind
}
export function strategy(q,keys,previous){
 if(/明年|今年|哪年|何时|什么时候|流年|20\d\d|next year|this year|when\b/i.test(q))return 'life'
 if(/要不要|还是|该不该|是否应该|哪个更|should (i|we)|\bor\b/i.test(q)&&keys.some(k=>['marriage','abroad','study','move'].includes(k)))return 'decision'
 if(keys.some(k=>['academics','family','friends','growth'].includes(k))){
  if(/要不要|还是|该不该|如何选择|should (i|we)|\bor\b/i.test(q))return 'decision'
  if(/今天|这周|主动|拒绝|right now|today|this week/i.test(q))return 'now'
  return 'life'
 }
 if(keys.length>1)return 'life'
 if(/今天|明天|这周|现在|最近|主动|联系|复合|还爱|想我|爱我|喜欢我|辞职|面试|offer|today|tomorrow|this week|right now|reach out|text |still love|reconcil|interview/i.test(q))return 'now'
 if(/^(那|再|然后|怎么做|and |what about|how about)/i.test(q)&&previous)return previous
 return nearest(q)||({money:'cycle',career:'cycle',love:'place',marriage:'life',abroad:'life',move:'life',study:'life'})[keys[0]]||'unknown'
}
