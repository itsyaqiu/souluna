#!/bin/sh
set -eu
cd "$(dirname "$0")"
if [ -x ../../work/ml/bin/python ] && [ -f ../../work/gemma/model.safetensors ] && [ -f model/synthesis/fourth/adapters.safetensors ]; then
  exec ../../work/ml/bin/python model/serve.py ../../work/gemma
elif [ -x ../../work/ml/bin/python ] && [ -e ../../work/qwen4/model.safetensors ]; then
  exec ../../work/ml/bin/python model/serve.py ../../work/qwen4
elif [ -x .venv/bin/python ] && [ -e base/model.safetensors ]; then
  exec .venv/bin/python model/serve.py base
else
  echo '请按 model/README.md 先安装本机环境并下载基础模型。'
  exit 1
fi
