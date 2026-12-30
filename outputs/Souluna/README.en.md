# Souluna · English documentation

[Full English README and project map](../../README.md) · [English Round 7 report](../../reports/round-7.html) · [Reports by version](../../reports/index.html)

On the original Mac, double-click `打开灵犀.command` in this directory. Keep the terminal open and go to [the local app](http://127.0.0.1:4187/). The live model is Gemma 4 E4B with the v4 adapter. Round 7 remains experimental.

- [Application source](src/) and [local service](model/serve.py)
- [Training data](training/) and [Gemma experiments](model/synthesis/)
- [Round 7 weights](model/synthesis/seventh/) and [original bilingual report](model/synthesis/report7.html)
- [Original Chinese guide](README.md)

The base model and environment live outside this directory in `../../work/gemma` and `../../work/ml`. A standalone copy of this folder can display the offline interface but requires those dependencies for local model generation.
