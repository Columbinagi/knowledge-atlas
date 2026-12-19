## 630. 吊装与地脚

- id: `lifting-and-feet`
- 主题: `t6`
- 英文名: Lifting and Feet

### 你可能会说

> 吊环斜着拉不行吗？地脚垫片找平到底在找什么平？

### 是什么
吊环只允许按设计方向垂直起吊整机重心，地脚孔把电机锚在基础上并用垫片找平——吊装错误砸人砸机，地脚受力不均拉歪机座导致气隙不均；这两件事都不这么设计，电机还没转就先输了。

### 别名
吊环螺钉、底脚孔、安装找平、起吊点

### 正文分点
#### 吊环：受力方向决定额定载荷
吊环螺钉按垂直起吊设计。GB/T 825-1988 覆盖 M8–M100，其中 M8 单只垂直起吊额定起重量 0.16 t、M10 为 0.25 t，试验载荷取 2 倍工作载荷、最小破断载荷取 4 倍额定值。这些数字的前提都是吊索与吊环轴线垂直；一旦斜拉，螺纹根部承受横向弯矩，承载能力按厂家给出的角度系数折减（典型 45° 时折到一半以下，典型值，随厂家不同），所以标准与安装说明书都禁止斜拉。大机座用两只以上吊点时必须配平衡梁均载，否则吊索夹角会把横向分力放大。吊环是搬运件不是安装件：装完不卸，振动会让它退扣，后续误挂还会超载。
吊环螺钉旋入螺纹座与吊耳直接焊在机座上属于两类：前者可更换、承载小，后者承载大但损伤后只能补焊或换机座，选型时先看机座上的标记。

#### 地脚与安装面：找平找的是「不受力」
底脚孔距、安装型式按机座号与 IM 代号（GB/T 997-2008）：B3 卧式底脚、B5 凸缘、B35 底脚加凸缘。找平的目标不是视觉水平，而是四个底脚受力均匀、机座不带安装应力。垫铁组按 GB 50231-2009：每组不超过 5 块、薄垫铁厚度大于 2 mm、平垫铁露出设备底座 10–30 mm、斜垫铁露出 10–50 mm，垫铁组伸入长度应超过地脚螺栓中心。找平后用塞尺查四角，单脚间隙大于 0.05 mm 视为软脚，必须处理（现场判据）。紧固对角、分 2–3 次渐进到规定扭矩；M16 的 8.8 级地脚螺栓常见扭矩在 190 N·m 量级（典型值，随厂家与基础刚度不同）。二次灌浆在找平与紧固完成后一次完成，灌浆层厚度与强度按基础设计，灌浆空鼓等于把垫铁架空。

#### 尺寸链：底脚面—垫片组—基础标高
一条竖向尺寸链决定电机落位：基础标高 + 灌浆层 + 垫片组厚 + 底脚厚度 = 机座中心高；水平方向底脚孔中心距与基础预埋螺栓位置的偏差决定能不能装上。垫片组越薄越多，刚度越低、预紧力越难保持；斜垫铁用于粗调，平垫铁用于精调，精调后斜垫铁应成对使用、接触面不低于 70%。中心高偏差最终会表现为联轴器对中超差（见 [[alignment-and-coupling|对中与联轴器]]），所以找平与对中是同一根尺寸链的前后两段，先找平后对中，顺序反了要返工。

#### 失效与现场判据
吊环的失效是变形、螺纹损伤与环体裂纹，来源几乎都是超载与斜拉；判据是环体椭圆度肉眼可见或螺纹咬伤，直接更换，不得补焊。地脚的失效是垫片松动或压碎、螺栓预紧力下降、底脚裂纹，表现是振动随运行时间逐步上涨、底脚附近锈迹与油泥被挤出。判据按 GB/T 10068-2020 表 1：56≤H≤132 的电机刚性安装，A 级速度有效值 1.3 mm/s，超过即处理。排查顺序是先复紧地脚与复查垫片（复紧后振动明显下降即地脚问题），再查对中，最后查电磁。机座底脚裂纹或变形会让气隙不均，出现扫膛声与单边磁拉力（见 [[motor-frame|机座]]）。
基础侧的三类问题——基础平面度超差、垫铁未接触、灌浆空鼓——电机侧无法用垫片弥补；新装电机振动大而电磁检查正常时，先量基础与地脚，不要先拆电机。

边界：本卡只讲吊装方向、地脚找平与紧固排查顺序；机座本体结构归 [[motor-frame|机座]]，机座号与底脚孔距归 [[frame-size-designation|机座号]]，振动机理与频谱归 [[motor-vibration|振动]]，对中与联轴器归 [[alignment-and-coupling|对中与联轴器]]。

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="吊装与地脚：沿轴向侧视正投影，机座顶部吊环只承受竖直向上的绿色起吊力，橙色虚线斜拉被画叉禁止；底部两块地脚经橙色垫片坐在带剖面线的混凝土基础上，地脚螺栓穿过垫片锚入基础">
  <defs>
    <pattern id="f630a" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="var(--text-3)" stroke-width="1"/></pattern>
  </defs>
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="40" y="182" width="320" height="18" fill="url(#f630a)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="110" y="80" width="190" height="80" rx="6" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2"/>
    <line x1="120" y1="98" x2="290" y2="98" stroke="var(--text-3)" stroke-width="1.2"/>
    <line x1="120" y1="113" x2="290" y2="113" stroke="var(--text-3)" stroke-width="1.2"/>
    <line x1="120" y1="128" x2="290" y2="128" stroke="var(--text-3)" stroke-width="1.2"/>
    <line x1="120" y1="143" x2="290" y2="143" stroke="var(--text-3)" stroke-width="1.2"/>
    <rect x="126" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="146" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="166" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="226" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="246" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="266" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="286" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="300" y="110" width="34" height="20" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="124" y="160" width="46" height="16" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="230" y="160" width="46" height="16" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="124" y="176" width="46" height="6" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="230" y="176" width="46" height="6" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="136" y="162" width="6" height="38" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="248" y="162" width="6" height="38" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="196" y="68" width="8" height="12" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1.2"/>
    <circle cx="200" cy="58" r="9" fill="none" stroke="var(--brand)" stroke-width="2.4"/>
    <line x1="200" y1="49" x2="200" y2="28" stroke="var(--green)" stroke-width="2.4"/>
    <path d="M200 18 l-7 10 h14 Z" fill="var(--green)"/>
    <line x1="200" y1="58" x2="154" y2="26" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="5 3"/>
    <path d="M144 16 l12 12 M156 16 l-12 12" stroke="var(--orange)" stroke-width="2.4"/>
    <text x="232" y="58" font-size="13" fill="var(--text)">吊环</text>
    <line x1="230" y1="60" x2="210" y2="60" stroke="var(--text-2)" stroke-width="1"/>
    <text x="58" y="166" font-size="13" fill="var(--text)">地脚/垫片</text>
    <line x1="108" y1="170" x2="126" y2="177" stroke="var(--text-2)" stroke-width="1"/>
    <text x="52" y="214" font-size="13" fill="var(--text)">基础</text>
    <line x1="88" y1="208" x2="88" y2="201" stroke="var(--text-2)" stroke-width="1"/>
    <text x="210" y="24" font-size="13" fill="var(--text)">垂直起吊</text>
    <text x="40" y="20" font-size="13" fill="var(--text)">禁止斜拉</text>
    <line x1="94" y1="22" x2="143" y2="21" stroke="var(--text-2)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
侧视一处：吊环只受竖直力，地脚垫片调受力

### 使用场景
**什么时候用**
- 制定吊装作业指导与吊点检查
- 新装电机振动异常的排查（先查地脚）
- 基础施工、垫铁布置与找平验收

**什么时候不用**
- 机座结构本身——去机座卡
- 振动机理与频谱——去振动卡
- 机座号孔距——去机座号卡

### 主线位置
当前: 3
标题: 拆解部件
说明: 落地之前的两件功课：怎么吊、怎么站

1. 记吊装纪律 —— 垂直吊、均载、装完卸钩
2. 懂找平目标 —— 底脚受力均匀而非视觉水平
3. 守紧固顺序 —— 对角渐进、扭矩到位
4. 算尺寸链 —— 底脚面到基础标高的竖向链条
5. 排查顺序 —— 振动异常先地脚后对中再电磁

### 容易混淆
- vs **机座**：底脚是机座的一部分，吊环座也是——本卡讲「怎么用」，机座卡讲「件本身」。
- vs **对中**：对中是电机与负载轴线的对齐（联轴器处）；找平是电机自己站得不受力——两件不同的事，但有先后。
- vs **吊环与吊耳**：吊环螺钉可旋入更换；吊耳焊死在机座上——大机座用吊耳配平衡梁。

### 选择题
新装电机试运行振动偏大且随时间上涨，电磁与对中检查均正常，下一步最该查的是？
- A. 地脚螺栓紧固状态与垫片受力均匀性
- B. 更换轴承型号
- C. 提高供电频率
- D. 调整绕组接法
答案: A
解析: 地脚紧固不均让机座带应力运行，振动逐步显现且上涨——排查顺序上基础与地脚先于电磁细查。

### 接下来学什么
- [[motor-frame]] —— 底脚与吊环所在的结构件
- [[motor-vibration]] —— 地脚问题在振动中的表现

### 来源
- GB/T 997-2008《旋转电机 结构型式、安装型式及接线盒位置的分类（IM代号）》：国家标准化管理委员会，2008（底脚安装型式与安装方位）
- GB/T 825-1988《吊环螺钉》：国家标准化管理委员会，1988（M8–M100 规格、额定起重量与试验载荷）
- GB 50231-2009《机械设备安装工程施工及验收通用规范》：住房和城乡建设部，2009（垫铁组块数、厚度、露出长度与伸入长度要求）
- GB/T 10068-2020《轴中心高为 56 mm 及以上电机的机械振动 振动的测量、评定及限值》：国家标准化管理委员会，2020（刚性安装 A 级速度有效值限值）
