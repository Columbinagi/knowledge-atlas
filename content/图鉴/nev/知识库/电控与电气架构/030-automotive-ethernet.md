## 030. 车载以太网

- id: `automotive-ethernet`
- 分类: `c22`
- 英文名: Automotive Ethernet

### 你可能会说

> 「都说车载以太网是『更快的 CAN』——可 CAN 那条线谁都能往上挂，以太网怎么反倒一车塞一堆交换机，还得每根线单独走？」

### 是什么

车载以太网是把消费级以太网改造成车规形态的车内数据骨干网：把四对八芯压成单对双绞线、把共享总线换成交换式点到点，并可引入时间敏感网络获得有界延迟——它解决的是摄像头与激光雷达这类海量数据在车里怎么搬，与 CAN 的分工不是「快慢」而是两套通信模型。

### 详解

- 拓扑换成交换式点到点：CAN 是一条共享总线、报文广播；以太网的每条链路只服务两个端口、全双工、独占，要接更多节点就加交换机端口——「一车一堆交换机」不是浪费，是网络结构本身换了；消费以太网的四对八芯在车规形态里压成单对双绞线，线束因此省得下来。
- 三类岗位：智驾传感器原始数据链路（高像素摄像头、激光雷达点云）、整车骨干（域与域、区域与中央计算之间的汇总数据）、诊断与刷写（DoIP 与 OTA 大包）——以太网上车最早的动因正是给刷写提速，智驾是后来把它推上骨干的力量。
- 确定性与架构代价：以太网默认「谁先到谁先发」，要靠时间敏感网络（TSN）加一只统一的钟与一张时刻表才谈得上有界延迟——这是能力不是默认值；交换机、服务化中间件与测试安全功课同时把网络工程整套搬进车里，能力涨、账也涨。
- 边界：本卡不展开 PHY 规格与参数、线长与信道指标、时间敏感网络的子标准与寄存器级排障。CAN 归 [[can-bus]]、LIN 与 FlexRay 归 [[lin-flexray]]、诊断服务与 OBD 归 [[diagnostics-uds]]（DoIP 只作为以太网的用途之一提到），线束与连接器的物理选型归 [[wiring-harness]]。

### 先知道

- 电子电气架构（见 [[eea-system]]）
- CAN 总线（见 [[can-bus]]）
- 区域控制器（见 [[zonal-architecture]]）

### 别名

车载以太网、汽车以太网、车用以太网、车载单对以太网（SPE）、Automotive Ethernet

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：车载以太网交换式拓扑——中央一台交换机，前视摄像头、激光雷达、域控制器与整车骨干四个节点各用一条独占的点到点链路接入，链路全双工、不存在抢线。"><defs><marker id="mk-automotive-ethernet-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-automotive-ethernet-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-automotive-ethernet-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-automotive-ethernet-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-automotive-ethernet-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-automotive-ethernet-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="40" width="104" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="60.55" text-anchor="middle" fill="var(--text-2)">前视摄像头</text><rect x="280" y="40" width="104" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="332" y="60.55" text-anchor="middle" fill="var(--text-2)">激光雷达</text><rect x="16" y="152" width="104" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="172.55" text-anchor="middle" fill="var(--text-2)">域控制器</text><rect x="280" y="152" width="104" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="332" y="172.55" text-anchor="middle" fill="var(--text-2)">整车骨干</text><line x1="120" y1="64" x2="158" y2="98" stroke="var(--gray-4)" stroke-width="2"/><line x1="280" y1="64" x2="242" y2="98" stroke="var(--gray-4)" stroke-width="2"/><line x1="120" y1="168" x2="158" y2="134" stroke="var(--gray-4)" stroke-width="2"/><line x1="280" y1="168" x2="242" y2="134" stroke="var(--gray-4)" stroke-width="2"/><rect x="150" y="98" width="100" height="36" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="120.55" text-anchor="middle" fill="var(--on-brand)">交换机</text></g></svg>
```

### 一句话

CAN 管信号、以太网管数据——以太网进车不是为了把 CAN 跑得更快，而是为了搬得动摄像头与激光雷达的海量数据；它和 CAN 是两种通信模型的分工，不是同一条线的提速版。

### 演示注解


图注：流程视图——四个节点各拉一条独占链路，接入中央交换机。

示意图：只画拓扑这一件事——以太网的链路是点到点、独占的，节点与交换机之间各是一条全双工链路，要加节点就加交换机端口，而不是往同一条线上再挂一个。图中节点数与链路长度不代表真实布置，速率档位与发布时间见正文与来源。

旧图撤下：原图把 CAN 与以太网并排对比——CAN 是一条共享总线、报文广播、靠标识符逐位仲裁抢占（事件触发、延迟不确定，抢不到就等着）；以太网默认尽力而为，引入 TSN 之后才谈得上有界延迟；结论是「CAN 管信号、以太网管数据，是分工不是替代，以太网不是更快的 CAN」。这一层对比改由正文分点与「容易混淆」段承担。

原有说明保留：右侧以太网在引入 TSN 之前同样是尽力而为、延迟无上界；TSN 里时钟与时刻表各管一件事——同步是前提，调度是手段。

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

#### 从共享总线到交换式点到点：为什么以太网不能「挂在 CAN 线上」

CAN 是一条线对全体广播的共享介质：报文发出去，所有节点都能收到，谁先发由报文 ID 的优先级决定——这是「谁先说」的机制，本质是事件触发，负载一上来延迟就没有保证。想让它多跑点数据，只能抬速率，而速率与线长互锁、介质又共享，这条路走不远。

以太网换的是另一套逻辑：链路是点到点的、全双工的，一条链路只服务两个端口，中间不存在「抢线」这件事，因此也没有仲裁机制。要接更多节点，办法是加交换机端口——这也是以太网上车后「一车一堆交换机」的由来，它不是把 CAN 提速，而是把网络结构本身换掉了：每个端口的带宽独享，节点增加不牺牲谁的吞吐；交换机天然成为各路数据收敛的点，域与区域架构正是踩着这块底座长起来的。连物理形态都是新做的：家用千兆以太网用四对八芯，车规版本把它压到单对双绞线上（2013 年宝马 X5 的环视摄像头用一对非屏蔽双绞线跑 100 Mbit/s，是最早的量产案例，这一形态后来由 IEEE 标准化）。

#### 为什么智驾必须用它：带宽是一道算术题

把「原始数据」四个字算清楚，就知道 CAN 为什么接不住。以 800 万像素、每像素 12 位、30 帧每秒的未压缩口径估算，单路视频码率约在 2.9 Gbit/s 量级（按像素、位深、帧率假设折算的示意口径，不是某一款产品的实测值）——这已经超出 100 Mbit/s 链路近三十倍。行业早年能在一根 100 Mbit/s 的车上以太网链路上传摄像头画面的前提，是先在摄像头模块里做压缩：宝马 X5 的摄像头模块把图像编成 H.264，且因为主规格延迟较长、只用了基本规格的 I 帧（2013 年口径）。

所以车载以太网的三个岗位是同一件事的三面：① 智驾传感器的原始数据链路（高像素摄像头、激光雷达点云），这是它带宽档位一路上抬的直接原因；② 整车骨干——域与域、区域与中央计算之间的汇总数据；③ 诊断与刷写，DoIP（跑在 IP 上的诊断传输协议）与 OTA 大包。第三类其实是它上车的第一个理由：以太网进整车最初就是为了提高控制器刷写速度——刷写提速直接换来产线节拍与售后时间的收益，这是算整车账时最容易被低估的一格。

#### 时间敏感网络：把「尽力而为」改成「按时刻表发车」

普通以太网不承诺延迟：帧在队列里等，谁先到谁先发，安全相关的报文可能被一大串娱乐数据堵在后面。TSN（Time-Sensitive Networking，时间敏感网络——一组给以太网补上确定性的标准）给它装了两样东西——一只全网统一的钟和一张时刻表：钟让交换机与终端对齐到同一时基，时刻表给每类流量划定允许发送的时间窗；再叠加「高优先级帧可以打断正在发送的低优先级帧」与「关键流量走冗余路径互为备份」一类机制，延迟就从「看运气」变成有上界。

这正是它与 CAN 的深层分野：CAN 用优先级分配「谁先说」，TSN 用时间分配「什么时候说」——目标都是确定性，机制完全是两套。但 TSN 是能力而不是默认值：交换机与终端都得支持相应特性，调度表要离线算好并逐条验证，这也是它的落地门槛所在；子标准谱系与配置细节属工程侧，本卡不展开。值得一提的是，「以太网就是快」这个印象本身也不牢靠——在传感器与执行器这一级，以太网家族还有 10 Mbit/s 的低速档位，以多节点方式替代传统 CAN 段，家族同样往低速端延伸——选网看的从来是岗位与数据量，不是「越新越快越好」。

#### 代价：交换式网络不是白来的

第一笔账在物理层：PHY 收发器、交换机芯片、屏蔽线缆与连接器都比 CAN 收发器贵，千兆档对信道质量的要求（插入损耗、回波损耗、模式转换）明显更严。第二笔在软件：IP 之上还要一套服务化中间件（SOME/IP、DDS 这类）把「谁提供什么服务」说清楚，链路建立、时序调试与一致性测试都比 CAN 复杂；TSN 的配置与验证门槛更是独立的一块工作量。

第三笔在测试与安全：IP 意味着可寻址、可远程，诊断与刷写链路一旦对外开口，攻击面就跟着变大——路由激活、身份认证与网关隔离成为必答题（见 [[automotive-cybersecurity]]）。换句话说，以太网把车内网络从「一圈线」变成了一个小型 IP 网络，能力涨上去的同时，网络工程的整套功课也一并搬进了车里。

#### 失效现象与现场判据：链路降级、CRC 错误与「换根线就好」

现象：以太网链路很少「整根断掉」，多数是物理层余量被吃掉之后的降级——环视或前视画面周期性花屏、丢帧、短暂黑屏；控制器日志里接收侧 CRC／对齐错误计数持续上涨；PHY 报 link down 后几百毫秒内又自行重连（link flap，链路反复掉线重连）。这类现象的共性是「偶发、可自恢复、换一段线束或一个连接器就消失」，根因通常在信道而不在协议栈——这也是它与「配置错」最可靠的分界。

判据（三步走）：① 计数对齐——在故障时刻前后各读一次 PHY 与交换机端口的管理计数（CRC 错误计数、链路状态翻转次数、链路质量指示一类；具体寄存器与门限以 PHY 手册和相应标准正文为准），若错误计数与画面异常的时间戳对得上，问题就锁定在该段链路；② 看余量——链路按极低的目标误码率设计（10⁻¹⁰ 量级，具体门限以标准正文为准），一旦出现可观测的 CRC 错误，就说明余量已被吃穿，常见成因是连接器压接不良、屏蔽层接地不完整、线缆与连接器不匹配（千兆档对线缆与连接器的质量更挑，非屏蔽线混用最容易在这里翻车）；③ 最后才怀疑配置——TSN 调度表配错、VLAN／优先级映射不一致同样会丢帧，但这类丢帧按固定节拍出现，与物理层错误的随机分布可以区分。

处置与预防：定位到某段链路后整段更换（线束与两端连接器一起换，不要只换一头）；下线（EOL）测试把该链路的误码与链路质量纳入抽检；设计阶段就按速率档选线（千兆档用屏蔽双绞线）、按链路类型限定长度，把「余量」当设计输入而不是事后调试项。

### 使用场景

**什么时候用**

- 判断某条链路属于哪个岗位时，先算数据量与实时性要求，再定它走感知数据链路、骨干，还是根本不必上以太网

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>前视 800 万像素 · 原始图像</span><span class="mk-tag blue">感知数据链路</span></div><div class="mk-row between"><span>车门模块 · 少量状态量</span><span class="mk-tag gray">不必上以太网</span></div></div>
```

- 讨论域控制器／区域架构时，用「骨干为什么是以太网」解释域与域之间的数据汇总

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>区域 → 中央计算</span><span class="mk-tag blue">以太网骨干</span></div><div class="mk-row between"><span>传感器 → 区域</span><span class="mk-tag orange">按数据量分流</span></div></div>
```

**什么时候不用**

- 不要把转向、车窗、灯光这类小信号也说成「该上以太网」：数据量小、成本敏感，CAN 与 LIN 仍是更合算的选择（见 [[lin-flexray]]）

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">全车都换以太网</span><span>成本不划算</span></div><div class="mk-row between"><span class="mk-tag gray">小信号</span><span class="mk-tag gray">CAN / LIN 更合算</span></div></div>
```

- 不要拿「带宽高」当以太网能取代 CAN 的理由：控制类报文要的是延迟确定性，CAN 与 TSN 解决的是同一个问题、走的是两条路——机制对比见 [[can-bus]]

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">带宽高 = 能替代 CAN</span><span>两回事</span></div><div class="mk-row between"><span class="mk-tag gray">控制报文</span><span class="mk-tag gray">要的是确定性</span></div></div>
```

### 容易混淆

- vs **CAN 总线**：CAN 是共享总线、报文广播、按标识符仲裁决定发送顺序，事件触发、延迟随负载变化；以太网是交换式点到点、链路独占、默认尽力而为，靠 TSN 用时间窗给确定性。差在「谁先说」与「什么时候说」两套调度机制，速率档位只是结果，不是差别本身（见 [[can-bus]]）。
- vs **速率档位（百兆与千兆）**：同一套以太网协议栈、不同物理层速率档。百兆档能用非屏蔽双绞线，千兆档对信道更敏感、通常要屏蔽线。选哪一档看数据量与链路岗位，不是「越新越好」。
- vs **DoIP**：DoIP 是基于 IP 跑诊断服务的传输协议，它只是以太网的用途之一；诊断服务本体（UDS）与 OBD 归 [[diagnostics-uds]]。
- vs **传统车载以太网（100BASE-TX）**：100BASE-TX 走四对八芯、链路可达数十米，是诊断接口上的常规形态；车内的单对双绞线形态按车用链路长度设计。两者协议栈相同，物理层与线束要求不同——看到「以太网」先分清说的是哪一种。

### 选择题

某车型用一条百兆（100 Mbit/s）以太网链路连接环视摄像头与控制器。现在要把前视 800 万像素摄像头的未压缩原始图像也接到这条链路上。下面哪个判断是对的？

- A. 可以，以太网是「可扩展总线」，往同一条线上再挂一个节点就行
- B. 不行：以太网是点到点独占链路，加节点要靠交换机端口；且未压缩原始数据量在 Gbit/s 量级，100 Mbit/s 装不下——要么升到千兆档，要么在源头压缩
- C. 不行，因为以太网不支持交换机，一台设备只能对一台设备

答案: B

解析: 以太网的链路是点到点、全双工、独占的，扩展靠交换机端口，不能像 CAN 那样在一条线上直接挂节点——A 错在这里，C 也恰好错在把「点到点」理解成「不能有交换机」。带宽上，按 800 万像素、每像素 12 位、30 帧每秒的未压缩口径估算，单路码率约 2.9 Gbit/s，远超 100 Mbit/s（该数值为按像素、位深、帧率假设折算的示意口径，不是产品实测）；这也解释了为什么早年车上以太网摄像头普遍先在模块内压缩再传。

### 告诉 AI

请解释车载以太网时，先说清它和 CAN 是两套通信模型：CAN 是共享总线、报文广播、按报文 ID 的优先级决定发送顺序、事件触发；以太网是交换式点到点、链路独占，默认尽力而为，靠时间敏感网络（TSN）的统一时钟与时刻表获得确定性——不要写成「更快的 CAN」。讲清它的三类岗位（感知数据链路、整车骨干、诊断与刷写）与架构代价（交换机、服务化中间件、测试与安全的功课）；提到诊断只说 DoIP 是跑在 IP 上的诊断传输协议即可，诊断服务与 OBD 归另一话题。凡涉及带宽换算（如未压缩视频码率）要写明像素、位深、帧率的假设前提并声明是示意口径，不是产品实测；速率档位只作量级交代（百兆、千兆），不展开 PHY 标准、线长与信道指标；TSN 只讲「时钟＋时刻表」的概念与落地门槛，不展开子标准谱系。查不到权威出处的直接写「未公开」，不要用行业平均值补位；不预测总线路线胜负、不写投资建议。

### 接下来学什么

- [[lin-flexray]] —— 下一站：低速的 LIN 与有确定性的 FlexRay 各自管什么
- [[can-bus]] —— 回看：共享总线那一套仲裁与调度机制
- [[zonal-architecture]] —— 延伸：区域架构里以太网骨干处在什么位置

### 来源

- PEAK-System《100BASE-T1 and 1000BASE-T1: What Engineers Need to Know About Automotive Ethernet》（技术资料；100BASE-T1 对应 IEEE 802.3bw-2015、1000BASE-T1 对应 IEEE 802.3bp-2016，均为单对双绞线全双工点到点，A 型车用链路约 15 m、1000BASE-T1 另有约 40 m 的 B 型链路，任何分支都需要交换机；千兆档对插入损耗、回波损耗、模式转换更敏感、通常需屏蔽双绞线；100BASE-T1 已成为摄像头、信息娱乐与 DoIP 诊断的默认链路，10BASE-T1S 以多节点方式替代传统 CAN 段）：https://www.peak-system.com/know-how/blog/100base-t1-and-1000base-t1-what-engineers-need-to-know/
- ODVA 2017 会议资料《PoE, PoE++, PoDL – Enhancements to IEEE 802.3》（2017；IEEE 802.3bp 1000BASE-T1 于 2016 年 6 月发布、Type A 车用 15 m / Type B 工业 40 m；IEEE 802.3bw 100BASE-T1 于 2015 年 10 月发布、链路最长约 15 m；IEEE 802.3cg 10BASE-T1S 针对 10 Mbit/s）：https://www.odva.org/wp-content/uploads/2021/09/2017-ODVA-Conference_Woodman_Lounsbury_-Enhancements_to_IEEE_802.3_FINAL.pdf
- Ethernet Alliance《Ethernet ecosystem driven by applications, not speed alone》（2017-01-04；IEEE 802.3bw-2015 100BASE-T1 与 IEEE 802.3bp-2016 1000BASE-T1 均为单对双绞线上的车载／工业以太网）：https://ethernetalliance.org/blog/2017/01/04/ethernet-ecosystem-driven-by-applications-not-speed-alone/
- 人民网财经转载日经技术在线《宝马的车载以太网战略：力争实现 1 Gbit/秒的传输速度》（2013-08-14；宝马 2013 年 9 月上市的新款 X5 在环视摄像头与 ECU 之间采用 BroadR-Reach、以一对非屏蔽双绞线实现 100 Mbit/s；摄像头模块内以 H.264 编码，因主规格延迟较长只使用基本规格的 I 帧；采用以太网的初始动因是省下 LVDS 的屏蔽线缆成本）：https://finance.people.com.cn/BIG5/n/2013/0814/c348883-22558666.html
- Wevolver《Automotive Ethernet Provides an Optimum Data Network》（原载 Mouser / Microchip 电子杂志；100BASE-T1 于 2013 年首次出现在量产车上、2015 年标准化，1000BASE-T1 于 2016 年定义，10 Mbit/s 的 IEEE 802.3cg 与 2.5/5/10 Gbit/s 的 IEEE 802.3ch 分别于 2019、2020 年发布）：https://www.wevolver.com/article/automotive-ethernet-provides-an-optimum-data-network
- CS Topics 词条《IEEE 802.1Qbv (Scheduled Traffic)》（IEEE 802.1Qbv 作为 IEEE 802.1Q 的修订于 2015 年发布，定义时间感知整形器 TAS 与门控列表 GCL；同步由 IEEE 802.1AS gPTP 提供、亚微秒级；IEEE 802.1 TSN 任务组 2012 年自 AVB 任务组改组而来）：https://cstopics.com/encyclopedia/networking/emerging-network-paradigms/time-sensitive-networking/ieee-802-1qbv-scheduled-traffic
- 《基于 TSN 的新一代车载以太网架构技术与汽车应用实践》（转载技术文；802.1Qbv 以门控列表 GCL 管控各队列开关时间窗、保护带最大约 1500 字节对应约 12.5 μs，802.1Qbu 将帧分为可抢占帧与快速帧实现抢占，802.1CB 依托交换机硬件做帧复制与去重；802.1AS-2020 新增时钟与传输路径冗余）：https://zone.ci/secarticles/wx/578418.html
- 华海科技《DoIP（车载以太网诊断协议栈）》（DoIP 遵循 ISO 13400，规定传输层、网络层、数据链路层与物理层；UDP 发现端口与 TCP 数据端口均为 13400，报文长度字段 4 字节；DoIP 只承载诊断报文，诊断服务本体仍由 UDS 规定）：http://www.ecucoder.com/plus/view.php?aid=577
