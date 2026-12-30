#!/bin/sh
set -eu
D=outputs/Souluna/model/synthesis
work/ml/bin/mlx_lm.lora -c "$D/train8.yaml" --model work/gemma --train --mask-prompt --resume-adapter-file "$D/fourth/adapters.safetensors" --data "$D/eight" --num-layers 6 --batch-size 2 --iters 216 --learning-rate 0.00003 --steps-per-report 12 --steps-per-eval 36 --val-batches -1 --save-every 36 --adapter-path "$D/run8" --max-seq-length 896 --seed 88
