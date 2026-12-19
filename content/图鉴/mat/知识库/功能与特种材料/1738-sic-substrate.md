## 1738. 碳化硅衬底

- id: `sic-substrate`
- 主题: `t7`
- 英文名: SiC substrate

### 是什么
碳化硅衬底是物理气相传输法生长的 SiC 单晶片——宽禁带功率半导体的基座，高压高温高频下全面超越硅，新能源车电驱与充电桩的幕后推手。它是第三代半导体的第一层地基：衬底切好抛光，再外延生长几到几十微米厚的 SiC 薄膜，才轮到器件设计；衬底决定晶格质量与缺陷密度，外延决定耐压与掺杂。主流是 4H-SiC 晶型，直径以 150 mm（6 英寸）为主流、200 mm（8 英寸）在爬坡；按导电性分导电型（功率器件）与半绝缘型（射频 GaN 外延），订货要写清。交货形态分衬底片与外延片，前者卖晶格，后者卖外延结构。

### 别名
SiC 单晶衬底、第三代半导体衬底

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="碳化硅衬底示意：禁带宽度约为硅三倍带来耐压高（耐压层薄十倍）、耐温高（结温 200°C 以上）、开关损耗低三重红利——更小的电驱更远的续航；PVT 法 2300°C 长晶艰难衬底占器件成本近半；与多晶 SiC 陶瓷同名不同命"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">SiC 衬底：宽禁带的三重红利</text><text x="20" y="42" text-anchor="start" font-size="13" font-weight="700" fill="var(--text-2)">禁带宽度（eV）</text><text x="20" y="62" text-anchor="start" font-size="12" fill="var(--text-3)">硅</text><rect x="50" y="52" width="40" height="12" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="96" y="62" text-anchor="start" font-size="12" fill="var(--text-3)">1.1</text><text x="20" y="80" text-anchor="start" font-size="12" fill="var(--text-3)">GaAs</text><rect x="50" y="70" width="50" height="12" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="106" y="80" text-anchor="start" font-size="12" fill="var(--text-3)">1.4</text><text x="20" y="98" text-anchor="start" font-size="12" fill="var(--text-2)">SiC</text><rect x="50" y="88" width="115" height="12" fill="var(--brand)"/><text x="171" y="98" text-anchor="start" font-size="12" fill="var(--brand)">约 3 倍</text><rect x="220" y="46" width="160" height="24" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="300" y="62" text-anchor="middle" font-size="12" fill="var(--text-2)">耐压高：耐压层薄十倍量级</text><rect x="220" y="78" width="160" height="24" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="300" y="94" text-anchor="middle" font-size="12" fill="var(--text-2)">耐温高：结温 200°C 以上</text><rect x="220" y="110" width="160" height="24" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="300" y="126" text-anchor="middle" font-size="12" fill="var(--on-brand)">开关损耗低→效率提升</text><text x="300" y="152" text-anchor="middle" font-size="12" fill="var(--brand)">更小的电驱·更远的续航·更快的充电</text><text x="200" y="172" text-anchor="middle" font-size="12" fill="var(--text-3)">PVT 法 2300°C 升华再结晶——长晶慢、良率爬坡，衬底占器件成本近半</text><text x="200" y="186" text-anchor="middle" font-size="12" fill="var(--text-3)">与多晶 SiC 陶瓷同名不同命：一个进窑炉耐磨，一个进晶圆厂导电</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">800V 电驱与充电桩的幕后推手——高压高速就换 SiC</text></svg>
```

### 一句话
禁带宽度约为硅的三倍，换来耐压高（耐压层薄十倍量级）、耐温高（结温 200°C 以上）、开关损耗低三重红利——更小的电驱、更远的续航、更快的充电都从这一条长出来；代价是 PVT 法 2300°C 长晶艰难，衬底占器件成本近半。

### 演示注解
看图：左栏三根禁带条给出「宽」的量级；右侧三个红利盒子向下汇总成品牌色结论行；底部两行交代长晶之难与同名陶瓷的区分。

### 正文分点
#### 宽禁带的三重红利
带隙约为硅的三倍——耐压高（同样耐压层厚薄十倍量级）、耐温高（结温 200°C 以上可用）、开关损耗低——「更小的电驱、更远的续航、更快的充电」都从这一条长出来。把数摆出来更直观：硅禁带宽度约 1.1 eV，4H-SiC 约 3.2 eV（典型量级）；临界击穿场强约为硅的十倍，同样耐压的器件耐压层可以薄一个数量级，导通电阻随之下降。热导率约为硅的三倍，散热可以减重；代价是栅氧界面等可靠性门槛与快开关的电磁干扰。

#### PVT 法长晶的艰难
2300°C 量级下硅粉碳粉升华再结晶——长晶速度慢、缺陷控制难、良率爬坡慢，SiC 衬底占器件成本的近半——「衬底贵」是行业共识与降本焦点。PVT 在一个密封坩埚里把 SiC 粉料加热升华，靠温度梯度让蒸汽在籽晶上再结晶；长晶速度典型只有每小时零点几毫米量级，一炉要跑几天到一周。难点在「多型控制」：SiC 有两百多种晶型，长晶时 4H 与 6H 混生就是废料；再加微管、位错与包裹物，缺陷密度直接决定后道良率。

#### 与陶瓷 SiC 是两个世界
多晶 SiC 陶瓷是结构耐磨件，单晶 SiC 衬底是半导体基座——同名材料、制备路线与用途完全不同；衬底上还要外延生长才能做器件。陶瓷走粉末冶金路线：粉体加烧结助剂、压制成形后高温烧结，硬度高、耐磨耐蚀，常见于密封环、轴承与换热管。衬底走单晶生长路线：升华长晶、切、磨、抛，再进外延炉，全程在晶圆厂体系内。混淆的后果很直接：拿陶瓷的报价猜衬底价格会低估一个量级，拿耐温指标套器件结温也完全是两回事。

#### 晶型与规格
功率器件几乎都用 4H-SiC——禁带更宽、各向异性小、迁移率更高；6H 是早期路线，3C 立方 SiC 尚在研究。导电型衬底掺氮做 n 型，电阻率低，用于 MOSFET 与肖特基二极管；半绝缘型用钒掺杂或高纯工艺，电阻率极高，是 GaN 射频外延的底座。规格上要写清直径、晶型、导电类型、表面状态四项。衬底厚度通常在几百微米量级；外延层厚度与掺杂按器件电压等级定——低压几微米、高压十几到几十微米（典型量级），以器件设计文件为准。

### 使用场景
**什么时候用**

- 电动车主驱逆变器与 OBC、光伏与充电桩功率模块、轨道交通变流器
- 光伏组串逆变器与储能变流器的功率模块——效率与体积双敏感
- 数据中心与通信电源的高频高效变换

**什么时候不用**

- 低压小功率场景——硅 MOS 成本优势仍在
- 射频毫米波——GaN/GaAs 更合适
- 对成本极敏感的消费电子低压电源——成熟硅方案仍有压倒性成本优势
- 需要极低噪声、高精度模拟的场合——宽禁带器件的开关干扰是额外负担

### 容易混淆
- vs **mono-si**：耐压与成本的两端——硅 MOS 垄断低压成熟市场，SiC 在 650V 以上高压区效率碾压；「高压高速换 SiC」。
- vs **sic 碳化硅陶瓷**：同名不同命——陶瓷是多晶粉末烧结（结构耐磨），衬底是单晶长晶（半导体）；一个进窑炉一个进晶圆厂。
- vs **gan 氮化镓**：同为第三代半导体，分工不同——GaN 擅长高频中低压（快充、射频、数据中心电源），SiC 擅长高压大功率（电驱、光伏、电网）；「低压高频找 GaN，高压大功率找 SiC」。

### 选择题
电动车 800V 平台的主驱逆变器换成 SiC MOS，收益链条的第一环是？
- A. SiC 更便宜
- B. SiC 耐腐蚀
- C. 宽禁带带来低开关损耗——系统效率提高，同等电池续航更长
- D. 长晶更容易

答案: C

解析: 800V 高压平台的开关损耗被放大——SiC 器件开关快且损耗低，效率增益转化为续航与散热余量；衬底成本其实更高，长晶反而更难，都是反向选项。

### 接下来学什么
- [[mono-si]] —— 硅基衬底的对照
- [[sic]] —— 同名多晶陶瓷的对照

### 来源
- GB/T 41795 等碳化硅单晶衬底相关标准体系（通用）
- PVT 长晶与宽禁带性能为第三代半导体行业通用口径（截至 2026 年 10 月）
