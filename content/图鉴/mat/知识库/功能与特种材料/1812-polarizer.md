## 1812. 偏光片

- id: `polarizer`
- 主题: `t7`
- 英文名: Polarizer (PVA polarizing film)

### 是什么
偏光片是一种只让特定振动方向的光通过的光学功能膜，液晶显示器的成像离不开它。主流产品是碘系 PVA 偏光片：聚乙烯醇（PVA）膜浸碘染色后单轴拉伸，碘络合物沿拉伸方向排列，形成吸收一个方向振动、放行另一个方向的「栅栏」。PVA 层薄而脆、怕水，实际产品两面贴三醋酸纤维素（TAC）保护膜，再加补偿膜、离型膜与表面处理层，是一套多层复合结构。它不发光、也不改变光强分布，只负责筛选偏振方向；LCD 面板上下各用一片，一片起偏、一片检偏，缺一片就无法成像。除显示外，太阳镜、相机滤镜、3D 眼镜也用它起偏。

### 别名
偏振片、PVA 偏光膜、POL 膜

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="偏光片示意：PVA 浸碘拉伸后碘络合物排成栅栏只放行一个方向的振动，LCD 靠起偏片、液晶旋光、检偏片两片正交产生亮暗，缺任何一片画面消失"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">偏光片：一块膜控制一半光</text><rect x="14" y="32" width="180" height="112" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="104" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">碘栅栏·拉伸取向</text><line x1="70" y1="60" x2="70" y2="112" stroke="var(--border)" stroke-width="2"/><line x1="90" y1="60" x2="90" y2="112" stroke="var(--border)" stroke-width="2"/><line x1="110" y1="60" x2="110" y2="112" stroke="var(--border)" stroke-width="2"/><line x1="130" y1="60" x2="130" y2="112" stroke="var(--border)" stroke-width="2"/><line x1="150" y1="60" x2="150" y2="112" stroke="var(--border)" stroke-width="2"/><line x1="22" y1="72" x2="64" y2="72" stroke="var(--brand)" stroke-width="2"/><line x1="156" y1="72" x2="176" y2="72" stroke="var(--brand)" stroke-width="2"/><polygon points="174,69 180,72 174,75" fill="var(--brand)"/><line x1="22" y1="100" x2="60" y2="100" stroke="var(--text-3)" stroke-width="2"/><path d="M70 94 L82 106 M82 94 L70 106" stroke="var(--red)" stroke-width="1.5" fill="none"/><text x="104" y="130" text-anchor="middle" font-size="12" fill="var(--text-2)">透振方向放行·正交方向吸收</text><rect x="206" y="32" width="180" height="112" rx="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/><text x="296" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">LCD：两片夹出光阀</text><rect x="216" y="64" width="44" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="238" y="81" text-anchor="middle" font-size="12" fill="var(--text-2)">起偏</text><line x1="262" y1="77" x2="272" y2="77" stroke="var(--border)" stroke-width="1.5"/><rect x="274" y="64" width="46" height="26" rx="5" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="297" y="81" text-anchor="middle" font-size="12" fill="var(--on-brand)">液晶</text><line x1="322" y1="77" x2="332" y2="77" stroke="var(--border)" stroke-width="1.5"/><rect x="334" y="64" width="44" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="356" y="81" text-anchor="middle" font-size="12" fill="var(--text-2)">检偏</text><text x="296" y="106" text-anchor="middle" font-size="12" fill="var(--text-2)">可电控旋光决定放不放行</text><text x="296" y="130" text-anchor="middle" font-size="12" fill="var(--red)">缺任何一片——背光直通画面消失</text><rect x="14" y="152" width="372" height="32" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="200" y="165" text-anchor="middle" font-size="12" fill="var(--text-2)">PVA 起偏层脆怕水——两面贴 TAC 保护·下加补偿膜</text><text x="200" y="179" text-anchor="middle" font-size="12" fill="var(--text-3)">透光率约 42%（理想 50%）——LCD「亮度税」最大单项</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">起偏 → 液晶扭转 → 检偏——光阀的入口与出口</text></svg>
```

### 一句话
PVA 浸碘拉伸后，碘络合物排成「栅栏」只放行一个方向的振动——一块膜滤掉一半光；LCD 用两片正交偏光片夹住会旋光的液晶，「起偏→扭转→检偏」缺任何一环画面就消失。

### 演示注解
看图：左盒竖线是碘栅栏——品牌色箭头沿透振方向通过、灰箭头被红叉吸收；右盒是光阀链条，中间高亮的液晶负责旋光，两端偏光片是入口与出口。

### 正文分点
#### 「拉伸取向+碘染色」的起偏原理
PVA 本身是透明的高分子膜，浸入碘与碘化钾的染色液后，碘以多碘离子形式进入分子链间；随后单轴拉伸，分子链沿拉伸方向取向，碘络合物随之排成链状「栅栏」。这一结构带来二向色性：平行于栅栏方向振动的光被吸收，垂直方向的光通过——一块膜就这样滤掉一半的自然光。

实际参数是一对矛盾：染色越深、拉伸倍率越高，偏振度越好，但透光率会下降；行业用透光率与偏振度两个指标共同标定。碘系之外还有染料系偏光片，耐热耐湿更好、偏振度略低，车载等严苛环境常用。

#### LCD 为什么必须两片
液晶本身不发光，只改变光的偏振态：向列相液晶分子在电场作用下转向，把通过它的偏振光扭转或保持。要让这种扭转变成人眼可见的亮暗，必须在液晶两侧各放一片偏光片。

第一片把背光的随机偏振变成单一方向，液晶按像素电压决定是否旋转它，第二片（检偏片）再决定放不放行。两片透振轴正交时，液晶不旋光则黑、旋光则亮（常黑模式）；平行时逻辑相反。这就是 LCD 的「光阀」：偏光片管筛选、液晶管扭转，任何一片缺失或贴反，画面就会全亮、全暗或颜色错乱。

#### 复合结构与「亮度-视角-耐久」的工程账
偏光片不是一张膜，而是一套叠层。核心 PVA 起偏层机械强度低、遇水易失效，两面用 TAC 膜保护，TAC 同时起支撑与光学各向同性作用；面向液晶的一侧还要加补偿膜（相位差膜），修正斜向入射光的相位偏差，改善视角与对比度；最外层按用途加防眩（AG）、防反射（AR）或防蓝光涂层。

代价是亮度：理想偏光片最多放行 50% 的自然光，实际产品透光率约 42%——这几乎是 LCD 的「固定亮度税」，也是 OLED 不用偏光片的原因之一。透光率每提高一个百分点，都要在材料与贴合工艺上付出成本。

#### 宽幅、裁切与贴合
偏光片以卷材交货，幅宽决定一张卷能切出多少片面板。面板世代线越大，要求的幅宽越宽；手机等小尺寸产品更看重裁切利用率与异形加工能力——挖孔、刘海、圆角都要在不伤及光学层的前提下切出来。

贴合是另一道关口：偏光片经卷对卷工艺贴在玻璃基板上，气泡、压痕、灰尘都会成为不良，张力控制不好还会引入应力双折射、造成漏光。车载与电视产品对宽温、耐湿与长期可靠性的要求更高，老化中的常见问题是边缘起翘与色斑。选型时除了光学指标，幅宽与贴合良率同样是成本的一部分。

### 使用场景
**什么时候用**

- LCD 面板上下两片——电视、手机、车载显示的必备件
- 太阳镜、相机滤镜、3D 眼镜的光学起偏
- 车载中控、仪表与 HUD 等车内显示——宽温耐候是附加门槛

**什么时候不用**

- OLED 显示——自发光不需要偏光片（近年圆偏光片用于防反射属另一用途）
- 追求极致亮度与全视角的显示——偏光片本身带来约一半的光损失

### 容易混淆
- vs **liquid-crystal**：阀门的两半——液晶「改变偏振态」，偏光片「选择偏振态」；一个材料管扭转，一个材料管筛选，共同组成光开关。
- vs **photoresist**：都是功能膜但光学机制不同——光刻胶感光交联（化学变化），偏光片吸收偏振（物理选择）；一个用于制造芯片，一个用于显示光路。
- vs **相位差膜**：同为光学膜、常叠在一起——偏光片靠二向色性吸收并「筛选」偏振方向，相位差膜靠双折射「改变」偏振态（推迟相位）；一个管「谁能过」，一个管「过去之前怎么转」。

### 选择题
拆掉 LCD 面板的下偏光片后屏幕会怎样？
- A. 亮度更高
- B. 没有影响
- C. 颜色异常
- D. 背光直接透过、画面消失（全白）——液晶只能「改变」偏振态，没有起偏器就没有可控的偏振输入，光阀机制失效

答案: D

解析: LCD 的成像链条是「起偏→液晶扭转→检偏」——两个偏光片是光开关的入口与出口；拆掉入口，背光以随机偏振进入液晶，旋光失去参照系，检偏片输出恒定——画面彻底消失。

### 接下来学什么
- [[liquid-crystal]] —— 与它组成光阀的搭档
- [[ito]] —— 面板里另一层功能膜（透明电极）

### 来源
- 偏光片结构与显示应用为行业通用口径（截至 2026 年 10 月）
