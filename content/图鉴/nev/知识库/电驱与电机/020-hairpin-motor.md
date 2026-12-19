## 020. 扁线电机

- id: `hairpin-motor`
- 分类: `c2`
- 英文名: Hairpin Motor

### 你可能会说

> 销售说「高效扁线电机」，扁线到底改了什么？

### 是什么

扁线电机是把定子槽里的圆铜线换成矩形截面的成型导体（发卡），让同样大的槽塞进更多铜——槽满率从 40% 上下抬到 60%–70%。

### 详解

- 槽满率 = 槽内铜的实际截面积 ÷ 槽的可用面积。圆线是一根根圆丝并排，线与线之间天然留空隙；扁线按槽形压成矩形，可以像铺地砖一样贴着叠。
- 这条改进不改电磁原理，却顺着一条很硬的链往下传：槽满率↑ → 同槽面积里的铜截面↑ → 绕组电阻↓ → 铜耗↓ → 温升↓ → 同体积可持续输出的功率↑。
- 代价落在制造与高频：成型、绝缘、端部焊接都要专用设备，槽形与模具绑定，后期改功率的余地小；高速时集肤效应使交流铜耗上升，要靠分层与线宽设计去压。

### 先知道

- 永磁同步电机（见 [[pmsm]]）
- 直流电阻与铜耗（I²R）

### 别名

发卡电机、Hairpin、成型绕组电机

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="横剖视图：同尺寸定子槽的导体填充对比——左侧圆线绕组一根根并排、线间留空隙，右侧扁线绕组用矩形导体贴壁密排叠放，同槽塞进的铜更多。"><defs><marker id="mk-020-hairpin-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-020-hairpin-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-020-hairpin-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-020-hairpin-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-020-hairpin-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-020-hairpin-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="64" y="40" width="68" height="132" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="2"/><rect x="284" y="40" width="68" height="132" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="2"/><circle cx="76.3" cy="53.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="53.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="53.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="53.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="68.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="68.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="68.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="68.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="83.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="83.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="83.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="83.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="98.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="98.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="98.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="98.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="113.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="113.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="113.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="113.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="128.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="128.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="128.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="128.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="143.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="143.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="143.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="143.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="158.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="158.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="158.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="158.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><rect x="288" y="41" width="60" height="17" rx="2" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.1"/><rect x="288" y="63.6" width="60" height="17" rx="2" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.1"/><rect x="288" y="86.2" width="60" height="17" rx="2" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.1"/><rect x="288" y="108.80000000000001" width="60" height="17" rx="2" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.1"/><rect x="288" y="131.4" width="60" height="17" rx="2" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.1"/><rect x="288" y="154" width="60" height="17" rx="2" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.1"/><text x="98" y="26" text-anchor="middle" fill="var(--orange)">圆线绕组</text><text x="318" y="26" text-anchor="middle" fill="var(--brand)">扁线绕组</text><text x="98" y="196" text-anchor="middle" fill="var(--text-2)">槽满率约 40%</text><text x="318" y="196" text-anchor="middle" fill="var(--text-2)">槽满率 60–70%</text><line x1="46" y1="108" x2="64" y2="108" stroke="var(--text-3)" stroke-width="1"/><text x="44" y="112" text-anchor="end" fill="var(--text-2)">定子槽</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：槽满率到持续功率的三跳单链——上行自左向右为槽满率↑、同槽铜截面↑、绕组电阻↓，折向下行后自右向左为铜耗↓、温升↓、同体积持续功率↑；三段底色带依次对应第一跳（几何）、第二跳（热平衡）、第三跳（功率），带上不写字。"><defs><marker id="t4-hairpin-motor-a" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="38" y="22" width="342" height="64" rx="10" fill="var(--brand-light)"/><rect x="152" y="133" width="232" height="64" rx="10" fill="var(--orange-light)"/><rect x="12" y="133" width="128" height="64" rx="10" fill="var(--green)" fill-opacity="0.12"/><line x1="132" y1="54" x2="156" y2="54" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#t4-hairpin-motor-a)"/><line x1="256" y1="54" x2="280" y2="54" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#t4-hairpin-motor-a)"/><line x1="326" y1="71" x2="326" y2="148" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#t4-hairpin-motor-a)"/><line x1="276" y1="165" x2="252" y2="165" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#t4-hairpin-motor-a)"/><line x1="160" y1="165" x2="132" y2="165" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#t4-hairpin-motor-a)"/><rect x="46" y="37" width="86" height="34" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="156" y="37" width="100" height="34" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="280" y="37" width="92" height="34" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="276" y="148" width="100" height="34" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="160" y="148" width="92" height="34" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="20" y="148" width="112" height="34" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><text x="89" y="58.5" text-anchor="middle" fill="var(--text)">槽满率↑</text><text x="206" y="58.5" text-anchor="middle" fill="var(--text)">同槽铜截面↑</text><text x="326" y="58.5" text-anchor="middle" fill="var(--text)">绕组电阻↓</text><text x="326" y="169.5" text-anchor="middle" fill="var(--text)">铜耗↓</text><text x="206" y="169.5" text-anchor="middle" fill="var(--text)">温升↓</text><text x="76" y="169.5" text-anchor="middle" fill="var(--text)">同体积持续功率↑</text></g></svg>
```

### 一句话

槽满率不是个好听的数字，它是一条链的起点：铜多了电阻才小，电阻小了铜耗与温升才压得住，温升压住了同体积才敢出更大功率。

### 演示注解


图注：横剖视图——同尺寸定子槽：圆线留空隙，扁线贴壁叠满。

示意图：两槽外形与面积相同，圆线排布做了规则化处理，实际散嵌绕组更无序；槽满率为行业常见区间，各家统计口径不一。图内两种排布只示意「并排留空隙」与「贴壁密排」的差别，不按槽满率数值等比绘制；扁线按 6 层整条导体示意，端部发卡、扭头与焊接不在本图。

旧图撤下的两行文字改记于此。①「同样大小的槽，右边塞进的铜多了约一半」——这就是槽满率从 40% 上下抬到 60%–70% 的直观含义；旧图中间那个「→」表示圆线改扁线的改造方向，本图改为左右并置对比，箭头已删。②「铜多 → 电阻小 → 铜耗低 → 温升低 → 功率更大」——这条链的推导与代价（制造、高频、柔性）见正文「详解」与「正文分点」；图只回答「同一尺寸的槽里能塞进多少铜」这一个问题。

图注：流程视图——槽满率到持续功率的三跳单链，底色带分三跳。

示意：三段底色带对应三跳——第一跳（几何，上行）＝槽满率↑、同槽铜截面↑、绕组电阻↓；第二跳（热平衡，下行右段）＝铜耗↓、温升↓；第三跳（功率，下行左段）＝同体积持续功率↑；下行按箭头自右向左读。底色带与节点框不按比例绘制；数值与出处见正文「槽满率 → 铜耗 → 温升 → 功率：一条不能跳步的链」。

### 主线位置

当前: 3

标题: 它在「电驱与电机」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 电驱总成 —— 它是一整套总成，不是一台电机
2. 电机本体 —— 为什么主流是永磁同步
3. 绕组与冷却 —— 扁线与油冷：把功率密度顶上去
4. 其他技术路线 —— 异步电机与轴向磁通
5. 控制器与功率器件 —— 直流怎么变成三相交流
6. 传动 —— 降速增扭，落到车轮
7. 考核 —— 效率图与评价指标

### 正文分点

#### 槽满率 → 铜耗 → 温升 → 功率：一条不能跳步的链

第一跳是电阻：铜耗等于电流平方乘绕组电阻，铜截面越大电阻越小，同样电流下产热更少；这一步是几何问题，不是材料问题（见顶部「三跳链」流程图，三段底色即三跳）。

第二跳是温升：持续能力本质上是热平衡问题，铜耗与铁耗产生的热必须被冷却系统带走；绕组热点一旦顶到绝缘等级的许用温度（按 GB/T 11021-2014《电气绝缘 耐热性和表示方法》的耐热等级划分，H 级常见限值约 180℃），控制器就只能限功率（流程图第二段底色）。

第三跳才是功率：温升有了余量，同体积下才敢用更大的电流密度，输出更大的扭矩与功率；扁线改的不是「绕线好不好看」，而是电机的持续能力上限（流程图第三段底色）。

还有两笔顺带收益：端部（槽外那段不产生转矩的铜）可缩短约 20%，无效铜耗与用铜量一起降；扁线刚性好、槽口可以做小，齿槽转矩脉动更低，电磁噪声也随之下降。

#### 代价：制造、高频、柔性

制造是最大的一笔。发卡工艺要把铜线压成矩形、折成 U 形插入槽内、再把端部几十到上百个接头逐个焊成大回路，绝缘、扩口、扭头、焊接每道都要专用设备与模具。产线投资与节拍都高于圆线，槽形一旦定死，跨车型复用的余地也不大。

高频是第二笔。扁线导体截面大，高速时电流被集肤效应挤向表层，交流铜耗上升，转速越高越明显。所以高速电机常用多层扁线、导体分段或适当收窄线宽来对冲——这也是「几层扁线」会成为一项参数的原因。

柔性是第三笔。层数与线型固定，后期临时提功率或改转速，改动范围远大于圆线；焊接端部的返修性也更差。

#### 它为什么总和 800V、油冷一起出现

截至 2026 年，扁线在新能源乘用车驱动电机上的渗透率已在八成以上（2025 年约 79%、2026 年预计 85% 以上，第三方机构口径；另有全球口径约 83%，统计范围不同，看趋势即可）。从「高配卖点」变成「默认方案」，只用了几年。

和 800V 绑定的理由很直接：电压升高后同样功率的电流更小，但绝缘与局部放电的要求更严，绕组需要更规整的绝缘结构，成型扁线正好合适；同时高压平台带来的高转速也需要更强的散热，扁线把热更快导到铁芯，正好接得上油冷。

所以「扁线 + 油冷 + 碳化硅」经常成组出现：三者分别解决铜耗、散热与开关损耗，合起来才是高压平台能兑现的基础。

#### 验收条款与失效判据：这条链在哪断

整机层面的考核归 GB/T 18488-2024《电动汽车用驱动电机系统》：它按驱动电机系统的额定与峰值工况规定性能、安全与可靠性试验项目，对绝缘电阻、耐电压、温升等有分级要求，具体限值与试验工况以标准正文为准。注意它管的是「系统合格」，并不规定扁线用几层、线宽多少——层数与槽形属于设计参数，由整车与电驱厂在技术协议里各自约定，标准不会替产品选。

扁线最典型的失效不在电磁，而在端部焊接与绝缘。发卡端部有几十到上百个焊点，只要有一个虚焊或冷焊，接触电阻就升高，该点在通流时局部过热，先把邻近漆膜与槽绝缘烤到碳化，再发展成匝间短路或对地击穿——从首台异常到整机失效，可能只隔几次大扭矩工况。

现场判据分两级。出厂或返修后，在同一温度下测三相绕组直流电阻，不平衡度超过 2% 即判异常，先查端部焊点（这是产线常见的验收口径，具体限值以企业标准为准）；台架或整车端，同一工况下三相绕组温度出现单相或单点持续偏高（现场常用 10 K 以上报警），或绝缘电阻随温度下降异常、耐压试验泄漏电流突增，就停止拉功率、拆端盖检查端部。

处置是补焊或更换定子；预防靠三件事——焊接参数与在线检测（超声或视觉查焊点成形、焊后逐个测接触电阻）、端部层间绝缘与爬电距离留足、把端部温度纳入台架耐久考核而不是只测绕组平均温度。

### 使用场景

**什么时候用**

- 评估持续功率时，把槽满率与冷却方式放在一起看

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>绕组</span><span class="mk-tag blue">扁线 6 层</span></div><div class="mk-row between"><span>冷却</span><span class="mk-tag green">油冷</span></div><div class="mk-row between"><span>持续能力</span><span class="mk-tag green">↑</span></div></div>
```

- 高速电机选型时，问清扁线的层数与导体分段方式

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag blue">4 层</span><span class="mk-tag blue">6 层</span><span class="mk-tag gray">10 层</span></div><div class="mk-row between"><span>集肤效应</span><span class="mk-tag orange">层数越多越易抑制</span></div></div>
```

**什么时候不用**

- 把扁线当成效率的单独保证：它只是提效链条上的一环

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-alert">⚠ 宣传口径：扁线电机 = 高效电机</div><div class="mk-row between"><span>实际效率</span><span class="mk-tag gray">还看控制与冷却</span></div></div>
```

- 忽略焊接端部的工艺与返修风险

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag red">端部焊点</span><span>数十至上百处</span></div><div class="mk-row"><span class="mk-spinner"></span><span>单点虚焊 → 整台返修</span></div></div>
```

### 容易混淆

- vs **成型绕组**：工业高压电机早就在用成型线圈，动机是绝缘与机械强度；车用扁线的第一动机是槽满率与散热，做法与取舍都不同。
- vs **集中绕组**：说的是每个齿上单独绕一个线圈（分布 vs 集中），与导体是圆是扁无关。扁线电机同样可以是分布绕组。
- vs **圆线电机**：工艺成熟、成本低，在中小功率或散热压力不大的场合并没有被淘汰，只是在高功率密度场景里让位。

### 选择题

扁线电机相比圆线电机，最根本的差别是什么？

- A. 导体的材料不同
- B. 同样大小的槽里能塞进更多铜，绕组电阻更小
- C. 它不再需要冷却系统

答案: B

解析: 差别在槽满率：矩形导体可以贴着叠放，同槽面积里的铜截面更大，电阻与铜耗随之下降，温升也才有了余量——后面所有性能优势都从这一跳推出来。

### 告诉 AI

查某款车驱动电机的绕组形式：是扁线还是圆线，若是扁线请注明层数，并列出槽满率、铜耗占比与冷却方式，注明来源与发布时间。若厂家只写「高效电机」而未明确绕组形式，请直接写「未公开」，不要按行业主流替我推断。

### 接下来学什么

- [[oil-cooled-motor]] —— 下一步：温升压下来之后，散热还要接着做
- [[pmsm]] —— 回到上一站：这圈绕组装在什么样的电机里

### 来源

- 扁线电机与圆线电机的槽满率及性能对标（2026；行业技术分析）：http://chinabgao.com/k/dianji/73879.html
- 新能源乘用车扁线电机渗透率统计（盖世汽车研究院口径：2025 年约 79%，2026 年预计 85% 以上）：https://m.toutiao.com/article/7682976412080357942
