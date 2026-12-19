## 1726. 石英晶体

- id: `quartz-crystal`
- 主题: `t7`
- 英文名: Quartz crystal

### 是什么
石英晶体是天然或人工培育的 α-石英单晶——压电稳定性让「每一秒的滴答」都由它定义：手表的 32768 Hz、电脑主板的时钟、传感器的频率基准，全是这一片切出来的。它的晶体结构没有对称中心，因此有压电效应：加电压晶片会变形，变形又反过来产生电荷，两个方向耦合起来就是一个极高 Q 值的机械谐振器。晶片的固有频率由切型与厚度决定，把一片石英切到合适尺寸、配上电极封装起来，就是晶振。电子表、主板、通信设备与仪器的时钟基准，绝大多数都从这样一片石英开始。工业上以晶片、谐振器、振荡器（含温补与恒温封装）与滤波器几种形态交货。

### 别名
水晶、石英晶片、AT 切晶体、晶振用石英

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="石英晶体示意：压电谐振 Q 值极高做时频基准，32768 Hz 经 15 级二分频得到 1 Hz 秒信号；年老化仅 ±1–5 ppm、温补后 ±0.5 ppm，比陶瓷谐振器准三个数量级；切型决定温漂 AT 切最平"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">石英晶体：切一片就是一台钟</text><rect x="20" y="44" width="110" height="30" rx="6" fill="var(--brand)"/><text x="75" y="63" text-anchor="middle" font-size="12" fill="var(--on-brand)">32768 Hz 晶振</text><line x1="130" y1="59" x2="140" y2="59" stroke="var(--border)" stroke-width="1.5"/><polygon points="140,54 140,64 148,59" fill="var(--border)"/><rect x="148" y="44" width="104" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="200" y="63" text-anchor="middle" font-size="12" fill="var(--text-2)">÷2 · 15 级二分频</text><line x1="252" y1="59" x2="262" y2="59" stroke="var(--border)" stroke-width="1.5"/><polygon points="262,54 262,64 270,59" fill="var(--border)"/><rect x="270" y="44" width="96" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="318" y="63" text-anchor="middle" font-size="12" fill="var(--text-2)">1 Hz 秒信号</text><text x="200" y="92" text-anchor="middle" font-size="12" fill="var(--text-3)">2¹⁵ = 32768——十五级二分频正好得到 1 Hz</text><rect x="30" y="112" width="56" height="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="30" y="120" width="56" height="28" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="58" y="138" text-anchor="middle" font-size="12" fill="var(--on-brand)">石英</text><rect x="30" y="148" width="56" height="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="100" y="126" text-anchor="start" font-size="12" fill="var(--text-2)">压电：电 ↔ 机械谐振</text><text x="100" y="142" text-anchor="start" font-size="12" fill="var(--text-3)">Q 值 10⁵–10⁶·谐振峰极窄</text><text x="100" y="158" text-anchor="start" font-size="12" fill="var(--text-3)">怕冲击·573°C 相变失效</text><line x1="230" y1="112" x2="230" y2="180" stroke="var(--border)" stroke-width="1"/><text x="244" y="128" text-anchor="start" font-size="12" fill="var(--text-2)">石英：年老化 ±1–5 ppm</text><text x="244" y="146" text-anchor="start" font-size="12" fill="var(--text-2)">温补 TCXO：±0.5 ppm</text><text x="244" y="164" text-anchor="start" font-size="12" fill="var(--text-3)">陶瓷谐振器：±0.5%</text><text x="244" y="182" text-anchor="start" font-size="12" fill="var(--brand)">5000 ppm——差三个数量级</text><text x="104" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">切型定温漂：AT 切室温最平缓</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">要准用晶体、要便宜用陶瓷——频率基准没有对手</text></svg>
```

### 一句话
压电谐振配上 10⁵–10⁶ 的 Q 值，谐振峰极窄、频率才能稳——32768 Hz 恰好是 2¹⁵，十五级二分频最简洁地分到 1 秒一跳；年老化 ±1–5 ppm、温补后 ±0.5 ppm，比陶瓷谐振器准三个数量级，「切一片石英就是一台钟」。

### 演示注解
看图：顶部分频链是 32768 这个数字的来历；左下电极-晶片三明治是压电谐振本体，右侧精度对比说明「准」才是护城河。

### 正文分点
#### 切型决定一切
压电效应之外，石英的杀手锏是频率温度稳定性：不同晶向切割（AT 切、BT 切……）的频率温度系数完全不同——AT 切在室温附近温漂曲线平缓，是晶振的标准切型。
频率由晶片厚度决定（薄=高频）——「切一片石英就是一台钟」；工业用晶体全部是水热法人工培育（高压釜里长），天然水晶杂质与双晶多、一致性不够。
AT 切之外还有 BT 切与 SC 切：BT 切适合更高频段，SC 切做应力补偿、稳定度更高但工艺更难。切型的差异直接体现在温漂曲线上。

#### 为什么它是时频基准
品质因数 Q 值 10⁵–10⁶ 量级——谐振峰极窄，频率才能稳；年老化率 ±1–5 ppm，配上温度补偿（TCXO）可到 ±0.5 ppm 级——「准」是它不可替代的护城河。
对立面是陶瓷谐振器（PZT）：便宜一半以上但精度只有 ±0.5%（5000 ppm）——「要求准用晶体、要求便宜用陶瓷」。
高 Q 带来的不只是准，还有低相位噪声与强频率选择性。老化主要来自封装应力释放、电极材料变化与污染吸附，所以晶振的气密性与工艺洁净度直接决定年份表现。替代品是 MEMS 硅振荡器：抗冲击、小尺寸、起振快，但相位噪声与长期稳定性通常还追不上石英。

#### 边界
怕冲击振动（晶片碎、频率跳）、573°C 以上发生 α→β 相变（压电性失效）——高振动场合用 MEMS 或加缓冲结构。
机械上的脆是第一位：晶片薄，跌落、振动与过大驱动电平都可能让它碎裂或频率跳变；高振动场合要么换 MEMS，要么加缓冲、把晶振远离受力点。电路边界容易被忽略：标称频率是在指定负载电容下标定的，换振荡电路不重新匹配就会偏。热边界是 573°C 以上相变，焊接与封装的热应力也会带来频偏与老化加速。

#### 选型看哪几个数
时钟选型先看四个数：标称频率、总频率误差（含初始偏差、温度、电压与负载影响）、年老化率、工作温度范围。无源晶振要配合芯片内部振荡电路并匹配负载电容；有源振荡器把电路封在一起直接输出时钟，省事但贵、功耗也高。再往下看封装与可靠性：尺寸、气密性、抗冲击、起振时间与相位噪声。RTC 用的 32.768 kHz 对功耗最敏感，选低驱动、低负载电容的型号，还要算起振的负阻，不能只看初始精度。

### 使用场景
**什么时候用**

- 时钟晶振（手表 32.768 kHz、MCU 主时钟）、参考频率源、QCM 质量传感器
- 宽温域工作的车载与工业时钟（需 TCXO 温度补偿）
- 超声换能器与滤波器一类利用压电效应的器件

**什么时候不用**

- 强振动冲击环境——晶片机械寿命受限
- 对精度无要求的低成本定时——陶瓷谐振器/RC
- 需要与硅工艺单片集成的时钟（MEMS 或片内 RC 更合适）

### 容易混淆
- vs **陶瓷谐振器**：石英单晶 vs PZT 陶瓷——精度差三个数量级，价格差一半以上；「陶瓷晶振」其实是谐振器，不是晶体。
- vs **石英玻璃**：非晶态 vs 单晶态——玻璃管光学与耐热，单晶管压电与频率；同是 SiO2，形态决定用途。
- vs **MEMS 硅振荡器**：硅微机械谐振器加补偿电路，抗冲击、尺寸小、起振快；石英在相位噪声与长期稳定性上仍占优——「消费类看抗震、仪器与通信看石英」。

### 选择题
电子表统一用 32768 Hz 的石英晶振，选择这个频率的原因是？
- A. 2 的 15 次方，用分频器最少电路就能分到 1 Hz
- B. 人体最敏感的频率
- C. 石英只在这个频率振动
- D. 32768 是国际标准秒长

答案: A

解析: 32768 = 2¹⁵，十五级二分频电路最简洁地把晶体频率分到 1 秒一跳——数字电路的简洁性决定了这个「数字」成为全球手表的通用语言。

### 接下来学什么
- [[pzt]] —— 压电陶瓷：能量换能那一侧
- [[quartz-glass]] —— 同为 SiO2 的非晶形态

### 来源
- 石英 α→β 相变温度 573°C、AT 切温漂特性、Q 值 10⁵–10⁶ 为时频元件行业通用口径（截至 2026 年 10 月）
- 32.768 kHz 与二分频设计为电子表行业历史标准
