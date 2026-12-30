from pathlib import Path
import re,json,math,random,collections,hashlib
p=Path(__file__).resolve().parent
out=p.parent/'training'
out.mkdir(exist_ok=True)
data=json.loads((p/'db.json').read_text())
def save(name,items):
 (out/name).write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in items))
def digest(s):return int(hashlib.sha256(s.encode()).hexdigest()[:12],16)
D={x['id']:x for x in data}
def label(x):
 a=x['id'].split('.')[1]
 if x['id'].startswith('edge.'):return 'calendar' if x.get('term') or x.get('zone') else x['domain']
 if a=='pair' or 'card_id' in x:return 'tarot'
 if x['domain']=='bazi':return {'timing':'luck','match':'match','star':'stars','method':'pattern','pattern':'pattern','climate':'pattern'}.get(a,'bazi')
 if x['domain']=='astro':
  if 'source_house' in x or 'traditional' in x or x['category']=='宫主星规则':return 'ruler'
  return {'overlay':'synastry','synastry':'synastry','syn':'synastry','composite':'composite','tr':'transit','transit':'transit','solar':'solar','progress':'progress'}.get(a,'astro')
 return x['domain']
def group(x):
 if 'stamp' in x:return x['stamp'][:4]
 if 'date' in x:return x['date'][:4]
 if 'card_id' in x:return x['card_id']
 if 'card_ids' in x:return '+'.join(sorted(x['card_ids']))
 if 'planet_a' in x:return 'planets:'+'+'.join(sorted([x['planet_a'],x['planet_b']]))
 if 'source_house' in x:return 'fly:'+str(sorted([x['source_house'],x['target_house']]))
 return x['id']
def split(g):
 if g.isdigit() and len(g)==4 and int(g)>=1901:
  return 'train' if int(g)<2061 else 'validation' if int(g)<2081 else 'test'
 return ('train' if digest(g)%10<8 else 'validation' if digest(g)%10==8 else 'test')
records={s:[] for s in ['train','validation','test']}
manifest=[];questions=[];answers=[];samples=[]
def example(x,lang):
 en=lang=='en';f='_en' if en else '';t=x.get('title'+f,'');b=re.split(r'｜| \| ',x['text'+f],maxsplit=1)[-1]
 key=x['id'];a=key.split('.')[1];n=digest(key)%4
 def T(c,e):return e if en else c
 if x.get('term'):
  tm=x['stamp'];q=T(f'按北京时间，{tm[:4]} 年{x["term"]}交节前后两分钟分别是什么年柱和月柱？按立春换年、节换月，说明时刻误差。',f'Using fixed UTC+8 and Lichun rollover, which year and month pillars apply two minutes before and after {x["text_en"].split(" ")[2]} {tm[:4]}? Include timing uncertainty.')
  b=T(f'历法库的交节时刻为 {tm}（UTC+8）。交节前两分钟为 {x["before"]}，后两分钟为 {x["after"]}。另一套太阳黄经算法给出 {x["independent"]}，两者相差约 {abs(x["delta_seconds"])} 秒。若出生瞬间位于两者之间，保留两案。',f'The calendar estimate is {tm} UTC+8. Two minutes before: {x["before"]}. Two minutes after: {x["after"]}. The independent longitude solution is {x["independent"]}, about {abs(x["delta_seconds"])} seconds apart. Keep both options for births between estimates.')
  ref=T('工具返回 · ','Tool facts · ')+json.dumps({k:x[k] for k in ('stamp','independent','before','after','delta_seconds')},ensure_ascii=False)
 elif x.get('date'):
  q=T(f'上海当地时间 {x["date"]} {x["time"]} 可以明确对应一个 UTC 时刻吗？',f'Does {x["date"]} {x["time"]} in Shanghai resolve to one UTC instant?')
  ref='Asia/Shanghai · UTC candidates = '+str(x['count'])
 elif a=='pair':
  q=T(f'我抽到了{t}。没有说明牌位或正逆位，怎么结合不同话题理解？',f'I drew {t}. How could I connect them across topics without assuming positions or reversals?')
  ref=' · '.join(D[k]['text'+f] for k in x['card_ids'])
 elif x.get('card_id'):
  c=D[x['card_id']];name=c['title'+f]
  topic={'love':T('感情','a relationship'),'reunion':T('复合','reconciliation'),'career':T('工作','work'),'money':T('财务习惯','money habits')}[x['topic']]
  q=T(f'问{topic}抽到{name}，正位、逆位各怎么读？给我一个现实的切入点。',f'What could {name} mean for {topic}, upright and reversed? Give me a practical angle.')
  ref=c['text'+f]+' · '+x['focus'+f]
 elif 'source_house' in x:
  i,j=x['source_house'],x['target_house']
  q=T(f'我的第{i}宫主星在第{j}宫，要从哪个领域看起？',f'In my chart the ruler of house {i} falls in house {j}. Which area should I start with?')
  ref=' → '.join(D['astro.%03d'%(24+k)]['text'+f] for k in [i,j])
 elif 'planet_a' in x or a=='overlay':
  q=T(f'排盘已确认「{t}」，怎么结合双方或不同星体的作用来读？',f'The chart confirms {t}. What might this mean in practice?')
  ref=t+' · '+str(x.get('angle',''))+('°' if 'angle' in x else '')
 elif t:
  q=T([f'{t}怎么理解？',f'请解释「{t}」并指出解读重点。',f'我正在学习{t}，应该先看什么？',f'能用简单的话讲讲{t}吗？'][n],[f'How should I interpret {t}?',f'Explain the main idea behind {t}.',f'I am studying {t}. Where should I start?',f'Can you explain {t} in plain language?'][n])
  ref=t
 else:
  q=T('请解释这个容易出错的问题。','Explain this potential source of confusion.')+' '+{'hk79':'Hong Kong, 1979-07-01','clock':'百刻 / ke','near':'2083 Lichun','pole':'Placidus polar circle','eight':'VIII / XI Waite','sola':'Sola-Busca'}.get(a,a)
  ref=key
 sys=T('你是灵犀。回答用户的具体问题，区分计算与象征，不预测必然事件。不要编造输入。','You are Souluna. Answer the specific question. Distinguish computation from symbolism. Avoid certain predictions and invented inputs.')
 user=q+'\n'+T('参考信息','Context')+' · '+ref
 return q,{'messages':[{'role':'system','content':sys},{'role':'user','content':user},{'role':'assistant','content':b}]}
for x in data:
 g=group(x);s=split(g);l=label(x)
 for lang in ['zh','en']:
  q,item=example(x,lang)
  assert all(m['content'] for m in item['messages'])
  rid=x['id']+'.'+lang
  # Keep lookup templates and repetitive ephemeris values outside the default generation corpus.
  use=x.get('collection')!='lookup' and (not x.get('term') or x['term']=='立春')
  if use:
   records[s].append(item)
   manifest.append(dict(split=s,line=len(records[s]),id=rid,group=g,route=l))
  if s=='test' or x.get('zone') or x['id']=='edge.2024.2':
   questions.append(dict(id=rid,question=q,split=s));answers.append(dict(id=rid,reference=item['messages'][-1]['content'],source=x['id']))
  if x.get('collection')!='lookup' and (not x.get('term') or x['stamp'][:4] in ['1920','1980','2020']) and s=='train':
   samples.append((l,q));samples.append((l,x.get('title' if lang=='zh' else 'title_en',q)))
for s,ls in records.items():save(s+'.jsonl',ls)
save('lineage.jsonl',manifest)
save('blind_questions.jsonl',questions);save('answer_key.jsonl',answers)
assert len({(m['group'],m['split']) for m in manifest})==len({m['group'] for m in manifest})
seed='''tarot|塔罗牌 逆位 正位 抽牌 牌阵 凯尔特十字 宝剑 圣杯 星币 权杖 大阿尔卡那|tarot cards;upright reversed;card spread;Cups Swords;Pentacles Wands
calendar|夏令时 交节 北京时间 时区 换日 立春 交节误差 出生时间|time zone;daylight saving;Lichun boundary;solar terms;time conversion
bazi|八字 日主 月令 藏干 日柱 十神 偏印 正官 日元 天干地支|BaZi;hidden stems;Ten Gods;day master;four pillars
luck|大运 流年 起运 岁运 流月 交运 顺排 逆排|luck cycle;annual pillar;decade pillar;luck timing
match|合婚 八字配对 夫妻宫 配偶宫 婚配|BaZi compatibility;spouse palace;partner indicators;marriage matching
stars|神煞 驿马 华盖 桃花 将星|auxiliary star;peach blossom;travelling horse;canopy star
pattern|调候 命局 格局 喜用神 身强 身弱 扶抑 取用|balancing elements;climate adjustment;chart pattern;useful god
astro|星盘 行星落宫 落座 本命 上升 星座 天顶 相位 容许度|natal chart;rising sign;planet placement;ascendant
ruler|七飞十 宫主星 宫主 命主星 守护星 飞宫 定位星|house ruler;chart ruler;rulership;dispositor
synastry|比较盘 叠宫 跨盘 他的金星落我 双人星盘|synastry;house overlay;interaspect;my partner's planet
composite|组合盘 戴维森 时空中点盘 黄经中点|composite chart;Davison;midpoint
transit|行运 行运盘 过境 逆行经过|transit;transiting;retrograde passes
solar|太阳返照 日返盘 日返 返照地点|solar return;birthday chart;return location
progress|次限 次限月亮 推运 一日一年 太阳弧|secondary progression;progressed Moon;solar arc
dialogue|保存资料 删除记录 语言切换 英文回答 重抽 换中文 记忆|remember;delete history;switch language;answer in English;my data'''
for row in seed.splitlines():
 l,c,e=row.split('|')
 for w in c.split()+e.split(';'):samples.extend([(l,w)]*4)
def features(q):
 parts=re.findall('[a-z0-9]+|[一-鿿]+',q.lower());out=set()
 for w in parts:
  if w.isascii():out.add(w);continue
  for n in (1,2,3):
   for i in range(len(w)-n+1):out.add(w[i:i+n])
 return out
counts=collections.defaultdict(collections.Counter)
for l,q in samples:counts[l].update(features(q))
labels=sorted(counts)
vocab=set().union(*counts.values())
# Class-balanced log frequency ratio, with additive smoothing.
weights={}
for w in sorted(vocab):
 raw=[math.log((counts[l][w]+.35)/(sum(counts[l].values())+len(vocab)*.35)) for l in labels]
 mu=sum(raw)/len(raw)
 if max(raw)-min(raw)>.6:weights[w]=[round((v-mu)*(.4 if len(w)==1 else 1),3) for v in raw]
def predict(q):
 score=[sum(weights[w][i] for w in features(q) if w in weights) for i in range(len(labels))]
 return labels[score.index(max(score))]
test='''tarot|圣杯五倒过来怎么解释|Should I read this card reversed
calendar|上海的夏令时是几点跳过|Was daylight saving active
bazi|日主地支的藏干是什么|Which hidden stems belong to my day pillar
luck|几岁开始走第一步大运|How long is my luck cycle
match|八字合婚看哪些地方|Explain my spouse palace
stars|驿马在年柱是怎么查的|Do I have the peach blossom star
pattern|八字调候怎么选喜用神|What is a balancing element
astro|上升星座能说明什么|How do I find my ascendant
ruler|第七宫主跑到第十宫有什么含义|Which planet is my chart ruler
synastry|两个人的比较盘怎么看|Read our synastry overlay
composite|戴维森跟组合盘有何不同|Is a Davison the same as a composite
transit|行运木星经过太阳|What if transiting Saturn hits twice
solar|日返盘的地点应该选哪里|Which location for my solar return
progress|推运月亮的次限月相|What is a progressed Moon
dialogue|请帮我删除记录|Can you switch language for this reading'''
result=[]
for row in test.splitlines():
 l,c,e=row.split('|')
 for q in (c,e):
  assert q not in [x[1] for x in samples]
  result.append(dict(question=q,expected=l,predicted=predict(q)))
save('router_checks.jsonl',result)
save('router_samples.jsonl',[dict(route=l,query=q) for l,q in samples])
(out/'router.json').write_text(json.dumps(dict(labels=labels,weights=weights,routes={x['id']:label(x) for x in data}),ensure_ascii=False))
stats={'examples':{s:len(ls) for s,ls in records.items()},'blind':len(questions),'router_train_rows':len(samples),'router_unique':len(set(samples)),'correct':sum(r['expected']==r['predicted'] for r in result),'checks':len(result)}
(out/'metrics.json').write_text(json.dumps(stats,indent=2))
print(stats);print([r for r in result if r['expected']!=r['predicted']])
