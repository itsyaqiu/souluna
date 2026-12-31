// A 3:4 picture of a bet, drawn in the browser. Nothing is uploaded.
import logo from './moon-logo.svg'
const W=1080,H=1440
const picture=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})
// Breaks at any Chinese character and between English words. The last line gets an ellipsis when the text is too long.
export function wrap(measure,text,width,most){
 const parts=text.match(/[A-Za-z0-9'’.,!?%$:;()\/-]+\s*|\s+|[^\sA-Za-z0-9]/gu)||[],lines=[''];let cut=false
 const push=p=>{
  if(measure((lines.at(-1)+p).trimEnd())<=width||!lines.at(-1)){
   if(measure(p.trimEnd())>width){for(const c of p){if(measure(lines.at(-1)+c)>width&&lines.at(-1))lines.push('');lines[lines.length-1]+=c}return}
   lines[lines.length-1]+=p;return
  }
  // Closing punctuation does not start a line.
  if(/^[，。！？、；：”’）》]/.test(p)){lines[lines.length-1]+=p;return}
  lines.push(p.trimStart())
 }
 for(const p of parts)push(p)
 if(lines.length>most){lines.length=most;cut=true}
 const out=lines.map(x=>x.trimEnd())
 if(cut){let last=out[most-1];while(last&&measure(last+'…')>width)last=last.slice(0,-1);out[most-1]=last.replace(/[，。、,.;；:：\s]+$/,'')+'…'}
 return out
}
export async function poster(b,names,{t,en,hide}){
 const c=document.createElement('canvas'),x=c.getContext('2d');c.width=W;c.height=H
 const book=getComputedStyle(document.documentElement).getPropertyValue('--book')||'serif',sans='-apple-system,"PingFang SC","Microsoft YaHei",sans-serif',M=90
 const font=(size,weight=400,f=sans)=>x.font=weight+' '+size+'px '+f,put=(s,px,y,color,align='left')=>{x.fillStyle=color;x.textAlign=align;x.fillText(s,px,y)},wide=s=>x.measureText(s).width
 x.fillStyle='#fffdf5';x.fillRect(0,0,W,H);x.strokeStyle='#d9b45f';x.lineWidth=3;x.strokeRect(36,36,W-72,H-72)
 try{x.drawImage(await picture('data:image/svg+xml,'+encodeURIComponent(logo)),M,88,88,88)}catch{}
 font(46,600,book);put(t('灵犀','Souluna'),M+108,148,'#102369');font(30);put(t('对赌','The bet'),W-M,146,'#52618a','right')
 let y=270
 font(28);put(t('赌的事','The bet is'),M,y,'#52618a');y+=66
 font(54,600,book);for(const l of wrap(wide,hide?t('先保密，到日子再说','A secret until the day'):b.goal,W-2*M,3)){put(l,M,y,'#102369');y+=72}
 font(28);put(t('看结果 ','Result due ')+b.by,M,y,'#52618a');y+=44
 const top=y;font(38,600,book);const call=b.call&&!hide?wrap(wide,b.call,W-2*M-80,2):[],tall=170+call.length*54
 x.fillStyle=b.side?'#fff0bd':'#e6ebfb';x.beginPath();x.roundRect(M,top,W-2*M,tall,28);x.fill()
 font(32);put(t('灵犀赌','Souluna bets'),M+40,top+98,'#202e56');const at=M+60+wide(t('灵犀赌','Souluna bets'));font(84,600,book);put(t(b.side?'能成':'不成',b.side?'Yes':'No'),at,top+112,'#102369')
 font(38,600,book);call.forEach((l,i)=>put(l,M+40,top+178+i*54,'#102369'));y=top+tall+84
 names.forEach((n,i)=>{
  font(36,500);put(n,M,y,'#102369');const word=t(b.votes[i]?'说能成':'说不成',b.votes[i]?'says yes':'says no');font(30,500);const w=wide(word)+48
  x.fillStyle=b.votes[i]?'#fff0bd':'#e6ebfb';x.beginPath();x.roundRect(W-M-w,y-44,w,62,31);x.fill();put(word,W-M-24,y-3,b.votes[i]?'#5c4300':'#102369','right')
  x.strokeStyle='#d9ddec';x.lineWidth=2;x.beginPath();x.moveTo(M,y+38);x.lineTo(W-M,y+38);x.stroke();y+=96
 })
 const won=b.result===b.side;y+=16;font(44,600,book)
 put(b.result===null?t('到日子见分晓','We will see on the day'):(b.result?t('结果：成了。','It happened. '):t('结果：没成。','It did not happen. '))+(won?t('灵犀赌对了','Souluna was right'):t('灵犀认输','Souluna lost')),M,y,b.result===null?'#102369':won?'#14603a':'#8a4b00')
 font(26);put(t('传统玩法，不是预测。不赌钱。','A traditional pastime, not a forecast. No money involved.'),M,H-126,'#52618a');put('itsyaqiu.github.io/souluna',M,H-84,'#253dc6')
 return new Promise(done=>c.toBlob(done,'image/png'))
}
