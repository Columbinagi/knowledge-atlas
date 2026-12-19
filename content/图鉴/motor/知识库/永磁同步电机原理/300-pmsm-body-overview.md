## 300. PMSM 本体总览

- id: `pmsm-body-overview`
- 主题: `t3`
- 英文名: PMSM Body Overview

### 你可能会说

> 拆开一台永磁同步电机：转子上贴着一圈亮银色的磁钢，定子上是一圈槽、槽里塞满铜线，转子和定子之间能塞进一张纸。就这几样东西，凭什么通电就转？

### 是什么
一台永磁同步电机（PMSM，Permanent Magnet Synchronous Motor）的全部工作，都发生在一条环形的磁路上：磁钢在转子上造出磁场，磁通跨过气隙进入定子齿，沿定子轭绕到相邻的齿，再跨气隙回到磁钢的另一极。定子绕组通电后在这条路上与磁场相遇、出力。本卡给的是这台机器的全景地图，后面每张卡放大其中一段。

### 别名
PMSM 全景、磁路总览、本体地图、PMSM overview

### 正文分点

#### 沿着一条磁通走一圈
磁通 Φ 是穿过一个面的磁感线总数，单位韦伯（Wb），定义见 [[magnetic-field-basics]]。

从一块 N 极磁钢出发：磁通穿出磁钢、跨过气隙、进入正对着的定子齿；到齿根汇入定子轭，沿轭向左右两边分开走；再从相邻的齿下来、跨过气隙，钻进旁边那块 S 极磁钢，经转子铁芯闭合。

看清两件事。齿是「入口」，磁通从这里进出；轭是「横向通道」，把磁通从 N 极那一侧搬到 S 极那一侧。一块 N 极的磁通进轭后会分成左右两半，所以轭里实际走的是「半个极的磁通」——轭的厚度按这个数定，不是按整块磁钢的磁通定。

#### 一圈有几对极：p
图上这一圈有 4 块磁钢，N、S、N、S 交替——两个 N、两个 S，叫两对极，记 p = 2。这个符号在人话里就是「N 极有几块」：数一数就知道，不用算。图上定子 12 个齿、转子 4 块磁钢，平均每极 3 槽；槽极配合的设计取舍不在本卡。

p 决定两件事：同样转速下电频率是它的 p 倍（换算见 [[speed-frequency-pole-pairs|转速、频率与极对数]]）；同样出力下每对极分摊多少转矩（见 [[torque-equation-psi-f-times-iq|转矩方程]]）。本卡只需要会数。

#### 定子上的两样东西：齿和绕组
齿是铁，负责接住磁通、把它导进轭；绕组是铜，塞在齿与齿之间的槽里。绕组通三相正弦电流时会造出一个旋转的磁场（原理归 [[rotating-magnetic-field|旋转磁场]]），这个旋转磁场与磁钢的磁场在气隙里较劲，转矩就是这么来的。定子的结构细节——槽形、绝缘、绕法——归 t4 定子与绕组，本卡只管「电流进去以后发生了什么」。

#### 转子只有两种姿态，这里只标路口
磁钢贴在转子外圆上，叫表贴式：气隙磁场干净、d、q 两个方向的电感几乎相等（定义见 [[dq-axes-concept|d 轴与 q 轴]]）、控制直觉好，代价是磁钢靠胶和套筒固定。磁钢埋进转子铁芯里，叫内嵌式：d、q 两个方向的磁阻不一样，多出一项磁阻转矩，强度也好，代价是漏磁与工艺更复杂。这是本主题与转子结构（t5）的分岔点，两条路各有专卡，本卡只标个路口。

#### 三个部件各管一段磁路，各有一本「尺寸账」
定子、转子、气隙各管一段，每段的截面都由「它要过多大磁通」倒推出来。小型永磁伺服的单边气隙常见 0.3–0.6 mm，车用驱动电机多在 0.6–1.0 mm（典型值，随厂家与机座号不同）；气隙磁密的设计值常见 0.6–0.9 T。定子齿按一个极距下的磁通定宽，齿内磁密一般压到 1.5–1.7 T 以下（工程通用取值；电工钢牌号按 GB/T 2521.1-2016《全工艺冷轧电工钢 第1部分：晶粒无取向钢带（片）》选）；轭只走半个极的磁通，轭厚按这半个极单独算，不与齿宽成固定比例。转子侧的磁钢厚度常见 2–5 mm（典型值），牌号按 GB/T 13560-2017《烧结钕铁硼永磁材料》选。

这段账的意义：磁钢加厚、气隙缩小都能把气隙磁密抬上去，代价分别是磁钢成本与机械风险；定子齿加宽能降齿磁密，代价是槽面积变小、同样电流下铜耗上升。谁把哪一段让出来，是后面所有设计取舍的源头。

#### 一个算例：从极对数算到轴上的转矩
以一台 8 极（p = 4）、额定 3000 r/min 的 PMSM 为例，四个数就能把电磁量与机械量接上：

- 电频率 f = p·n/60 = 4×3000/60 = 200 Hz，电角速度 ωe = 2πf ≈ 1257 rad/s；
- 取 ψf = 0.08 Wb（典型值 0.05–0.15 Wb）、iq = 200 A，则 T = 1.5·p·ψf·iq = 1.5×4×0.08×200 = 96 N·m；
- 同一 ψf 在 3000 r/min 下的相反电动势（相电压有效值）E = ωe·ψf/√2 ≈ 1257×0.08/1.414 ≈ 71 V，折合 Ke ≈ 24 V/krpm（典型值 10–30 V/krpm）；
- 轴上机械功率 P = T·ωm = 96×(2π×3000/60) ≈ 30 kW。

算例露出 ψf 的两副面孔：同样要 96 N·m，ψf 若提到 0.12 Wb，电流可降到约 133 A，铜耗随之下降；但 3000 r/min 下反电动势升到约 107 V，控制器能用的电压余量变薄（电压上限见 [[voltage-equation-and-emf-limit]]）。选磁钢厚度，本质就是在「电流小一点」和「电压余量大一点」之间挪。

#### 设计上的三组取舍
- 气隙小 vs 大：小气隙用同样磁钢换到更高气隙磁密，转矩密度高；代价是装配公差、轴承游隙、扫膛风险都变紧，齿槽转矩与振动噪声也更难压。大气隙机械宽容、弱磁容易，代价是同转矩要更多磁钢或安匝。
- 磁钢厚 vs 薄：厚磁钢抗退磁、气隙磁密高；代价是钕铁硼用量与漏磁。薄磁钢省料，但退磁裕度变薄，短路去磁时更危险（[[short-circuit-demag-protection]]）。
- 极对数多 vs 少：同样转速下多极对的电频率更高（f = p·n/60），铁损与开关频率压力大；换来的是转矩密度高、端部短。少极对电频率低、铁损小，机器却更粗大（[[pole-pairs-in-pmsm]]）。

#### 标准与试验口径
这张地图上的量，哪些有标准可依、哪些只能靠设计文件，值得先分清：

- 术语：GB/T 2900.25-2008《电工术语 旋转电机》给「同步转速」「极距」这类词的统一定义，写方案时先按它对齐叫法。
- 试验：GB/T 22669-2008《三相永磁同步电动机试验方法》第 6 章空载试验包含空载反电动势测定，是「反电动势对不对」的验收依据；GB/T 1029-2021《三相同步电机试验方法》覆盖同步电机的通用试验；变频器供电时的损耗与效率按 GB/T 32877-2022《变频器供电交流电动机确定损耗和效率的特定试验方法》确定。
- 定额与性能：GB/T 755-2025《旋转电机 定额与性能》管定额、温升与性能保证值；车用驱动电机系统另有 GB/T 18488-2024《电动汽车用驱动电机系统》。
- 材料：磁钢牌号按 GB/T 13560-2017，电工钢按 GB/T 2521.1-2016。

具体限值以各标准正文为准，本卡不转抄表格；把「哪一段该由哪本标准管」对上，比背数字有用。

#### 常见变体（类型学）
本体只有一条磁路，但「磁钢放哪、反电动势长什么样、绕组怎么排」三处各有主流路线：

| 变体 | 拿到的 | 付出的代价 | 详见 |
|---|---|---|---|
| 表贴式（SPM） | 气隙磁密干净、Ld≈Lq、控制简单 | 磁钢靠胶与护套固定，弱磁能力弱 | [[surface-mounted-pm-rotor]] |
| 内嵌式（IPM） | 多一项磁阻转矩、高速强度好 | 漏磁与冲片工艺复杂 | [[interior-pm-rotor-salience]] |
| 正弦反电动势 | 配正弦电流，转矩平稳 | 需要连续位置与矢量控制 | [[back-emf-waveform-sine-vs-trapezoid]] |
| 梯形反电动势（BLDC） | 方波电流、每 60° 换相，控制简单 | 换相转矩脉动大 | [[pmsm-vs-bldc-boundary]] |
| 分布绕组 | 反电动势接近正弦、谐波小 | 端部长、铜耗高 | 定子细节归 t4 |
| 集中绕组 | 端部短、省铜 | 磁动势谐波大，齿槽转矩与脉动更明显 | 定子细节归 t4 |

#### 失效不是「坏了」，是四个入口
本体层面的故障，几乎都会先在四个可测的量上留痕：反电动势、电流、温度、振动噪声。现场按下面四条对号入座：

- 退磁：同转速、同温度下空载反电动势相对初始值下降超过 5%，且同转矩所需电流上升。测量按 GB/T 22669-2008 第 6 章空载试验。处置：查磁钢温度记录与短路、过流历史（[[magnet-temperature-risk]]）。
- 失步：位置反馈与反电动势相位对不上，表现为起动堵转、过流跳闸或转矩突然跌落；判据是给定转速下位置误差持续增大、电流环进入饱和（[[position-sensing-and-synchronism]]）。
- 匝间短路：三相电流不平衡、局部温升异常、空载反电动势三相不对称。停机后用匝间冲击或三相电阻比较确认；试验方法归 t9。
- 扫膛与轴承失效：气隙不均导致定转子擦碰，现象是金属摩擦声、振动上升、气隙内有铁粉；拆检量单边气隙与轴承游隙。

另有一类不算「失效」的固有现象——齿槽转矩造成的低速爬行与定位偏差，归 [[cogging-torque]]，别和上面四条混在一起。

#### 这张地图怎么用
后面每一张卡都是这张图上的一环：气隙里的磁通怎么算成磁链（[[air-gap-flux-and-psi-f]]）、绕组怎么感应出反电动势（308–310）、转矩怎么算（312）、电压为什么有转速上限（322）。看卡之前先回到这张图，问一句「它讲的是哪一段」。

地图这个比方有一处不成立：地图是死的，电机一转，磁通路径随转子一起转，定子齿轮流被扫过；图上画的是某一瞬间。

边界：本卡只给地图与走向，各段的量与算法归各自那张卡；结构、工艺与配合归 t4、t5。

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="PMSM 横剖面（沿垂直于轴线切开）：外圈是定子轭与十二个定子齿、槽内绕组，中间转子贴着四块 N/S 交替的磁钢；轭与齿为实体、用同一方向剖面线表示，转子铁芯用另一种剖面线，气隙留白；磁通从 N 极穿气隙进齿、沿轭分两路、再穿气隙回到相邻 S 极">
    <defs>
    <pattern id="hatch-300-s" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-300-r" width="4" height="4" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="138" cy="104" r="80" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1"/>
  <circle cx="138" cy="104" r="66" fill="var(--bg)"/>
  <path d="M189.49 111.24 L203.36 113.19 L203.36 94.81 L189.49 96.76 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M186.21 84.52 L199.19 79.28 L190.01 63.37 L178.98 71.99 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M170.01 63.02 L178.63 51.99 L162.72 42.81 L157.48 55.79 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M145.24 52.51 L147.19 38.64 L128.81 38.64 L130.76 52.51 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M118.52 55.79 L113.28 42.81 L97.37 51.99 L105.99 63.02 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M97.02 71.99 L85.99 63.37 L76.81 79.28 L89.79 84.52 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M86.51 96.76 L72.64 94.81 L72.64 113.19 L86.51 111.24 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M89.79 123.48 L76.81 128.72 L85.99 144.63 L97.02 136.01 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M105.99 144.98 L97.37 156.01 L113.28 165.19 L118.52 152.21 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M130.76 155.49 L128.81 169.36 L147.19 169.36 L145.24 155.49 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M157.48 152.21 L162.72 165.19 L178.63 156.01 L170.01 144.98 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M178.98 136.01 L190.01 144.63 L199.19 128.72 L186.21 123.48 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M191.24 94.99 L201.1 93.33 L197.99 81.69 L188.61 85.18 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M179.61 69.58 L187.31 63.2 L178.8 54.69 L172.42 62.39 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M156.82 53.39 L160.31 44.01 L148.67 40.9 L147.01 50.76 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M128.99 50.76 L127.33 40.9 L115.69 44.01 L119.18 53.39 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M103.58 62.39 L97.2 54.69 L88.69 63.2 L96.39 69.58 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M87.39 85.18 L78.01 81.69 L74.9 93.33 L84.76 94.99 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M84.76 113.01 L74.9 114.67 L78.01 126.31 L87.39 122.82 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M96.39 138.42 L88.69 144.8 L97.2 153.31 L103.58 145.61 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M119.18 154.61 L115.69 163.99 L127.33 167.1 L128.99 157.24 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M147.01 157.24 L148.67 167.1 L160.31 163.99 L156.82 154.61 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M172.42 145.61 L178.8 153.31 L187.31 144.8 L179.61 138.42 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M188.61 122.82 L197.99 126.31 L201.1 114.67 L191.24 113.01 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <circle cx="138" cy="104" r="50" fill="var(--bg)"/>
  <circle cx="138" cy="104" r="50" fill="none" stroke="var(--red)" stroke-width="4" stroke-opacity=".25"/>
  <circle cx="138" cy="104" r="40" fill="url(#hatch-300-r)" stroke="var(--gray-4)" stroke-width="1"/>
  <circle cx="138" cy="104" r="15" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/>
  <path d="M159.79 70.45 A 40 40 0 0 0 116.21 70.45 L111.86 63.74 A 48 48 0 0 1 164.14 63.74 Z" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1.2"/>
  <path d="M116.21 137.55 A 40 40 0 0 0 159.79 137.55 L164.14 144.26 A 48 48 0 0 1 111.86 144.26 Z" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1.2"/>
  <path d="M171.55 125.79 A 40 40 0 0 0 171.55 82.21 L178.26 77.86 A 48 48 0 0 1 178.26 130.14 Z" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="1.2"/>
  <path d="M104.45 82.21 A 40 40 0 0 0 104.45 125.79 L97.74 130.14 A 48 48 0 0 1 97.74 77.86 Z" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="1.2"/>
  <line x1="138.0" y1="58.0" x2="138.0" y2="47.0" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/><path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(138.0 47.0) rotate(-90.0)"/>
  <line x1="138.0" y1="150.0" x2="138.0" y2="161.0" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/><path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(138.0 161.0) rotate(90.0)"/>
  <line x1="189.5" y1="104.0" x2="182.0" y2="104.0" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/><path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(182.0 104.0) rotate(180.0)"/>
  <line x1="86.5" y1="104.0" x2="94.0" y2="104.0" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/><path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(94.0 104.0) rotate(0.0)"/>
  <path d="M138 31 A 73 73 0 0 1 211 104" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="8 5" stroke-linecap="round"/>
  <path d="M138 31 A 73 73 0 0 0 65 104" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="8 5" stroke-linecap="round"/>
  <text x="138" y="108" text-anchor="middle" fill="var(--text-3)">轴</text>
  <text x="138" y="136" text-anchor="middle" fill="var(--orange)">N</text>
  <text x="172" y="108" text-anchor="middle" fill="var(--purple)">S</text>
  <text x="8" y="16" fill="var(--text-2)">4 块磁钢 = 2 对极（p = 2）；橙 N、紫 S</text>
  <text x="138" y="80" text-anchor="middle" fill="var(--orange)">N</text>
  <text x="104" y="108" text-anchor="middle" fill="var(--purple)">S</text>
  <text x="228" y="54" fill="var(--text-2)">定子铁芯（齿、轭）</text>
  <line x1="228" y1="58" x2="203" y2="68" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="228" y1="58" x2="190" y2="75" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="228" y="100" fill="var(--green)">绕组</text>
  <line x1="228" y1="104" x2="196" y2="119" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="228" y="146" fill="var(--red)">气隙</text>
  <line x1="228" y1="150" x2="176" y2="136" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="200" text-anchor="middle" fill="var(--text-3)">箭头＝跨气隙的磁通；虚线＝轭内磁通，每极分两半</text>
  <text x="200" y="216" text-anchor="middle" fill="var(--text-3)">下半两个极同理，省略</text>
  </g>
</svg>
```

### 一句话
磁通从 N 极过气隙进齿，沿轭（虚线）绕到相邻 S 极

### 使用场景
**什么时候用**
- 学完 t2 进 PMSM，需要一张总图定位后面的卡
- 评审电磁方案时，先对齐「本体侧」的说法
- 读反电动势、转矩方程之前建立坐标系

**什么时候不用**
- 查结构、工艺与配合——归 t4、t5
- 控制算法与逆变器——归第 4 部
- 铭牌与选型——t1、t8

### 主线位置
当前: 2
标题: 理解原理
说明: t3 开场卡：铺开磁路全景，之后每一张卡放大其中一环

1. 走一圈 —— 从 N 极出发，经齿、轭，回到 S 极
2. 数极对 —— 4 块磁钢 = 2 对极，p = 2
3. 认分工 —— 齿接磁通、轭搬磁通、绕组出力
4. 按图索卡 —— 沿地图逐环深挖

### 容易混淆
- vs **PMSM 结构卡（t5）**：t3 讲电磁上发生了什么，t5 讲结构上怎么实现；同一台机器两个视角，互链不重讲。
- vs **PMSM 与驱动器**：本体只到「绕组端口给什么」为止，逆变器与算法归第 4 部。
- vs **无刷直流电机（BLDC）**：同为永磁同步家族，反电动势波形与驱动方式不同，边界见 [[pmsm-vs-bldc-boundary]]。

### 选择题
图上定子轭里的磁通，大约是「每个磁极的磁通」的多少？
- A. 等于每个磁极的磁通
- B. 约为每个磁极磁通的一半
- C. 为零，轭只是机械支撑
- D. 是每个磁极磁通的两倍
答案: B
解析: 见「沿着一条磁通走一圈」：一块 N 极的磁通进轭后向左右两边分开，各走一半到相邻的两个 S 极，所以轭的截面按半个极的磁通设计。C 错在轭是磁通路的一部分，不是纯结构件。

### 接下来学什么
- [[surface-mounted-pm-rotor]] —— 磁钢贴在表面，结构上得到什么
- [[interior-pm-rotor-salience]] —— 磁钢埋进去，凸极性从哪来
- [[air-gap-flux-and-psi-f]] —— 气隙里那点磁通怎么算成磁链

### 来源
- 《现代永磁电机理论与设计》（第1版，1997；2016 年重印）第6章「永磁同步电动机基本理论和异步起动永磁同步电动机」6.2 永磁同步电动机的结构、6.4 磁路分析与计算：唐任远等著，机械工业出版社，ISBN 978-7-111-52537-0
- 《电机学》（第5版）第6章「同步电机」6.1 同步电机的基本结构和运行状态：汤蕴璆编著，机械工业出版社，2014，ISBN 978-7-111-44709-2
- GB/T 2900.25-2008《电工术语 旋转电机》：国家标准化管理委员会，2008（旋转电机术语的统一定义）
- GB/T 22669-2008《三相永磁同步电动机试验方法》：国家标准化管理委员会，2008（发布 2008-12-31，实施 2009-11-01；第 6 章空载试验含空载反电动势测定）
- GB/T 1029-2021《三相同步电机试验方法》：国家标准化管理委员会，2021（同步电机通用试验方法）
- GB/T 755-2025《旋转电机 定额与性能》：国家标准化管理委员会，2025（定额、温升与性能保证值）
- GB/T 18488-2024《电动汽车用驱动电机系统》：国家标准化管理委员会，2024（车用驱动电机系统，发布即实施 2024-05-28）
- GB/T 32877-2022《变频器供电交流电动机确定损耗和效率的特定试验方法》：国家标准化管理委员会，2022（变频供电时的损耗与效率试验）
- GB/T 13560-2017《烧结钕铁硼永磁材料》：国家标准化管理委员会，2017（发布 2017-10-14，实施 2018-05-01）
- GB/T 2521.1-2016《全工艺冷轧电工钢 第1部分：晶粒无取向钢带（片）》：国家标准化管理委员会，2016（定子铁芯材料牌号）
