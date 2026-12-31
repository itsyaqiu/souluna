// 小六壬, 梅花易数 and 奇门遁甲: worked examples from the old books, then many random moments.
const assert=require('node:assert/strict')
const load=f=>{const r=require('esbuild').buildSync({entryPoints:[f],platform:'node',bundle:true,write:false,format:'cjs'}),m={exports:{}};new Function('module','exports','require',r.outputFiles[0].text)(m,m.exports,require);return m.exports}
const C=load('cast.js'),R=load('castread.js'),at=s=>C.moment(Date.parse(s+'+08:00')),wall=(y,m,d,h)=>({ts:Date.UTC(y,m-1,d,h-8),y,m,d,h,n:0})
// 《玉匣记》: third month, fifth day, 辰 hour ends on 小吉.
assert.equal(C.LUCK[C.small(wall(2026,1,1,12),[3,5,5]).at],'小吉')
{const w=wall(2025,4,2,8),c=C.clock(w);assert.deepEqual([c.month,c.date,c.branch],[3,5,'辰']);assert.equal(C.LUCK[C.small(w).at],'小吉')}
// 《梅花易数》 examples, by the totals given in the book: 观梅, 牡丹, 借斧, 动静, 西林寺.
const w=wall(2026,1,1,12)
for(const [name,nums,base,moving,end,inner] of [['观梅',[34,43,43],'革',1,'咸','姤'],['牡丹',[25,29,29],'姤',5,'鼎'],['借斧',[1,5,16],'姤',4,'巽'],['动静',[8,5,13],'升',1,'泰'],['西林寺',[7,8,15],'剥',3,'艮']]){
 const p=C.plum(w,nums);assert.deepEqual([p.base.name,p.moving,p.end.name],[base,moving,end],name);if(inner)assert.equal(p.inner.name,inner,name)
}
// How the matter bears on you: 乾 and 兑 are both metal, 离 fire melts metal, 坤 earth feeds it.
assert.deepEqual([1,2,7,5,3].map(x=>C.bearing(0,x)),['same','ruled','feed','drain','rule'])
// 奇门: 阳遁一局 opens with 戊 in the north and 阴遁九局 with 戊 in the south. A 甲 hour leaves stars and gates at home.
{const b=C.board({yang:true,ju:1,time:'甲子',day:'甲子'});assert.equal(b.cells[1].earth,'戊');assert(b.still);assert.equal(b.gate,'休门');assert.equal(b.star,'天蓬');for(const p of [1,3,4,6,7,8,9])assert.equal(b.cells[p].star,C.STARS[p])
const y=C.board({yang:false,ju:9,time:'甲子',day:'甲子'});assert.equal(y.cells[9].earth,'戊');assert.equal(y.gate,'景门')}
// The day changes at 23:00.
assert.notEqual(C.clock(wall(2026,5,1,23)).day,C.clock(wall(2026,5,1,22)).day);assert.equal(C.clock(wall(2026,5,1,23)).day,C.clock(wall(2026,5,2,1)).day)
let seed=7;const rnd=n=>(seed=seed*48271%2147483647)%n,leans={}
for(let i=0;i<900;i++)for(const kind of ['xlr','mh','qm']){
 const c=R.newCast(kind,kind!=='qm'&&i%3===0?[1+rnd(99),1+rnd(99),1+rnd(99)]:null,Date.UTC(1950+rnd(120),rnd(12),1+rnd(28),rnd(24),rnd(60)))
 for(const en of [false,true]){
  const env={t:(z,e)=>en?e:z,en,esc:x=>String(x)},f=R.castFacts(c,[['career','love','money','abroad'][i%4]],env),all=f.map(x=>x.text+(x.label||'')+(x.card||'')).join('\n')+R.castHTML(c,[],env)
  assert(!/undefined|NaN|null|\[object/.test(all),kind+' '+all.slice(0,400));if(en)assert(!/[一-鿿]/.test(all),all.match(/.{0,40}[一-鿿].{0,20}/)?.[0])
  assert(f.every(x=>x.text.length<=420&&x.source==='cast'));assert(f.some(x=>x.card)&&f.every(x=>!x.card||f.some(y=>y.text.includes(x.card))));assert.match(f.at(-1).text,/^(大方向：|Overall: )/)
 }
 leans[kind+R.lean(C.cast(c))]=1
}
assert.equal(Object.keys(leans).length,12,'every level must be possible '+Object.keys(leans))
// They run only when named.
for(const [q,k] of [['用小六壬算一下我的面试','xlr'],['梅花易数看看这单能不能成','mh'],['帮我起一卦，下周出差顺不顺','mh'],['奇门遁甲看我该不该跳槽','qm'],['Use Qi Men to look at my move','qm'],['Cast a hexagram about my job','mh'],['算一下我的事业',''],['梅花开了我该去看吗',''],['不要用奇门，看八字',''],['抽三张牌',''],['How is my career?','']])assert.equal(R.wantsCast(q),k,q)
for(const [q,b] of [['小六壬',true],['帮我用梅花易数起一卦',true],['奇门遁甲是什么？',true],['小六壬准吗',true],['What is Qi Men?',true],['cast a hexagram',true],['小六壬看我面试',false],['Use qi men for my new job',false]])assert.equal(R.bareCast(q),b,q)
assert.deepEqual(R.numbersIn('报数 3 8 5，用小六壬看工作','xlr'),[3,8,5]);assert.deepEqual(R.numbersIn('梅花易数 12，7 看感情','mh'),[12,7]);assert.equal(R.numbersIn('小六壬看 2026 年 5 月','xlr'),null);assert.equal(R.numbersIn('奇门 3 8 5','qm'),null)
console.log('PASS casting',Object.keys(leans).length+' outcomes')
