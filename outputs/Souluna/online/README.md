# Souluna online AI

A small Cloudflare Worker that answers for the public page. It uses Gemma 4 26B on Workers AI, within the free daily allowance.

- `reading.js` words and checks readings. It is the counterpart of `model/synthesis/reading.py` and `translate.py`.
- `bet.js` writes and checks bets. It is the counterpart of `model/synthesis/bet.py`.
- `shared.json` holds the wording and rules, copied from the Python files. After changing those, run `python3 export.py`.
- `worker.js` accepts requests only from the public page, builds the prompt itself and limits each visitor to about 20 readings or bets a day.
- `counter.js` counts use per visitor. Addresses are scrambled with a random key, and both are deleted after about a day.
- `ratings.js` keeps 👍 and 👎 from the page: rating, reasons, topics, language and day. The question, answer and suggestion are kept only when the visitor ticks the box to share them.
- `results.js` is the owner's page for those ratings, at `/results#KEY`. KEY is the `RESULTS_KEY` secret (`npx wrangler secret put RESULTS_KEY`). Without it the results stay closed.
- `test.mjs` checks that the online and local engines give identical results. It needs no account.

Questions, answers, bets and the chart, card or casting results are not stored or logged, apart from what a visitor chooses to share with a rating. The page does not send the birth date, time or place.

To publish: `npm ci`, `npx wrangler login`, `npx wrangler deploy`, then put the address in `../src/online.json` and rebuild the page. To switch the online AI off, empty `api` in that file and rebuild.
