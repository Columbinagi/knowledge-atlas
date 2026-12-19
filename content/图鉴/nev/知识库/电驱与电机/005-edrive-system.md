## 005. 电驱系统

- id: `edrive-system`
- 分类: `c1`
- 英文名: Electric Drive System

### 你可能会说

> 车上的「电驱」，是不是就是把一台电机装上去？

### 是什么

电驱系统是电池与车轮之间的整套动力装置：高压直流电经逆变器、电机、减速器三道工序变成车轮的转动——电机只是其中一段。

### 详解

- 先把三道工序讲成大白话：电池吐出的是方向不变的直流电，而电机要被「来回推」的交流电才肯转（像荡秋千要顺着节奏推），逆变器负责这一步直流变交流；电机转得飞快但力气不够大，减速器就像自行车起步挂的低挡，把「快而没劲」换成「慢而有力」。三道工序环环相扣，电一路上打折扣：98% × 94% × 97% ≈ 89% 真正落到车轮。
- 一台乘用车电驱的核心是三样东西：把直流变成三相交流的逆变器、把电能变成扭矩的驱动电机、把转速降下来扭矩提上去的减速器。集成度高的还会把 DC-DC、车载充电机、高压配电盒与热管理一起收进壳体，那就是 [[multi-in-one-drive|多合一电驱]]。
- 行业口语里的「三电」指电池、电驱、电控三套系统，比电驱高一层；而「电机」只是电驱里的一个部件。这三层关系分不清，后面所有参数对比都会失焦——比如拿电机的峰值效率去代表整车的电耗水平。

### 先知道

- 三相交流电机基本原理
- 直流与交流的区别

### 别名

电驱总成、驱动总成、EDU

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：动力电池的直流高压经逆变器变成三相交流，驱动电机把电能变成扭矩，减速器降速增扭后经半轴到车轮；底部标三段典型效率的连乘。"><defs><marker id="mk-edrive-system-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-edrive-system-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-edrive-system-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-edrive-system-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-edrive-system-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-edrive-system-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="24" y="40" width="84" height="44" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="66" y="66.55" text-anchor="middle" fill="var(--on-brand)">动力电池</text><line x1="112" y1="62" x2="144" y2="62" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-edrive-system-b)"/><rect x="148" y="40" width="92" height="44" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="194" y="66.55" text-anchor="middle" fill="var(--brand)">逆变器</text><line x1="244" y1="62" x2="276" y2="62" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-edrive-system-b)"/><rect x="280" y="40" width="92" height="44" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="326" y="66.55" text-anchor="middle" fill="var(--brand)">驱动电机</text><line x1="326" y1="88" x2="326" y2="120" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-edrive-system-b)"/><rect x="280" y="126" width="92" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="326" y="152.55" text-anchor="middle" fill="var(--brand)">减速器</text><line x1="276" y1="148" x2="244" y2="148" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-edrive-system-b)"/><rect x="160" y="126" width="80" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="152.55" text-anchor="middle" fill="var(--text-2)">车轮</text><text x="24" y="202" fill="var(--text-2)">98% × 94% × 97% ≈ 89%</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="对比视图：工业电机与车用驱动电机三维对比——考核口径，工业按额定点附近的能效等级考核，车用按全转速—转矩效率分布考核；工作包络，工业常年在额定转速附近，车用覆盖 0 到 16000 rpm 以上；硬约束，工业以成本与可靠性为先，车用额外背重量、体积、NVH 与最高转速。"><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><text x="180" y="28" text-anchor="middle" fill="var(--text-2)">工业电机</text><text x="320" y="28" text-anchor="middle" fill="var(--brand)">车用驱动电机</text><line x1="88" y1="40" x2="392" y2="40" stroke="var(--border)" stroke-width="1.2"/><line x1="8" y1="104" x2="392" y2="104" stroke="var(--border-light)" stroke-width="1"/><line x1="8" y1="164" x2="392" y2="164" stroke="var(--border-light)" stroke-width="1"/><line x1="246" y1="46" x2="246" y2="218" stroke="var(--border-light)" stroke-width="1" stroke-dasharray="3 3"/><text x="10" y="78" fill="var(--text-2)">考核口径</text><text x="10" y="138" fill="var(--text-2)">工作包络</text><text x="10" y="198" fill="var(--text-2)">硬约束</text><circle cx="180" cy="74" r="9" fill="var(--bg-soft)" stroke="var(--text-2)" stroke-width="1.6"/><circle cx="180" cy="74" r="2.5" fill="var(--text-2)"/><rect x="258" y="54" width="134" height="40" rx="5" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><rect x="274" y="62" width="64" height="24" rx="3" fill="var(--brand)"/><rect x="150" y="122" width="64" height="12" rx="3" fill="var(--bg-soft)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="258" y="122" width="134" height="12" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="325" y="152" font-size="12" text-anchor="middle" fill="var(--text-2)">0–16000+ rpm</text><rect x="150" y="188" width="16" height="16" rx="3" fill="var(--bg-soft)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="172" y="188" width="16" height="16" rx="3" fill="var(--bg-soft)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="258" y="188" width="16" height="16" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><rect x="280" y="188" width="16" height="16" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><rect x="302" y="188" width="16" height="16" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><rect x="324" y="188" width="16" height="16" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/></g></svg>
```

### 一句话

效率是连乘的：98% × 94% × 97% ≈ 89%（三段均为典型量级）。一辆车实际耗多少电，由这条链整体决定，而不是由电机那一个环节决定。

### 演示注解


图注：流程视图——直流经逆变、电机、减速三道工序到车轮。

图中各环节 η 为典型量级，仅用于说明连乘关系，不代表某一款产品的实测数据。

图中三段 η 为典型量级（逆变器 ≈98%、电机 ≈94%、减速器 ≈97%），仅用于说明连乘关系，不代表某一款产品的实测数据；各段之间依次是直流母线、三相电流与半轴，减速器为单挡降速增扭，车轮端输出的是牵引力。

图注：对比视图——工业电机与车用电机的三维度差异。

示意：左列工业电机、右列车用驱动电机；第 1 行圆点对面块＝考核口径（额定点能效等级对全工况效率分布），第 2 行短条对长条＝工作包络，第 3 行两块对四块＝硬约束；条长与块数仅表差异方向，不是实测比例，精确标准号与数值见正文「车用电驱的考核与约束」。

### 主线位置

当前: 1

标题: 它在「电驱与电机」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 电驱总成 —— 它是一整套总成，不是一台电机
2. 电机本体 —— 为什么主流是永磁同步
3. 绕组与冷却 —— 扁线与油冷：把功率密度顶上去
4. 其他技术路线 —— 异步电机与轴向磁通
5. 控制器与功率器件 —— 直流怎么变成三相交流
6. 传动 —— 降速增扭，落到车轮
7. 考核 —— 效率图与评价指标

### 组成结构

```html
<style>.anat-stage svg [data-ap]{transition:filter .18s ease}.anat-stage svg [data-ap].is-anat-active{filter:drop-shadow(0 0 5px var(--anat-mark))}.anat-stage svg [data-ap].is-anat-active rect,.anat-stage svg [data-ap].is-anat-active circle,.anat-stage svg [data-ap].is-anat-active line,.anat-stage svg [data-ap].is-anat-active path{stroke:var(--anat-mark);stroke-width:3.4}.anat-stage svg [data-ap].is-anat-active text{fill:var(--anat-mark)}</style><svg viewBox="0 0 640 400" role="img" style="width:100%;max-width:620px;height:auto" aria-label="纵剖：三合一电驱总成轴向剖面示意图：逆变器、驱动电机、减速器共用一个壳体"><g data-ap="5"><rect x="40" y="136" width="560" height="214" rx="14" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="3"/><rect x="40" y="156" width="14" height="164" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.5"/><rect x="322" y="148" width="12" height="72" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.5"/><rect x="322" y="262" width="12" height="76" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.5"/><circle cx="256" cy="366" r="11" fill="var(--brand)"/><text x="256" y="370" text-anchor="middle" font-size="12" font-weight="700" fill="var(--on-brand)">5</text><text x="272" y="371" font-size="12" fill="var(--text-2)">壳体与端盖</text></g><g data-ap="4"><line x1="56" y1="142" x2="584" y2="142" stroke="var(--brand)" stroke-width="3" stroke-dasharray="8 6" stroke-linecap="round"/><line x1="56" y1="344" x2="584" y2="344" stroke="var(--brand)" stroke-width="3" stroke-dasharray="8 6" stroke-linecap="round"/><circle cx="468" cy="124" r="11" fill="var(--brand)"/><text x="468" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="var(--on-brand)">4</text><text x="484" y="129" font-size="12" fill="var(--text-2)">冷却水路</text></g><g data-ap="1"><rect x="70" y="26" width="250" height="86" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="160" y="44" width="140" height="22" rx="4" fill="var(--bg-soft)" stroke="var(--border-light)" stroke-width="1.5"/><rect x="150" y="80" width="40" height="24" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><rect x="200" y="80" width="40" height="24" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><rect x="250" y="80" width="40" height="24" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><circle cx="92" cy="46" r="11" fill="var(--brand)"/><text x="92" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--on-brand)">1</text><text x="108" y="51" font-size="12" fill="var(--text-2)">逆变器</text></g><line x1="320" y1="63" x2="333" y2="63" stroke="var(--border)" stroke-width="3"/><rect x="333" y="52" width="34" height="22" rx="4" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.5"/><text x="375" y="66" font-size="12" fill="var(--text-3)">高压直流输入</text><line x1="140" y1="112" x2="140" y2="158" stroke="var(--orange)" stroke-width="3"/><line x1="170" y1="112" x2="170" y2="158" stroke="var(--orange)" stroke-width="3"/><line x1="200" y1="112" x2="200" y2="158" stroke="var(--orange)" stroke-width="3"/><g data-ap="2"><rect x="64" y="156" width="256" height="38" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.5"/><rect x="64" y="284" width="256" height="36" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.5"/><g stroke="var(--orange)" stroke-width="4" stroke-linecap="round"><line x1="84" y1="163" x2="84" y2="187"/><line x1="84" y1="289" x2="84" y2="315"/><line x1="116" y1="163" x2="116" y2="187"/><line x1="116" y1="289" x2="116" y2="315"/><line x1="148" y1="163" x2="148" y2="187"/><line x1="148" y1="289" x2="148" y2="315"/><line x1="180" y1="163" x2="180" y2="187"/><line x1="180" y1="289" x2="180" y2="315"/><line x1="212" y1="163" x2="212" y2="187"/><line x1="212" y1="289" x2="212" y2="315"/><line x1="244" y1="163" x2="244" y2="187"/><line x1="244" y1="289" x2="244" y2="315"/><line x1="276" y1="163" x2="276" y2="187"/><line x1="276" y1="289" x2="276" y2="315"/><line x1="308" y1="163" x2="308" y2="187"/><line x1="308" y1="289" x2="308" y2="315"/></g><rect x="88" y="206" width="200" height="66" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><g stroke="var(--border)" stroke-width="1"><line x1="104" y1="210" x2="104" y2="268"/><line x1="134" y1="210" x2="134" y2="268"/><line x1="164" y1="210" x2="164" y2="268"/><line x1="194" y1="210" x2="194" y2="268"/><line x1="224" y1="210" x2="224" y2="268"/><line x1="254" y1="210" x2="254" y2="268"/><line x1="284" y1="210" x2="284" y2="268"/></g><rect x="48" y="232" width="342" height="14" rx="4" fill="var(--gray-4)"/><circle cx="100" cy="366" r="11" fill="var(--brand)"/><text x="100" y="370" text-anchor="middle" font-size="12" font-weight="700" fill="var(--on-brand)">2</text><text x="116" y="371" font-size="12" fill="var(--text-2)">驱动电机</text></g><g data-ap="3"><circle cx="390" cy="239" r="22" fill="none" stroke="var(--text-3)" stroke-width="7" stroke-dasharray="5 5"/><circle cx="390" cy="299" r="38" fill="none" stroke="var(--text-3)" stroke-width="7" stroke-dasharray="6 6"/><circle cx="390" cy="239" r="3.5" fill="var(--text-3)"/><circle cx="390" cy="299" r="4.5" fill="var(--text-3)"/><circle cx="446" cy="214" r="11" fill="var(--brand)"/><text x="446" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="var(--on-brand)">3</text><text x="462" y="219" font-size="12" fill="var(--text-2)">减速器</text></g><g data-ap="6"><rect x="428" y="292" width="168" height="14" rx="4" fill="var(--gray-4)"/><rect x="596" y="282" width="14" height="34" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="2"/><circle cx="400" cy="366" r="11" fill="var(--brand)"/><text x="400" y="370" text-anchor="middle" font-size="12" font-weight="700" fill="var(--on-brand)">6</text><text x="416" y="371" font-size="12" fill="var(--text-2)">输出轴与半轴接口</text></g></svg>
```

1. 逆变器（Inverter）：把直流变成三相交流；扭矩响应的快慢由它的开关频率与母线电压决定
2. 驱动电机（Traction Motor）：把电能变成扭矩；定子、转子、绕组都在这一腔里
3. 减速器（Reducer）：单挡齿轮副，降速增扭，把电机的高转速换成车轮要的大扭矩
4. 冷却水路（Cooling）：在壳体内壁走水或走油；电机与逆变器共用还是分开，直接决定持续功率
5. 壳体与端盖（Housing）：「三合一」的「合」就合在这里：共用壳体、共用轴承座、共用冷却回路
6. 输出轴与半轴接口（Output Shaft）：总成与整车的机械接口，也是扭矩与振动的出口

### 正文分点

#### 为什么车上按「总成」考核，而不是单卖电机

车上真正决定电耗的，是「电池 → 车轮」这一整段的效率。逆变器、电机、减速器三段串联，任何一段掉两个百分点，整车电耗都要跟着涨。所以整车厂采购的是一个能对整车电耗负责的部件包，而不是三件可以互相甩锅的零件。

第二层原因是 NVH。电机的电磁噪声、减速器的齿轮啸叫、壳体的结构共振会互相耦合：单独优化其中一个环节，往往在总成上被另一个环节重新放大。传递路径与模态只有在三者装在一起时才谈得清。

第三层是标定。扭矩响应、防溜坡、能量回收的平顺性，都是「控制器策略 + 电机特性 + 传动速比」联合的结果，拆开交付根本无法定义，更没法验收。

#### 车用电驱的考核与约束

考核口径不同（对比图第 1 行）：工业电机按 IEC 60034-30（IE3 / IE4）或 GB 18613 能效等级考核，考核点集中在额定工况附近，机型定型后长期稳定运行；车用驱动电机按 GB/T 18488 考全转速—转矩效率分布与高效区占总工作区的比例。截至 2026 年，国内评价重心已从「峰值效率」转向「工况效率」。

工作包络不同（对比图第 2 行）：工业电机常年在额定转速附近；车用电机要在 0 到 16000 rpm 以上（部分产品已逼近 25000 rpm）全域工作，在低速大扭矩与高速弱磁两种极端间反复切换。

约束不同（对比图第 3 行）：工业电机优先成本与可靠性；车用电机额外背重量、体积、NVH 与最高转速硬约束——每减 1 kg 都直接换成续航。

#### 外部约束：2026 年的两条硬线

GB 36980.1—2025《电动汽车能量消耗量限值 第 1 部分：乘用车》自 2026 年 1 月 1 日起强制实施，按车重分档限定百公里电耗（2 吨级纯电乘用车 ≤15.1 kWh/100km），在售车型过渡期至 2028 年 1 月 1 日。电驱效率从「卖点」变成了准入项。

GB/T 18488 现行版对驱动电机系统给出效率底线（额定电压下最高效率不低于 85%），并要求高效工作区占比满足产品技术文件的规定——把「峰值好看」与「全域可用」分开来考。

#### 常见误判与失效判据

现场最容易被当成「电机坏了」的现象是动力突然变弱：仪表提示功率受限、踏板发闷，却不报任何故障。多数情况下这是总成热保护在降额，不是硬件失效。判据：同工况连续爬坡或长时间高速行驶后，逆变器冷却液出口温度超过产品技术文件规定的降额阈值（乘用车常见 65–75 ℃ 量级，以具体标定文件为准），控制器把输出功率压回持续功率。按 GB/T 18488-2024《电动汽车用驱动电机系统》，30 分钟持续转矩与持续功率本身就是考核项——撑不住 30 分钟的「持续」是冷却不到位，不是标称值写错。处置：先查冷却回路（水泵流量、散热器污堵、管路气阻），再核对降额标定。预防：总成级热仿真与台架温升试验一起做，只测电机本体不算数。

第二条在机械侧：减速器一侧出现随车速变化的啸叫或「嗡嗡」声，且随里程加重。判据：低速小油门与能量回收两个工况都能复现同一基频，频率与车速保持固定比例；油样出现金属屑、拆检齿面有麻点（点蚀），即判润滑或装配问题，而不是电磁噪声。处置：换油并查通气孔与油封，避免继续运行导致齿面剥落、总成抱死。预防：首保换油加装油温监测。

第三条在电侧：绝缘下降。判据：用 500 V 兆欧表测绕组对壳绝缘电阻，低于产品技术文件限值（常见 20 MΩ 量级，以文件为准）即判绝缘受损；现场现象通常是上高压时报绝缘故障、车辆无法行驶。处置：断开高压后查绕组、接插件与线束是否受潮或磨破。预防：靠密封等级与下线耐压检测。按 GB/T 11021-2014《电气绝缘 耐热性和表示方法》，绝缘材料的耐热等级（如 H 级对应 180 ℃）决定了绕组允许的长期温度，降额与热保护的设计余量就是从这里推出来的。

### 使用场景

**什么时候用**

- 看整车能耗与续航时，从电驱总成这一层去问

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><b style="font-size:12px">整车电耗</b><span class="mk-tag green">12.8 kWh/100km</span></div><div class="mk-row between"><span class="mk-tag blue">电驱总成</span><span class="mk-tag gray">端到端 ≈89%</span></div></div>
```

- 做对标时，把逆变器效率与减速器速比一起纳进来算

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag blue">逆变器</span><span class="mk-tag blue">电机</span><span class="mk-tag blue">减速器</span></div><div class="mk-row between"><span>98% × 94% × 97%</span><span class="mk-tag green">≈89%</span></div></div>
```

**什么时候不用**

- 把「电机峰值效率 97%」直接当成整车电驱效率

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-alert">⚠ 宣传口径：电机峰值效率 97%</div><div class="mk-row between"><span>总成端到端</span><span class="mk-tag red">≈89%（示意）</span></div></div>
```

- 拿工业电机的能效等级去横向比较车用电驱

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag red">IE4 能效等级</span><span class="mk-tag gray">额定点口径</span></div><div class="mk-row"><span class="mk-tag gray">车用工况效率</span><span class="mk-tag red">不可直接比</span></div></div>
```

### 容易混淆

- vs **驱动电机**：电驱里把电能变成扭矩的那一段。它效率高，不等于整台电驱效率高。
- vs **三电系统**：电池、电驱、电控三套系统的合称，比电驱高一层。它管的是整车层面的能量分配，不是电驱内部的构造。
- vs **电机控制器**：电驱内部那台把直流变成三相交流的逆变器。行业里「电控」有时指它、有时指整车控制器，得看语境。

### 选择题

一辆车标称「电机峰值效率 97%」，能否据此推断它的电驱系统效率接近 97%？

- A. 能，电机是电驱里最主要的损耗源
- B. 不能，总成效率是逆变器、电机、减速器三者效率的连乘
- C. 不能，因为电机的效率没办法测准

答案: B

解析: 三者串联，效率相乘：98% × 94% × 97% ≈ 89%。而且峰值效率只是单个工况点的上限，装车后真正决定电耗的是工况加权效率。

### 告诉 AI

对比 A 车与 B 车的电驱总成：分别列出逆变器、电机、减速器三段的效率、集成方式与冷却方案，逐项注明数据来源与发布时间。查不到的项目直接写「未公开」，不要用行业平均值替它补位。

### 接下来学什么

- [[multi-in-one-drive]] —— 集成度是怎么一层层加上去的
- [[pmsm]] —— 壳里那台电机为什么几乎都是它

### 来源

- GB/T 18488-2024《电动汽车用驱动电机系统》官方全文（30 分钟持续转矩/功率、峰值持续时间、效率与高效工作区等条款；国家标准全文公开系统）：https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=357BEAB88E0A32A0375FE08E07DA5648
- GB 36980.1—2025《电动汽车能量消耗量限值 第 1 部分：乘用车》（2026 年 1 月 1 日起强制实施，按车重分档限值）：https://www.fuelsandlubes.com/china-to-introduce-mandatory-ev-energy-consumption-limits-in-2026/
- 驱动电机效率测试口径解读：GB/T 18488 现行版要求（2026-04）：https://news.qq.com/rain/a/20260413A052DK00
- 效率评价从「最高效率」转向「工况效率」（2026-04）：https://news.qq.com/rain/a/20260407A03K8L00
- 中国乘用车电驱系统装机量与集成度统计（2026 上半年）：https://www.sgpjbg.com/news/7225876.html
