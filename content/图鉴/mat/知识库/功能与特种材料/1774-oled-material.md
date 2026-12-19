## 1774. OLED 发光材料

- id: `oled-material`
- 主题: `t7`
- 英文名: OLED emissive material

### 是什么
OLED 发光材料是通电自发光的有机小分子与聚合物——红绿蓝三色发光层构成每个像素，「每个点自己亮」是显示史的路线转折。它夹在阳极与阴极之间，靠电子与空穴在发光层复合成激子、退激时放光，因此不需要背光与液晶阀门。按成膜方式分蒸镀用小分子与可印刷的可溶材料，按发光机理分荧光、磷光与 TADF 三代。材料对水、氧与紫外很敏感，评价集中在发光颜色、效率与工作寿命三项。

### 别名
有机电致发光材料、OLED 有机材料

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="OLED 发光材料示意：阴极注入电子、阳极注入空穴，在发光层复合成激子退激发光——颜色由分子结构决定；红绿蓝子像素各自点亮，不通电即真黑对比 LCD 背光残余；蓝光寿命是最后短板"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">OLED：通电自己发光的分子</text><rect x="30" y="44" width="140" height="8" fill="var(--text-3)"/><rect x="30" y="52" width="140" height="10" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="30" y="62" width="140" height="14" fill="var(--brand)"/><rect x="30" y="76" width="140" height="10" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="30" y="86" width="140" height="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="1"/><rect x="30" y="94" width="140" height="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="100" cy="69" r="5" fill="var(--orange)"/><line x1="92" y1="64" x2="84" y2="56" stroke="var(--orange)" stroke-width="1.2"/><line x1="108" y1="64" x2="116" y2="56" stroke="var(--orange)" stroke-width="1.2"/><text x="176" y="52" text-anchor="start" font-size="12" fill="var(--text-3)">阴极·电子↓</text><text x="176" y="72" text-anchor="start" font-size="12" fill="var(--brand)">发光层·复合发光</text><text x="176" y="92" text-anchor="start" font-size="12" fill="var(--text-3)">阳极·空穴↑</text><text x="108.6" y="120" text-anchor="middle" font-size="12" fill="var(--text-3)">颜色由分子结构决定——选分子就是选颜色</text><rect x="230" y="50" width="36" height="26" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="248" y="57" text-anchor="middle" font-size="12" fill="var(--text-2)">红</text><rect x="272" y="50" width="36" height="26" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="290" y="67" text-anchor="middle" font-size="12" fill="var(--text-2)">绿</text><rect x="314" y="50" width="36" height="26" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="332" y="67" text-anchor="middle" font-size="12" fill="var(--text-2)">蓝</text><rect x="230" y="96" width="36" height="26" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="248" y="113" text-anchor="middle" font-size="12" fill="var(--text-2)">黑</text><text x="276" y="108" text-anchor="start" font-size="12" fill="var(--text-2)">不通电=真黑</text><text x="276" y="126" text-anchor="start" font-size="12" fill="var(--text-3)">LCD 背光常亮·黑不纯</text><text x="200" y="158" text-anchor="middle" font-size="12" fill="var(--text-2)">蒸镀贵但成熟、印刷省但攻关——产业化双轨</text><text x="200" y="174" text-anchor="middle" font-size="12" fill="var(--text-3)">红绿磷光已成熟，蓝光寿命是最后短板——氘代分子工程解围</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">背光时代 vs 自发光时代——「每个点自己亮」是路线转折</text></svg>
```

### 一句话
阴极注入电子、阳极注入空穴，在发光层复合成激子再退激辐射——颜色由分子结构决定，「选分子就是选颜色」；每个像素自发光、不通电即真黑，对比度天然碾压背光式 LCD；红绿磷光已熟，蓝光寿命是最后硬骨头。

### 演示注解
看图：左侧叠层里橙点是电子空穴的复合发光点、橙色射线即出光；右侧三色子像素与「黑」方块解释纯黑的来源，底行给产线与蓝光短板。

### 正文分点
#### 电致发光的有机路径
电子与空穴在发光层复合形成激子、退激辐射出光子——发光颜色由分子结构决定，「选分子就是选颜色」；荧光、磷光、TADF 三代机理不断提高内量子效率上限。第一代荧光只用得上约四分之一的单线态激子，效率天花板明显；第二代磷光靠铱、铂等重金属配合物做自旋轨道耦合，让三线态也参与发光，红绿两色因此率先商用；第三代 TADF 把三线态先「上转换」回单线态再发光，试图不靠贵金属拿到高激子利用率。三条路线的取舍，本质是效率、色纯度与寿命的组合。

#### 蒸镀与印刷两条产线
小分子材料用真空蒸镀（精度高、材料利用率低），可溶聚合物走印刷（喷墨/凹版）——「蒸镀贵但成熟、印刷省但攻关」是产业化双轨。蒸镀要在高真空腔里把材料加热升华成膜，像素边界靠精细掩模对位，材料利用率通常只有几成，大尺寸面板还要解决掩模变形；印刷则把材料配成墨、按像素喷到基板上，理论上省料、适合大尺寸与柔性，难点在墨滴铺展与多层界面的均匀性。选材料前先定产线：同一种颜色，蒸镀与印刷要的分子设计并不一样。

#### 蓝光是最后的硬骨头
红绿磷光已成熟商用——蓝色磷光/深蓝材料寿命短一直是短板，「蓝光寿命」是 OLED 对比液晶的最后短板之一；氘代等分子工程是当前解法。蓝光光子能量高，材料在激发态更容易断键、降解，要同时兼顾高色纯度与高效率，可选分子骨架本来就少。产业上的折中是先用荧光蓝顶住量产，再逐步导入磷光与 TADF 蓝。氘代把容易断裂的碳氢键换成碳氘键、提高键能，是常见的延寿手段；器件结构、主体材料与封装也一起分担寿命压力。

#### 叠层中的分工
一块 OLED 屏不只有发光材料：阳极、空穴注入与传输层、发光层、电子传输层、阴极层层分工，把电子与空穴「导」到发光层并限制激子复合的位置。发光层分「主体」与「客体（掺杂剂）」：主体负责传能、客体负责发光，客体掺得很少，颜色由它决定。做白光照明，就用多色发光单元叠起来或单层多掺。评价一种发光材料，不能只看它单独的效率，还要看它在具体叠层里与相邻层的能级匹配。

### 使用场景
**什么时候用**

- 手机与电视 OLED 面板发光层、照明白光面板、透明与柔性显示
- 对对比度与响应速度要求高的电视、显示器与车载面板
- 可折叠、可卷曲终端的中小尺寸显示模组

**什么时候不用**

- 极高亮度静态显示（户外大屏）——Mini LED 与 LED 直显更抗烧屏
- 低成本大批量产品线——LCD 仍是性价比之王
- 封装阻水阻氧做不到位的低成本方案——材料遇水氧会快速衰减
- 主要用作长久点亮的静态信息屏——烧屏风险高于 LCD

### 容易混淆
- vs **液晶显示（LCD）**：自发光与背光过滤——LCD 靠背光+液晶阀门「滤出」颜色，OLED 像素自发光可实现纯黑与柔性；「背光时代与自发光时代」。
- vs **yag-phosphor**：光转换与自发光——荧光粉「把蓝光改色」，OLED 材料「自己被电点亮」；能量来源与器件结构都不同。
- vs **量子点发光材料（QLED）**：同为自发光路线——OLED 靠有机分子的激子发光，量子点靠无机纳米晶的尺寸效应发光；量子点色纯度更高、寿命潜力更好，但电致发光的 QLED 量产成熟度仍落后于 OLED。

### 选择题
OLED 屏幕能显示「纯黑」而 LCD 不能，材料学根源是？
- A. OLED 像素自发光——不通电就不发光，黑即真正熄灭；LCD 背光常亮，黑只是「滤干净了」
- B. OLED 分辨率更高
- C. OLED 更省电
- D. LCD 坏点更多

答案: A

解析: 对比度的物理上限来自「黑得掉不掉」——自发光像素关灯即真黑，透射式 LCD 的背光永远有残余泄漏；这是器件结构（材料自发光）带来的原生优势。

### 接下来学什么
- [[ito]] —— OLED 的透明电极
- [[yag-phosphor]] —— 光转换路线的对照

### 来源
- GB/T 20871 等有机发光材料相关标准体系（通用）
- 荧光/磷光/TADF 三代机理与蒸镀印刷双轨为显示行业通用口径（截至 2026 年 10 月）
