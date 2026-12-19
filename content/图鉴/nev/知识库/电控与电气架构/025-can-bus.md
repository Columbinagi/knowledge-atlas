## 025. CAN 总线

- id: `can-bus`
- 分类: `c22`
- 英文名: CAN Bus

### 你可能会说

> 「车上几十个控制器，是怎么互相说话的？都挂在同一对双绞线上，同时开口不会撞车吗——听说 CAN 已经四十年了，今天的车还用不用它？」

### 是什么

CAN（Controller Area Network，控制器局域网络）是一条共享总线加上一套让所有节点都能平等开口、又不会把话说乱的规则：报文以广播方式发出、任何节点都能发；多个节点同时开口时按报文 ID 分出先后，ID 数值小的先走，输的一方自动退让、等总线空闲再重试，赢的那一帧一个比特都不丢——它是车载控制报文的基线网络。

### 详解

- 广播式与整车岗位：总线上没有批准谁发言的主机，任何节点只要总线空闲就能立刻开口；发出的报文所有节点都收得到，各自按 ID 判断要不要用——「谁发、谁收」由报文 ID 决定，而不是由接线决定。几十个控制器靠这一条共享同一对线，控制报文的整车基线就铺在这里。

- ID 优先级的系统意义：报文 ID 不只是身份标签，更是优先级——数值越小、越急；涉及安全与动力响应的报文拿小 ID、舒适类拿大 ID，优先级写进报文本身，不必在任何软件里排队，挂上总线的节点都自动遵守同一套次序。

- 速率与子网分工：速率与线长互锁（速率越高、可用线长越短），一条总线服务不了全车——动力与底盘走 500 kbit/s 档、车身件走更低速档、子网之间由网关转发，这是「一台车有好几路 CAN」的由来；CAN FD 与 CAN XL 两代新帧格式沿载荷与数据段速率往上长，三代并存分工。

- 边界：本卡不展开逐位仲裁的电气过程、物理层测量与 Bus-Off 恢复时序，机制细节属工程侧另行深究；车载以太网那条带宽路线归 [[automotive-ethernet]]，LIN 与 FlexRay 这两档归 [[lin-flexray]]，线束与连接器归 [[wiring-harness]]，扭矩指令链对时延的要求归 [[torque-request]]。

### 先知道

- 电子电气架构（见 [[eea-system]]）
- 域控制器（见 [[domain-controller]]）
- 整车控制器 VCU（见 [[vcu]]）

### 别名

CAN、控制器局域网络、CAN 总线通信、车载 CAN、CAN 网络

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：CAN 总线拓扑——一条差分双绞线（CAN_H 与 CAN_L）作干线，两端各接一只 120Ω 终端电阻，三个控制器节点用短接线挂接在干线上，无主从、任何节点都能在总线空闲时开口。"><defs><marker id="mk-can-bus-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-can-bus-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-can-bus-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-can-bus-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-can-bus-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-can-bus-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="63" y="52" width="84" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="105" y="72.55" text-anchor="middle" fill="var(--text-2)">整车控制器</text><rect x="158" y="52" width="84" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="72.55" text-anchor="middle" fill="var(--text-2)">电机控制器</text><rect x="253" y="52" width="84" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="295" y="72.55" text-anchor="middle" fill="var(--text-2)">电池管理系统</text><line x1="52" y1="114" x2="348" y2="114" stroke="var(--brand)" stroke-width="2"/><line x1="52" y1="134" x2="348" y2="134" stroke="var(--brand)" stroke-width="2"/><rect x="38" y="108" width="14" height="32" rx="1.5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><rect x="348" y="108" width="14" height="32" rx="1.5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><line x1="105" y1="84" x2="105" y2="134" stroke="var(--brand)" stroke-width="1.6"/><circle cx="105" cy="114" r="2.6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><circle cx="105" cy="134" r="2.6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><line x1="200" y1="84" x2="200" y2="134" stroke="var(--brand)" stroke-width="1.6"/><circle cx="200" cy="114" r="2.6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><circle cx="200" cy="134" r="2.6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><line x1="295" y1="84" x2="295" y2="134" stroke="var(--brand)" stroke-width="1.6"/><circle cx="295" cy="114" r="2.6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><circle cx="295" cy="134" r="2.6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="45" y="162" text-anchor="middle" fill="var(--text-2)">120Ω</text><text x="355" y="162" text-anchor="middle" fill="var(--text-2)">120Ω</text><text x="200" y="182" text-anchor="middle" fill="var(--text-3)">CAN_H / CAN_L 差分双绞线</text></g></svg>
```

### 一句话

CAN 能活四十年，不是因为它快，而是因为它把「谁先说话」这件事解决在了物理层——任何节点都能开口、开口不丢帧、出错当场作废、坏节点自己下线，成本还低；它守的是控制报文这条基线，并且还在以 CAN FD、CAN XL 的形式往上长。

### 演示注解


图注：流程视图——一条干线挂三个节点，两端各接一只 120Ω。

示意图：只画总线拓扑这一件事——一条差分双绞线作干线，两端各一只 120Ω 终端电阻抑制信号反射，三个示例控制器用短接线挂接在干线上，无主从、任何节点都能在总线空闲时开口。图中只取代表：实车挂几个节点、分成几条子网由整车的网络设计决定，示例中的 VCU、MCU、BMS 在实车上通常不在同一条子网；线缆长度与线束走向以各厂网络规范为准。

旧图撤下：原图上半格的逐位仲裁不再单独画——多个节点同时开口时按报文 ID 比大小、ID 数值小者胜出，输的一方立即退让并在总线空闲后自动重试、赢的一帧一个比特都不丢。旧图只画了示意位序，不代表具体报文的 ID 数值，这条规则以正文分点为准。

原有说明保留：速率与线长的对应关系是 CiA DS-102 的推荐值，实车取值以各厂的网络规范为准。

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

#### 谁能先说话：优先级写进报文里，而不是排队在软件里

要理解 CAN 解决的是什么问题，先看两种做法的差别。共享以太网用「先听后发、撞了都停、各自随机等一段时间再试」——冲突本身是损耗，撞得越多、总线越忙，实际吞吐越低。CAN 让胜负在开口的一瞬就分出来：多个节点同时发送时，报文 ID 数值小的一方把这一帧从头到尾发完、一个比特都不丢；争不过的一方立刻闭嘴、转为接收，等总线空闲后再自动重试——没有随机退避，也没有全网重发。

这个机制的整车意义比机制本身更重要：既然胜负由报文 ID 决定，ID 就不只是「这是哪条报文」，而是「这条报文有多急」。整车网络设计因此把 ID 的数值空间当成一张优先级表来分配——涉及安全与动力响应的报文拿小 ID，舒适类报文拿大 ID；优先级不必在任何软件里排队，因为它已经写进报文本身，挂上总线的每个节点都自动遵守同一套次序。这也是「无主从」的真正价值：网络上没有批准发言的主机，新增一个节点不用改任何别家的软件，只要它的报文 ID 排进了这张表。

代价也随之而来。仲裁给的是「优先级高的先发」，不是「某条报文最坏多久一定发出去」——总线繁忙时，低优先级报文可能被反复推迟，推迟多久取决于当时谁在竞争；有硬性时延上限的场景要的正是后者，这条边界读网络设计时必须心中有数（哪些场景因此不走 CAN，见后面「不够用在哪」一节）。读通信矩阵（DBC）时，ID 那一列要当优先级列来读：数值怎么分布，就是整车把「急」字排在哪里的直接证据。

#### 速率分档：1 Mbit/s 从哪来，三代各往哪长

经典 CAN 的速率上限写得很早也很硬：1993 年 11 月发布的 ISO 11898 同时标准化了 CAN 协议与一层速率最高 1 Mbit/s 的物理层（CiA 官方技术史）。与之配套的工程口径是 CiA 的 DS-102 推荐位定时与总线长度表——1 Mbit/s 约 25 m、500 kbit/s 约 100 m、250 kbit/s 约 250 m、125 kbit/s 约 500 m：速率越高、一个比特时间越短，信号在整条线上跑一个来回的延时就越必须容进一位时间里，速率因此与线长互锁——这不是取舍的结果，而是机制的硬约束。整车由此形成分网惯例：动力与底盘这类对实时性要求高的子网取 500 kbit/s 档，车身件取 125–250 kbit/s 档，子网之间靠网关转发（行业技术资料口径，2026 年；子网划分与档位随各厂设计不同，非标准强制）。「一台车有好几路 CAN」由此而来——不是布线不方便，是速率与线长互锁之后，一条总线本来就服务不了全车。

第一次真正的分档提速发生在 2012 年：Bosch 发布 CAN FD（CAN with Flexible Data-Rate），思路是不动仲裁、只动数据——仲裁段仍按经典速率走，数据段切到更高速率，载荷从 8 字节扩到最多 64 字节；2015 年 12 月，ISO 11898-1 第 2 版把 CAN FD 帧格式纳入标准。数据段速率上限不是 ISO 的统一规定数字——标准原文只写「允许高于 1 Mbit/s」，实际上限由物理层与收发器决定——引用具体档位时要注明出处与配置。第三代是 CAN XL：2018 年底由 CiA 启动（由大众提出），2024 年 5 月随 ISO 11898-1 第 3 版纳入标准；CiA 的官方口径是载荷 1 至 2048 字节、数据段速率可配置至最高 20 Mbit/s，并把仲裁用的优先级 ID 与内容寻址字段分开——前者继续决定谁先说话，后者负责「这条报文是什么」，还给 CAN XL 留了封装以太网帧、承载 IP 包的能力。

截至 2026 年 10 月，三代在整车上并存：CAN 2.0 守着存量控制网络，CAN FD 用于新平台的数据量较大的控制与刷写，CAN XL 面向骨干与次骨干网络，量产装车规模相对仍小。对读整车网络设计的人来说，分清三代的意义不在参数表，而在「这张图上哪段网用的是哪一代、为什么」——存量、增量与骨干三条线，正好对应三代各自的岗位。

#### 为什么它能占位四十年

时间线本身说明了问题：Bosch 1983 年启动研发，1986 年 2 月在底特律 SAE 大会上公开，1987 年 Intel 交付第一颗 CAN 控制器芯片 82526、飞利浦随后推出 82C200，1993 年进入 ISO 11898，之后四十年几乎没有被替代（CiA 官方技术史）。有意思的是，Bosch 工程师当初的目标并不是省线束——按 CiA 的记录，减少线束只是副产品，驱动力是「给整车增加新功能」，这解释了 CAN 的报文为什么以「内容」而不是「收发双方的节点地址」来标识：同一帧可以让任意多个节点各取所需，功能叠加不需要重新布线。

它能长期占位，是几件事同时成立的结果。成本低：CAN 控制器与收发器被集成进几乎所有的车用 MCU，新增一个节点只多一颗便宜芯片与一段双绞线，不需要交换机和协议栈。物理层皮实：差分传输把共模噪声减掉，端接与位定时规则足够简单，整车电磁环境里长期可验证。容错闭环完整：校验、应答与错误处置构成「错误当场作废、坏节点自动隔离」的闭环，单点故障不会长期拖垮全网——这在安全相关系统里是被反复验证过的价值（错误账目怎么记、隔离下线的时序怎么走，属工程侧机制，本卡不展开）。生态最厚：DBC 报文数据库（由 Vector Informatik 于 1990 年代开发，现为整车 CAN 网络描述的事实标准）让几十家供应商的 ECU 能对齐同一张通信矩阵，CANoe／CANalyzer 一类工具链、示波器与总线分析仪、以及整车厂的诊断设备与法规（法规要求的 OBD-II 诊断口就有 CAN_H／CAN_L 这一路）全都建在它上面。换网络的成本因此不只在硬件，还在整条工具与流程链上——这是它比技术参数更难被替换的原因，也是「每一步代际演进都发生在 CAN 家族内部」的深层解释：家族内升级保得住生态，换协议保不住。

#### 不够用在哪：三条，分别交给后面三张卡

第一条是带宽。摄像头与激光雷达的原始数据量是控制报文的好几个数量级，经典 CAN 每帧 8 字节、CAN FD 每帧 64 字节，即便按最高档跑，也接不住这类数据流——这不是调参能补的差距，是物理层量级上的差距，由 [[automotive-ethernet]] 承接。第二条是确定性。仲裁给的是「优先级高的先发」，不是「某条报文最坏多久一定发出去」；总线繁忙时低优先级报文会被反复推迟，且推迟多久取决于当时谁在竞争。线控底盘一类有硬性时延上限的场景，需要的正是后者，这也是 FlexRay 这类时间触发网络被引入的原因（归 [[lin-flexray]]）。第三条是拓扑。共享总线要求所有节点串在同一条线上、共同分担总线负载，而按位置分区的新架构希望每个区域就近接线、就近收敛——总线的形状与分区架构的形状本就不匹配，这条线由架构演进本身承接（见 [[eea-evolution]]）。

值得留意的是，这三条并没有让 CAN 退场。当前的主流做法是分层：高带宽的数据走以太网、硬实时的走时间触发网络或专用链路，其余大量控制报文与诊断报文仍留在 CAN／CAN FD 上——CAN 从「全车唯一的网」变成「分工里的一层」，而不是被替换掉。至于总线省下来的那部分复杂度最终落在哪，则是线束与连接器那一层的故事（见 [[wiring-harness]]）。

#### 失效现场：一个节点「从总线上消失」时怎么判

实车最常见的失效不是整条总线瘫痪，而是某个节点彻底静默：仪表报某控制器通信故障，诊断仪读不到它，网关里这条报文的所有信号都不再更新；但该控制器的本地功能可能还在工作（供电正常、指示灯亮），所以「没反应」不等于「控制器坏了」——节点可能只是被自己的错误管理机制隔离下了线。

判据按从软到硬的顺序排，逐层排除比一上来拆线束快：

- 先读 DTC：网关或整车控制器里记的应是通信丢失类 U 码（如 U0100 一类「与某控制器失去通信」），而不是该节点自身的传感器／执行器故障码——前者指向总线或节点离线，后者指向节点内部的测量与控制问题，两者指向的层级不同。
- 再看总线统计：CAN 分析仪上该节点一帧不发、其他节点的错误帧计数上升、它自己的错误账目已经罚满，可判为 bus-off（被隔离下线）；若只有偶发错误帧而没有到隔离那一步，则更可能是干扰或终端问题。错误账目怎么记、隔离后何时放它回来，属工程侧机制；判读只需要知道「账满即隔离」这一层。
- 再落到物理通道：终端、短路与线束压接的问题都住这一层——具体量测手段（断电测电阻、上电看电平与波形）是工程排障的事；判断上只需要知道，这一层的问题换节点解决不了，换线束段或修终端才解决。
- 最后查供电与唤醒：KL30 常电、KL15 唤醒与搭铁若缺失，节点同样不会上总线——现象与被隔离相似，但 DTC 与总线统计对不上，可据此分开。

处置：先断电重启（被隔离的节点要重新初始化才恢复），读并清 DTC 后复现一次；再按四层依次排除——DTC 层确认是不是只有通信丢失，总线层确认是不是被隔离，物理层确认终端、短路与压接，供电层确认常电、唤醒与搭铁。若同一节点反复离线，重点查它的软件发送周期、供电纹波与收发器，而不是先换整条线束。

预防：终端电阻按总线两端各一只布置、分支线尽量短；通信矩阵给安全关键报文留足优先级与发送周期余量、把总线负载率压在合理区间；接插件压接与屏蔽接地按线束规范施工。这三件事都比事后换控制器便宜。

### 使用场景

**什么时候用**

- 看整车网络拓扑图或通信矩阵（DBC）时，用它理解「为什么一条总线能挂这么多 ECU」「为什么报文的 ID 要提前分配」

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>通信矩阵里一堆 ID</span><span class="mk-tag blue">ID 兼作优先级</span></div><div class="mk-row between"><span class="mk-tag gray">读法</span><span class="mk-tag gray">数值越小 · 越急</span></div></div>
```

- 排查「某个 ECU 突然从总线上消失」时，用它想到 bus-off：节点可能不是死机，而是被自己的错误管理机制隔离下了线，本地功能多半还活着

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>某 ECU 完全静默</span><span class="mk-tag orange">先怀疑 bus-off</span></div><div class="mk-row between"><span class="mk-tag gray">错误账目罚满</span><span class="mk-tag gray">节点自己摘掉输出</span></div></div>
```

- 看到「这台车有几路 CAN、哪路走多快」时，用它理解分网逻辑：速率与线长互锁，一条总线服务不了全车

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>动力 500 kbit/s</span><span class="mk-tag blue">实时要求高</span></div><div class="mk-row between"><span>车身 125–250 kbit/s</span><span class="mk-tag gray">网关转发互通</span></div></div>
```

**什么时候不用**

- 不要拿 CAN 去解释摄像头、激光雷达的数据回传：量级差在这儿摆着，那是以太网的地盘

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>摄像头原始数据走 CAN</span><span class="mk-tag red">量级不够</span></div><div class="mk-row between"><span class="mk-tag gray">该走的</span><span class="mk-tag gray">车载以太网</span></div></div>
```

- 不要把「CAN 有优先级仲裁」读成实时性好：它保证的是先后顺序，不是最坏时延

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">优先级高 = 时延一定有保证</span><span>两回事</span></div><div class="mk-row between"><span class="mk-tag gray">仲裁给</span><span class="mk-tag gray">顺序保证 · 非时延保证</span></div></div>
```

- 不要用「CAN 只能 8 字节、只有 1 Mbit/s」的旧印象去看新平台：帧格式已经走过两代

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">CAN 就是 8 字节 / 1 Mbit/s</span><span>停在 CAN 2.0</span></div><div class="mk-row between"><span class="mk-tag gray">还有</span><span class="mk-tag gray">CAN FD · CAN XL</span></div></div>
```

### 容易混淆

- vs **车载以太网**：CAN 是控制报文的基线——广播式、按 ID 仲裁、速率以 kbit/s 计；车载以太网是数据骨干——点对点交换、带宽以百兆千兆计。两者是分工关系，不是「更快的 CAN」（见 [[automotive-ethernet]]）。
- vs **LIN 与 FlexRay**：LIN 单线、主从、几十 kbit/s，管车身低成本小件；FlexRay 面向高实时与冗余，用于线控底盘一类场景；CAN 处在两者之间的档位，覆盖面最宽（见 [[lin-flexray]]）。
- vs **CAN 2.0、CAN FD、CAN XL 三代**：三者是同一家族的三代帧格式，共享同一套仲裁与错误管理规则，仲裁段都按经典速率跑；对读整车网络的人，更要紧的是三代的车上分工——CAN 2.0 守存量控制网络、CAN FD 用于新平台数据量较大的控制与刷写、CAN XL 面向骨干与次骨干。见到「CAN」先问是哪一代、在哪条子网上。
- vs **CAN 与 UDS 诊断**：CAN 只提供到数据链路层的运输能力，诊断报文的格式与服务流程由 UDS（Unified Diagnostic Services，统一诊断服务，ISO 14229）规定，两者是「路」与「货」的关系（见 [[diagnostics-uds]]）。

### 选择题

一条 CAN 总线上，A、B 两个节点几乎同时开始发送，A 的报文 ID 数值比 B 小。下面哪个说法是对的？

- A. 两个节点都会把报文发完，由接收方按到达的先后把两段数据拼起来
- B. ID 数值小的 A 先走：B 发现争不过就立即退让、等总线空闲再自动重试，A 的那一帧完整发出、一个比特都不丢
- C. 两个报文会在总线上叠加而同时损坏，A、B 都必须各自随机等待一段时间后重发

答案: B

解析: CAN 的仲裁是「无损」的：多个节点同时开口时按报文 ID 比大小，ID 数值越小、优先级越高；争不过的一方在发送中就让出总线、转为接收，等总线空闲后再自动重试，赢的那一帧从头到尾完整发出、不需要重发，也不需要随机等待。选项 A 错在 CAN 的帧不会被拆开拼接；选项 C 描述的正是 CAN 刻意避开的机制。

### 告诉 AI

请解释 CAN 总线时，把它当作整车网络分工里的一层来讲，而不是一张参数表：先说清无主从与广播式——任何节点都能在总线空闲时开口、所有节点都收到，几十个控制器因此能共享同一对线；再讲透 ID 的双重身份——它既标识报文、又按数值大小充当优先级，安全与动力类报文拿小 ID、优先级写进报文本身而不用软件排队，同时点明它给的是优先级保证、不是最坏时延保证；然后按代际讲演进并逐条注明出处与时间：经典 CAN 最高 1 Mbit/s 来自 1993 年 11 月的 ISO 11898，速率与线长的对应关系来自 CiA DS-102 推荐值；CAN FD 由 Bosch 于 2012 年发布、2015 年 12 月纳入 ISO 11898-1 第 2 版，仲裁段不变、数据段提速、载荷扩到最多 64 字节，其数据段上限不是 ISO 的统一规定数字，请说明「ISO 原文只写高于 1 Mbit/s、实际上限由物理层与收发器决定」；CAN XL 于 2024 年 5 月随 ISO 11898-1 第 3 版纳入标准，载荷 1–2048 字节、数据段速率可配置至 20 Mbit/s。请给出三代的整车分工（存量控制网络、新平台控制与刷写、骨干与次骨干）。请说明边界：逐位仲裁的电气过程、物理层测量与 Bus-Off 恢复时序不在本卡展开，属工程机制细节，需要时请读者另行深究。不预测各路网络的胜负、不写投资建议；查不到权威出处的数字直接写「未公开」，不要用行业平均值补位。

### 接下来学什么

- [[automotive-ethernet]] —— 下一站：CAN 不够用的第一条（带宽）由谁接
- [[lin-flexray]] —— 速率与实时性的另外两档：LIN 与 FlexRay 各管什么
- [[wiring-harness]] —— 总线省下来的复杂度，最终落在线束上的是什么

### 来源

- CiA《History of CAN technology》官方技术史（1983 年 Uwe Kiencke 在 Bosch 启动研发、1986 年 2 月底特律 SAE 大会公开「Automotive Serial Controller Area Network」、基于非破坏性仲裁且无中央仲裁者、1987 年中 Intel 交付首颗 CAN 控制器 82526、飞利浦随后推出 82C200、1993 年 11 月发布 ISO 11898 并标准化最高 1 Mbit/s 的物理层；减少线束只是副产品；报文按内容而非节点地址标识）：https://can-cia.org/can-knowledge/history-of-can-technology
- ISO 11898-1:2015 标准页面（2015-12 发布，第 2 版；Classical CAN 帧允许最高 1 Mbit/s、载荷最多 8 字节，Flexible Data Rate 帧允许高于 1 Mbit/s 的比特率与超过 8 字节的载荷——标准未给出数据段统一上限；2024-05 撤销）：https://www.iso.org/standard/63648.html
- ISO 11898-1:2024 标准页面（2024-05 发布，第 3 版；数据链路层支持 CAN XL 帧格式、数据场最长 2048 字节）：https://www.iso.org/standard/86384.html
- CiA《CAN XL》官方页面（CiA 官方口径：载荷最长 2048 字节、数据段速率可配置至最高 20 Mbit/s；收发器分档 CAN HS 最高 1 Mbit/s、CAN FD 收发器最高 2 Mbit/s、CAN SIC 最高 8 Mbit/s、CAN SIC XL 最高 20 Mbit/s；CAN XL 产品清单最后更新 2026-03-26）：https://www.can-cia.org/canxl
- CiA DS-102《CAN physical layer》文本（1 Mbit/s 对应 25 m、500 kbit/s 100 m、250 kbit/s 250 m、125 kbit/s 500 m；1 Mbit/s 位时间 1 μs、每比特 8 个时间量子、采样点 75%；节点应支持 20 kbit/s 并尽量兼容其余推荐档位）：https://www.inp.nsk.su/~kozak/canbus/canphy.pdf
- GEMAC Fieldbus《Recommended bittiming and bus length》条款整理（转述 CiA DS-102 V2.0 的位速率—总线长度—位时间—时间量子—采样点对应表，与上条互为交叉验证，截至 2026-10 检索）：https://help.gemac-fieldbus.com/portal/en/kb/articles/recommended-bitiming-and-bus-length
- Influx Technology《CAN bus errors: how the bus finds and contains them》（错误计数规则出自 ISO 11898-1：发送出错 TEC 加 8、接收出错 REC 加 1、成功收发减 1；任一计数达 128 进入错误被动、TEC 达 256 进入 bus-off；bus-off 后需观察到 128 次 11 个连续隐性位才可重新加入）：https://www.influxtechnology.com/post/can-errors-basics
- 维基百科《CAN bus》条目（1991 年 Mercedes-Benz W140 为第一款采用 CAN 多路复用布线的量产车；Intel 1987 年推出首款 CAN 控制器芯片；bus-off 状态定义与错误计数阈值 127／255）：https://en.wikipedia.org/wiki/CAN_bus
- 《一文读懂汽车 CAN 总线 —— 从原理到故障诊断》（CSDN 技术博客，2026；整车分网口径：动力 500 kbit/s–1 Mbit/s、底盘 500 kbit/s、车身 125–250 kbit/s；两端各 120Ω 终端电阻、并联后总线差分电阻约 60Ω）：https://blog.csdn.net/weixin_73209751/article/details/161924786
- Embien《DBC File Format: Automotive CAN DBC File and Messages Guide》（DBC 由 Vector Informatik 于 1990 年代开发，现为整车 CAN 网络描述的事实标准，是多家 ECU 供应商之间的接口契约）：https://www.embien.com/automotive-insights/exploring-the-dbc-file-format-in-depth
- Elektroda《CAN Bus in Cars – How Controller Area Network Works in ECUs》（高速 CAN 500 kbit/s–1 Mbit/s 用于动力与底盘、中速 125–250 kbit/s 用于车身电子、低速容错约 40–125 kbit/s；诊断口 OBD-II 的 6／14 脚为 CAN_H／CAN_L）：https://www.elektroda.com/qa,can-bus-cars-how-it-works.html
