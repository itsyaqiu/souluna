"""Copy the checkpoint with the lowest validation loss to eighth/."""
from pathlib import Path
import json,re,shutil
P=Path(__file__).resolve().parent
s=re.sub(r'\x1b\[[0-9;]*m','',(P/'train8.log').read_text())
vals=[(float(v),int(i)) for i,v in re.findall(r'(?m)^\s*(\d+)\s+val\s+([\d.]+)',s)]
print(vals);assert len(vals)>=4  # stopped early once validation loss rose
loss,k=min(vals);assert k>1
dst=P/'eighth';dst.mkdir(exist_ok=True)
shutil.copyfile(P/f'run8/{k:07}_adapters.safetensors',dst/'adapters.safetensors')
cfg=json.loads((P/'run8/adapter_config.json').read_text());cfg.update(iters=k)
# Trained at 8. The server loads 20 and multiplies by 0.4, which is the same 8.
cfg['lora_parameters']['scale']=20.0
(dst/'adapter_config.json').write_text(json.dumps(cfg,indent=2));print('step',k)
