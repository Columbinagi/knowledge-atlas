## 055. 后市场

- id: `aftermarket`
- 分类: `c14`
- 英文名: Aftermarket

### 你可能会说

> 「都说电车保养便宜，为啥保险反而更贵？二手电车为啥掉价这么快？」

### 是什么

后市场是整车交付之后围绕这辆车发生的全部生意——维修保养、保险、二手车、充换电运营与改装配件。它站在产业链最下游，也是用户体感最强的一段：车是一次性交易，后市场是持续多年的账单。

### 详解

- 它的边界一句话就能划清：车从生产线下线、交到用户手里之后才发生的交易，全算后市场。本条是「市场与产业链」主线的收官——产业链上游谁在造、谁在供（见 [[supply-chain-map]]），下游端就落在这里，也是普通人与这套产业链打交道最多的一环。
- 电动化对这本账做的是「结构手术」而非「总量缩放」：机油、机滤、火花塞、变速箱油这些挂在发动机与变速箱上的定期换件整段退场，电机与减速器免换油或只做长周期检查；同时电池检测、高压系统检修、传感器标定进场。比「省不省」更有用的是比科目——哪些项目消失了、哪些新增了、哪些反着走（轮胎更费、刹车片反而更省）。
- 「保养便宜」与「保费偏贵」是同一条因果链的两端：常规换件减少压低的是保养的小账，而一体化压铸件、传感器集成件与电池包把事故维修的上限抬高，保险定价跟着单次赔付的尾部走——保费贵不是定价情绪，是维修账单的传导。
- 二手电车的核心堵点是电池健康度（SOH）检测不透明：目前尚无针对二手新能源电池检测的全国统一强制性标准，不同机构的检测结果可能差异明显，车企后台数据也不对外开放；评估规范与官方认证渠道正在补这把标尺。
- 维修体系也在重新分层：主机厂授权体系掌握诊断权限与配件渠道，独立维修力量则受三电高压作业资质与技术资料门槛限制——去哪儿修、修完质保认不认成了新问题；事故车的定责卡在三电质保与事故责任的交界（质保分工见 [[three-electric-division]]）。

### 先知道

- 产业链全景（见 [[supply-chain-map]]）
- 三电分工与指标（见 [[three-electric-division]]）

### 别名

汽车后市场、车后市场、售后市场

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：车辆交付之后，后市场分成维修保养、保险、二手车、充换电四块生意；下方两条对比说明同一本后市场账本的变化——减项是常规换件清单变短，增项是电池检测与高压检修进场。"><defs><marker id="mk-aftermarket-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-aftermarket-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-aftermarket-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-aftermarket-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-aftermarket-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-aftermarket-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="186" y="4" width="28" height="12" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><rect x="174" y="16" width="52" height="14" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><circle cx="184" cy="33" r="4.5" fill="var(--text-3)" stroke="none" stroke-width="1.6"/><circle cx="216" cy="33" r="4.5" fill="var(--text-3)" stroke="none" stroke-width="1.6"/><line x1="200" y1="39" x2="200" y2="49" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-aftermarket-b)"/><line x1="56" y1="50" x2="344" y2="50" stroke="var(--gray-4)" stroke-width="1"/><line x1="56" y1="50" x2="56" y2="62" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-aftermarket-b)"/><line x1="152" y1="50" x2="152" y2="62" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-aftermarket-b)"/><line x1="248" y1="50" x2="248" y2="62" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-aftermarket-b)"/><line x1="344" y1="50" x2="344" y2="62" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-aftermarket-b)"/><rect x="12" y="64" width="88" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="56" y="96.55" text-anchor="middle" fill="var(--text-2)">维修保养</text><rect x="108" y="64" width="88" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="152" y="96.55" text-anchor="middle" fill="var(--text-2)">保险</text><rect x="204" y="64" width="88" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="248" y="96.55" text-anchor="middle" fill="var(--text-2)">二手车</text><rect x="300" y="64" width="88" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="344" y="96.55" text-anchor="middle" fill="var(--text-2)">充换电</text><line x1="20" y1="130" x2="380" y2="130" stroke="var(--border)" stroke-width="1" stroke-dasharray="2 5"/><rect x="16" y="138" width="368" height="28" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="36" cy="152" r="8" fill="none" stroke="var(--gray-4)" stroke-width="1.6"/><line x1="30" y1="152" x2="42" y2="152" stroke="var(--gray-4)" stroke-width="1.8"/><text x="52" y="156.6" fill="var(--text-2)">减项：换件清单变短</text><rect x="16" y="172" width="368" height="28" rx="8" fill="var(--brand-light)" stroke="var(--brand)"/><circle cx="36" cy="186" r="8" fill="none" stroke="var(--brand)" stroke-width="1.6"/><line x1="30" y1="186" x2="42" y2="186" stroke="var(--brand)" stroke-width="1.8"/><line x1="36" y1="180" x2="36" y2="192" stroke="var(--brand)" stroke-width="1.8"/><text x="52" y="190.6" fill="var(--text-2)">增项：电池检测、高压检修</text></g></svg>
```

### 一句话

车卖出去生意才刚开始：保养账在变薄，维修与保费的账在变厚，二手车在等标尺、充换电在算服务费——四本账合起来，才是电动化后市场的全貌。

### 演示注解


图注：流程视图——车交付后分出四块生意，账本有减有增。

示意图：四大板块按「钱在哪儿发生」划分，块内只留板块名，具体生意写在这里——维修保养的重心从换件转向电池检测与高压检修；保险把三电纳入车损险，保费跟着事故维修成本走；二手车的残值取决于电池健康度（SOH），评估规范仍在完善；充换电靠充电服务费，换电站是重资产。下方两条对比只讲常规保养账本的结构变化：减项是机油、机滤、火花塞、变速箱油等随发动机与变速箱退场的定期换件，轮胎更费、刹车片更省；增项是电池检测、高压检修与事故维修中的传感器标定。减项与增项不代表总支出必然增减——保费贵与保养便宜是同一条因果链：一体化压铸件、传感器集成件与电池包抬高了事故维修上限，保费跟赔付的尾部走。四大板块不是完整业务清单；各处数据口径与年份见来源。

### 主线位置

当前: 7

标题: 它在「市场与产业链」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 产业链分工 —— 谁在造、谁在供
2. 读懂数据 —— 销量口径与渗透率
3. 竞争与价格 —— 价格战与车企格局
4. 出海 —— 从整车出口到海外建厂
5. 政策传导 —— 政策怎么变成技术指标
6. 经营口径 —— 利润率怎么读
7. 后市场 —— 卖出去之后

### 正文分点

#### 减项与增项：电动化把后市场的账本重写了一遍

燃油车后市场的第一大账本挂在发动机上：机油与机滤按里程换、火花塞按周期换、变速箱油按年限换，再加上各类滤芯与密封件——「定期换件」是授权售后产值的主体。纯电车没有发动机，也没有多档变速箱，这张清单整段消失；电动机与减速器免换油或只做长周期检查，常规保养从「换件」变成「检测」：读电控参数、查高压线束与充电接口、看电池包密封状态。

但账本不是单纯变薄，而是换了科目。新增的账目至少有三类：电池健康检查（密封与容量评估）、高压系统检修（涉及高压安全，作业有资质门槛，安全机制见 [[hv-safety]]），以及事故维修中的传感器更换与标定。有些项目还反着走：整车更重、扭矩来得更直接，轮胎磨损偏快；动能回收分担了制动，刹车片反而更耐用。所以「电车保养便宜」讲的是常规换件科目的结构变化，不是总支出必然下降——它省的是小账，不是事故的大账。

#### 保费与维修：同一条因果链的两端

先看保险责任这一端。2021 年 12 月 14 日，中国保险行业协会发布《新能源汽车商业保险专属条款（试行）》：电池及储能系统、电机及驱动系统等「三电」设备纳入车损险，保障范围明确覆盖行驶、停放、充电及作业，起火燃烧列入意外事故，自用充电桩的损失与责任也首次进入车险——保险责任先对齐了电动车的风险结构（人民日报，2021-12-16）。

再看赔付这一端，账单由维修成本决定：一体化压铸车身轻微剐蹭就可能产生数万元维修费，嵌在保险杠里的激光雷达追尾后往往连带更换，多数车企采用封闭授权维修模式，零配件与工时费普遍偏高（经济参考报，2026-04-16）。出险率一端同样更高：新能源车中营运车与年轻车主的占比都高于燃油车。合起来的行业口径是——新能源车险车均风险成本约为燃油车的 2.2 倍，而保费只收到 1.7 倍，这 0.5 倍缺口对应 2025 年全行业 56 亿元的承保亏损（中国精算师协会口径，经济参考报，2026-04-16）。所以「保费贵」与「维修贵」不是两件事：维修上限抬高，定价只能跟着尾部风险走。政策端已在应对——2025 年 1 月，金融监管总局等四部门发布指导意见，把降低维修使用成本、推动数据共享列入一揽子方向（经济参考报，2026-04-16）。

#### 二手车与充换电：一本在补标尺的账，一门微利的新生意

二手电车定价绕不开电池：电池健康度（SOH）直接决定残值，但检测恰恰是堵点——国内尚未出台针对二手新能源电池检测的全国统一强制性标准，同一辆车在不同机构可能测出明显不同的健康度，车企后台数据也不对外开放（央视网报道口径，2026-03-24）。标尺正在补：GB/T 47136-2026《纯电动汽车动力蓄电池健康与安全状态评估规范》于 2026 年 2 月发布，先给出 SOH 等核心指标的基础框架；交易本身却在涨——2025 年新能源二手车交易约 160 万辆，占全年二手车总交易量的 7.9%（中国汽车流通协会数据，2026-03-24 报道口径）。二手车主还常遇到质保不随车、异地检测报告互不认可的暗礁，厂家检测与兜底承诺的官方认证渠道因此被寄予厚望（央视网报道口径，2026-03-24）。

充换电运营则是后市场里长出来的新板块。充电运营商的收入核心是服务费——在电价之外按度加收；但竞争把服务费压薄了：有充电企业负责人披露，行业服务费从 2024 年初的每度 0.2–0.3 元降到 2025 年的约 0.17 元，扣除设备与场地成本后单度利润只剩约 4 分钱，多数场站微利甚至亏损（中国电动汽车百人会，2026-07-28）。换电站是另一本账：全国换电站总量已超 6000 座（截至 2026 年 5 月初，中国充电联盟口径），重资产投入、回本周期长，运营方既有车企自营，也有电池企业（如宁德时代旗下时代电服）与第三方运营商（如奥动新能源）各自布局（证券日报，2026-05-21）。补能网络的技术面——怎么充、怎么换、温度怎么管——归 [[charging-thermal]]，本条只留产业视角。

### 使用场景

**什么时候用**

- 讨论电车用车成本时，把「保养、保险、折旧、补能」拆成四本账分开看，别用一句话下结论

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>常规保养</span><span class="mk-tag blue">科目变少</span></div><div class="mk-row between"><span>事故维修与保费</span><span class="mk-tag orange">上限抬高</span></div><div class="mk-row between"><span>二手车残值</span><span class="mk-tag gray">看电池健康度</span></div></div>
```

- 看二手电车或保费报价时，知道该多问一句什么：问电池检测依据哪套规范、问维修经济性按谁的口径

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>电池健康度按什么标准测</span><span class="mk-line" style="width:40%"></span></div><div class="mk-row"><span>保费报价对应哪些维修口径</span><span class="mk-line" style="width:46%"></span></div></div>
```

**什么时候不用**

- 不要拿「保养便宜」直接推出「用车总成本一定低」：保险与折旧可能反向抵消

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>保养省了</span><span class="mk-tag red">所以总成本必低</span></div><div class="mk-row between"><span class="mk-tag gray">换问法</span><span class="mk-tag gray">四本账合起来算</span></div></div>
```

- 不要把本条当消费决策指南：本条讲产业链下游的结构与机理，不回答「该买谁、该买哪类车」

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">电车划算还是油车划算</span><span>本条不回答</span></div><div class="mk-row between"><span class="mk-tag gray">它回答的是</span><span class="mk-tag gray">账本结构怎么变了</span></div></div>
```

### 容易混淆

- vs **售后服务**：售后是用户视角的说法，指车主享受的保养维修服务；后市场是产业视角的概念，指车交付之后围绕整车发生的全部生意——售后（维保与配件）只是其中一块，保险、二手车、充换电运营都在后市场里，却不在「售后服务」里。
- vs **保值率**：残值是某一辆车在某个时点的估值，一辆车一个数；保值率是跨车型、跨时间的相对水平（比如「三年还剩几成车价」），用来横向比较。二手车商报的是残值，排行榜比的是保值率。
- vs **质保**：质保是厂家对三电等系统的承诺——规定期限内非人为损坏由厂家负责修；保险是向保险公司转移事故风险——出了意外由保险赔。两者都「兜底」，兜的是不同的坑：质保管「自己坏」，保险管「撞了碰」，而「故障还是事故」的定性交界正是定损时最容易扯皮的地方，三电质保分工见 [[three-electric-division]]。

### 选择题

同一款车有燃油与纯电两个版本，价格接近。下面哪个说法符合本条的口径？

- A. 纯电版保养便宜，所以它的用车总成本一定更低
- B. 保费高低由保险公司自行决定，与车辆的维修成本没有关系
- C. 纯电版常规保养的换件项目变少，但事故维修的单次上限可能更高，保费会跟着维修账单走，总成本要四本账合着算

答案: C

解析: 「保养便宜」讲的是常规换件科目减少（机油、火花塞等随发动机退场），「保费偏贵」讲的是事故维修上限抬高（一体化压铸件与电池包「修不修只能换」、传感器集成件连带更换）推高赔付预期——两者不矛盾，是同一本账的不同页。行业口径下新能源车险车均风险成本约为燃油车的 2.2 倍、保费约为 1.7 倍（中国精算师协会，2026 年 4 月报道口径），总成本必须把保养、保险、折旧、补能合起来看，不能只取一项下结论。

### 告诉 AI

请介绍新能源汽车后市场时，按「维修保养、保险、二手车、充换电运营」四个板块展开，并区分电动化带来的减项（发动机换件保养退场）与增项（电池检测、高压检修、传感器标定）；解释保费时请把「维修成本抬高单次赔付上限」这条因果链讲清，不要用「保险公司故意涨价」这类说法；引用保费规模、承保亏损、二手车交易量、换电站数量等数据时注明出处、统计年份与口径；不要给出「买电车还是油车划算」的消费结论，只讲机理与量级；查不到权威出处的直接写「未公开」。

### 接下来学什么

- [[battery-cell]] —— 下一主题「动力电池」的第一条：电芯，从这里开始
- [[charging-thermal]] —— 延伸：充换电运营背后的补能技术体系

### 来源

- 人民日报《新能源车险示范条款发布》（2021-12-16；《新能源汽车商业保险专属条款（试行）》于 2021-12-14 由中国保险行业协会发布：三电系统纳入车损险、覆盖行驶停放充电及作业、起火燃烧可赔、自用充电桩首次纳入车险责任）：https://paper.people.com.cn/rmrbwap/html/2021-12/16/nw.D110000renmrb_20211216_2-07.htm
- 经济参考报（中国经济网转载，2026-04-16；2025 年新能源车险承保 4358 万辆、保费收入 1900 亿元、行业承保亏损 56 亿元；车均风险成本约为燃油车 2.2 倍而保费约为 1.7 倍（中国精算师协会口径）；一体化压铸与传感器集成件推高维修成本；2025 年 1 月金融监管总局等四部门发布指导意见）：http://finance.ce.cn/insurance1/scrollnews/202604/t20260416_2907065.shtml
- 央广网转央视网报道（2026-03-24；二手新能源电池检测尚无全国统一强制性标准，现行 GB/T 44500-2024 与 2026 年 2 月发布的 GB/T 47136-2026《纯电动汽车动力蓄电池健康与安全状态评估规范》仅明确基础框架；中国汽车流通协会数据：2025 年新能源二手车交易 160 万辆、占全年二手车总交易量 7.9%）：https://news.cnr.cn/native/gd/kx/20260324/t20260324_527560937.shtml
- 证券日报（中国经济网转载，2026-05-21；中国充电联盟数据：截至 2026 年 5 月初全国换电站总量超 6000 座；换电为重资产生意、多数运营商长期承压；蔚来、宁德时代旗下时代电服、奥动新能源等运营方格局）：http://www.ce.cn/cysc/newmain/yc/jsxw/202605/t20260521_2979427.shtml
- 中国电动汽车百人会（2026-07-28；充电运营商以充电服务费为核心收入，行业服务费从 2024 年初 0.2–0.3 元/度降至 2025 年约 0.17 元/度、扣除成本后单度利润仅约 4 分钱；国家能源局：截至 2026 年 5 月底全国充电基础设施（枪）2249.7 万个）：https://www.chinaev100.com/focus/detail/2887
