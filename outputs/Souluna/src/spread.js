// What each position means. Past, present and future is the usual three-card reading.
const P={
 past:['过去','Past','事情是怎么走到这一步的','how things got here'],
 now:['现在','Present','眼下是什么情况','where things stand'],
 next:['将来','Future','照现在这样走下去，会往哪边去','where this is heading if nothing changes'],
 block:['阻碍','Obstacle','卡在哪儿','what is in the way'],
 tip:['建议','Advice','可以怎么做','what you can do'],
 one:['指引','Guidance','这件事最该留意的一点','the one thing to focus on'],
 need:['你在乎的','What matters','选之前先想清楚这个','what to be clear on before choosing'],
 a1:['选 A 的好处','Upside of A','','' ],a2:['选 A 的代价','Downside of A','',''],b1:['选 B 的好处','Upside of B','',''],b2:['选 B 的代价','Downside of B','','']}
export const SPREADS=[
 ['1',['one'],'1 张 · 一句指引','1 card · Quick guidance'],
 ['2',['now','tip'],'2 张 · 现在、建议','2 cards · Present, advice'],
 ['3',['past','now','next'],'3 张 · 过去、现在、将来','3 cards · Past, present, future'],
 ['how',['now','block','tip'],'3 张 · 现在、阻碍、建议','3 cards · Present, obstacle, advice'],
 ['5',['past','now','next','block','tip'],'5 张 · 过去到将来，加阻碍和建议','5 cards · Full picture'],
 ['choice',['need','a1','a2','b1','b2'],'5 张 · A 和 B 二选一','5 cards · Choose between A and B']]
const row=kind=>SPREADS.find(s=>s[0]===String(kind))
export const size=kind=>row(kind)[1].length
export const layout=deck=>row(deck.kind||deck.pick.length)[1].map(key=>({key,name:P[key].slice(0,2),about:P[key].slice(2)}))
