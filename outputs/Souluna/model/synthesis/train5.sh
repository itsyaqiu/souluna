#!/bin/sh
set -eu
D=outputs/Souluna/model/synthesis
work/ml/bin/mlx_lm.lora --model work/gemma --train --mask-prompt --resume-adapter-file "$D/fourth/adapters.safetensors" --data "$D/new-topics" --num-layers 6 --batch-size 2 --iters 24 --learning-rate 0.000008 --steps-per-report 2 --steps-per-eval 6 --val-batches -1 --save-every 6 --adapter-path "$D/run5" --max-seq-length 512 --seed 218
