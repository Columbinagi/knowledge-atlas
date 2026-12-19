## 025. 滑板底盘

- id: `skateboard-chassis`
- 分类: `c6`
- 英文名: Skateboard Chassis

### 你可能会说

> 同一块底盘为什么能装上轿车、皮卡和厢式车三种车壳？车身都换了，底盘上的刹车和转向是怎么接上的？

### 是什么

滑板底盘是把电池、电驱、悬架与转向制动执行机构统统集成在一块扁平底盘中、让车身与底盘成为可上下分离的两个整体的做法——底盘本身就能载着四个车轮独立行驶，上层车身像「换壳」一样整体装上或换掉。行业里也叫滑板平台、上下分体式底盘。

### 详解

- 判据是「能不能上下分体」，不是「电池是不是平铺在车底」。今天大多数纯电车都把电池铺在底板下、车轮推向四角，外形确实像一块滑板，但车身与底盘仍是焊接成一体的承载式结构；只有把方向盘、踏板与执行机构之间的机械连接也取消，让底盘成为一块可独立行驶的完整件，才谈得上滑板底盘。
- 上下分体改变的是开发分工：底盘一侧负责能量与运动，车身一侧负责空间、造型与座舱，两边并行开发、各自迭代。厂商给出的口径是开发周期与研发成本随之下降，但这类数字多出自方案供应商自己，引用时要标明是厂商口径。
- 它离不开线控：传统车上方向盘经转向柱、踏板力经液压管路传到底盘，这些机械通路把车身与底盘绑在一起；线控转向、线控制动把指令改成电信号，机械连接才有条件取消（见下）。
- 落地节奏有先后：把它当产品对外交付的方案，目前更多出现在商用车、无人驾驶与定制车身一侧；乘用车一侧仍在少数品牌与车型上推进。

### 先知道

- 整车平台（见 [[car-platform]]）
- 动力形式（见 [[powertrain-forms]]）
- 承载式与非承载式车身
- 线控转向与线控制动

### 别名

滑板底盘、滑板平台、上下分体式底盘、一体化智能底盘

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="正投影视图：上方是上车体轮廓，下方是滑板底盘——一块扁平底板，电池包平铺在内、左端一个线控执行单元、两端各一个车轮；两者之间画一条虚线，中间用上下双箭头表示可分离。"><defs><marker id="mk-skateboard-chassis-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-skateboard-chassis-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-skateboard-chassis-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-skateboard-chassis-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-skateboard-chassis-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-skateboard-chassis-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="30" y="148" width="280" height="34" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><circle cx="68" cy="182" r="13" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="68" cy="182" r="5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="272" cy="182" r="13" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="272" cy="182" r="5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><rect x="96" y="153" width="152" height="24" rx="5" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.3"/><text x="172" y="169.5" text-anchor="middle" fill="var(--text-2)">电池包</text><rect x="32" y="149" width="20" height="22" rx="4" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.3"/><line x1="44" y1="124" x2="44" y2="148" stroke="var(--text-3)" stroke-width="1"/><text x="16" y="118" fill="var(--text-2)">线控执行</text><line x1="300" y1="199" x2="300" y2="183" stroke="var(--text-3)" stroke-width="1"/><text x="296" y="212" fill="var(--text-2)">滑板底盘</text><path d="M80,112 L80,98 Q80,92 88,90 L108,86 L130,66 Q136,60 146,60 L242,60 Q252,60 258,66 L280,86 L300,90 Q308,92 308,98 L308,112 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><text x="194" y="99" text-anchor="middle" fill="var(--text-2)">上车体</text><line x1="80" y1="124" x2="308" y2="124" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="210" y1="120" x2="210" y2="146" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-skateboard-chassis-o)"/><line x1="210" y1="146" x2="210" y2="120" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-skateboard-chassis-o)"/><text x="222" y="140" fill="var(--orange)">可分离</text></g></svg>
```

### 一句话

滑板底盘真正改变的不是「电池摆在车底」这一条，而是让「底盘」第一次成为一件可以独立行驶、独立交付、也能整体换壳的完整产品。

### 演示注解


图注：正投影视图——上车体与滑板底盘可分离，电池与线控执行在底盘。

示意图：上部车壳与下部滑板底盘均为简化轮廓，四轮位置、电池包厚度与上下分离的间隙不代表实际比例；底盘内的电驱总成、悬架与线控执行机构未逐一画出。

新图把旧图顶部标题与底部两行说明收进图注与标签：上半是上车体、下半是滑板底盘，虚线加上下双箭头表示可上下分离；底盘里只用一块电池包与一块线控执行作代表。「方向盘与踏板只发信号」这层意思由线控执行代表——机械连接取消之后，上车体才能像换壳一样整体装上或换掉。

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

#### 它和「整车平台」的关系：把「底子」做成一件可交付的完整件

平台固化的是「关系」——轴距与轮距能被拉到什么范围、电池铺在底板哪一段、悬架安装点落在哪里（见 [[car-platform]]）。滑板底盘把这条思路推到极端：不只是让多款车共用一套底层，而是把电池、电驱、悬架与线控执行机构集成到一块扁平底盘里，让这块底盘本身就能独立行驶、独立交付，车身则作为另一件独立的「件」扣在上面。于是「一个平台出多款车」进一步变成「一块底盘配多种上车体」——同一底盘可以承载轿车、SUV、皮卡与厢式车的车身，车身与底盘也能并行开发、各自迭代。

对车企而言，这改变的是分工而不是某一个零件：底盘一侧负责能量与运动，车身一侧负责空间、造型与座舱，上下两半的接口（机械连接点与电气接口）成为设计的核心。需要谨慎的是效益数字大多出自方案供应商自己的口径——例如宁德时代在 2024 年 12 月 24 日发布磐石底盘时给出的口径，是整车量产时间可由 36 个月甚至更长缩短至 12–18 个月（官方发布，2024-12-24）。这类数字既非第三方实测，也不是行业统一算法，引用时必须写明来源与时间锚点。

#### 为什么离不开线控：机械连接是上下分体最大的障碍

在传统汽车上，方向盘与转向轮之间有一根实打实的转向柱，制动踏板与制动器之间有液压管路，加速踏板与动力系统之间也有机械或液压的联系。这些通路把车身与底盘牢牢绑在一起：只要它们还在，车身就不可能整块拿下来，底盘也不可能单独行驶。所以上下分体再怎么设计，最终都卡在同一个问题上——能不能取消这些机械连接。线控之所以被反复强调，是因为它不是这项构型的加分项，而是先决条件。

线控技术解决的正是这一环：转向与制动把指令改成电信号，由传感器、控制器与执行电机完成动作，方向盘与踏板不再是机械通路中的一环。取消机械连接之后随之而来的是安全冗余要求：线控系统一旦供电或通信失效必须能降级，因此线控转向通常要做冗余设计，把失效后果限定在可控范围内。2025 年 12 月 2 日批准发布、2026 年 7 月 1 日起实施的强制性国标 GB 17675—2025，删除了「方向盘与转向轮之间必须保留机械连接」的强制要求，并重点完善了线控转向的失效规定与转向电子控制系统的功能安全要求（中国汽车标准化研究院标准解读）。这既是线控转向装上量产车的法规前提，也是滑板底盘这类构型得以成立的前提。

#### 谁在用：商用车与无人车先行，乘用车落地有限

滑板底盘不是新概念。通用汽车在 2002 年北美车展上展出 AUTOnomy 概念车并提出这一构型，其后的 Hy-Wire 样车把它做成了可行驶的氢燃料电池概念车——车身可与底盘分离、独立更换，转向与制动已由线传操控实现（电子工程专辑行业分析，2025-07-23；经济日报，2023-04-03）。真正把它做成量产商品的转折点出现在二十年后：Rivian 于 2021 年量产电动皮卡 R1T 与电动 SUV R1S，被视为第一款量产的滑板底盘车型（电子工程专辑行业分析，2025-07-23，其车型拆解数据来自第三方机构博奇数据）。

国内一侧，悠跑科技在 2022 年 1 月首发 UP 超级底盘与超级舱体概念车，2023 年 3 月发布其称为中国首个可量产的全线控滑板底盘（经济日报，2023-04-03）；宁德时代在 2024 年 12 月 24 日发布 CIIC 一体化智能底盘「磐石底盘」，阿维塔宣布将率先搭载（宁德时代官方发布，2024-12-24）。落地的顺序也能看出门道：把它当产品对外交付的场景更多出现在商用与无人驾驶一侧——2026 年 4 月，小马智行与宁德时代联合发布了一款基于宁德时代商用车底盘平台的 L4 级无人驾驶轻卡（新华网，2026-04-27）。乘用车一侧仍在少数品牌与车型上推进，规模化落地的统一口径尚未公开。

### 使用场景

**什么时候用**

- 看一个「底盘方案」时，先问清它交付的是底盘总成还是只到零部件级

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>滑板底盘（总成级）</span><span class="mk-tag blue">上下解耦 · 可换壳</span></div><div class="mk-row between"><span>线控底盘（分层）</span><span class="mk-tag gray">仍是整车的一部分</span></div></div>
```

- 评估「换壳不改底盘」的价值时，把上车体与底盘分开算开发量与验证范围

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>底盘沿用 · 改动小</span><span class="mk-line" style="width:24%"></span></div><div class="mk-row"><span>上车体重做 · 改动大</span><span class="mk-line" style="width:74%"></span></div></div>
```

**什么时候不用**

- 把滑板底盘当成所有纯电车的通用架构：多数乘用车只是「长得像」

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>电池平铺车底</span><span class="mk-tag orange">多数纯电车的共同点</span></div><div class="mk-row between"><span>车身与底盘可整体分离</span><span class="mk-tag red">只有少数方案做到</span></div></div>
```

- 拿滑板底盘当补能方式：它与换电说的不是同一件事

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>滑板底盘</span><span class="mk-tag blue">结构分法</span></div><div class="mk-row between"><span>换电</span><span class="mk-tag gray">补能方式</span></div></div>
```

### 容易混淆

- vs **整车平台**：两者是包含关系。平台指可衍生多款车的整套底层关系（见 [[car-platform]]）；滑板底盘是原生纯电平台里的一种极端形态——把底盘做成一块可独立行驶的完整滑板，车身与底盘可整体分离。所以原生纯电平台不一定都是滑板底盘，而滑板底盘一定出自原生纯电思路。
- vs **换电**：一个说结构怎么分（上下分体、换壳），一个说能量怎么补（换电池包）。滑板底盘方案常预留换电接口，因为底盘独立、电池又集成在底盘里，换电与共享底盘容易配套出现——但两者分属结构设计与补能方式，是两件事。
- vs **「滑板」这个叫法**：名字来自外形——电池平铺、四轮推向四角，整块底盘看上去像一块装了四个轮的滑板。它不是某一种悬架形式，也不是某一家公司的专有技术。

### 选择题

滑板底盘之所以强调「全线控」，最根本的原因是什么？

- A. 线控系统的采购成本比机械结构更低
- B. 方向盘、踏板与执行机构之间没有机械连接，车身与底盘才能真正整体分离
- C. 线控能直接提高驱动电机的输出功率

答案: B

解析: 上下分体的障碍不在电池怎么摆，而在方向盘与踏板通往底盘的那些机械通路——转向柱、液压管路只要还在，车身就拿不下来，底盘也无法独立行驶。线控把指令改成电信号，才让分体成为可能；随之而来的失效降级与冗余要求，也就成了线控转向的硬性门槛。成本与电机功率都不是这一构型的关键约束。

### 告诉 AI

请解释滑板底盘时，先说明它属于「整车平台」的一种形态（把底盘做成可独立行驶、可整体换壳的完整件），再讲清上下分体与全线控之间的因果关系；凡涉及某个方案的开发周期、成本、碰撞表现这类数字，请标明是厂商口径还是第三方实测，并给出发布时间锚点；查不到的写「未公开」。不要把只是把电池平铺在车底的普通纯电车也称作滑板底盘。

### 接下来学什么

- [[vehicle-segments]] —— 车型分级：A、B、C 级车差在哪
- [[car-platform]] —— 回看：滑板底盘在「整车平台」里处在什么位置

### 来源

- 通用汽车最早提出滑板底盘概念（2002 年北美车展与 Hy-Wire 概念车）、Rivian 2021 年量产 R1T 与 R1S，以及国内滑板底盘的商业化探索（经济日报，2023-04-03）：http://www.ce.cn/cysc/newmain/yc/jsxw/202304/03/t20230403_38476841.shtml
- 滑板底盘的定义、上下车身解耦与线控系统的关系，以及 Rivian R1T 作为首个量产滑板底盘车型的拆解分析（电子工程专辑，2025-07-23；车型数据来自第三方机构博奇数据）：https://www.eet-china.com/mp/a423286.html
- 宁德时代 CIIC 一体化智能底盘「磐石底盘」发布（官方发布，2024-12-24；含上下车体解耦、整车量产时间 12–18 个月等厂商口径）：https://www.catl.com/news/8210.html
- 强制性国家标准 GB 17675—2025《汽车转向系 基本要求》标准解读（中国汽车标准化研究院，2025-12-02 发布、2026-07-01 实施；删除机械连接强制要求、完善线控转向失效规定）：https://www.catarc.ac.cn/mobile/detail/00919546117c4f4d91ee9db5d9cb62e1
- 小马智行与宁德时代联合发布基于宁德时代商用车底盘平台的 L4 级无人驾驶轻卡（新华网，2026-04-27）：http://www.news.cn/tech/20260427/c16df3610be546ba81972e46739cdecc/c.html