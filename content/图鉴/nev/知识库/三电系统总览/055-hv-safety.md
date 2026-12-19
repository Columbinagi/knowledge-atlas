## 055. 高压安全

- id: `hv-safety`
- 分类: `c13`
- 英文名: High-Voltage Safety

### 你可能会说

> 「电动车背着几百伏的大电池，雨天涉水会不会漏电？出了事故，救援的人会不会被电到？」

### 是什么

高压安全是让几百伏驱动电压只在该在的地方流动的一整套机制体系：平时靠绝缘监测巡检漏电，插拔靠高压互锁先断电，碰撞靠断电与残压泄放，维修靠物理断开的维修开关——它回答的不是「电压多高」，而是「电会不会跑到不该去的地方」。

### 详解

- 高压安全的核心变量是「绝缘」而不是「电压高」。高压回路与车身之间靠绝缘隔离，人坐在车内、摸到车身，并没有同时跨在高压两端，不构成回路；只要绝缘完好，几百伏的电与人「两层皮」。绝缘电阻有法定底线：GB 18384-2020 要求最大工作电压下直流电路不低于 100 Ω/V、交流电路不低于 500 Ω/V，并把绝缘监测从可选改为强制要求。
- 雨天、涉水「基本没事」的底气来自同一原理：水要造成触电，前提是高压电经它形成通往车身的通路；标准专门设有整车与零部件防水条款（GB 18384-2020），绝缘监测又在全程巡检——风险不是不存在，而是被持续盯着，跌破阈值就报警乃至限制上高压。
- 高压互锁（HVIL）管「插拔瞬间」：每个高压连接器里藏一根小信号线，串成一条完整回路；接头被拔开或没插到位，回路先断，控制器抢在触点分离前把高压切掉——「先断电、后拔插」是把顺序写进电路里。
- 碰撞断电管「最坏时刻」：碰撞信号确认后立即断开主继电器，泄放回路把母线电容的残压快速放掉；碰撞后的电气安全由 GB/T 31498-2021 单独考核（绝缘电阻与防触电防护），是电动车碰撞安全里比燃油车多出的一道考题。
- 上电时的「嗒嗒」声是预充电机制：母线电容若被电池直接接通相当于瞬间短路，所以先经预充电阻限流小电流预充，母线电压接近电池总压后再闭合主继电器——这也是从踩下启动键到「Ready」要等一两秒的原因。

### 先知道

- 整车控制器 VCU（见 [[vcu]]）
- 整车安全（见 [[vehicle-safety]]）

### 别名

高压安全体系、电气安全、高压防护、触电防护、高压电安全

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：一条从上到下的事件时间轴串起五道防线——平时巡检靠绝缘监测，上下电靠预充与泄放，插拔瞬间靠高压互锁，碰撞时刻断开主继电器并泄放残压，动手维修前用 MSD 维修开关物理断开高压。"><defs><marker id="mk-hv-safety-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-hv-safety-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-hv-safety-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-hv-safety-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-hv-safety-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-hv-safety-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="56" y1="30" x2="56" y2="186" stroke="var(--text-3)" stroke-width="2" marker-end="url(#mk-hv-safety-t3)"/><text x="56" y="20" font-size="12" text-anchor="middle" fill="var(--text-3)">事件先后</text><line x1="59" y1="40" x2="76" y2="40" stroke="var(--gray-4)" stroke-width="1"/><circle cx="56" cy="40" r="3.2" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><rect x="76" y="27" width="280" height="26" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="216" y="44.55" text-anchor="middle" fill="var(--text-2)">绝缘监测 · 平时巡检</text><line x1="59" y1="72" x2="76" y2="72" stroke="var(--gray-4)" stroke-width="1"/><circle cx="56" cy="72" r="3.2" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><rect x="76" y="59" width="280" height="26" rx="6" fill="var(--bg)" stroke="var(--border)" stroke-width="1.6"/><text x="216" y="76.55" text-anchor="middle" fill="var(--text-2)">预充与泄放 · 上下电</text><line x1="59" y1="104" x2="76" y2="104" stroke="var(--gray-4)" stroke-width="1"/><circle cx="56" cy="104" r="3.2" fill="var(--orange)" stroke="var(--orange)" stroke-width="1.6"/><rect x="76" y="91" width="280" height="26" rx="6" fill="var(--bg)" stroke="var(--orange)" stroke-width="1.6"/><text x="216" y="108.55" text-anchor="middle" fill="var(--orange)">高压互锁 · 插拔瞬间</text><line x1="59" y1="136" x2="76" y2="136" stroke="var(--gray-4)" stroke-width="1"/><circle cx="56" cy="136" r="3.2" fill="var(--red)" stroke="var(--red)" stroke-width="1.6"/><rect x="76" y="123" width="280" height="26" rx="6" fill="var(--bg)" stroke="var(--red)" stroke-width="1.6"/><text x="216" y="140.55" text-anchor="middle" fill="var(--red)">碰撞断电 · 最坏时刻</text><line x1="59" y1="168" x2="76" y2="168" stroke="var(--gray-4)" stroke-width="1"/><circle cx="56" cy="168" r="3.2" fill="var(--text-3)" stroke="var(--text-3)" stroke-width="1.6"/><rect x="76" y="155" width="280" height="26" rx="6" fill="var(--bg)" stroke="var(--text-3)" stroke-width="1.6"/><text x="216" y="172.55" text-anchor="middle" fill="var(--text-2)">维修开关 MSD · 动手前</text></g></svg>
```

### 一句话

高压安全不是一个部件，而是一套纵深体系——日常有巡检、插拔有互锁、碰撞会断电、维修有开关；普通人要记的只有一条：橙色不碰，其余交给体系。

### 演示注解


图注：流程视图——从平时巡检到动手维修，五道防线各管一个时刻。

示意图：五道防线按事件先后排列，横条只表示各自负责的时刻，不代表机制数量或强弱；绝缘阈值直流 ≥100 Ω/V、交流 ≥500 Ω/V 出自 GB 18384-2020，碰撞后电气安全考核出自 GB/T 31498-2021，具体条文以正文及来源为准；「橙色 = 高压」是行业通行约定；维修开关（MSD）的位置与操作步骤以车辆手册为准，普通人遇到异常交给体系与专业维修，不自行拆碰橙色部件。

### 主线位置

当前: 7

标题: 它在「三电系统总览」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 能量与电压 —— 电从哪来、什么等级
2. 分工与控制 —— 谁管什么、谁来指挥
3. 插混与增程 —— 发动机加入之后
4. 双电机与四驱 —— 多电机的配置
5. 温度窗口 —— 三电的热约束
6. 高低压电气 —— 12V 电池为什么还在
7. 高压安全 —— 互锁与绝缘

### 正文分点

#### 触电风险为什么比直觉小：先有回路，才有伤害

电要伤人，前提是有电流流过人体，而电流只在回路里流动。GB 18384-2020 管的对象正是「车载驱动系统最大工作电压为 B 级电压」的车辆，几百伏的驱动电压被完整地关在绝缘体系之内：高压正负母线对车身（电平台）各自绝缘，人坐在车里、扶着车身，都没有同时接触高压两端，单点触碰不成回路——「摸车不会被电」靠的是体系设计，不是运气。这套体系还有一只不知疲倦的眼睛：绝缘监测（IMS，绝缘监测系统）持续测量高压回路对车身的绝缘电阻并按电压折算，最大工作电压下直流电路不低于 100 Ω/V、交流电路不低于 500 Ω/V，低于阈值就报警乃至限制上高压（GB 18384-2020，2021-01-01 实施）。

雨天与涉水的安全感也在这里：标准设有整车防水与零部件防水条款，模拟暴雨、涉水后绝缘仍须达标；绝缘监测又在实时巡检。所以「电动车涉水基本没事」的正确理解不是「水不导电」，而是「防水设计与持续巡检把漏电风险关在了体系里」——一旦仪表出现绝缘报警，说明这套防线发现了异常，正确动作是停用报修。

#### 插拔与上电：把「先断电、后动手」写进电路

高压互锁（HVIL，High-Voltage Interlock Loop）解决的是「动作与带电的顺序矛盾」：在每个高压连接器里布置一根小信号线，串成一条贯通的低压回路，控制器盯着它——回路完整，才允许上高压；接头被拔开或没插到位，回路先断，控制器抢在高压触点分离之前完成断电。「先断电、后拔插」不靠人自觉，是电路自己保证的顺序。

上电侧的对应机制是预充电：电驱控制器里的母线电容平时几乎直接并联在高压母线上，若主继电器直接闭合，电容充电瞬间的浪涌电流相当于把电池瞬间短路，足以损伤触点与功率器件。所以上电流程是：先闭合主负与预充接触器，让电流经预充电阻限流后给母线电容小电流充电，待母线电压与电池总压的差值进入设定值（行业文章中常见的设定为压差 ≤50 V 或 ≤总压 10%，各厂不同；面包板社区技术文章，2025-03-04），再闭合主正接触器、断开预充回路。从按下启动键到「Ready」之间的一两秒、以及听到的一两声继电器「嗒」响，就是这个流程的声音；这套上下电时序由 VCU 统一指挥（见 [[vcu]]）。下电之后，泄放回路（主动泄放为主、被动泄放兜底）把母线电容的残压放掉，为维修留出安全窗口。

#### 碰撞与维修：最坏时刻与动手时刻的两道兜底

碰撞是高压安全考题里最极端的一道：碰撞信号确认后，主继电器立即断开，泄放回路随即释放母线残压，防止高压线束破损后经车身漏电或起火；断电与泄放的响应速度各家普遍以毫秒级为宣传口径（未公开统一标准值），而法规考核的是碰撞后的结果——绝缘电阻与防触电防护是否达标，这由 GB/T 31498-2021《电动汽车碰撞后安全要求》单独规定（2022-03-01 实施）。也就是说，电动车在传统碰撞安全之外（见 [[vehicle-safety]] 与 [[crash-testing]] 的时间线），还多一道「撞完之后电要断干净」的独立考题。

维修与救援是防线的最后一层：高压回路上设有 MSD（Manual Service Disconnect，维修服务开关）供作业前手动物理断开；「橙色线束 = 高压」是全行业通用的视觉约定；救援的通行流程是先断低压（12V 小电瓶，见 [[lv-system]]）——其机理恰好是继电器特性：切断低压控制电源，高压继电器线圈失电即自动断开。对普通人而言，本条划出的边界很清楚：不自行拆碰任何橙色部件、绝缘报警后停用报修即可，其余交给体系；至于电池本体的热失控防护等化学安全，属于另一套体系（见 [[battery-system]]），在动力电池主题展开。

### 使用场景

**什么时候用**

- 雨天涉水、洗车之后担心漏电时，用它理解「为什么基本没事」，以及仪表绝缘报警意味着什么

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>雨天 / 涉水 / 洗车后</span><span class="mk-tag blue">绝缘监测在巡检</span></div><div class="mk-row between"><span>仪表报绝缘故障</span><span class="mk-tag orange">停用 · 报修</span></div></div>
```

- 看到事故救援或自己动了 DIY 念头时，用它划出普通人的边界

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>看到橙色线束与部件</span><span class="mk-tag red">不动手</span></div><div class="mk-row between"><span class="mk-tag gray">事故救援</span><span class="mk-tag gray">先断低压 · 等专业人员</span></div></div>
```

**什么时候不用**

- 不要拿「高压安全」去解释电池起火冒烟：热失控是化学安全，防线在电池包内部，不在电气防线这一层

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">拿高压安全解释热失控</span><span>两套体系</span></div><div class="mk-row between"><span class="mk-tag gray">电池安全</span><span class="mk-tag gray">见动力电池主题</span></div></div>
```

- 不要把「绝缘没报警」当成可自行拆修高压部件的许可：阈值是设计底线，不是操作授权

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>绝缘灯没亮</span><span class="mk-tag red">≠ 可自行拆高压</span></div><div class="mk-row between"><span class="mk-tag gray">维修</span><span class="mk-tag gray">先 MSD 断高压 · 持证操作</span></div></div>
```

### 容易混淆

- vs **电池安全**：高压安全是电气防线——防触电、防短路，靠绝缘监测、互锁、碰撞断电这些机制；电池安全还包括热失控等化学安全（单体过热引发链式起火），考核标准是 GB 38031-2025（2026-07-01 实施，要求「不起火、不爆炸」）。前者防「电跑到人身上」，后者防「电池自己烧起来」。
- vs **碰撞安全**：碰撞安全管车身结构吸能与约束系统对人的保护（见 [[vehicle-safety]]）；高压安全管碰撞瞬间与之后的电气风险——断电、泄放残压、绝缘不失效。电动车碰撞安全比燃油车多出电气这一项，两者在同一时间线上先后接力，不是一回事。
- vs **低压电气**：12V 小电瓶及灯光、车机等低压体系（见 [[lv-system]]）电压低到基本无触电风险，安全靠熔断与线径设计；高压安全管的是 B 级电压体系。两者的交点在救援流程——「先断低压」正是利用低压断开后高压继电器失电的机理。

### 选择题

大雨天涉水通过一段积水路面后，仪表提示「绝缘故障，请立即维修」。下面哪个说法是对的？

- A. 车身已经带电，应立即弃车远离，任何触碰都会触电
- B. 绝缘监测发现高压回路对车身的绝缘电阻低于法定阈值，系统在报警并限制高压——正确动作是按手册指引停用并报修
- C. 只是雨水打湿了 12V 小电瓶的接线，与高压系统无关，擦干即可继续行驶

答案: B

解析: 绝缘监测（IMS）持续测量高压回路对车身的绝缘电阻，GB 18384-2020 要求最大工作电压下直流不低于 100 Ω/V、交流不低于 500 Ω/V，低于阈值即报警乃至限制上高压。报警说明防线在正常工作而非车身已带电，应停用报修；具体处置步骤以车辆手册与专业人员为准。12V 侧即便受潮也基本无触电风险，不能解释高压绝缘报警。

### 告诉 AI

请解释电动汽车高压安全时，把绝缘监测、高压互锁、碰撞断电、预充电、MSD 作为一整套防线体系，分别说明各自对应的场景与机理；引用绝缘电阻阈值请注明标准号与版本（GB 18384-2020：直流 100 Ω/V、交流 500 Ω/V，2021-01-01 实施）；碰撞后电气安全单独注明 GB/T 31498-2021（2022-03-01 实施）；电池热失控等化学安全按 GB 38031-2025（2026-07-01 实施）口径并说明属于另一套体系，不要混入高压安全叙述；断电响应速度若无权威出处直接写「未公开」，不要用行业宣传口径或平均值补位。

### 接下来学什么

- [[start-here]] —— 「三电系统总览」主题到此收官：回看整张知识地图，挑下一个主题
- [[battery-system]] —— 延伸：电池本体安全（热失控防护）在动力电池主题展开

### 来源

- GB 18384-2020《电动汽车安全要求》标准全文（六安市政府信息公开转载，标准原文 2020-05-12 发布、2021-01-01 实施；绝缘电阻直流 ≥100 Ω/V、交流 ≥500 Ω/V，绝缘监测列为强制要求，含整车与零部件防水条款）：https://www.luan.gov.cn/group4/M00/0F/13/wKgSHGN_Jm6AaUBOALTl9zuaLBQ637.pdf
- 《电动汽车电池新国标将于 2026 年 7 月 1 日施行》（中国政府网转新华社，2025-04-15；GB 38031-2025 发布信息、热扩散「不起火、不爆炸」等修订要点）：https://www.gov.cn/lianbo/bumen/202504/content_7018797.htm
- GB/T 31498-2021《电动汽车碰撞后安全要求》标准详情（全国标准信息公共服务平台；2021-08-20 发布、2022-03-01 实施，代替 GB/T 31498-2015，推荐性标准现行）：https://std.samr.gov.cn/gb/search/gbDetailed?id=CA6C0E542C8FC983E05397BE0A0AED11
- 《从钥匙插入到 Ready，电动汽车是如何启动的？》（电子工程专辑「汽车电子与软件」专栏，2024-12-20；VCU/BMS 上下电时序、高压互锁与预充在上电流程中的位置）：https://www.eet-china.com/mp/a370595.html
- 《新能源汽车高压上电步骤》（电子工程专辑面包板社区技术文章，2025-03-04；预充回路原理、母线电容残压与主动/被动泄放、预充判定阈值各厂设定不同）：https://mbb.eet-china.com/tech/t2/171791.html
