#!/bin/sh
set -eu
D=outputs/Souluna/model/synthesis
work/ml/bin/python "$D/round2.py"
work/ml/bin/mlx_lm.lora --model work/gemma --train --mask-prompt --resume-adapter-file "$D/adapter/adapters.safetensors" --data "$D/extra" --num-layers 6 --batch-size 2 --iters 44 --learning-rate 0.000025 --steps-per-report 2 --steps-per-eval 11 --val-batches -1 --save-every 11 --adapter-path "$D/run2" --max-seq-length 384 --seed 218
