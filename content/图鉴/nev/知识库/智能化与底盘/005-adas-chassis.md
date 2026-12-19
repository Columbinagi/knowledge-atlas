## 005. 智能化与底盘

- id: `adas-chassis`
- 主题: `t8`
- 英文名: ADAS & Chassis

### 你可能会说

> 智能驾驶和底盘为什么要合在一起看？

### 是什么

智能化决定「车怎么想」，底盘决定「车怎么动」——线控底盘是两者之间的执行接口，所以感知、决策、执行必须放在同一条链上看。

### 详解

- 这是一条主题导言，不是技术词条：只说明这一块讲什么、现在什么状态。这两块合成一个主题，是因为线控底盘的普及已经把机械联动变成了电信号联动。英文名里的 ADAS（Advanced Driver Assistance Systems）就是「高级驾驶辅助系统」的缩写，指辅助驾驶这一类功能的总称。
- 目前状态（2026-10-06）：一批共 12 条已全部上线，本主题收官。

### 先知道

- 无

### 别名

智驾、底盘、线控底盘

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：感知（看）→ 决策（想）→ 底盘域（协调）→ 线控执行（转向、制动、悬架）→ 车轮（动），说明智能化与底盘串成一条链。"><defs><marker id="mk-adas-chassis-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-adas-chassis-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-adas-chassis-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-adas-chassis-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-adas-chassis-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-adas-chassis-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="80" y="16" width="180" height="26" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="170" y="33.55" text-anchor="middle" fill="var(--brand)">感知（看）</text><line x1="170" y1="42" x2="170" y2="54" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-adas-chassis-b)"/><rect x="80" y="54" width="180" height="26" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="170" y="71.55" text-anchor="middle" fill="var(--on-brand)">决策（想）</text><line x1="170" y1="80" x2="170" y2="92" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-adas-chassis-b)"/><rect x="80" y="92" width="180" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="170" y="109.55" text-anchor="middle" fill="var(--brand)">底盘域（协调）</text><line x1="170" y1="118" x2="170" y2="130" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-adas-chassis-b)"/><rect x="80" y="130" width="180" height="26" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="170" y="147.55" text-anchor="middle" fill="var(--brand)">线控执行</text><line x1="170" y1="156" x2="170" y2="168" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-adas-chassis-b)"/><rect x="80" y="168" width="180" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="170" y="185.55" text-anchor="middle" fill="var(--text-2)">车轮（动）</text></g></svg>
```

### 一句话

这一块读的是一条链：先看车怎么想（感知与决策），再看车怎么动（线控底盘与车轮）。


### 演示注解


图注：流程视图——感知决策在上，线控执行转向制动悬架。

示意图把主题压成一条自上而下的链：上半条「车怎么想」——传感器负责看（750），算法把观测变成轨迹（755），座舱把人的意图接进这条流程（760/765）；下半条「车怎么动」——线控转向（770）与线控制动（775）是横向与纵向的两个执行口，空气悬架（780）管垂向，底盘域（785）负责三个方向的协调与仲裁，最后落到车轮。两条链在智能泊车（800）处收口：低速场景里感知与线控最容易闭环。线控把机械联动换成电信号，失效可运行靠双绕组电机、双路电源与双控制器互备；标准地基是 GB/T 40429-2021（分级）、ISO 26262-2018（功能安全）、ISO 21448:2022（预期功能安全）、GB 17675-2025（转向）与 GB 21670-2025（制动）。本主题 12 条已全部上线（2026-10-06）。

### 正文分点

#### 这一块讲什么

已上线一批共 12 条（2026-10-06）：辅助驾驶分级 → 感知硬件与传感器 → 感知与决策算法 → 智能座舱 → 车机操作系统与生态 → 线控转向 → 线控制动 → 空气悬架与主动悬架 → 底盘域与底盘控制 → 底盘调校与主观评价 → 整车 NVH → 智能泊车——前半是「车怎么想」：先分清谁负责（L0 到 L5 与 L2/L3 分水岭），再看靠什么看、怎么想（四类传感器与三代算法架构）、交互怎么建（座舱硬件与车机生态）；后半是「车怎么动」：线控执行（转向与制动）、悬架与底盘域的协调、调校与 NVH 的质感，最后收在感知加线控最容易闭环的泊车场景。

#### 两条链怎么接：感知—决策—执行的分工

这一块其实是两条链拧在一起。上半条是「车怎么想」：[[sensor-suite]]（750）负责看，[[adas-algorithm]]（755）负责把观测变成轨迹，[[smart-cockpit]]（760）与 [[cockpit-os]]（765）负责把人接进这个流程；下半条是「车怎么动」：[[steer-by-wire]]（770）与 [[brake-by-wire]]（775）是横向与纵向的两个执行口，[[air-suspension]]（780）管垂向，[[chassis-domain]]（785）负责三个方向的协调与仲裁——转向、制动、悬架的指令不能各说各话，底盘域就是那个最后拍板的地方；[[chassis-tuning]]（790）与 [[vehicle-nvh]]（795）再管手感与噪声的质感。两条链在 [[intelligent-parking]]（800）处收口：低速场景里感知与线控最容易闭环，所以它被当成一个完整的落地例子，而不是一条孤立功能。

#### 关键数字与标准地基

本主题各条卡引用的数字，口径都落在标准或明确标注的典型值上，这里把地基交代清楚。分级这一层：GB/T 40429-2021《汽车驾驶自动化分级》给出 L0–L5 六级与「设计运行范围」这组术语，是整块前半部分的坐标。功能安全这一层：ISO 26262-2018《道路车辆 功能安全》管的是电子电气系统失效之后的行为——线控底盘把转向、制动、悬架从机械联动改成电信号，任何一个环节失效都不能让车失去控制，所以线控执行器普遍按失效可运行（fail-operational）设计，用双绕组电机、双路电源与双控制器互为备份。预期功能安全这一层：ISO 21448:2022《道路车辆 预期功能安全》管的是「系统没坏、但感知与算法在特定场景下能力不足」——雨雾、逆光、异形障碍物都属于它的范围。执行侧的现行国标：转向看 GB 17675-2025《汽车转向系 基本要求》，制动看 GB 21670-2025《乘用车制动系统技术要求及试验方法》，两者都对系统的性能、失效行为与试验方法提出要求，具体限值以标准正文为准。数字的量级如下（均为典型值，随厂家与方案不同）：线控制动从控制器发出指令到建立 10 MPa 轮缸压力，常见在 100–150 ms 量级；空气悬架的车身高度调节行程常见在 ±30 mm 量级；L2 的脱手检测靠转向柱上的扭矩传感器判断手在不在盘上，触发告警的力矩阈值常见在 0.3–1 N·m 量级。

#### 常见误判与失效判据

这个主题最容易犯的误判有三个。一，把「功能数量」当「自动化等级」：分级看的是谁在监控、谁兜底，不是车上装了几个功能——这条判据在 [[adas-levels]] 里展开。二，把「线控」当「没有机械备份」：线控转向的早期量产方案保留过离合器式机械备份，新一代方案取消机械连接，改用双绕组电机、双路电源与双控制器把安全目标做到同级，两条路都能满足 GB 17675-2025 的要求，区别在成本与布置。三，把「有冗余」当「不会失效」：冗余只保证单点失效后能降级，不保证多重共模失效——同一路电源、同一套软件、同一处安装位置，都会把「两个备份」变回一个。

现场判据要落到链路上，按「现象—判据—处置」三步走：
- 现象：制动踏板行程变长、同样踏板力下减速度明显不足，仪表制动故障灯亮。判据：踏板力与减速度的关系偏离正常（线控制动的电子助力失效后退回液压备份，踏板感觉变「硬」或变「空」）。处置：加大踏板力、靠备份回路减速靠边停车，进站检查电子制动单元与备份阀；预防：按保养周期检查制动液与备份回路。
- 现象：转向突然变沉、回正变慢，仪表转向故障灯亮。判据：低速原地转向的手力骤增（助力下降的直接体感），转向比与预期不符。处置：靠冗余回路降级行驶、限速靠边；预防：检查双路供电与转向控制器故障码。
- 现象：辅助驾驶「静默退出」——横向控制消失但驾驶员没察觉。判据：方向盘回正力矩消失、车道居中图标由亮转灰、车辆开始偏离车道中心。处置：立即接管、降速；预防：把「手在盘、眼看路、图标亮」作为使用前检查，退出提示做成视觉加听觉的双通道。

### 接下来学什么

- [[adas-levels]] —— 本主题第一条：辅助驾驶分级，从这里开始
- [[pmsm]] —— 永磁同步电机：机械与 NVH 口径的一处对照
- [[start-here]] —— 图鉴总览：三层九主题与当前覆盖情况
