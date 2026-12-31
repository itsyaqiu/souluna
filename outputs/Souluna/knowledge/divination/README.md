# Casting methods

`build.py` turns the text files here into `src/divination.json` and checks that every quotation is in `../raw/`. `src/cast.js` does the arithmetic and `src/castread.js` puts the result into plain words.

| Method | How it is worked out | Source |
|---|---|---|
| Xiao Liu Ren (小六壬) | Count through six results by lunar month, day and hour, or by three numbers | [玉匣记](https://zh.wikisource.org/wiki/玉匣記) |
| Plum Blossom (梅花易数) | Year, month and day give the upper trigram, adding the hour gives the lower one and the moving line. One to three numbers can replace them | [梅花易数, vol. 1](https://zh.wikisource.org/wiki/梅花易數/卷一) and [vol. 2](https://zh.wikisource.org/wiki/梅花易數/卷二), with hexagram meanings from the [Great Image](https://zh.wikisource.org/wiki/周易/大象) |
| Qi Men Dun Jia (奇门遁甲) | The hourly rotating board, with the 拆补 rule for the board number | [奇门遁甲统宗](https://zh.wikisource.org/wiki/奇門遁甲統宗) and [烟波钓叟歌](https://zh.wikisource.org/wiki/煙波釣叟歌) |

## Choices where schools differ

- The day starts at 23:00. A leap month uses the number of the month it repeats.
- Time comes from the clock of the device, without solar time correction.
- In Qi Men, the centre palace and the star 天禽 lodge in the southwest (坤二).
- When one number is given for Plum Blossom, the hour supplies the lower trigram. This variant was chosen for the app.

## What was written for this project

- The plain Chinese and English wording. It follows the quoted line but is not a translation.
- The overall lean, from uphill to favorable. It adds up the tones in the text files with weights set in `castread.js`. No old book gives such a score and no practitioner has reviewed it.
- The English names of the results, gates, stars and hexagrams.

The source texts were converted to simplified characters. In `yanbo.txt`, 天央 was corrected to 天英, a variant listed on the source page.

`src/test-cast.cjs` checks worked examples from the books and 2,700 random casts. During development the boards were also compared with other open-source calculators, which gave the same results wherever they follow the same rules.
