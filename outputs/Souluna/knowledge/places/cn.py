import json,re,math,collections
from pypinyin import lazy_pinyin
P={p['code']:p['name'] for p in json.load(open('provinces.json'))};C=json.load(open('cn_cities.json'));A=json.load(open('areas.json'))
ADM1={}
han=re.compile('^[一-鿿]+$');rows=collections.defaultdict(list);seat3={};seat2={}
for l in open('g/CN/CN.txt',encoding='utf8'):
 r=l.rstrip('\n').split('\t')
 if r[7] in('PPLC','PPLA','PPLA2'):seat2.setdefault(r[11],[]).append(r)
 if r[7] in('PPLA3','PPLA2') and r[12]:seat3.setdefault(r[12],r)
 if r[6]=='A' and r[7] in('ADM1','ADM2','ADM3','ADM4') or r[6]=='P' and r[7] in('PPLC','PPLA','PPLA2','PPLA3','PPLA4','PPL'):
  for a in {x for x in r[3].split(',') if han.match(x)}:rows[a].append(r)
for pc,pn in P.items():ADM1[pc]=next(r[10] for r in rows.get(pn,[]) if r[7]=='ADM1')
ETH='蒙古族|回族|藏族|维吾尔|苗族|彝族|壮族|布依族|朝鲜族|满族|侗族|瑶族|白族|土家族|哈尼族|哈萨克族?|傣族|黎族|傈僳族|佤族|畲族|拉祜族|水族|东乡族|纳西族|景颇族|柯尔克孜|土族|达斡尔族|仫佬族|羌族|布朗族|撒拉族|毛南族|仡佬族|锡伯族|塔吉克|怒族|普米族|独龙族|保安族|裕固族|鄂温克族|鄂伦春|各族|蒙古'
def stem(n):
 s=re.sub('(特别行政区|自治区|自治州|自治县|自治旗|地区|林区|特区|新区|矿区|盟|省|市|县|区|旗)$','',n)
 t=re.sub('('+ETH+')+$','',s) if re.search('自治',n) else s
 return t if len(t)>1 else (s if len(s)>1 else n)
def km(a,b):return math.hypot((a[0]-b[0])*111,(a[1]-b[1])*111*math.cos(math.radians(a[0])))
xy=lambda r:(float(r[4]),float(r[5]))
MAN={**json.load(open('wd.json')),**json.load(open('seats.json'))}
def seatof(code,st):
 c=seat2.get(code,[]);n=[r for r in c if st in r[3].split(',') or st+'市' in r[3].split(',')]
 return n[0] if n else max(c,key=lambda r:int(r[14]),default=None)
def find(name,code,seat=None):
 if name in MAN:return tuple(MAN[name]),'W'
 st=stem(name);c=[(r,n) for n in {name,st} for r in rows.get(n,[])];same=lambda r:r[11][:4]==code[:4]
 near=lambda r:same(r) or (r[10]==ADM1[code[:2]] and (not seat or km(xy(r),seat)<(480 if code[:2] in('50','31') else 250)))
 adm=[r for r,n in c if r[7]==('ADM3' if len(code)>4 else 'ADM2') and near(r)];adm=sorted(adm,key=lambda r:not same(r))[:1]
 got=(adm and seat3.get(adm[0][12]) or None) if len(code)>4 else seatof(code,st)
 if got and (not adm or km(xy(got),xy(adm[0]))<500):return xy(got),'S'
 pp=[r for r,n in c if r[6]=='P' and r[7] in(('PPLC','PPLA','PPLA2','PPLA3') if len(code)>4 else ('PPLC','PPLA','PPLA2')) and near(r) and (not adm or km(xy(r),xy(adm[0]))<(120 if len(code)>4 else 400))]
 pp.sort(key=lambda r:(not same(r),r[7],-int(r[14])))
 if pp:return xy(pp[0]),'P'
 if adm and len(code)==4:
  big=max((r for r,n in c if r[6]=='P' and int(r[14])>50000 and km(xy(r),xy(adm[0]))<200),key=lambda r:int(r[14]),default=None)
  if big:return xy(big),'B'
 if adm:return xy(adm[0]),'A'
 q=[r for r,n in c if near(r) and seat];q.sort(key=lambda r:(not same(r),-int(r[14])))
 return (xy(q[0]),'x') if q else (None,'-')
EN=json.load(open('en_fix.json'))
KEEP=set('蓟州 涉县 兰陵 中牟 郴州 大埔 眉县 六盘水 六枝'.split())
fixed={};odd=[]
def en(name,code=''):
 st=stem(name)
 if st in EN:return EN[st]
 p=lazy_pinyin(st)
 if st!='长子':p=['chang' if ch=='长' and len(st)==len(p) else 'du' if y=='dou' else y for ch,y in zip(st,p)] if len(st)==len(p) else p
 off=[r[2] for r in rows.get(name,[])+rows.get(st,[]) if r[6]=='A' and r[10]==ADM1.get(code[:2])];nn=lambda x:re.sub('[^a-z]','',x.lower().replace('ü','u'))
 if off and not any(nn(o).startswith(nn(''.join(p)).replace('lv','lu')) for o in off):
  odd.append((st,''.join(p),off[0]))
  if st not in KEEP:return re.sub(r" (Xian|Qi|Shi|County|Banner|Nahiyesi|Xingwei|\S+ Zizhi(xian|qi)|Zizhi(xian|qi)|(Kazakh |Mongol |Xibe )?Autonomous County)$",'',off[0])
 c=collections.Counter()
 for r in rows.get(name,[])+rows.get(st,[]):
  if r[10]!=ADM1.get(code[:2]):continue
  for a in {x for x in r[3].split(',') if re.fullmatch('[a-z]+( [a-z]+)*',x)}:
   w=a.split(' ')
   if len(w)>=len(st):c[tuple(w[:len(st)])]+=1
 if 0:
  q=list(c.most_common(1)[0][0])
  if sum(x!=y for x,y in zip(p,q))<=1:fixed[st]=(' '.join(p),' '.join(q));p=q
 o=p[0]
 for x in p[1:]:o+=("'" if x[0] in 'aoe' else '')+x
 return o.capitalize()
short=lambda n:stem(n)
kind=collections.Counter();miss=[];cent=[];out=[]
for pc,pn in P.items():
 item=[stem(pn),en(pn),[]]
 if pc in('11','12','31','50'):
  xyz={'11':(39.904,116.407),'12':(39.142,117.177),'31':(31.23,121.47),'50':(29.56,106.55)}[pc];g=[item[0],item[1],*xyz,[]]
  for a in A:
   if a['provinceCode']==pc:
    v,k=find(a['name'],a['code'],xyz);kind[k]+=1
    if not v:miss.append((a['code'],a['name']));continue
    g[4].append([a['name'],en(a['name'],a['code']),round(v[0],2),round(v[1],2)])
  item[2].append(g)
 else:
  for c in C:
   if c['provinceCode']!=pc:continue
   direct='直辖' in c['name'];seat=None
   if not direct:
    seat,k=find(c['name'],c['code']);kind['C'+k]+=1
    if not seat:miss.append((c['code'],c['name']));continue
    if k not in 'SW':cent.append((c['name'],k,seat))
    g=[c['name'],en(c['name'],c['code']),round(seat[0],2),round(seat[1],2),[]];item[2].append(g)
   for a in A:
    if a['cityCode']!=c['code'] or a['name'].endswith('区') and not a['name'].endswith(('林区','特区')) or a['name']=='市辖区':continue
    v,k=find(a['name'],a['code'],seat);kind[k]+=1
    if not v:miss.append((a['code'],a['name']));continue
    if seat and km(v,seat)>450:print('far',c['name'],a['name'],round(km(v,seat)))
    if direct:item[2].append([a['name'],en(a['name'],a['code']),round(v[0],2),round(v[1],2),[]])
    else:g[4].append([a['name'],en(a['name'],a['code']),round(v[0],2),round(v[1],2)])
 out.append(item)
json.dump(out,open('cn_out.json','w'),ensure_ascii=False,separators=(',',':'))
print('spelling',fixed);print(kind,len(miss),miss,sum(len(p[2]) for p in out),sum(len(g[4]) for p in out for g in p[2]))
pts=[(a[2],a[3],a[0]) for p in out for g in p[2] for a in g[4]];d=collections.defaultdict(list)
for a in pts:d[a[:2]].append(a[2])
print('same point',[v for v in d.values() if len(v)>1][:20])
print(len(odd),odd)
print('centroid only',cent)
