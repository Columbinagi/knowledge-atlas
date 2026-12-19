## 005. 三电系统总览

- id: `three-electric`
- 主题: `t2`
- 英文名: Three-Electric Overview

### 你可能会说

> 「三电」到底是哪三电？为什么要这么分？

### 是什么

三电是动力电池、电驱、电控三套系统的合称——它不是按零件分的，而是按「能量从哪来、怎么变成动力、谁来指挥」这三件事分的。

### 详解

- 这是一条主题导言，不是技术词条：只说明这一块讲什么、现在什么状态。
- 目前状态（2026-10-02）：一批共 10 条已全部上线，本主题收官。

### 先知道

- 无

### 别名

三电、三电系统

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：动力电池把化学能变成电能，电控在中间分配功率，电驱把电能变成机械能驱动车轮；三块不是三个孤立零件，而是同一条能量路径上的三段。"><defs><marker id="mk-three-electric-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-three-electric-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-three-electric-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-three-electric-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-three-electric-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-three-electric-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="92" width="88" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="60" y="118.55" text-anchor="middle" fill="var(--text-2)">动力电池</text><rect x="130" y="92" width="80" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="170" y="118.55" text-anchor="middle" fill="var(--text-2)">电控</text><rect x="236" y="92" width="88" height="44" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="280" y="118.55" text-anchor="middle" fill="var(--text-2)">电驱</text><circle cx="358" cy="114" r="22" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="358" y="119" font-size="12" text-anchor="middle" fill="var(--text-2)">车轮</text><line x1="104" y1="114" x2="128" y2="114" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-three-electric-b)"/><line x1="210" y1="114" x2="234" y2="114" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-three-electric-b)"/><line x1="324" y1="114" x2="334" y2="114" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-three-electric-b)"/><text x="60" y="156" font-size="12" text-anchor="middle" fill="var(--text-3)">化学能 ↔ 电能</text><text x="280" y="156" font-size="12" text-anchor="middle" fill="var(--text-3)">电能 ↔ 机械能</text></g></svg>
```

### 一句话

三电不是三个零件，而是同一条能量路径上的三段：电池储能、电控调度、电驱出力。


### 演示注解


图注：流程视图——电池储能、电控调度、电驱把电变成机械能。

图中只画能量路径与三块的分工，不画具体部件；电池与电驱的转换都是双向的（回收时电驱反过来发电），图中只标了驱动方向。

### 正文分点

#### 这一块讲什么

已上线一批共 10 条（2026-10-02）：三电能量流 → 电压平台 → 能量回收与制动协调 → 三电分工与指标 → 整车控制器 VCU → 插混与增程的三电 → 双电机与四驱 → 三电的温度窗口 → 高低压电气系统 → 高压安全——从「电怎么流、什么等级」讲到「谁管什么、谁来指挥」，再看动力形式与配置的两种变体，最后落到热约束、低压体系与高压安全。

#### 三个接口，三类考题

三电之所以能并成一张总览，是因为它们首尾相接、各自只负责一次转换：动力电池负责化学能 ↔ 电能，是能量的仓库；电驱负责电能 ↔ 机械能，把电变成轮上的转矩与转速；电控负责在两者之间分配与调度功率，决定「要多少、给谁、给多久」。三次转换、三个接口，每个接口都有自己的关键参数与失效方式——仓库看能量与安全（容量 kWh、电压 V、热失控），转换看效率与温升（效率 %、转矩 N·m、转速 r/min），调度看响应与一致性（响应时间 ms、SOC 估算误差）。所以本主题的十张卡不是十个孤立词条，而是沿着同一条能量路径、从不同接口切进去的十次观察。

#### 本主题的关键数字与标准地基

- 电压是这一切的分母。GB 18384-2020《电动汽车安全要求》（2020-05-12 发布、2021-01-01 实施）表 1 把车载电气系统分成两级：A 级电压直流不超过 60V、交流不超过 30V，B 级电压直流 60–1500V、交流 30–1000V。本主题讲的动力电池、驱动电机、电空调压缩机都在 B 级这一侧，12V 与 48V 小系统在 A 级那一侧。
- 绝缘是 B 级电压的入场券。同一标准对绝缘电阻给出按电压折算的限值：直流电路不低于 100 Ω/V、交流电路不低于 500 Ω/V；低于限值时，系统必须在人可能接触之前断开或报警（见 [[hv-safety]]）。
- 能量仓库的底线由 GB 38031-2025《电动汽车用动力蓄电池安全要求》兜住（2025-03-28 发布、2026-07-01 实施）：单体发生热失控后，电池包不得起火、不得爆炸。
- 转换环节的考核口径要看电机系统的标准。GB/T 18488-2024《电动汽车用驱动电机系统》用的是「峰值＋持续」双口径：乘用车（M1/N1 类，即乘用车与轻型货车）峰值工况按持续 10 秒考核、持续工况按 30 分钟考核，两个功率数不能混着比（见 [[edrive-system]]）；具体试验方法以标准正文为准。
- 术语与定义以 GB/T 19596-2017《电动汽车术语》为准（2017-10-14 发布、2018-05-01 实施）；行业口语与标准名不一致时，本图鉴先给标准名，再补一句行业叫法。
- 数量级参考（只是量级，不是标准限值）：电驱总成从电池到轮端的综合效率约 89%，制动能量回收能拿回 15%–30% 的动能，车载充电机（OBC）效率约 95%、DC-DC（直流变换器）约 94%–95%——三处损耗叠起来，才是「续航打折」的真实来源（见 [[energy-flow]]）。各来源的工况不同，引用时连口径一起看。

#### 常见误判与现场判据

- 误判一：把三电当成三个零件箱，只看容量与功率。后果是配置单很好看、体验对不上——同样 100 kWh 的包，冬天能兑现的里程可能只有六成。现场判据：同一段路、同一驾驶风格，冬季（0℃ 以下）与夏季续航差超过 20% 时，先查温度窗口与热管理策略（见 [[temp-window]]），再怀疑电池容量标注；处置是把「标称容量」与「可用容量」分开写进口径，别用一个数字答两种问题。
- 误判二：拿峰值功率当持续能力。电机峰值与持续是两套热平衡，长途工况的真实上限是持续那一套。现场判据：连续爬坡或高速巡航 30 分钟后出现功率受限（仪表功率输出掉到峰值的 60% 以下）、冷却液温度同时逼近限值，即判定为热降额在起作用，属保护而非故障；处置是先分清冷却能力不足还是策略过于保守，别急着刷软件。
- 误判三：把「高压」直接等同于「危险电压」，却忽略了真正的失效点在绝缘。现场判据：绝缘监测报出绝缘电阻低于直流侧 100 Ω/V 的折算值，系统会先报警再断电；若故障在雨后或洗车后偶发，优先查接插件密封与线束破皮，而不是先换电池（见 [[hv-safety]]）。
- 误判四：用「电压平台越高越先进」做单因子判断。800V 的收益在充电功率，代价在绝缘、器件耐压与成本，是否值得取决于车型的补能场景。现场判据：同功率下，400V 平台的电流约为 800V 的两倍（例：150 kW 时 375A 对 188A），线束与连接器发热、充电枪重量随之上升；若主销场景是家充慢充，800V 的边际收益不足以覆盖成本（见 [[voltage-platform]]）。

### 接下来学什么

- [[energy-flow]] —— 本主题第一条：三电能量流，从这里开始
- [[start-here]] —— 图鉴总览：三层九主题与当前覆盖情况
