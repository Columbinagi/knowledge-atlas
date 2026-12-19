## 020. 三元锂

- id: `ternary`
- 分类: `c17`
- 英文名: Ternary Lithium

### 你可能会说

> 「看车配置，同样是七八十度电，有的车用磷酸铁锂、有的用三元——花更多钱上三元，到底图什么？NCM 811、高镍、无钴这些词又是什么意思？」

### 是什么

三元锂是正极由镍、钴、锰（NCM）或镍、钴、铝（NCA）三种过渡金属元素构成的锂离子电池——层状晶体结构让它能装下更多的锂，成为动力电池里能量密度取向的一极：用更长的续航，换更窄的安全裕度、更短的循环寿命和更贵的材料账单。

### 详解

- 「三元」说的是正极材料的成分，不是电池结构：NCM（镍钴锰）与 NCA（镍钴铝）两大支系统称三元锂，型号里的三位数字（如 523、811）就是镍、钴、锰的摩尔比——镍管能装多少锂，钴管导电与结构秩序，锰（或铝）管结构稳定。
- 学理核心是一条因果链：正极是层状结构，锂离子在二维通道里进出，镍含量决定可嵌锂量——所以镍越高能量密度越高；但镍越高，脱锂态的层状结构越不稳定、释放氧的温度越低（清华大学欧阳明高院士团队论文的表述），热失控更容易被触发。能量密度与热稳定性，是同一条结构性质的正反两面。
- 型号演进走「高镍低钴」：111 → 523 → 622 → 811，克容量从约 145–155 提升到 180–190mAh/g（2021 年研报口径）；低钴化的另一重动机在资源端——钴稀缺、价高、供给不稳定，全球钴矿产量约四分之三集中在刚果（金）一国（USGS 2024 年口径占 76%）。
- 能量密度是它安身立命的本钱：2026 年量产口径下，三元单体（电芯级）质量能量密度主流约 200–250Wh/kg、头部产品达 280Wh/kg，明显高于磷酸铁锂的约 140–180Wh/kg；单体标称电压约 3.6–3.7V，也高于铁锂的约 3.2V。
- 代价同样清楚：循环寿命与热稳定性弱于磷酸铁锂（行业口径三元约 1500–3000 次、铁锂约 3000–6000 次，各家测试条件不一、不可直接横比）；高镍 8 系在国内上量初期（2019—2020 年）曾伴随安全争议，产业界随后用单晶正极、包覆改性、热电分离等手段补短板，国家强制标准对热扩散的要求也从「5 分钟报警」提升到「不起火、不爆炸」。2025 年国内装车量里三元约占两成——长续航、高端、对重量敏感的车型选它，与铁锂按需分野。
- 边界：本条只讲化学体系本身的「结构—性能—代价」；电芯与封装形态见 [[battery-cell]]，成组与结构怎么放大或弥补这些特性见 [[pack-integration]]，热失控机理见 [[thermal-runaway]]。

### 先知道

- 电芯（见 [[battery-cell]]）
- 磷酸铁锂（见 [[lfp]]）
- 「三元」指正极里的三种金属元素，与汽油车上的「三元催化器」无关

### 别名

NCM 电池、NCA 电池、三元电池、三元锂离子电池、镍钴锰酸锂电池

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="正投影视图：层状正极结构的侧向投影——氧层、过渡金属层、锂层交替堆叠，锂离子沿锂层的二维通道进出。"><defs><marker id="mk-020-ternary-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-020-ternary-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-020-ternary-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-020-ternary-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-020-ternary-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-020-ternary-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="36" y1="104" x2="294" y2="104" stroke="var(--green)" stroke-width="1.4" stroke-dasharray="6 5"/><rect x="30" y="30" width="266" height="16" rx="4" fill="var(--bg-soft)"/><circle cx="46" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="64" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="82" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="100" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="118" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="136" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="154" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="172" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="190" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="208" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="226" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="244" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="262" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="280" cy="38" r="4.5" fill="var(--gray-6)"/><rect x="30" y="52" width="266" height="16" rx="4" fill="var(--bg-soft)"/><circle cx="46" cy="60" r="7" fill="var(--brand)"/><circle cx="64" cy="60" r="7" fill="var(--brand)"/><circle cx="82" cy="60" r="7" fill="var(--brand)"/><circle cx="100" cy="60" r="7" fill="var(--brand)"/><circle cx="118" cy="60" r="7" fill="var(--brand)"/><circle cx="136" cy="60" r="7" fill="var(--brand)"/><circle cx="154" cy="60" r="7" fill="var(--brand)"/><circle cx="172" cy="60" r="7" fill="var(--brand)"/><circle cx="190" cy="60" r="7" fill="var(--brand)"/><circle cx="208" cy="60" r="7" fill="var(--brand)"/><circle cx="226" cy="60" r="7" fill="var(--brand)"/><circle cx="244" cy="60" r="7" fill="var(--brand)"/><circle cx="262" cy="60" r="7" fill="var(--brand)"/><circle cx="280" cy="60" r="7" fill="var(--brand)"/><rect x="30" y="74" width="266" height="16" rx="4" fill="var(--bg-soft)"/><circle cx="46" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="64" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="82" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="100" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="118" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="136" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="154" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="172" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="190" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="208" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="226" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="244" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="262" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="280" cy="82" r="4.5" fill="var(--gray-6)"/><rect x="30" y="96" width="266" height="16" rx="4" fill="var(--green)" fill-opacity="0.12"/><circle cx="46" cy="104" r="5" fill="var(--green)"/><circle cx="64" cy="104" r="5" fill="var(--green)"/><circle cx="82" cy="104" r="5" fill="var(--green)"/><circle cx="100" cy="104" r="5" fill="var(--green)"/><circle cx="118" cy="104" r="5" fill="var(--green)"/><circle cx="136" cy="104" r="5" fill="var(--green)"/><circle cx="154" cy="104" r="5" fill="var(--green)"/><circle cx="172" cy="104" r="5" fill="var(--green)"/><circle cx="190" cy="104" r="5" fill="var(--green)"/><circle cx="208" cy="104" r="5" fill="var(--green)"/><circle cx="226" cy="104" r="5" fill="var(--green)"/><circle cx="244" cy="104" r="5" fill="var(--green)"/><circle cx="262" cy="104" r="5" fill="var(--green)"/><circle cx="280" cy="104" r="5" fill="var(--green)"/><rect x="30" y="118" width="266" height="16" rx="4" fill="var(--bg-soft)"/><circle cx="46" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="64" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="82" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="100" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="118" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="136" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="154" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="172" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="190" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="208" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="226" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="244" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="262" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="280" cy="126" r="4.5" fill="var(--gray-6)"/><rect x="30" y="140" width="266" height="16" rx="4" fill="var(--bg-soft)"/><circle cx="46" cy="148" r="7" fill="var(--brand)"/><circle cx="64" cy="148" r="7" fill="var(--brand)"/><circle cx="82" cy="148" r="7" fill="var(--brand)"/><circle cx="100" cy="148" r="7" fill="var(--brand)"/><circle cx="118" cy="148" r="7" fill="var(--brand)"/><circle cx="136" cy="148" r="7" fill="var(--brand)"/><circle cx="154" cy="148" r="7" fill="var(--brand)"/><circle cx="172" cy="148" r="7" fill="var(--brand)"/><circle cx="190" cy="148" r="7" fill="var(--brand)"/><circle cx="208" cy="148" r="7" fill="var(--brand)"/><circle cx="226" cy="148" r="7" fill="var(--brand)"/><circle cx="244" cy="148" r="7" fill="var(--brand)"/><circle cx="262" cy="148" r="7" fill="var(--brand)"/><circle cx="280" cy="148" r="7" fill="var(--brand)"/><rect x="30" y="162" width="266" height="16" rx="4" fill="var(--bg-soft)"/><circle cx="46" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="64" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="82" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="100" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="118" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="136" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="154" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="172" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="190" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="208" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="226" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="244" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="262" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="280" cy="170" r="4.5" fill="var(--gray-6)"/><line x1="306" y1="170" x2="296" y2="170" stroke="var(--text-3)" stroke-width="1"/><text x="310" y="170" fill="var(--text-2)">氧层</text><line x1="306" y1="148" x2="296" y2="148" stroke="var(--text-3)" stroke-width="1"/><text x="310" y="148" fill="var(--text-2)">过渡金属层</text><line x1="306" y1="104" x2="296" y2="104" stroke="var(--text-3)" stroke-width="1"/><text x="310" y="104" fill="var(--green)">锂层</text><text x="30" y="205" font-size="12" fill="var(--text-3)">锂离子沿锂层二维通道进出</text></g></svg>
```

### 一句话

镍含量每上一级台阶，续航就长一截、热稳定就薄一分——三元锂的全部故事，就是在这条对角线上找到自己的位置。

### 演示注解


图注：正投影视图——层状结构：锂层夹在氧层与过渡金属层之间。

示意图：图只画层状结构的层序（氧层—过渡金属层—氧层—锂层），原子用圆点表示、层间距不按真实比例；实际晶体是三维周期排列，沿不同方向看截面不同，这里取侧向正投影，为的是看清锂层夹在氧层与过渡金属层之间、锂离子走的是一条二维通道。

旧图里那条「镍含量阶梯」的信息在此补全：型号 111 → 523 → 622 → 811 的三位数字是镍、钴、锰的摩尔比，镍占比从三分之一升到八成；镍越高，可嵌锂量越大、能量密度越高，但脱锂态的层状结构越不稳定、释放氧的温度越低——能量密度与热稳定性是同一条结构性质的正反两面。克容量从约 145–155 提升到 180–190mAh/g（2021 年研报口径）；阶梯高度只表示趋势方向，不代表精确比例。

高镍的短板可用单晶正极、包覆改性、热电分离等系统手段部分弥补，图里不展开；钴稀缺与降本共同推动「高镍低钴」——全球钴矿产量约四分之三集中在刚果（金）（USGS 2024 年口径占 76%），这是配方演进的另一半动机。

### 主线位置

当前: 2

标题: 它在「动力电池」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 电芯与形态 —— 电芯是什么、三大封装形态
2. 主流化学体系 —— 磷酸铁锂与三元
3. 新型体系 —— 锰铁锂与钠离子
4. 成组与结构 —— 模组到 CTP/CTC 的演进
5. 管理与安全 —— BMS 与热失控
6. 寿命与衰减 —— 衰减机理与质保口径
7. 电压与接口 —— 电池怎么决定整车电压平台

### 正文分点

#### 结构决定性格：镍给能量，也拆保险

锂离子电池能存多少电、电压多高，主要由正极材料决定。三元正极是层状结构：氧原子构成密堆层，镍、钴、锰住在过渡金属层里，锂离子夹在层与层之间的二维通道里进出——充电时离开正极、放电时回来，能往返多少锂，决定了容量。

三种金属各司其职：镍的氧化还原电对贡献主要容量，镍越多、能嵌的锂越多；钴提升导电率、抑制锂镍混排，让结构保持秩序；锰（NCA 里换成铝）不参与氧化还原，负责把结构撑稳。这种「配比即性格」的特点让同一族材料可以按需求调配方——但也埋下了因果链的另一环：镍含量升高的代价落在氧上。镍越高，充满电后（深度脱锂态）的层状结构越不稳定，晶格氧被释放出来的温度越低。清华大学欧阳明高院士团队的研究把这条链条讲得很清楚：NMC（即 NCM，镍钴锰）的镍含量越高，释放氧的温度越低，释出的氧与电解液发生剧烈放热反应，成为热失控的关键推手。磷酸铁锂的橄榄石结构里磷–氧键极强，热失控时几乎不释氧——这就是两种体系热稳定性差距的化学根源。

#### 高镍低钴：技术阶梯与资源账本的双重推力

NCM 型号从 111 走到 811，背后两股推力一明一暗。明的一条是性能：镍占比从三分之一提到八成，克容量从约 145–155mAh/g 提到 180–190mAh/g（华安证券 2021 年研报口径），同样重量的正极能存更多电；行业惯例上，镍占五成以下算中镍、八系以上算高镍。暗的一条是资源：钴在地壳中稀缺、价格波动剧烈，且主要是铜矿的伴生产品、供给并不由电池需求说了算——全球钴矿产量约四分之三来自刚果（金）一国（USGS 口径，2024 年占 76%）；2025 年 2 月该国实施钴出口禁令、10 月转为出口配额制（2026—2027 年年度出口上限 9.66 万吨，商务部驻刚果（金）使馆经商处口径），同年国内钴价从年初约 16.9 万元/吨涨到 9 月中旬的 27 万元/吨以上（证券日报引生意社数据）。把钴压下去，既是降成本，也是给供应链减风险。

这条阶梯还在往前走：宁德时代 2026 年 4 月发布单晶镍钴锰正极，标称 240mAh/g 的克容量纪录，配套的「跨层配位锁氧」思路指向同一个问题——怎么在更高的镍含量下把氧锁住。高镍与稳定之间的拉锯，是三元路线所有材料创新的主战场。

#### 能量密度与电压：两个数字怎么读

第一个数字是能量密度。2026 年量产口径下，三元单体（电芯级）质量能量密度主流约 200–250Wh/kg，头部产品达 280Wh/kg（宁德时代第三代麒麟电池，2026 年 4 月发布）；磷酸铁锂单体约 140–180Wh/kg。读这个数字要抓两个口径：一是它是电芯级而非系统级——成组为电池包后能量密度会更低，两边差距也会收窄；二是天花板还远——据宁德时代首席科学家吴凯在发布会的说法，三元材料的理论能量密度极限比磷酸铁锂高约一倍，这也是这条路线始终有人投入的原因。

第二个数字是电压。三元电芯的标称电压约 3.6–3.7V（对锂电位，即相对锂金属电极测得的电压；取放电平台中值的行业口径），高于磷酸铁锂的约 3.2V——同样的整车电压平台，用三元需要的串联节数更少。还要注意「标称」是放电过程的平均值：三元满充电压约 4.2V，这是个硬上限，过充正是触发释氧与热失控的典型路径之一，所以电池管理系统的过压保护在三元上分量更重（见 [[bms]]）。

#### 与磷酸铁锂分野，以及在 800V 上的位置

市场已经用脚投过票：2019 年 2 月，国内动力电池装车量里三元还占约 82.6%；随着铁锂在成组技术与成本上翻盘，2021 年 7 月后铁锂稳居一半以上，到 2025 年前 11 个月，三元约占 18.8%、铁锂约占 81.2%（中国汽车动力电池产业创新联盟数据，中国证券报转述）。但份额不是判决书：长续航、高性能、对重量敏感的高端车型仍是三元的主场——宁德时代发布第三代麒麟（三元）时给出的对比是，同样 125kWh 做到 1000 公里续航，三元电池包 625kg、比同级铁锂方案轻 255kg；低温也是它的传统强项，行业媒体口径下 -20℃ 容量保持率约 70%–80%。至于「25 万元以上纯电用铁锂属配置降级」的说法，是宁德时代 CTO 在 2026 年 4 月发布会上的企业观点，可以当作两边定位之争的一个注脚，而不是结论。

与 800V 的关系也常被问起。800V 改变的是串联节数（约两百节串出 800V 级，见 [[battery-voltage]]），单颗电芯的电压与化学体系并不因此改变；高压平台真正挑的是电芯的充电倍率与一致性。三元凭能量密度与大电流性能，在高端长续航的 800V 车型上更常见，但两者不是绑定关系——磷酸铁锂同样在往 800V 上装。快充对电芯的真正考验在材料导电与产热控制（研报口径下，影响快充性能的排序是导电剂 > 负极 > 电解液 > 正极 > 隔膜），这已超出「化学体系」这一层要回答的范围。

#### 标准与失效：安全门槛、寿命口径与现场怎么判

三元体系的安全与寿命都被标准框住了边界。上文提到的热扩散要求升级，落地就是 GB 38031-2025《电动汽车用动力蓄电池安全要求》（强制性国家标准）：它把要求从旧版「5 分钟报警」提升为「不起火、不爆炸」，意味着高镍三元靠「提前报警、留出逃生时间」已经不够，必须靠系统设计把热失控摁在包内。寿命侧看 GB/T 31484-2015《电动汽车用动力蓄电池循环寿命要求及试验方法》：它统一了循环寿命的试验条件（充放电倍率、温度、截止电压与容量判据），该标准对循环寿命有分级要求，具体以标准正文为准——这也正是各家「循环多少次」不能直接横比的原因。

失效在车上最先以两种面貌出现。一种是过充或高温满电搁置触发的释氧链：正极深度脱锂后晶格氧析出、与电解液放热反应，电芯鼓胀、冒烟，随后电压骤降。现场判据可以抓三条：单体电压超过过压保护阈值（行业通行做法设在 4.25V 左右，即在满充 4.2V 之上留约 50mV 裕度）；温升速率达到 1℃/s 量级；单体电压在 1 分钟内跌幅超过 0.5V。任一条出现，即按热失控前兆处置——断高压、人员撤离、按锂电池火灾处置，不要等到冒烟。另一种是寿命末端的容量塌陷：容量保持率跌破 80%（车用动力电池寿命终止的常用口径），且直流内阻（DCIR）较初始值增长超过 50%，表现为同包压差拉大、续航逐月缩水。处置是 BMS 限功率并上报 SOH 报警；预防分三层：热电分离与气凝胶隔热（安全侧）、单晶正极与包覆改性（材料侧）、定期做满充 OVP 标定与静置 OCV 一致性检查（运维侧）。

### 使用场景

**什么时候用**

- 比较两款车的电池配置时，用「镍钴锰配比」去解码型号——看到 811 就知道它走的是长续航取向，安全裕度靠系统设计兜

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>NCM811</span><span class="mk-tag blue">镍八成 · 钴一成</span></div><div class="mk-row between"><span class="mk-tag gray">取向</span><span class="mk-tag orange">长续航 · 轻量化</span></div></div>
```

- 读电池与资源新闻时，把「钴价」「刚果（金）」「出口配额」和三元正极的成本账连起来看

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>钴价上涨</span><span class="mk-line" style="width:40%"></span></div><div class="mk-row"><span>三元正极成本承压</span><span class="mk-line" style="width:56%"></span></div></div>
```

**什么时候不用**

- 不要拿三元当「更高级」的电池——它是取向不是段位：2025 年国内装车约八成是磷酸铁锂，大众市场算的是另一本账

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">三元 = 高级</span><span>取向 ≠ 段位</span></div><div class="mk-row between"><span class="mk-tag gray">2025 年国内装车</span><span class="mk-tag gray">铁锂约八成</span></div></div>
```

- 不要拿循环寿命或能量密度的单点数字横比两家电池——测试条件（倍率、温度、截止容量）不同，数字不可直接比

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">三元 2000 次 vs 铁锂 4000 次</span><span>直接横比</span></div><div class="mk-row between"><span class="mk-tag gray">先问一句</span><span class="mk-tag gray">测试条件一致吗</span></div></div>
```

### 容易混淆

- vs **磷酸铁锂**：同一辆车上并存的两条化学路线，不是谁取代谁——三元能量密度高（单体约 200–280Wh/kg，2026 年口径）、低温表现好，但热稳定性弱、含钴贵；铁锂反过来。2025 年国内装车铁锂约占八成、三元约占两成，车型定位决定选择。
- vs **NCA**：NCA（镍钴铝）是把 NCM 中的锰换成铝的另一支三元路线，同属「三元」家族——「三元锂」是 NCM 与 NCA 的统称，不只指 NCM。
- vs **811**：NCM811 不是三元之外的新路线，只是镍占八成的型号档位；新闻里「高镍三元」「超高镍」指的都是这条阶梯上更靠右的位置。

### 选择题

一家电池厂把正极从 NCM523 升级到 NCM811。下面哪个说法是对的？

- A. 能量密度提高，热稳定性也同步变好，是纯收益的升级
- B. 镍越高可嵌锂越多、能量密度越高，但释氧温度越低、安全裕度变窄，需要靠材料改性与系统设计补安全
- C. 811 里的「8」指钴占八成，升级的主要目的是把贵的锰省下来

答案: B

解析: 三位数字是镍、钴、锰的摩尔比：811 即镍八成、钴一成、锰一成，被压缩的恰恰是最贵的钴。镍管可嵌锂量，镍越高克容量越高，但脱锂态的层状结构越不稳定、释氧温度越低，热失控的风险窗口随之变大——所以升级 811 必须同步做单晶化、包覆改性等材料手段与隔热、热电分离等系统设计，而不是只换配方。

### 告诉 AI

请解释三元锂电池时，先说明「三元」指正极由镍、钴、锰（NCM）或镍、钴、铝（NCA）构成、型号三位数字是摩尔比；讲清「镍含量越高 → 能量密度越高 → 释氧温度越低」这条因果链，不要只罗列参数。凡引用能量密度、装车占比、钴产量占比等数字，注明口径（电芯级还是系统级、装车量统计范围）与时点出处；比较三元与磷酸铁锂时，说明循环寿命各家测试条件不一、不可直接横比；高镍 811 的安全争议客观表述、不点名贬损企业，不预测技术路线胜负；查不到权威出处的直接写「未公开」，不要用行业平均值补位。

### 接下来学什么

- [[lmfp]] —— 下一站：磷酸铁锂家族的升级尝试——锰铁锂
- [[thermal-runaway]] —— 延伸：热稳定性为什么重要——热失控

### 来源

- 宁德时代超级科技日：第三代麒麟电池电芯能量密度 280Wh/kg、1000 公里续航、电池包 625kg 较同级铁锂方案轻 255kg（宁德时代官网，2026-04-21）：https://www.catl.com/news/9829.html
- 吴凯院士演讲实录：三元材料理论能量密度极限比磷酸铁锂高出一倍、能量密度越高晶体结构越不稳定、单晶镍钴锰 240mAh/g、热扩散强制标准从「5 分钟报警」到「不起火、不爆炸」（宁德时代官网，2026-04-22）：https://www.catl.com/news/9842.html
- 主流三元单体 200–250Wh/kg、高端突破 280Wh/kg，磷酸铁锂单体 140–180Wh/kg；磷酸铁锂 -20℃ 容量保持率下降约 30%；高焕「25 万元以上用铁锂属配置降级」观点（中关村在线，2026-04-22）：https://auto.zol.com.cn/1169/11696510.html
- NMC 的镍含量越高、释放氧的温度越低，释氧与电解液反应是热失控关键推手（清华大学欧阳明高院士团队 Energy Storage Materials 论文，厦门大学赵金保课题组网站转载）：https://jbzhao.xmu.edu.cn/info/1005/2454.htm
- USGS 口径 2024 年全球钴矿产量 29.0 万吨、刚果（金）22.0 万吨占 76%；2025 年国内钴价年初 16.9 万元/吨、9 月中旬 27.25 万元/吨（证券日报，证券时报网转载，2025-09-18）：https://www.stcn.com/article/detail/3344759.html
- 刚果（金）2025 年 2 月起实施钴出口禁令、10 月转为出口配额制，2026—2027 年年度出口上限 9.66 万吨（商务部驻刚果（金）使馆经济商务处，2025-10-14）：https://cd.mofcom.gov.cn/jmxw/art/2025/art_7f05db061a004895ad7e7aca68f45d85.html
- 2025 年前 11 个月三元电池装车 125.9GWh 占 18.8%、磷酸铁锂占 81.2%（中国证券报，证券时报网转载，2025-12-17；中国汽车动力电池产业创新联盟数据）：https://www.stcn.com/article/detail/3543561.html
- 2019 年 2 月三元装车占 82.59%、磷酸铁锂占 14.29%，2021 年 7 月后铁锂稳居 50% 以上（证券日报，2025-09-12；Wind 资讯与中国汽车动力电池产业创新联盟数据）：http://m.zqrb.cn/finance/hangyedongtai/2025-09-12/A1757680899003.html
- NCM111/523/622/811 克容量约 145–155 / 160–165 / 165–170 / 180–190mAh/g；2020 年国内 8 系高镍市占率由 2019 年 12.7% 升至 23.1%（华安证券行业深度报告，2021-01-18）：https://pdf.dfcfw.com/pdf/H3_AP202101191452063703_1.pdf
- NCM/NCA 标称电压 3.6–3.7V（满充约 4.2V）与磷酸铁锂 3.2V 的电化学来源（BOSA 能源技术文章，2026-07-22）：https://www.bosaenergy.cn/ru/how-is-the-voltage-of-a-single-lithium-ion-battery-cell-determined-and-why-is-it-3-2v-and-3-6v-3-7v/
- 800V 快充对电芯倍率与材料的要求；影响快充性能的材料排序：导电剂 > 负极 > 电解液 > 正极 > 隔膜（开源证券研报，2024-01-17）：https://pdf.dfcfw.com/pdf/H3_AP202401171617589836_1.pdf
- 循环寿命行业口径三元约 1500–3000 次、磷酸铁锂约 3000–6000 次；三元 -20℃ 容量保持率约 70%–80%（新浪汽车「车圈情报站」，2026-09-16；行业媒体口径，各家测试条件不一、不可直接横比）：https://k.sina.com.cn/article_7879923804_1d5ae185c06801m8oe.html
- GB 38031-2025《电动汽车用动力蓄电池安全要求》：热扩散要求由「5 分钟报警」提升为「不起火、不爆炸」（强制性国家标准，2025 年发布；具体试验条件与判定以标准正文为准）
- GB/T 31484-2015《电动汽车用动力蓄电池循环寿命要求及试验方法》：统一循环寿命的试验条件与容量判据，对循环寿命有分级要求（具体条款以标准正文为准）
