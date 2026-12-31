"""Build src/divination.json: meanings for 小六壬, 梅花易数 and 奇门遁甲. Every quotation is checked against ../raw/."""
import json,re
from pathlib import Path
P=Path(__file__).resolve().parent;squash=lambda s:re.sub(r'\s+','',s)
RAW={k:squash((P.parent/'raw'/f).read_text(encoding='utf8')) for k,f in dict(YX='yuxiaji.txt',MH1='meihua1.txt',MH2='meihua2.txt',YB='yanbo.txt',TZ='tongzong.txt',DX='daxiang.txt').items()}
LINK=dict(YX='玉匣記',MH1='梅花易數/卷一',MH2='梅花易數/卷二',YB='煙波釣叟歌',TZ='奇門遁甲統宗',DX='周易/大象')
def lines(name,n):
 out=[l.split('|') for l in (P/name).read_text(encoding='utf8').splitlines()]
 assert all(len(x)==n for x in out),name;return out
def source(quote,*books):
 for b in books:
  if squash(quote) in RAW[b]:return b
 raise AssertionError(('quote not in source',quote,books))
rows=[]
def row(id,cat,title,title_en,zh,en,quote,src,*alias):
 assert not re.search('[一-鿿]',title_en+en),id
 rows.append(dict(id='cast.'+id,domain='cast',category=cat,school='公版典籍 / Public-domain classic',title=title,title_en=title_en,text=f'{title}｜{zh}。原文：「{quote}」',text_en=f'{title_en} | {en[0].upper()+en[1:]}.',quote=quote,refs=[src],sources=['https://zh.wikisource.org/wiki/'+LINK[src]],aliases=list(alias),aliases_en=[],collection='cast'))
small=[]
for i,(z,e,tone,q,zh,en,do,do_en) in enumerate(lines('small.txt',8)):
 s=source(q,'YX');small.append([z,e,int(tone),zh,en,do,do_en]);row(f'small.{i+1}','小六壬',z+'·小六壬',e+', Xiao Liu Ren',zh+'。'+do,en+'. '+do_en,q,s,z,'小六壬')
tri=[]
for z,face,e,q1,g,ge,q2,b,be in lines('trigrams.txt',9):
 s=source(q1,'MH2');source(q2,'MH2');tri.append([z,face,e,g,ge,b,be]);row('trigram.'+e.lower(),'梅花易数',f'{z}卦（{face}）生体与克体',f'{e} helping or pressing you',f'来帮你时：{g}。压着你时：{b}',f'When it helps: {ge}. When it presses: {be}',q1+'……'+q2,s,z+'卦')
bear={}
for k,tone,q,zh,en in lines('bearings.txt',5):
 s=source(q,'MH2');bear[k]=[int(tone),zh,en];row('bearing.'+k,'梅花易数',{'feed':'用生体','same':'体用比和','rule':'体克用','drain':'体生用','ruled':'用克体'}[k],{'feed':'The matter helps you','same':'You and the matter match','rule':'You have the upper hand','drain':'You keep giving','ruled':'The matter presses you'}[k],zh,en,q,s,'体用')
topics={}
for x in lines('plumtopics.txt',13):
 s=source(x[2],'MH2');v=x[3:];topics[x[0]]=[x[1],*[[v[2*i],v[2*i+1]] for i in range(5)]]
 row('topic.'+x[0],'梅花易数','占'+x[1]+'·体用五种情形',dict(work='Plans and work',study='Study and recognition',money='Money',love='Love and marriage',travel='Travel',home='Home',people='Meeting people',matter='Any matter')[x[0]]+', five cases','；'.join(f'{k}：{v[2*i]}' for i,k in enumerate(['用生体','比和','体克用','体生用','用克体'])),'; '.join(f'{k}: {v[2*i+1]}' for i,k in enumerate(['it helps you','you match','upper hand','you give','it presses'])),x[2],s,'占'+x[1])
hexa={};image=dict(re.findall(r'(?m)^#([^：\n]+)：(.+)$',(P.parent/'raw/daxiang.txt').read_text(encoding='utf8')))
for i,(z,e,zh,en) in enumerate(lines('hexagrams.txt',4)):
 q=image[z];source(z+'：'+q,'DX');hexa[z]=[e,zh,en];row(f'hexagram.{i+1:02d}','周易六十四卦',z+'卦',f'Hexagram {i+1}, {e}',zh,en,q.rstrip('。'),'DX',z,'第%d卦'%(i+1))
assert len(hexa)==64==len(image) and len(tri)==8 and len(small)==6 and len(topics)==8
qm=dict(gate={},star={},god={},sign={},use={})
for l in (P/'qimen.txt').read_text(encoding='utf8').splitlines():
 kind,z,e,tone,q,zh,en,*name=l.split('|');s=source(q,'TZ','YB');qm[kind][z]=[e,int(tone or 0),zh,en,*name,s] if kind=='sign' else [e,int(tone or 0),zh,en]
 title=name[0] if name else z if kind!='use' else zh
 row(f'qimen.{kind}.'+re.sub('[^a-z]+','-',e.lower()).strip('-')+('.'+z if kind=='use' else ''),'奇门遁甲',title+'·奇门遁甲',e+', Qi Men Dun Jia' if kind!='use' else 'For '+z+', '+e,zh,en,q,s,title,'奇门')
assert [len(v) for v in qm.values()]==[8,9,8,15,3],[len(v) for v in qm.values()]
assert len({r['id'] for r in rows})==len(rows)
(P.parents[1]/'src/divination.json').write_text(json.dumps(dict(small=small,tri=tri,bear=bear,topics=topics,hexa=hexa,qm=qm,rows=rows),ensure_ascii=False,indent=0)+'\n',encoding='utf8')
print(len(rows),'divination entries')
