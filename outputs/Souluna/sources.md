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

