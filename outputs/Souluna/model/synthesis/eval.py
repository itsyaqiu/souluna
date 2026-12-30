from engine import *
import sys,time
from mlx_lm import load
m,t=load('work/gemma',adapter_path=None if sys.argv[1]=='base' else str(P/sys.argv[1]))
with (P/(sys.argv[1]+'.jsonl')).open('w') as f:
 for i,row in enumerate(json.loads((P/'holdout.json').read_text())):
  start=time.monotonic()
  a=infer(m,t,messages(*row))
  print(json.dumps(dict(i=i,answer=a,seconds=round(time.monotonic()-start,2)),ensure_ascii=False),file=f,flush=True)
