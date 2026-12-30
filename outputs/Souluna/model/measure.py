from pathlib import Path
import sys,json,math
from mlx_lm import load
from mlx_lm.tuner.utils import load_adapters
import mlx.core as mx
import mlx.nn as nn
root=Path(__file__).parent
model,tok=load(sys.argv[1])
def measure():
 model.eval();stats=[]
 for line in (root/'data/test.jsonl').read_text().splitlines():
  ms=json.loads(line)['messages']
  p=tok.apply_chat_template(ms[:-1],tokenize=True,add_generation_prompt=True)
  full=tok.apply_chat_template(ms,tokenize=True)
  assert full[:len(p)]==p
  x=mx.array(full)
  pred=model(x[None,:-1])[0,len(p)-1:].astype(mx.float32)
  v=nn.losses.cross_entropy(pred,x[len(p):],reduction='sum').item()
  stats.append((len(full)-len(p),v))
 return dict(questions=len(stats),tokens=sum(a for a,b in stats),mean_loss=sum(b for a,b in stats)/sum(a for a,b in stats))
res={'base':measure()}
load_adapters(model,sys.argv[2])
res['tuned']=measure()
print(res)
(root/'test_loss.json').write_text(json.dumps(res,indent=2))
