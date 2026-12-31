# World cities outside China and the US, grouped by country. Uses world_rows.json and world_zh.json from world_zh.py, and names.json (country names from the browser's own list).
import unicodedata,json,subprocess,collections,re,os
rows=json.load(open('w/world_rows.json'));zh=json.load(open('w/world_zh2.json'));names=json.load(open('w/names.json'))
f=lambda x:('%.2f'%float(x)).rstrip('0').rstrip('.')
adm={l.split('\t')[0]:l.split('\t')[2] for l in open('admin1CodesASCII.txt',encoding='utf8').read().splitlines()}
zones=sorted({r[17] for r in rows});by=collections.defaultdict(list)
for r in rows:by[r[8]].append(r)
FIX={'李斯腓':'累西腓','萨尔斯堡':'萨尔茨堡','古里提巴':'库里蒂巴','叶里温':'埃里温','加地夫':'卡迪夫','首尔特别市':'首尔'};alts=json.load(open('w/alts.json'));filled=[]
# Checked by hand: names that Wikidata lacks, gives for a district, or spells unusually.
HAND={k:v for l in '''JP Tokyo 东京|JP Saitama 埼玉|JP Kawasaki 川崎|KR Seongnam-si 城南市|KR Anyang-si 安养市|KR Kimhae 金海市|KR Uijeongbu-si 议政府市|KR Paju 坡州市|KR Masan 马山|KR Gumi 龟尾市|AT Graz 格拉茨|VA Vatican City 梵蒂冈|AU Sunshine Coast 阳光海岸|AU Central Coast 中央海岸|AU Darwin 达尔文|CA Hamilton 汉密尔顿|DE Köln 科隆|DE Dresden 德累斯顿|NZ Auckland 奥克兰|BR Natal 纳塔尔|BR Niterói 尼泰罗伊|BR Guarulhos 瓜鲁柳斯|BR Santo André 圣安德烈|ID Makassar 望加锡|ID Banjarmasin 马辰|CU Santiago de Cuba 圣地亚哥|BO Santa Cruz de la Sierra 圣克鲁斯|AR San Miguel de Tucumán 图库曼|SG Bukit Timah 武吉知马|SG Bukit Panjang New Town 武吉班让|SG Kampong Pasir Ris 巴西立|SG Queenstown Estate 女皇镇|GB Kingston upon Hull 赫尔|GB Newcastle upon Tyne 纽卡斯尔|EC Ibarra 伊瓦拉|CI Marcory '''.split('|') for k,v in [l.rsplit(' ',1)]}
out=[];n=0
for c,v in by.items():
 v.sort(key=lambda r:-int(r[14]));count=collections.Counter(r[1] for r in v);seen=set();lines=[]
 for r in v:
  name=r[1].replace('|',' ')
  if c=='FR' and re.match(r'Paris \d',name):continue# districts of Paris
  if count[r[1]]>1 and adm.get(c+'.'+r[10])!=r[1]:name+=', '+adm.get(c+'.'+r[10],r[10])
  if name in seen:continue
  seen.add(name);z=zh.get(r[0],'')
  z=re.sub('(?:广域|特别)市$','',FIX.get(z,re.sub('站$','',z)))
  if not re.fullmatch('[一-鿿·（）]{1,14}',z):z=''
  # Large cities without a Wikidata name: the shortest Chinese name GeoNames lists.
  if not z and int(r[14])>=150000:
   alt=[a for a in alts.get(r[0],[]) if re.fullmatch('[一-鿿]{2,8}',a)]
   if alt:z=min(alt,key=len);z=FIX.get(z,z);filled.append((r[1],z,alt[:4]))
  z=HAND.get(c+' '+r[1],re.sub('(?:广域|特别)市$','',z))
  lines.append((name,'|'.join([name,f(r[4]),f(r[5]),str(zones.index(r[17])),z,str(int(r[14])//1000) if int(r[14])>=20000 else '']).rstrip('|')));n+=1
 lines.sort(key=lambda x:unicodedata.normalize('NFD',x[0]).casefold().lstrip("'‘’"));out.append([c,names[c][0],names[c][1],'\n'.join(x[1] for x in lines)])
out.sort(key=lambda x:x[2])
json.dump(dict(zones=zones,lands=out),open('w/world.json','w'),ensure_ascii=False,separators=(',',':'));print(len(out),n,os.path.getsize('w/world.json'),sum('|' in l for x in out for l in x[3].split('\n')))
print(len(filled),filled[:70])
