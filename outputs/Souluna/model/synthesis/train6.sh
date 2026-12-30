#!/bin/sh
set -eu
D=outputs/Souluna/model/synthesis
work/ml/bin/mlx_lm.lora --model work/gemma --train --mask-prompt --resume-adapter-file "$D/fifth/adapters.safetensors" --data "$D/six" --num-layers 6 --batch-size 2 --iters 36 --learning-rate 0.000015 --steps-per-report 2 --steps-per-eval 6 --val-batches -1 --save-every 6 --adapter-path "$D/run6" --max-seq-length 896 --seed 218
