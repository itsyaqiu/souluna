#!/bin/sh
set -eu
cd "$(dirname "$0")"
python topics.py
python publish_topics.py
mlx_lm.lora --model "$1" --resume-adapter-file previous/adapters.safetensors --train --mask-prompt --data topic-data --num-layers 8 --batch-size 2 --iters 120 --learning-rate 0.000012 --steps-per-report 10 --steps-per-eval 40 --val-batches -1 --save-every 40 --adapter-path "$2" --max-seq-length 384 --seed 72
