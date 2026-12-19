## 040. 双电机与四驱

- id: `dual-motor-awd`
- 分类: `c12`
- 英文名: Dual-Motor & AWD

### 你可能会说

> 「双电机不就是加速快吗？多一台电机，是不是一定更费电？」

### 是什么

双电机与四驱指在前后桥各布置一套电驱总成、中间没有传动轴、由电控统一分配前后扭矩的电动四驱形态；它的价值不在「两台电机一起干活」，而在「按需决定谁干活」——日常巡航通常只有一台出力，急加速或低附路面（湿滑易打滑）时另一台随即加入。

### 详解

- 本质是「多一台电机的配置账」：前后桥各一套电驱，峰值功率相加（如 Model 3 长续航全驱版 137kW + 194kW = 331kW，中国官网手册口径）只在急加速的几秒钟里出现；日常巡航一台电机就够，第二台多数时间在待命。
- 行业常用「一台永磁同步 + 一台交流异步」的组合：永磁效率高，做全天候的主驱；异步无磁钢、断开后拖曳小，做随叫随到的辅助桥。放在哪根轴看主驱布置——以后驱为主的特斯拉 Model 3/Y 全驱版是前异步 + 后永磁；蔚来 ET5 同样前异步后永磁，上一代 ET7 则是前永磁 + 后异步。
- 「电四驱」与机械四驱的本质差别在扭矩分配：没有传动轴与分动器，前后轴扭矩由电控直接按需分配——日产官方口径，0.1 秒内即可完成调整，前后轴动力可在 100:0 到 0:100 之间连续调节。
- 代价也是三项：多一套电机、控制器与减速器的成本，几十公斤的整备质量，以及「那台不怎么干活的电机还挂在轴上」的能耗——特斯拉官网 WLTP 口径（全球统一轻型车测试规程的能耗标定），同车型四驱版比两驱版综合能耗高约 5%–14%（Model 3 与 Model Y 长续航版对照，详见正文分点）。

### 先知道

- 永磁同步电机（见 [[pmsm]]）
- 交流异步电机（见 [[induction-motor]]）

### 别名

双电机四驱、电动四驱、电四驱、双电机 AWD、双电机全轮驱动

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：电池分别给前桥与后桥两套电驱供电，前电驱驱动前轮、后桥主驱驱动后轮；扭矩在前后之间按需连续分配，日常可以先只让一套出力。"><defs><marker id="mk-dual-motor-awd-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-dual-motor-awd-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-dual-motor-awd-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-dual-motor-awd-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-dual-motor-awd-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-dual-motor-awd-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="24" y="94" width="84" height="40" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="66" y="118.55" text-anchor="middle" fill="var(--text-2)">电池</text><rect x="150" y="42" width="96" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="198" y="64.55" text-anchor="middle" fill="var(--text-2)">前电驱（辅）</text><rect x="150" y="150" width="96" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="198" y="172.55" text-anchor="middle" fill="var(--text-2)">后电驱（主）</text><line x1="108" y1="102" x2="148" y2="72" stroke="var(--gray-4)" stroke-width="1.6" marker-end="url(#mk-dual-motor-awd-g4)"/><line x1="108" y1="126" x2="148" y2="162" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-dual-motor-awd-b)"/><line x1="246" y1="60" x2="296" y2="60" stroke="var(--gray-4)" stroke-width="1.6" marker-end="url(#mk-dual-motor-awd-g4)"/><circle cx="322" cy="60" r="24" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="322" y="65" font-size="12" text-anchor="middle" fill="var(--text-2)">前轮</text><line x1="246" y1="168" x2="296" y2="168" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-dual-motor-awd-b)"/><circle cx="322" cy="168" r="24" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="322" y="173" font-size="12" text-anchor="middle" fill="var(--text-2)">后轮</text><text x="200" y="118" font-size="12" text-anchor="middle" fill="var(--text-3)">扭矩按需分配</text></g></svg>
```

### 一句话

性能是「两台相加」的瞬间值，能耗是「一台常开」的日常值——双电机四驱的核心不是马力翻倍，而是让该干活的电机干活、让不干活的干净脱开。

### 演示注解


图注：流程视图——两桥各一套电驱，扭矩按需分配。

示意图：两桥各一套电驱的示意只区分前后桥的分工，电机、减速器与控制器的实际集成形态因车型而异；巡航通常只有后桥出力、前桥断电脱开以减小拖曳，急加速或低附路面时前桥随即加入；扭矩分配由电控连续调节，不只有「单桥/双桥」两档；「拖曳小」指辅助桥断电后的残余损耗，具体数值因电机设计而异。

### 主线位置

当前: 4

标题: 它在「三电系统总览」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 能量与电压 —— 电从哪来、什么等级
2. 分工与控制 —— 谁管什么、谁来指挥
3. 插混与增程 —— 发动机加入之后
4. 双电机与四驱 —— 多电机的配置
5. 温度窗口 —— 三电的热约束
6. 高低压电气 —— 12V 电池为什么还在
7. 高压安全 —— 互锁与绝缘

### 正文分点

#### 性能翻倍只是表象，日常价值在「按需用哪套」

驱动一辆匀速巡航的乘用车，只需要克服风阻与滚阻，一台电机的常态功率绰绰有余。所以双电机真正要回答的不是「两台一起有多大劲」，而是「能不能平时只开一台」。峰值功率相加的数字（Model 3 长续航全驱版 137kW + 194kW = 331kW，中国官网手册口径）只出现在急加速的几秒钟里；宣传页把它们印在一起，容易让人忘了另一台在多数时间并不出力。口径上要分清：按 GB/T 18488-2024《电动汽车用驱动电机系统》，额定功率与峰值功率是两个分别定义、分别试验的量；宣传页相加的 331kW 属于峰值功率，不能当作日常持续输出。

能耗的账可以在同一张官方表里对出来。特斯拉官网车辆能耗支持页（WLTP 综合工况，2026 年检索）：Model 3 长续航后驱版 13.6 kWh/100km、整备质量 1822kg，长续航全轮驱动版 14.3 kWh/100km、1899kg——多一台前桥电机，综合能耗高 0.7 kWh/100km（约 5%）、重 77kg；Model Y 同口径对照为 14.0 对 15.9 kWh/100km（约 14%）、重 96kg。注意口径：这是整车综合工况的官方值，差值里混着第二台电机的拖曳、整车增重与配置差异，不能拆成「电机本身多耗多少」；跨车型、跨工况直接搬这个百分比更不成立。

#### 辅助桥为什么常用异步：省电来自「能干净地脱开」

「一台永磁 + 一台异步」的组合逻辑：永磁同步电机效率高，适合全天候工作的主驱桥；交流异步电机转子不带磁钢，适合「随叫随到、平时下班」的辅助桥。特斯拉中国官网 Model 3 车主手册写明：全轮驱动版后电机为交流永磁同步电机、前电机为交流感应（异步）电机，前 137kW、后 194kW——以后驱为主的车，永磁放后桥、异步放前桥。蔚来官网（2025-12-12）则显示全系车型标配双电机四驱：ET5 等车型配 150kW 前感应异步 + 210kW 后永磁同步，而上一代 ET7 是 180kW 前永磁 + 300kW 后异步感应——「异步做辅助」的原则没变，放在哪根轴跟着主驱布置走。

辅助桥为什么偏要异步？关键在「不出力的时候」。异步电机断电后，转子磁场随之消失，拖曳几乎只剩铁耗与机械损耗，比带着磁钢的同步电机小得多；省电来自「能干净地脱开」，而不是它本身效率更高——异步的效率天花板反而比永磁低一档（机理见 [[induction-motor]]）。再叠加转子无磁钢、不怕高温、成本更低这三项，辅助桥的画像就齐了：平时是负担最小的那一个，需要时又能立刻顶上。

「脱开」本身也有失效模式：辅助桥的断电或离合器分离不到位时，车照常能开，只是高速巡航电耗悄悄抬高。现象是同一条路、同样车速下，四驱版比两驱版多出的能耗明显超过官方 WLTP 差距（Model 3 长续航版 13.6 对 14.3 kWh/100km，约 5%，且已含 77kg 增重）；现场判据用滑行法——平坦路段 100km/h 挂空挡滑行到 60km/h，滑行距离比标定值或两驱版短 10% 以上，同时在举升台架上给零扭矩指令时前桥电机三相电流不为零（异步桥应接近 0A），两条同时出现即可判辅助桥没有真正脱开。处置顺序是先读扭矩分配标定与故障码，再查脱开执行器与逆变器使能；预防靠定期复核滑行阻力与零扭矩电流（10% 为现场筛查经验阈值，非标准限值）。

#### 双永磁的取舍与电四驱的扭矩分配

也有前后都选永磁同步的方案（如比亚迪汉 EV 四驱版，欧洲官方规格书将电机型式整体标注为永磁同步电机）。两台都能高效出力，代价在另一头：永磁电机的磁场常在，第二台不干活时拖曳损耗小不下来——要么加装脱开机构（离合器）把它物理断开，要么直接承受这部分损耗。取舍很清楚：双永磁换全时段的高效率上限，混合方案换「辅助桥干净下岗」的日常节能，结构复杂度各让一步。

扭矩分配是电四驱的另一个独门优势。没有传动轴与分动器，前后轴扭矩由电控直接分配：日产官方技术稿（2025-11-26）给出口径——e-4ORCE 系统前后轴动力可在 100:0 到 0:100 之间连续调节，湿滑路面或陡坡上 0.1 秒内完成扭矩调整。机械四驱要经传动轴、分动器与多片离合器传递动力，响应速度与分配自由度都受机械环节约束；低附与越野场景下，「电信号直达电机」的快，直接转化为牵引力控制的精度。至于前后各分多少、什么时候介入，仲裁者是整车控制器（见 [[vcu]]）。

### 使用场景

**什么时候用**

- 看双电机车型的参数表时，先拆开看「前后桥各是什么电机」——组合方式决定了它的日常能耗性格

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>前桥电机</span><span class="mk-tag blue">交流异步 · 辅助</span></div><div class="mk-row between"><span>后桥电机</span><span class="mk-tag green">永磁同步 · 主驱</span></div></div>
```

- 比较四驱版与两驱版的能耗前，先问口径：什么工况、差多少质量、哪一年测的

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>同车型两驱 vs 四驱</span><span class="mk-tag blue">注明 WLTP / CLTC</span></div><div class="mk-row between"><span class="mk-tag gray">再看质量差</span><span class="mk-tag orange">再谈能耗差</span></div></div>
```

**什么时候不用**

- 不要把「双电机」当成「加速快」的同义词：峰值功率是两台相加的瞬时值，不是日常状态

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">双电机 = 331kW</span><span>急加速瞬时峰值</span></div><div class="mk-row between"><span class="mk-tag gray">日常巡航</span><span class="mk-tag gray">一台电机就够</span></div></div>
```

- 不要拿「四驱比两驱费电百分之几」直接下结论：不交代工况与增重的比较不可直接使用

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">「四驱费电 14%」</span><span>不分工况就说</span></div><div class="mk-row between"><span class="mk-tag gray">先问口径</span><span class="mk-tag gray">WLTP 还是 CLTC</span></div></div>
```

### 容易混淆

- vs **机械四驱**：机械四驱靠传动轴把动力送到另一根轴，再经分动器、差速器与多片离合器分配，结构重、响应受机械环节约束；电四驱前后桥各一台电机，扭矩由电控直接分配，没有中间机械环节。两者都能实现四轮驱动，动力传递路径完全是两回事。
- vs **插混/增程四驱**：插混与增程车的「四驱」往往是发动机与电机各管一根轴（或一台电机专职发电），前后桥动力来源不同；纯电双电机四驱的两台电机吃同一块电池、由同一套电控仲裁。都叫四驱，内部的能量流向不同。
- vs **四电机**：四电机把驱动下放到每个车轮（或每根半轴），能实现左右轮独立扭矩控制甚至原地转向；双电机只能按「前轴 / 后轴」两级分配。多出来的电机买的不是总功率，是分配的自由度。

### 选择题

为什么很多双电机四驱车型把辅助桥选成交流异步电机，而不是第二台永磁同步电机？

- A. 异步电机的效率比永磁同步电机更高，日常巡航更省电
- B. 异步电机断电后转子磁场随之消失，辅助桥能「干净地脱开」，拖曳损耗比带磁钢的电机小得多
- C. 异步电机不需要逆变器与控制器，能省一套功率电子的成本

答案: B

解析: 异步电机的效率天花板反而比永磁低一档——转差会带来转子铜耗，A 方向反了；异步电机同样需要逆变器与控制器驱动，C 不成立。辅助桥大部分时间不出力，选型关键在「不出力时拖曳小」：断开后转子磁场消失，残余损耗主要是铁耗与机械损耗。省电省在能干净地脱开，而不是它工作时更高效。

### 告诉 AI

请解释某款双电机四驱车型时，分别列出前桥与后桥的电机类型（永磁同步或交流异步）、各自峰值功率、是否带脱开机构，不要用「双电机」一笔带过；对比该车型四驱版与两驱版的能耗时，注明测试工况（WLTP 或 CLTC）、整备质量差与数据来源年份，不要把能耗差直接归因于电机本身；引用电控扭矩分配响应速度时，注明是厂商官方口径还是媒体转述。查不到权威出处的写「未公开」，不要用行业平均值补位。

### 接下来学什么

- [[temp-window]] —— 下一站：双电机满功率输出时，热量成了第一约束
- [[vcu]] —— 回看：前后桥的扭矩分配，谁在仲裁

### 来源

- 特斯拉中国官网 Model 3 车主手册「子系统」页（全轮驱动版后电机为交流永磁同步电机、前电机为交流感应电机；3D3 前电机 137kW、3D7 后电机 194kW；2026 年检索）：https://www.tesla.cn/ownersmanual/model3/zh_cn/GUID-E414862C-CFA1-4A0B-9548-BE21C32CAA58.html
- 特斯拉官网「车辆能耗」支持页（WLTP 综合工况：Model 3 长续航后驱 13.6 kWh/100km、1822kg，长续航全轮驱动 14.3 kWh/100km、1899kg；Model Y 同口径 14.0 对 15.9；2026 年检索）：https://www.tesla.com/en_qa/support/power-consumption
- 蔚来官网《蔚来十二全栈技术 ·「电驱及高压系统」篇》（2025-12-12；全系车型标配双电机四驱；ET5/ES6 等配 150kW 前感应异步与 210kW 后永磁同步，ET7/ES7 配 180kW 前永磁与 300kW 后异步感应）：https://www.nio.cn/smart-technology/20251212002
- 日产官方新闻室 e-4ORCE 技术稿（2025-11-26；前后双电机可在 100:0 至 0:100 之间分配动力，湿滑路面 0.1 秒内输出恰当扭矩）：https://asean.nissannews.com/en/releases/e-4orce-master-every-road-with-precision-and-power-from-nissan
- 比亚迪汉 EV 欧洲版官方规格书（2024-02 版；驱动型式 AWD，电机型式标注为永磁同步电机，综合峰值功率 380kW）：https://www.byd.com/material/byd-site/eu/pdfs/han/HAN-0224-BPS-EN-V5-web.pdf
- GB/T 18488-2024《电动汽车用驱动电机系统》（驱动电机系统额定功率与峰值功率的定义、试验方法与性能要求口径）
