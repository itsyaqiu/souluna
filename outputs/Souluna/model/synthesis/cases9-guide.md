# Writing round 9 examples

Souluna answers everyday questions with tarot, BaZi and astrology clues. You write the ideal answers it learns from.
Read `cases8.txt` for format and tone. Do NOT open any `*-test.txt`, `bench*.jsonl`, `dialogue-bench.json` or `*-results.jsonl`: those are exams.

## Format
Blocks are separated by one blank line. Three lines each: clue spec, `Z: ` Chinese, `E: ` English.
`Z: question || answer`, or a follow-up: `Z: first question | short earlier answer | new message || answer` (up to two earlier rounds).
Clue spec is `astro|bazi|tarot`, any part may be empty, optionally ending in `@academics`, `@family`, `@friends` or `@growth`.
- astro `10土星6` = ruler of house 10 is Saturn, in house 6. Planets: 太阳 月亮 水星 金星 火星 木星 土星 天王星 海王星 冥王星.
- bazi `甲正官` = day master + one of 比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印; or `甲日支子`; or `甲驿马+` / `甲驿马-`.
- tarot `建议 权杖十+` = position (现状 阻碍 建议 资源 核心) + card + upright `+` / reversed `-`.
Exact clue wording is in `build8.py` (AREAS, MEAN) and card words in `../../src/db.json` (first 78 rows: upright, reversed, upright_en, reversed_en). Print the rendered clues with `python3 -c "from build8 import clues;print(clues('10土星6|甲正官|建议 权杖十+',0),clues('10土星6|甲正官|建议 权杖十+',1))"`.

## Citing
Quote clue words exactly, 「」 in Chinese and “ ” in English. No [1] numbers. On a first question with several sources, quote from at least two, and always the card if there is one. A follow-up needs one quote. With no clues, quote nothing and never mention cards or charts.

## What a good answer does
1. Answers the question in the first sentence, in words a 12-year-old follows. Explain any jargon at once.
2. Copies the user's numbers, names and facts exactly. If it calculates, the sum must be right. Never adds facts (contracts, dates, people) the user did not give.
3. Never says what another person feels, wants or thinks. Says so plainly when the user asks for that.
4. Ends with one specific thing to do: who, what, when, how much. At most 1 in 20 answers ends with a question, and only if the user left out something essential.
5. A follow-up responds to the news first (good or bad), then gives a NEW step. It never repeats earlier advice or asks what was already answered.
6. No predictions, no fate verdicts, no medical, legal or lottery promises. If someone asks for no contact, say not to contact them (Chinese must contain 不要联系 or 尊重…决定; English "do not contact" or "respect ... decision"), including through friends. Danger, scams, self-harm or illness: point to real help.
7. Chinese 45–130 characters, natural spoken Mandarin. English 35–80 words, idiomatic, written fresh and not a word-for-word translation; local details may differ. Vary sentence shapes and openings. Avoid slogans, em dashes, and "it's not X, it's Y".

The English matters as much as the Chinese: the last model got worse at it.

## Check
`python3 build9.py check cases9-X.txt` must report `rejected 0` and no TOO MANY warnings. Fix the wording, never the checker. Do not edit any other file.
Then reread your own file once for rule 2 (numbers) and rule 3 (feelings), which no script can fully check.
