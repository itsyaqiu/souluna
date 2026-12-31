# 参考索引与使用边界

refs 标识相关背景阅读，不能当作逐句引文。中文释义、问题和示例为本包撰写，未收录网页全文、现代译本、图片或星历文件。解释属于文化传统和反思练习。复用外部内容前需分别核对版本、署名及许可。

|编号|材料|用途及限制|
|---|---|---|
|T|[A. E. Waite, The Pictorial Key to the Tarot，1922 年版目录](https://en.wikisource.org/wiki/Pictorial_Key_to_the_Tarot) · [另一阅读入口](https://sacred-texts.com/book/the-pictorial-key-to-the-tarot)|第三部分第 2、3 节的牌组和释义框架。现代逆位和追问为编写者解读，不作为 Waite 原意引用。|
|B1|[香港天文台 天干和地支](https://www.hko.gov.hk/sc/gts/time/stemsandbranches.htm)|干支循环、月份与时辰配干表。|
|B2|[香港天文台 二十四节气](https://www.hko.gov.hk/sc/gts/time/24solarterms.htm)|黄经与节气。命理换年规则属于流派选择。|
|B3|[6tail lunar-python](https://github.com/6tail/lunar-python) · [EightChar.py](https://github.com/6tail/lunar-python/blob/master/lunar_python/EightChar.py) · [LunarUtil.py](https://github.com/6tail/lunar-python/blob/master/lunar_python/util/LunarUtil.py)|八字实现参考，关注节气时间基准、晚子时、藏干和十神。上线时固定版本，独立校验时区。|
|B4|[《渊海子平》](https://zh.wikisource.org/zh-hant/淵海子平)|月令、十神等传统术语背景。避免直接套用古代社会身份断语。|
|B5|[《三命通会》卷二](https://zh.wikisource.org/wiki/三命通會/卷二)|地支合冲背景。|
|A1|[Astrodienst 星座](https://www.astro.com/astrology/in_signs_s.htm?lang=e)|元素和模式。|
|A2|[Astrodienst 星体](https://www.astro.com/astrology/in_planets1_e.htm)|象征意义。|
|A3|[Astrodienst 宫位](https://www.astro.com/astrology/in_house2_r.htm?lang=e)|角点与生活领域。|
|A4|[Astrodienst 相位](https://www.astro.com/astrology/in_aspect_s.htm?lang=e)|主要夹角和容许度。|
|A5|[Swiss Ephemeris 文档](https://www.astro.com/swisseph/swisseph3.pdf) · [许可证](https://github.com/aloistr/swisseph/blob/master/LICENSE)|星历与宫制参考。接入前评估 AGPL 或专业许可，另查封装库条款。|
|P|本包设计|自拟牌阵、对话策略、示例及默认配置，无外部原文。|
|A6|[Astrowiki · House Ruler](https://www.astro.com/astrowiki/en/House_Ruler)|宫头守护星的概念，采用宫头定主星。|
|A7|[Astrowiki · Sign Rulers](https://www.astro.com/astrowiki/en/Sign_Rulers)|星座守护关系。现代方案对天蝎、水瓶、双鱼分别采用冥王、天王、海王。|

The 144 placement prompts are authored examples, not translations from Astrowiki. All references are background reading. P indicates an editorial choice. The two language versions share IDs.

## v3 新增材料 / Additional sources

|编号|材料|可核对的范围 / Scope|
|---|---|---|
|T2|[Waite · Tarot reading](https://sacred-texts.com/book/the-pictorial-key-to-the-tarot/tarot-reading)|十字牌阵背景。位置定义为本包改编。 Celtic spread background only.|
|B6|[《子平真诠》卷一 · 论用神](https://donglishuzhai.net/chapter/3721.html)|月令、顺逆取用。 Month-based pattern focus.|
|B7|[《穷通宝鉴》](https://zh.wikisource.org/zh-hant/窮通寶鑑)|调候导读对应段落按甲至癸依次为正月甲木、二月乙木、十一月丙火、七月丁火、五月戊土、正月己土、八月庚金、十月辛金、三月壬水、四月癸水。 Ten selected seasonal passages.|
|B8|[6tail · Yun.py](https://github.com/6tail/lunar-python/blob/master/lunar_python/eightchar/Yun.py)|起运顺逆与区间折算参考。 Direction and timing conventions.|
|B9|[《三命通会》卷七](https://zh.wikisource.org/wiki/三命通會/卷七)|六亲的历史角色。 Historical kinship conventions.|
|B10|[《三命通会》卷三](https://zh.wikisource.org/wiki/三命通會/卷三)|驿马等神煞背景，另见 B5 卷二。 Auxiliary stars.|
|CA|[Cafe Astrology: Planets in Houses](https://cafeastrology.com/natal/planetsinhouses.html)|十颗星落十二宫 120 条的主要对照来源，每颗星一页。文字为本项目改写。 Reworded, not quoted.|
|KE|[Kerykeion Learn Astrology](https://kerykeion.net/content/learn-astrology)|同上，每个落宫一页，只核对主题方向，未署作者。 Checked for overall theme only.|
|A8|[Exaltation](https://www.astro.com/astrowiki/en/Exaltation) · [Fall](https://www.astro.com/astrowiki/en/Fall)|传统七曜擢升与落陷。|
|A9|[Domicile](https://www.astro.com/astrowiki/en/Domicile)|守护与失势。 Domicile and detriment.|
|A10|[Dispositor](https://www.astro.com/astrowiki/en/Dispositor)|定位关系。 Dispositor links.|
|A11|[Synastry](https://www.astro.com/astrowiki/en/Synastry)|比较盘跨盘相位。 Interaspects.|
|A12|[Astrodienst · Composite chart](https://www.astro.com/cgi/h.cgi?f=gch&h=gch621&lang=e)|组合盘中点。 Midpoints.|
|A13|[Transit](https://www.astro.com/astrowiki/en/Transit)|行运与逆行重复经过。 Repeated passes.|
|A14|[Solar return](https://www.astro.com/astrowiki/en/Solar_Return)|返照时刻和地点。 Instant and place.|
|A15|[Secondary progression](https://www.astro.com/astrowiki/en/Secondary_Directions) · [Progression](https://www.astro.com/astrowiki/en/Progression)|次限映射。 Day-for-year mapping.|
|A16|[NASA · Planetary Phenomena](https://eclipse.gsfc.nasa.gov/TYPE/phenom2.html)|水金大距实例。 Elongation examples. Only relevant to the inner-planet filter.|
|A17|[Applying aspect](https://www.astro.com/astrowiki/en/Applying_Aspect)|入相判断。 Approach to exactness.|
|A18|[T-square](https://www.astro.com/astrowiki/en/T-Square)|相位结构。 Aspect geometry.|
|A19|[Chart types](https://www.astro.com/faq/fq_fh_owtype_e.htm)|戴维森及组合盘方法选择。 Davison variants.|

现代情境、提问、技术约定与组合推演均属 P。出处只支持对应的背景知识，并不证明预测有效。B5 另参卷二的大运、太岁、将星和华盖相关段落。部分 Astrodienst 入口有浏览器验证，使用的是可获取的索引摘要和页面信息，未收录其文章全文。

P denotes editorial material. References support background concepts, not predictive validity. Some Astrodienst pages require a browser check. Accessible excerpts and indexed descriptions were used. No full modern article is redistributed.

## 公版典籍 / Public-domain classics

classics.json 共 250 条。中文先用大白话解释，再附原文。文件由 knowledge/build.py 生成。原文引用逐条与 knowledge/raw 中的文本比对。中文释义与英文摘要为本项目撰写，未经命理、塔罗或占星从业者审校。

|编号|材料|条数与范围|
|---|---|---|
|W|[A. E. Waite, The Pictorial Key to the Tarot, 1910](https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot)|78 张单牌的历史牌义。圣杯二在该节没有逆位。|
|QT|[《穷通宝鉴》](https://zh.wikisource.org/wiki/窮通寶鑑)|十干配十二月共 120 条。原书合论的月份沿用同一段。只摘季节取用，略去富贵贫夭等断语。|
|DT|[任铁樵《滴天髓阐微》](https://zh.wikisource.org/wiki/滴天髓闡微)|十干 10 条，寒暖、中和、通关、岁运等 5 条。|
|SE|[Sepharial, Astrology](https://www.gutenberg.org/ebooks/46963)|九颗星体、十二宫与 5 条方法。未含冥王星。身体部位和疾病说法未收录。|
|YH|[《渊海子平》](https://zh.wikisource.org/wiki/淵海子平)|十神与阳刃共 11 条。略去富贵、寿夭、克妻克夫等断语。维基文库版本注明未列底本来源。|

These entries record historical traditions. They do not show that a reading is accurate.

“你的盘里有什么”每一行下面都列出来源链接（src/cites.js）。十颗星落十二宫的 120 条（src/planets.json）主要对照 CA，用自己的话改写，KE 只核对主题方向。十个日主、十神、夫妻宫和四颗神煞的说法，逐条对照公开写作的命理师，每条的链接在 src/practice.json。相位由本项目按常见传统说法撰写。这些命理师没有审校过本项目。

|命理师|说明|
|---|---|
|[董易奇](https://www.dongyiqi.com/introduction/personal-profile)|1998 年起授课，接算命和风水预约。所引文章多由工作室编辑部署名|
|[陈卓贤，命运解决师](https://www.destinysolver.com/about)|香港，收费咨询、开课、出书。文章数量很大，自述不以身强身弱断命|
|[提摩扬](https://timoyang.pixnet.net/blog/post/444097541)|长期署名写十神系列，资历只有自述|
|[Skillon，Peter Yap](https://www.skillon.com/about-us.cfm)|八字风水顾问，开设课程，英文|
|[Sean Chan](https://www.masterseanchan.com/about/)|新加坡，收费咨询并开设学院，英文|
|[紫阳门](https://numerologytw.pixnet.net/blog)|替人论命和卜卦，资历只有自述|

2026 年 12 月 31 日核对时，引用的话都能在原网页找到。几处原来的写法找不到出处，已经改掉：正官主出国（出国多看驿马），丁火一对一最好，己土把自己关起来，壬水冲动，癸水生气也想好好说，以及夫妻宫坐比肩、伤官、正财、七杀、正官的几句。

命理师之间也不一致。比如偏财，提摩扬说不是横财，[Sean Chan](https://www.masterseanchan.com/bazi-ten-god-indirect-wealth/) 说是意外之财。夫妻宫坐比肩，陈卓贤说像朋友，[董易奇](https://www.dongyiqi.com/course/knowledge-of-bazi-reading/18955) 说容易有竞争。董易奇写夫妻宫时，不少条只讲男命或女命，说的是伴侣。Skillon 的十神和本项目原来的写法很接近，因为原来就参考了它，所以不算独立的佐证。他们也常说，单看一项不能下结论，要看整张盘。

这些是个人或工作室的文章，不是权威资料。来源里关于官灾、伤病、离婚的断语没有收录。喜用神、出生时间的算法和各家意见见 [knowledge/bazi.md](knowledge/bazi.md)。回答里的编号由程序对照用词得出，不是模型写的。

有没有驿马、宫主星落在哪里等事实由程序按出生资料计算。

144 条“几飞几”白话解读（src/flights.json）由本项目对照下面的来源、用自己的话改写，每条末尾的字母是它对照的来源：

|字母|来源|
|---|---|
|A|Astrofix，[1 宫](https://astrofix.net/ruler-of-the-1st-house-in-houses-astrology/)、[2 宫](https://astrofix.net/ruler-of-the-2nd-house-in-houses-astrology/)、[3 宫](https://astrofix.net/ruler-of-the-3rd-house-in-houses-astrology/)、[4 宫](https://astrofix.net/ruler-of-the-4th-house-in-houses-astrology/)、[5 宫](https://astrofix.net/ruler-of-the-5th-house-in-houses-astrology/)、[6 宫](https://astrofix.net/ruler-of-the-6th-house-in-houses-astrology/)、[7 宫](https://astrofix.net/ruler-of-the-7th-house-in-houses-astrology/)、[9 宫](https://astrofix.net/ruler-of-the-9th-house-in-houses-astrology/)、[10 宫](https://astrofix.net/ruler-of-the-10th-house-in-houses-astrology/)、[11 宫](https://astrofix.net/ruler-of-the-11th-house-in-houses-astrology/)、[12 宫](https://astrofix.net/ruler-of-the-12th-house-in-houses-astrology/)。8 宫那一页没有取到正文，所以没有用|
|C|[Cafe Astrology: House Rulers in Houses](https://cafeastrology.com/natal/rulersofhousesinhouses.html)，偏老式的吉凶说法|
|I|[爱星盘：七宫主星所落宫位看另一半](https://www.ixingpan.com/article/2010.html)|
|K|[Kerykeion Learn Astrology](https://kerykeion.net/content/learn-astrology/natal-fifth-house-ruler-eighth-house)，每个落宫一页，未署作者|
|S|[新浪：7 宫主飞 6、8、12 宫](https://www.sina.cn/news/detail/5259446818967156.html)，只用于 7 飞 12|
|P|The Astrology Podcast 文稿，[宫主星](https://theastrologypodcast.com/transcripts/tap-ep-442-transcript-the-rulers-of-the-houses-in-astrology/)、[2 宫](https://theastrologypodcast.com/?p=14377)|

有来源只表示别的占星作者也这样说，不表示准确。只有一处来源的有 26 条：2 飞 1、2 飞 9、2 飞 10、5 飞 2、5 飞 8、5 飞 11、5 飞 12、7 飞 6、7 飞 8、8 飞 1、8 飞 3、8 飞 4、8 飞 5、8 飞 6、8 飞 9、8 飞 10、8 飞 11、8 飞 12、9 飞 5、9 飞 9、10 飞 1、10 飞 2、10 飞 7、10 飞 9、10 飞 10、10 飞 11。7 飞 7、7 飞 11、7 飞 12 各家说法不一，好坏两面都写了。来源里关于死亡、重病的断语没有收录。各家用的宫位制可能不同，同一张盘在别处查到的“几飞几”也可能不同。

78 张牌的白话牌意、画面说明和好坏分值（src/plain.json）由本项目撰写，未经审校。三张牌默认读作过去、现在、将来，这是最常见的读法，“现状、阻碍、建议”是常见变体，参见 [HowStuffWorks: Three-Card Spread](https://science.howstuffworks.com/science-vs-myth/extrasensory-perceptions/three-card-spread.htm) 和 [Mary K. Greer: Three Card Spreads](https://marykgreer.com/2008/10/23/three-card-spreads-the-essentials/)。

“往后五年的走势”（src/forecast.js）的计分规则由本项目按常见传统说法拟定，未经从业者审校。行星位置由 astronomy-engine 计算，干支和大运由 lunar-javascript 计算。

出生城市列表包括中国 2309 个地点（市、县、直辖市的区，含港澳台 24 个），美国 27189 个城镇，其他 240 个国家和地区 9641 个城市（5 万人以上、首都，或该地最大的五个）。经纬度主要来自 [GeoNames](https://www.geonames.org/)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，有整理和修改），美国地名另用人口普查局 2025 年地名表，中文名和少数新设城市用 Wikidata，其他国家的中文名没有逐条核对，查不到的只显示原名。整理方法见 [knowledge/places](knowledge/places/)。

## 小六壬、梅花易数、奇门遁甲

|用在哪里|出处|
|---|---|
|小六壬的排法和六种结果|[《玉匣记》李淳风六壬时课](https://zh.wikisource.org/wiki/玉匣記)|
|梅花易数的起卦、体用和八卦断语|[《梅花易数》卷一](https://zh.wikisource.org/wiki/梅花易數/卷一)、[卷二](https://zh.wikisource.org/wiki/梅花易數/卷二)|
|六十四卦的意思|[《周易》大象](https://zh.wikisource.org/wiki/周易/大象)|
|奇门的门、星、神和格局|[《奇门遁甲统宗》](https://zh.wikisource.org/wiki/奇門遁甲統宗)、[《烟波钓叟歌》](https://zh.wikisource.org/wiki/煙波釣叟歌)|

原文取自维基文库，转成了简体。137 条资料的引文由 knowledge/divination/build.py 逐条和原文核对。白话解释和“大方向”的计分由本项目撰写，未经从业者审校。奇门各派排法不同，这里用时家转盘、拆补定局，详见 [knowledge/divination](knowledge/divination/)。
