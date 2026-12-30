#!/bin/sh
set -eu
D=outputs/Souluna/model/synthesis
work/ml/bin/mlx_lm.lora -c "$D/train8.yaml" --model work/gemma --train --mask-prompt --resume-adapter-file "$D/fourth/adapters.safetensors" --data "$D/nine" --num-layers 6 --batch-size 2 --iters 630 --learning-rate 0.00002 --steps-per-report 20 --steps-per-eval 126 --val-batches -1 --save-every 126 --adapter-path "$D/run9" --max-seq-length 896 --seed 99
