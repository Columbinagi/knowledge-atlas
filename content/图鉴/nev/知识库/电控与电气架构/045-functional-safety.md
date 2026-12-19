## 045. 功能安全 ISO 26262

- id: `functional-safety`
- 分类: `c24`
- 英文名: Functional Safety (ISO 26262)

### 你可能会说

> 「供应商文档上写着一堆 ASIL B、ASIL D，还有 FTTI、安全状态——一张危害清单凭什么决定要不要上双核锁步？E-Gas 那三层监控又到底在防什么？」

### 是什么

功能安全是一把尺子，把「失效的后果有多严重」换算成「研发要做到什么」——ISO 26262 先给相关项（item）划边界，做危害分析与风险评估（HARA），用严重度 S、暴露率 E、可控性 C 三个维度给每条危害事件定出 ASIL（A–D）或 QM（按常规质量管理开发即可，不额外套功能安全要求），再由这个等级决定安全目标、功能安全概念、技术安全需求、硬件与软件安全机制，以及验证与确认的严格度。它管的不是「功能好不好用」，而是「坏了也不能伤人」。

### 详解

- 管的是「功能异常表现」，不是「性能不够」：ISO 26262-1:2018 把功能安全定义为「不存在由电子电气（E/E）系统的功能异常表现所引起的危害所导致的不合理风险」；同时明确不针对与触电、火灾、烟雾、热、辐射、能量释放等相关的危害——除非这些危害直接由 E/E 系统的功能异常表现引起。这一句排除项本身就画清了本条与 [[hv-safety]]、[[battery-system]] 的分工。
- 一把尺子量到系统、硬件、软件各层：ASIL 不是「通过／不通过」的合格线，而是严格度刻度——等级越高，要求的方法越严、诊断覆盖越全、独立验证越多。同一个功能在不同项目上可以用完全不同的方案，但都要回答「为什么这个等级的严格度够用」。
- 两条失效要分开治：随机硬件失效源于物理（粒子翻转、老化、电磁干扰），无法消除，只能靠机制把发生概率压到可接受；系统性失效源于设计与流程缺陷（需求遗漏、软件逻辑错误、工艺偏差），可复现、可消除，只能靠开发流程与验证堵住。功能安全两条都管，这是它与只算随机失效概率的可靠性指标的分界。
- 交付物是一份可追溯的论证：危害 → 安全目标 → 功能安全需求 → 技术安全要求 → 安全机制 → 验证证据，最后汇成安全案例（safety case），每一步都要能往上追一级。安全生命周期还延伸到生产、运行、服务与报废阶段，不是做完验证就结束。
- 边界：本条只讲功能安全这把尺子与它的机制；被攻击的风险归 [[automotive-cybersecurity]]，扭矩监控链在整车里怎么走归 [[torque-request]]，高压安全（触电与防护）归 [[hv-safety]]。

### 先知道

- 电子电气架构（见 [[eea-evolution]]）
- 域控制器（见 [[domain-controller]]）
- 整车控制器 VCU（见 [[vcu]]）
- 扭矩请求（见 [[torque-request]]）

### 别名

功能安全、ISO 26262、汽车功能安全、功能安全开发、ASIL

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：从上到下四步——HARA 按 S、E、C 三个维度打分，得出 ASIL A–D 或 QM 的定级，再落到带 FTTI 的安全目标，最后进入安全机制与验证确认；右侧两条注记给出定级边界（S0 或 E0 一律 QM，只有 S3+E4+C3 到 ASIL D）。"><defs><marker id="mk-b7-045-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-b7-045-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-b7-045-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-b7-045-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-b7-045-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-b7-045-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="14" y="18" width="210" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="119" y="38.55" text-anchor="middle" fill="var(--text-2)">HARA：S/E/C 三维打分</text><rect x="14" y="74" width="210" height="32" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="2"/><text x="119" y="94.55" text-anchor="middle" fill="var(--text-2)">ASIL 定级：A–D 或 QM</text><rect x="14" y="130" width="210" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="119" y="150.55" text-anchor="middle" fill="var(--text-2)">安全目标（含 FTTI）</text><rect x="14" y="186" width="210" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="119" y="206.55" text-anchor="middle" fill="var(--text-2)">安全机制 → 验证确认</text><line x1="119" y1="50" x2="119" y2="72" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b7-045-b)"/><line x1="119" y1="106" x2="119" y2="128" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b7-045-b)"/><line x1="119" y1="162" x2="119" y2="184" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b7-045-b)"/><rect x="244" y="58" width="142" height="26" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><text x="315" y="75.2" font-size="12" text-anchor="middle" fill="var(--text-2)">S0/E0 恒为 QM</text><rect x="244" y="96" width="142" height="26" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><text x="315" y="113.2" font-size="12" text-anchor="middle" fill="var(--text-2)">S3+E4+C3 → ASIL D</text><line x1="226" y1="71" x2="242" y2="71" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/><line x1="226" y1="109" x2="242" y2="109" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/></g></svg>
```

### 一句话

功能安全不是给产品贴一张等级标签，而是一把尺子——先把「失效后果有多严重」量成 ASIL，再按这个等级决定研发要付出多少诊断、冗余与验证；等级越高要求越严，目标始终是「坏了也不能伤人」。

### 演示注解


图注：流程视图——S/E/C 定级到 ASIL，再落到安全目标。

示意图：链条只画概念阶段到验证确认的先后关系，不代表实际项目的全部工作产物与迭代路径；ASIL 定级表见 ISO 26262-3:2018 第 6 章及表 4，本条只画三个输入的来路与两条边界规则（S0 或 E0 一律 QM、只有 S3+E4+C3 到 ASIL D），不逐格展开；三个输入的档位分别是 S0–S3（无伤害到危及生命至致命）、E0–E4（极不可能到高）、C0–C3（通常可控到难以控制或不可控）。机制列举为常见手段（双核锁步、独立看门狗、冗余传感器与供电），不是标准的指定方案，具体用哪些由各项目的技术安全需求决定；安全状态包括降功率、跛行回家与切断动力，驱动侧还有三层扭矩监控（E-Gas）。ASIL 越高开发与验证要求越严，QM 不等于不安全；两条定级边界注记并列，不代表它们之间有先后顺序。

### 主线位置

当前: 3

标题: 它在「电控与电气架构」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 架构怎么变 —— 从分布式 ECU 到域控制器、再到中央计算与区域控制器
2. 车里怎么通信 —— CAN、车载以太网、LIN/FlexRay 与线束
3. 安全怎么保证 —— 功能安全与网络安全
4. 指令怎么走 —— 从踏板请求到扭矩仲裁
5. 电怎么分 —— 整车配电与电路保护
6. 车怎么报病 —— 故障码、诊断服务与 OBD

### 正文分点

#### S/E/C 三个维度怎么换算成 ASIL

HARA 的输入是「功能的失效模式 × 运行场景」。做法是先对每个功能设想它怎么坏——过高、过低、卡住、迟滞、缺失，再把失效放进一个具体运行场景，构成一条危害事件，然后给这条事件独立地评三个维度：严重度 S（S0 无伤害／S1 轻度至中度伤害／S2 严重且危及生命、存活可能／S3 危及生命至致命、存活不确定）、暴露率 E（E0 极不可能／E1 很低／E2 低／E3 中等／E4 高）、可控性 C（C0 通常可控／C1 简单可控／C2 一般可控／C3 难以控制或不可控）。三项评完，查标准表得到这条事件的唯一结论：QM、ASIL A、B、C 或 D——等级的描述与查表方式以 ISO 26262-3:2018 第 6 章及其表 4 为准。

读表有三条硬规则：S0 或 E0 一律 QM；只有 S3 + E4 + C3 这一格才落在 ASIL D；要让等级往上爬，必须同时满足「后果重、场景常见、难控制」，任何一项减轻都会掉级。QM 也不是「不安全」，而是说这条危害事件按常规质量管理开发即可，不必额外套功能安全的要求——尺子量出来的低分，是省掉不必要成本的依据，不是免责的借口。

等级最终落在安全目标上：每条 ASIL A 以上的危害事件都必须有一条安全目标，用功能语言描述要达到或避免的行为，不写技术方案；相似的安全目标可以合并，合并后取其中最高的 ASIL。安全目标还带着一个时间属性——安全状态必须在故障容错时间间隔（FTTI）内到达，否则系统还没来得及降级，危害就已经发生。这也解释了为什么下游的诊断机制都在比「几十毫秒」这个量级较劲。

#### 两条失效、两条治法：为什么机制不能只靠冗余

随机硬件失效的概率无法清零，工程上能做的是把它压到可接受：给存储器加 ECC 纠错、给处理器核做双核锁步（主核与影子核同步执行同一指令流，由硬件逐周期比对输出，出现一位差异即报错并触发安全响应）、给时钟与供电加独立监控，再用独立看门狗盯住程序流。这里的「独立」是关键——安全看门狗通常用独立时钟源，且要求按预定义序列或时间窗口喂狗，防止程序跑飞后恰好执行到喂狗代码而骗过监控；如果监控与被监控共用同一时钟、同一电源，一个共因故障就能把两者一起带走，机制就形同虚设。

系统性失效则是另一条路：它来自需求、设计、实现、验证流程里的缺陷，可复现、可消除，靠的是开发流程本身——需求可追溯、设计有评审、软件有编码规范与测试覆盖、硬件有失效模式分析。所以功能安全的答案从来不是「多装几个传感器」，而是机制与流程两条腿走路。

系统层的机制还有两类落点：冗余传感器与冗余供电（为的是不留下单点失效，同时用多样性与物理隔离降低共因失效）；安全状态（降功率、跛行回家、切断动力）。安全状态的选择本身就是设计决策——是让车还能慢慢走到路边，还是立刻断掉动力，取决于这条安全目标下哪种后果更可接受，而给驾驶员留出可控制的机会，也是 HARA 里 C 这一项要评的东西。

#### 驱动侧的经典解法：多层扭矩监控

动力系统最典型的失效后果是「非预期扭矩」——车自己加速或自己丢动力，后果重、场景常见、驾驶员难以在短时间内控制，因此几乎必然落在高 ASIL。行业里被广泛采用的做法是分层监控，其标准化文档由欧洲多家整车厂与供应商联合制定（E-Gas 监控概念），公开版本把监控分成三层：Level 1 功能层负责把请求扭矩算出来并执行，包括功能实现、部件监控与输入输出诊断；Level 2 功能监控层不重复功能层的算法，而是独立复核功能层的结果——例如比对请求扭矩与计算出的允许扭矩、或监控车辆加速度，用合理性校验与多样化冗余判断功能层是否偏离，发现异常即触发系统反应；Level 3 控制器监控层独立于功能控制器之外，用问答式流程检验程序是否被正确执行、存储器与硬件是否正常，属于功能控制器本身出问题时仍能生效的那一层。

这三层的意义不只是「多一层保险」，更是一次安全分解：功能实现软件按常规质量要求开发，监控与安全措施按该危害事件的高 ASIL 开发，从而在不牺牲安全的前提下控制开发成本——这也是分层监控在车身、变速箱与三电系统上被反复套用的原因。落到新能源车上，被监控的对象就是扭矩指令链：踏板请求怎么变成扭矩、谁做仲裁、执行是否越界，这条链本身在 [[torque-request]] 里展开。

#### 中国对标：GB/T 34590 系列与配套标准

国内的功能安全标准主线是 GB/T 34590 系列《道路车辆 功能安全》，现行版本为 2022 版，2022-12-30 发布、2023-07-01 实施，代替 2017 版，各分册按 ISO 26262 的部别一一对应，采标方式为修改采用（MOD）——例如第 3 部分《概念阶段》修改采用 ISO 26262-3:2018，规定的内容正是相关项定义、危害分析和风险评估、功能安全概念三块。因此读国内项目文档时，「GB/T 34590.3」与「ISO 26262-3」说的是同一套概念阶段要求。

配套标准把要求落到具体产品与审核上：GB/T 43254-2023《电动汽车用驱动电机系统功能安全要求及试验方法》（2023-11-27 发布、2024-06-01 实施，引用 GB/T 34590.1～34590.12-2022）针对电驱系统给出了要求与试验方法；GB/T 43253 系列《道路车辆 功能安全审核及评估方法》分通用要求、概念阶段和系统层面、软件层面、硬件层面四部分，用于审核评估；预期功能安全一侧则有 GB/T 43267-2023《道路车辆 预期功能安全》（2023-11-27 发布并实施，修改采用 ISO 21448:2022）。

### 使用场景

**什么时候用**

- 看到「本系统满足 ASIL D」这类说法时，用它把话问细：定级的是哪条危害事件、S/E/C 各评了什么、对应的安全目标是什么

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>宣传「满足 ASIL D」</span><span class="mk-tag blue">追问三件事</span></div><div class="mk-row between"><span>哪条危害事件 · S/E/C 各几级</span><span class="mk-tag orange">安全目标是什么</span></div></div>
```

- 读电驱或三电的功能安全需求文档时，用它理解某条监控、某种安全状态为什么会被写进来——安全目标与 FTTI 是这些要求的出处

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>需求写了「20ms 内进入安全状态」</span><span class="mk-tag blue">往上追一级</span></div><div class="mk-row between"><span>危害事件</span><span class="mk-tag gray">安全目标 · FTTI</span></div></div>
```

**什么时候不用**

- 不要拿功能安全解释「功能正常但能力不够」出的事：那属于预期功能安全 SOTIF 的范围，讲的是无失效前提下的功能不足与可合理预见误用

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>识别错目标导致误动作</span><span class="mk-tag red">≠ 功能安全</span></div><div class="mk-row between"><span class="mk-tag gray">系统没坏、只是做不到</span><span class="mk-tag gray">归预期功能安全</span></div></div>
```

- 不要把 ASIL 当成对产品、车企或整车的评级：它是对单条危害事件的严格度定级，QM 不等于「不安全」，ASIL D 也不等于「这台车更安全」

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">ASIL D = 整车更高级/更安全</span><span>定级对象搞错了</span></div><div class="mk-row between"><span class="mk-tag gray">正确读法</span><span class="mk-tag gray">一条危害事件一个等级</span></div></div>
```

- 不要用功能安全解释触电防护与热失控：标准本身把这类危害排除在范围外，除非它们直接由 E/E 系统的功能异常表现引起

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">用功能安全解释触电/起火</span><span>不在本条范围</span></div><div class="mk-row between"><span class="mk-tag gray">高压安全</span><span class="mk-tag gray">电池化学安全</span></div></div>
```

### 容易混淆

- vs **预期功能安全 SOTIF**：功能安全管「系统坏了」——由 E/E 系统的功能异常表现引起的危害；SOTIF 管「系统没坏，但功能不足或使用超出设计」——预期功能规范定义不足、实现上的性能局限，以及可合理预见的误用。ISO 21448:2022 明确不适用于 ISO 26262 系列已覆盖的故障，两者互补而非替代（中国对标 GB/T 43267-2023）。
- vs **网络安全**：功能安全应对的是非恶意的失效；网络安全应对的是外部有意的攻击、未授权访问与篡改。前者靠诊断与冗余，后者靠威胁分析与防护、监测、响应（见 [[automotive-cybersecurity]]）。
- vs **可靠性**：可靠性说的是「不出故障的概率」，面对的是随机失效的统计特性；功能安全说的是「出了故障会不会伤人」，除随机硬件失效外还管系统性失效。一个可靠性很高的系统，仍可能因为一条糟糕的安全状态设计而在故障时伤人；反过来，低失效率也不能替代功能安全论证。
- vs **高压安全**：高压安全防的是几百伏的驱动电压「跑到不该去的地方」，考核的是绝缘、互锁、碰撞断电这些电气防护（见 [[hv-safety]]）；功能安全防的是电子电气系统的功能异常表现。两者的交点在标准范围那句排除项：触电类危害本身不归功能安全管，除非它由 E/E 系统的功能异常引起。

### 选择题

某电驱系统的一条危害事件被评成 S3、E4、C3，HARA 给出 ASIL D。下面哪个说法是对的？

- A. 说明这台车的整车安全等级最高，比评到 ASIL B 的车型更安全
- B. 这条危害事件的后果致命、触发场景常见、驾驶员无法控制，因此要求最严的开发与验证；真正去驱动硬件与软件要求的是由它推导出的安全目标，而不是「ASIL D」这四个字符本身
- C. ASIL D 意味着标准规定必须使用双核锁步加独立看门狗，方案是标准指定的

答案: B

解析: ASIL 由 ISO 26262-3 用 S/E/C 三个维度逐条危害事件查出（表 4），S3 + E4 + C3 正好落在表里最高的一格，也只有这一格到 ASIL D。它不是整车评级（A 错在定级对象），也不指定技术方案——标准给的是目标与要达到的严格度，具体用锁步、ECC、冗余还是别的机制，由导出的技术安全需求决定（C 混淆了「做什么」与「怎么做得可靠」）。安全目标是下游一切要求的源头，读文档时应先找它。

### 告诉 AI

请解释「功能安全 ISO 26262」时按这把尺子的逻辑讲：先给相关项划边界，再做危害分析与风险评估（HARA），用严重度 S、暴露率 E、可控性 C 三个维度给每条危害事件定出 ASIL（A–D）或 QM，然后依次是安全目标、功能安全概念、技术安全需求、硬件与软件安全机制、验证与确认与安全案例。讲 S/E/C 的等级划分与 ASIL 查表规则时，请注明依据 ISO 26262-3:2018 第 6 章及表 4，不要凭印象画对应关系；关键结论有「S0 或 E0 一律 QM」「只有 S3 + E4 + C3 到 ASIL D」和「ASIL 越高，开发与验证要求越严」。机制举例用双核锁步、独立看门狗、冗余传感器与冗余供电、安全状态（降功率／跛行回家／切断动力），驱动系统的多层扭矩监控按 E-Gas 监控概念的三层（功能层、功能监控层、控制器监控层）说明，并讲清分层是为了安全分解、控制开发成本，而不是标准指定方案。中国对标请注明 GB/T 34590 系列为 2022 版（2022-12-30 发布、2023-07-01 实施）修改采用 ISO 26262:2018，电驱产品另有 GB/T 43254-2023。划清三条边界：预期功能安全（ISO 21448／GB/T 43267-2023）管无失效前提下的功能不足与可合理预见误用；网络安全（ISO/SAE 21434）管被攻击；可靠性管随机失效概率，与功能安全目标不同。不评价哪家企业安全做得更好、不写投资建议；查不到权威出处的数字直接写「未公开」。

### 接下来学什么

- [[automotive-cybersecurity]] —— 同为电子电气系统的安全防线，管的是「被攻击」的那一套
- [[torque-request]] —— 延伸：扭矩监控链背后，指令在整车里怎么走
- [[hv-safety]] —— 对照：触电与防护是另一套体系，本条的标准范围明确把它排除在外

### 来源

- ISO 26262-3:2018 官方页面（ISO；2018-12 发布，Edition 2；概念阶段的三项内容——相关项定义、危害分析和风险评估、功能安全概念；ASIL 定级表为该文件表 4）：https://www.iso.org/standard/68385.html
- ISO 26262-1:2018 官方页面（ISO；2018-12 发布；功能安全定义「不存在由 E/E 系统的功能异常表现所引起的危害所导致的不合理风险」，并列出不针对触电、火灾、烟雾、热、辐射、能量释放等危害）：https://www.iso.org/standard/68383.html
- GB/T 34590.3-2022《道路车辆 功能安全 第3部分：概念阶段》标准详情（全国标准信息公共服务平台；2022-12-30 发布、2023-07-01 实施，全部代替 2017 版；采标情况：修改采用 ISO 26262-3:2018）：https://std.samr.gov.cn/gb/search/gbDetailed?mode=p&id=vmwEQX0DebY%3D
- GB/T 43254-2023《电动汽车用驱动电机系统功能安全要求及试验方法》（国家标准全文公开系统；2023-11-27 发布、2024-06-01 实施；起草单位含中国汽车技术研究中心、中国长安、极氪、比亚迪、华为数字能源等）：https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=D67A584F3A0BCB707710D0A599BAA0AF
- 《Standardized E-Gas Monitoring Concept for Gasoline and Diesel Engine Control Units》（E-Gas 工作组标准化文档，公开版本 Version 6；第 6 章「The monitoring concept at three levels」——Level 1 功能层、Level 2 功能监控层、Level 3 控制器监控层）：https://downloads.regulations.gov/NHTSA-2014-0108-0021/attachment_1.pdf
- ISO 21448:2022 官方页面（ISO；2022-06 发布；SOTIF 定义与排除范围——明确不适用于 ISO 26262 系列覆盖的故障、网络安全威胁、系统技术直接造成的危害）：https://www.iso.org/standard/77490.html
- GB/T 43267-2023《道路车辆 预期功能安全》标准详情（中国标准在线服务网；2023-11-27 发布、2023-11-27 实施；采用标准 ISO 21448:2022，MOD 修改采用；引用 GB/T 34590 所有部分）：https://www.spc.org.cn/online/32c38d08cd61efff0817ae3da57a1db4.html
- 《ISO 26262 Compliant High-Voltage Battery System Functional Safety》（IRE Journals 论文；正文与 Table 1 复现 ISO 26262-3 的 ASIL 定级表 S/E/C 查表结果，Table 2 给出电池系统 HARA 示例条目）：https://www.irejournals.com/formatedpaper/1708063.pdf
- 《汽车 MCU 七大安全机制硬核解析》（电子工程专辑面包板社区技术文章；双核锁步的逐周期比对与延迟锁步、ECC、BIST、时钟／电压监控、安全看门狗独立时钟源与序列喂狗等硬件机制说明）：https://mbb.eet-china.com/tech/t2/185512.html
- 《基于功能安全的车载计算平台开发：系统层面》（电子工程专辑「汽车电子与软件」专栏；E-Gas 三层安全架构定义、安全状态与紧急运行模式、冗余系统设计的 ASIL 分配示例）：https://www.eet-china.com/mp/a191952.html
