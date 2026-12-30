import re
def bind(raw,clues,en):
 # Never carry model-supplied citation numbers into the displayed text.
 raw=re.sub(r'\[\d+\]','',raw)
 used=set()
 def cite(m):
  phrase=m[1].strip()
  s=phrase.strip('.,，。；;').strip()
  suffix=phrase[phrase.rfind(s)+len(s):]
  if not (len(s)>=2 and s.lower() not in ('牌面','八字','星盘','正位','逆位','tarot','bazi','chart','house','the','and','of','in','to','with','your','upright','reversed')):return s+suffix
  pattern=(r'(?<![a-z0-9])'+re.escape(s)+r'(?![a-z0-9])') if en else re.escape(s)
  hits=[(i,h[0]) for i,c in enumerate(clues,1) if (h:=re.search(pattern,c['text'],re.I))]
  if len(hits)!=1:return s+suffix
  i,val=hits[0]
  used.add(i)
  if s[0].isupper():val=val[0].upper()+val[1:]
  return ('“'+val+'”' if en else '「'+val+'」')+f'[{i}]'+suffix
 # Match each opening mark with its own closing mark, so the ’ in “the user’s” does not end the quote.
 out=re.sub(r'「([^「」\n]{1,95})」|“([^“”\n]{1,95})”|"([^"\n]{1,95})"|‘([^‘’\n]{1,95})’',lambda m:cite([None,next(g for g in m.groups() if g is not None)]),raw)
 return out,used
