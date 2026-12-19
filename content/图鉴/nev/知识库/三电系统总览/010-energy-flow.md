## 010. 三电能量流

- id: `energy-flow`
- 分类: `c10`
- 英文名: Energy Flow

### 你可能会说

> 「电从电池出来就直接到电机了吗？充电和回收走的，是不是另外一套线路？」

### 是什么

三电能量流是电能在整车里的完整流动路径：以动力电池为枢纽，电沿驱动、回收、充电、低压供电四条路径进出，方向与形态（交流或直流、高压或低压）各不相同——它是一张「路线图」，不是任何一套系统的内部构造图。

### 详解

- 本条站在整车视角，把电能的流动整理成以动力电池为枢纽的四条路径：驱动（电池到车轮）、回收（车轮回电池）、充电（桩进电池）、低压供电（高压降到 12V）。它不展开任何一套系统的内部构造——那是电池、电驱、电控各主题的事。
- 驱动链与回收链共用同一套硬件：逆变器和驱动电机都双向工作，回收就是这条链的反向走法，车上并没有为回收单独加装的「发电机」。
- 充电链有两个分支，分界点是「整流发生在哪」：交流慢充在车内的车载充电机（OBC）完成，直流快充在桩内完成、绕过 OBC 直接进电池。
- 低压支路是高压系统之外的「第二条供电网」：DC-DC 把高压直流降到 12V，整车下电后它仍要养着防盗、唤醒与通讯，所以高压电池永远有一根看不见的「输液管」连着低压系统。
- 损耗分布的规律：转换环节（逆变器、电机、减速器、OBC、DC-DC）是损耗大头，输送环节（高压线束、配电、连接器）损耗很小——查能耗问题，先查前者。

### 先知道

- 三电系统总览（见 [[three-electric]]）
- 电驱系统（见 [[edrive-system]]）

### 别名

能量流、三电能量流、整车能量流、电能流动路径

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：电池经高压配电、逆变器、驱动电机、减速器到车轮的驱动链；虚线箭头从车轮指回电池，表示能量回收。"><defs><marker id="mk-energy-flow-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-energy-flow-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-energy-flow-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-energy-flow-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-energy-flow-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-energy-flow-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="20" y="60" width="96" height="44" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="68" y="86.55" text-anchor="middle" fill="var(--on-brand)">动力电池</text><rect x="148" y="60" width="96" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="196" y="86.55" text-anchor="middle" fill="var(--text-2)">高压配电</text><rect x="276" y="60" width="96" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="324" y="86.55" text-anchor="middle" fill="var(--text-2)">逆变器</text><rect x="276" y="150" width="96" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="324" y="176.55" text-anchor="middle" fill="var(--text-2)">驱动电机</text><rect x="148" y="150" width="96" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="196" y="176.55" text-anchor="middle" fill="var(--text-2)">减速器</text><rect x="20" y="150" width="96" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="176.55" text-anchor="middle" fill="var(--text-2)">车轮</text><line x1="116" y1="82" x2="146" y2="82" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-energy-flow-b)"/><line x1="244" y1="82" x2="274" y2="82" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-energy-flow-b)"/><line x1="324" y1="104" x2="324" y2="148" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-energy-flow-b)"/><line x1="274" y1="172" x2="246" y2="172" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-energy-flow-b)"/><line x1="146" y1="172" x2="118" y2="172" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-energy-flow-b)"/><line x1="68" y1="148" x2="68" y2="106" stroke="var(--text-3)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#mk-energy-flow-t3)"/><text x="82" y="132" font-size="12" fill="var(--text-3)">回收</text></g></svg>
```

### 一句话

电池是唯一的能量枢纽：驱动往外送、回收往回充、充电从桩进、低压经 DC-DC 分一杯——四条路径认准方向与转换点，三电的所有名词就都有了挂靠的地方。

### 演示注解


图注：流程视图——电池到车轮的驱动链，虚线为回收方向。

示意图：各盒子只标职能，不对应实际零件数量与布置位置；图中未标效率数字，正文与 [[edrive-system|电驱系统]] 的效率口径均为示意量级；驱动与回收画成同一条链的正反两个方向，实际回收功率还受电池当下接受能力的限制。

原图中的充电链与低压支路已从画面移除，以免与主干混杂：交流慢充经 OBC 整流、直流快充在桩内整流并绕过 OBC，低压支路经 DC-DC 把高压降到 12V；两条路径的完整走法见正文「充电链」「低压支路」两节。

### 主线位置

当前: 1

标题: 它在「三电系统总览」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 能量与电压 —— 电从哪来、什么等级
2. 分工与控制 —— 谁管什么、谁来指挥
3. 插混与增程 —— 发动机加入之后
4. 双电机与四驱 —— 多电机的配置
5. 温度窗口 —— 三电的热约束
6. 高低压电气 —— 12V 电池为什么还在
7. 高压安全 —— 互锁与绝缘

### 正文分点

#### 一张整车视角的地图：四条路径，一个枢纽

先把整张地图摆出来。正向驱动链是：电池（直流）→ 高压配电 → 逆变器（直流变三相交流）→ 驱动电机（电变机械）→ 减速器（降速增扭）→ 车轮。其中「高压配电」是整车高压系统里的配电箱（行业里常叫 PDU），用继电器与保险丝把电分给电驱、空调压缩机、OBC 这些高压用电器——它几乎不消耗能量，损耗以接触电阻与线束发热为主，量级远小于后面的转换环节（精确占比未公开）。

电驱那三段（逆变器、电机、减速器）端到端效率约 89%，要注明这是「电驱总成」口径的示意量级——三段典型值连乘出来的数（见 [[edrive-system]]），不是从「电池出线」到「车轮」的整车实测值。本条给的是路线图，各段的效率怎么算、怎么测，由电驱与电机各主题负责。

#### 回收与驱动：同一套硬件，方向相反

回收链是：车轮 → 驱动电机（反向当发电机用）→ 逆变器（三相交流变回直流）→ 电池。它成立的物理根据有两条：功率半导体天生可以双向工作，电机天生可逆——所以实现回收不需要在车上另装一套发电机，靠的是让同一套硬件反着走（双向变流器与再生制动的机制，见 MDPI《Actuators》2025 年 7 月的同行评审综述）。

量级上，行业媒体的常见口径称可回收制动动能的 15%–30%（太平洋汽车 2025-10-13，行业媒体口径，仅作量级参考）：城市频繁启停贡献高，高速巡航贡献低，且满电时电池暂时收不进电、回收会自动缩水。这是「占总动能比例」的粗口径，不是每辆车的实测值。回收的策略与体验细节，由 [[regen-braking]] 展开，本条点到为止。

#### 充电链：整流发生在哪，快充就快在哪

电池只认直流，电网给的是交流，所以充电路上「必然有一处整流」，区别只在整流发生在车里还是桩里。交流慢充：整流在车内的 OBC（车载充电机）完成——输入滤波、整流、功率因数校正、DC/DC 一套下来，量产件的效率典型约 95%（LG Magna 官网 7.2kW 与 11kW 量产件标称效率 95%；InfiMotion 多合一产品页 OBC 充电效率平均 94.5%–96%；均为截至 2026 年检索的量产件规格口径）。OBC 受车内体积、重量与散热约束，功率普遍在几 kW 到 22 kW 这个范围，这个数就是交流慢充的功率上限。

直流快充：把整流搬进充电桩的大柜子——桩内空间与散热不受车规约束，整流后的高压直流绕过 OBC，直接进电池。这就是「快充为什么快」的第一层原因：车上那个几 kW 的功率瓶颈被整个跳过了；第二层原因（电池当下能接受多大功率、电压平台高低怎么影响电流）由 [[voltage-platform]] 与补能主题展开。顺带一提，OBC 与 DC-DC 在集成度高的车上常与高压配电盒一起收进多合一总成（见 [[multi-in-one-drive]]），路线虽然合并，职能还是本条画的这四条。

#### 低压支路与损耗分布

低压支路：高压电池经 DC-DC 降压，喂给 12V 低压系统——车灯、屏幕、控制器与那块小蓄电池。量产件效率典型 94%–95%（InfiMotion 3kW 档 DC/DC 平均 94.3%，同类量产件规格普遍不低于 94%；截至 2026 年检索）。它常年在线：整车下电之后，低压系统还要维持防盗、唤醒与通讯，所以高压电池对低压系统永远有一根看不见的「输液管」。12V 系统为什么到今天还在，由 [[lv-system]] 展开。

把四条路径放在一起看，损耗分布有一个清晰的规律：损耗几乎都发生在「形态转换」环节——逆变器（开关与导通）、电机（铜耗、铁耗、机械损耗）、减速器（齿轮啮合与搅油）、OBC 与 DC-DC（高频变换）；纯粹的「输送」环节——高压线束、配电、连接器——损耗很小。这给出一个实用的排查顺序：看到电耗异常或充电偏慢，先查转换环节，再查输送环节。

#### 失效现象与现场判据：断在哪一段

能量流地图的用处，一半在「讲清楚」，一半在「排故障」：四条路径、三个转换段，任何一次「电耗突然变高」「充电突然变慢」，都可以先在地图上定位到某一段，再查那一段的判据。术语口径上，本条的「再生制动／能量回收」「驱动电机系统」等叫法以 GB/T 19596-2017《电动汽车术语》（2017-10-14 发布、2018-05-01 实施）为准；电机系统效率的试验与工况口径由 GB/T 18488-2024《电动汽车用驱动电机系统》规定，效率数字必须连工况一起读（具体试验方法以标准正文为准）；「输送」段的高压安全底线（B 级电压、绝缘）由 GB 18384-2020《电动汽车安全要求》兜住。

- 现象一：松开加速踏板后车不减速、能耗反而升高。判据：先看两个「预期保护」窗口——SOC 高于 95%（电池接近满电、暂时收不进电）或电芯温度低于 0℃（低温下允许充电功率受限），此时回收功率被策略压到 0 属正常；若 SOC 在 60% 上下、电池温度 20℃ 以上仍无回收，才算失效，按「制动踏板开关信号 → 电机控制器故障码 → BMS 允许充电功率」的顺序查。处置与预防：冬季先让电池升温再依赖回收；长下坡前不要把电充到 100%，要留出回收容量，否则机械制动要独自承担全部制动能量、存在热衰退风险。
- 现象二：交流慢充「有电但很慢」。判据：7 kW 的桩只跑出约 3.5 kW，先把两种情况分开——桩容量与线缆接触电阻（同一辆车换桩、换线复测），以及 OBC 过温降额（夏季高温、机舱散热差的车型常见）；若 OBC 的输入到输出效率比标称 95% 低了 5 个百分点以上（即不到 90%），属损耗异常，指向开关管或滤波电感。处置：先换桩、换线排除外因，再读 OBC 温度与故障码；预防是别让 OBC 的散热通道被行李舱饰板堵住。
- 现象三：停放几天后整车无法上电。判据：12V 小蓄电池静置电压低于 12.0V，且整车静态暗电流超过 50 mA 量级（行业诊断阈值，非标准限值）——说明低压支路一直有负载在「偷电」，DC-DC 再强也补不回停放损耗。处置：逐路拔保险丝做暗电流分段测试，定位常电负载（后装记录仪、门锁模块最常见）；预防是在交车前确认下电休眠策略与加装件取电位置，别把常电当 ACC 用。

### 使用场景

**什么时候用**

- 拿到一条新参数或新名词，先用它做路径定位：它在四条路径的哪一条上，再决定去哪张卡深挖

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>百公里电耗异常</span><span class="mk-tag blue">驱动链</span></div><div class="mk-row between"><span>充电时间变长</span><span class="mk-tag orange">充电链</span></div><div class="mk-row between"><span>回收强度疑问</span><span class="mk-tag gray">回收链</span></div></div>
```

- 对比两辆车的能耗与补能表现时，分路径看：电耗看驱动链，补能速度看充电链，各看各的

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>比电耗</span><span class="mk-tag blue">看驱动链效率</span></div><div class="mk-row between"><span>比补能速度</span><span class="mk-tag orange">看充电链入口</span></div><div class="mk-row between"><span>结论</span><span class="mk-tag gray">分路径，不混着比</span></div></div>
```

**什么时候不用**

- 不要拿本条的示意效率当实测数据去做精确计算：各段效率随工况与温度变化，89%、95% 这类数都只代表量级

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>拿 ≈89% 当实测值</span><span class="mk-tag red">它是示意量级</span></div><div class="mk-row between"><span class="mk-tag gray">正确用法</span><span class="mk-tag gray">只比量级与趋势</span></div></div>
```

- 不要在本条里深挖单套系统的内部：逆变器怎么开关、电池怎么管理、12V 系统怎么布线，是电驱、电池与低压电气各主题的事

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>在这张图里深挖逆变器</span><span class="mk-tag red">越界了</span></div><div class="mk-row between"><span class="mk-tag gray">换去哪</span><span class="mk-tag gray">电驱与电控各主题</span></div></div>
```

### 容易混淆

- vs **三电系统**：三电讲的是三套系统的分工（谁管什么），是静态的结构；本条讲的是电在三套系统之间怎么流动，是动态的路径。分清「谁管什么」与「电怎么走」，是这条主线的头两步。
- vs **电驱系统**：电驱只是驱动链上「高压直流母线到半轴」的那一段总成；本条的驱动链还包含它上游的高压配电与下游到车轮的全程。电驱端到端约 89% 是总成口径，不能当成整车全程的效率。
- vs **能量回收**：有人以为回收是车上额外装的一套发电设备——不是。回收只是能量流地图上的一条反向路径，与驱动共用同一套硬件；它的策略与体验由 [[regen-braking]] 展开。

### 选择题

关于车上的能量流，下面哪个说法是对的？

- A. 直流快充也要先经过车载充电机 OBC 整流，只是电流更大
- B. 交流慢充与直流快充都要经过 OBC，区别只在功率大小
- C. 直流快充在桩内完成整流、绕过 OBC 直接进电池；交流慢充才经过 OBC

答案: C

解析: 电池只认直流，电网给的是交流，区别在「整流发生在哪」：交流慢充的整流在车内的 OBC 完成，受车内体积与散热约束，功率上限就是 OBC 的功率；直流快充把整流搬进桩内的大柜子，绕过 OBC 直接以高压直流进电池——这是「快充为什么快」的第一层原因。

### 告诉 AI

请按「驱动、回收、充电、低压供电」四条路径解释纯电动车的能量流，说明每条路径上电流的形态（交流或直流、高压或低压）与转换环节；提到效率数字时注明口径（器件级、总成级还是整车）与是否为示意量级；讲快充与慢充的区别时，先讲「整流发生在哪」，再讲功率大小；凡引用具体数字给出处与时间锚点，查不到权威出处的直接写「未公开」，不要用行业平均值补位。

### 接下来学什么

- [[voltage-platform]] —— 下一站：电以多高的「压力」流动，电压平台决定什么
- [[edrive-system]] —— 回看：驱动链的核心总成，端到端效率怎么算

### 来源

- LG Magna e-Powertrain 官网车载充电器产品页（7.2kW 与 11kW 量产 OBC 标称效率 95%，支持集成低压 DC-DC；2026 年检索）：https://lgmagna.com/cn/products/power-electronics/on-board-charger/
- InfiMotion 官网车载充电系统产品页（多合一 OBC+DC/DC 量产件：OBC 充电效率平均 94.5%–96%，3kW 档 DC/DC 效率平均 94.3%；2026 年检索）：https://www.infimotion.com/products_battery_charger.html
- MIDA Power 技术文章《Technical Analysis of AC vs DC Charging》（交流路径经车内 OBC 整流、直流路径在桩内整流并绕过 OBC 直接进电池的路径对比）：https://www.midapower.com/news/technical-analysis-of-ac-vs-dc-charging-electrochemical-dynamics-and-v2x-integration/
- MDPI《Actuators》同行评审综述《Recent Advances in Bidirectional Converters and Regenerative Braking Systems in Electric Vehicles》（2025 年 7 月发表；双向变流器支撑驱动与回收共用同一套硬件）：https://www.mdpi.com/2076-0825/14/7/347
- 太平洋汽车《分享电动车能量回收功能是什么》（2025-10-13；「可回收 15%–30% 动能」为行业媒体口径，仅作量级参考）：http://m.pcauto.com.cn/note/853214379547562582.html
