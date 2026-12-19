## 045. 碳化硅

- id: `sic-mosfet`
- 分类: `c3`
- 英文名: Silicon Carbide (SiC)

### 你可能会说

> 都说碳化硅是「第三代半导体」，它装到车上到底比 IGBT 强在哪，又贵在哪？

### 是什么

碳化硅功率器件是用碳化硅（第三代半导体材料）制成的功率开关——在[[motor-controller|电机控制器]]的三相桥里，它替硅基 IGBT 干「直流变三相交流」的开关活：每次开关更利索（损耗更低），还能扛更高电压、开得更快。主驱用的是其中的 SiC MOSFET。

### 详解

- 先抓住「开关」两个字：控制器里的六个开关每秒开合上万次，每关一次都留一点「尾巴损耗」——就像关水龙头时总会滴下几滴。硅开关的尾巴长，碳化硅的尾巴几乎为零；一次省不了多少，但一次驾车出行开关上百万次，累计省下的就是整车电耗。
- 材料优势变成器件优势的路径：4H-SiC 禁带宽度约 3.2 eV（硅约 1.1 eV）、临界击穿场强约为硅的 10 倍——同样耐压等级下，导通层可以做薄约一个数量级、掺杂浓度可以更高，于是比导通电阻与开关损耗同时下降。
- 它换的是三相桥上的六个开关，不是电机本体：效率收益发生在「直流 → 三相交流」这一段，对应[[edrive-system|电驱系统]]效率连乘链里的逆变器环节。
- 截至 2026 年：主驱功率模块中 SiC MOSFET 占比约 30.9%（1–5 月国内上险口径）；在 800V 车型里，用 SiC 做主驱的比例约 77%——它是「第三代半导体」在乘用车上最先规模化的落点。

### 先知道

- 电机控制器 MCU（见 [[motor-controller]]）
- 开关损耗与导通损耗

### 别名

SiC、碳化硅 MOSFET、SiC 功率模块

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="曲线视图：两条开关损耗随开关频率变化的示意曲线——硅 IGBT 的损耗随频率上升明显更陡，SiC MOSFET 更平缓；同一耐压等级、同一相对刻度下对比，不标实测数值。"><defs><marker id="mk-045-sic-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-045-sic-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-045-sic-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-045-sic-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-045-sic-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-045-sic-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="60" y1="178" x2="60" y2="44" stroke="var(--text-3)" stroke-width="1.2" marker-end="url(#mk-045-sic-t3)"/><line x1="58" y1="176" x2="364" y2="176" stroke="var(--text-3)" stroke-width="1.2" marker-end="url(#mk-045-sic-t3)"/><path d="M60 176 C150 170,240 120,338 56 L338 132 C250 158,150 174,60 176 Z" fill="var(--brand)" fill-opacity="0.1" stroke="none"/><path d="M60 176 C150 170,240 120,338 56" fill="none" stroke="var(--orange)" stroke-width="2.4"/><path d="M60 176 C150 174,250 158,338 132" fill="none" stroke="var(--brand)" stroke-width="2.4"/><text x="60" y="32" fill="var(--text-2)">开关损耗（相对，示意）</text><text x="364" y="198" text-anchor="end" fill="var(--text-2)">开关频率（相对，示意）</text><text x="70" y="54" font-size="12" fill="var(--text-3)">同一耐压等级下对比</text><text x="300" y="40" text-anchor="middle" fill="var(--orange)">硅 IGBT</text><text x="300" y="166" text-anchor="middle" fill="var(--brand)">SiC MOSFET</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="对比视图，同样耐压下 SiC 导通层更薄比导通电阻更低；IGBT 双极器件关断有拖尾电流，SiC 单极器件关断干脆。"><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="200" y1="18" x2="200" y2="214" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4 4"/><text x="104" y="30" text-anchor="middle" fill="var(--orange)">硅 IGBT</text><text x="296" y="30" text-anchor="middle" fill="var(--brand)">SiC MOSFET</text><rect x="16" y="46" width="176" height="72" rx="8" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.4"/><text x="104" y="88" text-anchor="middle" fill="var(--text)">导通·电阻高</text><rect x="208" y="46" width="176" height="72" rx="8" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="296" y="88" text-anchor="middle" fill="var(--text)">导通·电阻低</text><rect x="16" y="138" width="176" height="72" rx="8" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.4"/><text x="104" y="180" text-anchor="middle" fill="var(--text)">开关·拖尾电流</text><rect x="208" y="138" width="176" height="72" rx="8" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="296" y="180" text-anchor="middle" fill="var(--text)">开关·几乎无拖尾</text></g></svg>
```

### 一句话

IGBT 关断时的拖尾电流是开关损耗的大头；SiC MOSFET 是单极器件、没有拖尾——每次开关省一点，一次 CLTC 循环里上百万次开关累计起来，就是整车电耗的差距。

### 演示注解


图注：曲线视图——频率越高，硅 IGBT 损耗越陡，SiC 更缓。

示意图：曲线为两条损耗随开关频率上升的相对形态（纵轴开关损耗、横轴开关频率，均只取相对刻度），两条线的间距与斜率只表达「SiC 损耗更低、涨得更慢」，不代表实测数值。

视图为什么换：旧图画的是「关断瞬间的电流波形」，回答的是单次开关的过程；本卡真正要对比的是「开关损耗随频率累积」——它才是与高频化、母线电容缩小、结温余量相连的那本账，所以改成损耗—频率对比曲线。旧图撤下的标注记于此：① 「拖尾」指引与两条副标签「关断拖尾 → 损耗面积大」「几乎无拖尾 → 面积小」，机理见正文「损耗的两本账」；② 图题「关断瞬间的电流波形（示意）」；③ 底部注脚「阴影面积 ≈ 该次开关的能量损耗（电压 × 电流对时间积分）」。

本图不画的部分：耐压与温度优势不在图上——4H-SiC 禁带约 3.2 eV（硅约 1.1 eV）、临界击穿场强约为硅的 10 倍，同耐压下导通层更薄；车用模块结温上限常见 175 °C。这些是器件参数，不是本图要回答的「损耗随频率」问题，只留在正文。两条曲线的起点接近、随频率拉开，正是「有无关断拖尾」的直接结果。

图注：对照视图——同样耐压下，SiC 导通与开关两本账都占优。

示意：左列硅 IGBT、右列 SiC MOSFET；上盒为导通（电阻高 / 电阻低），下盒为开关（拖尾电流 / 几乎无拖尾）；盒色只区分器件类型，盒的大小与间距不代表实测比例；10 倍、80% 等量级数字不进图，机理与出处见正文「损耗的两本账：导通与开关」。

### 主线位置

当前: 5

标题: 它在「电驱与电机」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 电驱总成 —— 它是一整套总成，不是一台电机
2. 电机本体 —— 为什么主流是永磁同步
3. 绕组与冷却 —— 扁线与油冷：把功率密度顶上去
4. 其他技术路线 —— 异步电机与轴向磁通
5. 控制器与功率器件 —— 直流怎么变成三相交流
6. 传动 —— 降速增扭，落到车轮
7. 考核 —— 效率图与评价指标

### 正文分点

#### 损耗的两本账：导通与开关

两本账为何都赢，见上方两列对照图：导通赢在材料——临界击穿场强约为硅的 10 倍，同样耐压下导通层更薄、掺杂更浓，比导通电阻更低；开关赢在结构——IGBT 双极器件的少数载流子形成拖尾电流，电压电流相乘的损耗面积大；SiC MOSFET 单极器件靠多子导电，关断干脆，几乎没有拖尾。

量级上有实测口径可参照：1200V/400A 的 SiC 模块，开关能量损耗比同类硅 IGBT 模块低约 80%（Semikron 团队 IEEE 论文，模块级实验口径）；学术台架上的逆变器峰值效率对比为 99.1% vs 97.1%（Applied Energy 论文，30kW 级实验系统）。落到工程区间：逆变器峰值效率从硅 IGBT 的约 97%–98% 抬到 99% 上下。注意这些数字都是「逆变器级、峰值工况」的口径——整车层面的收益要按工况加权，见下一节。

省下的损耗还会换成第二种资源：既然每次开关便宜，开关频率就可以拉高（约为 IGBT 的数倍），母线电容、滤波电感等被动件随之缩小，控制器功率密度才能做到数十 kW/L 这一级（先进研究样机已达 47.8 kW/L）。频率不是目标，是低损耗买来的自由度。

口径上还要把系统级与器件级分开：GB/T 18488-2024《电动汽车用驱动电机系统》对「驱动电机系统」（电机与控制器合在一起）的效率与温升规定了试验方法，因此器件级或逆变器级的峰值效率不能直接当作系统效率；该标准对效率与温升有具体试验要求，具体限值与工况以标准正文为准。这也是前面那些 99% 只能当量级参考、不能拿来反推续航的原因。

#### 为什么和 800V 绑在一起

800V 平台需要 1200V 级的功率器件。硅 IGBT 也能做 1200V，但高压下它的拖尾更长、开关损耗恶化更明显；SiC 的耐压优势恰恰在高压段最值钱——同样的 1200V，SiC 的损耗代价比 IGBT 小得多。所以 800V 车型里约 77% 用了 SiC 主驱（2026 年 7 月券商月报转引 NE 时代口径），而 800V 迁移本身又是 SiC 器件市场 2026 年增长约 25% 的主因（Yole 口径）——两者互相成就。

但「绑定」是经济性选择，不是物理必然：800V 也能用 IGBT（性能打折），400V 也能用 SiC（企业口径下损耗仍可降 30%–50%）。反过来要警惕的口径陷阱：宣传里「SiC 让续航提升 5%–10%」这类数字，多数是「800V 架构 + SiC 器件 + 整车低压系统减重」的平台合计收益，不能全记在器件头上；单看器件在 CLTC 工况的效率贡献，企业口径多在 3–5 个百分点一档。

#### 成本账：贵出来的从哪赚回来

贵有贵的结构：衬底长晶慢、切割损耗大，占 SiC 功率器件及模块成本超过 40%（国内头部衬底企业口径）。价格曲线正在快速下行——车用 SiC MOSFET 单管（国际大厂对大客户口径）从 2024 年的 6.0–6.5 美元降到 2026 年的 3.0–3.5 美元；6 英寸衬底从 2024 年初约 4500 元/片降到 2026 年约 1500 元/片并趋稳，8 英寸产线在 2026 年中已到约 4000 元/片（摩根大通研报口径）。

整车这边的算法是：器件贵出来的钱，对上效率省下来的电池容量——同续航要求下电池可以缩几千瓦时，长续航与高性能车型最先回本，这也是 SiC 从高端车往下渗透的路径。截至 2026 年，主驱 SiC 占比约三成；它往中低价位车型下沉的速度，基本取决于衬底与器件价格的下行速度。

#### 失效与现场判据：短路、栅氧与结温

SiC MOSFET 的失效模式与硅 IGBT 不完全一样，现场最常见的是三类，判据都可以在断电状态下用万用表和静态参数测试先筛一遍：

- 桥臂直通 / 短路击穿。现象是主驱报「过流」或「退饱和」，母线电流出现尖峰，严重时模块壳体开裂。判据：断电后用二极管档测 D-S，正常时一个方向可读到体二极管的正向压降（SiC 在数伏量级，明显高于硅的 0.7 V 左右），反向截止；若 D-S 双向都接近 0 Ω（小于 1 Ω），说明芯片已经击穿。处置：更换功率模块，同时排查驱动关断负压（常见为 -4 V）、死区时间与退饱和保护；预防靠退饱和检测在 μs 级内关断，以及门极回路的有源钳位。
- 栅氧退化。现象是阈值电压漂移、导通电阻上升，表现为同样工况下温升变高、效率下降。判据：同结温、同门极电压口径下，Vth 较出厂值漂移超过 0.5 V，或 Rds(on) 上升超过 20%，判为退化；若 G-S 之间从正常的高阻跌到几十欧，则是栅氧击穿。处置：整模块更换；预防靠把门极电压应力控制在规格内，避免长期高温运行。
- 结温超限。现象是热阻退化后结温爬升，触发过温降功率。判据：结温超过封装额定上限（车用模块常见 175 °C，具体以器件规格书为准）并反复触发保护，或壳温到结温的热阻较初始值上升超过 20%。处置：检查冷却液流量与导热界面；预防是在控制器级做结温估算与降额，而不是只靠 NTC 测壳温。

这三类失效的共性是「先测静态参数，再谈更换」：D-S、G-S 两个直流电阻，加上 Vth 与 Rds(on)，就能把短路、栅氧、退化区分开，比直接上电复测安全得多。

### 使用场景

**什么时候用**

- 看「SiC 提升续航 X%」的宣传时，先分清是器件单独贡献还是 800V+SiC 平台合计

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>平台合计收益</span><span class="mk-tag green">续航 5%–10%</span></div><div class="mk-row between"><span>器件 CLTC 贡献</span><span class="mk-tag blue">效率 3–5 个百分点</span></div><div class="mk-row between"><span>两者关系</span><span class="mk-tag gray">合计 ≠ 单独</span></div></div>
```

- 评估 2026 年主流配置时，用渗透率数字定位

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>主驱 SiC 占比（1–5 月）</span><span class="mk-tag blue">约 30.9%</span></div><div class="mk-row between"><span>800V 车型内 SiC 主驱</span><span class="mk-tag green">约 77%</span></div></div>
```

**什么时候不用**

- 把 800V 和 SiC 划等号：两个维度可以自由组合

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag gray">800V + IGBT</span><span>可行 · 性能打折</span></div><div class="mk-row"><span class="mk-tag gray">400V + SiC</span><span>可行 · 收益缩水</span></div><div class="mk-alert">⚠ 绑定是经济性选择，不是物理必然</div></div>
```

- 拿台架峰值效率当整车续航收益：一个工况点替不了一条工况曲线

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">逆变器峰值 99%</span><span>单点口径</span></div><div class="mk-row between"><span class="mk-tag gray">整车 CLTC</span><span class="mk-tag gray">按工况加权</span></div></div>
```

### 容易混淆

- vs **硅基 IGBT**：同为逆变器里的开关器件。IGBT 是双极器件、有关断拖尾，但成熟、便宜、够用；SiC MOSFET 是单极器件、无拖尾、高频低损，但更贵。两者之间还有「混合模块」（IGBT + SiC 二极管）等过渡形态，不是非此即彼的一次性替换。
- vs **氮化镓（GaN）**：同属宽禁带半导体。车用主驱以 SiC 为主（1200V 级、大电流）；GaN 目前多用在车载充电机、DC-DC 这类高频小功率段，两者的战场基本不重叠。
- vs **800V 平台**：一个是电压架构、一类是器件，没有必然绑定——800V 可以用 IGBT，400V 也可以用 SiC。把两者绑在一起的是经济账：高压段 SiC 的损耗优势最值钱。

### 选择题

SiC MOSFET 的开关损耗显著低于硅基 IGBT，机理上的根源是？

- A. 禁带更宽，所以导通电阻接近于零
- B. 单极导通、关断无拖尾电流，且临界场强高使导通层更薄
- C. 开关频率更高，损耗被摊薄了

答案: B

解析: A 夸大了——禁带宽带来的是更薄的导通层与更低的比导通电阻，不是零电阻。C 把因果说反了：正因为每次开关损耗低，才敢把频率拉高，频率是结果不是原因。根源在 B：单极器件没有少数载流子复合的拖尾，材料特性又让导通损耗同时下降。

### 告诉 AI

对比某款车主驱逆变器的器件方案：功率器件类型（硅 IGBT / 混合模块 / SiC MOSFET）、母线电压平台（400V / 800V）、逆变器峰值效率、CLTC 工况效率或续航收益，逐项注明来源与发布时间。若宣传中提到「SiC 带来的提升」，请说明该数字的口径是器件单独贡献还是 800V+SiC 平台合计；查不到的项目直接写「未公开」，不要按电压平台反推器件类型。

### 接下来学什么

- [[reducer]] —— 下一站：转速与扭矩出了电机，还隔着一对齿轮
- [[motor-controller]] —— 回上一站：这些开关装在哪台盒子里、怎么被驱动
- [[multi-in-one-drive]] —— SiC 与高频省下来的空间，正是集成度继续加码的余量

### 来源

- SiC 与 IGBT 牵引系统综合对比：逆变器效率 99.1% vs 97.1%、JC08 工况能耗改善约 5%（Applied Energy 论文）：https://www.sciencedirect.com/science/article/abs/pii/S0306261916306560
- 30 kW SiC 牵引逆变器样机：峰值效率 99.5%、功率密度 15 kW/L（IEEE APEC 2018）：https://ieeexplore.ieee.org/document/8341204
- 1200V/400A SiC 模块开关能量损耗比硅 IGBT 模块低约 80%（Semikron 团队，IEEE）：https://ieeexplore.ieee.org/document/7988909
- 主驱 SiC MOSFET 占比约 30.9%（2026 年 1–5 月上险口径）与 800V 车型 SiC 主驱渗透率约 77%（国信证券能源电子月报，2026-07-17，口径来自 NE 时代）：https://www.eet-china.com/mp/a511941.html
- 衬底占 SiC 功率器件及模块成本超 40%、开关损耗降低超 75%（三安光电行业访谈，福建省工信厅转载，2024-03-25）：https://gxt.fujian.gov.cn/zwgk/xw/hydt/xydt/202403/t20240325_6419222.htm
- 车用 SiC MOSFET 价格走势（2024 年 6.0–6.5 美元 → 2026 年 3.0–3.5 美元）与衬底价格（摩根大通研报，2026-05-27）：https://finance.sina.com.cn/stock/hkstock/marketalerts/2026-05-27/doc-inhzhxzw0900118.shtml
- 800V SiC 电驱损耗降低 50%–70%、CLTC 综合效率提升 3%–5%（哪吒汽车浩智电驱技术发布，企业口径）：https://icspec.com/news/article-details/2106608
- 高环境温度高功率密度 SiC 电机驱动控制器（研究样机：105℃ 环境、峰值功率 127 kW、功率密度 47.8 kW/L；文中引用硅基控制器功率密度极限约 23.5 kW/L）（《电工技术学报》2025）：https://dgjsxb.ces-transaction.com/fileup/HTML/2025-15-4889.htm
