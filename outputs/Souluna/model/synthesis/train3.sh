#!/bin/sh
set -eu
D=outputs/Souluna/model/synthesis
work/ml/bin/python "$D/ground.py"
work/ml/bin/mlx_lm.lora --model work/gemma --train --mask-prompt --resume-adapter-file "$D/adapter/adapters.safetensors" --data "$D/grounded" --num-layers 6 --batch-size 2 --iters 30 --learning-rate 0.000014 --steps-per-report 2 --steps-per-eval 10 --val-batches -1 --save-every 10 --adapter-path "$D/run3" --max-seq-length 384 --seed 218
