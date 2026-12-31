"""Copies the wording and rules of the local engine into shared.json, so the online version says and checks the same things."""
import json,re,sys
from pathlib import Path
P=Path(__file__).resolve().parent
sys.path.insert(0,str(P.parent/'model/synthesis'))
import engine,reading,translate,bet
rx=lambda p:[p.pattern,('i' if p.flags&re.I else '')+('s' if p.flags&re.S else '')] if hasattr(p,'pattern') else [p,'']
names='OUTSIDE MIND ASKMIND VAGUE GUESS OVER UP DOWN CREDIT SETTLED NOWYEAR ASKPAST CARD WHEN ASKRESULT SURE HINT NOWCAST ADVICE DECOR ADDING NOADD'.split()
pair=lambda d:{'.'.join(k):list(v) for k,v in d.items()}
data=dict(elements=reading.ELEMENTS,rx={n:rx(getattr(reading,n)) for n in names},early={k:rx(v) for k,v in reading.EARLY.items()},both={k:rx(v) for k,v in reading.BOTH.items()},
 stars=reading.STARS,num=reading.NUM,ord=reading.ORD,voice=reading.VOICE,chart=reading.CHART,drawn=reading.DRAWN,casted=reading.CASTED,castterms=reading.CASTTERMS,now=pair(reading.NOW),told=pair(reading.TOLD),
 terms=engine.TERMS,forbid=[[n,*rx(p)] for n,p in engine.FORBID],rules=translate.RULES,today=translate.TODAY,relative=reading.RELATIVE,judged=reading.JUDGED,lost=reading.LOST,losttips=reading.LOSTTIPS,words=translate.TERMS,gods=translate.GODS,bet=dict(kinds=bet.KINDS,names=bet.NAMES,keys=bet.KEYS,luck=bet.LUCK,rules=bet.RULES,sample=bet.SAMPLE,rx={n:rx(getattr(bet,n)) for n in('REFUSE','PROMISE','HEDGE','NO','AGAINST','LOSS')}))
out=json.dumps(data,ensure_ascii=False,indent=1)+'\n'
if __name__=='__main__':(P/'shared.json').write_text(out,encoding='utf8')
