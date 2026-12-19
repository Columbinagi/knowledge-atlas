## 065. 碰撞测试与安全评级

- id: `crash-testing`
- 分类: `c9`
- 英文名: Crash Testing & Ratings

### 你可能会说

> 「这车碰撞测试拿了五星，是不是就等于绝对安全？」

### 是什么

碰撞测试与安全评级是把整车按标准化工况真实撞一遍，用车内假人传感器与车体变形数据打分、划档、对外发布的第三方评测体系。它评的是「比法规底线高出来的那一截」：法规管能不能上市，评级管优秀线以上谁更高，一个必答、一个加试。

### 详解

- 它与法规的关系：强制性国家标准（GB）是「必答题」，划定上市底线；碰撞评级是自愿参加的「加试」，评的是底线之上的优劣。没被测过不等于不安全，测得差才值得警惕——分寸就在这里。
- 国内一家是 C-NCAP（中汽中心运营，2006 年 3 月发布首版，现行 2024 年版规程）：按乘员保护、VRU（弱势道路使用者）保护、主动安全三大块加权，工况含正面 100% 重叠刚性壁障、正面 50% 重叠移动渐进变形壁障（MPDB）、可变形壁障侧面碰撞、侧面柱碰、低速后碰撞颈部保护（鞭打试验）等，结果以星级发布，最高 5 星+。
- 另一家是 C-IASI（中国保险汽车安全指数，常称中保研）：走等级制，现行管理办法为 2023 版的 2024 年修订版（2025 年 3 月 1 日实施），从耐撞性与维修经济性、车内乘员安全、车外行人安全、车辆辅助安全、新能源汽车专项五项指数评价，结果以优秀+（G+）、优秀（G）、良好（A）、一般（M）、较差（P）发布；其标志性的 25% 偏置碰撞与 IIHS 的同名试验同源。
- 读评级的三条纪律：星级只对「测过的工况」负责，不等于全工况安全；两家机构工况与权重不同，星级（等级）不可跨机构直接比较；分项成绩比总星更有信息量，尤其是维修经济性与辅助安全——看到「五星安全」的宣传，先确认是哪家机构、哪版规程、哪一年测的。

### 先知道

- 整车安全（见 [[vehicle-safety]]）
- 整车开发流程（见 [[vehicle-development]]）

### 别名

碰撞测试、安全评级、碰撞评级、NCAP 测评、碰撞星级

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="正投影（俯视）：三个并排的标准碰撞工位——正面 100% 重叠刚性壁障、可变形壁障侧面碰撞、侧面柱碰；每个工位画出汽车俯视轮廓、壁障或立柱、撞击方向箭头与车内假人位置。"><defs><marker id="mk-crash-testing-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-crash-testing-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-crash-testing-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-crash-testing-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-crash-testing-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-crash-testing-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="14" y="34" width="108" height="148" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.2"/><rect x="146" y="34" width="108" height="148" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.2"/><rect x="278" y="34" width="108" height="148" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.2"/><rect x="22" y="100" width="62" height="28" rx="8" fill="var(--bg)" stroke="var(--text-3)" stroke-width="1.5"/><rect x="35" y="104" width="26" height="20" rx="4" fill="var(--bg-soft)" stroke="var(--border-light)" stroke-width="1"/><rect x="72" y="102" width="12" height="24" rx="3" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.2"/><rect x="102" y="92" width="9" height="44" rx="2" fill="var(--gray-5)" stroke="var(--text-3)" stroke-width="1.2"/><line x1="102" y1="114" x2="85" y2="114" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-crash-testing-o)"/><circle cx="56" cy="114" r="4.5" fill="var(--purple-light)" stroke="var(--purple)" stroke-width="1.2"/><rect x="169" y="100" width="62" height="28" rx="8" fill="var(--bg)" stroke="var(--text-3)" stroke-width="1.5"/><rect x="182" y="104" width="26" height="20" rx="4" fill="var(--bg-soft)" stroke="var(--border-light)" stroke-width="1"/><rect x="176" y="100" width="48" height="6" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.2"/><rect x="176" y="62" width="48" height="10" rx="2" fill="var(--gray-5)" stroke="var(--text-3)" stroke-width="1.2"/><line x1="200" y1="72" x2="200" y2="99" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-crash-testing-o)"/><circle cx="198" cy="112" r="4.5" fill="var(--purple-light)" stroke="var(--purple)" stroke-width="1.2"/><rect x="301" y="100" width="62" height="28" rx="8" fill="var(--bg)" stroke="var(--text-3)" stroke-width="1.5"/><rect x="314" y="104" width="26" height="20" rx="4" fill="var(--bg-soft)" stroke="var(--border-light)" stroke-width="1"/><rect x="320" y="100" width="20" height="6" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.2"/><circle cx="330" cy="72" r="9" fill="var(--gray-5)" stroke="var(--text-3)" stroke-width="1.4"/><line x1="330" y1="81" x2="330" y2="99" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-crash-testing-o)"/><circle cx="330" cy="112" r="4.5" fill="var(--purple-light)" stroke="var(--purple)" stroke-width="1.2"/><text x="68" y="26" font-size="12" text-anchor="middle" fill="var(--text-2)">正面 100%</text><text x="200" y="26" font-size="12" text-anchor="middle" fill="var(--text-2)">侧面碰撞</text><text x="332" y="26" font-size="12" text-anchor="middle" fill="var(--text-2)">侧面柱碰</text><text x="56" y="88" font-size="12" text-anchor="middle" fill="var(--purple)">假人</text><line x1="56" y1="92" x2="56" y2="109.5" stroke="var(--purple)" stroke-width="1"/><text x="98" y="170" font-size="12" text-anchor="middle" fill="var(--text-3)">壁障</text><line x1="98" y1="157" x2="102" y2="136" stroke="var(--text-3)" stroke-width="1"/></g></svg>
```

### 一句话

法规是底线、评级是加试：星级只对测过的工况负责，跨机构比星级没有意义——看分项、问版本、问年份，比记住那颗星有用得多。

### 演示注解


图注：正投影视图——正碰、侧碰、柱碰三种典型工位。

评分体系未入图：C-NCAP 以星级发布（最高 5 星+），C-IASI 以 G+、G、A、M、P 五级发布，星级只对测过的工况负责、跨机构不可直接比较；三个工位只画撞击方向与假人位置，重叠率、试验速度与壁障形式以各机构现行规程为准，正面 50% MPDB 等其余工况未画。

### 主线位置

当前: 7

标题: 它在「整车与平台」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 整车构成 —— 一辆车拆成哪几大系统
2. 动力形式 —— 纯电、插混与增程怎么分
3. 平台与底盘 —— 一套底子衍生多款车
4. 分级与属性 —— 分级、风阻与质量
5. 开发流程 —— 一款车从立项到量产
6. 车身与制造 —— 车身结构到一体压铸
7. 整车安全 —— 安全框架到碰撞测试

### 正文分点

#### 法规是必答题，评级是自愿的加试

强制性国家标准（GB）规定的是上市门槛，判定逻辑是「是否满足限值」，不及格就不能卖。NCAP（New Car Assessment Programme，新车评价规程）则是第三方机构把车买来或抽来，按比法规更严格、或法规没覆盖的工况撞一遍，再按得分率或缺陷值划档。前者及格即止，后者评的是优秀线以上谁更高——所以一辆从未参加过任何评级的车完全可能安全达标；反过来，评级成绩差的车型，至少说明它在公开工况里排在后面。

这道「必答题」的题目是具体的标准，不是一句口号。以正面碰撞为例，GB 11551-2014《汽车正面碰撞的乘员保护》规定了正面碰撞的试验条件与乘员保护要求（现行）；后碰撞方向对应 GB 20072-2024《乘用车后碰撞安全要求》。这两个标准对假人伤害指标与碰撞后车门可开启性等有分级要求，具体以标准正文为准——评级机构做的，是在这套标准题目之外再加更严、更宽的工况，而不是替代它。

这层关系有一个来自真实世界的注脚：美国 IIHS 的跟踪研究发现，在其 25% 偏置试验中获「良好」评级的车，驾驶员在正面碰撞中的真实死亡风险比「较差」车型低约 12%（IIHS 研究文献，2023 年发表）。评级不是营销表演，它与真实风险相关——但前提是读对了它的口径。

#### 两家机构，两套题目

C-NCAP 出的是「综合分」。中汽中心 2006 年 3 月发布首版，截至 2024 年底累计测评车型超过 543 款；现行 2024 年版把成绩拆成乘员保护、VRU 保护、主动安全三大块，正面 100%、正面 50% MPDB、侧面碰撞、侧面柱碰、鞭打试验都在考纲里，还有面向电动车的刮底试验。成绩以综合得分率折成星级发布。

C-IASI 出的是「保险视角的分」。它在中国保险行业协会指导下开展，五项指数里最有特色的是耐撞性与维修经济性：低速碰撞后结构坏得轻不轻、修起来贵不贵，直接折成等级——修得贵的车，即使乘员安全拿 G，这项也可能拿 P，分项之间没有连带保底。它标志性的 25% 偏置碰撞（驾驶员侧与乘员侧都考）与美国 IIHS 的同名试验同源，IIHS 于 2012 年首创该工况；国际上常被参照的还有欧洲 E-NCAP。

#### 星级只对考纲内的工况负责

车厂的安全设计是对着公开考题优化的。IIHS 在 2012 年新增 25% 偏置试验，正是因为当时各车在 40% 偏置试验里已普遍拿高分，而小重叠事故这道题没考——考纲没覆盖的角落，成绩单不背书。这是星级的第一条读法：它只代表「在测过的那些工况里表现如何」，不等于全工况安全。

第二条、第三条读法：两家机构工况与权重不同，星级与等级之间、同一机构不同版本规程之间都不可直接比较；分项成绩比总星更有信息量，尤其是维修经济性与辅助安全两项。所以再看到「五星安全」的宣传，先问三个问题——哪家机构、哪版规程、哪一年测的。

#### 撞完看什么：结构失效现象与判据

评级分差的背后是具体的车体行为。以 IIHS 2012 年推出的 25% 小重叠偏置工况（64 km/h、25% 车宽重叠、刚性壁障）为例，这类工况只有车头四分之一宽度参与吸能，载荷直接传到 A 柱与门槛，典型失效现象是：A 柱明显弯折、门槛梁与车门分离、乘员舱下部侵入、前轮向后挤压踏板区；电动车还会叠加电池包受挤压。

现场按三条判据核，任一条不满足，该工况就不算通过：一是乘员舱侵入量，各版规程按部位给出限值；二是假人伤害指标，头部 HIC15、胸部压缩量、大腿轴向力等各有阈值，超限即扣分或判不合格；三是碰撞后约束系统与车门状态——安全带与气囊按设计时刻作用，至少一侧车门应能不用工具打开。三条的限值与写法各版规程不同，具体以规程正文为准。

还有一层「数据本身失效」要先排除：撞击瞬间速度与重叠率超出规程容差、假人标定超过有效期、气囊未按设计时刻展开时，这组数据不能拿去打分，只能判试验无效、重做。容差与标定周期以规程与假人手册为准。

处置与预防是两件事：处置在试验后——沿 A 柱与门槛补强传力路径（热成形钢、门槛内加强件、调整诱导槽位置），改完重测；预防在开发早期——把这个工况的乘员舱侵入量与假人伤害目标写成 CAE 目标值，锁进开发流程的安全目标里，别等样车撞完才发现要改结构。

### 使用场景

**什么时候用**

- 买车比安全时，把评级当「分项成绩单」用：先看分项，再看总分

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>车内乘员安全</span><span class="mk-tag blue">G 优秀</span></div><div class="mk-row between"><span>耐撞性与维修经济性</span><span class="mk-tag red">P 较差</span></div><div class="mk-row between"><span>结论</span><span class="mk-tag gray">分项各看各的</span></div></div>
```

- 看到车企宣传「五星安全」时，先问齐三个问题再下结论

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>看到「五星安全」先问</span><span class="mk-tag blue">哪家机构</span></div><div class="mk-row between"><span class="mk-tag gray">哪版规程</span><span class="mk-tag orange">哪一年测的</span></div></div>
```

**什么时候不用**

- 不要拿 C-NCAP 的星级去比 C-IASI 的等级，或跨机构、跨版本排名

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>C-NCAP 五星</span><span class="mk-tag red">直接比 C-IASI 的 G</span></div><div class="mk-row between"><span class="mk-tag gray">换问法</span><span class="mk-tag gray">各自分项成绩</span></div></div>
```

- 不要把「没参加过测评」当成「不安全」，也别把星级当成全工况保证

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>没参加过测评</span><span class="mk-tag red">等于不安全</span></div><div class="mk-row between"><span class="mk-tag gray">实际关系</span><span class="mk-tag gray">法规达标即可上市</span></div></div>
```

### 容易混淆

- vs **法规（GB）**：法规是上市必过的底线，判「合格与否」；评级是自愿参加的加试，判「优秀线以上谁更高」。没参测不等于不安全，测得差才值得警惕。
- vs **整车安全**：整车安全讲的是安全由哪些环节保障（结构、约束系统、主动安全如何协同）；本条讲的是「怎么给这些能力打分、怎么读分数」，评分体系不是安全能力本身。
- vs **真实事故表现**：评级是标准化工况下的实验室成绩，真实事故的角度、速度、对象都更复杂；评级与真实风险正相关，但一款车的真实表现要结合事故统计另看。

### 选择题

同一款车，C-NCAP 拿了五星，C-IASI 的耐撞性与维修经济性只拿了 P。下面哪个说法是对的？

- A. 两个结果必有一样是错的，安全性能不可能同时「好」又「差」
- B. 两个结果不矛盾：星级评的是碰撞工况下的综合保护表现，维修经济性评的是低速碰撞后修车贵不贵，维度不同、分项无连带
- C. 说明 C-NCAP 标准比 C-IASI 宽松，成绩可以按比例换算

答案: B

解析: 两套测评回答的不是同一个问题：C-NCAP 星级看碰撞工况下的乘员保护等综合得分率，C-IASI 的耐撞性与维修经济性看低速碰撞后的结构损坏与维修成本，分项之间没有连带保底。且两家机构工况与权重不同，成绩之间不存在换算关系——只能各自按分项读，不能跨机构折算。

### 告诉 AI

请对比 C-NCAP 与 C-IASI 两家新车安全评测机构时，先注明各自现行规程的版本号与实施时间、结果是星级还是等级、各包含哪些碰撞工况；引用某款车的成绩时，注明机构、规程版本、测评年份与分项成绩，星级与等级不要跨机构换算或排名；凡引用数字请给出出处与时间锚点，查不到权威出处的直接写「未公开」，不要用自媒体成绩或行业平均值补位。

### 接下来学什么

- [[start-here]] —— 「整车与平台」主题到此收官：回看整张知识地图，挑下一个主题
- [[vehicle-development]] —— 回看：碰撞试验与安全目标锁定，落在开发流程的哪一级台阶

### 来源

- C-NCAP 官网《C-NCAP 管理规则（2024 年版）》规程页（现行版本；附录 A–O 列明正面 100%、正面 50% MPDB、侧面碰撞、侧面柱碰、鞭打试验、VRU 头型腿型、主动安全 ADAS、电动汽车刮底等工况）：https://c-ncap.org.cn/cncap-guicheng-detail?id=9
- C-NCAP 官网「关于我们」（2006 年 3 月 2 日发布首版；截至 2024 年底累计测评车型超 543 款；测评围绕乘员保护、VRU 保护、主动安全三大块开展）：https://www.c-ncap.org.cn/aboutus?columnId=7b969748ec9f442da3e708a0fa56c0f9
- C-IASI《中国保险汽车安全指数管理办法》原文（2023 版 2024 年修订，2025 年 3 月 1 日实施；五项指数、优秀+/G/A/M/P 等级制、驾/乘侧 25% 偏置与正面 50% 偏置、低速碰撞等工况清单）：http://en.ciasi.org.cn/uploads/tinymce/images/bbe58ced49c8e06c2845e8732ad1621467c13c4c5f834.pdf
- IIHS 官网研究文献页（Teoh & Monfort，《Traffic Injury Prevention》2023 年 6 月；2012 年推出驾驶员侧 25% 偏置试验，64 km/h、25% 车宽重叠刚性壁障；良好评级车型正面碰撞死亡风险比较差评级低约 12%）：https://www.iihs.org/research-areas/bibliography/ref/2276
- 快科技（新浪新闻转载，2026-03-20；问界 M7 按 C-NCAP 2024 版测评综合得分率 95%、评定 5 星+，佐证 2024 版规程现行且最高档为 5 星+）：https://www.sina.cn/news/detail/5278572698140777.html
