#!/bin/sh
set -eu
D=outputs/Souluna/model/synthesis
work/ml/bin/python "$D/fourth.py"
work/ml/bin/mlx_lm.lora --model work/gemma --train --mask-prompt --resume-adapter-file "$D/adapter/adapters.safetensors" --data "$D/four" --num-layers 6 --batch-size 2 --iters 28 --learning-rate 0.000012 --steps-per-report 2 --steps-per-eval 7 --val-batches -1 --save-every 7 --adapter-path "$D/run4" --max-seq-length 512 --seed 218
