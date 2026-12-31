// The owner's results page. The page itself holds no data: it asks for the ratings with the key from the private link.
// The key sits after # in the link, which browsers do not send to servers.
const script=`
const $=s=>document.querySelector(s),add=(to,tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;to.append(e);return e}
const topics={abroad:'出国',study:'留学',move:'移民',love:'感情',marriage:'婚姻',career:'事业',money:'财运',academics:'学业',family:'家庭',friends:'人际关系',growth:'个人成长'}
const reasons={off:'没答到我的问题',vague:'空话太多',wrong:'和我的情况不符',chart:'命盘或牌说错了',hard:'看不懂',stiff:'语气生硬'}
const key=location.hash.slice(1),call=(path,o={})=>fetch(path,{...o,headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'}})
function table(title,list){
 const box=$('#sums');if(!list.length)return
 add(box,'h2',title);const t=add(box,'table'),h=add(t,'tr');for(const x of ['','👍','👎'])add(h,'th',x)
 for(const [name,g,b] of list){const r=add(t,'tr');add(r,'td',name);add(r,'td',g);add(r,'td',b)}
}
function group(rows,keys,names){
 const m=new Map();for(const r of rows)for(const k of keys(r)){const v=m.get(k)||[0,0];v[+(r.rating==='bad')]++;m.set(k,v)}
 return [...m].map(([k,v])=>[names[k]||k,...v]).sort((a,b)=>b[1]+b[2]-a[1]-a[2])
}
async function load(){
 $('#sums').textContent=$('#list').textContent=''
 const r=await call('/results/data').catch(()=>null)
 if(!r?.ok){$('#total').textContent=r?.status===403?'链接不对，请用保存的专用链接打开。':'没读到数据，请稍后刷新。';return}
 const {rows,shared,bets=[],lived=[]}=await r.json(),good=rows.filter(x=>x.rating==='good').length
 $('#total').textContent=rows.length?'共 '+rows.length+' 条　👍 '+good+'　👎 '+(rows.length-good):'还没有人评价。'
 table('按话题',group(rows,r=>r.topics.length?r.topics:['其他'],topics))
 table('按语言',group(rows,r=>[r.lang],{zh:'中文',en:'English'}))
 const why=new Map();for(const x of rows)for(const k of x.reasons)why.set(k,(why.get(k)||0)+1)
 if(why.size){add($('#sums'),'h2','👎 的原因');const t=add($('#sums'),'table');for(const [k,n] of [...why].sort((a,b)=>b[1]-a[1])){const r=add(t,'tr');add(r,'td',reasons[k]||k);add(r,'td',n)}}
 if(lived.length){
  // Each person is compared with shuffling their own forecasts, then everyone is added up.
  const side=l=>l>1?2:l,sum=f=>{let n=0,hit=0,guess=0;for(const p of lived){const m=p.years.filter(f);if(!m.length)continue;n+=m.length;hit+=m.filter(x=>side(x.level)===x.felt).length;for(const c of [0,1,2])guess+=m.filter(x=>side(x.level)===c).length*m.filter(x=>x.felt===c).length/m.length}return [n,hit,guess]}
  const all=lived.flatMap(p=>p.years),grid=(head,list)=>{const t=add($('#sums'),'table'),h=add(t,'tr');for(const x of head)add(h,'th',x);for(const l of list){const r=add(t,'tr');for(const x of l)add(r,'td',x)}}
  const share=(a,b)=>b?Math.round(a/b*100)+'%':'—',line=(name,[n,hit,guess])=>[name,n,share(hit,n),share(guess,n)]
  add($('#sums'),'h2','往年对照（'+lived.length+' 人）');grid(['','年数','对上','瞎猜'],[line('全部',sum(()=>true)),line('遮住推算后标的',sum(x=>x.blind))])
  const names={horse:'驿马',moved:'冲日支',bloom:'桃花',join:'合夫妻宫',half:'半合夫妻宫',clash:'冲夫妻宫',spouse:'配偶星',help:'喜用神年',excess:'本来就多的五行又添',drain:'耗自己的五行',jupiter:'木星过宫',saturn:'土星过宫'},gods='比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印'.split(' ')
  // A helpful rule should come with more good years than usual, a hard one with more rough years.
  const rows=new Map();for(const y of all)for(const k of y.rules){const v=rows.get(k)||[0,0,0,0];v[0]++;v[1+y.felt]++;rows.set(k,v)}
  const bad=k=>/-$/.test(k)||['clash','excess','drain','saturn'].includes(k),base=[0,1,2].map(c=>all.filter(x=>x.felt===c).length),label=k=>names[k]||gods[+k[3]]+(k.endsWith('+')?'（算好）':k.endsWith('-')?'（算差）':'')
  add($('#sums'),'h2','每条规则');grid(['规则','年数','说中','平时'],[...rows].sort((a,b)=>b[1][0]-a[1][0]).map(([k,v])=>[label(k)+(bad(k)?' → 不顺':' → 顺'),v[0],share(v[bad(k)?1:3],v[0]),share(base[bad(k)?0:2],all.length)]))
  add($('#sums'),'p','“说中”要明显高过“平时”才算有用。年数不到 100 的先别当真。','why')
 }
 if(bets.length){
  // The majority is Souluna's side. The first row is what always saying the commoner outcome would score, for comparison.
  const n=bets.length,yes=bets.filter(b=>b.result).length,hit=f=>bets.filter(b=>f(b)===!!b.result).length,pct=x=>x+'（'+Math.round(x/n*100)+'%）'
  add($('#sums'),'h2','对赌（网友分享的 '+n+' 个，成了 '+yes+' 个）');const t=add($('#sums'),'table'),h=add(t,'tr');add(h,'th','');add(h,'th','说对')
  for(const [name,x] of [['全猜同一边（对照）',Math.max(yes,n-yes)],['灵犀（少数服从多数）',hit(b=>b.votes.split('1').length>2)],...['小六壬','梅花易数','奇门遁甲'].map((k,i)=>[k,hit(b=>b.votes[i]==='1')])]){const r=add(t,'tr');add(r,'td',name);add(r,'td',pct(x))}
 }
 add($('#list'),'h2','网友同意分享的问答（'+shared.length+'）')
 if(!shared.length)add($('#list'),'p','还没有。')
 for(const x of shared){
  const d=add($('#list'),'details');add(d,'summary',(x.rating==='good'?'👍 ':'👎 ')+x.question+'　'+x.day)
  if(x.reasons.length)add(d,'p','原因：'+x.reasons.map(k=>reasons[k]||k).join('、'),'why')
  if(x.better)add(d,'p','应该这样说：'+x.better,'why')
  for(const s of x.answer.split(/\\n+/))add(d,'p',s)
  const b=add(d,'button','删除这条');b.onclick=async()=>{
   if(!b.dataset.sure){b.dataset.sure=1;b.textContent='再点一次删除';return}
   const r=await call('/results/drop',{method:'POST',body:JSON.stringify({id:x.id})}).catch(()=>null);if(r?.ok)load();else b.textContent='没删掉，再试一次'
  }
 }
}
load()`
export const page='<!DOCTYPE html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>灵犀 · 网友评价</title><style>body{font:16px/1.7 -apple-system,"PingFang SC",sans-serif;max-width:720px;margin:0 auto;padding:24px 16px;color:#1d2a5c;background:#fffdf6}h1{font-size:24px}h2{font-size:17px;margin:28px 0 8px}#total{font-size:20px}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #e6e0cf;padding:6px 8px;text-align:right}td:first-child,th:first-child{text-align:left}details{border-bottom:1px solid #e6e0cf;padding:10px 0;overflow-wrap:anywhere}summary{cursor:pointer}.why{color:#8a5a00}button{min-height:40px;padding:4px 14px;border-radius:20px;border:1px solid #2a3ba8;background:none;color:#2a3ba8;font:inherit}</style><body><h1>灵犀 · 网友评价</h1><p id="total">正在读取…</p><div id="sums"></div><div id="list"></div><script>'+script+'</script></body></html>'
