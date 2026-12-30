import re,json,shutil
from pathlib import Path
p=Path(__file__).resolve().parent
rows=[(float(v),int(k)) for k,v in re.findall(r'(?m)^\s*(\d+)\s+val\s+([\d.]+)',re.sub(r'\x1b\[[0-9;]*m','',(p/'train.log').read_text())) if int(k) in (8,16,24,32)]
print(rows)
assert len(rows)==4
val,k=min(rows)
src=Path('work/next')
cfg=json.loads((src/'adapter_config.json').read_text())
cfg.update(iters=k,adapter_path='outputs/benchmark/selected')
dest=p/'selected'
dest.mkdir(exist_ok=True)
shutil.copyfile(src/f'{k:07}_adapters.safetensors',dest/'adapters.safetensors')
(dest/'adapter_config.json').write_text(json.dumps(cfg,indent=2))
print('selected',k,val)
