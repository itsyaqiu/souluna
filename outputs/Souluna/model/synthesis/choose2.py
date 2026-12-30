from engine import *
import shutil
rows=re.findall(r'(?m)^\s*(\d+)\s+val\s+([\d.]+)',re.sub(r'\x1b\[[0-9;]*m','',(P/'train2.log').read_text()))
print(rows)
val,k=min((float(v),int(i)) for i,v in rows if int(i)>1)
dst=P/'second';dst.mkdir(exist_ok=True)
shutil.copyfile(P/f'run2/{k:07}_adapters.safetensors',dst/'adapters.safetensors')
cfg=json.loads((P/'run2/adapter_config.json').read_text());cfg.update(iters=k)
(dst/'adapter_config.json').write_text(json.dumps(cfg,indent=2))
print(k,val)
