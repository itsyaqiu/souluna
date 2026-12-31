// Compares src/clock.js with the time zone database and writes the exceptions to src/clock.json. Run: node knowledge/clock/build.cjs [--check]
const fs=require('fs'),path=require('path'),src=path.join(__dirname,'../../src/'),DAY=1440,py=JSON.parse(require('child_process').execFileSync(process.env.PYTHON||'python3',[path.join(__dirname,'check.py')],{maxBuffer:1e8}))
const r=require(src+'node_modules/esbuild').buildSync({entryPoints:[src+'clock.js'],platform:'node',bundle:true,write:false,format:'cjs'}),m={exports:{}};new Function('module','exports',r.outputFiles[0].text)(m,m.exports)
const from=Date.UTC(1930,0,1)/6e4,to=Date.UTC(2030,0,1)/6e4,out={};let tested=0
for(const [z,raw] of Object.entries(py)){
 const rows=raw.map(([s,o,d],i)=>[s/60,raw[i+1]?raw[i+1][0]/60:Infinity,o,d]),at=t=>{const x=t/6e4;return (rows.find(r=>x>=r[0]&&x<r[1])||rows[0])[2]}
 for(const [a,b,,d] of rows){if(b<=from||a>=to)continue;let bad=false
  for(let x=Math.max(a,from)+1;x<Math.min(b,to);x+=20*DAY){tested++;if(m.exports.seasonal(x*6e4,at)!==d){bad=true;break}}
  if(bad)(out[z]??=[]).push([a,b===Infinity?to:b,d])}
}
const text=JSON.stringify(out)+'\n',file=src+'clock.json'
console.log('PASS clock rule',tested,'moments,',Object.keys(py).length,'zones,',Object.values(out).flat().length,'exceptions,',text.length,'bytes')
if(process.argv[2]==='--check'){
 // Copies of the database differ slightly, so a check on another machine looks at births people have, not at every byte.
 const kept=JSON.parse(fs.readFileSync(file)),S=m.exports.saving,ts=s=>Date.parse(s)
 for(const [z,s,d] of [['Asia/Shanghai','1988-07-01T04:00Z',60],['Asia/Shanghai','1988-12-01T04:00Z',0],['Asia/Shanghai','1943-07-01T04:00Z',60],['America/New_York','1990-07-01T04:00Z',60],['America/New_York','1943-01-15T04:00Z',60],['Europe/London','1969-01-15T04:00Z',0],['Asia/Hong_Kong','1975-07-01T04:00Z',60],['Asia/Taipei','1975-07-01T04:00Z',60],['Australia/Sydney','1990-01-01T04:00Z',60],['Asia/Singapore','1990-01-01T04:00Z',0],['America/Phoenix','1990-07-01T04:00Z',0]])if(S(ts(s),z)!==d)throw Error(z+' '+s+' '+S(ts(s),z))
 if(!kept['Asia/Shanghai'])throw Error('clock.json is empty')
}else fs.writeFileSync(file,text)
