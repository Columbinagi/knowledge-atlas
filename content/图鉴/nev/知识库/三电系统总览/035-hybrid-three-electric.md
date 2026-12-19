## 035. 插混与增程的三电

- id: `hybrid-three-electric`
- 分类: `c12`
- 英文名: Three-Electric in PHEV & EREV

### 你可能会说

> 都说增程就是「背了个充电宝」，发动机加进来之后，电池、电机、电控这三样还跟纯电一样吗？

### 是什么

插混与增程的三电，讲的是发动机加入动力链之后，电池、电驱、电控这三大件的角色如何被重新划分：纯电行驶时三电照常干活，电量不足时发动机加入——增程里它只带动发电机，插混里它还能直驱车轮。本条讲「三电角色怎么变」，不重复「形式怎么分」。

### 详解

- 发动机加入后，三电的分工按「谁推车轮」重新划线：纯电行驶时三电照旧——电池放电、电机驱动、电控调度；发动机介入时，增程里它只带动发电机、能量走「发电 → 电池或电机」的电路，插混里它还能经离合器直驱车轮。同一次介入，路径不同，三电各件的任务也不同。
- 增程（串联式）与插混（并联式）的分界只有一条：发动机与车轮之间有没有机械连接。没有、发动机只发电，就是串联（增程）；有、发动机可直驱，就是并联（插混）。串并联（混联）则把两条路径装进同一套系统，按工况切换。这些构型在标准里有正式定义：按 GB/T 19596-2017《电动汽车术语》，串联式、并联式与混联式混合动力是按能量路径划分的术语，「增程」「插混」则是行业俗称。
- 行业用 P0–P4 给电机的安装位置编号：P0 皮带端、P1 曲轴端、P2 变速箱输入端、P3 输出端、P4 与发动机不相连的另一根桥。位置决定能力——能不能脱开发动机纯电行驶、能不能单独驱动车轮，都由它挂在哪决定。
- 相比纯电，混动的三电普遍小一号：电池更小、驱动电机功率通常更小，增程还要多一台发电机；电控反而更忙，要管发动机的启停与出力时机。三电之外挂着半套动力，本图鉴把它比作「三电半」。
- 2025–2026 年，增程与插混的边界在变薄：新一代增程把电池做大（发布口径 63–80kWh，纯电续航普遍突破 400km），向纯电体验靠拢；供应商把直驱能力做进原本串联取向的增程包，一套硬件可按 HEV、PHEV、REEV（增程）三种配置出货（Horse Powertrain X-Range C15 Direct Drive，2026 年 4 月发布）——「增程只串联」正在从硬件事实变成软件选择。

### 先知道

- 动力形式（见 [[powertrain-forms]]）
- 三电能量流（见 [[energy-flow]]）

### 别名

混动三电、插混三电、增程三电、串联式混动、并联式混动、串并联混动、混联、P0–P4 电机位置

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：下方电池—电驱—车轮是共同的电驱链；上方发动机经发电机给电池充电，这是增程与插混共有的路径；橙色折线是发动机直驱车轮的机械轴，只存在于插混，增程的直驱位始终空着。"><defs><marker id="mk-hybrid-three-electric-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-hybrid-three-electric-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-hybrid-three-electric-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-hybrid-three-electric-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-hybrid-three-electric-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-hybrid-three-electric-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="30" y="140" width="76" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="162.55" text-anchor="middle" fill="var(--text-2)">电池</text><line x1="106" y1="158" x2="148" y2="158" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-hybrid-three-electric-b)"/><rect x="150" y="140" width="82" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="191" y="162.55" text-anchor="middle" fill="var(--text-2)">电驱</text><line x1="232" y1="158" x2="296" y2="158" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-hybrid-three-electric-b)"/><circle cx="322" cy="158" r="24" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="322" y="163" font-size="12" text-anchor="middle" fill="var(--text-2)">车轮</text><rect x="30" y="52" width="76" height="36" rx="6" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="74.55" text-anchor="middle" fill="var(--text-2)">发动机</text><line x1="106" y1="70" x2="148" y2="70" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#mk-hybrid-three-electric-t3)"/><rect x="150" y="52" width="82" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="191" y="74.55" text-anchor="middle" fill="var(--text-2)">发电机</text><text x="186" y="44" font-size="12" text-anchor="middle" fill="var(--orange)">发电</text><line x1="191" y1="88" x2="191" y2="100" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="68" y1="100" x2="191" y2="100" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="68" y1="100" x2="68" y2="138" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mk-hybrid-three-electric-b)"/><line x1="68" y1="52" x2="68" y2="30" stroke="var(--orange)" stroke-width="1.6"/><line x1="68" y1="30" x2="318" y2="30" stroke="var(--orange)" stroke-width="1.6"/><line x1="318" y1="30" x2="318" y2="128" stroke="var(--orange)" stroke-width="1.6"/><line x1="318" y1="128" x2="322" y2="132" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-hybrid-three-electric-o)"/><text x="193" y="22" font-size="12" text-anchor="middle" fill="var(--orange)">直驱（插混）</text></g></svg>
```

### 一句话

增程的发动机永远不碰车轮，电是它唯一的输出口；插混给发动机留了一条直通车轮的轴——三电的角色差异，全在这一条轴的有无上。

### 演示注解


图注：流程视图——增程的发动机只发电，插混多一条直驱轴。

示意图：橙线为发动机直驱车轮的机械轴，只存在于插混；虚线为电的路径，增程的发动机永远只接到发电机，直驱位空着。组件盒子只代表部件角色，不代表实际布置位置与数量；插混画成单电机并联形态，主流串并联插混还有发电机与专用混动变速箱，此处未展开；箭头只表示能量流向，不代表功率大小。

### 主线位置

当前: 3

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

#### 增程：发动机只发电，「充电宝」说对了一半

增程的正式叫法是串联式：发动机与车轮之间没有任何机械连接，它只带动发电机，能量路径是「发动机 → 发电机 → 电池或驱动电机 → 车轮」，车轮永远由电机驱动。能量路径上确实像随身带了个发电的充电宝——发动机不参与驱动，只负责把油变成电；行业里也有车企把增程概括为「纯电车加一副增程器」（小鹏汽车发布会口径，2025-11）。

但「充电宝」只说对了一半。充电宝是「存好了再放」的储能件，增程器却是一套受控的发电系统：电控会让发动机尽量锁在高效区工作，发电功率随车速、电量、温度动态跟随，而不是插上就放。新一代增程器已经用上专为发电工况设计的专用发动机，热效率达到 45% 上下、个别发布口径宣称突破 46%（车企发布口径，2025–2026）。把增程只说成充电宝，会漏掉这套控制逻辑——这也正是为什么同样叫增程，馈电油耗可以差出一截（馈电指电池电量不足、车主要靠发动机顶班跑，此时的油耗）。

#### 插混：电机挂在哪，决定它能干什么

插混（并联式）给发动机留了一条直通车轮的机械路径。行业用 P0–P4 给电机在这条链路上的安装位置编号，P 后面的数字越大、离发动机越远：P0 在发动机前端皮带上（BSG，皮带传动起动发电一体机）、P1 在曲轴端与发动机刚性相连（ISG，即集成式起动发电一体机）、P2 在变速箱输入端（离合器之后）、P3 在变速箱输出端、P4 在与发动机不相连的另一根桥上（重庆理工大学学报 2022 年刊文的定义口径）。

位置决定了能力。P0、P1 贴着发动机转，只能启停、发电、助力，很难单独驱动车轮；P2、P3 与发动机之间有离合器隔开，可以脱开发动机纯电行驶；P4 独占另一根桥，与前桥电机组合就是电四驱。所以看配置表里的「P1+P3」「P2 单电机」，先翻译成「电机挂在哪、中间有没有离合器」，就能推出来它能不能纯电跑。要提醒的是：这是位置编号，不是性能等级，P3 不比 P2 「高级」。至于纯电、插混、增程、HEV 四种形式怎么分，归 [[powertrain-forms|动力形式]] 那条管，本条只讲发动机进来之后三电怎么变。

#### 串并联：低速让电机干活，高速让发动机干活

串并联（混联）是目前国内插混的主流构型：用离合器或专用混动变速箱，把串联与并联两条路径装进同一套系统。电量充足或低速行驶时走串联，发动机只在高效区发电、由电机驱动；高速巡航时闭合离合器，让发动机直驱车轮（中国汽车报 2026-07-17：国内插混大多采用串并联构型，含单档直驱与多档 DHT）。发动机与电机的出力时机由谁来仲裁，是整车控制的事，见 [[vcu|整车控制器]] 那条。

这样切的道理在效率曲线上：电机在低速时扭矩响应好、效率高，发动机的高效区在中高速。若高速仍走串联，燃油能量要多一次「机械 → 电 → 机械」的转换；行业实测口径下，高速馈电工况增程系统的综合效率比直驱构型的插混低 12–18%（行业实测汇总口径，非统一标准工况测量，中国汽车报 2026-07-17）。低速交给电机、高速交给发动机，各取所长——这就是串并联存在的理由。

#### 三电半：每件都小一号，电控更忙

与同价位纯电相比，混动车的三电普遍缩一圈。电池：2026 年主流插混搭载 15–40kWh 的中小容量电池（中国汽车报 2026-07-17）；政策门槛也压着下限——2026-01-01 起购置税优惠要求插混与增程的 WLTC（全球轻型车测试工况，国际通用的实验室循环）纯电续航不低于 100km，门槛从此前的 43km 提了上来（财政部等 2025 年第 24 号公告口径，2026）。增程则反向走大电池：新一代增程系统的发布口径已达 63–80kWh、CLTC 纯电续航普遍突破 400km（2025–2026，详见来源）。驱动电机通常比同价位纯电小一号——增程里它是唯一的驱动力，插混里中高速把主力位置让给发动机；增程还要多一台发电机。电控反而更忙：除了电池与电机，还要管发动机的启停、介入时机与功率跟随。三电之外挂着半套动力，本图鉴把它比作「三电半」。

这三电半还在继续变形：增程加大电池向纯电体验靠拢，供应商把直驱档做进原本串联取向的增程包（Horse Powertrain X-Range C15 Direct Drive，2026 年 4 月于北京车展发布，一套硬件可出 HEV、PHEV、REEV 三种配置）——「增程」与「插混」的硬件边界正在变薄，差别的重心从「有没有直驱」移向「直驱占多少」。

### 使用场景

**什么时候用**

- 判断一辆混动车能不能「当纯电车用」，先看发动机角色与电池量级：新一代增程纯电续航已破 400km，插混主流在 100–200km 量级

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>增程（新一代）</span><span class="mk-tag blue">CLTC 纯电 400km+</span></div><div class="mk-row between"><span>插混（主流）</span><span class="mk-tag orange">WLTC 门槛 100km</span></div><div class="mk-row between"><span>日常通勤</span><span class="mk-tag gray">两类都可纯电为主</span></div></div>
```

- 看配置表上的「P1+P3」「P2 单电机」时，用它解码电机位置与能力

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>P1+P3</span><span class="mk-tag blue">一台发电 · 一台驱动</span></div><div class="mk-row between"><span>P4</span><span class="mk-tag orange">另一根桥 · 电四驱</span></div></div>
```

**什么时候不用**

- 不要拿「增程 = 充电宝」推导「增程器想开就开、效率随缘」：它有高效区锁定与功率跟随，是受控系统

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>充电宝</span><span class="mk-tag red">存好随时放</span></div><div class="mk-row between"><span>增程器</span><span class="mk-tag gray">按需发电 · 锁高效区</span></div></div>
```

- 不要把 P0–P4 当性能等级或好坏排名：它只描述电机装在哪

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>P3 比 P2 高级？</span><span class="mk-tag red">位置 ≠ 能力等级</span></div><div class="mk-row between"><span class="mk-tag gray">该问的</span><span class="mk-tag gray">有没有离合器 · 能否纯电</span></div></div>
```

### 容易混淆

- vs **动力形式**：动力形式回答「纯电、插混、增程、HEV 怎么分」，靠两条判据（能不能插电、发动机能不能直驱）给车归类；本条回答「发动机加入后三电的角色怎么变」，是归类之后各部件的分工说明。一个管分类，一个管角色。
- vs **48V 轻混**：48V 轻混的电机多为 P0/P1 位置的小电机，只能启停、助力与回收，不能纯电行驶，电池小且没有外充口，凑不齐「电池、电驱、电控」三大件——它不算「三电」体系，也不计入新能源汽车统计口径。
- vs **纯电的三电**：名字都叫三电，但混动的每一件都变了味：电池更小、驱动电机功率通常更小、增程多一台发电机、电控要协同发动机；纯电的三电是唯一动力来源，混动的三电是主力但不是全部。

### 选择题

某串并联插混车型：市区低速时发动机只带动发电机发电、由电机驱动车轮；高速巡航时发动机会直接连接车轮驱动。哪个说法最接近它这样设计的理由？

- A. 高速时电机的效率高于发动机，所以让电机退出驱动
- B. 高速下串联路径要多一次能量转换，直驱可以把这级损失省下来
- C. 电池在高速时必须大功率充电，直驱是为了多发电

答案: B

解析: 电机的优势在低速（扭矩响应与效率），发动机的高效区在中高速；高速仍走串联时，燃油能量要经历「机械 → 电 → 机械」多一次转换，行业实测口径下高速馈电工况增程综合效率比直驱构型插混低 12–18%（中国汽车报 2026-07-17）。串并联正是低速串联、高速直驱、各取所长。

### 告诉 AI

请解释插混与增程的三电时，按「发动机的角色」区分：增程的发动机只发电、与车轮无机械连接，插混的发动机可以直驱；解释 P0–P4 时说明它指电机相对发动机与变速箱的安装位置，不是性能等级。凡引用纯电续航、电池容量、亏电油耗或效率差数字，注明工况（CLTC 还是 WLTC、是否高速馈电）、时间与来源口径（发布口径、行业实测还是政策文件）；查不到权威出处的写「未公开」，不要用行业平均值补位。

### 接下来学什么

- [[dual-motor-awd]] —— 下一站：多一台电机的另一种变体，双电机四驱怎么组合
- [[vcu]] —— 回看：发动机与电机的出力分配，谁在仲裁

### 来源

- 《P1-P4 构型混合动力汽车节油率对比研究》（重庆理工大学学报（自然科学），2022 年第 36 卷第 8 期；P0 皮带端 BSG、P1 曲轴端 ISG、P2–P4 位置定义）：http://clgzk.qks.cqut.edu.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=6092
- 《格局重塑：插混韧性犹存、增程步入结构性收缩》（中国汽车报，央广网转载，2026-07-17；插混 15–40kWh 电池、串并联构型主流、高速馈电效率差 12–18% 行业实测口径、购置税 2025 年第 24 号公告 100km 门槛）：http://auto.cnr.cn/2015xc/20260717/t20260717_527714369.shtml
- 《混动百科：被强行开启的新周期，万字看懂当下的「增程技术」》（车云，36氪转载，2026-07-06；2025.6–2026.5 十余家车企发布新一代增程系统、大电池化 63–80kWh 与纯电续航破 400km、增程器热效率 45%–46%+、购置税门槛从 43km 提至 100km）：https://m.36kr.com/p/3884021996908549
- 《小鹏X9超级增程正式开启预售，35万元起》（央广网，2025-11-10；63.3kWh 增程专属大电池、CLTC 纯电续航超 450km、「纯电车加一副增程器」表述）：http://auto.cnr.cn/cz/20251110/t20251110_527425355.shtml
- 《Horse Powertrain Debuts X-Range C15 Direct Drive Hybrid System》（The EV Report，2026-04-21；增程包加入直驱模式、P1+P3 双电机一套硬件兼容 HEV/PHEV/REEV）：https://theevreport.com/horse-powertrain-debuts-x-range-c15-direct-drive-hybrid-system
- GB/T 19596-2017《电动汽车术语》（串联式、并联式、混联式混合动力等术语的定义与分类依据）
