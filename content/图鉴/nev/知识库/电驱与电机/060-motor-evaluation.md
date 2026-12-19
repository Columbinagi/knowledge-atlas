## 060. 车用电机评价指标

- id: `motor-evaluation`
- 分类: `c4`
- 英文名: Traction Motor Evaluation Metrics

### 你可能会说

> 评价一台车用电机到底好不好，该看哪几个数？为什么宣传页上永远只给你看峰值功率？

### 是什么

车用驱动电机的评价是一组互相牵制的指标——30 分钟持续与短时峰值功率、功率密度、最高转速、效率与高效区、NVH 与车规可靠性——GB/T 18488-2024 把它们定成统一考核框架，整车厂再在这个框架上比「谁取舍得好」。

### 详解

- 先分清两层：国标定的是「能不能上车」的硬门槛（安全性、基础性能、可靠性试验），整车对比看的是「取舍好不好」——两层的指标名字相近，用途完全不同。
- 最容易被宣传玩坏的是功率双口径：国标 2024 版考核的是 30 分钟持续功率（新增）与短时峰值功率（乘用车 M1/N1 类持续 10 秒）——「峰值 220 kW」不附带持续时间与持续功率，就是一个没有分母的分子。
- 功率密度同理：峰值还是持续作分子、整机还是电机本体作分母，四种组合数值差得远。行业常见的「4 kW/kg 以上、先进 6–7」说的是峰值功率除以电机本体质量——不交代口径的功率密度，不能拿来比较。

### 先知道

- 电驱系统（见 [[edrive-system]]）
- 效率 MAP（见 [[efficiency-map]]）
- 永磁同步电机（见 [[pmsm]]）

### 别名

电机评价指标、性能指标体系、电机考核指标

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：先过国标硬门槛（能不能上车），过了门槛才谈整车对比（取舍好不好），两层指标名字相近、用途不同。"><defs><marker id="mk-motor-eval-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-motor-eval-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-motor-eval-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-motor-eval-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-motor-eval-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-motor-eval-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="24" y="76" width="160" height="68" rx="8" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><text x="104" y="102" text-anchor="middle" fill="var(--brand)">国标硬门槛</text><text x="104" y="126" font-size="12" text-anchor="middle" fill="var(--text-2)">能不能上车</text><line x1="190" y1="110" x2="214" y2="110" stroke="var(--brand)" stroke-width="2" marker-end="url(#mk-motor-eval-b)"/><text x="202" y="56" font-size="12" text-anchor="middle" fill="var(--text-3)">先过门槛</text><rect x="216" y="76" width="160" height="68" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/><text x="296" y="102" text-anchor="middle" fill="var(--brand)">整车对比</text><text x="296" y="126" font-size="12" text-anchor="middle" fill="var(--text-2)">取舍好不好</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="矩阵视图：功率密度一个数字的四种口径——两行是分子（峰值功率、持续功率），两列是分母（电驱整机质量、电机本体质量）；高亮格「峰值功率÷电机本体质量」为车用主流口径，4 kW/kg 以上、先进 6–7；「持续功率（额定）÷整机质量」为工业电机口径，普遍低于 1 kW/kg；另两格留空。"><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="84" y="34" width="310" height="176" fill="var(--surface)" stroke="var(--border-light)" stroke-width="1"/><line x1="244" y1="34" x2="244" y2="210" stroke="var(--border-light)" stroke-width="1"/><line x1="84" y1="122" x2="394" y2="122" stroke="var(--border-light)" stroke-width="1"/><rect x="244" y="34" width="150" height="88" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><rect x="84" y="122" width="160" height="88" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.2"/><text x="164" y="24" text-anchor="middle" fill="var(--text-2)">电驱整机质量</text><text x="319" y="24" text-anchor="middle" fill="var(--text-2)">电机本体质量</text><text x="4" y="82" fill="var(--text)">峰值功率</text><text x="4" y="170" fill="var(--text)">持续功率</text><text x="319" y="82" font-size="12" text-anchor="middle" fill="var(--text)">车用 ≥4，先进 6–7 kW/kg</text><text x="164" y="170" font-size="12" text-anchor="middle" fill="var(--text-2)">工业电机普遍低于 1 kW/kg</text></g></svg>
```

### 一句话

没有一项指标能单独代表好电机：转速、功率密度、效率、NVH 互相抢余量，评价的本事在于看懂它在约束下把取舍做向了哪边。

### 演示注解


图注：流程视图——先过国标门槛，再谈整车取舍。

示意：左右两列分别对应国标考核与整车选型视角，条目为框架性列举；具体限值以标准文本与产品技术文件为准。

门槛侧条目包括 30 分钟持续转矩/功率、峰值功率（乘用车持续 10 s）、最高工作转速、效率 ≥85% 与高效区占比、控制精度、耐电压、IP 防护、1.1 倍超速；对比侧条目包括功率密度（注意口径）、持续/峰值比、CLTC 工况效率、NVH、成本与集成度。

图注：矩阵视图——分子×分母四种口径，高亮格为车用主流口径。

示意：行＝分子（峰值/持续功率），列＝分母（电驱整机/电机本体质量）；工业电机的额定功率按持续功率归行；数值与出处见正文「功率密度：一个数字，四种口径」。

### 主线位置

当前: 7

标题: 它在「电驱与电机」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 电驱总成 —— 它是一整套总成，不是一台电机
2. 电机本体 —— 为什么主流是永磁同步
3. 绕组与冷却 —— 扁线与油冷：把功率密度顶上去
4. 其他技术路线 —— 异步电机与轴向磁通
5. 控制器与功率器件 —— 直流怎么变成三相交流
6. 传动 —— 降速增扭，落到车轮
7. 考核 —— 效率图与评价指标

### 正文分点

#### 峰值与持续：2024 版国标把话说死了

老国标时代，「额定功率」的口径各说各话。GB/T 18488-2024 直接给了两个带时间的考核项：30 分钟持续转矩与持续功率（新增，考核热能力——30 分钟撑不住的「持续」是假的），以及短时峰值功率——M1/N1 类（乘用车）持续时间 10 秒、其他车辆 30 秒，考核瞬时过载。也就是说，标准文本里「峰值」自带时间标签，宣传里不带的，就是有意省掉了分母。

由此得到一个实用的鉴别指标：持续/峰值比。同样标 200 kW 峰值的两台电机，一台持续 90 kW、一台持续 70 kW，热能力与真实能力不在一个档次。连续爬坡、高速巡航、反复急加速时，决定动力「不掉链子」的是持续那一栏——峰值只在超车那几秒作数。

#### 功率密度：一个数字，四种口径

四种口径见顶部「功率密度四种口径」矩阵图：分子两种（峰值功率、持续功率）、分母两种（电驱整机质量、电机本体质量），组合出四个数值。行业常见的「主流 4 kW/kg 以上、先进 6–7」是峰值功率除以电机本体质量；工业电机习惯报额定功率除以整机质量，普遍低于 1——两组数差着一个量级，却常被放在一起「对比」。

看懂口径之后，这个指标才真正有信息量：同样的峰值/本体口径下，从 4 到 7 的进步，背后是扁线把槽塞得更满（铜损降下来）、油冷把热搬走（持续撑起来）、高转速把扭矩需求降下来（接 [[pmsm]]、[[hairpin-motor]]、[[oil-cooled-motor]] 的链条）。功率密度是结果，前面几张卡讲的才是手段。

#### 指标互相牵制：评价是看取舍，不是挑冠军

这些指标没有免费的午餐。转速往上冲（16000 到 20000 rpm 以上），转子离心力与磁钢绑缚工艺的难度一起上；功率密度往上顶，热密度随之集中，水冷不够要上油冷；效率每抬高一个百分点，扁线、油冷、碳化硅、齿轮修形都在后面标着价；NVH 想安静，修形与壳体刚度同样是钱。每一次「指标变好」，都在别处付了账。

所以看一台电机，正确的姿势是把参数表放回整车定位里读：性能车把峰值与转速推向极限、牺牲成本；经济型车把持续能力与成本放前面、峰值够用就好。国标那一排硬门槛（耐电压、IP 防护、1.1 倍最高转速超速 2 分钟、控制精度）把「安全与可靠」兜了底，各家的差异集中在取舍上。看懂取舍，就看懂了这台电机——也看懂了这张图鉴从电驱系统一路讲到这里的那条主线。

#### 指标过门槛、整车上却「掉链子」：失效现象与判据

现象：台架参数全过、宣传峰值亮眼，实车连续爬坡或长时间高速巡航时功率被限制，仪表提示「动力受限」，加速明显变肉。现场判据：按 GB/T 18488-2024《电动汽车用驱动电机系统》的 30 分钟持续功率做台架复核——若输出功率在 30 分钟内因绕组温度或冷却液出口温度触及保护阈值而跌落，实测持续功率比铭牌标称值低 10% 以上（验收容差建议按产品技术文件锁定），或持续/峰值比明显低于同定位车型的常见区间（乘用车多在 40%–60%，典型量级），就说明热能力没有撑起标称的持续能力。处置：选型与验收一律以 30 分钟持续功率为准，热管理按持续损耗而不是峰值损耗设计；整车端把连续爬坡与高速巡航纳入热平衡验证，而不是只做单次加速——峰值只在那几秒里成立，持续才是用户每天都在用的那一栏。

### 使用场景

**什么时候用**

- 看到峰值功率宣传，追问持续时间与持续功率

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag orange">峰值 220 kW</span><span class="mk-tag gray">持续多久？</span></div><div class="mk-row between"><span>持续功率</span><span class="mk-tag blue">请给 30 min 那一栏</span></div><div class="mk-row between"><span>持续/峰值比</span><span class="mk-tag green">真实能力的标志</span></div></div>
```

- 看功率密度，先补全分子分母

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag blue">6.5 kW/kg</span><span class="mk-tag gray">什么口径？</span></div><div class="mk-row between"><span>分子</span><span class="mk-tag gray">峰值 / 持续</span></div><div class="mk-row between"><span>分母</span><span class="mk-tag gray">整机 / 电机本体</span></div></div>
```

**什么时候不用**

- 拿车用峰值/本体口径与工业额定/整机口径互比

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">车用 4–7 kW/kg</span><span class="mk-tag gray">峰值 · 本体</span></div><div class="mk-row between"><span class="mk-tag red">工业 &lt;1 kW/kg</span><span class="mk-tag gray">额定 · 整机</span></div><div class="mk-alert">⚠ 分子分母都不同，不可直接比</div></div>
```

- 只看性能参数、跳过车规门槛

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag blue">性能好看</span><span class="mk-tag red">门槛没过</span></div><div class="mk-alert">⚠ 耐电压 · IP 防护 · 超速试验 · 功能安全，一样都不能少</div></div>
```

### 容易混淆

- vs **额定功率**：旧口径词。GB/T 18488-2024 用「30 分钟持续功率」替代了含混的「额定」，两者数值接近但考核条件明确——看新国标条款，别看宣传册写法。
- vs **能效等级（IE3 / IE4）**：那是工业电机的 IEC 能效分级体系，车用驱动电机没有 IE 等级，对应物是 GB/T 18488 的「最高效率 ≥85% + 高效区占比」——一个考额定点，一个考全域。
- vs **电驱系统指标**：电机本体的功率与效率，和含控制器、减速器的系统级指标不是一个口径。参数表若不注明层级，先问再说——这也是[[edrive-system|电驱系统]]那张卡讲「按总成考核」的原因。

### 选择题

两台定位相同的乘用车电机：A 峰值 200 kW、30 分钟持续 70 kW；B 峰值 180 kW、30 分钟持续 90 kW。哪台的持续能力更强，为什么？

- A. A，峰值功率更大
- B. B，持续/峰值比 50% 对 35%，热能力撑得起更长的持续输出
- C. 一样，因为峰值接近

答案: B

解析: 持续能力看 30 分钟那一栏与持续/峰值比。B 的比值是 90/180 = 50%，A 只有 70/200 = 35%——A 的 200 kW 依赖短时过载，长时间高负载会先触及热限。峰值只在几秒的超车工况作数，连续爬坡与高速巡航拼的是持续栏。

### 告诉 AI

查某款车驱动电机的完整参数：峰值功率及其持续时间（10 s 还是 30 s）、30 分钟持续功率、最高转速、功率密度及其口径（峰值还是持续、整机还是电机本体）、系统级效率与高效区占比，逐项注明来源与发布时间。缺哪项直接写「未公开」，不要把峰值当持续、也不要跨口径换算。

### 接下来学什么

- [[start-here]] —— 「电驱与电机」主线到此收官：去图鉴总览看全站地图
- [[edrive-system]] —— 回到主线起点：效率连乘链的那一环

### 来源

- GB/T 18488-2024《电动汽车用驱动电机系统》官方全文：30 分钟持续转矩/功率、峰值持续时间（M1/N1 类 10 s）、效率与高效工作区、控制精度、超速与耐电压条款（国家标准全文公开系统）：https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=357BEAB88E0A32A0375FE08E07DA5648
- 新国标 GB/T 18488-2024 学习笔记：逐条解读 30 分钟持续、峰值持续时间、IP 分级与超速试验（汽车测试网）：https://www.auto-testing.net/news/show-122418.html
- 车用驱动电机可靠性试验方法：S1 持续转矩定义与峰值功率持续时间的历史口径（纯电动乘用车 30 s，汽车测试网）：https://www.auto-testing.net/news/show-113133.html
- 驱动电机额定功率与峰值功率的标定差异及选型口径（专用车行业解读）：https://www.clqco.com/global_trade/288235.html
