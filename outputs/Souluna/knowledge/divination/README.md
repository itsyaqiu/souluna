# Casting methods

`build.py` turns the text files here into `src/divination.json` and checks that every quotation is in `../raw/`. `src/cast.js` does the arithmetic and `src/castread.js` puts the result into plain words.

| Method | How it is worked out | Source |
|---|---|---|
| Xiao Liu Ren (小六壬) | Count through six results by lunar month, day and hour, or by three numbers | [玉匣记](https://zh.wikisource.org/wiki/玉匣記) |
| Plum Blossom (梅花易数) | Year, month and day give the upper trigram, adding the hour gives the lower one and the moving line. One to three numbers can replace them | [梅花易数, vol. 1](https://zh.wikisource.org/wiki/梅花易數/卷一) and [vol. 2](https://zh.wikisource.org/wiki/梅花易數/卷二), with hexagram meanings from the [Great Image](https://zh.wikisource.org/wiki/周易/大象) |
| Qi Men Dun Jia (奇门遁甲) | The hourly rotating board, with the 拆补 rule for the board number | [奇门遁甲统宗](https://zh.wikisource.org/wiki/奇門遁甲統宗) and [烟波钓叟歌](https://zh.wikisource.org/wiki/煙波釣叟歌) |

## Choices where schools differ

- The day starts at 23:00. A leap month uses the number of the month it repeats.
- Time comes from the clock of the device, with daylight saving time taken off and no solar time correction.
- In Qi Men, the centre palace and the star 天禽 lodge in the southwest (坤二).
- When one number is given for Plum Blossom, the hour supplies the lower trigram. This variant was chosen for the app.

## What practitioners say

- [Zi Yang Men](https://numerologytw.pixnet.net/blog/post/28917598) also counts 大安, 速喜 and 小吉 as good and 留连, 赤口 and 空亡 as bad, but says many questions are not a plain yes or no. Because everyone in the same two hours gets the same result, the author [asks each person for three numbers](https://numerologytw.pixnet.net/blog/post/28917572). The app offers that too.
- [Destiny Solver](https://www.destinysolver.com/articles/meihua-yishu) judges Plum Blossom by 体 and 用 as the app does, and allows casting by time or by numbers.
- In Qi Men the whole chart is the same for two hours ([Destiny Solver](https://www.destinysolver.com/qimen)). [Sean Chan](https://www.masterseanchan.com/blog/how-to-read-a-qi-men-dun-jia-qmdj-chart/) compares the day stem with the hour stem and warns that technical factors can cancel a chart that looks good. The app does not weigh all of those.
- The app does weigh 六仪击刑, 三奇入墓 and 时干入墓, quoted from 奇门遁甲统宗, and 空亡 as Destiny Solver [describes it](https://www.destinysolver.com/glossary/kongwang): neither the good nor the bad settles yet. The same site also explains [击刑](https://www.destinysolver.com/glossary/jixing) and [入墓](https://www.destinysolver.com/glossary/qimen-rumu).

## What was written for this project

- The plain Chinese and English wording. It follows the quoted line but is not a translation.
- The overall lean, from uphill to favorable. It adds up the tones in the text files with weights set in `castread.js`. The cutoffs for Plum Blossom and Qi Men sit at each method's own midpoint over two years of hours, so close to half the casts lean each way (47% yes for Qi Men). No old book gives such a score and no practitioner has reviewed it.
- The English names of the results, gates, stars and hexagrams.

The source texts were converted to simplified characters. In `yanbo.txt`, 天央 was corrected to 天英, a variant listed on the source page.

`src/test-cast.cjs` checks worked examples from the books and 2,700 random casts. During development the boards were also compared with other open-source calculators, which gave the same results wherever they follow the same rules.
