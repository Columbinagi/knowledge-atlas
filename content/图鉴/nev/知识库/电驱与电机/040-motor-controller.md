## 040. 电机控制器 MCU

- id: `motor-controller`
- 分类: `c3`
- 英文名: Motor Control Unit (MCU)

### 你可能会说

> 电机前面那个盒子到底是干什么的？为什么换个控制器，一台电机能跑出完全不同的性能？

### 是什么

电机控制器就是电驱里指挥电机的那个盒子：它把电池的直流电变成三相交流喂给电机——频率调多高，电机就转多快；电流给多大，劲儿就有多大。它一头接电池、一头接电机，是「踩下踏板 → 电机出力」这条指令链的最后一站。

### 详解

- 可以把控制器想成「翻译官」：踏板说的是人话（我想快点、我想有力气），电机只听得懂三相电的「节拍与大小」——控制器把前者实时翻译成后者。而且翻译是双向的：驱动时直流变三相交流，滑行与刹车时反过来把交流变回直流存回电池，这就是动能回收。
- 硬件上它是一台双向变频器：驱动时直流变三相交流（逆变），滑行与制动时三相交流变回直流（整流，动能回收）。双向能量流动是它与工业变频器最本质的一处差别。
- 它最终决定两件事：输出频率决定电机的同步转速（n = 60f/p），输出电流决定转矩。所以加速踏板踩下去的落点，是三相桥上六个开关的通断时序。
- 控制靠弱电、变换靠强电，两者装在一个壳里：一块控制板负责算法与保护，一组功率模块负责通断大电流，中间由门极驱动电路隔开——这也是它同时被叫「控制器」和「逆变器」的原因。

### 先知道

- 电驱系统（见 [[edrive-system]]）
- 永磁同步电机（见 [[pmsm]]）
- 三相交流电机基本原理
- 直流与交流的区别

### 别名

MCU、逆变器、电机逆变器、变频器

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：动力电池经母线电容进入三相逆变桥，桥输出三相交流驱动电机；上方整车控制器把扭矩指令下给控制板，控制板再用门极驱动信号控制桥臂的六个开关。"><defs><marker id="mk-040-mcu-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-040-mcu-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-040-mcu-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-040-mcu-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-040-mcu-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-040-mcu-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="18" y="12" width="86" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/><text x="61" y="31.55" text-anchor="middle" fill="var(--text-2)">整车控制器</text><line x1="106" y1="27" x2="176" y2="27" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-040-mcu-b)"/><rect x="178" y="12" width="112" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="234" y="31.55" text-anchor="middle" fill="var(--text-2)">控制板</text><line x1="230" y1="44" x2="230" y2="84" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mk-040-mcu-b)"/><rect x="14" y="100" width="60" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="44" y="126.55" text-anchor="middle" fill="var(--text-2)">动力电池</text><line x1="76" y1="122" x2="96" y2="122" stroke="var(--orange)" stroke-width="2.6" marker-end="url(#mk-040-mcu-o)"/><rect x="98" y="100" width="60" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="128" y="126.55" text-anchor="middle" fill="var(--text-2)">母线电容</text><line x1="160" y1="122" x2="178" y2="122" stroke="var(--orange)" stroke-width="2.6" marker-end="url(#mk-040-mcu-o)"/><rect x="180" y="86" width="100" height="72" rx="6" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.6"/><rect x="192" y="96" width="18" height="12" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1.1"/><rect x="220" y="96" width="18" height="12" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1.1"/><rect x="248" y="96" width="18" height="12" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1.1"/><rect x="192" y="136" width="18" height="12" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1.1"/><rect x="220" y="136" width="18" height="12" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1.1"/><rect x="248" y="136" width="18" height="12" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1.1"/><text x="230" y="126.55" text-anchor="middle" fill="var(--text-2)">三相逆变桥</text><line x1="282" y1="122" x2="300" y2="122" stroke="var(--orange)" stroke-width="2.6" marker-end="url(#mk-040-mcu-o)"/><rect x="302" y="100" width="84" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="344" y="126.55" text-anchor="middle" fill="var(--text-2)">驱动电机</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图，六个开关只有通断两态，靠 PWM 占空比按正弦变化，经绕组电感滤掉开关分量后电机看到三相正弦电流；开关频率越高波形越好但器件损耗越大。"><defs><marker id="t4-motor-controller-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="8" y="82" width="72" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><line x1="28" y1="94" x2="60" y2="94" stroke="var(--brand)" stroke-width="2.4"/><line x1="36" y1="101" x2="52" y2="101" stroke="var(--brand)" stroke-width="1.4"/><text x="44" y="126" text-anchor="middle" fill="var(--text)">直流母线</text><line x1="82" y1="110" x2="94" y2="110" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-motor-controller-b)"/><rect x="96" y="82" width="88" height="56" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><rect x="113" y="90" width="14" height="9" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1"/><rect x="133" y="90" width="14" height="9" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1"/><rect x="153" y="90" width="14" height="9" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1"/><rect x="113" y="103" width="14" height="9" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1"/><rect x="133" y="103" width="14" height="9" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1"/><rect x="153" y="103" width="14" height="9" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1"/><text x="140" y="126" text-anchor="middle" fill="var(--text)">六开关通断</text><line x1="186" y1="110" x2="198" y2="110" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-motor-controller-b)"/><rect x="200" y="82" width="76" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><path d="M217 104 a7 7 0 0 1 14 0 a7 7 0 0 1 14 0 a7 7 0 0 1 14 0" fill="none" stroke="var(--brand)" stroke-width="1.8"/><text x="238" y="126" text-anchor="middle" fill="var(--text)">电感滤波</text><line x1="278" y1="110" x2="294" y2="110" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-motor-controller-b)"/><rect x="296" y="82" width="96" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><path d="M316 94 q7 -5 14 0 t14 0 t14 0 t14 0" fill="none" stroke="var(--brand)" stroke-width="1.6"/><path d="M316 102 q7 -5 14 0 t14 0 t14 0 t14 0" fill="none" stroke="var(--orange)" stroke-width="1.6"/><path d="M316 110 q7 -5 14 0 t14 0 t14 0 t14 0" fill="none" stroke="var(--green)" stroke-width="1.6"/><text x="344" y="126" text-anchor="middle" fill="var(--text)">三相正弦</text><text x="200" y="180" font-size="12" text-anchor="middle" fill="var(--text-2)">占空比按正弦 · 频率↑损耗↑</text></g></svg>
```

### 一句话

它的活是两件：把直流变成频率与幅值都可调的三相交流（强电），把它调成整车要的转速与转矩（弱电）——所以它既是功率变换器，也是运动控制器。

### 演示注解


图注：流程视图——电池经电容、逆变桥到电机，控制板给开关信号。

示意图：功率回路为简化画法，三相桥的六个开关按上下两排示意，不展开桥臂接线；母线电容实际并联在直流母线两端，图中按能量流向排成串联次序；控制板到各管的驱动通道与电流、温度采样的具体走线未画出。

旧图撤下的标注记于此。① 旧图底部两行注脚「驱动：DC → 三相交流（频率定转速、电流定转矩）」「回馈：三相交流 → DC（制动能量回收）」——双向能量流在正文「详解」里已讲清，本图只回答「功率往哪走、谁在控制」，故删。② 旧图箭头上的「扭矩指令」「门极驱动信号」两处文字：新图只留箭头不写字，含义是整车控制器（VCU）下发扭矩需求、控制板下发开关驱动信号。③ 旧图标「薄膜电容」，按正文口径改标「母线电容」（同一部件）。④ 旧图的电机「M」符号与「DC」「三相交流」两处小标注一并删除，电机只留名称。

看图要点：橙色粗箭头是功率流（电池 → 母线电容 → 三相桥 → 电机，制动时反向回馈）；细虚线箭头是控制流（VCU → 控制板 → 桥臂开关）。功率大电流与控制小信号装在同一个壳里，但走的是两条路。

图注：流程视图——直流母线经六开关与电感，拼出三相正弦。

示意：四个方框只表示变换先后，不表示电路拓扑；六开关画成上下两排通断小块，电感为线圈符号，三相正弦按 U/V/W 配色（U=品牌蓝、V=橙、W=绿）；PWM 占空比按正弦、开关频率与损耗的取舍见正文「直流怎么变成「频率可调的三相交流」」，n = 60f/p 在正文，图中不标数值。

### 主线位置

当前: 5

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

#### 它在指令链上的位置：把「要多少」翻成「怎么做」的那一环

整条链是这样走的：加速踏板位置 → 整车控制器（VCU）解析成整车扭矩需求 → 经 CAN 总线发给 MCU → MCU 把它分解成转矩电流与励磁电流的目标值 → 电流环算出三相电压指令 → PWM 变成六个开关的占空比。

这条链上，VCU 只决定「要多少」，MCU 决定「怎么做」。所以它不只是功率器件，更是电机与整车之间唯一的翻译层：整车对动力响应的所有要求，最终都要落到它的采样精度、电流环带宽和扭矩过渡的平顺程度上。判断一台车「电门跟不跟脚」，看电机参数不如先看控制器的响应指标。

#### 直流怎么变成「频率可调的三相交流」

六个开关只有通、断两态，本身出不了正弦波：靠脉宽调制（PWM）让占空比按正弦变化，绕组电感滤掉高频开关分量后，电机才「看」到三相正弦电流——四步链条见图解 PWM 流程图。

输出频率定同步转速（n = 60f/p），输出电流定转矩；开关频率越高，波形越接近正弦，开关损耗也越大，最高开关频率被器件与散热卡住。

#### 这几年同时在三件事上变

器件在换代。主驱功率模块正从硅基 IGBT 转向碳化硅（SiC）——SiC 的开关损耗与导通损耗都更低，同样散热条件下能把开关频率做得更高，输出电流更平滑、滤波与冷却的负担也更小；代价是器件本身更贵。据第三方机构统计，2026 年 1–5 月国内新能源上险乘用车的主驱功率模块中，SiC MOSFET 占比约 30.9%（NE 时代口径）。

电压在抬高。母线电压从 400V 抬到 800V，同样功率下电压翻倍、电流减半，导线截面、铜损与发热都跟着降。800V 与 SiC 基本是绑定的——碳化硅的耐压与低损耗特性正对高压场景。2026 年国内 800V 车型渗透率约 33%，而在这些车型里，碳化硅的主驱渗透率约 77%（国信证券月报，2026-07-17，口径来自 NE 时代）。

集成在加深。控制器越来越少单独成一个盒子，而是与电机、减速器共壳、共冷却回路——这正是 [[multi-in-one-drive]] 在做的事。器件与电压的变化反过来又给集成腾出了空间。

安全这一侧另有一条不变的要求：主驱控制器位于扭矩指令链末端，失效会直接导致非预期加速或失去动力，因此按 ISO 26262 通常被定为 ASIL C 或 ASIL D——具体等级由整车安全目标逐级推导，不是器件自己选的档位。

### 使用场景

**什么时候用**

- 看效率数字时，先问清是哪一层口径：器件级、控制器级，还是总成端到端

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>器件 / 模块级</span><span class="mk-tag blue">数值最高</span></div><div class="mk-row between"><span>控制器级</span><span class="mk-tag orange">约 98%（峰值 · 示意）</span></div><div class="mk-row between"><span>总成端到端</span><span class="mk-tag gray">约 89%（示意）</span></div></div>
```

- 排查「电门不跟脚」时，把 MCU 侧的响应指标列进检查清单

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>电流环带宽</span><span class="mk-line" style="width:52%"></span></div><div class="mk-row"><span>转子位置估计</span><span class="mk-line" style="width:38%"></span></div><div class="mk-row"><span>扭矩过渡平顺度</span><span class="mk-line" style="width:44%"></span></div></div>
```

**什么时候不用**

- 拿峰值效率当常用区效率：峰值效率往往只在某一个工况点上成立

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">峰值点</span><span>单一工况</span></div><div class="mk-row between"><span class="mk-tag gray">常用区</span><span class="mk-tag gray">按工况加权后的结果</span></div></div>
```

- 把控制器的效率直接当成整车电驱效率：它只是效率连乘里的一环

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>控制器</span><span class="mk-tag orange">峰值约 98%</span></div><div class="mk-row between"><span>「所以整车电驱就是 98%」</span><span class="mk-tag red">不成立</span></div></div>
```

### 容易混淆

- vs **逆变器**：严格说，逆变器只指 MCU 里做直流变交流的那一段（功率模块及其驱动），MCU 还包含控制板、传感器与全套保护策略。行业里两者经常混用，但谈到「效率 98%」这类数字时，先分清说的是哪一段。
- vs **工业变频器**：同样把直流变成交流，但两者的定位不同。工业变频器按额定点标定效率与温升、按电柜环境设计，再生能量通常经制动单元与制动电阻以热能散掉——要真正回收，得专门配四象限机型或能量回馈单元，受电网条件与成本限制；车用则把回馈当成基本功能，因为每一度电都直接关系续航。此外车用还要过车规的振动、宽温、电磁兼容与功能安全关。所以两边的效率数字与寿命数字不能互套。
- vs **整车控制器（VCU）**：VCU 决定「要多少扭矩」，MCU 决定「怎么让电机产生这个扭矩」。指令链上 VCU 在上游，统管整车能量与安全策略；MCU 在下游，只对电机负责。

### 选择题

某控制器标称「峰值效率 99%」，能否据此判断它比另一款标「控制器级 98%」的产品更省电？

- A. 能，99% 高于 98%，所以更省电
- B. 不能，要先确认两者是不是同一层级口径（器件级 / 控制器级 / 总成级），以及是峰值点还是全工况加权
- C. 能，但需要先按母线电压折算

答案: B

解析: 效率数字本身不自带口径。同一台控制器，器件级的数值、控制器级的数值、总成端到端连乘后的数值可以差好几个百分点；峰值点是单一工况，常用区是按工况加权。三者不对齐就没有可比性——先问清分母、工况与产品阶段，再谈谁高谁低。

### 告诉 AI

请解释电机控制器（MCU）时，区分三层：器件级、控制器级、总成级，并说明每一层的效率数字各自包含哪些损耗。凡涉及「A 比 B 效率高多少」，请同时标注分母口径、是峰值还是持续、是样机还是量产件；口径未说明时直接写「口径未说明」，不要替它换算。

### 接下来学什么

- [[pmsm]] —— 回到电机本体：MCU 输出的频率与电流，怎么变成转速与转矩
- [[sic-mosfet]] —— 下一站：三相桥上的六个开关，正在换成碳化硅

### 来源

- 电机控制器（MCU）的硬件本质与功能本质解析（行业科普整理，非官方口径）：http://www.cnscience.com/news/html?107955.html
- 新能源车用逆变器结构、效率与参数区间概览（百度爱采购百科，行业整理口径）：https://b2bwiki.baidu.com/encyclopedic/ev-inverter
- 整车控制器与 MCU、BMS 的分工（百度百科「整车控制系统」）：https://baike.baidu.com/item/%E6%95%B4%E8%BD%A6%E6%8E%A7%E5%88%B6%E7%B3%BB%E7%BB%9F/67481038
- 牵引逆变器的功能安全等级（通常定为 ASIL C 或 ASIL D）与安全机制（Avnet Silica 技术文章）：https://my.avnet.com/silica/solutions/technologies/power/safety-regulations/iso26262/
- 功率器件景气度、SiC 主驱渗透率与 800V 车型渗透率（国信证券「能源电子月报」，2026-07-17；统计口径来自 NE 时代、中汽协）：https://www.eet-china.com/mp/a511941.html
