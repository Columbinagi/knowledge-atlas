## 035. 轴向磁通电机

- id: `axial-flux-motor`
- 分类: `c2`
- 英文名: Axial Flux Motor

### 你可能会说

> 都说轴向磁通是下一代电机，它到底赢在哪、又卡在哪？

### 是什么

轴向磁通电机的定子与转子是平行排布的两个盘，磁力线（磁通）沿转轴方向穿过两者之间的窄缝（气隙）——它把电机的「长」换成了「扁」。

### 详解

- 区别在磁路几何，不在电磁原理。径向电机的磁通沿半径穿出气隙后，还得沿定子轭部拐一个二维的弯才能闭合，路径长、磁阻大；轴向电机的气隙是一个圆环平面，磁通基本直线穿过，磁路接近一维。
- 几何红利可以用一个标度律概括：径向电机的转矩大致正比于直径平方乘叠高（D²
- L），轴向电机正比于直径的三次方（D³）。气隙面积随直径平方增长、力臂又随直径线性增长，两者相乘就是三次方——所以同功率下轴向长度可以压到径向的三分之一左右。
- 但理论优势会被工程稀释，最硬的两处是散热与公差：主流的「三明治」结构把定子夹在两侧转子之间，热源埋在里头；平面气隙对装配偏差极敏感，两侧不对称就会引发振动。

### 先知道

- 永磁同步电机（见 [[pmsm]]）
- 转矩与直径、叠高的关系

### 别名

盘式电机、AFPM、轴向磁通永磁电机

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="轴测视图：两个转子盘夹一个定子盘的三明治结构，三块薄盘穿在同一根水平转轴上，橙色箭头沿转轴方向穿过两侧的平面气隙，表示磁通沿轴向走。"><defs><marker id="mk-035-axial-flux-motor-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-035-axial-flux-motor-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-035-axial-flux-motor-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-035-axial-flux-motor-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-035-axial-flux-motor-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-035-axial-flux-motor-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="90" y1="112" x2="300" y2="112" stroke="var(--text-3)" stroke-width="4"/><ellipse cx="150" cy="112" rx="16" ry="64" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><ellipse cx="189" cy="112" rx="15" ry="70" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><ellipse cx="228" cy="112" rx="16" ry="64" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><line x1="158" y1="82" x2="178" y2="82" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-035-axial-flux-motor-o)"/><line x1="198" y1="82" x2="220" y2="82" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-035-axial-flux-motor-o)"/><line x1="158" y1="142" x2="178" y2="142" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-035-axial-flux-motor-o)"/><line x1="198" y1="142" x2="220" y2="142" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-035-axial-flux-motor-o)"/><line x1="99" y1="76" x2="137.5" y2="73" stroke="var(--text-3)" stroke-width="1"/><text x="56" y="72" fill="var(--text-2)">转子盘</text><line x1="155" y1="29" x2="168" y2="58" stroke="var(--text-3)" stroke-width="1"/><text x="155" y="24" text-anchor="middle" fill="var(--text-2)">气隙</text><line x1="213" y1="29" x2="210" y2="80" stroke="var(--text-3)" stroke-width="1"/><text x="215" y="24" text-anchor="middle" fill="var(--text-2)">轴向磁通</text><line x1="189" y1="196" x2="189" y2="183" stroke="var(--text-3)" stroke-width="1"/><text x="189" y="208" text-anchor="middle" fill="var(--text-2)">定子盘</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="柱状视图：三组六根横向条形对比同一类轴向磁通电机的功率密度（kW/kg）——第 1 组同一家企业的有效材料口径 25.73 对整机口径 1.59–4，第 2 组另一家的原型机 5 秒峰值 59 对量产在售约 14.6，第 3 组对齐口径后量产轴向整机 10–15 对量产径向整机 3.5–5；条长按数值等比，品牌色条为可比口径，灰条为未对齐口径或径向一方。"><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="4" y="76" width="392" height="1" fill="var(--border)"/><rect x="4" y="148" width="392" height="1" fill="var(--border)"/><line x1="10" y1="15" x2="10" y2="209" stroke="var(--border)" stroke-width="1"/><rect x="10" y="15" width="82.86" height="18" rx="2" fill="var(--gray-4)"/><line x1="92.86" y1="24" x2="104.9" y2="24" stroke="var(--text-3)" stroke-width="1"/><text x="108.9" y="28" fill="var(--text-2)">有效材料口径 25.73</text><rect x="10" y="47" width="12.88" height="18" rx="2" fill="var(--brand)"/><line x1="22.88" y1="56" x2="34.9" y2="56" stroke="var(--text-3)" stroke-width="1"/><text x="38.9" y="60" fill="var(--text)">整机口径 1.59–4</text><rect x="10" y="87" width="190" height="18" rx="2" fill="var(--gray-4)"/><line x1="200" y1="96" x2="212" y2="96" stroke="var(--text-3)" stroke-width="1"/><text x="216" y="100" fill="var(--text-2)">原型机·5 秒峰值 59</text><rect x="10" y="119" width="47.02" height="18" rx="2" fill="var(--brand)"/><line x1="57.02" y1="128" x2="69" y2="128" stroke="var(--text-3)" stroke-width="1"/><text x="73" y="132" fill="var(--text)">量产在售约 14.6</text><rect x="10" y="159" width="48.3" height="18" rx="2" fill="var(--brand)"/><line x1="58.3" y1="168" x2="70.3" y2="168" stroke="var(--text-3)" stroke-width="1"/><text x="74.3" y="172" fill="var(--text)">量产轴向·整机 10–15</text><rect x="10" y="191" width="16.1" height="18" rx="2" fill="var(--gray-4)"/><line x1="26.1" y1="200" x2="38.1" y2="200" stroke="var(--text-3)" stroke-width="1"/><text x="42.1" y="204" fill="var(--text-2)">量产径向·整机 3.5–5</text></g></svg>
```

### 一句话

它赢在几何：磁通走直线、力臂更长，所以同功率能做得更扁更轻；代价是热源被夹在中间，而平面气隙对装配公差极其敏感。

### 演示注解


图注：轴测视图——两侧转子夹一个定子，磁通沿轴向穿过平面气隙。

示意图：盘数、气隙与轴向尺寸都是示意，未按具体产品比例绘制。图中是三明治结构——两个转子盘夹一个定子盘，即正文所说的双转子单定子；定子（热源）埋在中间，接线与冷却要从转子侧穿过去，平面气隙对装配偏差也格外敏感。

旧图撤下的对比信息改记于此：径向磁通电机的定转子同心嵌套，磁通沿半径穿出气隙后还要沿定子轭部拐弯闭合；轴向磁通电机的磁通沿转轴直线穿过平面气隙，磁路更接近一维。标度律上，径向转矩大致正比于 D²·L，轴向大致正比于 D³，所以同样功率下轴向长度约可压到径向的三分之一——旧图左右对比想说的就是这件事，现在图里只保留轴向这一侧，径向部分用文字对照。

看图要点：磁通不是从侧面绕出去的，而是沿轴向前后穿过两个平面气隙；两个转子盘的磁通同向穿过中间的定子，再从转子外缘的轭部返回，图中只画了穿过气隙的那一段。

图注：柱状视图——三组六根条，功率密度换口径就变（kW/kg）。

示意：三组依次为同一家企业（有效材料口径对整机口径）、另一家（原型机 5 秒峰值对量产在售）、对齐后的量产轴向对量产径向；条长按数值等比，区间条画到上限；品牌色条为可比口径（整机、量产），灰条为未对齐口径或径向一方；数值与出处见正文「2026：量产拐点，也是口径最混乱的一年」。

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

#### 几何红利有多大，又被稀释了多少

转矩标度律是最常被引用的理论优势：轴向 ∝ D³，径向 ∝ D²·L。据此，在「铜与磁钢用量相同」这一约束下，理论上能得到数倍于径向的转矩。但请注意这是特定约束下的上限，不是同体积、同散热、同转速下的实测增益。

2025 年一项同约束仿真（同体积、同电流密度）给出的结果是：轴向方案的扭矩密度仅高出约 15%，尽管轴向长度从 138 mm 压到了 66 mm。从「数倍」到「15%」的落差来自三重稀释——散热把热源埋在盘中间、大直径薄盘的离心应力、以及两侧气隙必须严格对称的公差要求。

所以更准确的说法是：轴向磁通稳定赢在「短轴向几何」与「极限转矩密度」两件事上；功率密度的优势则被径向阵营用高转速部分追回——转矩只能靠几何与电磁负荷，功率却可以靠转速堆。

#### 2026：量产拐点，也是口径最混乱的一年

2026 年是这条路线第一次真正跨过量产门槛的年份。6 月，盘毂动力在浙江兰溪投产面向多行业的轴向磁通自动化产线（企业公开口径为 5 条产线、年产能 30 万台套级）；同月，奔驰在柏林工厂启动基于 YASA 技术的轴向磁通电机量产，首批配套 AMG.EA 平台车型。此前 3 月，富士康旗下公司以约 3550 万欧元控股比利时 Magnax，并将大规模生产转移至中国。

口径混乱要拆开看（见顶部「柱状对比」图第 1、2 组）。分母不同：有企业公布「有效功率密度 25.73 kW/kg」，同一家官网的整机口径只有 1.59–4 kW/kg——差在分母：前者只算参与电磁转换的有效材料（不含壳体、轴系与冷却），后者是整机质量。工况与阶段不同：另一家技术派公布的 59 kW/kg 是 12.7 kg 原型机台架上的 5 秒峰值，其量产在售系列约 14.6 kW/kg。

对齐后再比（见顶部「柱状对比」图第 3 组）：把分母、工况、产品阶段三项对齐之后，量产层面双转子单定子的轴向电机功率密度普遍在 10–15 kW/kg，量产径向永磁电机多在 3.5–5 kW/kg（两者均按整机口径统计）。优势真实，但大约是 2–3 倍，不是五倍十倍。

#### 不可替代区在哪，边界又在哪

真正不可替代的场景，是「短轴向几何」变成硬约束的地方：轮边与轮毂驱动（总成要塞进轮子里）、增程器的夹层（夹在发动机与变速箱之间）、机器人关节（扁平执行器舱）。这些场合径向电机在结构上就放不进去，不是效率问题。

另一类是极限转矩密度直驱：低速大扭矩、干脆不要减速器。转矩只能由几何与电磁负荷决定，这部分优势无法被转速补偿。

但在主流乘用车单电机主驱这个最大的盘子里，径向磁通还会长期占优：供应链成熟、成本低、弱磁扩速能力强。表贴式轴向电机电感小、弱磁能力弱，高速区效率会明显回落——有测试给出高速段跌到 93% 左右、径向方案仍维持在 97% 以上（具体产品与测试口径未公开，仅作量级参考）。成本上，轴向方案对径向的溢价在 1.5–2 倍量级（不同拓扑差异大），平价时点业内尚无共识。

#### 失效怎么判：气隙不对称、振动与退磁

轴向磁通的结构优点（平面气隙）同时是它最脆的环节：两侧气隙只要不相等，转子就会受到一个把它往间隙大的一侧吸的轴向力，这个力随偏差放大，表现为轴向振动与噪声。系统级试验里能先抓到它——GB/T 18488-2024《电动汽车用驱动电机系统》对驱动电机系统的温升、振动与效率规定了试验方法（具体限值与试验工况以标准正文为准），气隙偏差引起的振动与局部过热会在这类试验中暴露。

现场判据分三步，先测再判：

- 气隙：停机后用塞尺或激光位移传感器沿圆周均布测 4–8 点，两侧同名测点之差超过名义气隙的 10% 即判为不对称。常见乘用车轴向电机名义气隙在 0.5–0.8 mm，10% 就是 0.05–0.08 mm 量级——这也是装配时端面跳动与垫片选配要压到的量级。
- 振动：额定转速空载运行，轴向振动速度有效值超过 2.8 mm/s（现场常用的振动烈度 B/C 区边界，具体门槛按机型与安装方式定），或振动频谱在转频及其倍频上出现明显峰值，就要拆检气隙与轴承。
- 退磁：同转速、同油温下反电动势较出厂值下降超过 5%，或同电流下转矩下降超过 5%，提示永磁体局部退磁——热源埋在定子中间，散热路径比径向更长，退磁风险集中在高温工况。

处置与预防：气隙超差先复测定子与转子的端面跳动和同轴度，再按实测值重新选配垫片（不要靠加大预紧「压平」）；振动超标要检查两侧转子的对称预紧与轴承预紧；退磁则要回看油冷流量与温度保护阈值，必要时把持续功率标定降一档。量产线上，这些判据应前移到装配工位的 100% 气隙检测，而不是留到下线振动台。

### 使用场景

**什么时候用**

- 看到「kW/kg」时，先问分母是整机质量还是有效材料

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>有效材料口径</span><span class="mk-tag orange">数值大</span></div><div class="mk-row between"><span>整机口径</span><span class="mk-tag blue">数值小</span></div><div class="mk-row"><span class="mk-line" style="width:60%"></span></div></div>
```

- 轮边、增程器夹层、机器人关节这类短轴向场景，把轴向方案列入比较

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>轴向可用长度</span><span class="mk-tag red">紧张</span></div><div class="mk-row between"><span>径向方案</span><span class="mk-tag gray">装不进去</span></div></div>
```

**什么时候不用**

- 拿原型机峰值口径去比量产整机口径

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">原型 · 5 秒峰值</span><span>59 kW/kg</span></div><div class="mk-row between"><span class="mk-tag gray">量产 · 持续</span><span class="mk-tag gray">约 14.6 kW/kg</span></div></div>
```

- 以为它能全面替代径向电机：弱磁扩速与成本都还不占优

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>高速区效率</span><span class="mk-tag red">可能跌到 93% 级</span></div><div class="mk-row between"><span>成本</span><span class="mk-tag red">溢价 1.5–2 倍</span></div></div>
```

### 容易混淆

- vs **径向磁通电机**：定转子同心嵌套、磁通沿半径穿过气隙，是当前量产乘用车电驱的绝对主流。做对比时注意它的功率密度要按整机口径看。
- vs **无轭分段电枢**：轴向磁通的一种具体拓扑：定子不带轭部、分成离散极片用软磁复合材料压制，是为可制造性而做的设计，不等于轴向磁通的全部。
- vs **轮毂电机**：讲的是「装在哪里」，轴向磁通讲的是「磁通往哪走」。轮毂电机可以用轴向结构做，但两者不是同义词。

### 选择题

某企业公布轴向磁通电机功率密度 25.73 kW/kg，能否直接与主流径向电机的 4 kW/kg 相比？

- A. 能，两者都是电机功率密度
- B. 不能，前者是「有效材料」口径、后者是整机口径，分母不同
- C. 能，但需要先乘以电机效率

答案: B

解析: 分母不同：有效材料口径只算参与电磁转换的部分，去掉了壳体、轴系与冷却系统；整机口径按整机质量计。同一家企业两种口径可以差到五倍以上。比较前必须先对齐分母、工况（峰值还是持续）与产品阶段（原型还是量产）。

### 告诉 AI

对比轴向磁通与径向磁通电机时，请逐项标注：功率密度的分母口径（整机质量还是有效材料）、是峰值还是持续、是样品还是量产，并注明来源与发布时间。若厂家的口径未说明，请直接写「口径未说明」，不要替它换算或折算。

### 接下来学什么

- [[pmsm]] —— 回到主流：径向结构与它的取舍
- [[motor-controller]] —— 接着看：把直流变成三相交流、并决定转速与转矩的那一环

### 来源

- 轴向磁通电机产业化进展与功率密度口径辨析（2026；行业研究整理，非官方口径）：https://www.toutiao.com/w/1867292966030336/
- 盘毂动力轴向磁通电机量产与参数公布（2026-06；企业公开口径）：https://m.toutiao.com/article/7648802754798682666
