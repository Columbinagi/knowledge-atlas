## 015. 动力形式

- id: `powertrain-forms`
- 分类: `c7`
- 英文名: Powertrain Types

### 你可能会说

> 纯电、插混、增程到底差在哪？为什么都是带发动机的车，有的算新能源汽车，有的只算节能车？

### 是什么

动力形式指一辆车用哪几套车载能量源、以怎样的路径把能量送到车轮——现行口径下主要分纯电（BEV）、插电混动（PHEV）、增程（EREV）与不插电混动（HEV）四类；区别不在「有没有发动机」，而在电池能不能从电网充电、以及发动机能不能直接驱动车轮。

### 详解

- 两条判据定四种形式：电池能不能外接充电，区分开 HEV 与其余三类；发动机的机械能能不能直接到车轮，区分开插混与增程。两问一起问，四种形式的一次性分清。
- 学理分类与政策口径是两套账。按 GB/T 19596—2017《电动汽车术语》，增程式电动汽车列在混合动力电动汽车之下，行业里因此常说「增程是串联式插混」；而按国家统计局的统计口径，增程与插混同属「插电式混合动力汽车（含增程式）」，一起计入新能源汽车——HEV 则两边都不算。
- 形式之间没有「谁更先进」的排位，只有把发动机放在哪个位置的取舍：直驱、只发电、或两者兼有。位置不同，能量要多转换几次，这就是四种形式在高速与馈电工况下表现分化的根源。

### 先知道

- 三电系统总览（见 [[three-electric]]）
- 电驱系统（见 [[edrive-system]]）
- 整车构成（见 [[vehicle-systems]]）
- 电池与燃油是两类车载能量源

### 别名

纯电、插混、增程、不插电混动、BEV、PHEV、EREV、HEV

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：下方是电池经驱动电机到车轮的电驱链；上方发动机有两条去向，实线经传动直接驱动车轮对应插混，虚线经发电机给电池充电、再由电池驱动电机对应增程。"><defs><marker id="mk-powertrain-forms-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-powertrain-forms-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-powertrain-forms-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-powertrain-forms-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-powertrain-forms-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-powertrain-forms-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="30" y="132" width="86" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="73" y="154.55" text-anchor="middle" fill="var(--text-2)">电池</text><line x1="116" y1="150" x2="156" y2="150" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-powertrain-forms-b)"/><rect x="158" y="132" width="86" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="201" y="154.55" text-anchor="middle" fill="var(--text-2)">电机</text><line x1="244" y1="150" x2="314" y2="150" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-powertrain-forms-b)"/><circle cx="338" cy="150" r="22" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="338" y="155" font-size="12" text-anchor="middle" fill="var(--text-2)">车轮</text><rect x="30" y="40" width="86" height="36" rx="6" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.6"/><text x="73" y="62.55" text-anchor="middle" fill="var(--text-2)">发动机</text><line x1="116" y1="58" x2="156" y2="58" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-powertrain-forms-o)"/><rect x="158" y="40" width="86" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="201" y="62.55" text-anchor="middle" fill="var(--text-2)">发电机</text><text x="137" y="34" font-size="12" text-anchor="middle" fill="var(--orange)">发电</text><line x1="73" y1="40" x2="73" y2="24" stroke="var(--orange)" stroke-width="1.6"/><line x1="73" y1="24" x2="320" y2="24" stroke="var(--orange)" stroke-width="1.6"/><line x1="320" y1="24" x2="320" y2="128" stroke="var(--orange)" stroke-width="1.6"/><line x1="320" y1="128" x2="330" y2="136" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-powertrain-forms-o)"/><text x="196" y="16" font-size="12" text-anchor="middle" fill="var(--orange)">直驱</text><line x1="201" y1="76" x2="201" y2="88" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="73" y1="88" x2="201" y2="88" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="73" y1="88" x2="73" y2="130" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mk-powertrain-forms-b)"/></g></svg>
```

### 一句话

四种动力形式的区别可以压成两句问话：电池能不能插电充，发动机能不能直接推车轮——答案不同，就是不同的形式。

### 演示注解


图注：流程视图——发动机可直驱车轮（插混）或只发电（增程）。

示意图只画了可外接充电的三种（BEV、PHEV、EREV）；HEV 不能外充、电池容量小，电只来自发动机发电与制动能量回收，故未列入。图中「直驱」指发动机的机械能不经发电环节、直接传到车轮；箭头只表示能量流向，不代表功率大小。

纯电没有发动机，只走下方电池—驱动电机—车轮；插混两条发动机路径都可能出现；增程只有发电路径。图中箭头只表示能量流向，不代表功率大小。

### 主线位置

当前: 2

标题: 它在「整车与平台」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 整车构成 —— 一辆车拆成哪几大系统
2. 动力形式 —— 纯电、插混与增程怎么分
3. 平台与底盘 —— 一套底子衍生多款车
4. 分级与属性 —— 分级、风阻与质量
5. 开发流程 —— 一款车从立项到量产
6. 车身与制造 —— 车身结构到一体压铸
7. 整车安全 —— 安全框架到碰撞测试

### 正文分点

#### 两条边界：能不能插电、发动机能不能直接推车轮

把四种形式放在一起看，判断只需要两个问题。第一，车上那块电池能不能从电网充电：能外充的是纯电、插混与增程，不能外充的是 HEV，它的电只来自发动机发电与制动能量回收。第二，发动机的机械能能不能直接传到车轮：纯电没有发动机；插混的发动机既可以直驱车轮、也可以只发电；增程的发动机只带动发电机，车轮永远由驱动电机驱动，这也是它被称作「串联式」的原因。两问的答案不同，就是不同的动力形式。

由此还能得到一句更短的判据：车轮由谁推——纯电与增程永远是电机，插混可以不是电机；电从哪来——纯电只来自电网，插混与增程来自电网加燃油两处，HEV 只来自燃油与制动回收。

#### 归类口径：标准怎么分、政策怎么算

学理分类与政策口径要分开看。按 GB/T 19596—2017《电动汽车术语》，电动汽车分纯电动、混合动力、燃料电池三类；其中混合动力又可按结构分为串联、并联、混联，按外接充电能力分为可外充与不可外充，增程式电动汽车在其中单列。而按国家统计局的统计口径，新能源汽车只包括纯电动汽车、插电式混合动力汽车（含增程式）与燃料电池汽车。HEV 既不在统计口径内，在《乘用车企业平均燃料消耗量与新能源汽车积分并行管理办法》里也被归入「传统能源乘用车」。所以同一辆车在标准里叫什么、在统计里算不算，取决于用的是哪套口径，几套口径不能混着用。

#### 为什么会分化：多一次能量转换就多一次损失

四种形式的差别最终落在能量要转换几次，这也是行业里路线分化的技术根源。纯电的路径最短：电池的电直接驱动电机。增程的燃油要经过「化学能—机械能—电能—机械能」几次转换，发动机发出的电还要先整流、再逆变成三相交流才交给电机；插混则多留了一条发动机直驱车轮的机械通道，高速巡航时可以少绕一圈。据中国汽车报 2026-07-17 报道（数据口径来自乘联分会），2026 年上半年国内新能源乘用车批发中纯电占比 63.1%，插电混动批发 199.7 万辆、增程批发 50.4 万辆，其中增程是批发与零售双降的品类。这些数字描述的是市场结构，受政策、成本等多重因素影响，不能用来给四种形式排「谁更先进」；但能量路径的长短，是理解它们在效率与工况表现上为何分化的底层线索——每多一次转换，就多一次损失。

### 使用场景

**什么时候用**

- 判断一辆车的动力形式时，先问两个问题：能不能插电、发动机能不能直驱

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>能不能外接充电</span><span class="mk-tag blue">区分 HEV 与其他</span></div><div class="mk-row between"><span>发动机能不能直驱车轮</span><span class="mk-tag orange">区分 PHEV 与 EREV</span></div></div>
```

- 读销量、渗透率数字时，先确认是哪套口径：含不含 HEV、增程算在哪一类

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>BEV + PHEV + EREV + 燃料电池</span><span class="mk-tag blue">计入新能源汽车</span></div><div class="mk-row between"><span>HEV</span><span class="mk-tag gray">不计入新能源汽车</span></div></div>
```

**什么时候不用**

- 拿「有没有发动机」判断是不是新能源车：HEV 有发动机不算，增程只发电却算

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>HEV：有发动机、不能外充</span><span class="mk-tag red">不算新能源</span></div><div class="mk-row between"><span>EREV：发动机只发电、能外充</span><span class="mk-tag orange">算新能源</span></div></div>
```

- 用「谁更省油」一句话给四种形式排座次：结论随工况与口径变化，甚至可以相反

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>高速巡航 · 馈电状态</span><span class="mk-tag gray">直驱插混占优</span></div><div class="mk-row between"><span>市区低速 · 电量充足</span><span class="mk-tag gray">纯电与增程占优</span></div></div>
```

### 容易混淆

- vs **增程与插混**：两者都能外接充电，差别只在发动机是否与车轮相连——增程的发动机在任何工况下都不驱动车轮，只发电；插混的发动机可以直驱、也可以发电。所以在学理上二者同属混合动力，行业里也常说「增程是串联式插混」。也正因为插混多了一条机械直通路径，高速巡航时的高速效率通常更好，代价是结构更复杂、成本更高。
- vs **HEV 与 PHEV**：都带发动机与电机，最硬的差别是电池能不能从电网充电。PHEV 有外接充电口、纯电续驶里程较长，计入新能源汽车；HEV 没有外接充电口，电只来自发动机与制动回收，在统计与政策口径里不算新能源汽车。这一条只关乎牌照与政策口径，各地、各时期的具体待遇不同，不在这里展开。
- vs **串联 / 并联 / 混联**：这是按混动结构的另一套分法，与本条按「能不能外充」的分法互相交叉——同一台插混可以是并联或混联，增程则固定是串联。所以「增程属于串联式混动」说的是结构，不是形式名。

### 选择题

一辆车能加油也能插电充电，但发动机在任何工况下都只带动发电机、不驱动车轮。按本条口径，它属于哪种动力形式？

- A. HEV 不插电混动
- B. EREV 增程
- C. PHEV 插电混动（并联式）

答案: B

解析: 能插电充电，先排除 HEV；发动机不驱动车轮、车轮始终由电机驱动，说明是串联结构，即增程。插混的发动机可以直驱车轮，这是它与增程最硬的差别。注意归类口径：在统计口径里，增程仍计入「插电式混合动力汽车（含增程式）」，与插混同归新能源汽车。

### 告诉 AI

请解释纯电、插混、增程、不插电混动时，用两条判据把它们分开：电池能不能外接充电、发动机能不能直接驱动车轮。凡涉及占比、销量或油耗比较，请注明统计口径（批发还是零售、含不含增程与出口）、工况与时间；查不到权威数字就写「未公开」，不要用行业平均值补位，也不要把某一套口径的结论套到另一套上。

### 接下来学什么

- [[car-platform]] —— 下一站：整车平台，一套底子怎么衍生出多款车
- [[vehicle-segments]] —— 同一主题的尺寸与分级：A、B、C 级车差在哪

### 来源

- GB/T 19596—2017《电动汽车术语》的汽车分类解读（中国汽车标准化研究院，标准原文口径）：https://www.catarc.ac.cn/mobile/detail/d8cd0d20226b461da4d29fbf3ea19f90
- 新能源汽车统计口径说明（国家统计局「咨询公开」，2024-03-12 答复：含纯电动汽车、插电式混合动力汽车（含增程式）及燃料电池汽车）：https://www.stats.gov.cn/hd/lyzx/zxgk/202405/t20240524_1954063.html
- 《关于修改〈乘用车企业平均燃料消耗量与新能源汽车积分并行管理办法〉的决定》（工信部等五部门，2020-06-15；明确非插电式混合动力乘用车属传统能源乘用车）：http://www.caam.org.cn/chn/9/cate_93/con_5230801.html
- 2026 年上半年 BEV / PHEV / EREV 批发量与占比（中国汽车报，2026-07-17；数据口径来自乘联分会）：http://auto.cnr.cn/2015xc/20260717/t20260717_527714369.shtml
- 增程车型按月占比与同比变化（央广网转载《每日经济新闻》，2026-06-12；数据口径来自乘联分会）：http://auto.cnr.cn/2015xc/20260612/t20260612_527657306.shtml