from search import *
from geometry import *
from rulers import read_chart
from itertools import combinations
from collections import Counter
src=(root/'sources.md').read_text(encoding='utf8')
assert len(rows)==1412
ix=['pairs','synastry','synastry_overlay','transit']
allrows=rows+[r for k in ix for r in collection(k)]
assert len(allrows)==len(set(r['id'] for r in allrows))==5535
for r in allrows:
    assert all(r.get(k) for k in ('title','title_en','text','text_en','refs','category','domain'))
    assert all('|'+ref+'|' in src for ref in r['refs'])
    if r['domain'] in ('tarot','astro'):assert not re.search('[\u4e00-\u9fff]',r['text_en'])
for coll,folder in [('core','markdown'),('lookup','lookup/markdown')]:
    expected=Counter(r['id'] for r in allrows if r['collection']==coll)
    for lang in ['zh','en']:
        actual=Counter(i for file in (root/folder/lang).glob('*.md') for i in re.findall(r'^## .*?\[([\w.]+)\]$',file.read_text(encoding='utf8'),re.M))
        assert expected==actual
cards=[x['id'] for x in rows if x['category']=='单牌']
assert len(cards)==78
assert set(combinations(cards,2))=={tuple(x['card_ids']) for x in collection('pairs')}
for tag in ['love','career','money','reunion']:
    assert {r['card_id'] for r in lookup(topic=tag)}==set(cards)
assert len({(r['source_house'],r['target_house']) for r in rows if 'source_house' in r})==144
assert len({(r['day_stem'],r['month_branch']) for r in rows if 'month_branch' in r})==120
assert len({r['day_pillar'] for r in rows if 'day_pillar' in r})==60
assert len(lookup(category='本命相位'))==214
for mode in ['synastry','transit']:
    assert len({(r['planet_a'],r['planet_b'],r['aspect']) for r in collection(mode)})==500
assert len(collection('synastry_overlay'))==120
assert pair(cards[21],cards[1])==pair(cards[1],cards[21])
cases='''tarot 月亮逆位 019
tarot Death reversed 014
tarot 星币三事业 career.67
tarot Six of Cups reconciliation reunion.42
tarot 复合五牌阵 spread.02
astro 七飞十 146
astro 7th house ruler in the 10th house 146
astro 太阳返照地点 solar.02
astro 次限月相 progress.03
astro Venus in Gemini sign.Venus.Gemini
astro Moon square Saturn natal.Moon.square.Saturn
astro 火星落七宫 house.Mars.7
astro 定位星链终点 condition.03
astro Composite houses and angles composite.03
bazi 甲见庚 033
bazi 起运时间 timing.02
bazi 甲木寅月调候 climate.1
bazi Jia Day Master in Yin month month.Jia.Yin
bazi 甲子日柱 day.1
bazi Seven Killings pattern pattern.2
dialogue 语言切换 state.06
dialogue Draw continuity and clarifiers state.05'''
for case in cases.splitlines():
    d,rest=case.split(' ',1);q,key=rest.rsplit(' ',1)
    assert retrieve(d,q,1)[0]['id']==d+'.'+key,case
assert lookup('synastry',planet_a='Moon',planet_b='Saturn',aspect='square')[0]['id']!=lookup('synastry',planet_a='Saturn',planet_b='Moon',aspect='square')[0]['id']
assert midpoint(350,10)==[0] and midpoint(0,180)==[90,270]
assert aspects(359,2,{'conjunct':3})[0]['error']==3 and phase(270,0)==270
assert chain({'Moon':65,'Mercury':40,'Venus':192},'Moon')['terminal']=='Venus'
assert chain({'Venus':5,'Mars':32},'Mars')['cycle']==['Mars','Venus']
c=json.loads((root/'example.json').read_text())
a=read_chart(c)
assert a[6]['ruler_house']==10 and a[9]['ruler_house']==7
assert read_chart(dict(c,rulership='modern'))[0]['ruler']=='Pluto'
print('PASS: 1412 core + 4123 lookup, both languages, reference keys, coverage, 22 keyword queries, geometry and ruler fixtures')
ids={r['id'] for r in allrows}
for line in (root/'examples.md').read_text(encoding='utf8').splitlines():
    if line.startswith('Refs · '):
        for rid in line[7:].split(' / '):assert rid in ids,rid
print('PASS: example references')
