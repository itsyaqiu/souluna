// The city lists: every entry can be chosen, found again and used for a chart.
const assert=require('node:assert/strict')
const r=require('esbuild').buildSync({entryPoints:['places.js'],platform:'node',bundle:true,write:false,format:'cjs'}),m={exports:{}}
new Function('module','exports','require',r.outputFiles[0].text)(m,m.exports,require)
const {lands,states,cities,place,upgrade,search,fullName}=m.exports,seen=new Set(),zones=new Set(),count={}
const box={cn:[3,54,73,136],us:[18,72,-180,-64]}
for(const [land] of lands)for(const s of ['cn','us'].includes(land)?states(land).map(x=>x[0]):[''])for(const c of cities(land,s)){
 assert(!seen.has(c.id),'twice: '+c.id);seen.add(c.id);zones.add(c.zone);{const k=box[land]?land:'elsewhere';count[k]=(count[k]||0)+1}
 assert(c.en&&Number.isFinite(c.lat)&&Number.isFinite(c.lon),c.id)
 const b=box[land];if(b)assert(c.lat>=b[0]&&c.lat<=b[1]&&(c.lon>=b[2]&&c.lon<=b[3]||land==='us'&&c.lon>172),c.id+' '+c.lat+','+c.lon)
 if(land==='cn')assert(/^[一-鿿]+(（[一-鿿]+）)?$/.test(c.zh)&&/^[A-Z][a-zü' ()-]*$/i.test(c.en),c.id+' '+c.en)
}
for(const z of zones)new Intl.DateTimeFormat('en',{timeZone:z})
assert(count.cn>2200&&count.us>27000&&states('us').length===51&&states('cn').length===34&&count.elsewhere>9000&&lands.length>230&&!lands.some(l=>l[0]==='custom'),JSON.stringify(count))
// Birthdays saved with the old numbers keep their city, and the positions agree.
const was=[[39.904,116.407],[31.23,121.47],[23.13,113.26],[22.54,114.06],[30.57,104.07],[29.56,106.55],[30.27,120.15],[32.06,118.8],[30.59,114.3],[34.34,108.94],[22.32,114.17],[25.03,121.57],[1.35,103.82],[3.14,101.69],[35.68,139.69],[51.507,-.128],[40.71,-74.01],[37.77,-122.42],[34.05,-118.24],[43.65,-79.38],[49.28,-123.12],[-33.87,151.21]]
was.forEach(([a,o],i)=>{const c=place(upgrade(String(i)));assert(c,i);assert(Math.abs(c.lat-a)<.15&&Math.abs(c.lon-o)<.15,c.id+' '+c.lat+','+c.lon)})
assert.equal(place(upgrade('22')).id,'custom');for(const x of ['bad','cn/x/y','us/CA/Nowhere','99'])assert.equal(place(upgrade(x)??''),undefined)
const top=q=>search(q)[0]?.id
for(const [q,id] of [['苏州','cn/江苏/苏州市'],['昆山','cn/江苏/苏州市/昆山市'],['san jose','us/CA/San Jose'],['圣何塞','us/CA/San Jose'],['旧金山','us/CA/San Francisco'],['纽约','us/NY/New York City'],['beijing','cn/北京/北京'],['长治','cn/山西/长治市'],['Xian','cn/陕西/西安市'],['boston','us/MA/Boston'],['台北','cn/台湾/台北市'],['浦东','cn/上海/上海/浦东新区'],['london','gb/London'],['新加坡','sg/Singapore'],['东京','jp/Tokyo'],['多伦多','ca/Toronto'],['巴黎','fr/Paris'],['首尔','kr/Seoul'],['sao paulo','br/São Paulo'],['吉林市','cn/吉林/吉林市']])assert.equal(top(q),id,q+' → '+search(q).map(x=>x.id))
assert.deepEqual(search('a'),[]);assert.deepEqual(search('不存在的地方'),[])
assert.equal(fullName(place('cn/江苏/苏州市/昆山市'),false),'昆山市 · 苏州市 · 江苏');assert.equal(fullName(place('us/CA/San Jose'),true),'San Jose · California')
for(const [id,z] of [['cn/香港/香港','Asia/Hong_Kong'],['cn/台湾/台北市','Asia/Taipei'],['cn/广东/广州市','Asia/Shanghai']])assert.equal(place(id).zone,z)
assert(cities('cn','澳门').every(c=>c.zone==='Asia/Macau'))
for(const [land,,en] of lands)assert(cities(land,({cn:'北京',us:'CA'})[land]||'').length,'no city in '+en)
console.log('PASS cities',JSON.stringify(count))
