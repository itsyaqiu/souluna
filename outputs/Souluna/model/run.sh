#!/bin/sh
set -eu
cd "$(dirname "$0")"
python prepare.py
python template.py "$1"
mlx_lm.lora --model "$1" --train --mask-prompt --data data --num-layers 8 --batch-size 2 --iters 48 --learning-rate 0.000018 --steps-per-report 10 --steps-per-eval 16 --val-batches -1 --save-every 16 --adapter-path "$2" --max-seq-length 320 --seed 61
