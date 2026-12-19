## 055. 能力项与自评口径

- id: `capability-self-assessment`
- 分类: `c36`
- 英文名: Capability Items & Self-Assessment

### 你可能会说

> 「岗位描述每家叫法都不一样，写得五花八门——我到底该拿什么当尺子，量出自己和这些岗位差在哪？」

### 是什么

能力项与自评口径是本主题的方法论收口：把千差万别的岗位要求拆成可对照的几类能力项（电磁与结构、热、NVH、电控软件、试验与流程），再用「做过、懂理、有证」三问逐类自评。自评的意义不在打一个总分，而在找到自己差在哪一类——差在学理、差在经历还是差在证据，决定了下一步该去补什么。

### 详解

- 能力项是从岗位描述（JD）里蒸馏出的通用语言：本主题前八条岗位卡的能力项高度收敛——电磁与结构（[[motor-design-role]]）、接口与验证（[[edrive-system-role]]）、仿真与标定（[[thermal-role]]）、模态与阶次（[[nvh-role]]）、建模与测试（[[controls-software-role]]）、台架与失效分析（[[test-validation-role]]）、节点与风险（[[project-management-role]]）、审核与批准（[[quality-supplier-role]]）——岗位名称千差万别、能力项就这几类，这是「清单因企业而异、能力项跨企业可比」的依据。JD 不能直接当尺子：颗粒度与措辞不可比、且常把「岗位当下缺什么」写成「岗位是什么」——用能力项做主尺、JD 做校验，特殊要求单列。
- 自评三问：做过吗——这一类能力有没有完整走过一遍（项目、实习或工作产出物）；懂理吗——能不能讲清为什么（学理层，本图鉴前八个主题覆盖的正是这层）；有证吗——有没有可出示的证据（报告、图纸、代码、试验数据）。三问对应「做过、懂理、有证」三档，有行为锚点、可检验，比「精通、熟悉、了解」这类自估词可靠。
- 为什么不打分：能力是向量不是标量——同一岗位在不同企业的侧重不同（供应商的电机岗偏结构与工艺、新势力偏仿真迭代速度），打总分把结构抹平；「差在哪一类」才是能指导下一步行动的答案。
- 使用路径四步：先按行业岗位地图（[[role-map]]）的「组织 × 职能」定位目标岗位 → 再按岗位卡的能力项清单逐类过三问 → 缺「懂理」回前八个主题补学理、缺「做过」与「有证」回项目与工作里补实践 → 最后把结果写成自己的能力清单，随目标岗位调整更新。
- 边界: 本条是本主题的方法论收口，不新增技术内容；学理缺口按类别回本图鉴前八个主题补；岗位细节回 805–845 各条。

### 先知道

- 行业岗位地图（见 [[role-map]]）

### 别名

能力清单、技能自评、能力对照表

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：顶部五类能力项（电磁与结构、热、NVH、电控软件、试验与流程）向下落到自评三问——做过（经历）、懂理（学理）、有证（证据）——再收口为「差在哪一类，就补哪一类」，不打分。"><defs><marker id="mk-capability-self-assessment-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-capability-self-assessment-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-capability-self-assessment-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-capability-self-assessment-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-capability-self-assessment-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-capability-self-assessment-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="20" width="368" height="54" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="42" text-anchor="middle" font-weight="600" fill="var(--on-brand)">五类能力项（从岗位卡蒸馏）</text><text x="200" y="60" font-size="12" text-anchor="middle" fill="var(--on-brand)">电磁与结构 · 热 · NVH · 电控软件 · 试验与流程</text><line x1="200" y1="74" x2="200" y2="90" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-capability-self-assessment-b)"/><rect x="16" y="92" width="112" height="50" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="72" y="121.55" text-anchor="middle" font-weight="600" fill="var(--brand)">做过（经历）</text><line x1="72" y1="142" x2="72" y2="158" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-capability-self-assessment-b)"/><rect x="144" y="92" width="112" height="50" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="200" y="121.55" text-anchor="middle" font-weight="600" fill="var(--brand)">懂理（学理）</text><line x1="200" y1="142" x2="200" y2="158" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-capability-self-assessment-b)"/><rect x="272" y="92" width="112" height="50" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="328" y="121.55" text-anchor="middle" font-weight="600" fill="var(--brand)">有证（证据）</text><line x1="328" y1="142" x2="328" y2="158" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-capability-self-assessment-b)"/><rect x="16" y="160" width="368" height="50" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="189.55" text-anchor="middle" font-weight="600" fill="var(--on-brand)">差在哪一类，就补哪一类（不打分）</text></g></svg>
```

### 一句话

能力项是把千差万别的岗位描述蒸馏成的几类通用语言——电磁与结构、热、NVH、电控软件、试验与流程；自评不靠「精通、熟悉、了解」这类自估词打分，而是逐类过「做过吗、懂理吗、有证吗」三问——意义不在得出一个总分，而在找到差在哪一类，下一步就知道去补什么。

### 演示注解


图注：流程视图——五类能力项逐类过三问，找差在哪一类。

示意图：新图为流程视图——顶部「五类能力项（从岗位卡蒸馏）」列出电磁与结构、热、NVH、电控软件、试验与流程；向下落到三问「做过（经历）／懂理（学理）／有证（证据）」；底部收口为「差在哪一类，就补哪一类（不打分）」。它只回答「怎么自评定位」，不写任何分数、档位或岗位名称清单。

旧图撤下：原图上方的标题与副题（逐类过三问／自评找差在哪一类，不打分）、每类能力项下的括注（热＝仿真与标定、NVH＝模态与阶次、电控软件＝建模与测试）、五类间的「逐类」标注、三问下的行为锚点（完整走过一遍：项目、实习或产出物／讲清为什么：学理在前八个主题／可出示：报告、图纸、代码、试验数据），以及底部「使用路径四步：定位岗位 → 逐类三问 → 缺哪补哪 → 更新清单」与「JD 做校验不做主尺：能力项跨企业可比，清单因企业而异」两条注记已从图中撤下——三问的行为锚点与缺口对应的三种性质（缺懂理／缺做过／缺有证）、四步使用路径见正文分点「三问为什么比「精通」可靠」与「缺哪类补哪类」，JD 与能力项的关系见「为什么 JD 不能直接当尺子」，档位刻度（ASPICE PAM 4.0 的 N/P/L/F 四档）见「用行业刻度给三问定档」，安全相关岗位的能力留档见「安全相关岗位：能力要留档」。

原有说明保留：五类能力项的分法是本主题八条岗位卡内容的归纳概括，不是行业通用测评工具：企业里的能力模型、职级体系与考核口径各不相同，名称与颗粒度差异不小。「做过、懂理、有证」三问是便于对照的自评框架，不构成对任何个人的职业建议，也不用于对外评分；补学理的路径以本图鉴各主题的现行内容为准。

### 主线位置

当前: 5

标题: 它在「岗位与能力地图」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 先看组织 —— 整车厂、供应商与新势力怎么分
2. 电机怎么设计 —— 本体设计岗与系统集成岗
3. 专项技术岗 —— 热管理、NVH 与电控软件
4. 验证与流程岗 —— 试验、项目管理与质量
5. 对照自己 —— 能力项与自评口径
6. 怎么进来 —— 转岗路径与能力迁移

### 正文分点

#### 为什么 JD 不能直接当尺子

岗位描述（JD）有两个先天问题。一是颗粒度与措辞不可比：同是「电机设计工程师」，有的 JD 写五条、有的写十五条，有的把「熟练使用某仿真软件」当一条能力、有的把「沟通协作」也算一项——逐条对数只会失真。二是 JD 常把「岗位当下缺什么」写成「岗位是什么」：一个岗招人时强调的东西，往往是团队此刻最缺的短板，不等于这个岗的长期全貌。所以正确用法是反过来：用能力项做主尺（跨企业可比、颗粒度统一），JD 做校验（看目标岗位的特殊侧重与当下缺口），特殊要求单列、不并进能力项清单。

#### 三问为什么比「精通」可靠

「精通、熟悉、了解」是自估词——没有行为锚点，既无法检验、也容易受自我认知偏差影响。三问把每一档落到可检验的事实上：做过吗，问的是有没有完整走过一遍（项目、实习或工作产出物），锚点是经历；懂理吗，问的是能不能讲清为什么，锚点是解释力；有证吗，问的是有没有可出示的证据（报告、图纸、代码、试验数据），锚点是产出物。三问还有递进关系：有证以做过为前提——没做过的人拿不出真证据；做得深会逼出懂理——讲不清「为什么这么设计」的经历往往浅。三问齐备的一类，才是经得起追问的能力。

#### 缺哪类补哪类

三问过完，缺口自动分出三种性质。缺「懂理」是学理问题——回本图鉴前八个主题按类别补：电磁与结构回电驱与电机、热回补能与热管理、NVH 回同名主题、软件回智能化与底盘——学理是可自学的部分，也是补起来最可控的。缺「做过」是经历问题——靠项目、实习、轮岗去攒，没有捷径。缺「有证」是整理问题——把做过的事写成报告、复盘与可出示的材料；多数人的失真在这一档：要么把「有证」当「做过」，要么反过来，做过的事烂在手里、拿不出证据。分清三种性质，补的方向才不会错。

#### 用行业刻度给三问定档

三问给出的是「有没有」的粗刻度；要判断「到什么程度」，可以借行业现成的分级口径。ASPICE PAM 4.0（汽车软件过程改进及能力评定）把过程能力分为 0–5 级，评定每个过程属性时按证据覆盖率分四档：N（未达成）0–15%、P（部分达成）>15–50%、L（大部分达成）>50–85%、F（完全达成）>85–100%。它量的是组织的过程能力、不是个人，但尺度的用法可以直接借：把每一类能力项的「做过、懂理、有证」落到这四档——只在别人带着做时完成过、拿不出材料，落在 P 以下；独立完整走过一遍、报告齐全但讲不清取舍，落在 L；能独立复现、讲得清为什么、证据经得起交叉追问，才算 F。这样自评出来的就不是「我觉得我熟」，而是一个别人能拿同一把尺复核的结论。

#### 安全相关岗位：能力要留档

对功能安全相关岗位，能力不是「自评觉得行」就算数，标准要求组织做能力管理并留下证据。ISO 26262-2018《道路车辆 功能安全》（国内对应标准为 GB/T 34590-2022 系列）要求承担安全活动的人员具备相应能力，并对培训、经历与项目参与留下记录；ASIL A 到 ASIL D 四个等级越高，对人员独立性、评审与确认措施的要求越严。落到自评上就是一句话：安全类能力项的「有证」档，指的是能被第三方翻到的记录——培训证书、项目角色说明、评审签署页，而不是口头描述。这也解释了为什么同一套三问在安全岗上要更较真：失效后果是人身伤害，能力缺口不能用「先上岗再补」来兜。

#### 自评失真的现场判据

自评失真最典型的形态是「三问全填有、材料拿不出」：简历写着做过某类试验，被追问试验大纲、判据阈值或某次异常的处置时答不上来。现场可用两个检查：一是请了解该类工作的人按同一把四档尺盲评，与自己评的相差 ≥2 档（N/P/L/F 制）即判显著失真，1 档以内算口径差、不必追；二是同一类能力换角度连问两轮（一轮问流程、一轮问某次具体异常），两轮都答不出细节就降一档。处置按「缺证据」走：把做过的项目补写成可出示的报告与复盘；补不出证据的如实按低一档计，再按「缺哪类补哪类」去攒经历——自评宁可偏低，不要偏高，因为偏高的那一档会在面试与评审现场被追问回来。

### 使用场景

**什么时候用**

- 规划学习或求职方向时，用它把「我想进新能源」变成可执行清单：先定位目标岗位，再逐类过三问，缺哪补哪

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>规划学习与求职方向</span><span class="mk-tag blue">三问找缺口</span></div><div class="mk-row between"><span class="mk-tag gray">先定位目标岗位</span><span class="mk-tag gray">缺哪类补哪类</span></div></div>
```

- 读岗位描述时，用它把 JD 语言翻译成能力项语言：主尺是能力项、JD 做校验，特殊要求单列

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>读岗位描述</span><span class="mk-tag blue">翻译成能力项语言</span></div><div class="mk-row between"><span class="mk-tag gray">能力项做主尺</span><span class="mk-tag gray">JD 做校验</span></div></div>
```

**什么时候不用**

- 不要把三问结果当对外评分使用：自评的用途是找自己的结构，对外场合应整理成事实陈述（做过什么、产出是什么）而不是等级标签

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">三问当对外评分</span><span>自评找结构不评级</span></div><div class="mk-row between"><span class="mk-tag gray">对外用事实陈述</span><span class="mk-tag gray">不贴等级标签</span></div></div>
```

- 不要用一张固定能力表评所有岗位：同一类能力的权重随岗位重排，评不同岗位要重新对表

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">一表评所有岗位</span><span>权重随岗位重排</span></div><div class="mk-row between"><span class="mk-tag gray">先定岗位再对表</span><span class="mk-tag gray">侧重各不相同</span></div></div>
```

### 容易混淆

- vs **能力项与岗位**：能力项是可迁移的本领（电磁、热、试验这类语言），岗位是组织里的位置（名称、职责与汇报关系）——岗位会变，能力项跟着人走。
- vs **懂理与做过**：懂理是解释力（讲清为什么），做过是经历（完整走过一遍）——两者不可互替，面试也分别验证：一个问原理、一个问细节。
- vs **自评与考试**：自评的目的是找结构（差在哪一类），考试的目的是测水平（过不过线）——自评不需要及格线，也不产生对外分数。

### 选择题

按本条的三问框架，以下哪种自我陈述最可信？

- A. 「我用两个项目完整做过电驱总成的 DV 试验，报告在这里——当时踩的坑是台架工况与用户分布对不上，后来改了大纲」
- B. 「我对整车试验非常精通，什么试验都做过」
- C. 「我懂试验，虽然还没做过，但书都看过了」

答案: A

解析: A 三问齐备且细节自洽——「完整做过」对应做过、「报告在这里」对应有证、「讲得出踩的坑」对应懂理，行为锚点可检验。B 是自估词、无行为锚点，无法检验也无法追问。C 只回答了第二问（懂理），第一问（做过）与第三问（有证）是空的——学理无法替代经历与产出物。

### 告诉 AI

请把「能力项与自评口径」讲成「蒸馏能力项、逐类过三问、缺哪补哪」。能力项是从岗位描述里蒸馏出的通用语言：电磁与结构、接口与验证、仿真与标定、模态与阶次、建模与测试、台架与失效分析、节点与风险、审核与批准——岗位名称千差万别、能力项就这几类，清单因企业而异、能力项跨企业可比。自评三问：做过吗（项目、实习或工作产出物）、懂理吗（学理在前八个主题）、有证吗（报告、图纸、代码、试验数据）——有行为锚点，比「精通、熟悉、了解」可靠。不打分：能力是向量不是标量，找「差在哪一类」才指导下一步。JD 不能直接当尺子：颗粒度与措辞不可比、且常把当下缺口写成岗位全貌——用能力项做主尺、JD 做校验。边界：岗位细节归 805 role-map 与 810–845 各条，学理归前八个主题，转岗路径归 855 career-transition。

### 接下来学什么

- [[career-transition]] —— 主题最后一条：能力迁移怎么算——转岗路径与常见走法
- [[role-map]] —— 回看：能力项是从哪些岗位里蒸馏出来的
- [[start-here]] —— 学理缺口回前八个主题补：整张知识地图在这里


### 来源

- Automotive SPICE PAM 4.0 官方文档（VDA QMC 发布，汽车软件过程改进及能力评定的过程评估模型）：https://vda-qmc.de/wp-content/uploads/2023/12/Automotive-SPICE-PAM-v40.pdf
- ISO 26262-2018（道路车辆功能安全，2018 年版；国内对应标准为 GB/T 34590-2022 系列，可在国家标准全文公开系统检索）：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=34590
