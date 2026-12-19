## 020. 中央计算与区域架构

- id: `zonal-architecture`
- 分类: `c21`
- 英文名: Zonal Architecture & Central Compute

### 你可能会说

> 「域控还没弄明白，又冒出个『区域架构』——都是把几十个 ECU 收进几台控制器，一个按功能分、一个按位置分，到底差在哪？少拉几公里线，真值得动整车架构？」

### 是什么

中央计算与区域架构是把整车电子的分区逻辑从「按功能」改成「按位置」的一种电子电气架构：左前、右前、左后、右后（或前、后）几个区域控制器就近接管本区域内的接线、配电与本地执行，少数中央计算单元集中承担高算力决策；它省下的是线束长度、重量与装配复杂度，代价是通信实时性与供电冗余要重新设计。

### 详解

- 换的是分组的轴，不是「合并 ECU」本身：域架构按功能分组（动力、底盘、车身、智驾、座舱），区域架构按物理位置分组——同一个区域控制器可能同时管门锁、车窗、照明、雷达，因为它们在同一个物理角落里。
- 为什么按位置就能省线：功能的逻辑归属与物理分布本来就不一致。一个车门里的部件按功能分属几个域，按位置却都在同一扇门——就近汇聚之后，只有汇总数据要上骨干网，线束长度、重量与装配复杂度同步下降。
- 省出来的这笔账有多实在：线束是整车最重的三大子系统之一，最重可达 60 kg，且长期靠人工铺装；区域化方案给出的量化收益见下方正文与来源，各家的口径不同、不可直接比较。
- 两笔必须写清的代价：其一，区域到中央要走以太网骨干，时延与确定性要求高（见 [[automotive-ethernet]]）；其二，分区之后每个区域都要有冗余供电与接地路径，单点失效与降级策略需要功能安全接手（见 [[functional-safety]]）。
- 边界：本条只答「按位置分区为什么省线、代价在哪」；通信协议细节归 [[can-bus]] 与 [[automotive-ethernet]]，线束工艺与连接器归 [[wiring-harness]]，安全等级与冗余设计归 [[functional-safety]]，而按功能分区的那一版见 [[domain-controller]]。

### 先知道

- 电子电气架构演进（见 [[eea-evolution]]）
- 域控制器（见 [[domain-controller]]）
- 车载以太网（见 [[automotive-ethernet]]）
- 线束（见 [[wiring-harness]]）

### 别名

中央计算与区域架构、区域电子电气架构、中央计算加区域控制、Zonal E/E 架构、物理区域架构、按位置分区

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：中央计算平台在上，前、后、左、右四个区域控制器分布在四角，各自就近接入本区域的执行器（框外小方块示意）；区域只把汇总数据沿骨干网上送中央计算。算力集中、接口就近：中央管高算力决策，区域管本地接线与配电，分区数量各家不同。"><defs><marker id="mk-zonal-architecture-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-zonal-architecture-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-zonal-architecture-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-zonal-architecture-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-zonal-architecture-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-zonal-architecture-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><text x="200" y="22" text-anchor="middle" fill="var(--text-2)">算力集中 · 接口就近</text><rect x="120" y="32" width="160" height="36" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="54.55" text-anchor="middle" fill="var(--on-brand)">中央计算平台</text><line x1="200" y1="68" x2="200" y2="80" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-zonal-architecture-b)"/><circle cx="200" cy="80" r="3.2" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.6"/><line x1="96" y1="80" x2="304" y2="80" stroke="var(--brand)" stroke-width="1.6"/><line x1="96" y1="80" x2="96" y2="92" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-zonal-architecture-b)"/><line x1="304" y1="80" x2="304" y2="92" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-zonal-architecture-b)"/><line x1="200" y1="80" x2="200" y2="152" stroke="var(--brand)" stroke-width="1.6"/><line x1="96" y1="152" x2="304" y2="152" stroke="var(--brand)" stroke-width="1.6"/><line x1="96" y1="152" x2="96" y2="164" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-zonal-architecture-b)"/><line x1="304" y1="152" x2="304" y2="164" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-zonal-architecture-b)"/><rect x="36" y="92" width="120" height="38" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="96" y="115.55" text-anchor="middle" fill="var(--text)">左前区域控制器</text><line x1="36" y1="111" x2="32" y2="111" stroke="var(--gray-4)" stroke-width="1.2"/><rect x="6" y="105" width="12" height="12" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="20" y="105" width="12" height="12" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="244" y="92" width="120" height="38" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="304" y="115.55" text-anchor="middle" fill="var(--text)">右前区域控制器</text><line x1="364" y1="111" x2="368" y2="111" stroke="var(--gray-4)" stroke-width="1.2"/><rect x="368" y="105" width="12" height="12" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="382" y="105" width="12" height="12" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="36" y="164" width="120" height="38" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="96" y="187.55" text-anchor="middle" fill="var(--text)">左后区域控制器</text><line x1="36" y1="183" x2="32" y2="183" stroke="var(--gray-4)" stroke-width="1.2"/><rect x="6" y="177" width="12" height="12" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="20" y="177" width="12" height="12" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="244" y="164" width="120" height="38" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="304" y="187.55" text-anchor="middle" fill="var(--text)">右后区域控制器</text><line x1="364" y1="183" x2="368" y2="183" stroke="var(--gray-4)" stroke-width="1.2"/><rect x="368" y="177" width="12" height="12" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="382" y="177" width="12" height="12" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/></g></svg>
```

### 一句话

分区逻辑换了轴：从「按功能」改成「按位置」，让本地信号在区域控制器就地汇聚、只把汇总数据送上骨干网——省下来的是线束长度与重量，代价是把实时性与供电冗余这两道难题推给了以太网骨干与区域配电。

### 演示注解


图注：流程视图——算力上收中央，接线留在区域。

示意图：中央计算在上、四个区域控制器分布在四角，只示意层级与「就近接线」这层关系，方框数量与连线走向不代表真实车型的区域数量、控制器数量或线束路径；区域控制器画在四个角是二维示意，真实车型按左前、右前、左后、右后（或前、后）分区，分区数量、集中程度与量产时间各家不同，具体车型口径以厂商发布为准；连线只表示汇总数据走骨干网、本地执行器就近接入，线束实际走向更复杂；框外小方块示意就近接入的执行器，不代表其数量；颜色只区分「集中算力」与「区域就近」两层，不代表优劣。

旧图撤下的标注改记于此。① 旧图左幅「按功能分区（域／集中式）」（中央网关＋域控制器居中、四台 ECU 分列车底、「每个功能都要从中央拉一条长线到端点」）已删——按功能分区的对照由 015 承担，本图只回答「算力集中、接口就近」；原口径不变：所谓长线束，就是每个功能都要从中央拉到端点。② 旧图底部两条线束长度对比条（集中式长／分区式短，原注「线束长度示意」）已删——它不属于「算力集中、接口就近」这一件事，且各家的量化口径不同、不可直接比较（见正文与来源）。③ 旧图顶部标题与副标题「分区换了轴：从功能换成物理位置」已删——轴的对比由卡片一句话与正文「换的是分组的轴，不是合并 ECU」分点承担。④ 旧图底部结论条「省的是线束长度与重量，难的是通信实时性与供电冗余，少拉线靠就近汇聚，实时性与冗余靠骨干网与区域配电」已删——整卡结论由一句话与正文承担。⑤ 四个区域控制器之间以虚线构成的「骨干环」已删——骨干网仍存在，但图里只留一条上送路径，避免与「就近接线」抢读。

看图要点：从上往下是数据上送方向，四个角的区域控制器各自就近接线——算力在中央收，接线在区域留。

### 主线位置

当前: 1

标题: 它在「电控与电气架构」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 架构怎么变 —— 从分布式 ECU 到域控制器、再到中央计算与区域控制器
2. 车里怎么通信 —— CAN、车载以太网、LIN/FlexRay 与线束
3. 安全怎么保证 —— 功能安全与网络安全
4. 指令怎么走 —— 从踏板请求到扭矩仲裁
5. 电怎么分 —— 整车配电与电路保护
6. 车怎么报病 —— 故障码、诊断服务与 OBD

### 正文分点

#### 换的是分组的轴：按功能，还是按位置

分布式架构的复杂度是一路「加」出来的：每加一个功能就多一个 ECU、多一套软件、多一段线，最后攒到一百多甚至一百五十个控制单元。域架构先把它们按功能收进几台域控制器——动力、底盘、车身、智驾、座舱各管一摊，解决的是「谁来算」。区域架构再换一次轴：不再问这个部件属于哪个功能域，而是问它在车的哪个角落——左前、右前、左后、右后各放一台区域控制器，该区域里所有电子功能都归它就近接管。博世把这套叫「整车集中、区域导向」的架构，官方描述是：只留少数几台强大的整车计算机，其余嵌入式控制单元、传感器与执行器通过区域 ECU 连接；区域 ECU 用高速以太网把数据送给整车计算机，线束因此变短，带来成本与重量节省（Bosch Mobility 官方页面，检索于 2026 年 10 月）。

同一个物理位置上的部件，本来就分属不同功能：一扇车门里可能有门锁、车窗、照明、音响与雷达，按功能归四个域，按位置却都在同一扇门。域架构下，这些部件各自的线要从车头或车尾那一端的域控一路拉过来；区域架构下，它们先连到最近的那台区域控制器，剩下的才由骨干网承担。所以分区换的轴，本质上是把「接线」这件事还给物理最短路径。

#### 为什么按位置就能省线束

先看省了多少。模拟与实测口径混在一起，需要分开读：博世官方只给方向不给数字，称线束变短带来成本与重量节省（同上）；ADI 的技术文章给出的量级是「可移除最多约 1 km 的线束」，并指出线束是整车最重的三大子系统之一、最重可达约 60 kg（Analog Devices 技术文章）；韩国的 Park 等人在《Sensors》2024 年发表的研究用渐近法算过：把分区数从 2 增到 4、6、8、10，随着 ECU 数量从 20 增到 120，线束总长与总重都随分区数增加而下降（Sensors 第 24 卷第 10 期，2024-05-20）。国内供应商端，经纬恒润在其物理区域控制器白皮书中给出的口径是：线束长度减少 30% 以上、连接器数量减少 40% 以上，系统满足 ASIL B/D 等级要求（ASIL＝汽车安全完整性等级，A 到 D 四级、越靠后要求越严），并称截至 2025 年 12 月其 ZCU 累计交付突破 200 万台（经纬恒润官方新闻，2025 年 12 月）。这三组数字的分母口径、统计范围与产品阶段都不同，不可直接比较，只能各自作为方向性证据。

整车层面最有名的对照来自特斯拉。按马斯克 2019 年 7 月的公开说法，Model S 的线束约 3 km、Model 3 已降到约 1.5 km，公司目标是让 Model Y 从 100 m 起步（Electrek 报道并附特斯拉专利原文，2019-07-22）。需要说清两点：这是公司口径而非第三方测量，且「100 米」在当时的表述里是目标值；此后第三方资料对 Model Y 是否达成并不一致，有资料称约 100 m，也有资料称约 1 km——官方从未公布可独立核实的实测值，此处按「未公开」处理。

线束为什么值得动架构：它重、软、必须人工铺装。区域化把「每个功能一根线」换成「每个区域一根主干加本地短线」，长度、重量与装配工时三笔账一起降，同时还省下装配空间——这也是区域架构常被当作「软件定义汽车」硬件底座的原因（Bosch Mobility，同上）。

#### 第一笔代价：实时性——区域到中央要走骨干网

区域架构并没有让通信「整体变快」，它改变的是时延的构成。域架构下，安全关键节点与它的域控往往在同一个低速总线段内，路径短、但带宽低；区域架构下，信号要先到区域控制器、再上以太网骨干到中央计算，路径变长、但链路带宽高。哪一头占优取决于跨界次数与排队。前述《Sensors》2024 论文的仿真结果就呈现了这种分化：随着分区数从 2 增加到 10，端到端时延上升而线束长度与重量下降——两个目标方向相反（Sensors 第 24 卷第 10 期，2024-05-20）。据 Design World 对该论文与相关 IEEE 研究的综述口径：最高优先级的控制数据流端到端时延由域架构的约 36.68 μs 降到区域架构的约 19.52 μs，V2X 流量由约 31.51 μs 降到约 14.34 μs，但导航数据反而由约 9.16 μs 升到约 17.74 μs；低优先级流量的时延增幅更明显——娱乐数据由两分区时的约 252.9 μs 升到四分区以上的约 293.48 μs（约 +16%），上传数据由约 28.9 μs 升到约 47.08 μs（约 +62%）（Design World 综述，转述 MDPI Sensors 与 IEEE Access 论文数据）。这些都是仿真与论文口径，不是某一量产车型的实测值。

换句话说，区域架构省下的是铜，多花的是「确定性」——这笔钱付在交换机、时间同步与网络设计上。清单可以点名：要把「尽力而为」的以太网变成能承载安全关键信号的确定性网络，骨干侧要有 IEEE 802.1AS 分发统一时间基准、IEEE 802.1Qbv 用时间感知整形为控制流量划出受保护的发送窗口、IEEE 802.1CB 在两条不相交路径上复制并消除帧以换取容错；末端节点侧则由 10BASE-T1S（IEEE 802.3cg-2019，2020 年 2 月发布）以物理层冲突避免（PLCA）提供确定性的媒体访问——多节点共享同一对线、至少支持 8 个节点与至少 25 m 总线长，用来替代 CAN、LIN 到末端（Analog Devices、Viavi 白皮书口径）。这些机制各自怎么工作、参数怎么定，属通信协议层，本卡不展开；对读整车架构的人，只需知道「确定性」是区域架构必须额外付账的一项，而且这笔账付在网络侧。

#### 第二笔代价：供电与接地——单点失效的账变大了

集中度越高，单个节点的失效影响面越大。域架构下一个 ECU 挂掉，通常只是一个功能降级；区域架构下一台区域控制器下面挂着几十个末端，一次失效可能同时打掉门锁、车窗、照明与本地网络。于是冗余的位置必须随之上移：从「在 ECU 边界复制安全功能」转为「在失效域边界搭建可运行（fail-operational）平台」——双中央计算单元、双以太网骨干路径、按域隔离的安全供电轨，以及失效时先降级运行、必要时执行最小风险策略（该框架性表述见 Design World 对相关研究的综述，2025 年前后；具体冗余方案各家设计不同，无统一公开口径）。

供电侧的系统动作很明确：传统保险丝盒式的二级配电单元正被搬进区域控制器——配电点移近负载，冗余与隔离的边界随之从中央挪到区域，线束复杂度与长度同步下降。器件层面由半导体化的智能开关把保险丝换成可诊断、可复位的器件，方案侧给出的标称值是故障隔离时间小于 100–500 μs、诊断覆盖率 99%，用以支撑 ASIL-D 与 ISO 26262 的失效运行要求（Infineon 车载配电单元与区域控制器方案页，检索于 2026 年 10 月）。同一逻辑也解释了为什么区域架构常与 48V 低压配电一起讨论：同样功率下电压更高、电流更小，线更细更轻，同时仍在接触防护标准（ISO 6469-3）的范围内（Infineon ZCU 方案页，同上）。

边界在这里必须划清：本条只说明「分区把单点失效的账变大了，冗余要上移到失效域边界」。具体的安全目标、ASIL 等级分配、降级与最小风险策略怎么设计，是功能安全的问题，见 [[functional-safety]]；配电下沉怎么落地（智能开关怎么选、保护策略怎么配）、区域控制器的 I/O 怎么接入、应用怎么上移到中央计算，属配电与控制器内部的工程问题，本卡不展开。

#### 行业现状：处在「域控 → 中央计算 + 区域」的过渡期

过渡是渐进的，不是一刀切。博世官方给出两条路径：既有平台上做迭代式改造——把跨域整车计算机嵌进原有的域架构，与既有嵌入式控制单元结构共存；全新平台上才系统性实施整车集中、区域导向的架构（Bosch Mobility 官方页面，检索于 2026 年 10 月）。分区数量也随之不同：小车可以配更少的区域 ECU，大车配更多（同上）。

量产的实例可以点名，但要带上时点。岚图在 2023 年 12 月 5 日的科技日上发布了名为「天元架构」的中央集中式 SOA 电子电气架构，官方描述为「1 个 OIB 中央控制器 + 4 个 VIU 区域控制器 + T-BOX 车联网终端」——把整车功能整合成前、后、左、右四个 VIU，由 OIB 统一支配，VIU 按功能布局以减少线束排布（湖北网络广播电视台、中国能源网报道岚图科技日，2023-12-05 及后续转载）。这是四分区的一个具体样本，不代表行业统一分区数。「截至 2026 年多数车企已实现中央计算 + 区域」这类断言没有权威出处，本图鉴不采用；各家的分区数量、集中度与量产时间表，未公开统一口径。

另有一处值得说明的分歧：纯区域架构是否适用于安全关键控制，目前并无共识。Design World 的综述转述的研究结论是——区域布局在线束长度上占优、但在骨干通信负载与冗余成本上更贵，安全关键控制仍偏向域控式映射，因此业内正在收敛向混合方案：车身与舒适类功能按区域组织，安全关键控制保留独立的域结构（Design World 综述，2025 年前后）。本图鉴对这一分歧只作陈述，不判定路线胜负。

### 使用场景

**什么时候用**

- 看到某车型宣传「中央计算 + 区域控制」时，用它拆开这句话到底改了什么：是把域控换成区域控，还是只把网关换成中央计算、分区逻辑没动

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>宣传：中央计算 + 区域控制</span><span class="mk-tag blue">先问分区轴</span></div><div class="mk-row between"><span>按功能？按位置？</span><span class="mk-tag gray">分区数几个</span></div></div>
```

- 讨论线束减重、装配工时、整车电子成本时，用它把「省线束」这笔收益和实时性、供电冗余两笔代价放在一起算，而不是只报收益

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>线束 ↓ 重量 ↓ 装配工时 ↓</span><span class="mk-tag blue">收益</span></div><div class="mk-row between"><span>确定性网络 + 区域冗余供电</span><span class="mk-tag orange">代价</span></div></div>
```

**什么时候不用**

- 不要拿区域架构解释「算力变强」：分区解决的是接线与配电的物理问题，算力高低取决于中央计算单元选了什么芯片

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">区域架构 = 算力更强</span><span>两回事</span></div><div class="mk-row between"><span class="mk-tag gray">分区</span><span class="mk-tag gray">管接线与配电</span></div></div>
```

- 不要把它当成「行业已普遍实现」的现状：截至 2026 年，多数车企仍在域控向中央计算加区域的过渡期，分区数量与集中度差异很大

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">行业已普遍实现</span><span>无权威出处</span></div><div class="mk-row between"><span class="mk-tag gray">正确读法</span><span class="mk-tag gray">过渡期 · 各家不同</span></div></div>
```

### 容易混淆

- vs **域控制器（见 [[domain-controller]]）**：两者都是「把几十个 ECU 收进几台控制器」，区别在分组的轴——域控按功能（动力、车身、底盘、智驾、座舱），区域控按物理位置（左前、右前、左后、右后）。过渡期两者常常共存：区域管车身与舒适，安全关键控制仍留在域侧，所以不是替代关系。
- vs **车载以太网（见 [[automotive-ethernet]]）**：以太网是区域架构常用的骨干通信技术，但「怎么分区、谁是汇聚点、边界划在哪」是架构问题；「用什么协议、多高速率、怎么保证确定性时延」归通信那一条。
- vs **线束（见 [[wiring-harness]]）**：线束长度与重量是区域架构最直接的收益指标，但线束本身的导体与工艺、连接器选型、走向与固定方式归那一条；本条只解释「为什么按位置分区会让线变短」。

### 选择题

某车企把整车电子分成左前、右前、左后、右后四个区域控制器，中央由一台计算单元统一决策。下面哪个说法最贴近这套架构的取舍？

- A. 区域控制器的主要作用是给中央计算单元分担算力，四个区域叠加之后整车总算力更高
- B. 分区按物理位置就近接线与配电，省的是线束长度与重量；代价是区域到中央的通信实时性、以及每个区域的供电与接地冗余都要重新设计
- C. 把功能合并进少数控制器之后，整车时延与线束长度一定会同时下降

答案: B

解析: 区域控制器承担的是本区域的 I/O 汇聚、局部执行与配电监督，不是给中央算力做加法，算力仍集中在中央计算单元。分区之后本地信号就近汇聚、只把汇总数据送上骨干网，线束因此变短变轻——论文口径显示分区数增加时线束总长与重量下降。但时延并非单调改善：跨交换机次数、优先级排队与分区数量都会影响端到端时延，车身舒适类低优先级流量的时延甚至可能明显上升（《Sensors》2024 与相关综述口径，见来源）。同时，集中度提高让单点失效的影响面变大，冗余必须从 ECU 边界上移到失效域边界，供电与接地方案要重做。所以 B 才同时说清了收益与两笔代价。

### 告诉 AI

请解释「中央计算与区域架构」时按三层说：第一层是分区逻辑从「按功能」改成「按位置」，用同一扇车门里分属多个功能域的部件作例子；第二层是收益的机理——本地信号在区域控制器就地汇聚、只把汇总数据送上以太网骨干，因此线束长度、重量与装配复杂度下降；第三层是两笔代价——区域到中央的通信实时性与确定性要靠 IEEE 802.1AS、802.1Qbv、802.1CB 等机制保证，供电与接地则要按失效域边界做冗余，安全等级与降级策略归功能安全。请说明边界：区域控制器的 I/O 接入与内部实现、配电下沉的器件与策略、应用如何上移到中央计算，属工程侧，本卡不展开；IEEE 802.1AS、802.1Qbv、802.1CB 与 10BASE-T1S 只作为「确定性」这笔代价的清单点名，不展开机制。引用数字时注明口径与时点：特斯拉「Model S 约 3 km、Model 3 约 1.5 km、Model Y 目标 100 m」是 2019 年的公司口径与目标值，第三方对是否达成说法不一，可独立核实的实测值未公开；线束缩减的百分比来自不同厂商与论文，分母口径与产品阶段不同，不可直接比较；端到端时延数字来自仿真论文而非量产实测，需注明。不要用「行业普遍已实现」这类无出处断言，不预测路线胜负，不写投资建议。

### 接下来学什么

- [[eea-evolution]] —— 回看整条主线：从分布式 ECU 到域控制器、再到中央计算与区域控制器
- [[domain-controller]] —— 对照：按功能分区的那一版，先解决「谁来算」
- [[can-bus]] —— 主线下一步：区域控制器下游仍要接的传统车载总线

### 来源

- Bosch Mobility《E/E architecture — Vehicle-centralized, zone-oriented E/E architecture with vehicle computers》（检索于 2026 年 10 月；整车集中、区域导向；只留少数整车计算机，其余控制单元与传感器、执行器经区域 ECU 连接；区域 ECU 经高速以太网送数据，线束更短带来成本与重量节省；既有平台迭代式改造、新平台系统性实施；小车可配更少区域 ECU）：https://www.bosch-mobility.com/en/mobility-topics/ee-architecture/
- Analog Devices《Why 10BASE-T1S Is the Missing Ethernet Link for Automotive Communications》（区域架构按位置连接、可移除最多约 1 km 线束；线束最重可达约 60 kg、是整车最重的三大子系统之一；10BASE-T1S 属 IEEE 802.3cg，标准 2020 年 2 月发布，多节点共享单对线、至少 8 节点、总线至少 25 m）：https://www.analog.com/en/signals/thought-leadership/why-10base-t1s-is-the-missing-ethernet-link.html
- Park, Cui & Park《Analysis of E2E Delay and Wiring Harness in In-Vehicle Network with Zonal Architecture》，Sensors 2024, 24(10): 3248（2024-05-20；分区数 2/4/6/8/10 与 ECU 20→120 的渐近分析；分区数增加 → 端到端时延上升、线束总长与总重下降；两分区娱乐流量时延约 252.9 μs、四分区以上升至约 293.48 μs（约 +16%），上传数据约 28.9 μs 升至约 47.08 μs（约 +62%））：https://www.mdpi.com/1424-8220/24/10/3248
- Design World《How are zonal architectures reshaping sensor redundancy strategies?》（综述 MDPI Sensors、MDPI Energies 与 IEEE Access 论文口径；最高优先级控制流端到端时延域架构约 36.68 μs → 区域架构约 19.52 μs、V2X 约 31.51 → 14.34 μs、导航数据约 9.16 → 17.74 μs；几何就近布置在 ECU 数量多时可减线束 60% 以上；冗余要求从 ECU 边界上移到失效域边界，安全关键控制目前倾向区域与域混合方案）：https://www.designworldonline.com/how-are-zonal-architectures-reshaping-sensor-redundancy-strategies/
- Viavi Solutions《Testing Challenges and Strategies for 10BASE-T1S Environments》白皮书（IEEE 802.3cg-2019；PLCA 物理层冲突避免以固定发送窗口提供确定性最大时延；区域 IO 控制与中央计算互联的拓扑示意）：https://www.viavisolutions.com/en-us/literature/testing-challenges-and-strategies-10base-t1s-environments-white-papers-books-en.pdf
- Electronics Guide《Automotive High-Speed — Standards and Protocols》（TSN 机制口径：IEEE 802.1AS 时间同步、IEEE 802.1Qav 信用整形、IEEE 802.1Qbv 时间感知整形、IEEE 802.1CB 帧复制与消除；IEEE 802.3bu 数据线供电 PoDL）：https://www.electronicsguide.net/foundations-and-theory/signal-integrity/standards-and-protocols/automotive-high-speed
- Infineon《Automotive Power Distribution Unit (PDU)》（检索于 2026 年 10 月；一/二级配电单元分工，二级 PDU 集成进区域控制器、配电点移近负载以降低线束复杂度与长度；半导体智能开关故障隔离时间小于 100–500 μs、诊断覆盖率 99%；ISO 26262 ASIL-D 失效运行要求）：https://www.infineon.com/application/automotive-primary-power-distribution
- Infineon《Zone Control Unit (ZCU)》（检索于 2026 年 10 月；ZCU 汇聚网关、配电与本地负载驱动功能；功能安全至 ASIL-D；48V 区域架构仍在 ISO 6469-3 接触防护范围内）：https://www.infineon.com/applications/automotive/zonal-architecture/zonal-controller
- 经纬恒润《物理区域控制器 ZCU 技术白皮书》发布新闻（2025 年 12 月；线束长度减少 30% 以上、连接器数量减少 40% 以上；系统满足 ASIL B/D 等级要求；截至 2025 年 12 月 ZCU 累计交付突破 200 万台）：https://www.hirain.com/news_detail/446.html
- 湖北网络广播电视台《信心中国 科技岚图 岚图追光 PHEV 全球上市》（2023-12-05；天元架构 = 1 个 OIB 中央控制器 + 4 个 VIU 区域控制器 + T-BOX 车联网终端）：https://news.hbtv.com.cn/p/3379501.html
- 中国能源网《我国中央集中式电子电气架构取得创新突破》（岚图天元架构将整车功能整合成前、后、左、右 4 个 VIU 控制器，由 OIB 统一支配；VIU 按功能布局以减少线束排布；该架构列名国务院国资委中央企业科技创新成果推荐目录）：https://www.cnenergynews.cn/article/4Qj9Uo4SmVw
- Electrek《Tesla reveals revolutionary new wiring architecture to help robots build upcoming cars like Model Y》（2019-07-22；马斯克口径 Model S 线束约 3 km、Model 3 约 1.5 km，公司目标将 Model Y 线束降至 100 m；附特斯拉布线架构专利原文摘录）：https://electrek.co/2019/07/22/tesla-revolutionary-wiring-architecture-robots-model-y/
