#!/bin/sh
set -eu
D=outputs/benchmark
M=outputs/Souluna/model
work/ml/bin/python "$D"/prepare.py
work/ml/bin/mlx_lm.lora --model work/qwen4 --resume-adapter-file "$M"/adapter/adapters.safetensors --train --mask-prompt --data "$D"/data --num-layers 8 --batch-size 2 --iters 32 --learning-rate 0.000008 --steps-per-report 4 --steps-per-eval 8 --val-batches -1 --save-every 8 --adapter-path work/next --max-seq-length 384 --seed 293
