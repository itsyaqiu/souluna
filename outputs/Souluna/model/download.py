from huggingface_hub import snapshot_download
import sys
snapshot_download('mlx-community/Qwen3-4B-Instruct-2507-4bit',revision='50d427756c6b1b2fe0c0a10f67fbda1fc8e82c1b',local_dir=sys.argv[1],allow_patterns=['*.json','*.safetensors','*.txt','*.jinja','README.md','LICENSE'])
