#!/bin/sh
set -eu
D=outputs/Souluna/model/synthesis
work/ml/bin/python "$D/prepare.py"
work/ml/bin/mlx_lm.lora --model work/gemma --train --mask-prompt --data "$D/data" --num-layers 6 --batch-size 2 --iters 28 --learning-rate 0.000015 --steps-per-report 2 --steps-per-eval 7 --val-batches -1 --save-every 7 --adapter-path "$D/run" --max-seq-length 384 --seed 218
