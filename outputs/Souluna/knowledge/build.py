"""Build src/classics.json from public-domain books. Every quotation is checked against raw/."""
import json,re
from pathlib import Path
P=Path(__file__).resolve().parent
raw=lambda n:re.sub('[\u200b\u00ad]','',(P/'raw'/n).read_text(encoding='utf8')).replace('how-ever','however')
squash=lambda s:re.sub(r"\s+|'''",'',s)
QT,DT,W2,W3,SE,YH=map(raw,['qiongtong.txt','ditiansui.txt','waite-part2.txt','waite-part3.txt','sepharial.txt','yuanhai.txt'])
LINK={'QT':'https://zh.wikisource.org/wiki/窮通寶鑑','DT':'https://zh.wikisource.org/wiki/滴天髓闡微','W':'https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot','SE':'https://www.gutenberg.org/ebooks/46963','YH':'https://zh.wikisource.org/wiki/淵海子平'}
rows=[]
def add(id,domain,category,title,title_en,text,text_en,brief,brief_en,quote,src,book,**k):
 assert squash(quote) in squash(book),('quote not in source',id,quote)
 rows.append(dict(id=id,domain=domain,category=category,school='公版典籍 / Public-domain classic',title=title,title_en=title_en,text=text,text_en=text_en,brief=brief,brief_en=brief_en,quote=quote,refs=[src],sources=[LINK[src]],aliases=k.pop('aliases',[]),aliases_en=[],collection='classic',**k))
# 1. Tarot: Waite 1910
base=json.loads((P.parent/'src/db.json').read_text(encoding='utf8'));cards=base[:78]
ranks='King Queen Knight Page Ten Nine Eight Seven Six Five Four Three Two Ace'.split()
body=W3[W3.index('THE SUIT OF WANDS'):W3.index('THE GREATER ARCANA AND THEIR DIVINATORY')]
minor={};suit=cur=None
for l in map(str.strip,body.split('\n')):
 m=re.search(r'THE SUIT OF (WANDS|CUPS|SWORDS|PENTACLES)',l)
 if m:suit=m[1].title();cur=None
 elif l in ranks:cur=l+' of '+suit;minor[cur]=''
 elif cur and l and l not in('WANDS','CUPS','SWORDS','PENTACLES'):minor[cur]+=' '+l
tail=W3[W3.index('THE GREATER ARCANA AND THEIR DIVINATORY'):]
major={int(m[1] or 0):m[3] for m in re.finditer(r'(?m)^(?:(\d+)|Zero)\. ([^.]+?)\.—(.+)$',tail)}
def cut(s,n):
 s=re.sub(r'\s+',' ',s).strip()
 if len(s)<=n:return s.rstrip(' .;,')
 s=s[:n];return s[:max(s.rfind(x) for x in '.;,')].rstrip(' ,;.')
zh=(P/'tarot-zh.txt').read_text(encoding='utf8').splitlines();assert len(zh)==78
for i,(c,l) in enumerate(zip(cards,zh)):
 img,up,rev=l.split('|')
 m=major[i] if i<22 else re.split(r'Divinatory Meanings?[:.]',minor[c['english']])[1]
 parts=re.split(r'\s*Reversed[:;]\s*',re.split(r'§',m)[0],maxsplit=1)
 u=cut(parts[0],230);r=cut(parts[1],170) if len(parts)>1 else ''
 add('classic.tarot.%03d'%(i+1),'tarot','韦特原书牌义',c['title']+'·韦特原义',c['title_en']+' in Waite',
  f"{c['title']}·韦特原义｜画面：{img}。韦特 1910 年列出的正位：{up}。逆位：{rev}。这是历史牌义，措辞较绝对，解读时当作主题线索。",
  f"{c['title_en']} in Waite | Upright, in Waite's 1910 words: “{u}.”"+(f" Reversed: “{r}.”" if r else ' He lists no reversed meaning here.')+' These are historical meanings. Treat them as themes, not predictions.',
  dict(upright=up,reversed=rev),dict(upright=cut(u,110),reversed=cut(r,110)),u,'W',W3,card_id=c['id'],aliases=[c['title']+'原义',c['title']+'韦特'])
# 2. BaZi: seasonal use, 10 stems x 12 months
S='甲乙丙丁戊己庚辛壬癸';PY='Jia Yi Bing Ding Wu Ji Geng Xin Ren Gui'.split();EL='木木火火土土金金水水';EE='Wood Wood Fire Fire Earth Earth Metal Metal Water Water'.split()
B='寅卯辰巳午未申酉戌亥子丑';BP='Yin Mao Chen Si Wu Wei Shen You Xu Hai Zi Chou'.split();N='正 二 三 四 五 六 七 八 九 十 十一 十二'.split();SEASON='春春春夏夏夏秋秋秋冬冬冬'
RE=dict(zip(S,['loosening Earth and feeding Fire','gentle growth','warmth','tempering Metal','containing Water','moist support','splitting Wood or feeding Water','feeding Water','flow and cooling','moisture']))
FATE=re.compile('科甲|科|贵|富|贫|贱|夭|凶|死|僧|功名|秀才|翰|榜|玉堂|第|妻|子肖|庸|名|命|人也|衣|显|廊')
flat=re.sub(r'\{\|.*?\|\}','',QT.replace("'''",''),flags=re.S)
def passage(i,j):
 st,el=S[i],EL[i];heads=[N[j]+'月'+st+el]
 if (i,j) in((0,4),(0,5)):heads=['五六月甲木']
 if (i,j)==(3,5):heads=['六月之丁']
 if i==4 and j>9:heads=['十一二月']
 if (i,j)==(1,11):heads=['冬月之木']
 for h in heads:
  for m in re.finditer(r'(?m)^'+h,flat):
   return flat[m.start():m.start()+400]
 h='三'+SEASON[j]+st+el
 ms=[m.start() for m in re.finditer(r'(?m)^'+h,flat)]
 return flat[ms[0]:ms[0]+400] if ms else None
def excerpt(s):
 out=''
 for c in re.findall(r'[^，。；、？！]+[，。；、？！]?',s.replace('\n','')):
  if FATE.search(c) or len(out)+len(c)>64:break
  out+=c
 end=max(out.rfind(c) for c in '。？！')
 if end>=12:out=out[:end+1]
 return out.rstrip('，；、')
table={l.split(' ')[0]:l.split(' ',1)[1].split('|') for l in (P/'climate.txt').read_text(encoding='utf8').splitlines()}
lines=(P/'plain-climate.txt').read_text(encoding='utf8').splitlines();assert len(lines)==130
plain={lines[i]:lines[i+1:i+13] for i in range(0,130,13)};assert list(plain)==list(S)
short=[]
for i,st in enumerate(S):
 assert len(table[st])==12
 for j,use in enumerate(table[st]):
  p=passage(i,j);assert p,(st,N[j])
  assert all(x in p for x in use),('stem missing from passage',st,N[j],use,p[:200])
  q=excerpt(p)
  if len(q)<8:short.append((st+N[j],q))
  oe=', then '.join(PY[S.index(x)]+' '+EE[S.index(x)] for x in use)
  re_=', '.join(PY[S.index(x)]+' for '+RE[x] for x in use);say=plain[st][j]
  assert all(x+EL[S.index(x)] in say for x in use),('plain text misses a stem',st,N[j],use,say)
  t=f'{st}{EL[i]}生{B[j]}月·穷通宝鉴'
  add(f'classic.climate.{PY[i]}.{BP[j]}','bazi','穷通宝鉴调候',t,f'{PY[i]} {EE[i]} in {BP[j]} month, Qiong Tong Bao Jian',
   f'{t}｜{say}这是古人按季节总结的经验，要结合整张命盘看。原文：「{q}」',
   f'{PY[i]} {EE[i]} in {BP[j]} month | This seasonal text looks at {oe}. In general terms: {re_}. One school\'s approach. Read it with the whole chart and never as a verdict.',
   say,f'{PY[i]} {EE[i]} born in {BP[j]} month, tradition looks at {oe}',
   q,'QT',QT.replace("'''",''),stem=st,branch=B[j],use=list(use),aliases=[f'{st}{EL[i]}{B[j]}月',f'{N[j]}月{st}{EL[i]}'])
# 3. Di Tian Sui and Sepharial
for l in (P/'concepts.txt').read_text(encoding='utf8').splitlines():
 k,name,q,a,b=l.split('|')
 if k in('stem','idea'):
  i=S.find(name) if k=='stem' else -1
  t=(name+EL[i] if i>=0 else name)+'·滴天髓'
  te=(PY[i]+' '+EE[i] if i>=0 else dict(寒暖='Cold and warmth',中和='Balance',通关='Bridging a clash',岁运='Luck cycles and years',十干='The ten stems')[name])+', Di Tian Sui'
  add('classic.dts.'+(PY[i] if i>=0 else dict(寒暖='climate',中和='balance',通关='bridge',岁运='timing',十干='stems')[name]),'bazi','滴天髓导读',t,te,f'{t}｜{a}原文：「{q}」',f'{te} | {b}',a.split('。')[0],b.split('. ')[0].rstrip('.'),q,'DT',DT,**({'stem':name} if i>=0 else {}),aliases=[name+'滴天髓'])
 elif k=='god':
  ge=dict(比肩='Friend',劫财='Rob Wealth',食神='Eating God',伤官='Hurting Officer',偏财='Indirect Wealth',正财='Direct Wealth',七杀='Seven Killings',正官='Direct Officer',正印='Direct Resource',偏印='Indirect Resource',阳刃='Yang Blade')[name]
  add('classic.god.'+ge.replace(' ',''),'bazi','渊海子平十神',name+'·渊海子平',ge+', Yuan Hai Zi Ping',f'{name}·渊海子平｜{a}单看这一颗不能下结论。原文：「{q}」',f'{ge}, Yuan Hai Zi Ping | {b}',a.split('。')[0],b.split('. ')[0].rstrip('.'),q,'YH',YH,god=name,aliases=[name+'是什么意思',name+'渊海子平'])
 elif k=='house':
  n='一 二 三 四 五 六 七 八 九 十 十一 十二'.split()[int(name)-1]
  add('classic.house.%02d'%int(name),'astro','塞法里尔占星',n+'宫·塞法里尔','House '+name+', Sepharial',f'{n}宫·塞法里尔｜{a}原文：“{q}”',f'House {name}, Sepharial | {b} He writes: “{q}”',a.split('。')[0],b.split('. ')[0].rstrip('.'),q,'SE',SE,house=int(name),aliases=[n+'宫是什么意思'])
 else:
  zhp=dict(zip('Sun Moon Mercury Venus Mars Jupiter Saturn Uranus Neptune'.split(),'太阳 月亮 水星 金星 火星 木星 土星 天王星 海王星'.split()))
  t=zhp.get(name,name)+'·塞法里尔';ke={'行星落宫':'houses','二宫财务':'money','十宫与四宫':'position','职业与元素':'work','相位好坏':'aspects'}
  te={'houses':'Planets in houses','money':'The 2nd house and money','position':'The 10th and 4th houses','work':'Work and the elements','aspects':'Easy and tense aspects'}.get(ke.get(name),name)+', Sepharial'
  add('classic.astro.'+ke.get(name,name),'astro','塞法里尔占星',t,te,f'{t}｜{a}原文：“{q}”',f'{te} | {b} He writes: “{q}”',a.split('。')[0],b.split('. ')[0].rstrip('.'),q,'SE',SE,**({'planet':name} if k=='planet' else {}))
assert len({r['id'] for r in rows})==len(rows)
for r in rows:
 if r['domain']!='bazi':assert not re.search('[一-鿿]',r['text_en']),r['id']
(P.parent/'src/classics.json').write_text(json.dumps(rows,ensure_ascii=False,indent=0)+'\n',encoding='utf8')
from collections import Counter
print(len(rows),dict(Counter(r['category'] for r in rows)),'weak excerpts:',short)
