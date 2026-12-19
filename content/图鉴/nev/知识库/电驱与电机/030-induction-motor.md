## 030. 交流异步电机

- id: `induction-motor`
- 分类: `c2`
- 英文名: Induction Motor

### 你可能会说

> 异步电机不是被淘汰了吗？怎么还有车在用？

### 是什么

交流异步电机的转子磁场不靠磁钢，而是由定子旋转磁场感应出来的——转子必须比磁场转得慢一点，才感应得出电流、才产生转矩。

### 详解

- 「异步」说的就是这件事：转子转速 n 永远追不上定子磁场的同步转速 n1，差的那一点叫转差，转差率 s =（n1 − n）/ n1。
- 转差不是缺陷，而是它工作的前提；代价也在这里——转差乘上气隙传递的功率，就是转子铜耗。这部分损耗在 [[pmsm|永磁同步电机]] 里根本不存在，所以异步电机的效率天花板天然低一档。
- 换来的好处是转子上既没有磁钢也没有电刷：不怕高温退磁、不受稀土供应牵制、结构极简、成本更低。

### 先知道

- 电驱系统（见 [[edrive-system]]）
- 三相异步电机基本原理

### 别名

异步电机、感应电机、IM

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="横剖视图：交流异步电机的径向剖面——外圈定子铁芯的 12 个槽内嵌三相定子绕组，内侧鼠笼转子有 8 根导条、中心为转轴，两者之间隔一道气隙；转子内部画两条同心弧箭头，外弧虚线表示定子磁场转速 n₁，内弧实线表示转子转速 n。"><defs><marker id="mk-030-induction-motor-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-030-induction-motor-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-030-induction-motor-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-030-induction-motor-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-030-induction-motor-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-030-induction-motor-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><circle cx="118" cy="112" r="90" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="2"/><g transform="rotate(0 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(30 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(60 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(90 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(120 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(150 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(180 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(210 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(240 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(270 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(300 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(330 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><circle cx="118" cy="112" r="62" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.5"/><circle cx="118" cy="112" r="56" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.5"/><g transform="rotate(0 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(45 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(90 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(135 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(180 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(225 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(270 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(315 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><path d="M124.2 82.7 A30 30 0 1 1 89.5 121.3" fill="none" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mk-030-induction-motor-b)"/><path d="M122.2 92.4 A20 20 0 0 1 99.0 118.2" fill="none" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-030-induction-motor-o)"/><circle cx="118" cy="112" r="15" fill="var(--gray-4)" stroke="var(--border)" stroke-width="1.5"/><line x1="220" y1="56" x2="192" y2="76" stroke="var(--text-3)" stroke-width="1"/><text x="222" y="52" fill="var(--text-2)">定子绕组</text><line x1="220" y1="104" x2="150" y2="87" stroke="var(--text-3)" stroke-width="1"/><text x="222" y="100" fill="var(--text-2)">转子导条</text><line x1="220" y1="152" x2="164" y2="154" stroke="var(--text-3)" stroke-width="1"/><text x="222" y="148" fill="var(--text-2)">气隙</text><text x="20" y="214" fill="var(--text-2)">外弧：磁场 n₁（快）　内弧：转子 n（慢）</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：感应原理的五步链条——定子通三相电、产生旋转磁场、磁场切过转子导条、闭合回路里感应出电流、电流受力拖着转子转；由末步向下引出一条红色虚线分支，指向小注：若与磁场等速，相对切割归零，感应电流与转矩同时消失。"><defs><marker id="t4-induction-motor-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="t4-induction-motor-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="10" y="14" width="180" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="100" y="36.5" text-anchor="middle" fill="var(--text)">定子通三相电</text><line x1="190" y1="32" x2="207" y2="32" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-induction-motor-b)"/><rect x="210" y="14" width="180" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="300" y="36.5" text-anchor="middle" fill="var(--text)">产生旋转磁场</text><line x1="300" y1="50" x2="300" y2="73" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-induction-motor-b)"/><rect x="210" y="76" width="180" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="300" y="98.5" text-anchor="middle" fill="var(--text)">磁场切过转子导条</text><line x1="210" y1="94" x2="193" y2="94" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-induction-motor-b)"/><rect x="10" y="76" width="180" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="100" y="98.5" text-anchor="middle" fill="var(--text)">闭合回路里感应出电流</text><line x1="100" y1="112" x2="100" y2="135" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-induction-motor-b)"/><rect x="10" y="138" width="180" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="100" y="160.5" text-anchor="middle" fill="var(--text)">电流受力，拖着转子转</text><line x1="100" y1="174" x2="100" y2="193" stroke="var(--red)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#t4-induction-motor-r)"/><text x="10" y="207" font-size="12" fill="var(--text-2)">若与磁场等速：相对切割归零，感应电流与转矩同时消失</text></g></svg>
```

### 一句话

转子里的电流是「感应」出来的，所以它必须慢一拍——这一拍叫转差。转差换来转矩，也带来转子铜耗。

### 演示注解


图注：横剖视图——定子绕组围住鼠笼转子，磁场总比转子快一点。

示意图：槽数与转子导条数已简化（图中 12 槽 8 导条），真实产品常见 48 槽配 44 导条等；转差率数值为额定工况典型量级。

旧图撤下的标注改记于此：定子磁场转速是 n₁，转子转速是 n，两者之差就是转差 s =（n₁ − n）/ n₁；转差乘上气隙传递的功率就是转子铜耗；鼠笼转子上没有绕组、没有磁钢、也没有电刷。旧图右侧那条长短对比条，在这里改成转子里的两条同心弧箭头——虚线外弧是磁场 n₁，实线内弧是转子 n。

看图要点：定子槽里的三相绕组（橙色）在转子上感应出电流，转子被拖着转、但永远追不上磁场，这就是「异步」；也正因为转子侧只有导条、没有磁钢，才不怕高温退磁、不受稀土牵制、结构还能做得极简。

图注：流程视图——从三相电到转子转起来的五步链条。

示意：五个方框只表示因果先后，不表示时长或比例；末步引出的虚线分支是假设情形，不是另一条工作路径。机理细节与数值见正文「转差：它的名字，也是它的代价」。

### 主线位置

当前: 4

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

#### 转差：它的名字，也是它的代价

感应出转矩分五步（见顶部「感应流程图」）：定子通三相电产生旋转磁场，磁场切过转子导条，在闭合回路里感应出电流；电流在磁场里受力，把转子拖着转起来。前提是磁场必须比转子快——一旦两者等速，相对切割归零，感应电流与转矩同时消失。所以异步电机永远追不上同步转速：这不是调试问题，是它的工作原理。

代价可以直接写出来：转子铜耗等于转差率乘上气隙传递的功率。额定工况下转差率通常在 1%–3%，看着不大；但低速大扭矩时转差率会明显抬高，铜耗同步上升，效率掉得比同步电机快，温升也更集中在转子。

高速化还有一层结构约束：转子导条与端环要承受离心力与热循环。车用异步电机很少冲到 20000 rpm 以上，不是做不到，而是在这个转速上收益不划算。

转子导条与端环的失效是它最典型的机械故障。导条在槽口处同时受交变弯曲与热循环，先起细微裂纹，再扩展成断条；端环开裂同理。现象是效率下降、振动与噪声变大、带载能力变差。现场判据看定子电流频谱：断条会在（1±2s）f 处生出边带（s 为转差率、f 为供电频率），健康转子几乎看不到，边带随负载升高而抬头即可疑；需要复核时按 GB/T 1032-2023《三相异步电动机试验方法》测转差率与特性曲线。处置是停机抽芯检查导条与端环，预防靠槽口倒角、导条与槽的配合过盈量，以及限制反复启停带来的热循环。

#### 效率低一档，为什么四驱车还留着它

一是供应链：转子不含稀土，不吃磁材价格波动的风险。截至 2026 年，国内外统计口径把无稀土的异步与磁阻方案合计放在装机量的 17.5% 上下（各家口径不一），是被成本与政策两头推着走的增量。

二是可靠性：异步电机的失效清单里没有「退磁」这一项，高温工况裕度更大；转子结构简单，也少有高速磁钢绑缚的工艺麻烦。

三是架构：双电机四驱常把它放在辅助桥上，平时断开以省电。这一层的机制要说准——断开后转子磁场随之消失，拖曳几乎只剩铁耗与机械损耗，比带着磁钢的同步电机小得多；省电来自「能干净地脱开」，而不是它本身效率更高。

所以在车上它的位置很清楚：不当主驱首选，而是在无稀土、耐高温、可断开这三项需求同时出现时的答案。

#### 同一个原理，车用改了什么

同一个原理，用法差得很远。工业异步电机按 IEC 60034-30（IE3 / IE4）或 GB 18613 考核额定点能效，长期稳定运行在额定转速附近，设计重心是效率与温升的平衡；车用要在 0 到 15000 rpm 以上全域工作，还要能进弱磁区高速巡航，设计重心变成转矩密度与弱磁能力。

冷却不是一个量级：工业电机大量用自扇冷（IC411）或强制通风（IC416），靠风带走机壳热量；车用异步电机同样要挂水冷甚至油冷，才有持续功率可讲。

绕组形式也在分道：工业低压电机普遍用散嵌圆线绕组，工艺成熟、成本低；车用出于槽满率与散热的考虑，越来越多改用成型扁线绕组（参见 [[pmsm|永磁同步电机]] 中提到的同一批车用约束）。

### 使用场景

**什么时候用**

- 做双电机四驱的辅助桥，或对稀土供应敏感的平台，优先考虑异步方案

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>前桥 主驱</span><span class="mk-tag blue">永磁同步</span></div><div class="mk-row between"><span>后桥 辅助</span><span class="mk-tag green">异步 · 可断开</span></div></div>
```

- 比效率时先问工作点：异步的差距集中在低速大扭矩

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag blue">高速巡航点</span><span>差距小</span></div><div class="mk-row between"><span class="mk-tag orange">低速大扭矩</span><span class="mk-tag red">差距拉开</span></div></div>
```

**什么时候不用**

- 拿异步的额定点效率去和同步的工况加权效率比

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">异步 额定点</span><span class="mk-tag gray">单点口径</span></div><div class="mk-row between"><span class="mk-tag red">同步 工况加权</span><span class="mk-tag gray">全域口径</span></div></div>
```

- 把它当成落后技术：在高温与无稀土这两项上它反而是优势方

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag gray">无磁钢</span><span class="mk-tag green">不怕退磁</span></div><div class="mk-alert">稀土价格波动 · 不传导到转子</div></div>
```

### 容易混淆

- vs **永磁同步电机**：转子磁场来自磁钢，转速严格同步、既没有转差也没有转子铜耗。效率更高，但怕高温退磁、依赖稀土。
- vs **同步磁阻电机**：转子既无磁钢也无绕组，靠凸极造成的磁阻差产生转矩。它属于同步电机，转速与磁场同步；常与异步一起被归进「无稀土路线」。
- vs **开关磁阻电机**：转子是纯硅钢凸极，结构最简单、最耐高温，但转矩脉动与噪声大，目前主要用于商用车与特种场景。

### 选择题

异步电机的转子为什么必须比定子磁场转得慢一点？

- A. 为了让转子导条里产生感应电流，进而产生转矩
- B. 因为轴承存在摩擦阻力
- C. 为了降低控制器的开关频率

答案: A

解析: 转矩来自「磁场切割转子导条」产生的感应电流。一旦转子与磁场等速，相对切割归零，感应电流与转矩也随之消失——所以它必然带转差，而转差又同时带来转子铜耗，这就是它效率低一档的根源。

### 告诉 AI

查某款车辅助桥电机的参数：类型（异步还是永磁同步）、峰值与额定功率、冷却方式、是否为无稀土方案，注明来源与发布时间。若该车是双电机四驱，请分别列出前后桥各自的电机类型与参数，不要用「双电机」一笔带过。

### 接下来学什么

- [[axial-flux-motor]] —— 下一步：另一条结构路线——盘式（轴向磁通）
- [[pmsm]] —— 回到上一站：机理相反的那台电机

### 来源

- 全球新能源驱动电机市场与路线统计（2026；第三方机构口径，无稀土异步与磁阻合计约 17.5%）：https://www.chinabgao.com/info/1302470.html
- 车用驱动电机技术路线对比：PMSM 与异步的取舍（2026-07；行业分析）：https://www.sourcebyspec.com/news/ev-traction-motor-industry-trends-july-2026-rare-earth-free-shift-800-v.html
