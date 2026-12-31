# Souluna online AI

A small Cloudflare Worker that answers for the public page. It uses Gemma 4 26B on Workers AI, within the free daily allowance.

- `reading.js` words and checks readings. It is the counterpart of `model/synthesis/reading.py` and `translate.py`.
- `bet.js` writes and checks bets. It is the counterpart of `model/synthesis/bet.py`.
- `shared.json` holds the wording and rules, copied from the Python files. After changing those, run `python3 export.py`.
- `worker.js` accepts requests only from the public page, builds the prompt itself and limits each visitor to about 20 readings or bets a day. Once the site has used 900 points in a day (`BUSY`), a visitor gets about 5.
- `counter.js` counts use per visitor. Addresses are scrambled with a random key, and both are deleted after about a day.
- `ratings.js` keeps 👍 and 👎 from the page: rating, reasons, topics, language and day. The question, answer and suggestion are kept only when the visitor ticks the box to share them.
  It also keeps bets a visitor chooses to share: the three votes, the outcome, whether own numbers were used, language and day. The same goes for marks on past years (`/lived`): the rating, the mark, whether the reading was hidden and the rules used, without the years.
- `results.js` is the owner's page for ratings, shared bets and marked years, at `/results#KEY`. KEY is the `RESULTS_KEY` secret (`npx wrangler secret put RESULTS_KEY`). Without it the results stay closed.
- `test.mjs` checks that the online and local engines give identical results. It needs no account.

Questions, answers, bets and the chart, card or casting results are not stored or logged, apart from what a visitor chooses to share. The page does not send the birth date, time or place.

## Capacity

Measured in December 2026, a reading used about 37 of the 10,000 free [neurons](https://developers.cloudflare.com/workers-ai/platform/pricing/) a day and a follow-up about 27, so the whole site gets roughly 270 readings a day. An answer that fails its checks and is written again costs twice as much. Beyond that the page falls back to its own notes until the allowance returns at 00:00 UTC. More needs Cloudflare's paid Workers plan, at $0.011 per 1,000 neurons on top of the plan.

## Own domain

The page and the service can move to a domain of your own. `workers.dev` and `github.io` addresses often fail to load in mainland China. An own domain may help but is not certain to. Add the domain to Cloudflare, give the Worker a custom domain, set one for GitHub Pages, then change `ORIGINS` in `wrangler.jsonc` and `api` in `../src/online.json`, and rebuild.

## Publishing

To publish: `npm ci`, `npx wrangler login`, `npx wrangler deploy`, then put the address in `../src/online.json` and rebuild the page. To switch the online AI off, empty `api` in that file and rebuild.
