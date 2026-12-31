// Readable English for stems, branches and houses. Chinese stays as it is.
const S='甲乙丙丁戊己庚辛壬癸',B='子丑寅卯辰巳午未申酉戌亥'
const stems='Jia Wood,Yi Wood,Bing Fire,Ding Fire,Wu Earth,Ji Earth,Geng Metal,Xin Metal,Ren Water,Gui Water'.split(',')
const branches='Zi Rat,Chou Ox,Yin Tiger,Mao Rabbit,Chen Dragon,Si Snake,Wu Horse,Wei Goat,Shen Monkey,You Rooster,Xu Dog,Hai Pig'.split(',')
export const stem=(v,en)=>en?stems[S.indexOf(v)]:v
export const branch=(v,en)=>en?branches[B.indexOf(v)]:v
// 戊申 -> Wu Shen, Earth Monkey
export const pillar=(v,en)=>{if(!en)return v;const [a,b]=stems[S.indexOf(v[0])].split(' '),[c,d]=branches[B.indexOf(v[1])].split(' ');return a+' '+c+', '+b+' '+d}
export const nth=n=>n+(['th','st','nd','rd'][n%100>10&&n%100<14?0:n%10]||'th')
export const cap=s=>s.charAt(0).toUpperCase()+s.slice(1)
export const the=s=>/^(Sun|Moon)$/.test(s)?'the '+s:s
// What each Day Master is traditionally compared to.
export const masters=[
 ["像大树，正直、有担当，说话直，不喜欢拐弯抹角。适合自己做主，最怕被人管得太细", "like a tall tree: upright, responsible and direct. You do best with room to decide and dislike being micromanaged"],
 ["像藤蔓花草，柔软、会变通，懂得借力，适合谈判和跟人打交道的事", "like a vine: flexible, resourceful and good at finding support. Negotiation and working with people suit you"],
 ["像太阳，热情乐观，不轻易认输，走到哪儿都能带动气氛。付出太多时容易累垮", "like the sun: warm, optimistic and slow to give up. You lift a room, but can burn out by giving too much"],
 ["像烛火，心细、有才华，适合要耐心、往深里做的技术、艺术和服务。心情容易受周围影响，安稳的时候状态最好", "like candlelight: perceptive and talented. Patient, skilled work in craft, art or service suits you. Your surroundings affect your mood, and you do best when life is settled"],
 ["像大山，稳重、讲原则、靠得住，朋友有事会先想到你。小心太固执", "like a mountain: steady, principled and the one friends call first. Watch for stubbornness"],
 ["像田地，细腻、包容、想得周全，会照顾人。容易想太多，也容易把别人的事揽到自己身上", "like farmland: caring, patient and thorough. You can overthink and take on other people's problems"],
 ["像刀剑，直爽、讲义气、做事果断，越磨练越成器。要学会变通", "like a blade: frank, loyal and decisive. Challenges sharpen you, and flexibility is what you learn"],
 ["像珠宝，讲究、敏锐，一眼能看到关键。说话太尖时容易得罪人", "like fine jewelry: refined and sharp, quick to see the point. Blunt words can cost you friends"],
 ["像江河，脑子活、会谋划，到哪儿都能适应，需要空间。没有方向的时候，精力容易散开", "like a great river: clever, adaptable and in need of space. Without a clear direction, your energy scatters"],
 ["像雨露，温柔、直觉好，能看到表面下的东西。做了事不爱说，功劳容易被忽略", "like gentle rain: soft, intuitive and aware of what lies beneath. You keep things to yourself, so your work can go unnoticed"]]
export const masterOf=(v,L)=>masters[S.indexOf(v)][L]
