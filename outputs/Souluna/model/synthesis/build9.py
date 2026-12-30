"""Round 9 data.  python build9.py check cases9-a.txt   checks one file
python build9.py          builds nine/ from cases8.txt and every cases9-?.txt"""
import collections,json,random,re,sys
from build8 import P,parse,capture
zh=lambda s:len(re.findall('[一-鿿]',s))
def locked():
 """Every question used in a test. Training must not contain them."""
 q=set()
 for f in ('bench5.jsonl','bench6.jsonl','bench7.jsonl'):q|={json.loads(l)['question'] for l in (P/f).read_text().splitlines()}
 q|={x[k] for x in json.loads((P/'dialogue-bench.json').read_text()) for k in('q1','q2')}
 for f in ('cases8-test.txt','cases9-test.txt'):
  for *_,d,_ in parse(f):q|={d['question'].split('\n')[0]}|{h['q'] for h in d['history']}
 return q
def lint(d,en,a):
 n=len(re.findall(r"[A-Za-z’']+",a)) if en else zh(a)
 if not (22<=n<=95 if en else 35<=n<=170):return 'length %d'%n
 if en and re.search('[一-鿿]',a):return 'Chinese in English answer'
 if not en and re.search(r'[A-Za-z]{4,}',re.sub(r'Python|Excel|offer|GitHub|Instagram|YouTube','',a)):return 'English in Chinese answer'
 if re.search(r'(他|她|对方|前任|双方|两个人)[^，。；]{0,6}(心里|其实|一定|肯定|还在想|放不下|在乎|后悔)|\b(he|she|they) (really|secretly|probably|clearly) (feel|love|want|miss|regret|care)',a,re.I):return 'guesses feelings'
 if re.search(r'\bthe tradeoff here\b|这说明你很可能',a,re.I):return 'stock phrase'
def load(path):
 """Return accepted rows and print problems."""
 good=[];bad=0;ban=locked()
 for g,en,d,a in parse(path):
  q=d['question'].split('\n')[0];why=None
  if ({q}|{h['q'] for h in d['history']})&ban:why='question is reserved'
  elif not a:why='no answer'
  else:
   seen,r=capture(d,a);why=lint(d,en,a) or (None if len(seen)==1 and r['answer'] else 'engine: '+str(r.get('reason') or 'repeats earlier advice'))
  if why:bad+=1;print(f'REJECTED [{why}] {q} || {a}')
  else:good.append((g,en,d,a,seen[0]))
 return good,bad
def shape(rows):
 for en in(0,1):
  x=[a for _,e,_,a,_ in rows if e==en]
  if not x:continue
  ask=sum(bool(re.search(r'[?？]$',a)) for a in x);first=collections.Counter(a[:4] if not en else ' '.join(a.split()[:2]) for a in x).most_common(3)
  print('EN' if en else 'ZH',len(x),'end with a question',ask,'most common openings',first)
  if len(x)>=30:
   if ask>len(x)*.06:print('  TOO MANY answers end with a question (limit 6%)')
   if first[0][1]>len(x)*.12:print('  TOO MANY answers open the same way (limit 12%)')
if __name__=='__main__':
 if sys.argv[1:2]==['check']:
  rows,bad=load(sys.argv[2]);shape(rows);print('accepted',len(rows),'rejected',bad);sys.exit(bool(bad))
 out={'train':[],'valid':[]};all_=[];seen={};total=0
 for f in ['cases8.txt']+sorted(p.name for p in P.glob('cases9-[a-z].txt')):
  rows,bad=load(f);total+=bad;split={}
  for g,en,d,a,m in rows:
   q=d['question'].split('\n')[0];key=(q,tuple(h['q'] for h in d['history']),str(d['clues']))
   if key in seen:print('DUPLICATE',f,seen[key],q);total+=1
   seen[key]=f;first=(d['history'] or [dict(q=q)])[0]['q']
   # A first question and its follow-ups stay together, in both languages.
   n=split.setdefault(first,g)
   out['valid' if n%13==5 else 'train'].append(dict(messages=m+[dict(role='assistant',content=a)]));all_.append((g,en,d,a,m))
 shape(all_);assert not total,total
 (P/'nine').mkdir(exist_ok=True)
 for k,v in out.items():
  random.Random(99).shuffle(v);print(k,len(v));(P/'nine'/(k+'.jsonl')).write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in v))
