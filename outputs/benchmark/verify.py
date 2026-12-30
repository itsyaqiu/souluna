import json,hashlib
from pathlib import Path
stats=[]
for name in ['gpt','gemma']:
 d=Path('work')/name
 files=set(json.loads((d/'model.safetensors.index.json').read_text())['weight_map'].values())
 for f in sorted(files):
  path=d/f
  rev,digest,*_=(d/'.cache/huggingface/download'/(f+'.metadata')).read_text().splitlines()
  with path.open('rb') as fd:actual=hashlib.file_digest(fd,'sha256').hexdigest()
  assert digest==actual
  stats.append(dict(model=name,file=f,bytes=path.stat().st_size,revision=rev,sha256=actual))
  print(f,'OK')
Path(__file__).with_name('weights.json').write_text(json.dumps(stats,indent=2))
