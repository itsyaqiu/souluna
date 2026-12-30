"""Python 3.9+ 本地关键词检索，供接入前检查数据。"""
import json,sys,re
from pathlib import Path
rows=[json.loads(x) for x in Path(__file__).with_name('knowledge.jsonl').read_text(encoding='utf8').splitlines()]
def norm(s):
    return re.sub(r'\s+','',s.lower())
def retrieve(domain,query,k=5):
    q=norm(query)
    english=bool(re.search('[a-zA-Z]',query))
    def score(x):
        terms=[norm(v) for v in [x['title'],*x['aliases'],x.get('english','')] if v]
        points=max([len(t)+50*(q==t) for t in terms if t in q] or [0])
        if english:
            for term in [x['title_en'],*x['aliases_en']]:
                if re.search(r'(?<![a-z0-9])'+re.escape(term.lower())+r'(?![a-z0-9])',query.lower()):
                    points=max(points,len(term)+50*(norm(term)==q))
        return 100*points+sum(q[i:i+2] in x['text'] for i in range(len(q)-1))
    data=[x for x in rows if x['domain']==domain and score(x)]
    return sorted(data,key=score,reverse=True)[:k]
if __name__=='__main__':
    if len(sys.argv)<3:sys.exit('python3 search.py tarot 死神逆位')
    for x in retrieve(sys.argv[1],' '.join(sys.argv[2:])):
        print(x['id'],x['text'],x['text_en'],'Refs',','.join(x['refs']))
