from pathlib import Path
import json,sys
from mlx_lm import load
import mlx.core as mx
import mlx.nn as nn
p=Path(__file__).parent
def run(adapter):
 model,t=load(sys.argv[1],adapter_path=str(p/adapter))
 model.eval()
 stats=[]
 for row in (p/'topic-data/test.jsonl').read_text().splitlines():
  m=json.loads(row)['messages']
  pre=t.apply_chat_template(m[:-1],add_generation_prompt=True,tokenize=True)
  full=t.apply_chat_template(m,tokenize=True)
  assert pre==full[:len(pre)]
  x=mx.array(full);logits=model(x[None,:-1])[0,len(pre)-1:].astype(mx.float32)
  loss=nn.losses.cross_entropy(logits,x[len(pre):],reduction='sum').item()
  stats.append((len(full)-len(pre),loss))
 return dict(questions=len(stats),tokens=sum(a for a,b in stats),loss=sum(b for a,b in stats)/sum(a for a,b in stats))
results={name:run(name) for name in ('previous','adapter')}
print(results);(p/'topic-loss.json').write_text(json.dumps(results,indent=2))
