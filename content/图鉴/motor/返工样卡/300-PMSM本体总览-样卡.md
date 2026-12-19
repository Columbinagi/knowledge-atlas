## 300. PMSM 本体总览

- id: `pmsm-body-overview`
- 主题: `t3`
- 英文名: PMSM Body Overview

### 你可能会说

> 拆开一台永磁同步电机：转子上贴着一圈亮银色的磁钢，定子上是一圈槽、槽里塞满铜线，转子和定子之间能塞进一张纸。就这几样东西，凭什么通电就转？

### 是什么
一台永磁同步电机（PMSM）的全部工作，都发生在一条环形的磁路上：磁钢（在转子）→ 气隙 → 定子齿 → 定子轭 → 对侧齿 → 气隙 → 回到相邻的 S 极。磁通在气隙里与绕组电流相遇、出力，这条路就是本主题的地图。

### 别名
PMSM 全景、磁路总览、本体地图、PMSM overview

### 正文分点

#### 沿着一条磁通走一圈
从一块 N 极磁钢出发：磁通穿出磁钢、跨过气隙、进入正对着的定子齿；到齿根汇入定子轭，沿轭向左右两边分开走；再从相邻的齿下来、跨过气隙，钻进旁边那块 S 极磁钢，经转子铁芯闭合。
看清两件事。齿是「入口」，磁通从这里进出；轭是「横向通道」，把磁通从 N 极那一侧搬到 S 极那一侧。一块 N 极的磁通进轭后会分成左右两半，所以轭里实际走的是「半个极的磁通」——轭的厚度按这个数定，不是按整块磁钢的磁通定。

#### 一圈有几对极：p
图上这一圈有 4 块磁钢，N、S、N、S 交替——两个 N、两个 S，叫两对极，记 p = 2。这个符号在人话里就是「N 极有几块」：数一数就知道，不用算。
p 决定两件事：同样转速下电频率是它的 p 倍（见 [[speed-frequency-pole-pairs|转速、频率与极对数]]）；同样出力下每对极分摊多少转矩（见 [[torque-equation-psi-f-times-iq|转矩方程]]）。本卡只需要会数。

#### 定子上的两样东西：齿和绕组
齿是铁，负责接住磁通、把它导进轭；绕组是铜，塞在齿与齿之间的槽里。绕组通三相正弦电流时会造出一个旋转的磁场（电磁基础里的旋转磁场），这个旋转磁场与磁钢的磁场在气隙里「较劲」，转矩就是这么来的。定子的结构细节——槽形、绝缘、绕法——归 t4 定子与绕组，本卡只管「电流进去以后发生了什么」。

#### 转子只有两种姿态，这里只标路口
磁钢贴在转子外圆上，叫表贴式：气隙磁场干净、两个方向的电感几乎相等、控制直觉好，代价是磁钢靠胶和套筒固定。磁钢埋进转子铁芯里，叫内嵌式：两个方向的磁阻不一样，多出一项磁阻转矩，强度也好，代价是漏磁与工艺更复杂。这是本主题与转子结构（t5）的分岔点，两条路各有专卡，本卡只标个路口。

#### 这张地图怎么用
后面每一张卡都是这张图上的一环：气隙里的磁通怎么算成磁链（[[air-gap-flux-and-psi-f]]）、绕组怎么感应出反电动势（308–310）、转矩怎么算（312）、电压为什么有转速上限（322）。看卡之前先回到这张图，问一句「它讲的是哪一段」。
边界：本卡只给地图与走向，各段的量与算法归各自那张卡；结构、工艺与配合归 t4、t5。

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="PMSM 横截面：外圈是定子轭与十二个定子齿、槽内绕组，中间转子贴着四块 N/S 交替的磁钢；磁通从 N 极穿气隙进齿、沿轭分两路、再穿气隙回到相邻 S 极">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="138" cy="104" r="80" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <circle cx="138" cy="104" r="66" fill="var(--bg)"/>
  <path d="M189.49 111.24 L203.36 113.19 L203.36 94.81 L189.49 96.76 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M186.21 84.52 L199.19 79.28 L190.01 63.37 L178.98 71.99 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M170.01 63.02 L178.63 51.99 L162.72 42.81 L157.48 55.79 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M145.24 52.51 L147.19 38.64 L128.81 38.64 L130.76 52.51 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M118.52 55.79 L113.28 42.81 L97.37 51.99 L105.99 63.02 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M97.02 71.99 L85.99 63.37 L76.81 79.28 L89.79 84.52 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M86.51 96.76 L72.64 94.81 L72.64 113.19 L86.51 111.24 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M89.79 123.48 L76.81 128.72 L85.99 144.63 L97.02 136.01 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M105.99 144.98 L97.37 156.01 L113.28 165.19 L118.52 152.21 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M130.76 155.49 L128.81 169.36 L147.19 169.36 L145.24 155.49 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M157.48 152.21 L162.72 165.19 L178.63 156.01 L170.01 144.98 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M178.98 136.01 L190.01 144.63 L199.19 128.72 L186.21 123.48 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.1"/>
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
  <circle cx="138" cy="104" r="40" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <circle cx="138" cy="104" r="15" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/>
  <path d="M159.79 70.45 A 40 40 0 0 0 116.21 70.45 L111.86 63.74 A 48 48 0 0 1 164.14 63.74 Z" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1.2"/>
  <path d="M116.21 137.55 A 40 40 0 0 0 159.79 137.55 L164.14 144.26 A 48 48 0 0 1 111.86 144.26 Z" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1.2"/>
  <path d="M171.55 125.79 A 40 40 0 0 0 171.55 82.21 L178.26 77.86 A 48 48 0 0 1 178.26 130.14 Z" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="1.2"/>
  <path d="M104.45 82.21 A 40 40 0 0 0 104.45 125.79 L97.74 130.14 A 48 48 0 0 1 97.74 77.86 Z" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="1.2"/>
  <line x1="138.0" y1="58.0" x2="138.0" y2="47.0" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/><path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(138.0 47.0) rotate(-90.0)"/>
  <line x1="138.0" y1="150.0" x2="138.0" y2="161.0" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/><path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(138.0 161.0) rotate(90.0)"/>
  <line x1="194.0" y1="104.0" x2="182.0" y2="104.0" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/><path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(182.0 104.0) rotate(180.0)"/>
  <line x1="82.0" y1="104.0" x2="94.0" y2="104.0" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/><path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(94.0 104.0) rotate(0.0)"/>
  <path d="M138 31 A 73 73 0 0 1 211 104" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="8 5" stroke-linecap="round"/>
  <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(210.6 111.6) rotate(96.0)"/>
  <path d="M138 31 A 73 73 0 0 0 65 104" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="8 5" stroke-linecap="round"/>
  <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(65.4 111.6) rotate(-276.0)"/>
  <path d="M138 177 A 73 73 0 0 0 211 104" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="8 5" stroke-linecap="round"/>
  <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(210.6 96.4) rotate(-96.0)"/>
  <path d="M138 177 A 73 73 0 0 1 65 104" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="8 5" stroke-linecap="round"/>
  <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(65.4 96.4) rotate(-84.0)"/>
  <text x="138" y="108" text-anchor="middle" fill="var(--text-3)">轴</text>
  <text x="8" y="16" fill="var(--text-2)">4 块磁钢 = 2 对极，p = 2</text>
  <text x="232" y="66" fill="var(--text-2)">定子轭</text>
  <line x1="230" y1="63" x2="204" y2="66" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="232" y="92" fill="var(--text-2)">定子齿</text>
  <line x1="230" y1="89" x2="190" y2="76" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="232" y="118" fill="var(--red)">气隙</text>
  <line x1="230" y1="115" x2="190" y2="99" stroke="var(--red)" stroke-width="1"/>
  <text x="232" y="144" fill="var(--text-2)">磁钢</text>
  <line x1="230" y1="141" x2="183" y2="113" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="232" y="170" fill="var(--green)">绕组</text>
  <line x1="230" y1="167" x2="195" y2="127" stroke="var(--green)" stroke-width="1"/>
  <path d="M8 209 h13" stroke="var(--brand)" stroke-width="2.4"/>
  <path d="M16 205 l6 4 -6 4" fill="none" stroke="var(--brand)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="30" y="214" fill="var(--text-2)">磁通</text>
  <rect x="82" y="204" width="11" height="11" rx="2" fill="var(--gray-5)" stroke="var(--gray-4)"/>
  <text x="98" y="214" fill="var(--text-2)">铁芯</text>
  <rect x="150" y="204" width="11" height="11" rx="2" fill="var(--green)" fill-opacity=".3" stroke="var(--green)"/>
  <text x="166" y="214" fill="var(--text-2)">绕组</text>
  <rect x="218" y="204" width="11" height="11" rx="2" fill="var(--orange)" fill-opacity=".55"/>
  <text x="234" y="214" fill="var(--text-2)">N 极</text>
  <rect x="292" y="204" width="11" height="11" rx="2" fill="var(--purple)" fill-opacity=".55"/>
  <text x="308" y="214" fill="var(--text-2)">S 极</text>
  </g>
</svg>
```

### 一句话
磁钢造磁场、气隙交能量、绕组出转矩——一台 PMSM 的全部工作，都在这条绕一圈的磁路上。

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
- vs **BLDC**：同为永磁同步家族，反电动势波形与驱动方式不同，边界见 [[pmsm-vs-bldc-boundary]]。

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
- 《现代永磁电机理论与设计》第6章「永磁同步电动机基本理论和异步起动永磁同步电动机」6.2 永磁同步电动机的结构、6.4 磁路分析与计算：唐任远等著，机械工业出版社
- 《电机学》（第5版）第6章「同步电机」6.1 同步电机的基本结构和运行状态：汤蕴璆编著，机械工业出版社，ISBN 978-7-111-44709-2
