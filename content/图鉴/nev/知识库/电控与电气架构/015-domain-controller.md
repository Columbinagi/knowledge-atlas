## 015. 域控制器

- id: `domain-controller`
- 分类: `c21`
- 英文名: Domain Controller

### 你可能会说

> 「都说域控制器把几十个 ECU 的活收进一台盒子——那到底谁归谁管？为什么有的车说五个域，有的车只说三个域？」

### 是什么

域控制器是把同一个功能域里原本分散在几十个 ECU 上的计算与控制职责，收进一台算力更强的控制器里统一决策的部件——它按「功能」切分整车，先回答「谁来算」，再引出「软件怎么跨域解耦」这道新题。

### 详解

- 它的做法是「按功能域收编」：把动力、底盘、车身、座舱、辅助驾驶这类同族功能，从「一个功能一个 ECU」改成「一个域一台控制器」。传感器与数据处理因此解耦——ECU 不再与某个具体功能一对一绑定，同一批传感数据可以被多个功能共用。
- 域怎么分没有统一答案：行业最常见的是经典五域（动力域、底盘域、车身／舒适域、座舱／信息娱乐域、辅助驾驶／ADAS 域）；也有车企把动力、底盘、车身合成一个车辆控制域，做成三域。划分口径、命名与合并程度各家不一致，同一家也会随代际改动——引用任何一份「域清单」都要连口径、年份与落地状态一起给出。
- 收编不等于清空：域控制器管的是集中决策，域内仍保留智能执行器与被保留的 ECU（低算力但对实时性与安全性要求高的功能通常仍留在本地闭环）。域内通信多半继续沿用 CAN 这类车载网络，域与域之间才升级到以太网骨干——网络本身不是本条的话题（见 [[can-bus]]、[[automotive-ethernet]]）。
- 收益与代价是同一件事的两面：收益是算力与存储集中（软件迭代与整车 OTA 更快）、跨功能协同有了统一决策层（驱动、制动、转向的协同控制终于有人在上面拍板）、线束与重量下降；代价是单点失效风险上升（要靠功能安全冗余与降级策略兜住，见 [[functional-safety]]）、软件规模与跨域解耦难度上移（配套话题是 SOA——把功能拆成可调用的服务——与中间件）、供应商角色从卖单个 ECU 转向卖域控与其上的软件。
- 边界：具体功能实现归各主题——电机控制归 [[motor-controller]]、整车控制归 [[vcu]]；通信网络归 [[can-bus]]／[[automotive-ethernet]]；安全等级与冗余要求归 [[functional-safety]]。本条只讲域控制器是什么、为什么要域控；把划分依据从「功能」换成「位置」的下一种做法见 [[zonal-architecture]]。

### 先知道

- 电子电气架构（见 [[eea-system]]）
- 电子控制单元 ECU
- 整车控制器 VCU（见 [[vcu]]）
- 功能安全（见 [[functional-safety]]）

### 别名

域控、DCU、域控制单元、功能域控制器、域主控

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：左侧中央网关把右侧五个功能域并列挂在下面——动力域、底盘域、车身域、座舱域、辅助驾驶域；一个域一台控制器、管一类功能，域内仍保留智能执行器与 ECU（框内小块示意）；五域只是行业常见口径之一，各家的划分与合并程度不同。"><defs><marker id="mk-domain-controller-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-domain-controller-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-domain-controller-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-domain-controller-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-domain-controller-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-domain-controller-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="10" y="69" width="112" height="104" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="66" y="125.55" text-anchor="middle" fill="var(--text)">中央网关</text><rect x="152" y="22" width="234" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="168" y="41.55" fill="var(--text)">动力域</text><rect x="340" y="30" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="358" y="30" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><line x1="122" y1="91" x2="150" y2="37" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-domain-controller-b)"/><rect x="152" y="64" width="234" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="168" y="83.55" fill="var(--text)">底盘域</text><rect x="340" y="72" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="358" y="72" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><line x1="122" y1="106" x2="150" y2="79" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-domain-controller-b)"/><rect x="152" y="106" width="234" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="168" y="125.55" fill="var(--text)">车身域</text><rect x="340" y="114" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="358" y="114" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><line x1="122" y1="121" x2="150" y2="121" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-domain-controller-b)"/><rect x="152" y="148" width="234" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="168" y="167.55" fill="var(--text)">座舱域</text><rect x="340" y="156" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="358" y="156" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><line x1="122" y1="136" x2="150" y2="163" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-domain-controller-b)"/><rect x="152" y="190" width="234" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="168" y="209.55" fill="var(--text)">辅助驾驶域</text><rect x="340" y="198" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="358" y="198" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><line x1="122" y1="151" x2="150" y2="205" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-domain-controller-b)"/></g></svg>
```

### 一句话

域控制器把「谁来算」从几十个 ECU 收到几台控制器里，让跨功能协同第一次有了统一的决策层——它省下的是线束与分散的算力，换来的是「软件怎么跨域解耦」这道更难的新题。

### 演示注解


图注：流程视图——一个域控管一类功能，五个域并列挂在中央网关上。

示意图：左侧中央网关与右侧五个域框只示「一个域管一类功能」这一层关系，不代表真实域数量或真实域划分；五域只是行业常见口径之一，各车企的域划分、命名与合并程度并不一致（见正文分点与来源）；域框内右侧的小方块示意域内仍保留的智能执行器与被保留的 ECU——域控制器不等于清空域内 ECU；颜色只用于区分「集中决策」与「域内留存」两层，不代表优劣。

旧图撤下的标注改记于此。① 旧图左栏「分布式 EEA」的九宫格（电机、制动、转向、车门、空调、灯光、座舱、雷达、网关）与「各算各的／块数只是示意／跨功能协同要绕总线」已删——「收编前」那一半由 010 的演进图承担，本图只回答「一个域管一类功能」；原口径不变：块数只是示意，跨功能协同原本要绕总线。② 旧图每个域块下面那行小字（电驱扭矩、制动转向、门窗灯光、屏幕语音、感知决策）已删——一图六标签放不下逐域功能清单，各域管的功能族以正文分点为准。③ 旧图底部结论条「域控先解决谁来算、再解决软件怎么跨域解耦」与副注「线束与算力省下来了、单点失效与软件解耦的难题上移了」已删——这是整卡结论，由卡片的一句话与正文分点承担。④ 旧图「域怎么分各家口径不同」的副注保留在上段。

看图要点：五条箭头从同一个网关扇形散开，每条指向一个域——一个域里只算一类功能；框内的小方块说明域没有把本地 ECU 清空。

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

#### 「谁来算」：为什么要先把 ECU 的活收起来

分布式架构的账很简单：功能涨、ECU 就涨。博世在官方技术页里给出的现状是「今天的 E/E 架构由一百个以上控制器组成」，在 IAA 2025 的新闻资料里把这句话写得更具体——智能目前「有时分散在超过 100 个独立控制器中」（截至 2026 年 10 月检索）。控制器一多，代价就落到三处：一是线束，行业文章给出的历史口径是 2000 年奔驰 S 级约 80 个 ECU、1900 条通信总线总长 4km，2007 年上市的奥迪 Q7 与保时捷卡宴总线长度突破 6km、总线重量超过 70kg（电子工程专辑，2022-01-28 转述的统计口径）；二是软硬件紧耦合——每个 ECU 与某个具体功能死死绑定，新增一个功能往往牵动多个环节的软硬件变更，也无法把控制层的软件通过 OTA 推下去；三是带宽，辅助驾驶的雷达与摄像头单个传感器的数据量就已超过 100 Mbyte/s。

域控制器针对的是第一层问题：把同族功能的计算收拢到一台算力更强的处理器上，让传感器与数据处理解耦。原来「一个功能一个盒子里算」的结构，变成「一个域里算完再发回执行器」。

#### 「域怎么分」：没有统一答案，所以先问口径再采信

行业最常见的一份清单来自博世路线图的转述：动力域（Powertrain）、底盘域（Chassis）、车身／舒适域（Body/Comfort）、座舱／信息娱乐域（Cockpit/Infotainment）、自动驾驶域（ADAS）——也就是常说的五域（电子工程专辑，2022-01-28）。但真正上车时，名单会变。

一个可核对的量产实例是大众 MEB 平台的 E3 架构：它把整车切成三域——车辆控制 ICAS1、智能驾驶 ICAS2、智能座舱 ICAS3。需要一并说明的是落地状态：第三方研究机构在 2022 年 9 月的口径中指出，ICAS1 与 ICAS3 已开发并搭载于 ID.3、ID.4 等车型，而 ICAS2 当时尚未开发完成，驾驶辅助功能仍由分布式 ECU 加 ICAS1 承担——「三个域」写在架构名单上，并不意味着三个域都已落地。

第二个实例是华为的「计算＋通信」（CC）架构：同样是智能驾驶 MDC、智能座舱 CDC、整车控制 VDC 三域，并各配一个操作系统（AOS／HOS／VOS），该架构在 2020 年 9 月北京车展的公开口径中对外展示，当时给出的定位是面向后续量产的整车架构。

第三个例子干脆不按功能分：特斯拉 Model 3（2017 年发布）把域重划为中央计算模块 CCM 加前／左／右车身控制模块，域控制器管的是「离自己最近的那些部件」而不是「整车所有同类部件」（第三方研究机构整理口径）。可见连「按功能划分」这一前提，本身也不是唯一的做法。

所以看任何一份域清单，先问三件事：谁的口径、哪一年的版本、是规划还是已经量产落地。

#### 合并的收益与代价，是同一件事的两面

收益有三条。第一，算力与存储集中：博世把「集中处理与 OTA 升级成为可能」直接写进集中式架构的好处里；软件功能从几十个盒子挪到少数几台计算机上，迭代与整车 OTA 才具备工程上的可行路径。第二，跨功能协同有了统一决策层：当驱动、制动、转向分属三个域时，协同要跨域通信；收进一个车辆控制域后，扭矩分配与热管理这类跨功能逻辑才有一个地方可以统一拍板。第三，线束与重量下降：博世用自己的线束理论模型做过对比，结论是若所有外围 ECU、传感器与执行器直连中央计算机，线束只多不少、拓扑不合理，只有设置了集中节点，拓扑才被简化；特斯拉的口径里，Model S 的线束约 3km，Model 3 缩短到约 1.5km（第三方研究机构 2021 年 9 月报告口径，非官方验收数据）。

代价也有三条，且与收益同源。第一，单点失效：一台控制器管的面越大，它失效的影响面越大，必须靠功能安全冗余与降级策略兜住——这是集中化在设计上欠下的账（见 [[functional-safety]]）。第二，软件规模与跨域解耦难度上移：功能都集中了，但把原来互相独立的软件拆成可组合的服务（SOA、中间件）是另一门功课，协调不好就会出现「硬件集中了、软件反而更难改」的局面。第三，供应商角色变化：Tier 1 从卖单个 ECU 转向卖域控与其上的平台软件——博世把车控计算机与配套平台软件（如整车运行时环境、中间件）并列为产品线，正是这个转向的写照；域控也把不同供应商的软件模块集中到同一块硬件上，集成责任随之转到上一层。至于多供应商软件同驻一块硬件之后，宿主怎么选、分区隔离与散热怎么做，属控制器内部的工程问题，本卡不展开——这里只记「集成与失效责任上移」这笔系统代价。

还要记住一件事：域集中不等于 ECU 清零。行业整理口径显示，大众 ID.4 的实车仍有约 52 个 ECU，约为同期特斯拉 Model Y 的两倍（电子工程专辑署名文章引平安证券研究所整理，截至 2026 年 10 月检索）。域控制器收编的是「决策」，不是把所有执行与本地闭环都搬进自己肚子里。

#### 失效判据：域控坏一块，为什么会影响一片

域控把「一个功能一个盒子」换成了「一台盒子管一域」，故障的影响面因此从点变成面。现场判断的关键，是先分清「域控自己坏了」和「域控被供电或通信的问题拖住了」——两者的处置顺序完全不同。

- 域控供电或通信异常：现象是同一域内多项功能同时失效或同时报错（例如座舱域屏幕、语音、空调面板一起黑），而域外功能正常。判据是故障码集中在该域控及其下游节点，用 UDS 读到的是通信超时或欠压类故障码（ISO 14229-1 定义的通信服务超时：P2Server 默认 50 ms、P2*Server 默认 5000 ms，实际值以项目诊断规范为准；超时怎么计、会话怎么管属诊断协议层，本卡只取这几个门限作判据），断电复位后短暂恢复、随后又复发，说明不是软件偶发。处置顺序是系统级的——先分清是「整个域一起倒」还是「域内单个节点报错」，前者先查该域控的常电与点火供电、搭铁点与接插件，再替换域控；供电与接插件怎么量测属工程排障，本卡不展开。预防是按 ISO 26262:2018《道路车辆 功能安全》做 ASIL 分解与冗余设计，国内对应 GB/T 34590-2022《道路车辆 功能安全》系列。
- 量化门槛要能背出来：域控承担的安全目标越高，硬件度量要求越硬。ISO 26262:2018 对 ASIL D 的随机硬件失效度量要求是单点故障度量 SPFM ≥ 99%、潜伏故障度量 LFM ≥ 90%（ASIL C 为 97% 与 80%，ASIL B 为 90% 与 60%）；现场判据是安全相关故障不能被「同一条链路」同时吃掉，处置是补冗余通道或降级策略，预防是在架构阶段就按这些指标分配安全机制。
- 域内软件单独升级带来的跨域迟滞：现象是只升级了某一个域的软件，跨域协同却出现迟滞或报文顺序变化（例如扭矩请求与制动反馈的时序对不上）。判据是总线记录里该跨域报文的周期或顺序与升级前不一致，回滚到旧版本后恢复。处置是先回滚、再核对跨域接口版本；预防是把跨域接口版本与超时参数纳入变更管理，升级前做跨域联调，而不是只验单域。

### 使用场景

**什么时候用**

- 读到「本车采用五个域／三个域控制器」这类宣传时，先把它翻译成「谁的口径、哪一年、落地了没」再判断

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>宣传：三个域控制器</span><span class="mk-tag blue">先问口径</span></div><div class="mk-row between"><span class="mk-tag gray">是谁的划分 · 哪一年</span><span class="mk-tag orange">规划还是已量产</span></div></div>
```

- 判断一台车到底是域集中还是「分布式 ECU 加网关」时，去看这个域的功能是收进了一台控制器，还是仍由一堆小盒子各管一摊

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>域的名字挂上了</span><span class="mk-tag blue">看功能落在哪</span></div><div class="mk-row between"><span class="mk-tag gray">决策在一台控制器里</span><span class="mk-tag gray">还是散在多个 ECU</span></div></div>
```

**什么时候不用**

- 不要拿域控制器去解释电池起火冒烟：那是热失控这类化学安全，防线在电池包内部，不在电气架构这一层

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">拿域控解释热失控</span><span>两套体系</span></div><div class="mk-row between"><span class="mk-tag gray">电池安全</span><span class="mk-tag gray">见动力电池主题</span></div></div>
```

- 不要用「域的数量少」直接当先进程度的判据：划分口径不同，域数与 ECU 数都不可直接横向比较

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">三个域比五个域先进</span><span>域数不是排名</span></div><div class="mk-row between"><span class="mk-tag gray">要比就比</span><span class="mk-tag gray">同口径 · 同代际 · 同落地状态</span></div></div>
```

### 容易混淆

- vs **区域控制器（按位置划分）**：域控制器按功能切——同一个域里的部件可能分布在车身各处；区域控制器按物理位置切，就近接线，一个区域里可以同时装车身、底盘、动力的活。前者回答「谁来算」，后者回答「线怎么短」；在中央计算＋区域架构里两者常常同时存在，不是替代关系（见 [[zonal-architecture]]）。
- vs **中央计算平台**：域控是「一个域一台」，中央计算是「一台算整车」，功能域的概念随之淡化、演变为通用计算平台。域集中是通往中央计算的中间站，不是终点——把两者混为一谈，就会把「域内还留着 ECU」当成设计缺陷（见 [[eea-evolution]]）。
- vs **单个 ECU（含智能执行器）**：域内并没有被清空。算力需求不高、但对实时性与安全性要求高的功能，通常仍留在本地闭环里由 ECU 或智能执行器完成；域控制器做的是集中决策与跨功能协调，不是把域内每一件事都重算一遍。
- vs **网关**：网关只做协议转换与路由（在不同总线、不同网段之间搬数据），不改决策归属；域控制器既负责本域内的协议转换，也汇总本域传感信息、算出结果下发执行器——「算不算」是两者的分界。

### 选择题

某车型宣传材料称「本车采用三个域控制器，实现整车全域集中控制」。下面哪种判断方式最合理？

- A. 三个域比五个域更集中，所以集成度更高、更先进
- B. 先问清是哪三个域、由谁定义、哪一年的版本、是规划还是已量产落地，再看这些域的功能是否真的收进了一台控制器
- C. 只要车上找不到几十个独立的 ECU 盒子，就说明已经实现中央集中式架构

答案: B

解析: 域的数量不构成先进性的判据。大众 MEB 平台的 E3 架构名义上是车辆控制（ICAS1）、智能驾驶（ICAS2）、智能座舱（ICAS3）三域，但第三方研究机构 2022 年 9 月的口径显示，ICAS2 当时尚未开发完成，驾驶辅助功能仍由分布式 ECU 加 ICAS1 承担——名单上的三个域，不等于三个域都已落地。A 犯了按域数排名的错；C 把域集中等同于中央集中式，两者是演进中的不同阶段，而且域集中并不清空域内的 ECU 与智能执行器。

### 告诉 AI

请分四层解释「域控制器」：①它按功能域把原本分散在几十个 ECU 上的计算与控制职责收进一台控制器，先解决「谁来算」，再引出「软件怎么跨域解耦」；②域怎么分没有统一口径——经典五域（动力、底盘、车身、座舱、辅助驾驶）与三域（车辆控制、智能驾驶、智能座舱）都是常见做法，各家命名与合并程度不同，引用具体车企架构时注明平台／车型、年份、出处，并说明是规划还是已量产落地；③收益是算力与存储集中（软件迭代与整车 OTA）、跨功能协同有统一决策层、线束与重量下降；代价是单点失效风险上升、软件规模与跨域解耦难度上移、Tier 1 从卖 ECU 转向卖域控与软件；④严格区分域控制器（按功能划分）与区域控制器（按位置划分），并说明域集中并不清空域内 ECU。请说明边界：域控硬件宿主怎么选、多供应商软件同驻一块硬件后的分区隔离、散热与供电怎么设计，属控制器内部的工程问题，本卡不展开，只记「集成与失效责任上移」这笔系统代价。引用 ECU 数量、线束长度等数字时注明来源与时间；查不到权威出处写「未公开」，不要用行业平均值补位；不评价车企架构的优劣排名、不预测路线胜负、不写投资建议。

### 接下来学什么

- [[zonal-architecture]] —— 下一种做法：划分依据从「按功能」换成「按位置」
- [[eea-evolution]] —— 回看整条演进线：从分布式到域集中，再到中央计算

### 来源

- Bosch Mobility《Vehicle-centralized, zone-oriented E/E architecture with vehicle computers》（博世官方技术页；截至 2026-10 检索；「今天的 E/E 架构由一百个以上控制器组成」、从域专门化架构走向车中心＋区域导向、集中节点使线束更短并带来成本与重量下降）：https://www.bosch-mobility.com/en/mobility-topics/ee-architecture/
- Bosch 媒体服务 IAA 2025 新闻资料（2025 年；「智能将集中到少数高性能计算机上，而不是分散在目前有时超过 100 个独立控制器中」；集中处理与 OTA 升级成为可能；区域级控制器承担通信汇聚与转换）：https://www.bosch-presse.de/pressportal/de/media/asset/pi_11995_en_iaa2025_bosch_kompakt_v4.pdf
- Bosch 媒体服务《Bosch Tech Day 2024》新闻稿（2024 年；从域专门化 E/E 架构转向以整车为中心、区域导向的架构；座舱与 ADAS 集成平台把信息娱乐与驾驶辅助融合到一颗 SoC 上）：https://www.bosch-presse.de/pressportal/de/en/bosch-tech-day-2024-266304.html
- 电子工程专辑《汽车电子电气架构的演进》（2022-01-28；博世路线图口径的经典五域划分、域控制器 DCU 作为功能域核心、2000 年奔驰 S 级约 80 个 ECU 与 1900 条总线共 4km、2007 年奥迪 Q7 与保时捷卡宴总线超 6km 且总线重量超 70kg、大众 MEB 三域、华为 CC 架构、特斯拉 Model Y 号称线束降至 100m 以内、博世线束理论模型对比）：https://www.eet-china.com/mp/a107865.html
- GlobeNewswire《Intelligent Vehicle E/E Architecture Research Report, 2022》（2022-09-13；大众 E3 架构由车辆控制 ICAS1、智能驾驶 ICAS2、智能座舱 ICAS3 三个域控制器组成，ICAS1 与 ICAS3 已搭载于 ID.3／ID.4 等车型而 ICAS2 尚未开发完成，驾驶辅助功能由分布式 ECU 加 ICAS1 承担）：https://www.globenewswire.com/news-release/2022/09/13/2515252/0/en/Intelligent-Vehicle-E-E-Architecture-Research-Report-2022.html
- Yahoo Finance／Reportlinker《Intelligent Vehicle E/E Architecture and Computing Platform Industry Research Report, 2021》（2021-09-01；特斯拉 Model S 线束约 3km、Model 3 约 1.5km 的第三方统计口径；华为 CC 架构三大域控制器 MDC／VDC／CDC 与 AOS／HOS／VOS）：https://finance.yahoo.com/news/intelligent-vehicle-e-e-architecture-100100102.html
- 电子工程专辑《各主机厂的电子电气架构对比》（截至 2026-10 检索；引平安证券研究所整理口径——特斯拉 Model 3 由中央计算模块 CCM 与前／左／右车身控制模块构成、大众 ID.4 有 52 个 ECU 约为特斯拉 Model Y 的两倍、大众 E3 版本推进规划）：https://www.eet-china.com/mp/a176000.html
- 新浪财经转《建约车评》（2020-09-29；华为 2020 年 9 月北京车展公开口径——CC 架构三域 MDC／CDC／VDC 与三个操作系统 AOS／HOS／VOS，传感器与执行器就近接入分布式网关形成环网）：https://finance.sina.cn/chanjing/gsxw/2020-09-29/detail-iivhuipp7193736.d.html
