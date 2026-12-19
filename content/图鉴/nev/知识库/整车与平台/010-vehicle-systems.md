## 010. 整车构成

- id: `vehicle-systems`
- 分类: `c5`
- 英文名: Vehicle Composition

### 你可能会说

> 一辆车到底由哪些部分组成？「三电」是不是就等于整车的全部？

### 是什么

整车构成是把一辆车按「谁负责什么」拆成几大块的认知框架：车身管承载与安全、底盘管行驶与操控、三电管储能与动力、座舱与电子管交互与信息。它不列零件清单，只回答两件事——有哪些块、出了问题该找哪块。

### 详解

- 它回答的是「这辆车由哪几块组成、各自管什么」，不是「有哪些零件」。同一块里的零件可能装在完全不同的位置——三电的电池在地板下、电驱在车桥上、电控在前舱，但它们做的是同一件事：把电变成动力。
- 边界靠「职责」划，不靠「位置」划。判断一个部件属哪一块，最省事的问法是「它坏掉会出什么症状」：车机死机是座舱与电子，过坎发飘是底盘，续航掉得快是三电，碰撞后乘员舱变形是车身。
- 四块不是并列关系，而是有层次的：车身是承载其余三块的壳与骨架；三电只服务动力链，它既不决定车跑多稳，也不决定屏好不好用。把三电与整车混为一谈，最容易在选车和读参数时被带偏。
- 这套口径与燃油车教材不同。教材的四大部分是「发动机、底盘、车身、电气设备」，因为发动机曾是动力来源；电动化后动力来源换成三电，本条据此重划。

### 先知道

- 三电系统总览（见 [[three-electric]]）
- 整车与平台（见 [[vehicle-platform]]）
- 车身、底盘、总成这几个词的基本含义

### 别名

整车构成、整车组成、整车四大件、汽车构造

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="正投影：纯电乘用车右侧视轮廓，四个引线标注分别指向车身骨架与覆盖件、座舱与电子、三电（地板下的电池）与底盘（车轮总成）；四块按职责划分，不按零件位置划分。"><defs><marker id="mk-vehicle-systems-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-vehicle-systems-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-vehicle-systems-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-vehicle-systems-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-vehicle-systems-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-vehicle-systems-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><path d="M36,148 L36,118 Q36,110 48,108 L74,104 L106,72 Q112,64 124,64 L230,64 Q242,64 248,74 L280,104 L330,108 Q344,110 344,120 L344,148 Z" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><line x1="100" y1="148" x2="280" y2="148" stroke="var(--gray-4)" stroke-width="1.4"/><rect x="70" y="124" width="238" height="16" rx="4" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><rect x="148" y="82" width="98" height="26" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.3"/><circle cx="100" cy="148" r="22" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="100" cy="148" r="9" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="280" cy="148" r="22" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="280" cy="148" r="9" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><line x1="58" y1="46" x2="68" y2="100" stroke="var(--text-3)" stroke-width="1"/><text x="58" y="40" text-anchor="middle" fill="var(--text-2)">车身</text><line x1="210" y1="50" x2="210" y2="81" stroke="var(--text-3)" stroke-width="1"/><text x="210" y="44" text-anchor="middle" fill="var(--text-2)">座舱与电子</text><line x1="62" y1="208" x2="88" y2="167" stroke="var(--text-3)" stroke-width="1"/><text x="62" y="214" text-anchor="middle" fill="var(--text-2)">底盘</text><line x1="300" y1="206" x2="300" y2="142" stroke="var(--text-3)" stroke-width="1"/><text x="300" y="214" text-anchor="middle" fill="var(--text-2)">三电</text></g></svg>
```

### 一句话

四块各管一段：车身穿起来、底盘跑起来、三电动起来、座舱与电子连起来——想让一个名词有地方可挂，先把它归到这四块里。

### 演示注解


图注：正投影视图——一辆车拆成车身、底盘、三电、座舱与电子四块。

示意图：车身用轮廓表示，只取「骨架与覆盖件」这一层含义，白车身的板材与焊点结构未展开；三电画成地板下的一个整块，实际电池、电驱、电控分布在三个不同位置；右侧图例代表职责范围，不代表零件数量。

四块是职责划分，不是国标强制分类；图中标注位置只说明每块大致在哪，不代表零件实际安装位置——线束与冷却回路都可能横跨数块。

### 主线位置

当前: 1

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

#### 这一刀切在「谁负责什么」，不是「零件装在哪」

汽车教材给的标准拆法是四大部分：发动机、底盘、车身、电气设备。那是燃油车时代的切法——发动机是动力来源，底盘负责行驶，车身负责装载，电气设备负责辅助。电动化把第一块整个换掉了，所以本图鉴按电动车的实际重划成四块：车身、底盘、三电、座舱与电子。三电取代发动机与变速箱成为动力来源；座舱与电子取代「电气设备」，成了人机交互与信息处理的主战场。

四块的边界是职责边界，不是位置边界。判断一个部件属于哪块，最省事的办法是问它出问题会表现成什么症状：车机卡顿、屏幕黑屏属于座舱与电子；过坎发飘、刹车偏软属于底盘；续航掉得快、充电功率上不去属于三电；碰撞后乘员舱变形、车身异响属于车身。位置反而会骗人——同一根线束可以横跨三块，同一个冷却回路既服务三电也服务座舱。所以这套拆法是用来定位问题的，不是用来给零件上户口的。

四块的划法不是强制分类，但每一块的验收口径有标准可依：车身术语与车身结构的分区看 GB/T 4780-2020《汽车车身术语》，整车与电动化的通用术语看 GB/T 19596-2017《电动汽车术语》，碰撞后车身是否失效看 GB 11551-2014《汽车正面碰撞的乘员保护》的乘员保护验收结果，三电里的电池包是否安全看 GB 38031-2025《电动汽车用动力蓄电池安全要求》。要分清标准管到哪一步——标准规定的是「每一块里的东西怎么验收」，不是「一辆车必须分成几块」；本条的四个块是阅读地图，不是合规清单。举例：碰撞后判定车身失效，看的是乘员舱结构完整性与约束系统的验收结果，GB 11551-2014 对正面碰撞乘员保护有分级要求，具体限值与试验条件以标准正文为准；电池包被判失效，看的是热扩散、外部火烧等项目的试验结果，同样以标准正文为准。

#### 电动化真正换掉的是动力链

纯电车型上，发动机、变速箱、油箱三样一起消失了，动力链缩短成：电池 → 电控 → 电驱 → 减速器 → 车轮。零件数量随之大幅下降。雷诺在其官方技术栏目里给出的对照是：一台内燃机仅运动件就有 200–300 件，连上排气与变速器等整套动力总成，零件数可以上万；而纯电的驱动电机运动件只有 20–30 件（雷诺官方技术博客，2026-09-07）。零件越少，靠摩擦与磨损出故障的环节就越少——这是「电动车保养省」的物理来源。

第二个结构变化是电池的位置：平铺在地板下、夹在前后轴之间。重心因此降低，前后配重更容易做平，机舱与后排空间也被腾了出来。行业把这种「下部是电池 + 电驱 + 悬架，上部再扣一个车身」的布置叫滑板底盘（skateboard）。它带来一个直接后果——三电与底盘在物理上叠在了一起，但职责上仍是两块，这正是上一条强调「按职责划界」的现实原因。

#### 座舱与电子为什么必须单列一块

燃油车教材里那块叫「电气设备」，管的是蓄电池、起动、照明、仪表这些辅助功能，本质是配角。电动化之后这块的性质变了：它成了车与用户之间的唯一界面，也成了成本的大头之一。同济大学余卓平在 2026 年 4 月的公开演讲里回顾过一条趋势：电子技术占整车价值的比例，从上世纪六七十年代的约 10% 升到约 40%（演讲口径，非统计值，仅作趋势参考）。方向已经很清楚——它不该再塞进「电气设备」这个旧筐。

软件的分量同样在涨，只是目前更多体现为预测而非统计——中国电动汽车百人会 2026 年 7 月的一篇文章里，机构对未来软件占整车价值的比例给出了很高的预期（属预测口径，不是统计值；详见来源）。它说明的一件事已经够支撑本条的划分：屏幕、控制器、线束与软件这些「连起来」的部分，值得单列第四块。

### 使用场景

**什么时候用**

- 遇到一个没听过的名词，先用它做第一层定位：归到哪一大块，再去那块里找对应词条

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>车机卡顿</span><span class="mk-tag blue">座舱与电子</span></div><div class="mk-row between"><span>过坎发飘</span><span class="mk-tag orange">底盘</span></div><div class="mk-row between"><span>续航打折</span><span class="mk-tag gray">三电</span></div></div>
```

- 看参数表或拆解图时，用它给每个部件归位——先分清说的是哪一层的件

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>这属于哪一块</span><span class="mk-line" style="width:46%"></span></div><div class="mk-row"><span>这块里已有哪张卡</span><span class="mk-line" style="width:34%"></span></div></div>
```

**什么时候不用**

- 不要拿它给零件抠归属：滑板底盘上三电与底盘是叠在一起的，按「谁负责」分，不按装在哪儿分

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>电池算底盘还是三电</span><span class="mk-tag red">两头都沾</span></div><div class="mk-row between"><span class="mk-tag gray">换问法</span><span class="mk-tag gray">它坏了出什么症状</span></div></div>
```

- 不要以为这是强制口径：教材的「四大部分」是燃油车时代的划分，电动化后各家画法并不一致

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">硬套燃油车四大件</span><span>发动机一格空着</span></div><div class="mk-row between"><span class="mk-tag gray">按电动化重划</span><span class="mk-tag gray">三电 + 座舱电子</span></div></div>
```

### 容易混淆

- vs **三电**：三电只是四块里的一块，只服务动力链；整车还包括车身、底盘与座舱电子。问「这属于三电吗」，等价于问「它归不归动力链管」。
- vs **底盘**：底盘是接受动力、让车按驾驶员意图行驶的那一套（悬架、转向、制动、车桥），是四块中的一块；整车是四块的合集。滑板底盘把三电与底盘在物理上叠在一起，但职责仍是两码事。
- vs **整车平台**：平台讲的是「同一套底子怎么衍生出多款车」，是纵向的复用关系；整车构成讲的是「一辆车里有哪些块」，是横向的切分。两者都在这个主题下，但回答的是不同问题。

### 选择题

下面哪一句对「整车构成」的说法是对的？

- A. 纯电车型上发动机、变速箱、油箱依然存在，只是换成了电驱动
- B. 三电是四块里的一块，管的是动力链；车身、底盘、座舱电子不在其中
- C. 「四大块」是国标强制的划分，所有车厂口径必须一致

答案: B

解析: 纯电车型没有发动机、变速箱与油箱（插混、增程另说，见下一张卡）。而「四大块」是教材与行业的惯用拆法，不是强制标准，各家边界画法不同——本条按电动化后的实际职责，把它重划为车身、底盘、三电、座舱与电子。

### 告诉 AI

请按「车身 / 底盘 / 三电 / 座舱与电子」四块来解释一辆新能源车由什么组成，每块用一句话说明它负责什么，再说清三电的纵深内容在哪些词条里。凡引用电子或软件占整车价值、占整车成本的比例，请注明是统计值还是预测值、出处与年份；查不到权威出处就直接写「未公开」，不要用行业平均值补位。

### 接下来学什么

- [[powertrain-forms]] —— 下一站：纯电、插混与增程怎么分，这决定车上还有没有发动机
- [[edrive-system]] —— 想先钻透一块：三电里最具体的那一套总成

### 来源

- 汽车总体构造的「四大部分」划分（发动机、底盘、车身、电气设备）——《汽车概论》教材章节（教学口径）：https://www.wsbookshow.com/uploads/bookfile/201612/9787517047513_1.pdf
- 汽车「四大件」的职责与分类科普（北京汽车博物馆「懂车必修课」，2025-12-04）：https://peking.bjd.com.cn/content/s6931278fe4b0377c883a2392.html
- 纯电车型的零件数量对照、滑板底盘布置与三电构成（雷诺官方技术博客，2026-09-07）：https://www.renault.es/blog/tecno-tendencias/partes-coche-electrico.html
- 电子与软件占整车价值的比例口径（中国电动汽车百人会，苗圩《新能源汽车产业发展的中国道路》，2026-07-13；文中占比为摩根士丹利估算与大众预测，非统计值）：https://www.chinaev100.com/focus/detail/2866
- 电子技术占整车价值比例的变化回顾（证券日报「2026 年证券市场年会汽车资本大会」同济大学余卓平演讲，2026-04-27；演讲口径，非统计值）：https://finance.sina.com.cn/wm/2026-04-27/doc-inhvxath9063845.shtml
- GB/T 4780-2020《汽车车身术语》：车身结构与车身分区术语的引用基准
- GB 11551-2014《汽车正面碰撞的乘员保护》：正面碰撞乘员保护的验收基准