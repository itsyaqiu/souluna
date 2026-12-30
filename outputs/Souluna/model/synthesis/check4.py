from probes import *
from engine import synthesize
from mlx_lm import load
import sys
model,t=load('work/gemma',adapter_path=str(P/'fourth'))
for _,module in model.named_modules():
 if hasattr(module,"lora_a"):module.scale *= 0.4
for i,item in enumerate(probes()):
 if str(i) not in sys.argv:continue
 d=payload(*item)
 v=synthesize(model,t,d)
 print(i,v['answer'] or v.get('reason'),flush=True)
