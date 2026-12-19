## 015. 永磁同步电机

- id: `pmsm`
- 分类: `c2`
- 英文名: PMSM

### 你可能会说

> 车上那台电机，跟工业电机到底有什么不一样？

### 是什么

永磁同步电机由「外面静止的定子」和「中间旋转的转子」组成：转子磁场来自嵌在转子里的永磁体（磁钢），不需要另通励磁电流——转子转速与定子磁场严格同步，也就没有转子铜耗。

### 详解

- 先记两个词：定子是外面一圈不动的「壳」，转子是中间那根转起来的「轴」，电机就是靠定子的旋转磁场「拉」着转子转。永磁同步的特别之处：这个拉力由转子自带的磁钢提供，不用从定子借电（励磁），转子回路里没有电流、也就没有铜耗——效率优势全部由此而来。
- 「永磁」指磁场来自磁钢而不是励磁绕组，省掉了励磁电流与转子铜耗；「同步」指转子转一圈、定子磁场也正好转一圈，转差为零。
- 它同时吃下了高效率与高转速这两件事，而同样体积的异步电机做不到——这是它在乘用车驱动电机里占到接近九成的原因。
- 代价落在稀土磁钢的成本与高温退磁风险上，另外最高转速还受转子强度与磁钢绑缚工艺的限制。

### 先知道

- 电驱系统（见 [[edrive-system]]）
- 同步电机与异步电机的区别

### 别名

永磁电机、永磁同步驱动电机

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="横剖视图：车用永磁同步电机的径向剖面——外圈定子铁芯的 12 个槽内嵌定子绕组，内侧转子嵌 8 极 V 型永磁体，定子与转子之间隔一道气隙，中心为转轴。"><defs><marker id="mk-015-pmsm-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-015-pmsm-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-015-pmsm-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-015-pmsm-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-015-pmsm-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-015-pmsm-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><circle cx="200" cy="112" r="86" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="2"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(0 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(30 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(60 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(90 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(120 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(150 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(180 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(210 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(240 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(270 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(300 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(330 200 112)"/><circle cx="200" cy="112" r="52" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.5"/><circle cx="200" cy="112" r="47" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.5"/><g stroke="var(--red)" stroke-width="6.5" stroke-linecap="round" transform="rotate(0 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--brand)" stroke-width="6.5" stroke-linecap="round" transform="rotate(45 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--red)" stroke-width="6.5" stroke-linecap="round" transform="rotate(90 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--brand)" stroke-width="6.5" stroke-linecap="round" transform="rotate(135 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--red)" stroke-width="6.5" stroke-linecap="round" transform="rotate(180 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--brand)" stroke-width="6.5" stroke-linecap="round" transform="rotate(225 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--red)" stroke-width="6.5" stroke-linecap="round" transform="rotate(270 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--brand)" stroke-width="6.5" stroke-linecap="round" transform="rotate(315 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><circle cx="200" cy="112" r="12" fill="var(--gray-4)" stroke="var(--border)" stroke-width="1.5"/><line x1="106" y1="52" x2="139" y2="51" stroke="var(--text-3)" stroke-width="1"/><text x="104" y="52" text-anchor="end" fill="var(--text-2)">定子</text><line x1="106" y1="86" x2="134" y2="75" stroke="var(--text-3)" stroke-width="1"/><text x="104" y="86" text-anchor="end" fill="var(--text-2)">定子绕组</text><line x1="294" y1="53" x2="236" y2="77" stroke="var(--text-3)" stroke-width="1"/><text x="296" y="52" fill="var(--text-2)">气隙</text><line x1="294" y1="110" x2="233" y2="107" stroke="var(--text-3)" stroke-width="1"/><text x="296" y="112" fill="var(--text-2)">永磁体</text><line x1="294" y1="170" x2="224" y2="151" stroke="var(--text-3)" stroke-width="1"/><text x="296" y="172" fill="var(--text-2)">转子</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="三列分组视图，车用把永磁同步逼到转速、温度、NVH 三个约束，各自对应绑缚、油冷、总成协同；数值 25000 rpm、雪崩退磁、齿槽转矩见正文。"><defs><marker id="t4-pmsm-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="t4-pmsm-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="t4-pmsm-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="4" y="32" width="126" height="56" rx="8" fill="var(--brand-light)" fill-opacity="0.12" stroke="var(--brand)" stroke-width="1.6"/><text x="67" y="64.5" text-anchor="middle" fill="var(--text)">转速 16000–21000</text><line x1="67" y1="94" x2="67" y2="126" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-pmsm-b)"/><rect x="4" y="134" width="126" height="56" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="67" y="166.5" text-anchor="middle" fill="var(--text)">磁钢绑缚</text><rect x="137" y="32" width="126" height="56" rx="8" fill="var(--orange-light)" fill-opacity="0.12" stroke="var(--orange)" stroke-width="1.6"/><text x="200" y="64.5" text-anchor="middle" fill="var(--text)">高温退磁</text><line x1="200" y1="94" x2="200" y2="126" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#t4-pmsm-o)"/><rect x="137" y="134" width="126" height="56" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="200" y="166.5" text-anchor="middle" fill="var(--text)">油冷·保护</text><rect x="270" y="32" width="126" height="56" rx="8" fill="var(--green)" fill-opacity="0.12" stroke="var(--green)" stroke-width="1.6"/><text x="333" y="64.5" text-anchor="middle" fill="var(--text)">NVH</text><line x1="333" y1="94" x2="333" y2="126" stroke="var(--green)" stroke-width="1.8" marker-end="url(#t4-pmsm-g)"/><rect x="270" y="134" width="126" height="56" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="333" y="166.5" text-anchor="middle" fill="var(--text)">与总成一起谈</text></g></svg>
```

### 一句话

转子不带励磁绕组、也不通电流——转差为零、转子铜耗为零，这就是它效率高的来路。

### 演示注解


图注：横剖视图——定子绕组嵌槽，转子永磁体与定子隔气隙。

示意图：为使结构可辨，槽数与极数已简化（图中 12 槽 8 极），真实车用产品常见 48 槽 8 极等配合；气隙厚度也做了放大。本图只画电磁结构——机壳、水套与冷却油路未画，转轴保留在中心（灰色圆）但不单独标注。

旧图撤下的标注改记于此。① 旧图把槽内导体标成「槽内扁线绕组」：本卡讲的是永磁同步这条路线，绕组用圆线还是扁线不在 015 区分（那是 020 扁线电机的内容），新图只标「定子绕组」。② 旧图的气隙标着「≈0.5 mm」：正文并未给出这一数值，图中也不新编数字，故只标「气隙」，厚度按示意放大。③ 转子上两色交替的 V 形条表示 N/S 磁极交替排布，颜色取自主题变量，不代表实际配色。④ 旧图的「机壳·水套」「转子与转轴」两笔：机壳与水套不属于本图要回答的问题，已删；转子单独标出，转轴不标。

看图要点：定子槽里是一排排绕组（橙色），转子一侧只有永磁体、没有任何绕组或电流回路——所以转子不产生铜耗。本卡「效率高」的结构来路就在这一对比里。

图注：三重约束分组视图——转速、温度、NVH 各对应一个动作。

示意：图为约束与工程动作的分组对应，不引入新数据；25000 rpm、雪崩退磁、齿槽转矩详见正文。

### 主线位置

当前: 2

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

#### 为什么它成了车用主流

转子磁场由磁钢直接提供，不必从定子借励磁电流，因此没有转子铜耗、也几乎没有转差损耗。同样体积下，它的效率与功率密度都优于异步电机——这恰好是车用最看重的两项。

同步还带来控制上的确定：转子位置由旋变实时测得，控制器可以把扭矩给得又快又准。电动车的「随叫随到」与能量回收的平顺性，很大程度上靠的是这一点。

截至 2026 年，国内乘用车驱动电机中永磁同步方案的装机占比接近九成，异步电机基本退守到双电机四驱车型的辅助桥与部分商用车场景。

#### 车用约束把它逼到了哪一步

转速：车用要兼顾起步与高速巡航，主流集中在 16000–21000 rpm、部分已逼近 25000 rpm；离心力把磁钢绑缚与转子重构逼成门槛（见顶部「三重约束」图第一列）。

温度：钕铁硼磁钢在高温下会退磁，而电机又必须在堵转、爬坡这类大电流工况下运行。退磁不是渐变而是雪崩——局部退磁会让反电动势下降，同样扭矩需要更大电流，发热更多，进一步退磁。所以油冷、双路冷却与退磁保护策略是车用电机开发的固定动作（见顶部图第二列）。

NVH：永磁电机的齿槽转矩与转矩脉动是电磁噪声的源头，再叠加减速器齿轮啸叫与壳体共振，整车 NVH 从电机电磁设计阶段就要和总成一起谈（见顶部图第三列）。

#### 比较之前，先对齐口径

考核口径不同：工业电机看 IEC 60034-30（IE3 / IE4）或 GB 18613 的能效等级，考核点在额定工况附近；车用电机按 GB/T 18488 给出全转速—转矩范围的效率分布，并考核高效区占比与工况加权效率。

功率密度不能直接比：工业电机习惯按额定功率与整机质量计算，普遍低于 1 kW/kg；车用产品习惯按峰值功率与电机本体质量计算，主流已在 4 kW/kg 以上，先进产品可达 6–7 kW/kg。分母、分子都不是一回事——真正可比的是：车用电机在同样的安装空间里塞进了大得多的电磁负荷，代价是必须靠油冷把热量带走。

取向不同：工业电机以长期稳定运行与成本可控为第一优先；车用电机在效率之外还必须同时满足重量、体积、最高转速与 NVH，每一项都在挤压电磁设计的余量。

### 使用场景

**什么时候用**

- 做效率对比时，先问清是峰值效率还是工况加权效率

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag orange">峰值效率</span><span>97%</span></div><div class="mk-row between"><span class="mk-tag blue">工况加权</span><span>94%</span></div><div class="mk-row between"><span class="mk-tag green">高效区占比</span><span>≥88%</span></div></div>
```

- 评估高速能力时，把最高转速、磁钢绑缚与冷却方案放在一起看

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>最高转速</span><span class="mk-tag blue">20000 rpm</span></div><div class="mk-row between"><span>磁钢绑缚</span><span class="mk-tag gray">碳纤维护套</span></div><div class="mk-row between"><span>冷却</span><span class="mk-tag green">油冷</span></div></div>
```

**什么时候不用**

- 拿工业电机的能效等级直接对标车用驱动电机

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">IE4</span><span class="mk-tag gray">额定点 · 整机质量</span></div><div class="mk-row between"><span class="mk-tag red">车用</span><span class="mk-tag gray">全工况 · 电机本体</span></div></div>
```

- 忽略退磁风险：堵转、爬坡、高环温三者叠加时会出问题

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag red">堵转 30s</span><span class="mk-tag red">环温 45℃</span><span class="mk-tag red">连续爬坡</span></div><div class="mk-alert">⚠ 磁钢温度逼近退磁拐点</div></div>
```

### 容易混淆

- vs **交流异步电机**：转子磁场靠定子感应产生，有转差、有转子铜耗；效率略低，但不怕退磁、成本更低，常出现在四驱车型的辅助桥。
- vs **无刷直流电机**：转子同样用永磁体，但反电动势波形与控制方式不同。车用驱动电机说的「永磁同步」是按正弦波控制的那一支。
- vs **开关磁阻电机**：转子上既没有永磁体也没有绕组，耐高温、结构极简，但转矩脉动大、噪声高，目前主要出现在商用车与特殊场景。

### 选择题

永磁同步电机效率高，最根本的原因是？

- A. 磁钢的磁力比电流产生的磁场更强
- B. 转子不需要励磁电流，因此没有转子铜耗
- C. 它的转速天生比异步电机低

答案: B

解析: 磁场由磁钢直接提供，转子回路里没有电流流过，也就不存在转子铜耗——这是效率优势的根源。

### 告诉 AI

查某款车驱动电机的参数：类型、峰值功率与额定功率、最高转速、冷却方式、质量功率密度，注明来源与发布时间。若只查到峰值、查不到额定，请分开标注并说明缺哪一项，不要把峰值当额定用。

### 接下来学什么

- [[hairpin-motor]] —— 下一步：绕组怎么把同一个槽塞得更满
- [[induction-motor]] —— 另一条技术路线：机理与它相反的那台

### 来源

- 车用驱动电机技术指标演进（2021–2026：装机占比、功率密度、工况效率；第三方机构汇总，非官方口径）：https://www.hyccpc360.com/industryAnalysisDetail/30066.html
- 新能源车三电系统技术演进与被试数据汇总（2026；行业媒体整理）：https://m.toutiao.com/article/7674557672301019682
