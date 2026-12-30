"""Conversation context: format earlier turns and drop questions already asked."""
import re
def turns(data,clean):
 rows=[dict(q=clean(x.get('q',''),240),a=clean(x.get('a',''),260)) for x in (data.get('history') or [])[-3:] if isinstance(x,dict)]
 rows=[x for x in rows if x['q']]
 if not rows and data.get('prior'):rows=[dict(q=clean(data['prior'],520),a='')]
 return rows
def script(rows,en):
 if not rows:return ''
 out=['Earlier conversation (do not ask again about anything settled here):' if en else '之前的对话（已经说清的事不要再问）：']
 for x in rows:
  out.append(('User: ' if en else '用户：')+x['q'])
  if x['a']:out.append(('You: ' if en else '你的回答：')+x['a'])
 return '\n'.join(out+['Now the user says:' if en else '现在用户说：'])
def sentences(s):
 return re.findall(r'[^。！？.!?]+[。！？.!?]+[”’"」]?(?:\[\d+\])*\s*|[^。！？.!?]+$',s)
def grams(s):
 s=re.sub(r'\[\d+\]','',s).lower()
 words=set(re.findall(r"[a-z']+",s))-set('a an the to of is are do does you your it in on for and or what how can could would will be this that with'.split())
 zh=''.join(re.findall('[一-鿿]',s))
 return words|{zh[i:i+2] for i in range(len(zh)-1)}
def question(s):return bool(re.search(r'[？?][”’"」]?(?:\[\d+\])*\s*$',s))
def same(a,b,limit):
 a,b=grams(a),grams(b)
 return bool(a and b) and len(a&b)/min(len(a),len(b))>=limit
def fresh(out,rows):
 """Remove questions that repeat one the assistant already asked."""
 asked=[s for x in rows for s in sentences(x['a']) if question(s)]
 return ''.join(s for s in sentences(out) if not(question(s) and any(same(s,a,.6) for a in asked))).strip()
def stale(out,rows):
 """Return sentences that repeat earlier advice almost word for word."""
 told=[s for x in rows for s in sentences(x['a']) if len(grams(s))>5]
 return [s for s in sentences(out) if len(grams(s))>5 and any(same(s,a,.6) for a in told)]
