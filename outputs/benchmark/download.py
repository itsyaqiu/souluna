from huggingface_hub import snapshot_download
from concurrent.futures import ThreadPoolExecutor
def get(pair):
 name,sha=pair
 print(snapshot_download('mlx-community/'+name,revision=sha,local_dir='work/'+name.split('-')[0],max_workers=5))
list(ThreadPoolExecutor(2).map(get,[('gpt-oss-20b-MXFP4-Q4','f356f2747216d7e98fee755df25987459fc19089'),('gemma-4-E4B-it-4bit','475b9088d29754a3379866cf5aeb6b41acd313c2')]))
