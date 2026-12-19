## 628. 接线盒结构

- id: `terminal-box-structure`
- 主题: `t6`
- 英文名: Terminal Box Structure

### 你可能会说

> 接线盒里那块接线板和跨接片是怎么安排的？为什么说接线盒是最容易进水和松动的地方？

### 是什么

接线盒是绕组对外的电气端口：接线板载引线端子、跨接片切换星/角接法、电缆格兰封入口——机械上是机座上的一个凸台腔体，电气与防护的交界地带；它不这么设计，引线就只能裸接在机座里，既没有端子间距也没有可拆的密封面。

### 别名
接线箱、端子盒、出线盒、端子箱

### 正文分点
#### 盒体、端子与进线口是一条尺寸链
盒体是机座上的凸台腔体，三个角色分工不同：盒体承力与防护、接线板承载端子并把引线与绕组隔开、进线口（格兰）把电缆夹紧封住。三者由一条尺寸链串起来：盒内净高 = 接线板厚度 + 端子柱与螺母叠高 + 线鼻弯曲与跨接片厚度 + 电缆进线弯曲半径 + 爬电余量。盒深不足时，线鼻被迫压成小半径、跨接片贴盖、盖螺钉拧不到底，IP 密封随之失效；盒深过大则盒壁悬伸、盖板在振动下共振。工程上先定端子与线鼻规格，再反算盒内高度与格兰位置，最后定盒盖与垫圈槽。
进线口一般开在盒壁下半部或侧下方，位置低于端子面一个电缆直径以上，让水沿电缆滴落时不接触端子；备用进线孔用堵头封死，堵头螺纹与格兰同规。

#### 端子、跨接片与紧固
六个端子按 IEC 60034-8:2007 标 U1/V1/W1 与 U2/V2/W2，星接把 U2/V2/W2 用跨接片短接成星点，角接改为逐相首尾相连。端子柱 M4/M5/M6 的紧固力矩典型值分别为 1.2–1.5、2.5–3.0、4.0–5.0 N·m（典型值，随厂家不同），装配时对角交叉、分两次拧到规定值，并用双螺母或止动垫圈防松。跨接片多为 2–3 mm 厚铜排、接触面镀锡；它压在螺母与被压线鼻之间，叠层越多数接触面越多，任何一层氧化都会让接触电阻上升。
接线板与端子的允许温升随绝缘等级：间接冷却、电阻法、环境 40 ℃ 时 B 级 80 K、F 级 105 K、H 级 125 K（GB/T 755-2025）。端子温度长期超限，绝缘板先变色碳化，随后爬电。

#### 电气间隙与爬电距离
230/400 V 系统、过电压类别 II 的额定冲击电压为 2.5 kV（GB/T 16935.1-2008 表 1，等同采用 IEC 60664-1）。在该冲击电压下，电气间隙与爬电距离要按污染等级、材料组别查表，具体数值以标准正文为准；设计留量通常比表值再大 1 mm 量级（典型做法，随厂家不同）。现场红线很朴素：跨接片的平垫圈不得压在两个端子之间、线鼻毛刺要修、盒内不许有裸铜排横跨端子、备用螺钉不得掉进盒内。
绝缘电阻按 GB/T 20160-2006 的方法测，低压电机用 500 V 兆欧表；现场通用判据是低于 1 MΩ 视为受潮，须烘干后复测（各厂规程可能更严，以本厂工艺为准）。

#### 密封与防护
IP55 的含义是 5 级防尘加 5 级防喷水（GB/T 4208-2017）：防尘不是完全密封，而是进入的尘量不影响运行；防喷水按 IPX5 试验，喷嘴内径 6.3 mm、水量 12.5 L/min、距离 3 m、持续不少于 3 min。接线盒进水只有三条路：盒盖垫圈、格兰未压紧、备用孔未堵。垫圈槽要留足压缩量，橡胶垫圈截面压缩 25%–30% 是常见设计值（典型值，随厂家不同）；格兰按电缆外径选型（M20 常见夹持 6–12 mm、M25 夹 10–16 mm，典型值，随厂家不同），先拧格兰再锁螺母，电缆在盒外做滴水弯。
盒盖朝上安装时，盖螺钉孔要做沉孔并加密封垫；侧出线时格兰朝下或朝侧下，避免水沿电缆倒灌。

#### 失效模式与现场判据
接头松动是最常见的失效：振动加热循环让螺母退扣，接触电阻上升，端子在数周内局部过热，最终烧熔接线板。判断顺序是看、测、紧：看端子有无变色发蓝、绝缘板有无碳化、盒内有无水痕；红外测温比同排其他相高 10 K 以上即处理（现场判据）；力矩扳手复检低于规定值就重紧并记录。进水受潮的表现是绝缘电阻下降、端子发绿，按上面的 1 MΩ 判据烘干。
跨接片装错的后果两极：铭牌 400 V △ / 690 V Y 的电机若在 400 V 系统上误接成 Y，每相电压只有额定的 1/√3，转矩降到约 1/3，带载启动困难、转差增大、电流上升而过热；若把按 690 V Y 设计的绕组接成 △ 用在 400 V 上，每相电压升高 √3 倍，铁心饱和、空载电流剧增，通常一启动就跳闸，反复合闸则烧绕组。判据是空载电流与铭牌明显不符、启动即跳闸，先查跨接片再查绕组。
盒盖螺钉缺失或滑扣会让盒体在振动中进水与松脱，巡检时应把盖螺钉一并列入紧固清单。

边界：本卡只讲盒体、端子、进线口的关系与失效判据；引线截面与耐温归 [[terminal-box-and-leads|接线盒与引线]]，星/角接法的电磁后果归 [[star-delta-connection|星形与三角形接法]]，IP 档位归 [[ip-ingress-protection|外壳防护等级]]，盒体与机座的配合归 [[motor-frame|机座]]。

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="接线盒纵剖面：机座凸台上的盒体，盒底接线板上立两根端子，端子上压橙色跨接片，电缆从右侧格兰穿过盒壁经线鼻接右端子，盒口绿色垫圈上扣盒盖，剖面线方向各件不同">
  <defs>
    <pattern id="f628a" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="var(--text-3)" stroke-width="1"/></pattern>
    <pattern id="f628b" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(135)"><line x1="0" y1="0" x2="0" y2="9" stroke="var(--text-3)" stroke-width="1"/></pattern>
    <pattern id="f628c" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(135)"><line x1="0" y1="0" x2="0" y2="4" stroke="var(--text-3)" stroke-width="1"/></pattern>
    <pattern id="f628d" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(90)"><line x1="0" y1="0" x2="0" y2="4" stroke="var(--text-3)" stroke-width="1"/></pattern>
    <pattern id="f628e" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="var(--text-3)" stroke-width="1"/></pattern>
  </defs>
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="30" y="178" width="370" height="20" fill="url(#f628a)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="132" y="82" width="10" height="96" fill="url(#f628b)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="310" y="82" width="10" height="39" fill="url(#f628b)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="310" y="139" width="10" height="39" fill="url(#f628b)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="168" y="164" width="10" height="14" fill="url(#f628d)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="272" y="164" width="10" height="14" fill="url(#f628d)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="150" y="152" width="152" height="12" fill="url(#f628c)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="196" y="110" width="8" height="42" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1.1"/>
    <rect x="266" y="110" width="8" height="42" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1.1"/>
    <rect x="190" y="132" width="20" height="8" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="190" y="116" width="20" height="8" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="260" y="132" width="20" height="8" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="260" y="116" width="20" height="8" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="274" y="124" width="36" height="8" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="188" y="108" width="94" height="8" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="310" y="121" width="10" height="18" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/>
    <line x1="310" y1="127" x2="320" y2="127" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="310" y1="133" x2="320" y2="133" stroke="var(--orange)" stroke-width="1.6"/>
    <rect x="344" y="121" width="56" height="18" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/>
    <line x1="344" y1="127" x2="400" y2="127" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="344" y1="133" x2="400" y2="133" stroke="var(--orange)" stroke-width="1.6"/>
    <rect x="320" y="118" width="16" height="24" fill="url(#f628d)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="336" y="120" width="8" height="20" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="124" y="62" width="204" height="12" fill="url(#f628e)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="134" y="74" width="184" height="8" fill="var(--green)"/>
    <text x="40" y="50" font-size="13" fill="var(--text)">盒盖（垫圈）</text>
    <line x1="104" y1="54" x2="128" y2="62" stroke="var(--text-2)" stroke-width="1"/>
    <text x="36" y="88" font-size="13" fill="var(--text)">盒体</text>
    <line x1="62" y1="88" x2="133" y2="88" stroke="var(--text-2)" stroke-width="1"/>
    <text x="156" y="100" font-size="13" fill="var(--text)">跨接片</text>
    <line x1="196" y1="102" x2="202" y2="108" stroke="var(--text-2)" stroke-width="1"/>
    <text x="144" y="128" font-size="13" fill="var(--text)">端子</text>
    <line x1="172" y1="128" x2="195" y2="128" stroke="var(--text-2)" stroke-width="1"/>
    <text x="326" y="168" font-size="13" fill="var(--text)">格兰/电缆</text>
    <line x1="340" y1="164" x2="336" y2="143" stroke="var(--text-2)" stroke-width="1"/>
    <text x="36" y="170" font-size="13" fill="var(--text)">机座</text>
    <line x1="66" y1="172" x2="100" y2="178" stroke="var(--text-2)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
纵剖一处：垫圈压盒盖、跨接片压端子、电缆穿格兰

### 使用场景
**什么时候用**
- 评审接线盒布局、盒内高度与爬电间隙
- 排查电机「烧接线盒」「绝缘下降」类问题
- 指导现场接法切换、端子紧固与格兰选型

**什么时候不用**
- 接法电磁后果——去星角接法卡
- 引线截面与耐温——去接线盒与引线卡
- 防护档位——去 IP 卡

### 主线位置
当前: 3
标题: 拆解部件
说明: 电气端口的机械面：盒体、端子、进线口的尺寸链与密封

1. 认三件 —— 盒体、接线板端子、格兰进线口
2. 算尺寸 —— 盒内净高与线鼻弯曲半径
3. 守间隙 —— 电气间隙与爬电距离红线
4. 抓密封 —— 垫圈、格兰、堵头三处
5. 知失效 —— 松动发热、进水、接错

### 容易混淆
- vs **接线盒与引线（t1）**：那是引线电气视角（截面、耐温）；本卡是盒的机械与防护视角——同一对象两面。
- vs **跨接片与星角接法卡**：跨接片是切换零件；星角接法是电磁口径——零件与后果。
- vs **格兰与油封**：格兰封静止电缆；油封封旋转轴——两类密封件不同场合。

### 选择题
某电机运行数月后接线盒内发现局部烧熔痕迹，拆检发现某端子螺母松动，失效链条是？
- A. 接头松动 → 接触电阻增大 → 局部过热 → 烧熔
- B. 短路击穿
- C. 过载烧绕组
- D. 雷击
答案: A
解析: 振动与热循环让端子松动，接触电阻上升导致该点持续发热，最终烧熔接线板——松动是巡检必查的第一项。

### 接下来学什么
- [[terminal-box-and-leads]] —— 引线侧的电气细节
- [[motor-sealing]] —— 格兰与垫圈的密封设计

### 来源
- IEC 60034-8:2007《旋转电机 线端标志与旋转方向》：国际电工委员会（IEC），2007（六端子标志与接线规则）
- GB/T 4208-2017《外壳防护等级（IP代码）》：国家标准化管理委员会，2017（IPX5 喷水试验参数与盒盖防护判据）
- GB/T 16935.1-2008《低压系统内设备的绝缘配合 第1部分：原理、要求和试验》：国家标准化管理委员会，2008（等同采用 IEC 60664-1，电气间隙与爬电距离按冲击电压、污染等级、材料组别查表）
- GB/T 755-2025《旋转电机 定额与性能》：国家标准化管理委员会，2025（间接冷却电阻法温升限值 B 级 80 K、F 级 105 K、H 级 125 K）
- GB/T 20160-2006《旋转电机绝缘电阻测试》：国家标准化管理委员会，2006（绝缘电阻测量方法与兆欧表电压选择）
