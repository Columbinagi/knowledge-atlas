## 045. 空气悬架与主动悬架

- id: `air-suspension`
- 分类: `c31`
- 英文名: Air Suspension & Active Suspension

### 你可能会说

> 「空气悬架听起来就是『贵』——它到底比普通弹簧好在哪？还有宣传里的『魔毯悬架』，车是怎么知道前面有减速带的？」

### 是什么

悬架决定车轮与车身之间「怎么连」：弹性元件管缓冲、阻尼器管晃动、导向机构管几何。空气悬架（Air Suspension）把固定刚度的钢制弹簧换成可充放气的空气弹簧——高度与刚度都变成可调量；再配上 CDC（连续阻尼控制）把阻尼软硬也变成毫秒级可调，「被动过坑」就升级成了「主动应对」。路面预瞄（宣传里的「魔毯」）让摄像头/激光雷达提前半秒左右扫描路况、悬架提前动作。国产化是这两年最大的变量：孔辉、拓普、保隆三家合计份额约 85%（行业口径），把空气悬架从 50 万元级打到 25 万元级车型上。

### 详解

- 悬架三个可调量，先分开再组合：弹簧管「多软多高」（承载力与车身高度）、阻尼管「晃动收得多快」（压缩与回弹的阻尼力）、几何管「车轮角度怎么随行程变」。被动悬架三个量出厂定死；空气悬架解锁第一个（刚度与高度随气压变）；CDC 解锁第二个（电磁阀减振器按毫秒级调节阻尼开度）；两者组合再叠加预瞄与域控，就是宣传里的「主动悬架/智能悬架」。
- 空气弹簧的收益要按场景说：烂路升高增加通过性；高速降低重心与风阻（对续航的账归 [[drag-coefficient]]）；装载自动调平（后座坐满、后备箱塞满，车头不「抬头」）；迎宾时降低方便上下车。刚度随气压变化的特性还带来「软硬兼得」：满载不会塌、空载不会颠——钢制弹簧只能按额定载荷折中，空气弹簧按实时载荷自适应。
- CDC（连续阻尼控制）是「软硬」的开关：减振器活塞阀上装电磁阀，按每秒上百次的频率调节阻尼油流过的开度——过弯撑住外侧（抑制侧倾）、颠簸放开（保留柔韧）。更快的形态是磁流变减振器（阻尼液随磁场秒变黏度）。阻尼调得再快也只能「事后应对」：轮子压上坑才开始动作。
- 「魔毯」= 预瞄 + 提前动作：把摄像头或激光雷达的路面识别接进悬架控制，提前约 0.5 秒（行业报道口径）扫描减速带与坑洼，悬架在车轮到达前就完成姿态调整——把「事后应对」变成「事前准备」。这就是为什么预瞄悬架常与智驾传感器共用硬件：感知归 [[sensor-suite]]，悬架只是消费感知结果的执行端之一。
- 国产化是空气悬架普及的真正推手：此前空气弹簧长期由威巴克等外资垄断、整套系统只在 50 万元以上车型出现；孔辉、拓普、保隆三家本土厂商把空气弹簧、供气单元、传感器与 ECU 逐项国产化后，合计份额已达约 85%（行业口径，孔辉官方口径累计交付空气弹簧超百万台份），2025 年空悬/主动悬架装机约百万套级、配置车型下探到 25 万元价格带（券商报告口径）。价格下探也带来预期管理：空悬是耐久件也是维修贵件，气压系统长期可靠性、爆震后的维修成本，都是购车决策里该一起算的账。
- 边界: 悬架的布置位置与硬点设计归 [[car-platform]]（240）；转向、制动、悬架怎么被统一协调归 [[chassis-domain]]（785）；簧上/簧下质量的口径归 [[vehicle-mass]]（270）；高速降高换风阻收益的账归 [[drag-coefficient]]（260）；手感的调校归 [[chassis-tuning]]（790）。

### 先知道

- 整车平台（见 [[car-platform]]）
- 整车质量（见 [[vehicle-mass]]）

### 别名

空悬、空气弹簧、主动悬架、CDC 悬架、魔毯悬架

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="纵剖视图：车身与车轮之间剖开一支空气悬架，可见空气弹簧（气囊）与下端连接的摆臂；右下方是供气链——压缩机把空气压入储气罐，储气罐经阀组按指令给气囊充气或放气；高度传感器装在摆臂上测出车高，信号（虚线）送回阀组，形成调高的闭环。"><defs><marker id="mk-air-suspension-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-air-suspension-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-air-suspension-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-air-suspension-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-air-suspension-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-air-suspension-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker><pattern id="hat-air-suspension-body" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/></pattern></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="8" y="22" width="242" height="18" fill="url(#hat-air-suspension-body)" stroke="var(--gray-4)" stroke-width="1"/><rect x="84" y="46" width="56" height="76" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><rect x="80" y="40" width="64" height="6" rx="2" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><rect x="80" y="118" width="64" height="6" rx="2" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><line x1="90" y1="60" x2="102" y2="60" stroke="var(--brand)" stroke-width="1"/><line x1="122" y1="60" x2="134" y2="60" stroke="var(--brand)" stroke-width="1"/><line x1="90" y1="76" x2="102" y2="76" stroke="var(--brand)" stroke-width="1"/><line x1="122" y1="76" x2="134" y2="76" stroke="var(--brand)" stroke-width="1"/><line x1="90" y1="92" x2="102" y2="92" stroke="var(--brand)" stroke-width="1"/><line x1="122" y1="92" x2="134" y2="92" stroke="var(--brand)" stroke-width="1"/><line x1="8" y1="198" x2="250" y2="198" stroke="var(--border)" stroke-width="1.2"/><circle cx="52" cy="172" r="24" fill="none" stroke="var(--text-2)" stroke-width="1.8"/><circle cx="52" cy="172" r="9" fill="none" stroke="var(--text-2)" stroke-width="1.2"/><line x1="52" y1="172" x2="110" y2="124" stroke="var(--gray-4)" stroke-width="9"/><rect x="124" y="152" width="26" height="14" rx="2" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/><line x1="124" y1="159" x2="114" y2="132" stroke="var(--text-3)" stroke-width="1.2"/><rect x="286" y="30" width="102" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="337" y="54.2" font-size="12" text-anchor="middle" fill="var(--text-2)">压缩机</text><rect x="286" y="86" width="102" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="337" y="110.2" font-size="12" text-anchor="middle" fill="var(--text-2)">储气罐</text><rect x="286" y="148" width="102" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="337" y="174.2" font-size="12" text-anchor="middle" fill="var(--text-2)">阀组</text><line x1="337" y1="70" x2="337" y2="86" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-air-suspension-b)"/><line x1="337" y1="126" x2="337" y2="148" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-air-suspension-b)"/><line x1="286" y1="170" x2="264" y2="170" stroke="var(--orange)" stroke-width="1.6"/><line x1="264" y1="170" x2="264" y2="100" stroke="var(--orange)" stroke-width="1.6"/><line x1="264" y1="100" x2="140" y2="100" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-air-suspension-o)"/><line x1="150" y1="163" x2="286" y2="186" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#mk-air-suspension-t3)"/><text x="150" y="60" font-size="12" fill="var(--brand)">空气弹簧</text><line x1="148" y1="58" x2="140" y2="58" stroke="var(--gray-4)" stroke-width="1"/><text x="20" y="140" font-size="12" fill="var(--text-2)">车轮</text><line x1="44" y1="138" x2="46.5" y2="148.6" stroke="var(--gray-4)" stroke-width="1"/><text x="156" y="160" font-size="12" fill="var(--text-2)">高度传感器</text><line x1="154" y1="158" x2="150" y2="159" stroke="var(--gray-4)" stroke-width="1"/></g></svg>
```

### 一句话

悬架的两个可调量——空气弹簧管高度与刚度、CDC 阻尼管软硬——加上路面预瞄的「提前半秒」，被动过坑变成了主动应对；国产化把这套系统从 50 万级打到 25 万级，「魔毯」从旗舰专属变成可以认真考虑的配置。

### 演示注解


图注：纵剖视图——气囊充放气改车高，压缩机与阀组闭环供气。

示意图是一支空气悬架的纵剖（弹簧与阻尼器在实车上同轴布置，图中只画「高度怎么调」这条链，阻尼软硬由 CDC 另管、不在此图）：高度传感器测出车身与车轮的相对高度，信号送到阀组，阀组按目标开闭气路——压缩机把空气压进储气罐、再经阀组给气囊充气则升高，放气则降低，构成闭环；右侧供气单元的画法为示意，实车布置随平台不同。原图里被删掉的信息挪到这里：四个车高状态是「烂路升高」（增加通过性）、「标准」、「高速降低」（降重心与风阻）、「迎宾更低」（方便上下车），高度变化同时改变气囊刚度与离地间隙；CDC 阻尼器管「软硬」，按毫秒级调节阻尼开度；「魔毯」预瞄是摄像头或激光雷达提前约半秒看路、悬架提前动作（行业报道口径）；国产化（孔辉、拓普、保隆合计约 85%，行业口径）把空悬从 50 万级打到 25 万级。原图左侧的简化剖面只示意弹簧与阻尼器同轴布置，四态只示意车身高度变化，不代表具体车型的行程数值；预瞄延迟「约 0.5 秒」随系统代际变化。渗透率与份额数字均为券商或行业统计口径、随时间快速变化，引用前请再核实。

### 主线位置

当前: 5

标题: 它在「智能化与底盘」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 谁负责 —— 辅助驾驶分级与责任分界
2. 靠什么看、怎么想 —— 感知硬件与决策算法
3. 怎么交互 —— 智能座舱与车机生态
4. 怎么执行 —— 线控转向与线控制动
5. 悬架与底盘域 —— 软硬高低怎么调、谁在协调
6. 手感与噪声 —— 底盘调校与整车 NVH
7. 泊车闭环 —— 感知加线控最容易落地的场景

### 正文分点

#### 悬架的三个可调量：弹簧、阻尼、几何

理解「主动悬架」前先把悬架拆开。弹簧决定「多软多高」：刚度低舒适但晃、刚度高稳定但颠，钢制弹簧的刚度出厂定死，只能按额定载荷折中。阻尼决定「晃动收得多快」：再软的弹簧没有阻尼也会像船一样晃，减振器就是把弹簧的往复运动耗散掉的部分。几何决定「车轮角度怎么随行程变」：导向机构的硬点设计（归 [[car-platform]]）控制前束、外倾随行程的变化，这层出厂即固定、日常不可调。所谓「主动化」，就是把前两个量从「出厂定死」改成「实时可调」：空气弹簧解锁高度与刚度，CDC 解锁软硬——两个量独立工作又相互配合：过弯时弹簧维持高度、阻尼撑住侧倾；烂路上弹簧升高通过性、阻尼放开柔韧感。

#### 空气弹簧：把「折中」变成「自适应」

钢制弹簧的一切特性都来自一根金属件的物理形状，空气弹簧则靠充放气：气囊里的空气柱越短（气压越高）刚度越大，充放气直接改变车身高度。四个场景收益：烂路升高增加通过角；高速降低——重心下降、稳定性提升，同时风阻与能耗改善（账归 [[drag-coefficient]]）；装载自动调平——后座满员、后备箱满载时车尾不塌；迎宾降低——上下车姿态更从容。更本质的是刚度自适应：满载不会压塌、空载不会颠簸，这是钢制弹簧做不到的「按实时载荷重新标定」。代价也要如实记：气压系统是耐久件（气泵、阀件、气囊都是潜在维修点），维修成本显著高于钢簧——「要不要空悬」除了体验还要算长期持有账。

#### CDC 与预瞄：从「事后应对」到「事前准备」

CDC（连续阻尼控制）在减振器的活塞阀上装电磁阀，按每秒上百次的频率调节阻尼力：过弯瞬间撑住外侧抑制侧倾，直行颠簸时放开保持柔韧；磁流变减振器走得更极端——阻尼液在磁场下瞬间改变黏度，响应更快。但无论阻尼多快，它都是「事后」的：轮子压上坑，动作才开始。「魔毯」预瞄补的是时间差：摄像头或激光雷达识别前方路面（减速带、坑洼、井盖），提前约半秒（报道口径）把路况信息交给悬架控制器，车轮到达前阻尼与高度已经就位——乘客几乎感觉不到冲击。这也是「智能底盘」叙事的连接点：悬架开始消费智驾的感知数据，成为感知的执行端之一（协调层归 [[chassis-domain]]）。侧倾抑制的效果最终要回到试验里量化：GB/T 6323-2014《汽车操纵稳定性试验方法》规定了稳态回转、转向瞬态响应等试验方法，主动悬架车型的侧倾角与车身姿态响应在这些试验里验收，具体限值由整车厂企业标准规定、以标准正文与企标为准。

#### 国产化：价格曲线的拐点

空气悬架的普及史几乎就是一部国产化替代史。此前整套系统由威巴克等外资厂商主导、只在 50 万元级以上车型出现；孔辉、拓普、保隆把空气弹簧、供气单元、传感器、ECU 逐项做下来后，三家合计份额约 85%（行业口径；孔辉官方口径累计交付超百万台份、合作 35 款以上车型），外资份额大幅下滑。价格曲线随之陡降：2025 年空悬/主动悬架装机进入百万套级、三年复合增速高企（券商报告口径），配置车型下探到 25 万元价格带，线控悬架进一步向 15 万元级试探（2026 年报道口径）。读行业数据时的口径提醒：渗透率有「25 万元以上车型」与「全部乘用车」两个分母，前者已达三成量级、后者仍在个位数——引用时必须带上口径。

#### 失效现象与现场判据：漏气、传感器与阻尼

空气悬架不是「坏了才知道」的舒适件，而是会影响车身姿态的安全相关系统：控制器、高度传感器、气泵与控制阀一旦失效，可能让车高在行驶中异常变化。按 ISO 26262-2018《道路车辆 功能安全》的方法，这类系统要先做危害分析与风险评估、定出 ASIL 等级与安全目标，再逐项设计安全机制（例如高度信号双路校验、降高动作限定在车速阈值内、失效后退到固定高度）——具体 ASIL 分级与安全目标由整车厂的安全档案定义，标准提供的是方法论框架。现场最常见的三类失效，按「现象→判据→处置」看：

- 气路泄漏：现象是停车一夜后车尾塌到限位块、过坎后一侧持续偏低、气泵频繁启动；判据是先校准胎压、找水平地面，整车静置约 12 h 后轮眉到轮心的高度下降超过 10 mm、或同一轴左右高度差超过 5 mm，即判气路泄漏或高度传感器零点漂移（维修口径的经验阈值，不是标准限值）；处置是分段封堵做保压检漏、用皂液找漏点，再查高度传感器标定与气泵干燥罐（水分结冰会堵阀）。
- 高度传感器失效：现象是仪表报悬架故障、车高停在某一位置不再调节，或左右高度「自相矛盾」；判据是读四个高度传感器的原始电压/高度值，单路偏离其余三路超出标定容差、或数值跳变不成线性；处置是更换传感器并重做零点标定，预防靠线束接头防水、走线避开排气管热源。
- CDC 阻尼失效：现象是单轮过坎后余振明显变长、车身像「开船」，或过弯侧倾突然变大；判据是电磁阀断电后退到默认阻尼，用诊断仪比对阻尼指令与实际电流（有指令、无电流 = 阀或线束故障）；处置是换阀或减振器总成，预防靠避免长时间在烂路用最软挡位、定期检查减振器渗油。

### 使用场景

**什么时候用**

- 看配置表时，用它把「空气悬架」四个字拆成可验证的配置：有没有 CDC、有没有预瞄、单腔还是双腔（空气弹簧的气室数量）——同一标签下的配置差很远

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>宣传「空气悬架」</span><span class="mk-tag blue">拆成可验证项</span></div><div class="mk-row between"><span class="mk-tag gray">CDC 有无</span><span class="mk-tag gray">预瞄有无 · 腔数</span></div></div>
```

- 犹豫「要不要上空悬」时，用它把账算全：体验收益（高度自适应、姿态控制）与长期账（维修成本、耐久性）一起算

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>要不要空气悬架</span><span class="mk-tag blue">体验与维修一起算</span></div><div class="mk-row between"><span class="mk-tag gray">调平 · 降风阻 · 舒适</span><span class="mk-tag gray">气囊与泵阀的耐久</span></div></div>
```

**什么时候不用**

- 不要把「魔毯」当成悬架类型：它是预瞄功能——同一套空悬加 CDC，配上预瞄才叫魔毯，拆掉预瞄还是普通自适应悬架

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">魔毯 = 新悬架类型</span><span>是预瞄功能</span></div><div class="mk-row between"><span class="mk-tag gray">硬件：空悬 + CDC</span><span class="mk-tag gray">加预瞄才有魔毯</span></div></div>
```

- 不要拿空悬渗透率直接套「所有车」：25 万元以上口径与全市场口径差几倍，引用数字必须带分母

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">渗透率三成 = 到处都是</span><span>那是 25 万+ 口径</span></div><div class="mk-row between"><span class="mk-tag gray">全市场仍个位数</span><span class="mk-tag gray">引用先问分母</span></div></div>
```

### 容易混淆

- vs **空气悬架与 CDC 阻尼**：空气弹簧管「高度与刚度」，CDC 管「软硬快慢」——两个独立可调量，可以单独存在也可组合。只有空气弹簧没有 CDC 的悬架，高度可调但阻尼仍是固定或分段式。
- vs **主动悬架与魔毯悬架**：主动悬架是「可调」的总称（空悬、CDC、磁流变都在内）；魔毯特指「带路面预瞄、提前动作」的功能形态。魔毯建立在主动悬架之上，是功能不是类别。
- vs **悬架可调与悬架几何**：可调的是弹簧与阻尼两个量；车轮定位几何（前束、外倾）由硬点设计定死、日常不可调——「软硬可调」不等于「几何可变」。
- vs **空悬架高与越野升高**：空悬的高度调节行程有限（厘米级，为通过性与姿态服务），不等于越野车的举升改装——把空悬当越野装备是常见的预期错位。

### 选择题

宣传称「魔毯悬架：摄像头提前识别减速带，车身几乎无感通过」。这套能力最准确的技术构成是？

- A. 一种新型弹簧材料，比钢簧更软
- B. 空气悬架 + CDC 可调阻尼的硬件底座，加上把智驾感知数据接进悬架控制器的路面预瞄——「提前半秒知道路况」是软件与感知的功劳，硬件本身还是那两个可调量
- C. 只需要更多摄像头，悬架硬件与普通钢簧悬架相同

答案: B

解析: 魔毯是「硬件可调 + 感知预瞄」的组合：空气弹簧与 CDC 提供毫秒级可调的执行能力，摄像头/激光雷达提供前方路况，控制器把两者接起来——车轮到达前就完成姿态调整。A 把功能创新误归为材料创新；C 缺了关键一环——悬架若不能快速调整（CDC 与可调弹簧），看到减速带也来不及动作，「提前知道」本身不消除冲击。

### 告诉 AI

请把「空气悬架与主动悬架」讲成「两个可调量 + 一层预瞄」。悬架三个量：弹簧（刚度与高度）、阻尼（晃动收得多快）、几何（硬点设计、不可调）；空气弹簧解锁第一个（充放气改高度与刚度：烂路升高、高速降低、装载调平、迎宾降低，刚度随载荷自适应），CDC 连续阻尼解锁第二个（电磁阀每秒上百次调软硬，磁流变更快），「魔毯」= 路面预瞄（摄像头/激光雷达提前约 0.5 秒、报道口径，悬架提前动作——把事后应对变事前准备）。产业线：国产化（孔辉/拓普/保隆合计约 85% 行业口径、孔辉官方口径累计交付超百万台份）把空悬从 50 万级打到 25 万级；渗透率口径要分「25 万元以上车型」（三成量级）与「全部乘用车」（个位数）；2025 年装机约百万套级（券商口径）。代价如实记：气囊泵阀耐久与维修成本。引用数字一律带口径与时间，不写投资建议、不做企业排名（厂商只作事实举例）。边界：硬点与布置归 240 car-platform，域协调归 785 chassis-domain，质量口径归 270 vehicle-mass，风阻账归 260 drag-coefficient，手感调校归 790 chassis-tuning。

### 接下来学什么

- [[chassis-domain]] —— 顺势：悬架的这些动作，由谁统一指挥
- [[drag-coefficient]] —— 对照：高速降高换来的风阻收益怎么记账
- [[chassis-tuning]] —— 延伸：可调量再多，手感仍由调校决定

### 来源

- Wikipedia「Air suspension」（延伸阅读：空气悬架的组成与工作原理概览）：https://en.wikipedia.org/wiki/Air_suspension
- Wikipedia「Suspension (vehicle)」（延伸阅读：车辆悬架的构成——弹性元件、阻尼与导向机构）：https://en.wikipedia.org/wiki/Suspension_(vehicle)
- Wikipedia「Shock absorber」（延伸阅读：阻尼器原理与可调阻尼的技术背景）：https://en.wikipedia.org/wiki/Shock_absorber
- 国家标准全文公开系统检索页：GB/T 6323-2014《汽车操纵稳定性试验方法》（现行推荐性国标；稳态回转、转向瞬态响应等试验方法）：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=6323
- ISO 26262-2018《道路车辆 功能安全》（国际标准；功能安全管理与 ASIL 分级的方法论框架）
