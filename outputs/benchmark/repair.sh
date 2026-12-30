#!/bin/sh
set -eu
d=outputs/benchmark
work/ml/bin/python "$d/repair_data.py"
work/ml/bin/mlx_lm.lora --model work/qwen4 --resume-adapter-file "$d"/selected/adapters.safetensors --train --mask-prompt --data "$d/repair" --num-layers 8 --batch-size 3 --iters 46 --learning-rate 0.000006 --steps-per-report 4 --steps-per-eval 23 --val-batches -1 --save-every 23 --adapter-path "$d/repaired" --max-seq-length 384 --seed 914
