import engine,sys,json
from engine import P
from mlx_lm import load
model,t=load('work/gemma',adapter_path=str(P/'third'))
real=engine.infer
def trace(*args):
 out=real(*args);print(out,flush=True);return out
engine.infer=trace
types=['abt','abt','abt','abt','at','ab','at','abt']
for i,(q,c,en,*prev) in enumerate(json.loads((P/'holdout.json').read_text())):
 clues=[dict(source={'a':'astro','b':'bazi','t':'tarot'}[k],text=v) for k,v in zip(types[i],c)]
 result=engine.synthesize(model,t,dict(question=q,language='English' if en else '中文',clues=clues,prior=' '.join(prev)))
 print(i,result.get('reason','OK'),flush=True)
