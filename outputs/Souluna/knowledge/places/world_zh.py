# Chinese names for world cities, from Wikidata by GeoNames id.
import zipfile,json,urllib.request,urllib.parse,time,collections,sys
from concurrent.futures import ThreadPoolExecutor
z=zipfile.ZipFile('cities5000.zip');rows=[l.split('\t') for l in z.read(z.namelist()[0]).decode().splitlines()]
rows=[r for r in rows if r[8] not in('CN','HK','MO','TW','US') and r[7] not in('PPLX','PPLH','PPLQ','PPLW','PPLCH','PPLL')]
by=collections.defaultdict(list)
for r in rows:by[r[8]].append(r)
keep={}
for c,v in by.items():
 v.sort(key=lambda r:-int(r[14]))
 for i,r in enumerate(v):
  if int(r[14])>=50000 or r[7]=='PPLC' or i<5:keep[r[0]]=r
json.dump(list(keep.values()),open('w/world_rows.json','w'),ensure_ascii=False)
ids=list(keep);print(len(ids),len(by))
def get(part):
 q='SELECT ?g ?a ?b ?c WHERE{VALUES ?g{%s} ?i wdt:P1566 ?g. OPTIONAL{?i rdfs:label ?a FILTER(LANG(?a)="zh-hans")} OPTIONAL{?i rdfs:label ?b FILTER(LANG(?b)="zh-cn")} OPTIONAL{?i rdfs:label ?c FILTER(LANG(?c)="zh")}}'%' '.join('"%s"'%i for i in part)
 for k in range(4):
  try:
   r=urllib.request.urlopen(urllib.request.Request('https://query.wikidata.org/sparql',urllib.parse.urlencode(dict(query=q,format='json')).encode(),{'User-Agent':'city-list-builder/1.0','Accept':'application/json'}),timeout=60)
   return json.load(r)['results']['bindings']
  except Exception as e:err=e;time.sleep(3+3*k)
 print('failed',err);return None
out={}
with ThreadPoolExecutor(3) as ex:res=list(ex.map(get,[ids[i:i+500] for i in range(0,len(ids),500)]))
print('batches failed',sum(r is None for r in res))
for b in (b for r in res if r for b in r):
 v=next((b[k]['value'] for k in 'abc' if k in b),None)
 if v and b['g']['value'] not in out:out[b['g']['value']]=v
json.dump(out,open('w/world_zh.json','w'),ensure_ascii=False);print(len(out))
