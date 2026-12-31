# How BaZi charts are calculated

## Birth time

- The form takes the clock time at the birthplace. The page works out the exact moment from the time zone history.
- Year and month pillars change at a solar term. That is one moment for the whole world, so they are compared in UTC+8, like the calendar tables.
- Day and hour pillars use local time at the birthplace, with daylight saving time taken off. China had it in the summers of 1986 to 1991 and in parts of the 1940s.
- True solar time is an option. It uses the longitude of the birthplace and the equation of time. When it would give a different hour pillar, the page says so.
- Most of the practitioners we read use local time at the birthplace and correct it to true solar time. Destiny Solver and Sean Chan also take off daylight saving time ([Dong Yiqi](https://www.dongyiqi.com/course/knowledge-of-bazi-reading/18931), [Destiny Solver](https://www.destinysolver.com/articles/post-20261025-01), [Sean Chan](https://www.masterseanchan.com/bazi-calculator/)). Destiny Solver's own calculator makes the last step optional, because it matters mainly near the edge of an hour. [Zhang Ping](https://blog.sina.com.cn/s/blog_3f28a6260102ziqd.html) disagrees with all of them and converts everything to Beijing time. Here standard time is the default and true solar time is a choice.

`src/clock.js` works out daylight saving from the browser's own time zone data. `clock/check.py` lists every clock change in the IANA database, and `clock/build.cjs` compares the two and stores the few exceptions, mostly wartime clocks, in `src/clock.json`.

## Balancing elements (喜用神)

`src/strength.js` uses the support-and-restrain method (扶抑) with a seasonal check (调候).

1. Every stem and hidden stem adds points to its element. The month branch counts most: 40 of 100. The day branch adds 15, the hour branch 12, the year branch 8, the month and hour stems 10 each and the year stem 5.
2. The elements that are the same as the Day Master or feed it are added up. 55 or more is strong, 45 or less is weak, and between them is balanced.
3. A strong chart is balanced by what it feeds, what it controls and what controls it. A weak chart is balanced by what feeds it and by its own element.
4. A winter birth with almost no Fire also counts Fire. A summer birth with almost no Water also counts Water.
5. At 88 or more, or 12 or less, the chart may be one of the special patterns (从格, 专旺格) where the rule is reversed. Practitioners judge those by hand, so the page gives no answer.

In the outlook, a year moves up or down one step only when both its stem and its branch point the same way.

The points and limits were chosen for this project, and no practitioner has reviewed them.

What practitioners say about this method:

- [Zi Yang Men](https://numerologytw.pixnet.net/blog/post/28917972) looks at the month first, then roots and support, and calls it a beginner's rule. [Skillon](https://www.skillon.com/bazi-feng-shui.cfm/topic/2743/bazi-heavenly-stems) gives strong charts control and drain, and weak charts support.
- [Destiny Solver](https://www.destinysolver.com/articles/shenqiang-shenruo) says scores are only a rough guide and does not build readings on strength. [Sean Chan](https://www.masterseanchan.com/blog/weak-useful-god-analysis/) calls the simple rule completely wrong.
- Winter does not always need Fire, nor summer Water ([winter](https://www.destinysolver.com/articles/shengdan-jinji-bazi-yueling-tiaohou), [summer](https://www.destinysolver.com/articles/xiayue-tiaohou)). That is why step 4 applies only when the element is almost absent.
- They also disagree on when a special pattern applies ([Destiny Solver](https://www.destinysolver.com/articles/topic-25), [Skillon](https://www.skillon.com/bazi-feng-shui.cfm/topic/2690/BaZi-looks-weak-but-actually-a-special-structure), [Sean Chan](https://www.masterseanchan.com/blog/bazi-follower-chart-structure-how-to-identify)).

## What an element means at work

The kinds of work listed for each element are where three practitioners overlap: [Destiny Solver](https://www.destinysolver.com/articles/hangye-wuxing), [Sean Chan](https://www.masterseanchan.com/bazi-day-master-industry-matrix/) and Skillon. The wording is this project's own. What someone does counts, not what the company sells. The AI may repeat these meanings but not invent others, and a question such as “怎么补水” is answered from these notes without the AI.
