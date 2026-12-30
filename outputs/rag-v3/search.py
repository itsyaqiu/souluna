"""Offline baseline. Exact keys for computed facts, keyword ranking for questions."""
import json,sys,re,unicodedata
from pathlib import Path
from functools import lru_cache
root=Path(__file__).resolve().parent
def read(file):
    with file.open(encoding='utf8') as f:
        for line in f:yield json.loads(line)
rows=list(read(root/'knowledge.jsonl'))
@lru_cache(None)
def collection(name):
    if name=='core':return rows
    if name not in ('pairs','synastry','synastry_overlay','transit'):raise ValueError(name)
    return list(read(root/'lookup'/(name+'.jsonl')))
def lookup(index='core',**fields):
    return [r for r in collection(index) if all(k in r and r[k]==v for k,v in fields.items())]
def pair(a,b):
    ids=sorted([a,b])
    if a==b:raise ValueError('Distinct cards required')
    return lookup('pairs',card_ids=ids)[0]
def norm(s):
    return re.sub(r'[^a-z0-9\u4e00-\u9fff]','',unicodedata.normalize('NFKC',s).lower())
def terms(s):
    s=unicodedata.normalize('NFKC',s).lower()
    words=set(re.findall(r'[a-z0-9]+',s))-set('of a the in is to are an on and my how does what for'.split())
    for w in re.findall(r'[\u4e00-\u9fff]+',s):
        words.update(w[i:i+2] for i in range(len(w)-1))
    return words
def retrieve(domain,query,k=5,index='core'):
    q=norm(query);qt=terms(query)
    if not q:return []
    scores=[]
    for r in collection(index):
        if r['domain']!=domain:continue
        labels=[r['title'],r['title_en'],*r['aliases'],*r['aliases_en']]
        names=[norm(t) for t in labels if norm(t)]
        exact=any(t==q for t in names)
        sub=max([min(20,len(t)) for t in names if len(t)>=2 and t in q] or [0])
        match=max([len(terms(t)&qt) for t in labels]+[0])
        hits=len(qt&terms(r['text']+' '+r['text_en']))
        score=1000*exact+5*sub+12*match+hits
        if score:scores.append((score,r))
    return [r for _,r in sorted(scores,key=lambda x:-x[0])[:k]]
if __name__=='__main__':
    if len(sys.argv)<3:sys.exit('python3 search.py DOMAIN QUERY [core|pairs|transit|synastry|synastry_overlay]')
    for r in retrieve(sys.argv[1],sys.argv[2],index=sys.argv[3] if len(sys.argv)>3 else 'core'):
        print(r['id'],r['text'],'\n',r['text_en'],'\n',r['refs'])
