## 005. 补能与热管理

- id: `charging-thermal`
- 主题: `t7`
- 英文名: Charging & Thermal

### 你可能会说

> 充电和热管理为什么总放在一起讲？

### 是什么

补能解决「电怎么进来」，热管理解决「热怎么排出去」——两者共用冷却回路与整车能量调度，所以必须合在一起看。

### 详解

- 这是一条主题导言，不是技术词条：只说明这一块讲什么、现在什么状态。把这两件事放进同一个主题，是因为它们在工程上共用同一套流道、油液与控制器。
- 目前状态（2026-10-03）：一批共 12 条已全部上线，本主题收官。

### 先知道

- 无

### 别名

补能、热管理

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：左侧电网与充电桩经充电支路把功率送进右侧动力电池，支路上立着一道紫色虚线门标注温度窗口；动力电池下方是热管理，二者之间用橙色双向箭头表示产热与调温；电池温度落在窗口内功率才放行，离开窗口功率受限。"><defs><marker id="mk-charging-thermal-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-charging-thermal-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-charging-thermal-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-charging-thermal-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-charging-thermal-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-charging-thermal-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="14" y="32" width="88" height="48" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="58" y="60.55" text-anchor="middle" fill="var(--text-2)">电网·充电桩</text><line x1="104" y1="56" x2="206" y2="56" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-charging-thermal-b)"/><text x="150" y="46" text-anchor="middle" fill="var(--brand)">充电功率</text><line x1="196" y1="22" x2="196" y2="44" stroke="var(--purple)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="196" y1="68" x2="196" y2="90" stroke="var(--purple)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="190" y1="44" x2="202" y2="44" stroke="var(--purple)" stroke-width="1.4"/><line x1="190" y1="68" x2="202" y2="68" stroke="var(--purple)" stroke-width="1.4"/><text x="196" y="14" text-anchor="middle" fill="var(--purple)">温度窗口</text><rect x="210" y="24" width="96" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="258" y="60.55" text-anchor="middle" fill="var(--text-2)">动力电池</text><rect x="210" y="140" width="96" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="258" y="166.55" text-anchor="middle" fill="var(--text-2)">热管理</text><line x1="238" y1="88" x2="238" y2="138" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-charging-thermal-o)"/><line x1="278" y1="138" x2="278" y2="90" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-charging-thermal-o)"/><line x1="311" y1="113" x2="278" y2="113" stroke="var(--text-3)" stroke-width="1"/><text x="345" y="113" text-anchor="middle" fill="var(--orange)">产热·调温</text></g></svg>
```

### 一句话

充电产热、热管理把电池拉回温度窗口，而窗口反过来限住充电功率——两者共用一套回路，必须一起看。


### 演示注解


图注：流程视图——充电产热，热管理把电池拉回窗口，窗口再限制功率。

示意图：这张图只画三条关系——充电链路（电网与充电桩→动力电池）、热管理回路（产热与调温，双向）、以及充电支路上那道「温度窗口」门，不画冷却液管路、水泵、PTC 或热泵等具体部件，也不画与电池共用同一回路的 OBC、电驱与座舱这几位热用户。窗口是示意说法：电池可接受的充放电能力随温度收窄，低温要先预热、高温要降额，「窗口」不是一条绝对恒定的温度线。实际充电功率也不只由窗口决定——桩能给的、车端能接受的取最小值，窗口只代表温度这一项约束；充电降额时先读电池进水温度与 OBC 冷却液温度，而不是先换桩。

### 正文分点

#### 这一块讲什么

已上线一批共 12 条（2026-10-03）：交流慢充与车载充电机 → 直流快充 → 充电接口与协议 → 充电曲线与倍率 → 超充与兆瓦级闪充 → 换电 → V2G 与 V2L 车网互动（车与电网、车与用电设备之间的双向送电）→ 整车热管理 → 热泵与座舱制热 → 热管理的耦合与借热 → 低温与冬季续航 → 整车热安全与热失控防护——前半是「电怎么进来」：先分慢充与快充（整流在哪一侧），再讲接口与上电序、充电曲线与倍率口径、超充与兆瓦级的电网账，最后收在两种非常规补法（换电、车网互动）；后半是「热怎么排出去」：整车回路的调度与合管收益 → 制热手段（PTC 直接电加热与热泵）→ 余热的耦合与借热 → 冬季续航的总账 → 整车热安全与热失控防护。

#### 本主题的关键数字与标准地基

读这一块，先记住四个「量级」和四层「标准地基」，后面每张卡都是它们的展开。第一个量级是功率：家用交流慢充常见 3.3kW、7kW、11kW，公共直流快充常见 60kW 到 250kW，超充把单枪推到 480kW 以上，兆瓦级则到 1000kW 量级——同一辆车在不同桩上的速度差，通常不是车变了，而是桩这一侧的天花板变了。第二个量级是电压：乘用车正从 400V 平台走向 800V 平台，同样电流下功率翻倍、同样功率下电流减半，代价是桩与车的电压窗口必须对得上。第三个量级是温度：电池的可用充放电能力随温度明显收窄，低温要预热、高温要降额，热管理因此不是「舒适性配置」，而是补能速度的前置条件。第四个量级是时间：一次 10%–80% 的直流补能通常按分钟计，而交流慢充按小时计，两者的差别来自整流位置，不来自电网强弱。

标准地基按「接口—系统—通信—安全」四层看：GB/T 20234.1-2023《电动汽车传导充电用连接装置 第1部分：通用要求》管连接装置的通用要求与试验；GB/T 18487.1-2023《电动汽车传导充电系统 第1部分：通用要求》管传导充电系统的控制导引、连接时序与安全要求，交流的 CP 占空比与最大电流映射就在它的附录里；GB/T 27930-2023《电动汽车非车载传导式充电机与电池管理系统之间的通信协议》管直流充电时桩与 BMS 的 CAN 报文协商；GB 38031-2025《电动汽车用动力蓄电池安全要求》则从电池侧规定热扩散、过温等安全底线。热管理这一半没有一张对应的「热管理通用标准」，它的要求分散在电池安全、整车与零部件企业标准里，所以本主题讲热管理时更依赖「现象→判据」而不是背条文。四层标准各管一段，引用时要把编号、年份、名称三者对齐；年份拿不准时只写编号与名称，条款细节以标准正文为准。

#### 常见误判与失效判据

这一块最常见的误判有三个。第一个是把「桩的功率」当成「车的充电速度」：桩标称 120kW、车只跑到 60kW，不一定是桩虚标，而是车端电压平台、枪线载流或电池当前倍率先到顶，判据是先看电池温度与 SOC 区间，再看桩的铭牌输出，最后才怀疑设备。第二个是把「热管理」当成只服务座舱：整车热管理要同时管电池、电驱、OBC 与座舱，任何一路的冷却液温度或流量异常都会反过来限制补能功率，判据是充电降额时先读电池进水温度与 OBC 冷却液温度，而不是先换桩。第三个是把「充电中断」都归为桩的问题：枪口温升过高、绝缘监测报警、BMS 请求电流为零，都会让桩主动停输出，判据是看桩的故障码与车端仪表提示是否同时出现。

一个具体的失效现象与现场判据：交流慢充满功率运行一段时间后，枪头或插座发烫、塑料件变色，甚至闻到焦糊味。现场判据是「同样环境温度下，满功率运行 30 分钟后枪口温升明显高于同型号正常枪」——端子接触电阻变大是常见原因，温升限值按设备铭牌与 GB/T 20234.1 的温升试验口径执行，具体以标准正文与产品规格为准。处置是立即降功率或停充，检查插座簧片是否松动、端子压接是否氧化，换枪复测；预防则是在安装时按规定扭矩压接、定期做插拔寿命与温升点检。热管理侧的对应失效是冷却液流量不足或水泵故障：现象是快充功率提前降额、电池温差拉大，判据是冷却液进出口温差与流量偏离正常区间，处置是检查水泵、管路与冷却液液位。

### 接下来学什么

- [[ac-charging]] —— 本主题第一条：交流慢充与车载充电机，从这里开始
- [[oil-cooled-motor]] —— 回看：电机这一头的散热
- [[start-here]] —— 图鉴总览：三层九主题与当前覆盖情况
