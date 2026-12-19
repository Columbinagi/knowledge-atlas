## 035. LIN 与 FlexRay

- id: `lin-flexray`
- 分类: `c22`
- 英文名: LIN & FlexRay

### 你可能会说

> 「同一辆车里，为什么车窗、座椅这种小电机要单独拉一条线通信，不直接并到 CAN 上？还有当年线控底盘宣传的 FlexRay，现在怎么很少听人提了——是没用了，还是换了别的？」

### 是什么

LIN（Local Interconnect Network，本地互联网络）与 FlexRay 是车载网络分档里两个走向不同极端的角色：LIN 用一根单线、主从轮询的方式把车窗、座椅、雨刮这类状态变化慢的车身件串成一个子网，换来的是几乎不增加成本的通信；FlexRay 用双通道、时间触发的调度去接当年 CAN 接不住的硬实时任务（线控底盘、主动悬架），换来的是可预测的延迟与冗余——两者都不是「更好的 CAN」，而是分别回答了带宽、确定性、成本这三件事里最便宜的那一角和最确定的那一角。

### 详解

- LIN 的机制是「主从轮询」而不是「谁想发就发」：一个主节点按预先排好的调度表依次发出报头，报头里的标识符决定这一帧由谁应答，被点名的从节点才回数据；没有仲裁、也不会碰撞（碰撞检测是多余的，因为所有通信都由主节点发起）。从节点靠主节点发出的同步场对齐波特率，因此可以省掉晶振（给控制器提供时钟节拍的石英元件）——这是它比 CAN 节点便宜的关键一环。
- LIN 的规格边界：单线加地、最多 16 个节点（1 个主节点 + 最多 15 个从节点）、总线长度上限 40 m、速率上限 20 kbit/s 量级（常用档位 19.2 / 10.4 / 9.6 kbit/s），每帧有效载荷最多 8 字节。这些数字以 ISO 17987 系列的物理层口径与行业技术资料的一致表述为准；ISO 17987-1:2025 的公开摘要本身只给出系列结构与用例框架、未复述节点数上限，本条未逐一比对标准正文原文（检索口径见来源）。
- LIN 的代价正好是它换成本换掉的东西：速率低到只能承载状态量；单线结构对电磁干扰更敏感、且以电源与地为参考；一旦功能涉及安全关键动作，LIN 的确定性与诊断能力都不够用——所以它只待在车身件这一层。
- FlexRay 的机制是「时间触发」：通信被组织成重复的通信周期，周期里划出静态段与动态段。静态段是固定长度时隙的 TDMA（时分多址，谁占哪个时隙事先排好），每个节点在属于自己的时隙里发，延迟与抖动有硬保证；动态段用微时隙按优先级竞争，用来装事件驱动的报文。帧标识符最多 2047 个、载荷最多 254 字节、周期计数 0–63。
- FlexRay 的双通道是它当年被选去做线控底盘的原因：两个通道可以配成冗余（同样的数据走两路，单通道故障不影响送达），也可以各发各的把带宽合起来用；再加一个可选的「总线守护者」检查每个节点是否守时，防止某个坏节点打乱整张时间表。对需要「确定知道下一帧什么时候到」的控制回路（转向、制动、主动悬架）来说，这份确定性本身就是产品特性（见 [[torque-request]] 里指令链对时序的要求，以及 [[functional-safety]] 对安全目标的要求）。
- 边界：本条只讲 LIN 与 FlexRay 各自的机制，以及它们在「带宽 + 确定性 + 成本」这套分档里的位置。CAN 的仲裁与优先级机制归 [[can-bus]]，车载以太网与 TSN 归 [[automotive-ethernet]]，线束、连接器与拓扑归 [[wiring-harness]]，架构为什么从分布式走到域控与区域控归 [[eea-evolution]]。

### 先知道

- 控制器局域网 CAN（见 [[can-bus]]）
- 电子电气架构演进（见 [[eea-evolution]]）
- 扭矩请求（见 [[torque-request]]）

### 别名

本地互联网络、LIN 总线、FlexRay 总线、低速车身总线、车载网络分档

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：左右对比——左侧 LIN 一条单线，主节点发起轮询、多个从节点应答；右侧 FlexRay 两条通道，节点同时挂在双通道上，每通道按固定时隙依次发送。"><defs><marker id="mk-lin-flexray-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-lin-flexray-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-lin-flexray-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-lin-flexray-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-lin-flexray-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-lin-flexray-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="200" y1="14" x2="200" y2="210" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 4"/><text x="16" y="28" font-weight="700" fill="var(--text-2)">LIN · 单主多从</text><text x="212" y="28" font-weight="700" fill="var(--text-2)">FlexRay · 双通道</text><line x1="112" y1="56" x2="112" y2="190" stroke="var(--brand)" stroke-width="2"/><rect x="20" y="96" width="74" height="30" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="57" y="115.55" text-anchor="middle" fill="var(--on-brand)">主节点</text><line x1="94" y1="111" x2="112" y2="111" stroke="var(--brand)" stroke-width="2"/><rect x="136" y="56" width="48" height="24" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><line x1="112" y1="68" x2="136" y2="68" stroke="var(--brand)" stroke-width="1.6"/><rect x="136" y="110" width="48" height="24" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><line x1="112" y1="122" x2="136" y2="122" stroke="var(--brand)" stroke-width="1.6"/><rect x="136" y="164" width="48" height="24" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><line x1="112" y1="176" x2="136" y2="176" stroke="var(--brand)" stroke-width="1.6"/><text x="160" y="44" text-anchor="middle" fill="var(--text-2)">从节点</text><line x1="160" y1="48" x2="160" y2="56" stroke="var(--text-3)" stroke-width="1.4"/><rect x="208" y="102" width="56" height="74" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/><text x="236" y="143.55" text-anchor="middle" fill="var(--text-2)">节点</text><line x1="264" y1="120" x2="384" y2="120" stroke="var(--brand)" stroke-width="2"/><line x1="264" y1="158" x2="384" y2="158" stroke="var(--brand)" stroke-width="2"/><line x1="286" y1="116" x2="286" y2="124" stroke="var(--text-3)" stroke-width="1"/><line x1="286" y1="154" x2="286" y2="162" stroke="var(--text-3)" stroke-width="1"/><line x1="308" y1="116" x2="308" y2="124" stroke="var(--text-3)" stroke-width="1"/><line x1="308" y1="154" x2="308" y2="162" stroke="var(--text-3)" stroke-width="1"/><line x1="330" y1="116" x2="330" y2="124" stroke="var(--text-3)" stroke-width="1"/><line x1="330" y1="154" x2="330" y2="162" stroke="var(--text-3)" stroke-width="1"/><line x1="352" y1="116" x2="352" y2="124" stroke="var(--text-3)" stroke-width="1"/><line x1="352" y1="154" x2="352" y2="162" stroke="var(--text-3)" stroke-width="1"/><line x1="374" y1="116" x2="374" y2="124" stroke="var(--text-3)" stroke-width="1"/><line x1="374" y1="154" x2="374" y2="162" stroke="var(--text-3)" stroke-width="1"/><text x="319" y="88" text-anchor="middle" fill="var(--text-2)">静态段时隙</text><line x1="319" y1="94" x2="319" y2="120" stroke="var(--text-3)" stroke-width="1.4"/></g></svg>
```

### 一句话

车载网络不是一条总线打天下，而是按「要多大带宽、要多确定、要多便宜」分成的四档——LIN 用最低的成本接住不需要快的车身件，FlexRay 用时间和冗余买下确定性与容错，选网先问这三件事，再谈用哪一个。

### 演示注解


图注：流程视图——LIN 主从轮询、FlexRay 双通道时隙。

示意图：左栏画 LIN 的轮询关系——一条单线，主节点发起报头、被点名的从节点才应答，单主多从、天生无碰撞也不必仲裁；右栏画 FlexRay 的双通道与静态段——节点同时挂在两条通道上（可做冗余，也可合并带宽），每通道按事先排好的固定时隙依次发送，延迟有上界。两栏只示意机制差别，节点数与时隙格数不代表真实配置。

旧图撤下：原图把四档网络按「速率向右、确定性与成本向上」排成阶梯——LIN（20 kbit/s 量级，车窗·座椅·雨刮）、CAN 与 CAN FD（经典 1 Mbit/s）、FlexRay（每通道 10 Mbit/s，线控与主动悬架）、车载以太网（100 M / 1 G / 10 G 三档）。四档为什么这样分、各档速率口径，见正文「三问选网」一节；旧图只表达档位关系，不代表真实比例尺。

原有说明保留：各档速率按标准与行业技术资料的一致口径标注，具体车型实际使用的速率档位以该车网络规范为准。

### 主线位置

当前: 2

标题: 它在「电控与电气架构」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 架构怎么变 —— 从分布式 ECU 到域控制器、再到中央计算与区域控制器
2. 车里怎么通信 —— CAN、车载以太网、LIN/FlexRay 与线束
3. 安全怎么保证 —— 功能安全与网络安全
4. 指令怎么走 —— 从踏板请求到扭矩仲裁
5. 电怎么分 —— 整车配电与电路保护
6. 车怎么报病 —— 故障码、诊断服务与 OBD

### 正文分点

#### 三问选网：带宽、确定性、成本，各占一头

车载网络之所以分出好几档，不是因为工程师喜欢多协议，而是因为三条约束互相拉扯、无法同时满足：要带宽就得用更贵的收发器、更讲究的线缆与屏蔽；要确定性就得放弃「谁先说话谁占线」的自由竞争，改成事先排好时间表；要便宜就得容忍慢、容忍不那么强的抗干扰能力。任何一条网络都是在这三条里挑一个位置站稳。

于是分档的逻辑变得很好记：LIN 站在「最便宜」这一头，代价是慢且只适合非安全关键；CAN 站在「控制报文的通用档」，用仲裁换取灵活，但极端情况下延迟不保证（见 [[can-bus]]）；FlexRay 站在「确定性」这一头，用时间触发和双通道买下延迟上界与容错，代价是贵、复杂、带宽也只到 10 Mbit/s 量级；车载以太网站在「带宽」这一头，用双绞线上的百兆到十吉比特承担骨干，实时性问题另用 TSN 机制去补（见 [[automotive-ethernet]]）。四档不是「先进取代落后」的接力，而是四个不同的答案。

这也解释了为什么 LIN 的子网通常要经网关接到主干上：一个 LIN 子网里的车门状态，要跨到另一个子网或仪表上显示，得由主节点（往往同时是 CAN 节点）做网关转出去——分档的经济性，正是靠这种「局部便宜、交界处翻译」的接法实现的。

#### LIN：把整条链路的成本压到最低

LIN 的设计目标写在一句话里：凡是 CAN 用起来「过剩」的地方，都换成 LIN。它省在四个地方——介质只要一根线；从节点不需要晶振，靠主节点发来的同步场对齐时钟；协议简单到用普通 UART 类外设（UART＝通用异步收发器，芯片上常见的串口）加一颗收发器就能实现；主从轮询天生无碰撞，因此不需要仲裁逻辑与相关的软件复杂度。

这些节省换来的限制同样是结构性的：速率上限 20 kbit/s 量级，意味着它只能传状态量（开关、位置、温度这类慢变量），传不了图像、也传不了需要高频刷新的控制回路；单线结构对电磁干扰更敏感，并且以电源与地作参考，布线一旦受损更容易出问题；没有冗余、诊断能力也有限。所以它的典型用途被限定在「状态慢、可靠性要求一般、数量多」的车身件上——车窗、座椅调节、雨刮、灯光、后视镜、空调风门，加起来的节点数量非常可观，而这正是成本敏感的地方。

理解 LIN 的关键是：它慢不是「没跟上」，而是把整个链路成本压到底的必然结果。拿它和 CAN 比速率，等于拿一辆代步车和一辆卡车比载重——两个设计的约束条件本来就不一样。

#### FlexRay：把「确定性」做进时间表

FlexRay 要解决的是 CAN 解决不好的那类问题：不是「平均够快」，而是「最坏情况也必须按时到」。它的做法是把总线时间切成重复的通信周期，周期内先走静态段——一段固定的 TDMA 时隙表，每个节点有属于自己的时隙，到点就发、过点就等下一周期，于是每条报文的延迟都有上界、抖动也被限住；静态段之后是动态段，用微时隙按优先级竞争，留给事件驱动的报文，用完即止、排不上的顺延到下一周期。这套「静态保确定性、动态保灵活」的混合结构，正是它和事件驱动型总线最本质的区别。

确定性的价值在控制回路里最直观：转向、制动、主动悬架的控制器要按固定节奏交换数据，如果某帧的到达时间不可预测，控制律就得留出更大的安全裕度，车辆响应会变钝；反过来，若每一帧的到达时刻都可承诺，控制器就能把参数调得更紧。这也是当年线控底盘（X-by-wire）选它的原因——指令链上一旦出现不确定的延迟，安全目标的论证就要重做（见 [[functional-safety]]、[[torque-request]]）。在此之上，双通道（可冗余、可聚合带宽）、可选的总线守护者、全局时间同步与 CRC 校验共同构成了它的容错手段。FlexRay 在 ISO 17458 系列中标准化，第 1 部分 2013 年 2 月发布，2019 年复审确认现行。

要补一句它不具备的东西：FlexRay 本身不提供原生的加密与身份认证，如果放在今天的安全要求下，还需要在协议之上另做安全层——这是它设计年代留下的空白，不是实现缺陷。

#### 位置会变，分档逻辑不变

FlexRay 今天的处境，是一个需要区分「事实」和「口径」的问题。可核实的部分：它对应的 ISO 17458 系列标准仍然现行未废止；公开的市场研究给出的 2025 年口径显示，它仍在车载通信接口中占有一定份额，但新平台在需要高速骨干时普遍选择以太网，FlexRay 更多停留在对确定性有特别要求的既有场景里（第三方市场研究估计口径，见来源）。有的第三方分析甚至给出了节点占比逐年下降的预测数字，但这类预测来自市场研究机构、不是标准组织或整车厂的官方结论。

不能下判断的部分：本轮检索未找到 ISO、AUTOSAR 或任何整车厂以官方口径宣布 FlexRay「已淘汰」或「停止使用」，因此本条不写「已被取代」这类结论，只陈述「公开口径显示其角色趋于集中在特定功能区、新平台的高速骨干多选以太网」这一层。至于未来哪一档会被合并、哪一档会消失，属于路线预测，不在本条范围内。

真正稳定的是分档逻辑本身：只要车里还存在「状态慢、数量多、成本必须低」的车身件，就一定需要一档像 LIN 这样的网络；只要还存在「最坏情况也必须按时到」的控制回路，就一定有东西要去承担确定性这个职责——至于这个职责由 FlexRay 还是带 TSN 的以太网来担，是架构选择，不是原理变化（架构侧见 [[eea-evolution]]、[[zonal-architecture]]、[[domain-controller]]）。

#### 失效现象与现场判据：LIN 子网整段失灵与 FlexRay 时隙冲突

LIN 的失效好判，是因为它的物理层只有一根线：一个从节点或一段线束对地短路，会把整段子网的电平拉死，于是同一子网上的车窗、座椅、雨刮会「一起失灵」——这跟 CAN 上单节点掉线完全不同，是「整段」而不是「单点」。现象：主节点报 LIN 通信超时或校验错误类 DTC，相关功能全灭；用示波器接总线对地看波形——总线长期停在显性电平（显性电平被拉到接近地、隐性电平接近供电电压；以 12 V 系统计，接收端通常以 40%／60% 供电电压作为显性／隐性判定门限，即 4.8 V／7.2 V 一带，具体门限以 ISO 17987-4《道路车辆 局部互联网络（LIN）第 4 部分：12 V 电气物理层（EPL）规范》的收发器条款为准），说明有节点把线拉死或线束对地短路；总线长期停在高电平（接近 12 V）、连帧头都发不出去，更像断线或主节点收发器失效；同步场与报头都正常、某个 PID 之后没有应答，则是被点名的那个从节点掉线。处置：按连接器分段拔插定位（先断开从节点、看电平是否恢复），检查 30 kΩ 从节点上拉与 1 kΩ 主节点上拉是否缺失或压接不良；再拿位宽交叉验证——19.2 kbit/s 档一位约 52 μs，实测位宽偏离就先怀疑主节点时钟或波特率配置。预防：LIN 线束按「单线对电源／地短路」的独立风险走线，下线（EOL）测试把「整段子网能通信」纳入功能抽检。

FlexRay 的失效则更多出在时间表而不是线上：静态段里两个节点被配到同一个时隙，或某节点时钟同步跑偏，都会让该时隙的数据成片损坏，而总线本身完全正常——所以它不表现为「断线」，而是「按固定节拍丢数」。现象：控制回路固定节律缺帧，接收节点报时隙边界／同步帧相关错误、错误计数器上涨，严重时节点进入 halt 或只收不发。判据：① 先分通道——A／B 两通道一个正常一个异常，问题就在异常通道的线束与连接器（冗余正在兜底，别等到两个通道都坏）；② 再看同步——全局时间同步应做到亚微秒量级，容限超出即判同步失效（具体容限以 ISO 17458-2:2013《道路车辆 FlexRay 通信系统 第 2 部分：数据链路层规范》的时钟同步条款为准），先从晶振与同步帧接收入手；③ 最后查配置——时隙分配表、cycle 长度与 macro tick 在集成阶段被改动，是「刷了软件之后突然丢帧」最常见的原因。处置：保留两份可回滚的时间表配置（集成前后各一版），下线测试用总线分析仪抓一个完整通信周期核对时隙占用；预防：把时间表与软件版本一起受控，而不是当调试参数随手改。

### 使用场景

**什么时候用**

- 拿到一张车的网络拓扑表或线束图，想知道某个功能为什么挂在某一层——用三问去拆：它要多大带宽、允许多大延迟、值得花多少成本

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>车窗 / 座椅 / 雨刮</span><span class="mk-tag blue">状态慢 · 非安全关键</span></div><div class="mk-row between"><span class="mk-tag gray">三问的答案</span><span class="mk-tag gray">落在最便宜那一档</span></div></div>
```

- 讨论「这个功能能不能从 CAN 挪到 LIN 省成本」时，先确认它不是安全关键、且延迟要求宽松

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>想把某个功能挪到 LIN</span><span class="mk-tag blue">先问确定性</span></div><div class="mk-row between"><span class="mk-tag gray">安全关键</span><span class="mk-tag orange">不动 · 换网络要重做验证</span></div></div>
```

**什么时候不用**

- 不要用本条解释架构为什么从分布式走到中央计算：网络是架构里的一层，架构演进本身归架构那条线

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">拿网络协议讲架构演进</span><span>层次不同</span></div><div class="mk-row between"><span class="mk-tag gray">架构演进</span><span class="mk-tag gray">另起一条线看</span></div></div>
```

- 不要拿速率高低判断「先进」：LIN 的慢是设计目标换来的，不是没跟上；也不要因为 FlexRay 速率高就以为它能替掉整车的网络

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">速率高 = 更先进 = 能通吃</span><span>三个都不成立</span></div><div class="mk-row between"><span class="mk-tag gray">正确读法</span><span class="mk-tag gray">各档按带宽·确定性·成本站位</span></div></div>
```

### 容易混淆

- vs **CAN**：CAN 是多主、事件驱动的总线，靠逐位仲裁决定谁先发，优先级高的先走，但最坏情况下的延迟没有硬上界；LIN 是单主、按调度表轮询的子网，天生无碰撞、没有仲裁，代价是速率低。两者最常一起出现：LIN 子网挂在 CAN 主干下面，由主节点做网关（见 [[can-bus]]）。
- vs **车载以太网**：以太网解决的是带宽，用于骨干与大数据量链路；它要承担确定性任务得靠 TSN 这套机制另补，而不是靠协议自身的时间表。FlexRay 与它的差别不是快慢，而是「确定性来自哪里」（见 [[automotive-ethernet]]）。
- vs **低速容错 CAN**：车身网络并不天然等于 LIN——ISO 11898-3 定义的低速容错 CAN 也在 40–125 kbit/s 一带承担车身功能，线束上还能容忍单线故障。所以「车身件用 LIN」的真正理由是成本与节点数量，而不是「车身件只能用 LIN」。
- vs **「FlexRay 已经淘汰」这个说法**：可核实的是它对应的 ISO 17458 标准现行、公开市场研究显示其份额集中在特定功能区、新平台的高速骨干多选以太网；不可核实的是「已淘汰」这个结论——本轮检索未见标准组织或整车厂的官方口径如此宣布，本条不采用这种判断。

### 选择题

某车有这几类部件需要通信：车窗电机、座椅位置调节、雨刮，以及一套线控底盘的执行器。按「带宽 + 确定性 + 成本」的分档，下面哪个说法是对的？

- A. 四类都挂 CAN 最省事——CAN 比 LIN 快，速率越高就越保险，没必要分成两种网络
- B. 车窗、座椅、雨刮这类状态变化慢、非安全关键的部件通常挂 LIN（单线、主从轮询、20 kbit/s 量级），用最低成本接住；对时序确定性有硬要求的线控执行器才需要 FlexRay 这类时间触发网络——分档依据是带宽、确定性、成本，不是谁更先进
- C. 线控执行器应该挂 LIN，因为它节点少、线路短，主从轮询的延迟反而比 FlexRay 更可控

答案: B

解析: 选网看三件事。车身件是「状态慢、数量多、成本敏感、非安全关键」，用 LIN 的单线与主从轮询最划算，代价是速率低、抗扰弱、无冗余——这些代价在这个用途上无关紧要。线控底盘要的是「最坏情况也按时到」的确定性，LIN 给不了，CAN 的事件驱动也不能承诺延迟上界，所以历史上选了 FlexRay 的时间触发结构（静态段 TDMA + 动态段微时隙），并配双通道冗余。A 的错误在于把「速率高」当成唯一标准；C 的错误在于把「节点少、线路短」误当成确定性来源——确定性的来源是时间表与全局时间同步，不是规模小。

### 告诉 AI

请解释 LIN 与 FlexRay 时，先把车载网络分档的三条约束讲清楚：带宽、确定性、成本，四档（LIN / CAN / FlexRay / 车载以太网）是各占一头而不是先进取代落后。讲 LIN 请说明「单线 + 主从轮询 + 无仲裁 + 从节点免晶振」这套组合为什么能把成本压到最低，以及它的限制（速率上限 20 kbit/s 量级、单线抗扰弱、只适合非安全关键）。讲 FlexRay 请说明「通信周期 = 静态段 TDMA + 动态段微时隙」为什么能给出延迟上界，以及双通道冗余、总线守护者各自做什么。涉及数字请注明出处与时间：LIN 规格引用 ISO 17987 系列（物理层口径与行业资料的一致表述；ISO 17987-1:2025 公开摘要未复述节点数上限），FlexRay 规格引用 ISO 17458 系列（第 1 部分 2013-02 发布、2019 年复审确认现行）。关于 FlexRay 的现状，只陈述「公开市场研究显示的份额与角色变化（带年份与机构名、注明为第三方估计）」以及「未检索到标准组织或整车厂官方宣布其淘汰」，不要写「已经淘汰」「已被取代」这类结论，也不要预测路线胜负；不写投资建议；查不到权威出处的直接写「未公开」，不要用行业平均值补位。

### 接下来学什么

- [[wiring-harness]] —— 延伸：这些网络最终都要落到线束、连接器与拓扑上
- [[can-bus]] —— 对照：控制报文那一档的仲裁与优先级怎么工作
- [[automotive-ethernet]] —— 对照：骨干那一档的带宽与 TSN 怎么补实时性

### 来源

- ISO 17987-1:2025《Road vehicles — Local Interconnect Network (LIN) — Part 1: General information and use case definition》（ISO 官网；2025-05 发布，Edition 2，取代 ISO 17987-1:2016；给出系列结构与用例框架、统一定义术语，本次修订把 master/slave 术语改为 commander/responder）：https://www.iso.org/standard/85125.html
- ISO 17458-1:2013《Road vehicles — FlexRay communications system — Part 1: General information and use case definition》（ISO 标准库；2013-01-21 发布、2013-02 生效，2019-05-03 复审确认现行，现行状态未废止）：https://www.intertekinform.com/en-us/standards/iso-17458-1-2013-601055_saig_iso_iso_1376149/
- ISO 17458-2:2013《Road vehicles — FlexRay communications system — Part 2: Data link layer specification》（ISO 标准库；给出协议基本特性——同步与异步帧传输、同步传输下的帧延迟与抖动保证、异步传输下的优先级、单/多主时钟同步、错误检测与可伸缩容错）：https://infostore.saiglobal.com/en-gb/standards/iso-17458-2-2013-r2018--601056_saig_iso_iso_1376152/
- dSPACE《总线与网络协议》（FlexRay 采用确定性 TDMA、静态段固定长度时隙与动态段微时隙的分工、每通道最高 10 Mbit/s、双通道可冗余或聚合带宽、可选总线守护者；并给出 ISO 17458 第 2/3 部分为数据链路层、第 4/5 部分为物理层）：https://dspace.com/zh/zho/home/applicationfields/ind-appl/automotive-industry/communication-system.cfm
- Tektronix 应用笔记《Debugging CAN, LIN and FlexRay Automotive Buses with an Oscilloscope》（FlexRay 双通道两种用法——冗余或每通道 10 Mb/s 合计 20 Mb/s；帧 ID 范围 1–2047、载荷最大 254 字节、周期计数 0–63；静态帧为预定长度时隙、动态帧长度可变）：https://www.tek.com/de/documents/application-note/debugging-can-lin-and-flexray-automotive-buses-oscilloscope
- iCAN Hack 知识库《Local Interconnect Network (LIN)》（LIN 一主最多 16 个从节点、总线长上限 40 m、最高 19.2 kbit/s（LIN 2.0 起 20 kbit/s）、帧结构与同步场机制、2016 年标准化为 ISO 17987 且 2025 年更新、术语改用 commander/responder）：https://icanhack.nl/knowledge-base/networks/lin-bus
- The Hardware Book《LIN Bus》（单线加地参考、最大 20 kbps、总线长上限 40 m、最多 16 个节点即 1 主 + 15 从、从节点 30 kΩ 与主节点 1 kΩ 上拉、标准为 LIN 2.2A / ISO 17987-4:2016 / SAE J2602）：https://www.hardwarebook.info/LIN_Bus
- Dataintelo《Automotive Communication Chips Market》（2025 年口径：FlexRay 约占车载通信芯片市场 16.2%，新平台设计多选以太网作高速骨干、FlexRay 趋于在利基应用稳定而非扩张；第三方市场研究估计，非官方结论）：https://dataintelo.com/report/automotive-communication-chips-market
- PW Consulting《Vehicle Network Interfaces Market》（2025 年口径：LIN/FlexRay 接口约占该类接口市场 20.2%，主要留在成本与实时性匹配的特定功能区、未大规模取代 CAN/CAN FD；第三方市场研究估计，非官方结论）：https://pmarketresearch.com/it/gnss-timing-module-market/vehicle-network-interfaces-market
