## 050. 减速器

- id: `reducer`
- 分类: `c4`
- 英文名: Reduction Gear

### 你可能会说

> 都说电车没有变速箱，那电机和车轮之间那套齿轮是干什么的？

### 是什么

减速器是电驱总成里把电机的高转速降下来、把扭矩放大的那套固定齿比传动——乘用车主流就是一两级平行轴斜齿轮加差速器，没有换挡机构，行业叫它「减速器」而不是「变速箱」，差别就在这两个字上。

### 详解

- 「减速」这笔账：主流单挡速比约 8–11（如 9.7），把电机的 16000–21000 rpm 折算成车轮每分钟千余转，扭矩按同样倍数放大——电机转 9.7 圈、车轮才转 1 圈。
- 为什么一个挡就够：电机从 0 转起就有最大扭矩，高效率区又覆盖几乎整个转速域，一个固定齿比就能从起步罩到极速；燃油机有用转速窗窄（约 1500–6500 rpm），才需要 6–8 个挡来回把转速拉回窗内。
- 多挡不是被禁止而是不划算：两挡电驱只在「起步扭矩与极速都要拉满」的性能车上出现（保时捷 Taycan、奔驰纯电 CLA），成本是单挡的数倍——主流市场算过账后选择了单挡。

### 先知道

- 电驱系统（见 [[edrive-system]]）
- 永磁同步电机（见 [[pmsm]]）
- 齿轮传动与减速比

### 别名

减速箱、单挡减速器、减速齿轮组

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="剖视图：减速器箱体剖开，显示输入轴上的小齿轮与大齿轮啮合，大齿轮经差速器把扭矩送到半轴。"><defs><marker id="mk-reducer-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-reducer-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-reducer-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-reducer-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-reducer-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-reducer-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker><pattern id="hat-reducer-wall" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/></pattern><pattern id="hat-reducer-gearA" width="6" height="6" patternTransform="rotate(135)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/></pattern><pattern id="hat-reducer-gearB" width="6" height="6" patternTransform="rotate(0)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/></pattern><pattern id="hat-reducer-shaft" width="5" height="5" patternTransform="rotate(90)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="5" stroke="var(--gray-4)" stroke-width="1"/></pattern></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="20" y="26" width="360" height="184" rx="10" fill="url(#hat-reducer-wall)" stroke="var(--text-3)" stroke-width="2"/><rect x="32" y="38" width="336" height="160" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="16" y="74" width="18" height="12" fill="var(--surface)"/><rect x="8" y="76" width="150" height="8" fill="url(#hat-reducer-shaft)" stroke="var(--text-3)" stroke-width="1"/><rect x="146" y="56" width="24" height="48" fill="url(#hat-reducer-gearA)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="138" y="104" width="40" height="80" fill="url(#hat-reducer-gearB)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="178" y="140" width="114" height="8" fill="url(#hat-reducer-shaft)" stroke="var(--text-3)" stroke-width="1"/><rect x="366" y="134" width="16" height="20" fill="var(--surface)"/><rect x="344" y="140" width="52" height="8" fill="url(#hat-reducer-shaft)" stroke="var(--text-3)" stroke-width="1"/><rect x="292" y="120" width="52" height="48" rx="6" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.4"/><circle cx="318" cy="144" r="13" fill="none" stroke="var(--text-2)" stroke-width="1.2"/><circle cx="318" cy="144" r="6" fill="none" stroke="var(--text-2)" stroke-width="1.2"/><line x1="306" y1="144" x2="330" y2="144" stroke="var(--text-2)" stroke-width="1"/><text x="40" y="20" fill="var(--text-2)">箱体</text><line x1="46" y1="24" x2="46" y2="30" stroke="var(--text-3)" stroke-width="1"/><text x="36" y="100" fill="var(--text-2)">输入轴</text><line x1="42" y1="96" x2="42" y2="86" stroke="var(--text-3)" stroke-width="1"/><text x="196" y="64" fill="var(--text-2)">小齿轮</text><line x1="204" y1="68" x2="172" y2="80" stroke="var(--text-3)" stroke-width="1"/><text x="196" y="178" fill="var(--text-2)">大齿轮</text><line x1="204" y1="174" x2="180" y2="160" stroke="var(--text-3)" stroke-width="1"/><text x="240" y="92" fill="var(--text-2)">差速器</text><line x1="246" y1="98" x2="300" y2="120" stroke="var(--text-3)" stroke-width="1"/><text x="362" y="190" text-anchor="end" fill="var(--text-2)">半轴</text><line x1="369" y1="186" x2="384" y2="150" stroke="var(--text-3)" stroke-width="1"/></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="对比视图：燃油机与电机的可用转速窗对比——上带燃油机只有约 1500–6500 rpm 一小段可用窗，窗两侧的斜线区分别是低于熄火、高于没劲，窗内折返箭头表示换挡把转速拉回窗内；下带电机从 0 rpm 到 16000–21000 rpm 整条可用；两条带共用一条不标刻度的转速轴。"><defs><pattern id="t4-reducer-hatch" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="var(--bg-soft)"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/></pattern><marker id="t4-reducer-ret" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-2)"/></marker><marker id="t4-reducer-ax" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="72" y="38" width="320" height="38" fill="url(#t4-reducer-hatch)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="96" y="38" width="76" height="38" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.5"/><g stroke="var(--text-2)" stroke-width="1.6" fill="none"><line x1="100" y1="70" x2="118" y2="44"/><line x1="118" y1="44" x2="118" y2="70" marker-end="url(#t4-reducer-ret)"/><line x1="118" y1="70" x2="138" y2="44"/><line x1="138" y1="44" x2="138" y2="70" marker-end="url(#t4-reducer-ret)"/><line x1="138" y1="70" x2="160" y2="46"/><line x1="160" y1="46" x2="160" y2="70" marker-end="url(#t4-reducer-ret)"/></g><rect x="72" y="118" width="320" height="38" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><line x1="72" y1="196" x2="72" y2="204" stroke="var(--text-3)" stroke-width="1.4"/><line x1="72" y1="200" x2="391" y2="200" stroke="var(--text-3)" stroke-width="1.4" marker-end="url(#t4-reducer-ax)"/><text x="6" y="61" fill="var(--text)">燃油机</text><text x="134" y="26" text-anchor="middle" fill="var(--text-2)">约 1500–6500 rpm</text><line x1="134" y1="33" x2="134" y2="42" stroke="var(--text-3)" stroke-width="1"/><text x="128" y="94" text-anchor="middle" fill="var(--text-2)">6–8 个挡拉回窗内</text><line x1="128" y1="82" x2="128" y2="57" stroke="var(--text-3)" stroke-width="1"/><text x="6" y="141" fill="var(--text)">电机</text><text x="6" y="180" fill="var(--text-2)">0 起就有最大扭矩</text><line x1="76" y1="168" x2="76" y2="152" stroke="var(--text-3)" stroke-width="1"/><text x="392" y="180" text-anchor="end" fill="var(--text-2)">高效区铺到 16000–21000 rpm</text><line x1="380" y1="168" x2="380" y2="152" stroke="var(--text-3)" stroke-width="1"/></g></svg>
```

### 一句话

速比是一个两头都要顾的数：除在电机转速上决定极速上限，乘在电机扭矩上决定起步能力——单挡敢成立，是因为电机的宽高效区把两头都罩住了。

### 演示注解


图注：剖视图——小齿轮经大齿轮降速增扭，差速器把扭矩分到半轴。

示意量级：速比、转速与扭矩均为典型乘用车量级，不代表具体车型；差速器把扭矩再分配到左右半轴，图中未展开。

图为单级齿轮副示意：箱体剖面线只表示壳体被剖开，不代表实际壁厚；差速器用方块加同心圆示意，未展开内部行星齿轮。

图注：对比视图——燃油机可用窗只占左侧一小段，电机整条可用。

示意：两条带共用一条转速轴，不标刻度；窗宽与带长只表相对宽窄、不按比例画，窗内折返箭头只示换挡动作、个数不对应实际挡数；数值与出处见正文「为什么一个挡就够」。

### 主线位置

当前: 6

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

#### 为什么一个挡就够

燃油车的 6 到 8 个挡，伺候的是内燃机那段窄转速窗：有用扭矩只在约 1500–6500 rpm 之间，低于它熄火、高于它没劲，车速一变就得换挡把转速拉回窗内（见顶部「对比视图」图）。电机则 0 转起就有最大扭矩，高效区一直铺到 16000–21000 rpm，从起步到极速一个固定齿比全包。

所以电驱的传动问题从「怎么选挡」变成了「怎么折算」：定一个速比，把电机的转速域映射到车轮需要的转速域。映射错了没有挡可换——这也是为什么速比与电机特性必须耦合设计，不能像工业减速机那样按传动比与扭矩选一台标准件装上就走。

#### 速比怎么定：两头都要顾

一头是极速：车速上限由「电机最高转速 ÷ 速比」决定。20000 rpm 的电机配 9.7 的速比，车轴约 2060 rpm，按两米的轮胎滚动周长折算，理论极速在 250 km/h 量级——速比再大，极速就往下掉。另一头是起步：轮端扭矩等于电机扭矩乘以速比，300 Nm 乘 9.7 约 2900 Nm——速比再小，起步就发肉。

这就解释了 2026 年电机竞相冲高转速的传动侧动因：电机转速越高，同样的极速就可以配更小的速比，高速巡航时电机转速更低，效率与噪声都受益。两头都被电机自己拉开的活动区间罩住了，中间就没有「换挡」什么事。唯一跳出这个折中的办法是加挡：Taycan 后桥两挡，一挡约 15.5:1 起步、二挡约 8.1:1 高速，把高速巡航的电机转速压回 5000 rpm 以下；厂商口径下 ZF 的两挡方案能省约 5% 能耗，但代价是数倍于单挡的成本与整套换挡执行机构——主流市场至今没有跟进。

#### 安静的齿轮比强的齿轮难做

减速器真正的工程难点不在「减速」在「安静」。发动机的宽频噪声原本是个掩蔽物，电动车把它拆了，齿轮啸叫就赤裸裸露出来。啸叫的源头是传递误差：齿形再准，受载变形与制造误差也会让实际转角偏离理论值，这个微小偏差就是激励源。它不低频——电机 15000 rpm 带动 14 齿小齿轮，啮合频率约 3.5 kHz，正好落进人耳最敏感的区段，还直接激励壳体模态（一阶固有频率往往只有几百赫兹，避开不现实），只能从源头压。

对策是一套组合拳：提高重合度（细高齿、加大螺旋角，工程案例里总重合度能从 4.9 做到 6，让更多齿同时分担啮入冲击）；优化宏观结构（案例中把驱动工况的轴错位量从 23 μm 降到 13 μm）；再做齿形与齿向的微观修形（案例口径下传递误差峰峰值可降四到八成）；最后配磨齿工艺与壳体加强筋收尾。这条链每一段都有案例数字支撑，但都是具体产品的工程口径，不构成行业统一指标。

精度这一半其实有国标可依：GB/T 10095.1-2008《圆柱齿轮 精度制 第1部分：轮齿同侧齿面偏差的定义和允许值》（等同采用 ISO 1328-1:1995）把齿廓偏差、螺旋线偏差这类项目定成可检的精度等级——数字越小越精，车用减速器常用 6–7 级；传递误差里「齿形源头」的那一半，就落在这些受控项目上。精度等级定基线，微观修形补残差。标准给的是分级与检验方法，不给车用噪声限值——减速器能安静到什么程度，最终还要靠总成台架与整车 NVH 调校收口；这也是为什么同一套齿轮图纸换一家壳体供应商，噪声可能差出一截。

### 使用场景

**什么时候用**

- 比较两台电驱的传动时，把速比与电机最高转速放在一起看——单看速比没有意义

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag blue">电机最高转速</span><span>20000 rpm</span></div><div class="mk-row between"><span class="mk-tag orange">单挡速比</span><span>9.7</span></div><div class="mk-row between"><span>理论极速</span><span class="mk-tag green">约 250 km/h 量级</span></div></div>
```

- 听到「电车没有变速箱」时，知道指的是没有换挡机构，齿轮副一直在

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>没有的</span><span class="mk-tag red">离合器 · 换挡机构</span></div><div class="mk-row between"><span>一直有的</span><span class="mk-tag green">固定齿比齿轮副</span></div></div>
```

**什么时候不用**

- 拿燃油车变速箱的保养逻辑去套它：没有换挡机构，油液更换周期长得多

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">AT 变速箱油</span><span>数万公里一换</span></div><div class="mk-row between"><span class="mk-tag gray">减速器油</span><span class="mk-tag gray">周期长 · 免换挡磨损</span></div></div>
```

- 把多挡当成更高级：它只为「起步与极速双拉满」的性能车成立

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag blue">两挡收益</span><span>厂商口径约 5% 能耗</span></div><div class="mk-row between"><span class="mk-tag red">两挡代价</span><span>成本数倍 + 换挡机构</span></div></div>
```

### 容易混淆

- vs **变速箱（多挡电驱）**：主流「单挡减速器」速比固定、没有任何挡可换；「两挡电驱」严格说是电驱变速器，是性能车的小众方案。两者共存，前者占绝对主流。
- vs **差速器**：减速器管降速增扭，差速器管左右轮转速差。三合一里两者常同壳，减速器的输出端就是差速器——参数表里的「减速器」通常含差速器总成。
- vs **工业减速机**：工业减速机是标准件，按传动比、扭矩、安装尺寸选型；车用减速器与电机、逆变器耦合设计（速比要贴着电机特性定、NVH 要贴着整车定），几乎不存在「选一台标准件」的用法。

### 选择题

为什么乘用车电驱普遍用单挡减速器，而燃油车需要 6–8 个挡？

- A. 电机效率低，换挡也省不了多少，索性不换
- B. 电机从 0 转起就有最大扭矩、高效区覆盖几乎整个转速域，一个固定齿比能覆盖全部车速
- C. 电动车最高转速低，一个挡就够用

答案: B

解析: C 把事实说反了——电机最高转速（16000–21000 rpm）远高于燃油机，正因为它的高效区足够宽，才不需要换挡把转速拉回某个窗口。燃油机有用转速窗只有约 1500–6500 rpm，车速一变就出窗，只能靠多挡来回搬。A 也说反了：电机的高效区宽恰恰是省油（省电）的原因。

### 告诉 AI

查某款车电驱的传动参数：是单挡减速器还是多挡电驱、速比是多少、电机最高转速是多少，若是多挡请列出各挡速比与换挡逻辑，逐项注明来源与发布时间。若官方只写「单挡减速器」而未公布速比，请直接写「未公开」，不要按车型级别反推速比。

### 接下来学什么

- [[efficiency-map]] —— 下一站：速比之外的另一半效率账，画在同一张图上
- [[pmsm]] —— 回上一站：速比另一头的那台电机，为什么转速越做越高
- [[multi-in-one-drive]] —— 门槛相对最低的一环，最先被收进多合一的壳里

### 来源

- 保时捷 Taycan 两挡变速器：一挡约 15.5:1、二挡约 8.1:1，高速巡航电机转速压回 5000 rpm 以下；奔驰纯电 CLA 约 11:1 与 5:1（易车技术解读，2026）：https://www.yiche.com/zhai/2697557
- 电驱减速箱 NVH 优化工程案例：总重合度 4.9 提升到 6、驱动工况错位量 23 μm 降到 13 μm、传递误差峰峰值显著下降（汽车测试网）：https://www.auto-testing.net/news/show-125390.html
- EV 减速器传递误差分析：啸叫机理、啮合频率算例（15000 rpm × 14 齿约 3.5 kHz）与修形后传递误差降约 80%（ZHY Gear 工程案例，厂商口径）：https://www.zhygear.com/?p=32219/
- ZF 两挡电驱宣称能耗降低约 5%、换挡点约 70 km/h（EV Seekers 行业解读）：https://evseekers.com/do-ev-have-transmissions/
