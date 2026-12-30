"""Use identical plain ChatML boundaries for training and inference."""
import sys,json
from pathlib import Path
p=Path(sys.argv[1])
template="""{% for m in messages %}{{ '<|im_start|>' + m['role'] + '\\n' + m['content'] + '<|im_end|>\\n' }}{% endfor %}{% if add_generation_prompt %}{{ '<|im_start|>assistant\\n' }}{% endif %}"""
(p/'chat_template.jinja').write_text(template)
conf=p/'tokenizer_config.json'
data=json.loads(conf.read_text())
data['chat_template']=template
conf.write_text(json.dumps(data,ensure_ascii=False))
