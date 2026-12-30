from pathlib import Path
import json
p=Path(__file__).parent
src=p/'../src/topics.json'
rows=json.loads(src.read_text())
extra={'astro':['第九宫空着也有宫主星。远行相关的标志不能代表实际邀请或出行许可。','The ninth house still has a ruler when empty. Travel symbolism cannot establish an invitation or travel permission.'],'tarot':['牌面能帮助整理想法，但不能确认出行资格、行程或邀请。','Cards help organize thoughts. They cannot confirm eligibility, an itinerary or an invitation.'],'bazi':['没有驿马也不代表不能出国。具体行程还要看出行目的、时间和实际邀请。','No Traveling Horse does not rule out travel. Check the purpose, timing and any real invitation.']}
for r in rows:
 if r['topic']=='abroad' and r['domain'] in extra:
  r['missing']=extra[r['domain']]
  r['text']=r['text'].split('｜')[0]+'｜'+r['reason'][0]+r['limit'][0]+r['missing'][0]
  r['text_en']=r['text_en'].split(' | ')[0]+' | '+' '.join(r[k][1] for k in ['reason','limit','missing'])
src.write_text(json.dumps(rows,ensure_ascii=False,indent=1))
(p/'topics.jsonl').write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in rows))
