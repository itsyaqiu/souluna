# Souluna · English documentation

[Full English README and project map](../../README.md) · [English Round 7 report](../../reports/round-7.html) · [Reports by version](../../reports/index.html)

On the original Mac, double-click `start-local.command` in this directory. Keep the terminal open and go to [the local app](http://127.0.0.1:4187/). Full readings come from the original Gemma 4 E4B. The v4 adapter writes the shorter fallback answers. Training rounds 5 to 9 are experiments.

- [Application source](src/) and [local service](model/serve.py)
- [Training data](training/) and [Gemma experiments](model/synthesis/)
- [Round 9 comparison](model/synthesis/report9.md), [Round 7 configuration](model/synthesis/seventh/) and [original bilingual report](model/synthesis/report7.html)
- [Original Chinese guide](README.md)

The base model and environment live outside this directory in `../../work/gemma` and `../../work/ml`. A standalone copy of this folder can display the offline interface but requires those dependencies for local model generation.
