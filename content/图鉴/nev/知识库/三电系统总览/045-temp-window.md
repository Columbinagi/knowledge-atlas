## 045. 三电的温度窗口

- id: `temp-window`
- 分类: `c13`
- 英文名: Thermal Windows

### 你可能会说

> 冬天续航打七折、夏天跑高速动力变肉——电池、电机、电控是不是各怕各的温度？谁的红线最低？

### 是什么

三电的温度窗口指电池、电机绕组与功率器件各自能舒服工作的温度范围：电池的窗口最窄、怕冷也怕热，电机与功率器件红线高一截但超温会折寿、降功率——三套窗口还互相抢冷抢热，热管理因此被称为三电之外的「隐形第四件」。本条只讲约束本身；热管理怎么满足约束，归「补能与热管理」主题。

### 详解

- 电池的窗口最窄：最优区以室温为中心（实验研究对高比能三元电池给出过 30–35℃ 的最优口径；行业常见口径约 15–35℃，各家与文献不一），充电边界则普遍收得更紧、多在 0–45℃ 一带。低温下电解液变黏、离子跑不动，充电时负极表面会析出金属锂（析锂），不可逆还可能长枝晶；高温下副反应加速、寿命衰减加快——冷热两侧各有一道悬崖。
- 电机耐热得多，红线由绕组绝缘的耐热等级决定：国标耐热分级里 F 级对应 155℃、H 级对应 180℃（推荐最高连续使用温度），车用驱动电机常用 F/H 级。但耐热不等于不怕热——绕组温度升高铜阻变大、损耗增大、效率下降，超温运行还会让绝缘寿命加速折损。
- 功率器件（IGBT/SiC）的红线在结温：主流产品手册标称上限约 175℃ 量级，工程上持续工作结温常按 150℃ 左右设计；散热能力直接决定它峰值之后能持续输出多少功率——「峰值看电磁、持续看散热」在这里同样成立。
- 三套窗口互相牵制：冬天电池要保温预热、座舱要采暖、充电前要先加热，抢的是热量；夏天电池要散热、座舱要制冷、功率器件要散热，抢的是冷量。一条热管理回路要同时伺候几方，所以热管理被称为三电之外的「隐形第四件」。
- 落到体验上就是两个高频现象：冬天续航打折（低温活性下降、采暖能耗、回收受限三笔账叠加）、夏天高速动力变肉（过温降功率保护）。两者都是温度约束在起作用，不是车「坏了」。

### 先知道

- 三电系统总览（见 [[three-electric]]）
- 油冷电机（见 [[oil-cooled-motor]]）

### 别名

温度窗口、热窗口、三电热约束、工作温度区间

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="曲线视图：0 至 200 摄氏度的温度轴上画三条窗口——电池允许 0 至 45 摄氏度、舒适区约 15 至 35 摄氏度；电机绕组以 F 级 155 摄氏度、H 级 180 摄氏度为红线；功率器件持续结温约 150 摄氏度、最高约 175 摄氏度。三套窗口宽度不同，电池最窄。"><defs><marker id="mk-temp-window-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-temp-window-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-temp-window-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-temp-window-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-temp-window-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-temp-window-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="100" y1="178" x2="388" y2="178" stroke="var(--text-3)" stroke-width="1.4" marker-end="url(#mk-temp-window-t3)"/><text x="100" y="194" font-size="12" text-anchor="middle" fill="var(--text-3)">0</text><text x="171" y="194" font-size="12" text-anchor="middle" fill="var(--text-3)">50</text><text x="242" y="194" font-size="12" text-anchor="middle" fill="var(--text-3)">100</text><text x="313" y="194" font-size="12" text-anchor="middle" fill="var(--text-3)">150</text><text x="384" y="194" font-size="12" text-anchor="end" fill="var(--text-3)">200</text><text x="390" y="168" font-size="12" text-anchor="end" fill="var(--text-3)">℃</text><rect x="100" y="44" width="63.9" height="20" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="121.3" y="44" width="28.4" height="20" fill="var(--brand)"/><text x="94" y="58" text-anchor="end" fill="var(--text-2)">电池</text><rect x="100" y="84" width="255.6" height="20" fill="var(--gray-5)"/><line x1="320.1" y1="80" x2="320.1" y2="108" stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="355.6" y1="62" x2="355.6" y2="108" stroke="var(--red)" stroke-width="1.6"/><text x="94" y="98" text-anchor="end" fill="var(--text-2)">电机绕组</text><text x="320.1" y="74" font-size="12" text-anchor="middle" fill="var(--orange)">F 级 155</text><text x="355.6" y="56" font-size="12" text-anchor="middle" fill="var(--red)">H 级 180</text><rect x="100" y="124" width="248.5" height="20" fill="var(--gray-5)"/><line x1="313" y1="120" x2="313" y2="148" stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="348.5" y1="120" x2="348.5" y2="148" stroke="var(--red)" stroke-width="1.6"/><text x="94" y="138" text-anchor="end" fill="var(--text-2)">功率器件</text><text x="313" y="114" font-size="12" text-anchor="middle" fill="var(--orange)">150</text><text x="348.5" y="114" font-size="12" text-anchor="middle" fill="var(--red)">175</text><line x1="150" y1="58" x2="166" y2="58" stroke="var(--text-3)" stroke-width="1"/><text x="170" y="62" font-size="12" fill="var(--text-3)">15–35℃ 舒适</text></g></svg>
```

### 一句话

电池的窗口最窄、冷热两侧都有悬崖，电机与功率器件红线高一截但耐热不等于高效——三套窗口还互相抢冷抢热，这就是热管理被叫作「隐形第四件」的原因。

### 演示注解


图注：曲线视图——电池窗口最窄，电机与功率器件红线更高。

示意图：三条窗口按同一线性温度刻度绘制，各区间为行业标准与主流厂商产品手册的常见口径示意，不代表任何具体车型的设定——每款车的充电边界、降功率阈值由厂家控制策略决定。灰条只画到各自红线，低端不设硬下界；低温侧症状为充电受限、回收降级、可用容量缩水，高温侧为降功率保护、副反应加速、绝缘加速老化；窗口最窄的是电池，一条热管理回路要同时伺候三方，冬天抢热、夏天抢冷。

### 主线位置

当前: 5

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

#### 电池：窗口最窄，冷热两侧各有一道悬崖

先说口径。电池的最优温度区以室温为中心，但没有唯一标准值：北京工业大学 2020 年发表的高比能三元电池（LG 21700）实验给出 30–35℃ 充放电最优；行业常见口径约 15–35℃（截至 2026 年核对，各家与文献不一，只作量级参考）。充电边界则普遍收得更紧——多数产品手册把充电温度范围设在 0–45℃ 一带（上述实验所用电池的规格口径同为 0–45℃），而放电的温度下限要宽得多。能放电的温度不等于能充电的温度，这是电池窗口的第一条纪律。

低温那道悬崖的机理是一条完整的链：温度一低，电解液黏度上升、离子电导率下降，负极表面的去溶剂化与界面内扩散都变慢，电极极化随之急剧增大；充电时石墨负极的电势会跌破 0 V（相对锂参比电极），锂离子不再嵌进石墨层，而是直接在负极表面析出金属锂——这就是析锂。清华大学团队 2024 年的综述给出的正是这条链。析锂的后果有两层：一部分锂变成「死锂」，容量永久缩水；析出的锂还可能长成枝晶，埋下内短路隐患。所以低温下车辆会限制快充、也限制动能回收的力度——回收对电池来说就是充电，限它同样是保命。

高温那道悬崖慢一点，但方向一致：副反应加速、界面膜持续增厚，老化随之加快。还是上述北工大实验的结论——低温老化因锂沉积而「容量衰减与内阻增长剧烈升高」，温度过高同样会促进副反应。所以电池的热管理两头都要管：既要会加热，也要会散热。

#### 电机与功率器件：红线高一截，但耐热不等于高效

电机的红线由绕组绝缘的耐热等级决定。GB/T 11021（等同采用国际标准 IEC 60085）把绝缘系统的耐热分成 Y/A/E/B/F/H/C 级，推荐最高连续使用温度逐级抬升，其中 F 级对应 155℃、H 级对应 180℃，车用驱动电机常用 F/H 级。行业还有一条常被引用的经验规律：超温运行时温度每高约 10℃，绝缘寿命大约折半（经验近似，随材料体系而异）。油冷等冷却手段的意义正在于此——把绕组端部等热点的温度压在红线之下，持续功率才撑得住。

但红线高不等于可以随便用。绕组温度升高，铜的电阻随之增大，铜损上升、效率下降；永磁体也怕高温退磁。「电机耐热 ≠ 不怕热」说的就是这层：它能扛住一百五六十摄氏度不坏，但那时候它又费电、又折寿。

功率器件的红线在结温。Wolfspeed 现行 SiC 模块产品手册标称最高结温 175℃，东芝 2026 年 9 月发布的工业级 SiC 模块同样按 175℃ 沟道温度额定设计；而工程上的持续工作结温常按 150℃ 左右取值——上限是「不许碰」，设计值才是「日常住」。控制器散热做得好不好，直接决定峰值之后还能持续输出多少：散热能力就是持续功率的天花板。

#### 三套窗口互相牵制：热管理成了「隐形第四件」

冬天的场景是抢热：电池想保温、充电前想预热（先加热到允许充电的温度再插枪）、座舱想采暖——三处都在要热，而电驱动几乎没有废热可白捡，只能靠电加热或热泵去「搬」热。夏天的场景是抢冷：电池想散热、座舱想制冷、功率器件想散热——三处都在要冷，共享的冷量要排优先级，回路里的阀与泵要会调度。

于是热管理成了三电之外实际上的「第四件」：热泵、脉冲预热、油冷回路、多通阀……这些方案都是来满足本条讲的约束的。完整方案在 [[charging-thermal|补能与热管理]] 主题展开，本条只负责把窗口与牵制画清楚。

#### 冬季续航的三笔账与高温降功率链

冬天打折拆开是三笔账：其一，电池低温活性下降，可用容量与功率缩水；其二，座舱采暖能耗——燃油车把发动机废热白送给乘员，电车必须自己造热；其三，低温回收受限，把动能收回来的机会变少。三笔各有口径，混在一起就成了宣传里那句「冬季续航 X 折」。

口径可以看 AAA 的台架实测：2026 年 5 月发布的复测显示，环境约 −7℃、开暖风时纯电车续航平均缩水 39%（2019 年同口径测试为 41%）；而同一温度关掉暖风，2019 年口径只缩水约 12%——大头在采暖，不在电池。高温侧的账轻得多：约 35℃ 下续航平均缩水 8.5%。所以「冬季续航 X 折」必须交代温度与工况（开没开暖风、什么测试循环），否则数字没法比。

夏天「动力变肉」的机理是降功率链：电池、电机或功率器件任一过温，控制系统就把放电功率降额，动力输出随之受限。它是保护逻辑——短期牺牲动力，换长期寿命与安全。跑高速遇上的「肉」，多数是这条链在起作用。

### 使用场景

**什么时候用**

- 看到冬季或夏季的续航、动力宣传时，用它把「打折」「变肉」拆到具体账户上，再核对温度与工况

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>冬季续航 7 折</span><span class="mk-tag blue">先问工况</span></div><div class="mk-row between"><span>拆三笔账</span><span class="mk-tag gray">电池缩水 + 采暖 + 回收受限</span></div><div class="mk-row between"><span>再问温度</span><span class="mk-tag orange">−7℃？暖风开了没？</span></div></div>
```

- 比较两台车的动力数据时，把「持续功率背后的散热与温度红线」列为必核项

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>峰值 300 kW</span><span class="mk-tag blue">不问持续没意义</span></div><div class="mk-row between"><span>绕组红线</span><span class="mk-tag gray">F 155 / H 180 ℃</span></div><div class="mk-row between"><span>结温红线</span><span class="mk-tag gray">≈175 ℃</span></div></div>
```

**什么时候不用**

- 不要把冬天掉续航当成电池坏了：低温活性下降多为暂时性的，温度回升即恢复

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>冬季续航缩水</span><span class="mk-tag red">＝电池衰减</span></div><div class="mk-row between"><span class="mk-tag gray">实际多为</span><span class="mk-tag gray">暂时性低温性能下降</span></div></div>
```

- 不要拿不同温度、不同工况下的续航或功率数字直接比大小

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>25℃ 续航 vs −7℃ 续航</span><span class="mk-tag red">直接相除</span></div><div class="mk-row between"><span class="mk-tag gray">先对齐口径</span><span class="mk-tag gray">温度 · 暖风 · 测试循环</span></div></div>
```

### 容易混淆

- vs **热管理**：本条讲的是约束本身——三套窗口在哪、怎么互相牵制；热管理讲的是怎么满足约束（热泵、预热、回路设计）。一个是题目，一个是答题，答题归「补能与热管理」主题。
- vs **油冷电机**：油冷是电机侧热约束的一种解法，属于方案层；本条把电池、电机、功率器件的窗口放在一起讲约束层。先知道约束是什么，才看得懂方案在解什么。
- vs **热失控**：热失控是温度突破安全阈值后触发的连锁放热事故，属于安全事件；温度窗口是正常运行范围，出窗的先兆通常是限充电、降功率，离热失控还隔着一整套保护。把窗口管好，正是为了让温度永远够不着那条线。

### 选择题

同为冬季实测，一家媒体测得「约 −7℃ 开暖风续航打六折」，另一家测得「冬季续航只打九折」。下面哪个说法是对的？

- A. 两个数字必有一个是错的，冬季续航损失应有一个唯一的标准值
- B. 两个数字可以都对：低温活性下降、采暖能耗、回收受限三笔账叠加的幅度取决于温度、暖风与测试工况，报数必须交代口径
- C. 打六折说明那辆车的电池已经永久衰减，打九折的那辆电池是新的

答案: B

解析: AAA 同一套台架方法下，约 −7℃ 开暖风续航缩水约 39%–41%，关暖风只缩水约 12%——光是暖风这一项就能拉开三成差距。温度、工况、车型不同，数字自然不同；「冬季续航 X 折」没有唯一标准值，比数字之前先对齐口径。

### 告诉 AI

请解释三电的温度窗口时，分清三个对象的约束：电池（低温析锂与高温加速老化的机理，低温充电边界明显窄于放电边界）、电机绕组（绝缘耐热等级决定红线）、功率器件（结温上限与散热决定持续功率）。凡引用电池最优温度区间、续航衰减百分比、结温或绝缘温度数字，请注明温度条件、工况（如暖风开关）、来源与年份；区分「暂时性低温性能下降」与「永久性容量衰减」；查不到权威出处的直接写「未公开」，不要用行业平均值补位。

### 接下来学什么

- [[lv-system]] —— 下一站：高压之外的另一半——低压电气系统
- [[charging-thermal]] —— 预告：约束怎么被满足，热管理的完整方案在那个主题

### 来源

- 低温析锂的形成机制（《电解液改善锂离子电池低温析锂研究进展》，清华大学、北京理工大学、中国一汽等，《储能科学与技术》2024 年低温电池专刊；0℃ 及以下充电电极极化急剧增大导致析锂、石墨负极电势跌破 0 V 的机理）：https://www.qianggroup.com/wp/wp-content/uploads/2024/10/A%20review%20of%20electrolyte%20reducing%20lithium%20plating%20in%20low-temperature%20lithium-ion%20batteries.pdf
- 动力锂离子电池老化速率影响因素的实验研究（北京工业大学学报 2020 年第 46 卷第 11 期；高比能三元电池 30–35℃ 充放电最优、工作温度规格 0–45℃、低温老化因锂沉积而容量衰减与内阻增长剧烈）：https://journal.bjut.edu.cn/bjgydxxb/article/doi/10.11936/bjutxb2019040020
- AAA 研究报告《Temperature Effects on Electric and Hybrid Vehicle Efficiency》（2026 年 5 月发布；约 −7℃（20℉）开暖风纯电续航平均缩水 39.0%、2019 年同口径为 41%、关暖风约 12%，约 35℃（95℉）缩水 8.5%）：https://www.ace.aaa.com/content/dam/ace/pdf/Research-Report-EV-vs-Hybrid-Efficiency-17-Apr-26.pdf
- 电气绝缘耐热分级（GB/T 11021—2014《电气绝缘 耐热性和表示方法》，等同采用 IEC 60085:2007；标准表 1 中 F 级对应 155℃、H 级对应 180℃）：https://img.antpedia.com/standard/files/pdfs_ora/CN-GB/ece/GB_T%2011021-2014_8290.pdf
- SiC 功率模块最高结温 175℃ 标称（Wolfspeed 官方产品页 CAB525F12XM3，1200 V SiC 功率模块，2025 年版数据手册口径）：https://www.wolfspeed.com/products/power/sic-power-modules/xm3-power-module-family/cab525f12xm3/
