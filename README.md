# Souluna · 灵犀

Souluna is a bilingual local web app for exploring Tarot, BaZi (Four Pillars) and Western astrology. Users ask one question in Chinese or English. The app selects relevant material and can combine it into one answer with numbered references.

**Start here** · [English evaluation report](reports/round-7.html) · [All reports](reports/index.html) · [Project files](outputs/Souluna/) · [File inventory](FILES.tsv)

The local app uses **Gemma 4 E4B with the v4 LoRA adapter**. Round 7 is an experiment. It cites all three sources in 6 of 8 multi-system questions, the same as v4 under the web prompt. Round 8 trained on 144 plain-language and follow-up examples. It passed 46 of 54 held-out questions against 50 for v4, so the local app still runs v4. See [round 8 notes](outputs/Souluna/model/synthesis/README8.md).

## Run on the original Mac

1. Open [the application folder](outputs/Souluna/) in Finder and double-click `打开灵犀.command`. Alternatively, run the following from the folder containing this README.
2. Keep the terminal window open and visit [Souluna](http://127.0.0.1:4187/).
3. Look for **Local AI · Gemma 4** in the footer. The [status endpoint](http://127.0.0.1:4187/status) should show `local: true`, `synthesis: true` and `version: 4`.

```sh
cd outputs/Souluna
./start-local.command
```

Opening [index.html](outputs/Souluna/index.html) directly gives access to the bundled interface and local reference material. Model generation requires the local server. If generation fails or the app rejects an answer, it can display fallback guidance. The launcher can also select an older Qwen setup if the Gemma files are missing.

Use the language switch in the header. Guest access is available. Local account records stay in the current browser. Reloading ends the session and clears chats. Birth details stay in the browser only if you tick the box to remember them, and the birth form can delete them. Save any answers you want to keep before refreshing. The app does not automatically train on conversations.

## Checks

`./ci.sh` runs every check that needs no model weights: source quotations, the RAG library, the answer engine, app logic, the page build and an offline browser test. [GitHub Actions](.github/workflows/ci.yml) runs the same script on pull requests and on pushes to `main`.

Answer quality needs the local model. From this folder, run `work/ml/bin/python outputs/Souluna/model/synthesis/dialogue_bench.py new out.jsonl` for ten follow-up conversations and read the answers. The automatic flags are only a first filter.

`src/test-reading.mjs` and the other browser tests on port 4187 call the running app. `test-reading.mjs` also overwrites `reading-check.md`.

## Reports and evidence

| Report | What to look for |
|---|---|
| [Model comparison](outputs/benchmark/report.html) · [Rubric](outputs/benchmark/rubric.md) | Anonymous responses from Qwen, GPT-OSS 20B and Gemma, with model identities available after review. |
| [Early synthesis experiments](outputs/Souluna/model/synthesis/report.html) | Historical output comparisons during development. |
| [Round 4](outputs/Souluna/model/synthesis/report4.html) | Baseline for the current web configuration. |
| [Round 5](outputs/Souluna/model/synthesis/report5.html) | Academics, family, friendships and personal growth. |
| [Round 6](outputs/Souluna/model/synthesis/report6.html) | Instruction following, changed constraints and wording. These general scenarios do not measure chart interpretation. |
| [Professional reading checks](outputs/Souluna/reading-check.md) | Eight v4 responses on house rulers, migration and overseas work. |
| [Round 7 in English](reports/round-7.html) · [Original comparison](outputs/Souluna/model/synthesis/report7.html) | Fixed chart and card evidence, 16 questions, two adapters, two prompt settings, 64 outputs. |
| [Round 7 training log](outputs/Souluna/model/synthesis/train7.log) · [Training examples](outputs/Souluna/model/synthesis/cases7.txt) · [Test inputs](outputs/Souluna/model/synthesis/bench7.jsonl) | Inspect the training run and compare the supplied clues with the responses. |

The [offline reports ZIP](outputs/Souluna-Reports-EN.zip) contains a separate English guide, report viewer, original bilingual reports and Round 7 evaluation records. Extract it first and open `index.html`. The original reports retain their original languages.

## Where the files live

All paths are relative to this workspace. The [inventory](FILES.tsv) lists individual files, sizes and paths under the main application, benchmark, RAG and model directories. The [outputs folder](outputs/) contains older design and application snapshots as well as the active project.

| Path | Contents |
|---|---|
| [outputs/Souluna/src](outputs/Souluna/src/) | App source, visual assets, local account UI, question routing, reading logic, tests and build script. |
| [db.json](outputs/Souluna/src/db.json) · [topics.json](outputs/Souluna/src/topics.json) · [Sources](outputs/Souluna/sources.md) | Knowledge and topic files used by the web application. |
| [classics.json](outputs/Souluna/src/classics.json) · [builder and source texts](outputs/Souluna/knowledge/) | 250 entries from public-domain books, explained in plain Chinese with the original quote after it. The builder checks each quotation against the stored source text. Shown as sources under answers and not sent to the model. |
| [outputs/rag-v3](outputs/rag-v3/) · [Sources](outputs/rag-v3/sources.md) | Standalone bilingual library with 1,412 core entries and 4,123 optional combinations. Import coverage differs from the web app. |
| [outputs/Souluna/training](outputs/Souluna/training/) | Earlier datasets, routing examples, validation splits and metrics. |
| [outputs/Souluna/model/serve.py](outputs/Souluna/model/serve.py) | Local MLX server and deployed adapter selection. |
| [outputs/Souluna/model/synthesis](outputs/Souluna/model/synthesis/) | Gemma training scripts, LoRA adapters, evaluation inputs, generated text and HTML reports. |
| [fourth](outputs/Souluna/model/synthesis/fourth/) · [fifth](outputs/Souluna/model/synthesis/fifth/) · [sixth](outputs/Souluna/model/synthesis/sixth/) · [seventh](outputs/Souluna/model/synthesis/seventh/) | Selected adapter weights and configuration. The training branches are v4 → v5 → v6 and v4 → v7. |
| [work/gemma](work/gemma/) · [work/ml](work/ml/) | Gemma base model and the existing Python environment. |
| [work/gpt](work/gpt/) · [work/qwen4](work/qwen4/) · [Benchmark files](outputs/benchmark/) | Other local models and comparison records. |
| [Layouts](outputs/Layouts/) · [Login preview](outputs/work/login6.png) | Design explorations and a mobile sign-in screenshot. |

## Packages and reproducibility

[Round 5 ZIP](outputs/Souluna-v5-comparison.zip) · [Round 6 ZIP](outputs/Souluna-v6-comparison.zip) · [Round 7 ZIP](outputs/Souluna-v7-comparison.zip) · [Bilingual RAG ZIP](outputs/bilingual-rag-v3.zip)

The comparison archives contain adapters and experimental records. To move the app to another Mac, keep the directory structure and recreate a compatible MLX environment. The Gemma base is `mlx-community/gemma-4-E4B-it-4bit` at revision `475b9088d29754a3379866cf5aeb6b41acd313c2`. The base weights and Python environment are separate from the comparison ZIPs. The existing front-end dependency directory links to `work/site/node_modules`. On a fresh copy install dependencies from the lockfile in `outputs/Souluna/src` before rebuilding with `node build.cjs`.

To regenerate the original Round 7 comparison from saved results, run this in a **copy of the workspace**. The script overwrites `report7.html`. It does not retrain the model.

```sh
work/ml/bin/python outputs/Souluna/model/synthesis/report7.py
```

See [Round 7 run instructions](outputs/Souluna/model/synthesis/README7.md) for the original training commands. [English project documentation](outputs/Souluna/README.en.md) provides a shortcut back to this guide.

## Interpreting the results

The benchmark checks responses to supplied clues. It does not test birth-chart calculation, live retrieval or the predictive validity of divination. Numbered references locate quoted text. They cannot establish that a conclusion follows from that text. The small synthetic test sets overlap in themes and symbols with training examples. Results from different rounds use different test sets and should not be ranked by their percentages.

Souluna is intended for reflection and entertainment. Treat claims about future events or another person's feelings as speculative.
