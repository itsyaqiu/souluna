#!/bin/sh
set -eu
d=outputs/benchmark
sh "$d/train.sh" >"$d/train.log" 2>&1 || { tail -20 "$d/train.log"; exit 1; }
work/ml/bin/python "$d/select_best.py"
work/ml/bin/python "$d/bench.py" new >work/newbench.log 2>&1
work/ml/bin/python "$d/check.py"
