import csv,json,urllib.request,urllib.parse
ids=[r[0] for r in csv.reader(open('x/cities5000.txt'),delimiter='\t',quoting=3) if r[8]=='US' and r[7]!='PPLX' and int(r[14])>=100000]
q='SELECT ?g ?a ?b ?c WHERE{VALUES ?g{%s} ?i wdt:P1566 ?g. OPTIONAL{?i rdfs:label ?a FILTER(LANG(?a)="zh-hans")} OPTIONAL{?i rdfs:label ?b FILTER(LANG(?b)="zh-cn")} OPTIONAL{?i rdfs:label ?c FILTER(LANG(?c)="zh")}}'%' '.join('"%s"'%i for i in ids)
r=urllib.request.urlopen(urllib.request.Request('https://query.wikidata.org/sparql',urllib.parse.urlencode(dict(query=q,format='json')).encode(),{'User-Agent':'city-list-builder/1.0','Accept':'application/json'}),timeout=60)
out={}
for b in json.load(r)['results']['bindings']:
 v=next((b[k]['value'] for k in 'abc' if k in b),None)
 if v:out[b['g']['value']]=v
json.dump(out,open('us_zh.json','w'),ensure_ascii=False);print(len(ids),len(out),list(out.values())[:400])
