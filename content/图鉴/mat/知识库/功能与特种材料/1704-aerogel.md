## 1704. 气凝胶

- id: `aerogel`
- 主题: `t7`
- 英文名: Aerogel

### 是什么
气凝胶是把凝胶里的液体换成空气、骨架不塌的多孔固体：孔隙在纳米级（典型 20–100 nm）、体积九成以上是空气，密度可低到常规玻璃的几十分之一，所以被叫作「冻结的烟」。它按骨架成分分三支：二氧化硅系最常见、便宜且绝缘，碳系导电耐高温，聚合物系柔韧、强度更好。工程上几乎不卖整块材料，而是做成颗粒、纤维增强毡和板——毡能卷、能裁、能包异形管道，是最常见的商品形态。它最核心的特征不是「轻」，而是「薄」：同样保温效果所需厚度只有常规保温材料的一半上下，所以在空间被卡死的地方不可替代。

### 别名
气凝胶、silica aerogel（硅系为主）、纳米孔保温材料

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="气凝胶示意：纳米多孔骨架里气相、固相、辐射三条传热路全被掐断——孔径小于空气分子自由程锁死气相导热，骨架稀疏压掉固相导热，遮光剂压掉辐射，导热低于静止空气，号称冻结的烟"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">气凝胶：三条传热路全被掐断</text><rect x="14" y="34" width="200" height="110" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="42" cy="50" r="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="85" cy="46" r="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="128" cy="52" r="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="172" cy="48" r="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="200" cy="64" r="4.5" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="42" cy="120" r="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="90" cy="126" r="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="140" cy="120" r="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="185" cy="124" r="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><line x1="22" y1="89" x2="60" y2="89" stroke="var(--orange)" stroke-width="2"/><line x1="60" y1="89" x2="100" y2="89" stroke="var(--orange)" stroke-width="2" stroke-dasharray="4 3"/><line x1="103" y1="84" x2="113" y2="94" stroke="var(--red)" stroke-width="1.5"/><line x1="103" y1="94" x2="113" y2="84" stroke="var(--red)" stroke-width="1.5"/><text x="38" y="78" text-anchor="middle" font-size="12" fill="var(--orange)">热流</text><rect x="228" y="36" width="158" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="307" y="55" text-anchor="middle" font-size="12" fill="var(--text-2)">气相：孔径小于自由程·锁死</text><rect x="228" y="76" width="158" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="307" y="95" text-anchor="middle" font-size="12" fill="var(--text-2)">固相：骨架仅占百分之几</text><rect x="228" y="116" width="158" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="307" y="135" text-anchor="middle" font-size="12" fill="var(--text-2)">辐射：加碳黑遮光剂压掉</text><text x="200" y="162" text-anchor="middle" font-size="12" fill="var(--text-2)">导热约 0.015–0.022 W/(m·K)，低于静止空气（约 0.026）</text><text x="200" y="179" text-anchor="middle" font-size="12" fill="var(--text-3)">工程形态：毡·颗粒·板；疏水改性防吸潮粉化</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">「冻结的烟」——九成以上是空气的最轻固体隔热</text></svg>
```

### 一句话
孔隙 20–100 nm、小于空气分子自由程——气相导热被「锁死」，稀疏骨架与遮光剂再把固相、辐射两条路掐断，导热约 0.015–0.022 W/(m·K)，比静止空气还低，是九成以上体积都是空气的「冻结的烟」。

### 演示注解
看图：左盒是纳米多孔骨架（圆孔为空气），热流箭头进盒后变虚线、被红叉拦下；右侧三个盒子就是被逐一掐断的三条传热路。

### 正文分点
#### 为什么能比空气还隔热
热量靠三条路穿过保温层：气相、固相、辐射。气凝胶把三条一起掐断——孔隙 20–100 nm，比空气分子平均自由程（约 70 nm）还小，气体分子在孔里来不及互相碰撞就把热传过去，气相导热被「锁死」；骨架只占体积百分之几，固相那条路几乎没有流量；温度升高后辐射占比上升，就掺碳黑或遮光剂把它压掉。结果导热约 0.015–0.022 W/(m·K)，低于静止空气（约 0.026）——不是因为没有空气，而是孔里的空气失去了传热能力。

#### 工程形态与命门
纯硅气凝胶骨架细到纳米级，强度低、脆如酥饼，一压就碎、一切就掉粉——所以工程上不卖「整块」，而是颗粒填料、纤维增强毡、板三种形态：毡是把溶胶灌进玻纤或涤纶针刺毡里再干燥，能卷、能裁、能包异形管道，是商品化的主力。第二个命门是水：原生亲水型吸潮后孔里重新有水，导热回升、反复吸放还会粉化，所以疏水改性（甲基化）几乎是商品化的前提。第三个命门是成本：超临界干燥设备贵、周期长；常压干燥成熟后把价格往下拉，但相对岩棉一类仍是数倍档。

#### 应用版图
选它只有一条判据：厚度或重量被卡死，绝热要求又高。典型去向有四类——空间受限的工业管道与设备（薄层就达标）、建筑内保温与老房改造（不占使用面积）、深冷与低温管道（LNG 一类，低温下导热不反弹）、交通运输与电池包（电芯之间的防火隔热垫、极寒装备内衬）。另一类正在起量的是电池包的防火隔热垫——热失控时它争取的几分钟就是逃生窗口。反过来，口径大、空间富裕的常规管道保温，岩棉与硅酸铝棉便宜得多——性能优势换不来经济性。

#### 家族怎么分
订货单上只写「气凝胶」不够，骨架、形态、是否疏水与耐温档都要写清。硅系（二氧化硅）是绝对主流：便宜、绝缘、耐温到数百摄氏度，缺点是脆、怕强碱；碳系气凝胶导电、耐高温、比表面积极大，还做超级电容电极与吸附载体；聚合物系柔韧性最好、强度高于硅系，主攻航空航天与柔性隔热。再往下是复合形态：纤维增强解决脆性，遮光剂解决高温辐射，陶瓷纤维抬高耐温上限。同是「气凝胶毡」，疏水型与亲水型、常温型与高温型价差能到几倍。

### 使用场景
**什么时候用**

- 空间紧张的管道与建筑保温、户外极端环境装备内衬、电池包热防护
- 深冷与 LNG 管道保冷（低温下导热不反弹）
- 建筑内保温与老旧改造（不占使用面积）
- 运输工具与装备的轻量化隔热（减重就是省能耗）

**什么时候不用**

- 承力结构——力学性能接近没有
- 强碱长期环境——硅骨架会被溶解
- 长期受压或高频摩擦的部位——掉粉、粉化后性能下降

### 容易混淆
- vs **聚氨酯等泡沫塑料**：导热低约一半、同保温效果薄一半，但贵且力学弱——「面积换空间」的场合气凝胶胜，常规保温泡沫仍是大路货。
- vs **真空绝热板 VIP**：VIP 导热更低（约 0.004）但怕扎破当场失效；气凝胶无失效模式、可裁切——可靠性敏感场合选它。
- vs **岩棉与玻璃棉**：传统纤维棉靠纤维间静止空气隔热，便宜、可承压、施工成熟，但厚度是气凝胶的数倍、吸潮后性能掉得快——常规大口径管道用它，薄层与受限空间才轮到气凝胶。

### 选择题
气凝胶导热系数能低于静止空气，根本原因是？
- A. 孔隙里没有空气
- B. 孔径小于空气分子平均自由程，气相导热被抑制
- C. 材料温度低
- D. 反射率高

答案: B

解析: 孔小于 70 nm 自由程后，空气分子来不及碰撞换热（Knudsen 效应）——这不是「没有空气」，而是「空气失去了传热能力」；固相与辐射两条路再由骨架稀疏与遮光剂收尾。

### 接下来学什么
- [[aluminum-foam]] —— 另一种多孔材料：吸能不隔热
- [[pcm]] —— 搭档：气凝胶挡热流，PCM 削温度峰

### 来源
- 导热 0.015–0.022 W/(m·K)、孔隙 20–100 nm 为气凝胶行业通用口径（截至 2026 年 10 月）
- Knudsen 效应抑制气相导热为多孔介质传热学共识
