## 020. 能量回收与制动协调

- id: `regen-braking`
- 分类: `c10`
- 英文名: Regenerative Braking

### 你可能会说

> 「松开电门车就自己减速，是不是电动车不用踩刹车了？」「宣传说回收能增加续航百分之十几，这数字怎么算出来的？」

### 是什么

能量回收是让驱动电机在减速时反过来当发电机，把车轮的动能转成电能存回电池；制动协调（blending）则是控制层决定同一脚减速里多少力来自电回收、多少来自机械刹车，并让两者衔接得让人无感。

### 详解

- 它的本质是「电机的可逆」：驱动时电池放电、电机出力推车；减速时车轮经传动机构反拖电机，永磁同步电机进入发电工况，把动能变成电能、再存成电池里的化学能——减速的力不是额外加的，就来自「发电的负担」，发电电流越大，反向扭矩越大，车减得越急。
- 回收能出多少力，先过三道关：电池此刻收不收（满电、低温时充电接受能力变差，回收受限——特斯拉车主手册明确「电池温度较低或已充满电，能量回收制动可能受限」）；电机发多大（发电扭矩与功率有上限）；乘坐舒不舒适（减速度不能突兀，顿挫会晕车）。
- 制动协调回答的是分配问题：日常轻减速，电回收可以全覆盖；减速度需求超过回收上限时，机械刹车补足差值；紧急制动以机械刹车为主保证安全。博世现行产品页口径：踏板解耦的方案在减速度至约 0.3g 时仍可近全额回收制动能量，混动车里基于真空助力器的方案约 0.15g。
- 承接协调的硬件底座是「踏板解耦」的电子制动：把「驾驶员踩多深」与「液压出多大力」拆开，控制器才能自由分配电与液压的比例而不惊动脚感；当前主流集成形态是 One-box（助力与稳定控制合进一个模块）。
- 为什么回收永远替代不了刹车：满电收不进、低温收得慢、发电扭矩有上限，且安全底线要求机械刹车独立待命——特斯拉手册直接写明「请勿依靠能量回收制动或停止模式保证安全」。

### 先知道

- 三电能量流（见 [[energy-flow]]）
- 动力电池（见 [[battery-system]]）

### 别名

能量回收、动能回收、再生制动、制动能量回收、能量回收制动、协调式能量回收、CRBS

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：顶部一条按减速度需求展开的分段条，浅色段为电回收可覆盖的日常减速，深色段为机械刹车补足的重刹区间，分界标注约 0.3g；下方是能量回充链，车轮经发电的电机把电能送回电池。"><defs><marker id="mk-regen-braking-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-regen-braking-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-regen-braking-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-regen-braking-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-regen-braking-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-regen-braking-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="30" y="44" width="220" height="34" fill="var(--brand-light)"/><rect x="250" y="44" width="120" height="34" fill="var(--gray-5)"/><rect x="30" y="44" width="340" height="34" rx="4" fill="none" stroke="var(--border)" stroke-width="1.4"/><text x="140" y="65" text-anchor="middle" fill="var(--text)">电回收</text><text x="310" y="65" text-anchor="middle" fill="var(--text-2)">机械刹车</text><line x1="250" y1="38" x2="250" y2="84" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="3 3"/><text x="250" y="30" font-size="12" text-anchor="middle" fill="var(--text-3)">≈0.3g</text><line x1="150" y1="80" x2="196" y2="142" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen-braking-b)"/><rect x="24" y="146" width="78" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="63" y="168.55" text-anchor="middle" fill="var(--text-2)">车轮</text><line x1="104" y1="164" x2="146" y2="164" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen-braking-b)"/><rect x="150" y="146" width="96" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="198" y="168.55" text-anchor="middle" fill="var(--text-2)">电机（发电）</text><line x1="248" y1="164" x2="280" y2="164" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen-braking-b)"/><rect x="282" y="146" width="78" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="321" y="168.55" text-anchor="middle" fill="var(--text-2)">电池</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：车轮动能依次经过电池收不收、电机发多大、人舒不舒服三道关，输出回收出力；任一关收紧，回收受限，缺口由机械刹车补位。"><defs><marker id="mk-regen2-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-regen2-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="140" y="8" width="120" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.5"/><text x="200" y="27.55" text-anchor="middle" fill="var(--text-2)">车轮动能</text><line x1="200" y1="40" x2="200" y2="52" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen2-b)"/><rect x="120" y="54" width="160" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><text x="200" y="73.55" text-anchor="middle" fill="var(--brand)">电池收不收</text><line x1="200" y1="86" x2="200" y2="98" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen2-b)"/><rect x="120" y="100" width="160" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><text x="200" y="119.55" text-anchor="middle" fill="var(--brand)">电机发多大</text><line x1="200" y1="132" x2="200" y2="144" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen2-b)"/><rect x="120" y="146" width="160" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><text x="200" y="165.55" text-anchor="middle" fill="var(--brand)">人舒不舒服</text><line x1="200" y1="178" x2="200" y2="190" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen2-b)"/><rect x="140" y="192" width="120" height="30" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.5"/><text x="200" y="211.55" text-anchor="middle" fill="var(--on-brand)">回收出力</text><line x1="280" y1="69" x2="293" y2="102" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#mk-regen2-t3)"/><line x1="280" y1="115" x2="293" y2="118" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#mk-regen2-t3)"/><line x1="280" y1="161" x2="293" y2="134" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#mk-regen2-t3)"/><rect x="294" y="90" width="102" height="56" rx="8" fill="var(--gray-5)" stroke="var(--border)" stroke-width="1.5"/><text x="345" y="122.55" text-anchor="middle" fill="var(--text-2)">机械刹车补位</text></g></svg>
```

### 一句话

电回收是「省电的减速」，机械刹车是「保命的减速」：日常那一半交给电机发电，需求一超上限液压立刻补上——衔接得无感，就是制动协调。

### 演示注解


图注：流程视图——日常减速靠电回收，重刹由机械刹车补位。

示意图：横条按减速度需求分两段，浅色段为电回收可覆盖的日常减速区间，分界取博世官方约 0.3g 口径，不同车型与方案的实际上限不同；下方链条是能量路径——车轮经发电的电机把电能回充进电池。回收出力还要过三道关（电池温度、SOC 窗口、电机转速与扭矩上限），任一关收紧分界线就整体左移，缺口由机械刹车即时补足；实际分配策略由各家标定决定，图中只示形态。

图注：流程视图——回收出力要过的三道关。

示意：三道关串联，任一关收紧回收就受限，虚线汇入「机械刹车补位」表示缺口由机械刹车即时顶上；各关收放的具体条件与口径见正文「回收的物理」。

### 主线位置

当前: 1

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

#### 回收的物理：车轮反过来拖电机发电

[[energy-flow|能量流]]那张卡讲正向路「电从电池流向车轮」，本条讲反向那条路：减速时车轮经传动机构反拖电机转子，永磁同步电机进入发电工况，绕组感应出电流，经电控回充到高压电池——动能变成电能，再存成化学能；减速的力来自「发电的负担」，发电电流越大，反向扭矩越大，车减得越急。博世的说法很朴素：电机切到发电机模式，像自行车磨电灯那样把一部分动能变成电存进高压电池，发电阻力同时让车减速（博世官方产品页，2026-10 检索）。

但回收能出多少力，先过三道关（见顶部闸门图）：电池此刻收不收得下——充电接受能力随状态变化，特斯拉车主手册写得很直白：「如果电池温度较低或已充满电，能量回收制动可能受限」，受限时车辆会在松开加速踏板时自动实施常规制动，把减速感补齐（tesla.cn 车主手册，2026-10 检索）；电机发多大——发电扭矩与功率有上限，车速很低时发电能力也有限；人舒不舒服——减速度变化必须平滑，突兀的顿挫会让乘客不适。任一关收紧，回收就受限，缺口由机械刹车即时补位。「为什么收不进、收得慢」的温度与电量细节，归 [[temp-window|温度窗口]] 与 [[battery-system|动力电池]]，本条点到即止；回收（发电）工况如何考核，按 GB/T 18488—2024《电动汽车用驱动电机系统》的技术条件与试验方法，以该标准正文为准。

#### 制动协调：同一脚减速里，电与液压怎么分

驾驶员要的是一个总减速度，它由两部分拼出来：电回收负责的部分，加机械刹车负责的部分。协调控制器（行业常称 CRBS，协调式制动能量回收）按需求分配：日常轻减速电回收全覆盖；需求超过电回收上限时液压补足差值；紧急制动以机械刹车为主保证安全。这个上限有多高？博世现行产品页给的口径是：踏板解耦的方案（iBooster 与 ESP hev 组合，或把助力与稳定控制合一的集成式动力制动）在减速度至约 0.3g 时仍可近全额回收——0.3g 大约相当于城市道路里一脚从容不急的刹车；而混动车里基于真空助力器的方案只能做到约 0.15g（博世官方产品页，2026-10 检索）。换句话说，日常绝大多数减速电回收都够用，摩擦刹车全力介入被压缩到急减速、极低速与静止。

分配的自由度来自「踏板解耦」：把「驾驶员踩了多深」和「液压实际出多大力」拆开，控制器才能在电与液压之间自由调配而不惊动驾驶员的脚。承载这套逻辑的硬件，当前主流形态是 One-box——把制动助力与 ESP 稳定控制合进一个模块（线控底盘行业专题报告口径，2026-03）。即使协调失效，机械刹车仍在：特斯拉手册明确，即使能量回收制动不可用，踩下制动踏板仍可正常停车。所以记住这句分工：回收是「省电的减速」，刹车才是「保命的减速」。术语上也不必纠结叫法：「能量回收」「动能回收」「再生制动」讲的是同一件事，GB/T 19596—2017《电动汽车术语》是电动汽车术语的国标口径，本卡用词以它和行业通行叫法为准（具体术语条文以标准正文为准）。

#### 单踏板模式与宣传数字怎么读

回收有两种触发方式：松开加速踏板触发的滑行回收，与踩下制动踏板触发的制动回收——监管口径里分别叫 A 型与 B 型电力再生制动（工信部《乘用车制动系统技术要求及试验方法》征求意见稿，2024 年 5 月公开征求意见）。俗称的「单踏板模式」就是滑行回收调到很强的形态：松踏板的减速力度大到可以部分替代刹车，驾驶员多数时候只控制一个踏板。它最容易招误读的地方必须讲准：单踏板模式不是只有一个踏板，制动踏板一直在车上，强减速与紧急制动仍由它兜底——上述国标意见稿正是为此新增了「通过松开加速踏板实现的制动作用不能使车辆减速至停车」的要求，并给 A 型再生定位为「辅助制动」，引导驾驶员保留踩刹车的习惯（澎湃新闻，2024-05-31）。

宣传里的数字要先核口径再决定信多少。「制动能量回收率」说的是回收能量占制动总量的比例，博世「约 0.3g 内近全额回收」属于这一类口径；「回收贡献了多少续航」是另一个分母，工况不同数字可以差出数倍——市区还是高速、按 CLTC（中国轻型车测试工况，官方续航与电耗标定用的实验室测试循环）还是自己实测。截至本卡撰写（2026-10），本图鉴未查到主流车企或权威机构在统一工况口径下发布的「回收贡献续航百分比」——这类数字按「未公开」处理；再看到「回收增加续航 X%」的宣传，先问三个问题：分母是什么、工况是哪个、出处是谁。

### 使用场景

**什么时候用**

- 看到「回收提升续航 X%」的宣传，先核口径再决定信多少

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>「回收提升续航 X%」</span><span class="mk-tag blue">先问分母</span></div><div class="mk-row between"><span>回收率 ≠ 续航贡献</span><span class="mk-tag orange">工况也要问</span></div></div>
```

- 开车时用「脚感」区分两种减速来源，判断回收在不在工作

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>松加速踏板的拖拽感</span><span class="mk-tag blue">电回收在工作</span></div><div class="mk-row between"><span>深踩制动踏板的扎实感</span><span class="mk-tag gray">机械刹车接管</span></div></div>
```

**什么时候不用**

- 不要把单踏板模式理解成「没有刹车踏板」，更不要依赖回收完成紧急减速

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>单踏板 = 取消了刹车</span><span class="mk-tag red">误读</span></div><div class="mk-row between"><span class="mk-tag gray">事实</span><span class="mk-tag gray">刹车踏板一直在车上</span></div></div>
```

- 不要在满电或低温时假设回收力道与平时一致

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>满电・低温回收照常给力</span><span class="mk-tag red">想当然</span></div><div class="mk-row between"><span class="mk-tag gray">事实</span><span class="mk-tag gray">回收受限，常规制动补位</span></div></div>
```

### 容易混淆

- vs **单踏板模式**：单踏板模式是滑行回收调到很强的驾驶模式，不是删掉刹车踏板——车下依然有两个踏板，强减速与紧急制动仍由制动踏板兜底；能量回收是底层技术，单踏板只是它的一种标定形态。
- vs **发动机制动 / 缓速器**：燃油车靠发动机泵气阻力或缓速器把动能直接磨成热散掉；能量回收把动能变成电存回电池——减速的手感相似，能量的去向完全不同，后者越刹越「赚」。
- vs **One-box / Two-box**：这不是两套刹车原理，而是电子制动硬件的两种集成形态——One-box 把助力与稳定控制合进一个模块，Two-box 拆成助力器与稳定控制两个模块；两者都能做协调回收，区别在集成度、成本与冗余设计，不在「有没有回收」。

### 选择题

同一辆车满电状态下松开加速踏板，发现减速比平时「软」了一点。下面哪个解释是对的？

- A. 回收系统坏了，车辆已经失去减速能力，必须立刻停车检修
- B. 满电时电池的充电接受能力受限，电回收被限制；系统会用常规制动自动补齐缺口，松踏板的减速感可以保持一致
- C. 说明该车没有装 One-box，电回收与机械刹车无法协调

答案: B

解析: 电池满电或低温时回收受限，是三重约束里「电池收不收」的体现；特斯拉车主手册明确受限时车辆会自动实施常规制动，松开加速踏板的减速感保持一致。回收受限不等于刹车失效——机械刹车始终独立待命；有无 One-box 只影响协调的硬件集成形态，与这一现象没有直接关系。

### 告诉 AI

请讲能量回收与制动协调时，按三层说清：回收的物理（电机发电工况、动能变电能再存化学能）、三重约束（电池充电接受能力、电机发电上限、乘员舒适度）、电与液压的分配（blending / CRBS 及其减速度上限口径）。引用减速度上限、回收效率、续航贡献等数字时，注明出处、年份与分母口径（是「回收率」还是「续航贡献」），查不到权威出处的直接写「未公开」，不要用行业平均值补位。解释单踏板模式时必须说明制动踏板仍然存在且是安全底线，禁止使用「没有刹车」或「取消刹车」的表述。

### 接下来学什么

- [[three-electric-division]] —— 下一站：续航、动力、充电速度，各归哪套系统负责
- [[battery-system]] —— 回看：电池的充电接受能力怎么限制回收

### 来源

- 博世官方「模块化与集成式制动系统」产品页（集成式动力制动 IPB 把制动助力与 ESP 功能合于单一单元、无真空依赖；减速度至约 0.3g 可近全额回收制动能量；混动车型真空助力方案约 0.15g；2026-10 检索）：https://www.bosch-mobility.com/en/solutions/driving-safety/modular-and-integrated-braking-systems
- 博世官方「能量回收制动系统」页（电机切入发电工况原理；发电制动多数场景已足够，扭矩不足时由摩擦刹车补足，摩擦刹车全力用于急减速、极低速与静止；回收系统有助于增加电混车型续航；2026-10 检索）：https://www.bosch-mobility.com/en/solutions/driving-safety/regenerative-braking-systems/
- 特斯拉车主手册（tesla.cn，Model Y《制动和停止·能量回收制动》节：松开加速踏板即回收、踩下制动踏板时也可能回收；「如果电池温度较低或已充满电，能量回收制动可能受限」，受限时自动实施常规制动；「请勿依靠能量回收制动或停止模式保证安全」；2026-10 检索）：https://www.tesla.cn/ownersmanual/modely/zh_cn/GUID-3DFFB071-C0F6-474D-8A45-17BE1A006365.html
- 澎湃新闻（2024-05-31，工信部《乘用车制动系统技术要求及试验方法》等五项强制性国标征求意见稿报道：加速踏板回收俗称单踏板模式、对应 A 型电力再生制动；新增「松开加速踏板的制动作用不能使车辆减速至停车」要求；A 型定位为辅助制动；单踏板模式并非只有一个加速踏板）：https://m.thepaper.cn/newsDetail_forward_27575387
- 电子工程专辑《2026 线控底盘专题报告》（2026-03-24：目前 EHB One-box 为主流方案；EMB 完全线控方案量产在途）：https://www.eet-china.com/mp/a482811.html
- GB/T 18488—2024《电动汽车用驱动电机系统》：驱动电机系统技术条件与试验方法的引用基准（回收/发电工况的考核项以标准正文为准）。
- GB/T 19596—2017《电动汽车术语》：本卡制动与能量回收相关术语的引用基准（具体术语条文以标准正文为准）。
