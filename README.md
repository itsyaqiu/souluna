# Souluna

Souluna is a bilingual web app for exploring BaZi (Four Pillars), Western astrology, Tarot and three traditional Chinese casting methods. Ask a question in Chinese or English and it answers in plain, conversational language, with references.

**Try it:** https://itsyaqiu.github.io/souluna/ (free, with AI-written answers up to a daily limit)

**Status:** in development. The public page uses Gemma 4 26B on Cloudflare Workers AI, within its free daily allowance. The version on the original Mac uses a smaller Gemma 4 model on the same machine and no outside AI service.

**Start here** · [App folder](outputs/Souluna/) · [Guide in Chinese](outputs/Souluna/README.md) · [Sources](outputs/Souluna/sources.md) · [Evaluation reports](reports/index.html) · [File inventory](FILES.tsv)

## What it does

- **Charts by default.** Questions are read from the BaZi and birth charts. Cards are drawn only when you press Draw or ask for them, for example “draw three cards”.
- **Three casting methods.** Xiao Liu Ren, Plum Blossom (Mei Hua Yi Shu) and Qi Men Dun Jia run only when you press Cast or name one in your question. They use the time you ask, or numbers you give for the first two, and need no birth details. The meanings come from [public-domain books](outputs/Souluna/knowledge/divination/), and the overall lean is scored with rules written for this project.
- **Local birth time.** BaZi day and hour pillars follow local time at the birthplace, with daylight saving time taken off. True solar time is an option. [How charts are calculated](outputs/Souluna/knowledge/bazi.md) covers this and the balancing elements (喜用神).
- **Bet with Souluna.** Press Bet, or dare it in your own words, and name one thing that will have a result soon. The page casts Xiao Liu Ren, Plum Blossom and Qi Men on the spot, and the majority of the three decides yes or no. You can give three numbers of your own for the first two. Over two years of hours, each method says yes about half the time. The AI has to say it outright and cannot change the side. You record the result, and the page keeps score for Souluna and for each method. You can save a bet as a picture, which is made on your device, and leave out what it was about. It is a traditional pastime, not a real forecast, and no money is involved.
- **Calculated facts, written by AI.** The page works out the charts, cards, casts and years. The model only puts them into words, and code checks names, houses and years before an answer is shown.
- **Clear about its limits.** Visas, court cases, lotteries, markets, pregnancy, lost pets and belongings, and results decided by examiners, reviewers or employers cannot be read from a chart, a card or a cast. The answer says so first, then covers strengths and what to do.
- **References.** Small numbers in an answer open a list of what each paragraph draws on, with links. Most chart lines link to their own sources.
- **Past, present and future.** Up to ten past years, this year and the next five, based on year pillars, balancing elements and Jupiter and Saturn transits, using rules written for this project. Past years are the same rules run backwards, so readers can compare them with what happened. You can mark each past year as good, mixed or hard, before seeing the reading if you like. From four marks on, the page shows how many matched and how many a random guess would match.
- **No assumptions about you.** A chart cannot show whether you already live abroad, have immigrated or are married. For those questions the app asks before it answers and remembers your choice for that chat.
- **Elements stay with their sources.** What an element means at work comes from practitioners' articles. The AI may not add lucky colors, directions, objects or ways to "add" an element.
- **City lists.** Birth cities come from lists covering China, the US and 240 other countries and regions, about 39,000 places. Choosing one fills in its coordinates and time zone.
- **Folded sections.** BaZi, birth chart and the outlook stay closed until clicked.
- **Two languages.** The language button also translates the questions and answers already on the page.

## Which model answers

| Answer | Written by |
|---|---|
| Full reading on the public page | **Gemma 4 26B** on Cloudflare, with the same prompts and checks |
| Full reading on the Mac | The original **Gemma 4 E4B** with the adapter switched off |
| Short cited answer, used on the Mac when a full reading fails its checks | Gemma 4 E4B with the **v4 LoRA adapter** |
| General guidance, shown when no AI answer is available | Offline rules, no model |

Later training rounds did not replace v4. Round 7 was a tie on using all sources (6 of 8 questions each). [Round 8](outputs/Souluna/model/synthesis/README8.md) passed 46 of 54 held-out questions against 50 for v4. [Round 9](outputs/Souluna/model/synthesis/report9.md) passed 86 of 94 against 91, and a blind review was tied at 38 wins each.

## The online AI

[online](outputs/Souluna/online/) holds the small service behind the public page. Each visitor gets about 20 answers a day, or about 5 once the site has had a busy day. All visitors share Cloudflare's free allowance, which covered roughly 270 answers a day when measured in December 2026. When either runs out, the page says so and shows what the charts contain.

The page sends the question, earlier messages in the chat and the chart, card or casting results used. It does not send the birth date, time or place from the form. Souluna does not store or log any of this unless a visitor chooses to share it with a rating. To count use, the service keeps a scrambled form of the visitor's address for about a day.

For a bet, the page sends what you typed about it, the date and the three casts, and Souluna does not store or log them. What you promise to do if Souluna wins is not sent. Your bets are kept in your own browser. After recording a result you can tick a box to share it. That sends the three votes, the outcome, whether you gave your own numbers and the language, never what the bet was about. Unticking the box removes it.

Marks on past years stay on the page and are gone after a reload, unless you tick the box to share them. That sends, for each marked year, how the reading rated it, your mark, whether the reading was hidden and which rules were used, plus the topic and language. It never sends the years, your birthday or your question.

The 👍 and 👎 buttons under each AI answer save the rating, reasons, topics, language and day. The question, answer and any suggestion are saved only when the visitor ticks the box to share them. Only the owner can read or delete these ratings.

## Run the current version on the original Mac

1. Open [the application folder](outputs/Souluna/) in Finder and double-click `start-local.command`. Alternatively, run the following from the folder containing this README.
2. Keep the terminal window open and visit [Souluna](http://127.0.0.1:4187/).
3. Look for **Local AI · Gemma 4** in the footer. The [status endpoint](http://127.0.0.1:4187/status) should show `local: true`, `reading: true` and `stale: false`. If `stale` is true, the code has changed since the server started, so launch it again.

```sh
cd outputs/Souluna
./start-local.command
```

Opening [index.html](outputs/Souluna/index.html) directly gives access to the bundled interface and local reference material. Model generation requires the local server. If generation fails or the app rejects an answer, it can display fallback guidance. The launcher can also select an older Qwen setup if the Gemma files are missing.

Guest access is available. Local account records stay in the current browser. Reloading ends the session and clears chats. Birth details stay in the browser only if you tick the box to remember them, and the birth form can delete them. Save any answers you want to keep before refreshing. The app does not automatically train on conversations.

On the Mac, the 👍 and 👎 buttons save a rating to `work/ratings/ratings.jsonl` on the same computer. Each entry holds the question, the answer, related earlier messages, the chart facts used and any reason you add. The birth date, time and place from the form are not included. The file stays out of Git, and **My ratings** at the bottom of the page can delete one entry or all of them.

## Checks

`./ci.sh` runs every check that needs no model weights: source quotations, the RAG library, the answer engine, the online service, app logic, the page build and an offline browser test. [GitHub Actions](.github/workflows/ci.yml) runs the same script on pull requests and on pushes to `main`.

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
| [Round 9](outputs/Souluna/model/synthesis/report9.md) · [Round 8](outputs/Souluna/model/synthesis/README8.md) | Why neither replaced v4, with all 94 round 9 answer pairs. |
| [Professional reading checks](outputs/Souluna/reading-check.md) | Eight v4 responses on house rulers, migration and overseas work. |
| [Round 7 in English](reports/round-7.html) · [Original comparison](outputs/Souluna/model/synthesis/report7.html) | Fixed chart and card evidence, 16 questions, two adapters, two prompt settings, 64 outputs. |
| [Round 7 training log](outputs/Souluna/model/synthesis/train7.log) · [Training examples](outputs/Souluna/model/synthesis/cases7.txt) · [Test inputs](outputs/Souluna/model/synthesis/bench7.jsonl) | Inspect the training run and compare the supplied clues with the responses. |

The original reports retain their original languages.

## Where the files live

All paths are relative to this workspace. The [inventory](FILES.tsv) lists every file in this repository with its size. Model weights, the Python environment, ZIP packages and design drafts are not in the repository. They exist only on the original Mac and are marked *local only* below.

| Path | Contents |
|---|---|
| [outputs/Souluna/src](outputs/Souluna/src/) | App source, visual assets, local account UI, question routing, reading logic, tests and build script. |
| [reading.py](outputs/Souluna/model/synthesis/reading.py) · [translate.py](outputs/Souluna/model/synthesis/translate.py) | Full readings with their checks, and translation when the language is switched. |
| [flights.json](outputs/Souluna/src/flights.json) · [planets.json](outputs/Souluna/src/planets.json) · [cites.js](outputs/Souluna/src/cites.js) | 144 house-ruler readings, 120 planet-in-house readings, and the links to their sources. |
| [findings.js](outputs/Souluna/src/findings.js) · [forecast.js](outputs/Souluna/src/forecast.js) · [plain.json](outputs/Souluna/src/plain.json) | What the charts show, the five-year outlook, and plain-language card meanings. |
| [cast.js](outputs/Souluna/src/cast.js) · [castread.js](outputs/Souluna/src/castread.js) · [divination.json](outputs/Souluna/src/divination.json) | The three casting methods: arithmetic, plain-language results, and 137 library entries built from [quoted sources](outputs/Souluna/knowledge/divination/). |
| [bet.js](outputs/Souluna/src/bet.js) · [bet.py](outputs/Souluna/model/synthesis/bet.py) | Bets: the form, the list and score, and the wording and checks behind them. |
| [poster.js](outputs/Souluna/src/poster.js) · [lived.js](outputs/Souluna/src/lived.js) | The picture of a bet, and the marks on past years with their comparison to guessing. |
| [places.js](outputs/Souluna/src/places.js) · [city data](outputs/Souluna/knowledge/places/) | The birth city lists and how they were made. |
| [clock.js](outputs/Souluna/src/clock.js) · [strength.js](outputs/Souluna/src/strength.js) | Birth time with daylight saving and true solar time, and the balancing elements. [Rules](outputs/Souluna/knowledge/bazi.md). |
| [library.js](outputs/Souluna/library.js) | 6,523 lookup entries, built from `db.json` and loaded only when someone opens the library or draws two cards. Keep it next to `index.html`. |
| [db.json](outputs/Souluna/src/db.json) · [topics.json](outputs/Souluna/src/topics.json) · [Sources](outputs/Souluna/sources.md) | Knowledge and topic files used by the web application. |
| [classics.json](outputs/Souluna/src/classics.json) · [builder and source texts](outputs/Souluna/knowledge/) | 250 entries from public-domain books, explained in plain Chinese with the original quote after it. The builder checks each quotation against the stored source text. Shown as sources under answers and not sent to the model. |
| [outputs/rag-v3](outputs/rag-v3/) · [Sources](outputs/rag-v3/sources.md) | Standalone bilingual library with 1,412 core entries and 4,123 optional combinations. Import coverage differs from the web app. |
| [outputs/Souluna/training](outputs/Souluna/training/) | Earlier datasets, routing examples, validation splits and metrics. |
| [outputs/Souluna/online](outputs/Souluna/online/) | The online AI service, its limits, and the test that keeps it identical to the local engine. |
| [outputs/Souluna/model/serve.py](outputs/Souluna/model/serve.py) | Local MLX server and deployed adapter selection. |
| [outputs/Souluna/model/synthesis](outputs/Souluna/model/synthesis/) | Gemma training scripts, LoRA adapters, evaluation inputs, generated text and HTML reports. |
| [fourth](outputs/Souluna/model/synthesis/fourth/) · [fifth](outputs/Souluna/model/synthesis/fifth/) · [sixth](outputs/Souluna/model/synthesis/sixth/) · [seventh](outputs/Souluna/model/synthesis/seventh/) | Adapter configuration. The weights are local only. The training branches are v4 → v5 → v6 and v4 → v7. |
| `work/gemma` · `work/ml` | *Local only.* Gemma base model and Python environment. |
| `work/gpt` · `work/qwen4` | *Local only.* Other models used in comparisons. |
| [Benchmark files](outputs/benchmark/) | Comparison records. |
| `outputs/Layouts` · `outputs/*.zip` | *Local only.* Design drafts and packaged snapshots. |

## Packages and reproducibility

A fresh clone opens the page but cannot write AI answers locally until the Gemma base, a compatible MLX environment and the v4 adapter weights are in place. Back up the adapter weights yourself, because Git ignores `.safetensors` files. To move the app to another Mac, keep the directory structure and recreate a compatible MLX environment. The Gemma base is `mlx-community/gemma-4-E4B-it-4bit` at revision `475b9088d29754a3379866cf5aeb6b41acd313c2`. The existing front-end dependency directory links to `work/site/node_modules`. On a fresh copy install dependencies from the lockfile in `outputs/Souluna/src` before rebuilding with `node build.cjs`.

To regenerate the original Round 7 comparison from saved results, run this in a **copy of the workspace**. The script overwrites `report7.html`. It does not retrain the model.

```sh
work/ml/bin/python outputs/Souluna/model/synthesis/report7.py
```

See [Round 7 run instructions](outputs/Souluna/model/synthesis/README7.md) for the original training commands. [English project documentation](outputs/Souluna/README.en.md) provides a shortcut back to this guide.

## Interpreting the results

A listed source means another author says something similar. It does not mean the reading is accurate. Most sources are individual astrology writers and BaZi practitioners who publish on their own sites. They often disagree, and none of them has reviewed this text.

The benchmark checks responses to supplied clues. It does not test birth-chart calculation, live retrieval or the predictive validity of divination. Numbered references locate quoted text. They cannot establish that a conclusion follows from that text. The small synthetic test sets overlap in themes and symbols with training examples. Results from different rounds use different test sets and should not be ranked by their percentages.

Souluna is intended for reflection and entertainment. Treat claims about future events or another person's feelings as speculative.
