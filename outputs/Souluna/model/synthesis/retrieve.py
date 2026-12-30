import json,re
from pathlib import Path
P=Path(__file__).parent
angles=json.loads((P/'angles.json').read_text())
examples=(P/'pairs.txt').read_text().splitlines()[:-4]+(P/'more.txt').read_text().splitlines()
def retrieve(clues,en,boundary,attempt):
 cards=[x['text'] for x in clues if x['source']=='tarot']
 related=[]
 directions=[]
 for card in cards:
  matches=[x for x in angles if x[en].lower() in card.lower()]
  if not matches:continue
  row=max(matches,key=lambda x:len(x[en]))
  directions.append(row[en]+' — '+row[2+en])
  if re.search('逆位|reversed',card,re.I):continue
  for n in range(int(en),len(examples),2):
   if row[en].lower() in examples[n].split('|')[3].lower():related.append(n-int(en))
 picks=[14] if boundary else ([0,2] if attempt else [6,8])
 if related and not boundary:
  idx=related[-1]
  group=[j for j in range(0,len(examples),2) if examples[j].split('|')[0]==examples[idx].split('|')[0] and j!=idx]
  picks=[group[0] if group else 6,idx]
 return [examples[n+int(en)].split('|') for n in picks],directions
