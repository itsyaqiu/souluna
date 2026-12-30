from search import rows,retrieve
from pathlib import Path
sources=Path(__file__).with_name('sources.md').read_text(encoding='utf8')
assert len(set(x['id'] for x in rows))==len(rows)==338
assert all('|'+r+'|' in sources for x in rows for r in x['refs'])
cards=[x for x in rows if x['category']=='单牌']
assert len(set(x['title'] for x in cards))==78
for x in cards:
    assert x['upright'] and x['reversed']
    assert retrieve('tarot',x['title']+'逆位')[0]['id']==x['id']
for domain,q,title in [
('tarot','月亮逆位','月亮'),('tarot','死神逆位','死神'),('tarot','钱币王牌','星币一'),
('bazi','甲见庚','甲木日主十神表'),('bazi','子时换日','子时换日'),('bazi','寅藏干','寅支'),
('astro','月亮落七宫','月亮'),('astro','月亮落七宫','第七宫'),('astro','ASC','上升'),('astro','金星双子','双子座')]:
    hits=retrieve(domain,q,3)
    assert title in [x['title'] for x in hits] and all(x['domain']==domain for x in hits),(q,hits)
assert '庚为七杀' in retrieve('bazi','甲见庚')[0]['text']
from rulers import read_chart
import json
assert all(x['text_en'] and x['text'] for x in rows)
assert len({(x['source_house'],x['target_house']) for x in rows if 'source_house' in x})==144
for d,q,t in [('astro','7th house ruler in the 10th house','七宫主落十宫'),('astro','十宫主落七宫','十宫主落七宫'),('astro','七飞十','七宫主落十宫'),('tarot','The Moon reversed','月亮'),('bazi','Jia sees Geng','甲木日主十神表'),('astro','Scorpio ruler','天蝎座守护星')]:
    assert retrieve(d,q)[0]['title']==t,q
c=json.loads(Path(__file__).with_name('example.json').read_text())
a=read_chart(c)
assert a[6]['ruler']=='Venus' and a[6]['ruler_house']==10 and a[9]['ruler_house']==7
assert a[0]['ruler']=='Mars' and a[2]['ruler_house']==None
assert read_chart(dict(c,rulership='modern'))[0]['ruler']=='Pluto'
c.update(house_system='provided_cusps',cusps=[(341+30*i)%360 for i in range(12)],planets={'Jupiter':11})
assert read_chart(c)[0]['ruler_house']==2
print('OK: 338 bilingual records, 78 cards, 144 house pairs, 16 retrieval checks and chart fixtures')
