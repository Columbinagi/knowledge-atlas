## 005. 电控与电气架构

- id: `eea-system`
- 主题: `t6`
- 英文名: E/E Architecture

### 你可能会说

> 电控和电驱是什么关系？域控制器又是什么？

### 是什么

把「扭矩指令」这条链完整走一遍：从踏板请求，到整车控制器与域控制器，再到电驱内部的逆变器，最后落到电机——这一整套就是电控与电气架构。

### 详解

- 这是一条主题导言，不是技术词条：只说明这一块讲什么、现在什么状态。
- 目前状态（2026-10-02）：一批共 12 条已全部上线，本主题收官。

### 先知道

- 无

### 别名

电控、E/E 架构、电子电气架构

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图（自上而下）：踏板请求先到整车控制器与域控制器，再下发到电驱逆变器，最后逆变器把直流变成三相交流驱动电机——这一整条就是电控与电气架构的指令链。"><defs><marker id="mk-eea-system-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-eea-system-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-eea-system-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-eea-system-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-eea-system-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-eea-system-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="105" y="30" width="190" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="49.55" text-anchor="middle" fill="var(--text-2)">踏板请求</text><line x1="200" y1="61" x2="200" y2="73" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-eea-system-b)"/><rect x="105" y="74" width="190" height="30" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="93.55" text-anchor="middle" fill="var(--on-brand)">整车控制器与域控</text><line x1="200" y1="105" x2="200" y2="117" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-eea-system-b)"/><rect x="105" y="118" width="190" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="137.55" text-anchor="middle" fill="var(--brand)">逆变器</text><line x1="200" y1="149" x2="200" y2="161" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-eea-system-b)"/><rect x="105" y="162" width="190" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="181.55" text-anchor="middle" fill="var(--brand)">驱动电机</text></g></svg>
```

### 一句话

电控不是某一个盒子，而是一条从踏板请求到电机转矩的指令链。


### 演示注解


图注：流程视图——踏板请求沿控制器链落到电机转矩。

示意图只画指令链的主干：踏板请求先到整车控制器，再经域控制器分发给电驱逆变器，最后由逆变器把直流变成三相交流驱动电机。供电、通信与诊断三条支撑线在正文分点里展开；具体时延与周期要求以正文的标准与口径为准。

### 正文分点

#### 这一块讲什么

已上线一批共 12 条（2026-10-02）：电子电气架构演进 → 域控制器 → 中央计算与区域架构 → CAN 总线 → 车载以太网 → LIN 与 FlexRay → 线束与连接器 → 功能安全 ISO 26262 → 汽车网络安全 → 扭矩请求与仲裁 → 整车配电与电路保护 → 诊断与 OBD——先讲架构为什么必须变、按什么逻辑变（分布式 → 域控 → 中央计算加区域），再看车里究竟怎么通信（协议分档加线束），接着是功能安全与网络安全这两道闸，然后沿一条扭矩请求走完「从踏板到电机」的指令链、看电怎么分到每个负载，最后落到车怎么自己报病。

#### 本主题的关键数字与标准地基

这个主题的每张卡都绕不开三组数字，先把它们立在这里，后面各卡再展开具体条目。

- 电压分档：低压侧乘用车普遍用 12 V 系统；高压侧乘用车分 400 V 与 800 V 两档平台。电压等级直接决定高压连接器与线束的绝缘、爬电距离和防护要求——高压连接器参考 GB/T 37133-2025《电动汽车用高压连接器》，高压配电盒参考 QC/T 1174-2022《电动汽车用高压配电盒》。
- 通信分档：CAN 经典帧的数据场最多 8 字节，CAN FD 最多 64 字节；高速 CAN 的物理层依据 ISO 11898-2:2024《CAN 高速物理层》，诊断应用层依据 ISO 14229-1《统一诊断服务（UDS）》。一旦带宽需求超过这几档，就要换到车载以太网。
- 安全分级：功能安全按 ISO 26262:2018《道路车辆 功能安全》的 ASIL 等级（A、B、C、D，D 最严）逐条定级；整车信息安全按 GB 44495-2024《汽车整车信息安全技术要求》约束，软件升级按 GB 44496-2024《汽车软件升级通用技术要求》约束。这两项标准对适用车型与实施节点有明确规定，具体以标准正文与主管部门公告为准。
- 时延分档：安全相关闭环（扭矩、制动、转向）通常按毫秒级控制周期设计，通信周期常在 10 ms 量级；座舱与信息娱乐可以放宽到百毫秒级。功能越靠近执行器，对时延与确定性的要求越硬，这也是域内仍保留 CAN 与本地闭环的原因。

#### 三条阅读线索

十二条不是并列的知识点，读的时候可以沿三条线索走。第一条是「为什么变」：先看架构为什么必须从分布式走向域控与区域控制，看每一步换掉了哪一组代价（见 [[eea-evolution]]）。第二条是「怎么连」：CAN、车载以太网、LIN 与 FlexRay、线束与连接器，回答车里谁和谁说话、走什么线。第三条是「怎么兜底」：功能安全与网络安全两道闸，再加上扭矩请求与仲裁、整车配电、诊断与 OBD，回答出错时谁负责、怎么发现、怎么降级。先有这三条线，再读单个词条，才不会把「电控」当成某一个盒子。

#### 常见误判与失效判据

这个主题最容易出现的误判，是把「一个功能不工作」直接归到「那块控制器坏了」。电控系统的故障往往先在供电与通信上露头，再表现为某个功能失效；顺序反了，就会换错件。三个可现场核对的例子：

- 低压欠压引起的多故障：现象是冷车启动或大负载瞬间，仪表同时报出多个互不相干的故障，功能间歇失效、重启后自愈。判据是故障码集中在 U 开头（通信类）或大量节点同时掉线，且 12 V 蓄电池在启动瞬间跌到 9 V 以下；处置是先查蓄电池健康度、搭铁点与保险，而不是先换域控制器或传感器。预防是按标准做电源瞬态与欠压跌落试验，给关键控制器留出复位阈值余量。
- 总线通信失效的分层判断：现象是某条总线上的节点成片失联。判据是先量 CAN_H 与 CAN_L 之间的差分电压与终端电阻——两端各 120 Ω 并联后应约 60 Ω，再看是单点断线还是终端丢失；处置按「先物理层、后协议层」的顺序排查，避免一上来就刷软件；预防是分支长度与终端布置按 ISO 11898-2:2024《CAN 高速物理层》控制。
- 高压互锁（HVIL）断开：现象是整车高压不上电、仪表报高压系统故障，但动力电池本身正常。判据是读 BMS 或 VCU 的故障码指向互锁回路开路，量互锁回路通断可定位到某个高压连接器没插到位或端子退针；处置是断电后检查该连接器的锁止与端子，不要先拆电池包；预防是连接器选型与装配工艺按 GB/T 37133-2025《电动汽车用高压连接器》的锁止与防呆要求执行。

### 接下来学什么

- [[eea-evolution]] —— 本主题第一条：电子电气架构演进，从这里开始
- [[edrive-system]] —— 呼应：扭矩指令链的终点总成
- [[start-here]] —— 图鉴总览：三层九主题与当前覆盖情况
