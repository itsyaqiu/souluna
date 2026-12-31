const fs=require('fs'),es=require('esbuild'),out='../'
const read=x=>fs.readFileSync(x,'utf8'),json=x=>read(x+'.jsonl').trim().split('\n').map(x=>JSON.parse(x))
// Lookup tables go into library.js, loaded when someone opens the library. The page itself keeps what a reading needs.
const all=JSON.parse(read('db.json')),later=x=>x.collection==='lookup'||x.stamp,rest=all.filter(later),count={all:rest.length}
for(const x of rest)count[x.domain]=(count[x.domain]||0)+1
for(const k of ['tarot','bazi','astro','cast','dialogue'])count[k]??=0
fs.writeFileSync('core.json',JSON.stringify(all.filter(x=>!later(x))));fs.writeFileSync('shelf-count.json',JSON.stringify({count}))
fs.writeFileSync(out+'library.js','globalThis.soulunaLibrary='+JSON.stringify(rest)+'\n')
const bundle=es.buildSync({entryPoints:['app.js'],loader:{'.svg':'text'},bundle:true,minify:true,write:false,legalComments:'none',charset:'utf8'}).outputFiles[0].text
fs.writeFileSync(out+'index.html','<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:image/svg+xml,'+encodeURIComponent(read('moon-logo.svg'))+'"><title>灵犀 Souluna</title><style>'+read('style.css')+read('moon.css')+'</style><body><header></header><main></main><footer></footer><dialog></dialog><script>'+bundle.replace(/<\/script/gi,'<\\/script')+'</script><!--'+read('node_modules/lunar-javascript/LICENSE')+read('node_modules/astronomy-engine/astronomy.js').split('*/')[0]+'--></body></html>')
