from pathlib import Path
import json,re,shutil
P=Path(__file__).parent
s=re.sub(r'\x1b\[[0-9;]*m','',(P/'train3.log').read_text())
vals=[(float(v),int(i)) for i,v in re.findall(r'(?m)^\s*(\d+)\s+val\s+([\d.]+)',s)]
print(vals)
loss,k=min(vals)
assert k>1 and len(vals)==4
dst=P/'third';dst.mkdir(exist_ok=True)
shutil.copyfile(P/f'run3/{k:07}_adapters.safetensors',dst/'adapters.safetensors')
cfg=json.loads((P/'run3/adapter_config.json').read_text());cfg.update(iters=k)
(dst/'adapter_config.json').write_text(json.dumps(cfg,indent=2))
