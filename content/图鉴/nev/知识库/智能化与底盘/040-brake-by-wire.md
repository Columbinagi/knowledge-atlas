## 040. 线控制动

- id: `brake-by-wire`
- 分类: `c31`
- 英文名: Brake-by-Wire

### 你可能会说

> 「油车刹车踩的是真空助力，电车没有发动机哪来的真空？听说刹车踏板和卡钳之间连液压都不一定有了——那脚下的感觉是真的吗？」

### 是什么

线控制动（Brake-by-Wire）把「踩踏板」与「卡钳夹紧」之间的直接机械/液压联动解开：踏板行程被传感器读成制动请求，控制器决定能量回收与液压摩擦制动各出多少力，再由电机建压（湿式 EHB，电子液压制动）或电机直接夹钳（干式 EMB，电子机械制动）执行。它先是电车的「补课」——没有发动机真空源，电子助力是必选项；随后成了「红利」——解耦让动能回收与液压制动无缝分配、踏板感可独立标定、AEB 响应更快。格局（截至 2026 年）：湿式 EHB 的 One-Box 方案是主流（2026 上半年国内乘用车 EHB 前装搭载率约 64%、其中 One-Box 约 52%，行业报道口径）；干式 EMB 在 2026 年进入量产元年。

### 详解

- 电车为什么绕不开电子制动：燃油车的真空助力来自发动机进气歧管的负压，电车没有这个现成真空源（增程与插混只在发动机工作时才有）。所以电车必须用电机建压或电机助力——这不是选配，是动力形式决定的基线。早期的「真空泵 + 传统助力器」过渡方案很快被电子方案替代。
- 湿式 EHB 的形态演进：Two-Box（eBooster 电子助力器与 ESP 车身稳定单元两个盒子）→ One-Box（把建压、稳定控制集成进一件，省重量省成本、踏板解耦更彻底）。One-Box 由博世 IPB 等方案带成行业标杆、本土厂商快速跟进（伯特利 2021 年国内首家量产 One-Box），据 2026 年 9 月行业报道，上半年国内乘用车 EHB 前装搭载率约 63.7%、其中 One-Box 约 52.3%——它已经是主流配置而非高端选配。
- 解耦的直接红利是「回收与液压自由分配」：传统刹车踩多少给多少摩擦制动；解耦之后，控制器按你的踏板意图先算「电机反拖能回收多少」（归 [[regen-braking]] 的协调策略），剩下的差额才交给液压卡钳——两股力混合得天衣无缝，脚感不变而减速来源变了。这也是为什么电车「松踏板就减速」的单踏板式体验成为可能。
- 干式 EMB 是下一步：每个车轮装一台电机直接驱动制动钳（或摩擦片），液压油与制动管路全部取消——响应更快（无管路传压延迟，行业口径约为液压方案的数倍）、控制精度按轮独立、省掉制动液维护；代价是可靠性与供电要求高（四个执行器都要冗余供电），安全论证量大。2026 年被业内称为 EMB 量产元年：本土供应商方案率先量产上车，采埃孚、博世等国际厂商方案也在推进（车型与节奏以厂商公告为准）。
- 脚感是「标定」出来的：解耦后踏板只推动一个感觉模拟器（弹簧与阻尼的组合或电机模拟），踩下去的软硬、初段虚位、回弹，全部由标定决定——好的线控制动可以比机械刹车「脚感更线性」，差的会显得「踩棉花」。这与线控转向的路感是同一句话：手感从物理特性变成了标定功力（归 [[chassis-tuning]]）。
- 冗余与法规：制动是最高安全等级的执行器，线控方案必须保证「电的部分全失效仍能机械制动」——One-Box 内部保留一套独立的液压冗余回路（失效退到纯液压），EMB 则要为每个执行器配独立供电与备份控制。中国的强制性国标 GB 21670-2025《乘用车制动系统技术要求及试验方法》2026 年 1 月 1 日起实施、代替 2008 版，乘用车制动系统的技术要求与试验方法以新标准为准。
- 边界: 能量回收与液压怎么混合的「策略层」归 [[regen-braking]]（350），本条讲执行机构与解耦；回收对续航与电池的影响归 [[battery-degradation]]（610）与 [[energy-flow]]（330）；底盘域的统筹归 [[chassis-domain]]（785）；滑板底盘的平台形态归 [[skateboard-chassis]]（245）；冗余的安全方法论归 [[functional-safety]]（660）。

### 先知道

- 能量回收与制动协调（见 [[regen-braking]]）
- 线控转向（见 [[steer-by-wire]]）

### 别名

线控制动系统、电子制动、EHB、EMB、One-Box

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：制动踏板的行程由踏板传感器读成电信号，进入 One-Box 控制器；控制器按踏板意图把制动力分给两条支路——能量回收支路先让电机反拖发电，差额由建压电机建立液压、推动卡钳夹紧。踏板与卡钳之间不再有机械或液压直连，脚感由模拟器单独产生。"><defs><marker id="mk-brake-by-wire-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-brake-by-wire-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-brake-by-wire-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-brake-by-wire-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-brake-by-wire-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-brake-by-wire-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="8" y="40" width="92" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="54" y="64.2" font-size="12" text-anchor="middle" fill="var(--text-2)">制动踏板</text><line x1="54" y1="80" x2="54" y2="108" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-brake-by-wire-b)"/><rect x="8" y="108" width="92" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="54" y="132.2" font-size="12" text-anchor="middle" fill="var(--text-2)">踏板传感器</text><line x1="100" y1="128" x2="124" y2="128" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-brake-by-wire-b)"/><rect x="124" y="84" width="148" height="88" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="198" y="132.55" text-anchor="middle" fill="var(--on-brand)">One-Box 控制器</text><line x1="272" y1="100" x2="292" y2="64" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-brake-by-wire-b)"/><rect x="292" y="40" width="100" height="40" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="342" y="64.2" font-size="12" text-anchor="middle" fill="var(--brand)">能量回收</text><line x1="272" y1="140" x2="292" y2="140" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-brake-by-wire-b)"/><rect x="292" y="120" width="100" height="40" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="342" y="144.2" font-size="12" text-anchor="middle" fill="var(--brand)">建压电机</text><line x1="342" y1="160" x2="342" y2="178" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-brake-by-wire-b)"/><rect x="292" y="178" width="100" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="342" y="200.2" font-size="12" text-anchor="middle" fill="var(--text-2)">卡钳</text></g></svg>
```

### 一句话

线控制动把踏板与卡钳解耦：踏板只表达意图，控制器先让电机反拖回收、不足的差额由液压补上——脚感是标定出来的。电车没有真空源所以电子化是基线，One-Box 已是主流，取消制动液的干式 EMB 在 2026 年进入量产元年。

### 演示注解


图注：流程视图——踏板行程变电信号，控制器分给回收与液压。

示意图的流程从左到右分三段：制动踏板（行程由传感器读成电信号，脚感由感觉模拟器单独产生）→ One-Box 控制器（按踏板意图算分配，内部含稳定控制与冗余回路）→ 两条出力支路：能量回收支路让电机反拖发电、先用这股力；液压建压支路用电机推活塞、卡钳夹紧补差额。旧的信号链图里被删掉的说明挪到这里：踏板只读意图，力从回收与液压两路按需分配，脚感不变、变的只是减速来源——能回收的先回收，不足的液压补。另外三条结论也留在文字里：电车没有发动机真空源，所以电子化是基线，One-Box 已是主流（2026 上半年前装约 64%，行业报道口径）；EMB 是干式下一步（四轮电机直接夹钳、取消制动液与管路，2026 年进入量产元年）；冗余底线是电控全失效仍能机械制动，技术要求见 GB 21670-2025（2026-01-01 实施）。原图画的是 One-Box 形态的信号链骨架：实际方案里稳定控制（ABS/ESC）逻辑与建压单元的关系、冗余回路的拓扑各有不同，图中不展开；「感觉模拟器」在部分方案里由弹簧阻尼机构实现、部分由电机模拟。搭载率与 EMB 量产节奏随时间变化快，图中口径截至 2026 年 9 月的行业报道，引用前请再核实。

### 主线位置

当前: 4

标题: 它在「智能化与底盘」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 谁负责 —— 辅助驾驶分级与责任分界
2. 靠什么看、怎么想 —— 感知硬件与决策算法
3. 怎么交互 —— 智能座舱与车机生态
4. 怎么执行 —— 线控转向与线控制动
5. 悬架与底盘域 —— 软硬高低怎么调、谁在协调
6. 手感与噪声 —— 底盘调校与整车 NVH
7. 泊车闭环 —— 感知加线控最容易落地的场景

### 正文分点

#### 从真空助力到电控建压：动力形式倒逼的电子化

燃油车的制动助力是一个巧妙的「免费午餐」：发动机运转时进气歧管产生负压，踩刹车时用它放大腿部力量——结构简单、成本极低。电车没有发动机，这份免费午餐没了：纯电行驶时没有真空源，增程与插混也只在发动机工作时才有。于是电子化从「升级项」变成了「必选项」：要么电子助力器模拟真空助力的脚感，要么干脆走线控路线。这就是为什么线控制动在油车上是高端配置、在电车上是默认基线——不是技术信仰，是动力形式的必然。形态上，从 Two-Box（助力器与稳定单元两个盒子）到 One-Box（集成一件），集成度提升带来重量、成本与踏板解耦度的三重改善，One-Box 由国际大厂带成标杆后已被本土厂商大量替代（伯特利 2021 年国内首家量产）。

#### 解耦的价值：回收、液压、脚感三件事分家

解耦前，踏板与卡钳机械相连，「踩多少 = 液压给多少」，动能回收只能在踏板行程之外叠加（油车式的刹车与回收互相打架）。解耦后三件事各自独立：踏板只读「你想减多少速」；控制器先安排电机反拖发电（回收的上限受电池温度、SOC（电池剩余电量）与功率约束，策略归 [[regen-braking]]），差额由电机建压推动卡钳补足；脚感由感觉模拟器独立生成，与真实液压压力脱钩。三个直接结果：其一，回收与摩擦制动的切换无感——这是电车「一脚刹车半脚是充电」的体验来源；其二，AEB 等自动紧急制动不经过踏板直接建压，响应更快；其三，脚感可以按车型性格标定——运动型偏沉、舒适型偏线性，同一套硬件标出不同性格。

#### 干式 EMB：把制动液也取消掉

One-Box 仍是「湿式」——液压油与制动管路还在，只是建压改由电机。EMB（电子机械制动）走得更远：每个车轮装电机直接驱动制动钳，液压系统整体消失。收益是结构性的——响应无管路延迟（行业口径比液压快数倍）、四轮制动力按轮独立控制（与稳定控制天然融合）、免维护制动液、重量与布置空间也省；难处在安全——四个执行器各自要冗余供电与备份控制，失效模式的安全论证量大，且高温工况下电机直接夹钳的热管理是新课题。2026 年被业内称为 EMB 量产元年：本土供应商率先量产上车、国际大厂方案跟进（车型与节奏以厂商公告为准）。从真空助力到 One-Box 再到 EMB，制动这条线与转向一样，走的是「机械与液压逐步退场、电信号全面接管」的同一条路。

#### 冗余与标准：制动是安全执行的底线

制动是整车安全等级最高的执行器之一，线控化的每一步都要过安全关。One-Box 的底线设计是「电控全失效仍能机械制动」：内部保留独立的液压冗余回路，控制器失效时退到纯液压模式（脚感变硬、助力消失，但制动能力保留）；EMB 则要求每个车轮执行器有独立供电与通信备份。中国乘用车制动的强制性国标 GB 21670-2025 于 2026 年 1 月 1 日起实施、代替 2008 版——新标准发布时间恰在 EMB 量产元年之前，为新型电子制动方案的技术要求与试验方法提供了现行依据（条文表述以标准原文为准）。读者读配置表时的口径提醒：「线控制动」在电车上几乎是标配（EHB 已是基线），宣传点应该看的是 One-Box 还是 EMB、冗余怎么设计——而不是「有没有线控」本身。

### 使用场景

**什么时候用**

- 看电车配置表时，用它分清制动方案的代际：真空泵过渡方案、One-Box、EMB——配置表上「线控制动」四个字要问是哪一种

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>宣传「线控制动」</span><span class="mk-tag blue">问是哪一代</span></div><div class="mk-row between"><span class="mk-tag gray">One-Box：湿式主流</span><span class="mk-tag gray">EMB：干式起步</span></div></div>
```

- 讨论「单踏板模式」与刹车脚感时，用它理解来源：回收与液压的分配是控制器按意图算的，脚感是模拟器标出来的

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>松踏板就减速</span><span class="mk-tag blue">回收先行 · 液压兜底</span></div><div class="mk-row between"><span class="mk-tag gray">脚感 = 标定</span><span class="mk-tag gray">与液压压力脱钩</span></div></div>
```

**什么时候不用**

- 不要把「刹车脚感软」直接归咎于线控制动：解耦后脚感由标定决定，软是标定取向，不是技术缺陷

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">脚感软 = 线控不行</span><span>是标定取向问题</span></div><div class="mk-row between"><span class="mk-tag gray">同一套硬件</span><span class="mk-tag gray">能标出不同性格</span></div></div>
```

- 不要把「没有制动液」当成绝对优点：EMB 省掉的是维护与管路，换来的是冗余供电与热管理的全新难题，代际优势要连代价一起看

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">EMB 全面优于 EHB</span><span>代价在供电与热</span></div><div class="mk-row between"><span class="mk-tag gray">响应与控制是真收益</span><span class="mk-tag gray">安全论证量更大</span></div></div>
```

### 容易混淆

- vs **线控制动与能量回收**：回收是「用发电来减速」的能量策略，线控制动是「踏板与卡钳解耦」的执行架构——解耦让两者配合顺畅，但回收不是线控制动本身（策略归 [[regen-braking]]）。
- vs **EHB 与 EMB**：都是线控制动，EHB 仍是「湿式」（电机建压、液压传力到卡钳），EMB 是「干式」（电机直接夹钳、无制动液）。One-Box 是 EHB 的集成形态，不等于 EMB。
- vs **感觉模拟器与真实液压**：解耦后脚下的感觉是模拟出来的，真实制动力在卡钳上——「踩着软」不代表「刹不住」，判断制动能力看测试成绩不看脚感。
- vs **线控制动与制动失效**：线控不等于不可靠——One-Box 保留独立液压冗余、EMB 配独立供电备份，「电控全失效仍能机械制动」是底线设计；失效逻辑归 [[functional-safety]] 的方法论管。

### 选择题

冬天，某电车在低电量状态下松开油门，发现动能回收的减速感比平时弱了很多。用本条的框架解释，最合理的是？

- A. 线控制动系统低温失效，制动能力下降
- B. 回收力度受电池状态（低温、高 SOC 时可充入的功率受限）约束，控制器减少电机反拖——而踏板意图对应的总减速由液压差额补上，制动能力不变，只是「回收那股力」变小了
- C. 说明这辆车没有线控制动，回收与液压是两套独立系统

答案: B

解析: 解耦架构下，控制器按踏板意图先安排回收、差额液压补足——回收力度随电池温度与 SOC 动态调整（低温、满电时可充功率受限），减弱的是「回收那股力」，总减速由液压补齐，制动能力不受影响。A 混淆了「回收力度调整」与「制动失效」；C 恰好说反——正是有了线控制动的解耦，回收与液压的混合才能做到无感。

### 告诉 AI

请把「线控制动」讲成「动力形式倒逼 + 解耦红利」两层。第一层：电车没有发动机真空源，电子制动是基线而非选配；形态从 Two-Box 到 One-Box（博世 IPB 为标杆、伯特利 2021 年国内首家量产），2026 上半年国内乘用车 EHB 前装搭载率约 63.7%、One-Box 约 52.3%（2026 年 9 月行业报道口径）；干式 EMB（四轮电机直接夹钳、取消制动液）2026 年进入量产元年，本土供应商率先量产、国际厂商跟进（以厂商公告为准）。第二层：解耦的红利——回收先上、液压补差额（策略归 regen-braking），AEB 直接建压更快，脚感由感觉模拟器独立标定；代价与底线——冗余设计（One-Box 保留独立液压回路、EMB 配独立供电），中国强制性国标 GB 21670-2025 于 2026-01-01 实施代替 2008 版。引用搭载率与「EMB 元年」等说法注明行业报道口径与时间，不写投资建议、不做企业排名（厂商只作为事实举例）。边界：回收与液压的协调策略归 350 regen-braking，底盘域统筹归 785 chassis-domain，滑板底盘归 245 skateboard-chassis，脚感标定归 790 chassis-tuning，冗余方法论归 660 functional-safety，续航与电池影响归 610 battery-degradation。

### 接下来学什么

- [[air-suspension]] —— 顺势：执行层的第三块——悬架的软硬高低怎么调
- [[regen-braking]] —— 深入：回收与液压的分配策略怎么定
- [[functional-safety]] —— 深入：制动冗余的安全方法论出处

### 来源

- 国家标准全文公开系统检索页：GB 21670-2025《乘用车制动系统技术要求及试验方法》（强制性国标；2025-05-30 发布、2026-01-01 实施，代替 GB 21670-2008）：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=21670
- Wikipedia「Regenerative brake」（延伸阅读：电机反拖发电制动的原理与车载应用背景）：https://en.wikipedia.org/wiki/Regenerative_brake
- Wikipedia「Anti-lock braking system」（延伸阅读：车轮防抱死与电控制动的技术底座）：https://en.wikipedia.org/wiki/Anti-lock_braking_system
