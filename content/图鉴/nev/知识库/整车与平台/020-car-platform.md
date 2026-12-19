## 020. 整车平台

- id: `car-platform`
- 分类: `c6`
- 英文名: Vehicle Platform

### 你可能会说

> 常听人说「这台车和那台车是同一个平台」，同一平台到底共用的是什么？为什么一个平台能出好几款不一样的车型？

### 是什么

整车平台是一套把底盘、三电布置与电子电气底层固化下来、供多款车型共用的工程底座——底层共用一套，上层的车身、内饰与配置各自不同，所以一个平台能繁衍出轿车、SUV、MPV 等多种车型。

### 详解

- 它固化的不是某个零件，而是「关系」：轴距与轮距能被拉到什么范围、电池包铺在底板的哪一段、悬架的安装点落在哪里、电子电气底层按什么拓扑走。这些关系定下来，之后每款车都在这套约束里做尺寸与造型。
- 做平台的目的是复用与规模：同一套底层摊在多款车上，采购批量变大、专用件种类减少、新车型可以直接继承已经验证过的部分。至于通用率提高多少、开发周期缩短多少，各厂商口径不一，本条不给统一数字。
- 按「底层有没有为纯电重新设计过」可以分成两类：原生纯电平台把电池包平铺在两轴之间的底板上；基于燃油车结构改电的（行业里俗称「油改电」）只能把电池塞进原本发动机舱、油箱与传动通道的位置。
- 平台的尺寸自由度有法规上限：轴距、轮距可以按车型变化，但整车外廓尺寸与轴荷仍受 GB 1589-2016《汽车、挂车及汽车列车外廓尺寸、轴荷及质量限值》约束——该标准对汽车的外廓尺寸与轴荷给出限值，具体数值以标准正文为准。所以「可变轴距」是在合规上限内做的区间取舍，不是任意拉伸。

### 先知道

- 整车构成（见 [[vehicle-systems]]）
- 动力形式（见 [[powertrain-forms]]）
- 三电系统总览（见 [[three-electric]]）

### 别名

平台、车型平台、平台化

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="正投影视图：底部是一套共用平台底板，电池包平铺在两轴之间，轴距用双箭头标注；底板上方并排停着轿车、SUV、MPV 三种车身轮廓，说明同一套底板可以承载多种车身。"><defs><marker id="mk-car-platform-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-car-platform-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-car-platform-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-car-platform-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-car-platform-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-car-platform-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="148" width="368" height="26" rx="7" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><circle cx="60" cy="184" r="12" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="60" cy="184" r="4.5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="340" cy="184" r="12" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="340" cy="184" r="4.5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><rect x="96" y="151" width="208" height="20" rx="5" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.2"/><text x="200" y="165.5" text-anchor="middle" fill="var(--text-2)">电池包</text><path d="M26,148 L26,135 Q26,131 32,130 L51.92,127 L60.56,102 Q62.720000000000006,100 67.03999999999999,100 L92.96,100 Q97.28,100 99.44000000000001,102 L108.08,127 L128,130 Q134,131 134,135 L134,148 Z" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="80" y="129" text-anchor="middle" fill="var(--text-2)">轿车</text><path d="M145,148 L145,135 Q145,131 151,130 L171.4,127 L180.2,90 Q182.4,88 186.8,88 L213.2,88 Q217.60000000000002,88 219.8,90 L228.6,127 L249,130 Q255,131 255,135 L255,148 Z" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="200" y="123" text-anchor="middle" fill="var(--text-2)">SUV</text><path d="M270,148 L270,135 Q270,131 276,130 L296.4,127 L305.2,78 Q307.4,76 311.8,76 L338.2,76 Q342.6,76 344.8,78 L353.6,127 L374,130 Q380,131 380,135 L380,148 Z" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="325" y="117" text-anchor="middle" fill="var(--text-2)">MPV</text><line x1="60" y1="197" x2="60" y2="203" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/><line x1="340" y1="197" x2="340" y2="203" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/><line x1="60" y1="204" x2="340" y2="204" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-car-platform-b)"/><line x1="340" y1="204" x2="60" y2="204" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-car-platform-b)"/><text x="200" y="218" text-anchor="middle" fill="var(--text-2)">可变轴距</text></g></svg>
```

### 一句话

平台真正共用的，是「电池怎么摆、轴距怎么变、悬架挂在哪」这些看不见的关系；看得见的车壳，一个平台可以换好几套。

### 演示注解


图注：正投影视图——一套底板托起三种车身，电池平铺、轴距可变。

示意图：三种车身轮廓与平台底部的画法均为简化示意，电池包、轴距与悬架的相对尺寸不代表实际比例；平台下层的电子电气底层未在图中画出。

新图把旧图顶部标题「一个平台 · 多种车身」与轴距刻度收进图注，标签压到 5 个；电池包画在轴间，双箭头表示轴距可在区间内调整。平台真正固化的三样东西——电池包铺在底板哪一段、悬架安装点落在哪里、电子电气底层怎么连——新图没有画出，只由底板与电池包代表。

### 主线位置

当前: 3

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

#### 平台固化的不是零件，是「关系」

一辆车上真正被平台固定的，不是某一个具体的零件，而是零件之间的位置与接口关系：轴距和轮距能被拉到什么范围、电池包铺在底板的哪一段、悬架的安装点落在哪里、电子电气底层按什么拓扑走。这些关系定下来之后，同一平台上的每一款车都要在这套约束里做尺寸、造型与配置——能改的是外面那一层，改不动的是里面这套骨架。所以判断两台车是不是同一个平台，看外形没有用：尺寸不同、级别不同，甚至车身形式都不同的两台车，完全可能共用同一套底层。

这也解释了平台为什么不等于「同一款车的不同配置」。配置是在一台车上改选装，影响面只有这一台；平台是跨越好几款车的底层共用，任何一处改动都会同时牵动这些车型的开发、验证与采购。反过来看，平台一旦定下来，它的好坏也就不再只由一款车负责——一个平台能出多少款车、覆盖几个级别，本身就是这套底层设计得好不好的判据。

#### 为什么车厂要做平台：把开发变成「复用」

底层共用带来的第一层结果是复用：新车型不必从零设计底盘与三电布置，已经验证过的接口、安装点与试验流程可以直接继承。第二层结果是规模：同一类零件在多款车上批量采购，单件成本与供应风险都往下走。大众汽车在 2018 年 9 月 19 日 MEB 平台全球首发时给出的口径，是至 2025 年集团将有约 1000 万辆基于该平台打造的电动汽车（大众汽车官方新闻室，2018-09-19）——平台的价值要放到这种量级上才读得出来。

不过「通用率提高多少、开发周期缩短多少」这类数字，各家口径并不统一：有的按零件种类算，有的按采购金额算，有的只统计看得见的零部件。所以本条不给统一数字。能定性说的只有方向——复用提高、专用件减少、批量放大；如果要引用某个具体比例，必须先问清它统计的是什么、以什么时点为基准，否则不同厂商的数字之间没有可比性。

#### 从「油改电」到原生纯电：电池摆在哪里，车身就长成什么样

[[battery-system|电池包]]是纯电车上体积和重量最大的一个部件，它摆在哪里，基本决定了这台车的车身比例。原生纯电平台把电池平整地铺在两轴之间的底板上，于是轴距可以拉长、地板可以做得平整，车身呈现「短前后悬、长轴距」的形态。大众 MEB 的电池就置于两轴之间的底盘位置，轴距与轮距灵活可变，同一平台可以适配从紧凑型车到 SUV、MPV 的多种车身形式（大众汽车品牌官方资料，2022-12-21）。

基于燃油车结构改电的车（行业里俗称「油改电」）没有这个自由度：发动机舱、油箱与传动通道的位置已经被占住，电池只能见缝插针地塞进去，往往要抬高地板或侵占乘员舱高度，电池外壳的折弯也难以做得平整（盖世汽车，2021-09-30）。正因为在底层就先排布好了电池，各家的原生纯电平台大多长成「一个平台、多种车身」的样子：吉利 SEA 浩瀚架构 2020 年 9 月 23 日发布时给出的口径，是轴距可在 1800mm 至 3300mm 之间变化、覆盖 A 级到 E 级车，轿车、SUV、MPV 乃至跑车都能承载（吉利控股官方新闻稿，2020-09-23）；比亚迪 e 平台 3.0 于 2021 年 9 月发布，官方强调刀片电池与车身一体化，并以八合一动力总成覆盖不同级别的车型（比亚迪官方资料，2023-01-02）。

### 使用场景

**什么时候用**

- 看「一个平台出多少款车」时，把平台当成采购与研发的单位来读，而不是当成车型的名字

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>一套底层</span><span class="mk-tag blue">共用零件与流程</span></div><div class="mk-row between"><span>轿车 / SUV / MPV</span><span class="mk-tag gray">上层各自设计</span></div></div>
```

- 判断一台纯电车是不是原生纯电时，先看它的电池包是不是平铺在两轴之间

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>电池平铺底板</span><span class="mk-line" style="width:72%"></span></div><div class="mk-row"><span>占用传动通道</span><span class="mk-line" style="width:34%"></span></div></div>
```

**什么时候不用**

- 拿平台名当车型档次：同一个平台既能出紧凑型车，也能出中大型车

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>同一个平台</span><span class="mk-tag gray">紧凑型车</span></div><div class="mk-row between"><span>同一个平台</span><span class="mk-tag gray">中大型车</span></div></div>
```

- 把「平台」和「车型分级」当成一件事：一个问底层能不能共用，一个问尺寸落在哪个档位

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>平台</span><span class="mk-tag orange">底层共用</span></div><div class="mk-row between"><span>车型分级</span><span class="mk-tag red">尺寸档位</span></div></div>
```

### 容易混淆

- vs **电子电气架构**：平台是整车级的底座，包含底盘、三电布置与电子电气底层；电子电气架构只是其中一层。本图鉴把它单列为一个主题（见 [[eea-system]]），所以「XX 平台」与「XX 电子电气架构」有时指的是同一个底层、不同的一层切法。
- vs **车型分级**：分级问的是「这台车多大、在哪个档位」（A、B、C 级，见 [[vehicle-segments]]），平台问的是「这台车的底层能不能和别的车共用」。同一个平台横跨好几个级别是常态，反过来同级的两台车也可能分别来自两个平台。
- vs **油改电**：两者不是并列的两种「平台」，而是底层有没有为纯电重新排布过一次的区别。基于燃油车结构改电的车，电池只能塞进原来发动机舱、油箱与传动通道的位置，所以真正的落差在车身比例与空间利用率上，而不在动力形式本身。

### 选择题

「同一平台衍生多款车型」这句话，最直接说明了平台的什么作用？

- A. 同一平台上的车，尺寸和级别一定相同
- B. 一套共用的底层可以服务多种车身，从而放大采购与研发的规模
- C. 平台的名称决定了车型的最终售价

答案: B

解析: 平台的价值在底层共用：底盘、三电布置与电子电气底层共用一套，上层车身与配置各自设计，所以一个平台既能出紧凑型轿车，也能出 SUV 或 MPV。级别与售价由产品定位、尺寸和配置决定，不由平台名直接决定；反过来，平台相同也不代表两台车的尺寸、级别相同。

### 告诉 AI

请解释某个整车平台时，先说清它发布的时间与官方定义，再说明共用的到底是哪几层（底盘、三电布置、电子电气底层），上层有哪些车型以及它们各不相同的地方。凡涉及轴距范围、电池容量、通用率这类数字，请标注来源与时间锚点；查不到的写「未公开」，不要用行业平均值补位，也不要把某个平台的技术参数直接套到同平台的其他车型上。

### 接下来学什么

- [[vehicle-segments]] —— 车型分级：A、B、C 级车差在哪
- [[eea-system]] —— 相关：平台下层里的电子电气架构

### 来源

- 大众汽车品牌 MEB 模块化电驱动平台全球首发（官方新闻稿，2018-09-19）：https://newsroom.vw.com.cn/Home/PressReleaseDetail?id=102
- 大众汽车品牌 MEB 平台技术资料与 MEB+ 计划（官方资料，2022-12-21）：https://www.vw.com.cn/Home/StoryDetail?id=25
- 比亚迪 e 平台 3.0 官方说明（官方发布，2023-01-02）：https://www.byd.com/eu/blog/Why-is-BYDs-e-Platform-3-0-so-special
- 吉利控股 SEA 浩瀚架构发布（官方新闻稿转载，2020-09-23）：https://www.automotiveworld.com/news-releases/geely-holding-launches-open-source-electric-vehicle-architecture/
- 纯电专属平台与「油改电」的差异分析（盖世汽车，2021-09-30）：http://auto.ce.cn/auto/gundong/202109/30/t20210930_36961742.shtml