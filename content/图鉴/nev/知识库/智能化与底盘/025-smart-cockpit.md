## 025. 智能座舱

- id: `smart-cockpit`
- 分类: `c30`
- 英文名: Smart Cockpit

### 你可能会说

> 「买电车最直观的感受就是屏多、语音灵——但为什么座舱芯片和智驾芯片是两套？屏再大、算力再高，跟开车安全有什么关系？」

### 是什么

智能座舱（Smart Cockpit）是车里用户最可感知的一块：仪表屏、中控屏、语音助手、HUD（抬头显示）、驾驶员监测（DMS）与车载应用都挂在它下面，由一颗座舱 SoC（系统级芯片）驱动（主流路线如高通骁龙 8155 到 8295，2023 年起大规模量产上车；新一代舱驾一体芯片 8775 于 2025 年起量产部署）。它与智驾 SoC 是两套独立的算力——因为两者的安全等级、失效后果与迭代节奏完全不同：导航卡顿重启是体验问题，辅助驾驶误判是安全问题。

### 详解

- 座舱的功能面可以拆成三层：显示层（仪表屏、中控屏、副驾屏、HUD——把车速、导航、娱乐铺在车里）、交互层（语音助手是当下效率最高的一条：可见即可说、连续对话、多音区分区拾音，离线命令词保证无网可用）、感知层（DMS 用红外摄像头盯驾驶员的视线与疲劳，既是「你在不在开」的合规证据，也是提醒的依据）。这三层都跑在座舱 SoC 上。
- 座舱 SoC 的军备竞赛肉眼可见：高通骁龙 8295（2021 年发布、全球首款 5nm 车规 SoC，AI 算力 30 TOPS 口径）2023 年起大规模量产上车、并下探到 15 万元级车型；它的定位是「通用型座舱芯片」——多屏渲染、音视频、大模型多模态交互都在一颗芯片上。选型时看的是 GPU 渲染、NPU（神经网络处理单元）吞吐与生态适配，而不是「算力越大越好」——屏幕布局与软件优化同样决定体验。
- 座舱算力与智驾算力分开两套，根本原因是「坏了的后果」不同：座舱属于体验域，安全等级通常在 QM 到 ASIL B 之间（功能安全等级刻度：QM 最宽、按常规质量管理开发即可，ASIL A 到 D 逐级变严；仪表涉及车速等安全信息显示，等级更高）；智驾直接控制车辆运动，要按更高等级（ASIL B 到 D）做功能安全设计与验证。后果不同，验证成本、开发流程、OTA 节奏全都不同——座舱按消费电子节奏两三年一换，智驾的安全验证周期长得多。硬把两套需求塞进一颗芯片，等于让体验迭代和安全验证互相拖累。
- 正因如此，「双芯片架构」（座舱 8295 + 智驾 Orin/征程等）在 15–25 万元级车型里非常普遍。而「舱驾一体」正在从宣传走向量产：一颗 SoC 同时跑座舱与辅助驾驶（如高通 SA8775P，2023 年发布、2025 年起随 Tier 1（一级供应商）方案量产部署，约 72 TOPS 可用算力的报道口径；地平线等也推出舱驾融合芯片）。它的动机是降本与数据互通，行业把融合分成几级——从「硬件隔离、只做功能联动」到「单芯片虚拟化、算力共享」——截至 2026 年主流仍是分开两套，一体方案处于起步放量阶段。
- 语音是电车体验里最能「用出来」的一块：它把驾驶中最不安全的「低头看屏」动作换成了说话。工程上要同时满足三点——响应快（离线命令词本地执行）、听得准（多音区麦克风阵列区分主驾与副驾）、聊得深（在线大模型处理开放问题，断网自动降级）。评估语音好不好用，看的是这几层的衔接，不是「能不能聊天」。
- HUD 与 DMS 是两个容易忽视的体验件：HUD 把时速与导航投影到视线前方，减少低头；AR-HUD 进一步把箭头「贴」到路面上。DMS 则是 L2 时代的安全底座——方向盘脱手检测、视线追踪、疲劳提醒，是辅助驾驶合规使用的技术前提（分级与监控义务见 [[adas-levels]]）。
- 边界: 车机操作系统与应用生态归 [[cockpit-os]]（765），本条讲硬件与功能面；域控制器的架构形态归 [[domain-controller]]（630）；座舱的「热舒适」那一半——制热、制冷与热泵——归 [[heat-pump]]（725）；智驾算法那条线归 [[adas-algorithm]]（755）。

### 先知道

- 辅助驾驶分级（见 [[adas-levels]]）
- 电控与电气架构（见 [[eea-system]]）

### 别名

座舱、智能座舱域、第三生活空间、舱内智能化

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：左列两路输入（语音与触控、手机与传感器）经箭头汇入中间的座舱域控 SoC，再从右列输出到仪表与 HUD、音响、座椅与空调——座舱把输入变成舱内体验的输出。"><defs><marker id="mk-smart-cockpit-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-smart-cockpit-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-smart-cockpit-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-smart-cockpit-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-smart-cockpit-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-smart-cockpit-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="50" width="92" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="62" y="77.55" text-anchor="middle" fill="var(--text-2)">语音 · 触控</text><rect x="16" y="116" width="92" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="62" y="143.55" text-anchor="middle" fill="var(--text-2)">手机 · 传感器</text><rect x="136" y="66" width="128" height="88" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="114.55" text-anchor="middle" fill="var(--on-brand)">座舱域控 SoC</text><rect x="288" y="32" width="96" height="42" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="336" y="57.55" text-anchor="middle" fill="var(--brand)">仪表 · HUD</text><rect x="288" y="89" width="96" height="42" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="336" y="114.55" text-anchor="middle" fill="var(--brand)">音响</text><rect x="288" y="146" width="96" height="42" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="336" y="171.55" text-anchor="middle" fill="var(--brand)">座椅 · 空调</text><line x1="108" y1="73" x2="136" y2="73" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-smart-cockpit-b)"/><line x1="108" y1="139" x2="136" y2="139" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-smart-cockpit-b)"/><line x1="264" y1="91" x2="288" y2="53" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-smart-cockpit-b)"/><line x1="264" y1="110" x2="288" y2="110" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-smart-cockpit-b)"/><line x1="264" y1="129" x2="288" y2="167" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-smart-cockpit-b)"/></g></svg>
```

### 一句话

智能座舱是用户最先「看见」智能化的地方——屏、语音、HUD、DMS 都挂在座舱 SoC 上；它与智驾 SoC 分开两套，是因为失效后果不同：座舱坏了是体验问题，智驾坏了是安全问题。舱驾一体正在把两套算力往一颗芯片上合，但截至 2026 年主流仍是分开。

### 演示注解


图注：流程视图——座舱域控把输入变成屏、声与舒适三类输出。

示意图的流程从左到右分三段：左列是座舱的两路输入——语音与触控（人主动操作）、手机与传感器（外部数据与舱内感知）；中间是座舱域控 SoC，显示、交互、感知三层功能都由它驱动；右列是座舱的三类输出——仪表与 HUD、音响、座椅与空调（这里画的是座舱的控制入口，制热制冷与热泵本体归热泵一条）。图上不再展开的细节补在这里：屏按位置分仪表屏、中控屏与副驾屏；HUD 把关键信息投到视线前方；DMS 摄像头朝内看驾驶员的视线与疲劳；语音靠多音区麦克风阵列分区拾音。安全等级区间（QM 到 ASIL B）是行业常见配置的概括，具体车型的等级划分以其功能安全文件为准。舱驾一体的量产节奏随时间变化较快（2025 年起首批方案部署），口径截至 2026 年 10 月；座舱与智驾分开的根本原因是失败后果不同——导航重启是体验问题，辅助驾驶误判是安全问题，双芯片（座舱 8295 + 智驾 Orin/征程）因此在 15–25 万元级车型中很普遍。TOPS 数字跨架构、跨精度（INT8 与 FP16 等不同精度格式）不可直接比较。

### 主线位置

当前: 3

标题: 它在「智能化与底盘」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 谁负责 —— 辅助驾驶分级与责任分界
2. 靠什么看、怎么想 —— 感知硬件与决策算法
3. 怎么交互 —— 智能座舱与车机生态
4. 怎么执行 —— 线控转向与线控制动
5. 悬架与底盘域 —— 软硬高低怎么调、谁在协调
6. 手感与噪声 —— 底盘调校与整车 NVH
7. 泊车闭环 —— 感知加线控最容易落地的场景

### 正文分点

#### 座舱是什么：显示、交互、感知三层

座舱的智能化围绕三层展开。显示层把信息铺开：仪表屏负责车速与告警（涉及安全信息，等级要求最高）、中控屏承载导航与设置、副驾屏与后排屏扩展娱乐，HUD 把关键信息投到视线前方。交互层解决「怎么操作」：语音是驾驶中最安全的一条通道——不用低头、不用伸手，可见即可说与连续对话把多步操作压成一句话；多音区麦克风阵列让主驾、副驾各说各的；离线命令词保证隧道与地库里照样能唤起。感知层看「人的状态」：DMS 摄像头追踪视线与疲劳，既为分心提醒负责，也是 L2 辅助驾驶合规使用的证据链一环。三层都跑在座舱 SoC 上，所以座舱芯片的选型看的是渲染、音频与 AI 算力的均衡，而不是单一参数。

#### 两套算力：后果不同，节奏不同

座舱与智驾分开两套 SoC，不是技术上做不到集成，而是两套需求天然冲突。安全等级不同：座舱多数功能属于体验域（QM 到 ASIL B），智驾直接控制车辆运动（ASIL B 到 D），验证深度完全不在一个量级。失败后果不同：导航重启，司机重新输个地址；辅助驾驶误判，没有「重启」的机会。迭代节奏不同：座舱跟着消费电子走，芯片两三年一代、应用常换常新；智驾的功能安全验证与法规适配周期长得多。把两者塞进一颗芯片，轻则让体验创新等安全验证、重则让安全论证被体验迭代反复冲击——这就是「8295 管座舱、Orin 管智驾」的双芯片方案长期流行的原因。

#### 舱驾一体：合的趋势，分级地合

舱驾一体是把座舱与辅助驾驶跑在同一颗 SoC 上：动机是省一颗芯片的成本、省一套开发的重复投入，还能让「看到什么」与「说什么」共享同一份数据（比如导航弯道与语音播报的协同）。代表方案如高通 SA8775P（Ride Flex，2023 年发布、2025 年起随 Tier 1 量产部署，报道口径约 72 TOPS 可用算力），地平线等国内芯片厂也推出舱驾融合产品。但融合不是一步到位：行业把融合分成级别——浅度是硬件仍隔离、只做功能联动；中度是单芯片虚拟化、算力按需分配；更深的形态通向中央计算（那一层的架构故事归 [[domain-controller]] 与 [[zonal-architecture]]）。截至 2026 年，市面上主流方案仍是分开两套，一体方案处于起步放量阶段——看到「舱驾一体」宣传时，值得追问一句：是哪一级的融合。

#### 语音与 HUD：把安全做进体验

座舱智能化里有两件事直接作用于安全。语音把「低头看屏」换成「开口说话」：驾驶中的一次操作，看屏要一秒以上，说话可以在手不离方向盘时完成——这是语音被视为「驾驶中第一交互」的原因。工程上的难点在分层兜底：本地命令词保证毫秒级响应与断网可用，在线大模型负责开放问答，网络与算力在两层之间动态切换。HUD（与 AR-HUD）则把「看仪表」这个动作从视线下移消除：关键信息投在视线正前方，AR 版本把转向箭头贴到真实路面上。这两件的共同点是：它们不是「堆料」，而是把认知负担从驾驶员身上卸下来——评价座舱时，「看了多少屏」不如「少看了多少屏」。

#### 工程口径：ASIL 依据、时延预算与失效判据

标准层面有两处直接相关。ISO 26262-2018《道路车辆 功能安全》（国内对应标准为 GB/T 34590-2022《道路车辆 功能安全》）给的是等级刻度：它把危害事件的严重度、暴露概率与可控性合成为 ASIL A–D，QM 表示不分配功能安全目标、按常规质量管理开发即可；上文「座舱 QM–ASIL B、智驾 ASIL B–D」的说法就来自这套分级，具体功能的等级分配以整车厂的功能安全文件与标准正文为准。GB/T 40429-2021《汽车驾驶自动化分级》规定 0–5 级驾驶自动化，其中 L2 级由系统持续执行动态驾驶任务的一部分、驾驶员必须持续监控——这就是 DMS 不能省的原因：分级把「看人」写成了系统义务，而不只是体验功能。两条标准各管一头：一条定「坏了的后果要多严」，一条定「人的监控义务从哪来」。

座舱体验的「尺寸」同样是时间。工程上通常把语音的「快」拆成两段预算：离线命令词从唤醒到执行 ≤300 ms，在线大模型首字返回 1 s 量级（约 1000 ms）；超过这个量级，驾驶员会重复唤醒、视线离开路面更久，反而不安全。显示侧同理：中控屏按 60 Hz 刷新（16.7 ms 一帧）设计动效，触控响应超过 200 ms 就会被感知为「卡」。这些是设计口径，不是某台车的实测值，会随芯片与软件优化浮动。

失效判据落在两处。语音误唤醒：安静地库里没有指令、助手却自己弹出来接话——同一停车环境、同一固件版本，1 小时内可复现 ≥3 次（按车机日志里的唤醒时间戳统计），先导出唤醒前后的多音区录音与回声消除（AEC）状态，确认是麦克风阵列通道标定还是回声消除参数的问题，再怀疑模型。座舱过热降频：夏季暴晒后同时开导航、多屏与语音，中控刷新率从 60 Hz 跌到 30 Hz 以下、触控响应超过 200 ms，判为散热余量不足；处置是查 SoC 结温与风道、调负载调度与降频曲线，而不是把算力再堆高。两条的共同点是先定位到具体模块（阵列／散热／调度），再谈换硬件。

### 使用场景

**什么时候用**

- 看车型配置表时，用它把「几块屏、多少 TOPS」翻译成「体验与安全」：屏看布局与交互、算力看口径、安全看 DMS 与等级

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>「8295 + 双 Orin」</span><span class="mk-tag blue">一套管舱 · 一套管驾</span></div><div class="mk-row between"><span class="mk-tag gray">TOPS 看口径</span><span class="mk-tag gray">体验看优化</span></div></div>
```

- 听「舱驾一体」宣传时，用它追问融合级别：硬件隔离只做联动、还是单芯片虚拟化算力共享

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>宣传「舱驾一体」</span><span class="mk-tag blue">问是哪一级</span></div><div class="mk-row between"><span class="mk-tag gray">浅度：功能联动</span><span class="mk-tag gray">深度：单芯虚拟化</span></div></div>
```

**什么时候不用**

- 不要把座舱算力当智驾能力：两套 SoC 各管各的，座舱芯片再新也不改变辅助驾驶的水平

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">座舱芯片强 = 智驾强</span><span>两套算力各管各的</span></div><div class="mk-row between"><span class="mk-tag gray">座舱看体验</span><span class="mk-tag gray">智驾看 ODD 与验证</span></div></div>
```

- 不要拿 TOPS 数字跨架构比大小：精度口径（INT8 与 FP16 等）、利用率和软件优化都影响实际表现

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">TOPS 大的一定流畅</span><span>口径与优化都有关</span></div><div class="mk-row between"><span class="mk-tag gray">渲染体验看软件</span><span class="mk-tag gray">不是单看纸面</span></div></div>
```

### 容易混淆

- vs **座舱域与智驾域**：两套 SoC、两套安全等级、两套迭代节奏——座舱管「人与车的界面」，智驾管「车与路的界面」。宣传里把它们混在一页讲时，先分清说的是哪一套。
- vs **DMS 与感知摄像头**：DMS 朝内看驾驶员（是否分心疲劳），感知摄像头朝外看路况——一个归座舱、一个归辅助驾驶，位置与用途都不同。
- vs **舱驾一体与中央计算**：舱驾一体是两域共享一颗 SoC；中央计算是整车算力进一步收敛到一台计算机（架构演进归 [[zonal-architecture]]）。前者是后者的路上一步，不是一回事。
- vs **座舱舒适与座舱智能**：座椅、空调、静谧性是座舱的「舒适」半边——热的那一半（制热制冷与热泵）归 [[heat-pump]]，本条只讲「智能」半边。

### 选择题

某车宣传「搭载最新旗舰座舱芯片，AI 算力翻倍」。从本条的框架看，下面哪种说法站得住？

- A. 座舱算力翻倍，说明它的辅助驾驶能力也翻倍
- B. 座舱芯片驱动的是屏、语音、DMS 这些体验功能；它与智驾 SoC 是两套算力、两套安全等级——辅助驾驶的能力要看智驾芯片、算法与 ODD，与座舱芯片的型号没有直接关系
- C. 座舱与智驾早晚要用同一颗芯片，所以分开两套是落后设计

答案: B

解析: B 正确：座舱与智驾是两套算力，分开的原因是失败后果与迭代节奏不同（导航重启与辅助驾驶误判不是一个量级的问题），座舱芯片的升级改善的是屏、语音与交互体验。A 把两套算力混为一谈。C 错在把趋势当对错评判——舱驾一体确是方向（2025 年起首批方案量产），但「分开」在当下是安全等级与开发节奏约束下的合理设计，不是落后。

### 告诉 AI

请把「智能座舱」讲成「三层功能面 + 两套算力」，而不是屏幕清单。功能面三层：显示（仪表/中控/副驾屏/HUD/AR-HUD）、交互（语音：离线命令词、多音区、在线大模型降级兜底）、感知（DMS 驾驶员监测，是 L2 合规使用的前提）。算力两套：座舱 SoC（主流如高通 8295，2021 年发布、首款 5nm 车规 SoC、AI 算力 30 TOPS 口径，2023 年起大规模量产并下探 15 万元级；安全等级 QM–ASIL B，消费电子迭代节奏）与智驾 SoC（ASIL B–D，验证周期长），分开的原因是失败后果不同。舱驾一体：一颗 SoC 跑两域，高通 SA8775P 2023 年发布、2025 年起量产部署（报道口径约 72 TOPS），地平线等亦有舱驾融合芯片；融合分级从功能联动到单芯片虚拟化，截至 2026 年主流仍是分开两套。引用芯片型号与算力数字时注明厂方口径与精度（INT8/FP16 不可直接比），不写投资建议、不做企业排名。边界：车机 OS 与生态归 765 cockpit-os，域控形态归 630 domain-controller，区域架构与中央计算归 635 zonal-architecture，座舱热舒适归 725 heat-pump，DMS 与分级的监控义务呼应 745 adas-levels。

### 接下来学什么

- [[cockpit-os]] —— 顺势：硬件之上，车机操作系统与应用生态怎么建
- [[adas-levels]] —— 回看：DMS 监控义务与分级框架的关系
- [[domain-controller]] —— 对照：座舱域与智驾域在整车架构里的位置

### 来源

- Wikipedia「In-vehicle infotainment」（延伸阅读：车载信息娱乐系统的组成与演进概览）：https://en.wikipedia.org/wiki/In-vehicle_infotainment
- Wikipedia「Driver monitoring system」（延伸阅读：DMS 的监测原理与法规背景）：https://en.wikipedia.org/wiki/Driver_monitoring_system
- Wikipedia「Head-up display」（延伸阅读：HUD 投显原理与车载应用）：https://en.wikipedia.org/wiki/Head-up_display
- ISO 26262-2018《道路车辆 功能安全》及国内对应标准 GB/T 34590-2022（标准文本，条款以标准正文为准）
- GB/T 40429-2021《汽车驾驶自动化分级》（标准文本，条款以标准正文为准）
