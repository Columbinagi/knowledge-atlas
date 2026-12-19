## 030. NVH 岗

- id: `nvh-role`
- 分类: `c34`
- 英文名: NVH Engineer

### 你可能会说

> 「电车没有发动机轰鸣，NVH 工程师是不是要失业了？」

### 是什么

NVH 岗的基本功是模态、阶次与声学测试：把整车的噪声振动拆成可测量、可归因、可修改的对象——电动化没有让这个岗变轻松，而是换了一批题目：电机高频啸叫、电驱阶次噪声，以及掩蔽消失后暴露出来的路噪与胎噪。

### 详解

- 三件基本功是「诊断语言」：模态（结构的固有频率，避开激励频率防共振）、阶次（旋转机械噪声随转速的频谱指纹，电机的阶次结构与发动机完全不同）、声学测试（半消声室、传声器阵列、人工头双耳录音）。车内任何一条「异响、发闷、啸叫」的抱怨，都要先翻译成这三件的语言——定位到频率、路径与部件——才谈得上修改。
- 新题目的机理：电机高频啸叫来自电磁力波（开关频率与槽极配合决定的力阶次），频率落在人耳最敏感的区间、又窄又尖；同时发动机的宽频噪声原本是天然的「掩蔽」，把它拿掉之后，过去听不见的路噪、胎噪、风噪细节全部暴露——「更安静」反而抬高了评价门槛（整车账见 [[vehicle-nvh]]）。
- 产出物三件：NVH 目标书（整车级目标拆到系统级：电驱噪声限值、路噪目标、关门声品质）、测试报告（整车四工况、台架阶次谱、传递路径分析）、整改方案与验证。目标书是把「听起来舒服」翻译成分贝与限值的那份文件——它同时约束电机设计、悬架调校与车身密封三条线。
- 与相邻岗位的界面：向电机本体岗反馈电磁力波问题（[[motor-design-role]]）、向底盘岗要悬架与衬套的传递路径数据、与调校岗共享主观评价的语言（[[chassis-tuning]]）；车外噪声法规（加速行驶限值）是底线约束，与车内声品质分属两套口径。
- 边界: 电机本体的 NVH 指标口径归 [[motor-evaluation]]、减速器齿轮啸叫的对策归 [[reducer]]、整车 NVH 的技术账（源、路径、隔吸消）归 [[vehicle-nvh]]；本条讲岗位本身的工具、产出物与协作关系。

### 先知道

- 整车 NVH（见 [[vehicle-nvh]]）
- 车用电机评价指标（见 [[motor-evaluation]]）

### 别名

NVH 工程师、噪声振动工程师、声学工程师

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：NVH 岗的三段工作自左向右——测试（阶次谱确认部件、模态对表、消声室录音）、分析（传递路径归因，分清空气路径与结构路径）、优化（改源头、断路径、调开模态）；箭头表示先测、再归因、后整改，下方灰带各写该段的具体手段。"><defs><marker id="mk-b9g2-030-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-b9g2-030-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-b9g2-030-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-b9g2-030-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-b9g2-030-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-b9g2-030-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="8" y="131" width="384" height="52" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="14" y="42" width="116" height="84" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="72" y="88.55" text-anchor="middle" fill="var(--text-2)">测试</text><rect x="142" y="42" width="116" height="84" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="88.55" text-anchor="middle" fill="var(--text-2)">分析</text><rect x="270" y="42" width="116" height="84" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="328" y="88.55" text-anchor="middle" fill="var(--text-2)">优化</text><line x1="131" y1="84" x2="141" y2="84" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b9g2-030-b)"/><line x1="259" y1="84" x2="269" y2="84" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b9g2-030-b)"/><line x1="72" y1="127" x2="72" y2="147" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="3 3"/><text x="72" y="161" font-size="12" text-anchor="middle" fill="var(--text-2)">阶次 · 模态</text><line x1="200" y1="127" x2="200" y2="147" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="3 3"/><text x="200" y="161" font-size="12" text-anchor="middle" fill="var(--text-2)">传递路径</text><line x1="328" y1="127" x2="328" y2="147" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="3 3"/><text x="328" y="161" font-size="12" text-anchor="middle" fill="var(--text-2)">改源 · 断路径 · 调模态</text></g></svg>
```

### 一句话

NVH 岗的基本功是模态、阶次与声学测试——它把「听起来不舒服」翻译成频率、路径与部件的语言；电动化带来的不是失业而是换题：电机高频啸叫落进人耳敏感区、发动机的宽频掩蔽消失让路噪胎噪全部暴露——车更安静了，NVH 的账反而更难算了。

### 演示注解


图注：流程视图——先测试、再归因、后整改，NVH 岗的三段。

示意图：只画从测量到整改的三段主干——测试、分析、优化，箭头表示先测、再归因、后整改。旧图里的频谱对比挪到这里：油车有发动机的宽频噪声当「背景毯」，掩蔽掉一部分路噪与胎噪；电车背景毯变薄，电机啸叫的窄带尖峰裸露在人耳敏感区，路噪、胎噪、风噪的细节同时凸显——所以「更安静」反而抬高了评价门槛，电车的目标不是「分贝更低」一条线，而是「音调不扎耳、背景干净」的多条线。三段各管什么：测试段用阶次谱确认是哪个旋转部件、用模态对表查共振、在半消声室用传声器阵列与人工头录音；分析段用传递路径分析分清空气路径与结构路径；优化段按「改源头、断路径、调开模态」三选一（电机电磁力波、减速器齿轮修形、悬置隔振、隔吸材料）。产出物三件：NVH 目标书（整车级目标拆到系统级与零件级限值）、测试报告（整车四工况、台架阶次谱、传递路径分析）、整改方案与验证。车外噪声法规（加速行驶限值）是底线，与车内声品质分属两套口径。

频谱示意为形态化画法（宽频掩蔽与高频尖峰的对比），不对应具体车型实测数据；三件基本功与产出物的分法是岗位典型概括，企业内目标体系与测试项目各异。噪声法规口径以现行国家标准为准。

### 主线位置

当前: 3

标题: 它在「岗位与能力地图」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 先看组织 —— 整车厂、供应商与新势力怎么分
2. 电机怎么设计 —— 本体设计岗与系统集成岗
3. 专项技术岗 —— 热管理、NVH 与电控软件
4. 验证与流程岗 —— 试验、项目管理与质量
5. 对照自己 —— 能力项与自评口径
6. 怎么进来 —— 转岗路径与能力迁移

### 正文分点

#### 「诊断语言」如何工作

一条典型的客户抱怨——「时速 80 公里车内发闷」——的处理路径：路试复现并录音（声学测试）→ 频谱分析找到特征频率（若某频率随车速线性上升，说明来自旋转部件的阶次）→ 传递路径分析判断它是从悬置进来的还是从空气传进来的（路径）→ 与该频率对应的结构模态对表（是不是共振）→ 修改源头、切断路径或调开模态。三件基本功在每一步各司其职——这套流程也是 NVH 岗与纯仿真岗的区别：它必须会测、会归因，而不只会算。

#### 掩蔽消失为什么抬高门槛

发动机噪声是宽频的「背景毯」，把路噪、胎噪、风噪与电气噪声都盖住了一部分；电车的背景毯薄了，于是两件事同时发生：一是原本不显眼的声音变得扎耳（路噪、胎噪、空调与泵阀噪声）；二是电机啸叫这类又窄又尖的音调在人耳敏感区无所遁形——人耳对窄带音调的容忍度远低于宽带噪声。所以电车的 NVH 目标不是「分贝更低」一条线，而是「音调不扎耳、背景要干净」的多条线——评价门槛反而更高。

#### 目标书：从「舒服」到限值

NVH 目标书是本岗最重要的交付物：把主观的「舒服」拆成客观限值——整车级（车内语音清晰度、典型工况声压级）、系统级（电驱总成阶次噪声限值、关门声品质）、零件级（电机电磁力波幅值、泵阀与压缩机噪声）。目标定了，电机设计、悬架调校、车身密封三条线各自往回分解自己的余量——NVH 岗在三条线之间当「裁判」，与热管理岗（[[thermal-role]]）的横向贯穿结构类似。

#### 阶次算例与可听度判据

把「啸叫」变成可判的数，靠的是阶次与频率的换算：对一台 48 槽的永磁同步电机，齿谐波（齿槽引起的阶次分量）的最低阶次为 48 阶，最高转速 16000 r/min 时对应频率 = 16000 ÷ 60 × 48 = 12.8 kHz，压在人耳敏感区的上沿（2–5 kHz 更敏感，12.8 kHz 已接近多数成年人的听阈边缘）——这也解释了为什么同一台电机常在低转速区间被抱怨：转速降到 4000 r/min 时 48 阶落到 3.2 kHz，音调更「扎耳」。车外噪声的底线约束是 GB 1495-2002《汽车加速行驶车外噪声限值及测量方法》，它按车型类别与实施阶段分级规定加速行驶噪声限值（具体限值以标准正文为准）；车外达标不等于车内好听，车内看的是某个阶次在频谱上高出背景多少。

一个可现场复现的失效：60–80 km/h 匀速时车内出现 24 阶轰鸣（示意算例，非某一车型实测），判据是该阶次声压级比相邻阶次高 8 dB(A) 以上、且主观评价为「明显可听、发闷」——处置顺序是先做传递路径分析、分清是悬置路径还是空气路径，再决定改减速器齿轮修形还是加悬置隔振；预防是在目标书里把阶次限值写进减速器与悬置的零件规格，而不是等整车出来再治。

### 使用场景

**什么时候用**

- 读电车评测里的「安静」结论时，用它拆解：分贝低不等于好听——窄带啸叫与音调刺耳度是另一条线

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>看「安静」评测</span><span class="mk-tag blue">分贝与音调分开看</span></div><div class="mk-row between"><span class="mk-tag gray">宽带噪声好压</span><span class="mk-tag gray">窄带音调难治</span></div></div>
```

- 理解「电车 NVH 难在哪」时，用掩蔽消失解释：不是电车噪声大，是盖住噪声的背景毯变薄了

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>电车 NVH 难点</span><span class="mk-tag blue">掩蔽消失</span></div><div class="mk-row between"><span class="mk-tag gray">背景毯变薄</span><span class="mk-tag gray">细节全暴露</span></div></div>
```

**什么时候不用**

- 不要把 NVH 岗当成「加隔音棉的岗」：隔、吸、消只是手段，归因（频率、路径、部件）才是基本功——没有归因的整改是撞运气

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">NVH = 加隔音棉</span><span>归因先于整改</span></div><div class="mk-row between"><span class="mk-tag gray">先测频率与路径</span><span class="mk-tag gray">再选手段</span></div></div>
```

- 不要用车外噪声达标推车内安静：车外加速噪声限值（法规）与车内声品质是两套口径——法规是底线、声品质是产品力

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">车外达标 = 车内安静</span><span>两套口径两回事</span></div><div class="mk-row between"><span class="mk-tag gray">法规是底线</span><span class="mk-tag gray">声品质是产品力</span></div></div>
```

### 容易混淆

- vs **NVH 岗与整车 NVH（技术主题）**：[[vehicle-nvh]] 讲噪声振动的技术账（源、路径、治理），本条讲拿着这本账干活的岗位。
- vs **模态与阶次**：模态是结构的固有属性（它自己爱怎么振），阶次是激励的频率指纹（转起来怎么振）——共振就是两者撞车，治理要么改结构、要么改激励。
- vs **声压级与声品质**：分贝是能量口径、声品质是主观感受口径——分贝低而音调扎耳的车仍会被抱怨。

### 选择题

某电车被抱怨「低速跟车时有一段「呜」的啸叫，随车速升高音调变尖」。按本条的诊断语言，这个现象最像什么？

- A. 旋转部件的阶次噪声：频率随转速（车速）线性上升——先查电驱与减速器的阶次谱，再对结构模态与传递路径
- B. 一定是悬架衬套老化，换衬套即可
- C. 一定是隔音棉不够，加隔音棉即可

答案: A

解析: 「随车速线性变尖」是阶次噪声的典型指纹——旋转部件（电机、减速器齿轮）的激励频率与转速成正比；诊断语言的第一步是把它放进阶次谱确认部件，再用传递路径分析与模态对表定位。B 与 C 都是「跳过归因直接整改」——没定位到频率与路径就动手，是 NVH 整改里最贵的撞运气。

### 告诉 AI

请把「NVH 岗」讲成「基本功 + 换题」：基本功三件——模态（结构固有频率，防共振）、阶次（旋转部件的频谱指纹）、声学测试（消声室、阵列与人工头），合起来是把抱怨翻译成「频率、路径、部件」的诊断语言；电动化换的题——电机高频啸叫（电磁力波，窄带、落人耳敏感区）与掩蔽消失（发动机宽频背景毯没了，路噪胎噪风噪全暴露），所以电车的目标是「分贝 + 音调 + 声品质」多条线。产出物：NVH 目标书（整车拆到系统与零件限值）、测试报告、整改验证。车外噪声法规是底线，与车内声品质是两套口径。边界：整车技术账归 795 vehicle-nvh，电机本体口径归 210 motor-evaluation，齿轮啸叫归 190 reducer，主观评价语言与 790 chassis-tuning 共享。

### 接下来学什么

- [[controls-software-role]] —— 主线下一条：电控软件岗——需求怎么变成跑在控制器里的代码
- [[vehicle-nvh]] —— 回看：掩蔽消失与高频啸叫的整车技术账
- [[chassis-tuning]] —— 呼应：主观评价语言的另一个使用者

### 来源

- 国家标准全文公开系统检索页：GB 1495-2002《汽车加速行驶车外噪声限值及测量方法》（现行强制性国标；车外噪声的法规底线口径，与车内声品质分属两套体系）：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=1495
