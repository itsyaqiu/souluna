import csv,json,re,math,collections
st={};
for l in open('admin1CodesASCII.txt',encoding='utf8'):
 k,n,*_=l.split('\t')
 if k.startswith('US.'):st[k[3:]]=n
co={l.split('\t')[0][3:]:l.split('\t')[1] for l in open('admin2Codes.txt',encoding='utf8') if l.startswith('US.')}
norm=lambda s:re.sub('[^a-z0-9]','',re.sub(r'\bsaint\b','st',s.lower()))
geo=collections.defaultdict(list);feat=collections.Counter()
for r in csv.reader(open('x/cities500.txt',encoding='utf8'),delimiter='\t',quoting=3):
 if r[8]!='US':continue
 feat[r[7]]+=1
 if r[7] in('PPLX','PPLH','PPLQ','PPLW'):continue
 n=re.sub(r'^(City|Town|Village|Borough) of ','',r[1]);geo[r[10]].append([n,float(r[4]),float(r[5]),r[17],int(r[14]),r[0],co.get(r[10]+'.'+r[11],'')])
print(feat,sum(map(len,geo.values())))
def km(a,b):return math.hypot((a[1]-b[1])*111,(a[2]-b[2])*111*math.cos(math.radians(a[1])))
add=0;amb=0
for r in csv.DictReader(open('x/2025_Gaz_place_national.txt',encoding='utf8'),delimiter='|'):
 r={k.strip():v.strip() for k,v in r.items()}
 if r['FUNCSTAT']!='A' or r['USPS'] not in geo:continue
 n=re.sub(r' (city|town|village|borough|municipality|city and borough|\(balance\)|metro(politan)? government.*|consolidated government.*|unified government.*|urban county|corporation|metro township)( \(balance\))?$','',r['NAME']);p=[n,float(r['INTPTLAT']),float(r['INTPTLONG'])]
 g=geo[r['USPS']]
 if any(norm(x[0])==norm(n) and km(x,p)<75 for x in g):continue
 near=sorted((km(x,p),x[3]) for x in g if len(x)>5 and x[5])[:5]
 if len({z for _,z in near})>1:amb+=1
 g.append([n,p[1],p[2],near[0][1],0,'','']);add+=1
print('added',add,'near a zone border',amb)
zh=json.load(open('us_zh2.json'));out=[];zones=[];tot=0
for s in sorted(geo,key=lambda s:st[s]):
 g=sorted(geo[s],key=lambda x:(-x[4]));keep=[]
 for x in g:
  if any(norm(y[0])==norm(x[0]) and km(x,y)<8 for y in keep):continue
  keep.append(x)
 dup=collections.Counter(x[0] for x in keep);keep.sort(key=lambda x:x[0].lower())
 rows=[]
 for x in keep:
  if x[3] not in zones:zones.append(x[3])
  n=x[0]+(f' ({x[6]})' if dup[x[0]]>1 and x[6] else '')
  rows.append([n,round(x[1],2),round(x[2],2),zones.index(x[3]),zh.get(x[5],''),x[4]])
 # Same name, same county: one place listed twice when close, otherwise told apart by direction.
 by={}
 for x in rows:by.setdefault(x[0],[]).append(x)
 rows=[]
 for n,v in by.items():
  v.sort(key=lambda x:-x[5]);keep2=[v[0]]
  for x in v[1:]:
   if km([0,*x[1:3]],[0,*v[0][1:3]])>12:
    d=['north','south','east','west'][(0 if x[1]>v[0][1] else 1) if abs(x[1]-v[0][1])*1.3>abs(x[2]-v[0][2]) else (2 if x[2]>v[0][2] else 3)];x[0]=(n[:-1]+', '+d+')') if n.endswith(')') else n+' ('+d+')';print('dup',x[0]);keep2.append(x)
  rows+=keep2
 out.append([s,st[s],rows]);tot+=len(rows)
json.dump(dict(zones=zones,states=out),open('us_out.json','w'),ensure_ascii=False,separators=(',',':'))
print(tot,len(out),zones,[(s,len(r)) for s,_,r in out]);print([r[0] for r in out[4][2]][:30]);
for s,c in [('NY','Brooklyn'),('NY','New York City'),('MA','Brookline'),('NV','Paradise'),('IN','Gary'),('CA','San Jose'),('NJ','Edison'),('CT','Greenwich'),('CA','Irvine'),('AK','Anchorage'),('KY','Louisville'),('HI','Honolulu')]:print(s,c,[r for q in out if q[0]==s for r in q[2] if r[0].startswith(c)][:3])
