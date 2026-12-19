## 025. 油冷电机

- id: `oil-cooled-motor`
- 分类: `c2`
- 英文名: Oil-cooled Motor

### 你可能会说

> 都说油冷电机好，它到底比水冷强在哪？

### 是什么

油冷电机是用不导电的绝缘冷却油直接喷淋绕组端部（线圈伸出铁芯的那一段，也是发热最集中的地方）与转子的电机——把冷却点从机壳搬到了发热源头上，所以同样的电磁设计能撑住更长的持续功率。

### 详解

- 水冷走的是「隔壳取热」：热量要先穿过绝缘层、铁芯，再传到机壳水道。而绕组端部在总成最里层，恰恰是发热最集中、也最难够到的地方——这是水冷的物理上限。
- 油不导电，所以敢直接接触带电绕组与高速旋转的转子。喷到端部，热阻路径从「穿几层」缩短成「贴面」，温差立刻拉开；行业常见口径说换热效率提升约 30%，各家测试条件不同，只作量级参考。
- 要分清它改的是什么：峰值功率由电磁设计与逆变器电流决定，油冷几乎不改变峰值；它改变的是这个峰值能维持多久，以及同体积下持续功率能拉到多高。

### 先知道

- 永磁同步电机（见 [[pmsm]]）
- 电机损耗与温升（铜耗 / 铁耗）

### 别名

油冷电驱、喷油冷却电机

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：油泵沿机壳外侧油道把冷却油送到定子两端的喷油嘴，油直接喷向端部绕组与转子吸热，再经换热器回到回油箱，由油泵重新泵出，构成闭合油路。"><defs><marker id="mk-025-oil-cooled-motor-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-025-oil-cooled-motor-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-025-oil-cooled-motor-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-025-oil-cooled-motor-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-025-oil-cooled-motor-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-025-oil-cooled-motor-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="20" y="42" width="96" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="66.55" text-anchor="middle" fill="var(--text-2)">油泵</text><rect x="140" y="42" width="96" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="188" y="66.55" text-anchor="middle" fill="var(--text-2)">喷油嘴</text><rect x="260" y="42" width="120" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.6"/><text x="320" y="66.55" text-anchor="middle" fill="var(--orange)">端部绕组·转子</text><rect x="260" y="148" width="96" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="308" y="172.55" text-anchor="middle" fill="var(--text-2)">换热器</text><rect x="20" y="148" width="96" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="172.55" text-anchor="middle" fill="var(--text-2)">回油箱</text><line x1="116" y1="62" x2="140" y2="62" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-025-oil-cooled-motor-b)"/><line x1="236" y1="62" x2="260" y2="62" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-025-oil-cooled-motor-b)"/><line x1="320" y1="82" x2="320" y2="148" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-025-oil-cooled-motor-b)"/><line x1="260" y1="168" x2="116" y2="168" stroke="var(--text-3)" stroke-width="1.4" stroke-dasharray="5 4" marker-end="url(#mk-025-oil-cooled-motor-t3)"/><line x1="68" y1="148" x2="68" y2="82" stroke="var(--text-3)" stroke-width="1.4" stroke-dasharray="5 4" marker-end="url(#mk-025-oil-cooled-motor-t3)"/></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="纵剖视图：同一画法的电机纵剖四格并置——定子喷油（喷嘴对准绕组端部直接喷）、转子甩油（油从轴心进入、靠离心力甩向转子外缘）、油浴（定子整体泡在油里，画油面线）、复合式（前几种叠加）；蓝色箭头与小圆点为油路与油滴，橙色为端部绕组，剖面线方向区分定子与转子并以粗线分界。"><defs><pattern id="t4-oil-cooled-motor-ha" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0,5 L5,0" stroke="var(--text-3)" stroke-width="1"/></pattern><pattern id="t4-oil-cooled-motor-hb" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0,0 L5,5" stroke="var(--text-2)" stroke-width="1"/></pattern><marker id="t4-oil-cooled-motor-b" markerUnits="userSpaceOnUse" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><g id="t4-oil-cooled-motor-case"><rect x="12" y="32" width="176" height="70" rx="4" fill="var(--gray-4)" stroke="var(--border)" stroke-width="0.8"/><rect x="14" y="34" width="172" height="66" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="0.8"/></g><g id="t4-oil-cooled-motor-parts"><rect x="44" y="44" width="112" height="14" fill="var(--surface)"/><rect x="44" y="44" width="112" height="14" fill="url(#t4-oil-cooled-motor-ha)" stroke="var(--text-3)" stroke-width="0.8"/><rect x="44" y="78" width="112" height="14" fill="var(--surface)"/><rect x="44" y="78" width="112" height="14" fill="url(#t4-oil-cooled-motor-ha)" stroke="var(--text-3)" stroke-width="0.8"/><rect x="44" y="58" width="112" height="20" fill="var(--surface)"/><rect x="44" y="58" width="112" height="20" fill="url(#t4-oil-cooled-motor-hb)" stroke="var(--text)" stroke-width="1.6"/><rect x="6" y="65" width="188" height="6" fill="var(--gray-4)" stroke="var(--text-3)" stroke-width="0.8"/><path d="M44,45 C36,45 32,48 32,51 C32,54 36,57 44,57 Z" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.2"/><path d="M156,45 C164,45 168,48 168,51 C168,54 164,57 156,57 Z" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.2"/><path d="M44,79 C36,79 32,82 32,85 C32,88 36,91 44,91 Z" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.2"/><path d="M156,79 C164,79 168,82 168,85 C168,88 164,91 156,91 Z" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.2"/></g><g id="t4-oil-cooled-motor-spray"><path d="M22,34 L30,34 L28,40 L24,40 Z" fill="var(--gray-4)" stroke="var(--text-3)" stroke-width="0.8"/><path d="M170,34 L178,34 L176,40 L172,40 Z" fill="var(--gray-4)" stroke="var(--text-3)" stroke-width="0.8"/><line x1="26" y1="40" x2="36" y2="47" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><line x1="174" y1="40" x2="164" y2="47" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><circle cx="31" cy="44" r="1.3" fill="var(--brand)"/><circle cx="38" cy="43.5" r="1.3" fill="var(--brand)"/><circle cx="33" cy="62" r="1.3" fill="var(--brand)"/><circle cx="169" cy="44" r="1.3" fill="var(--brand)"/><circle cx="162" cy="43.5" r="1.3" fill="var(--brand)"/><circle cx="167" cy="62" r="1.3" fill="var(--brand)"/></g><g id="t4-oil-cooled-motor-fling"><line x1="7" y1="68" x2="74" y2="68" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><line x1="84" y1="68" x2="84" y2="59.5" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><line x1="84" y1="68" x2="84" y2="76.5" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><line x1="124" y1="68" x2="124" y2="59.5" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><line x1="124" y1="68" x2="124" y2="76.5" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><circle cx="43" cy="61" r="1.3" fill="var(--brand)"/><circle cx="43" cy="75" r="1.3" fill="var(--brand)"/><circle cx="157" cy="61" r="1.3" fill="var(--brand)"/><circle cx="157" cy="75" r="1.3" fill="var(--brand)"/></g></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="200" y1="6" x2="200" y2="219" stroke="var(--border)" stroke-width="0.8"/><line x1="6" y1="112" x2="394" y2="112" stroke="var(--border)" stroke-width="0.8"/><text x="100" y="17" text-anchor="middle" fill="var(--text)">定子喷油</text><text x="300" y="17" text-anchor="middle" fill="var(--text)">转子甩油</text><text x="100" y="129" text-anchor="middle" fill="var(--text)">油浴</text><text x="300" y="129" text-anchor="middle" fill="var(--text)">复合式</text><use href="#t4-oil-cooled-motor-case"/><use href="#t4-oil-cooled-motor-parts"/><use href="#t4-oil-cooled-motor-spray"/><use href="#t4-oil-cooled-motor-case" x="200"/><use href="#t4-oil-cooled-motor-parts" x="200"/><use href="#t4-oil-cooled-motor-fling" x="200"/><use href="#t4-oil-cooled-motor-case" y="112"/><rect x="14.5" y="151" width="171" height="60.5" rx="2" fill="var(--brand-light)"/><line x1="15" y1="151" x2="185" y2="151" stroke="var(--brand)" stroke-width="1.2"/><path d="M16,151 L21,151 L18.5,147.5 Z" fill="var(--brand)"/><use href="#t4-oil-cooled-motor-parts" y="112"/><use href="#t4-oil-cooled-motor-case" x="200" y="112"/><use href="#t4-oil-cooled-motor-parts" x="200" y="112"/><use href="#t4-oil-cooled-motor-spray" x="200" y="112"/><use href="#t4-oil-cooled-motor-fling" x="200" y="112"/></g></svg>
```

### 一句话

水冷的瓶颈是「够不着」——发热最狠的绕组端部埋在总成最里层；油冷把冷却介质直接送到端部，持续功率才有得谈。

### 演示注解


图注：流程视图——油泵喷油吸热，经换热器回到油箱。

示意图：油路与喷嘴位置做了简化。实际方案有定子喷油、转子甩油、油浴与复合式等多种布置，图中所示只是最常见的一种。

旧图撤下的标注改记于此：蓝色是油路走向，橙色是端部绕组（发热最集中处）；油从机壳外侧的油道送到定子两端的喷油嘴，底部虚线是回油路径。本图把回路补全为一个闭环——油泵→喷淋→吸热→换热器→回油箱→油泵，换热器与回油箱按闭合回路示意，实际油路还挂在整车热管理上，油泵功耗与油温控制会吃掉一部分收益。

看图要点：问题只有一个——油怎么把热带走。热在端部绕组和转子上就地被油接走，再由换热器交给外部冷却回路，所以同一套电磁设计能撑更长的持续功率；峰值功率并不因此改变。

图注：纵剖视图——油冷四条路线的电机纵剖对照，蓝色为油路与油滴。

示意：四格共用同一画法，轴向长度、定转子厚度、喷嘴与油面位置均不按比例；剖面线方向区分定子与转子（「/」对「\」），粗线为分界；各路线要点与取舍见正文「油是怎么走到发热点上的」。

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

#### 峰值看电磁，持续看散热

宣传里的「峰值功率」后面往往不写时间。其实电机的定额本来就要写清时间：GB/T 755-2025《旋转电机 定额与性能》用 S1–S10 工作制（连续、短时、断续周期等）区分定额，同一台电机按不同工作制标出的功率并不是同一个数；车用宣传只给一个峰值数字，等于把工作制这一项省略掉了。峰值取决于电磁负荷与逆变器能给到的电流，短时间谁都冲得上去；真正影响体验的是能维持多久——连续爬坡、高速巡航、反复急加速时，绕组温度一旦触到绝缘许用温度，控制器立刻开始限功率。

所以衡量散热能力的两个指标是：峰值能撑多久，以及持续功率占峰值的百分之多少。风冷与水冷方案的持续/峰值比通常明显偏低，油冷方案能把这一比值抬高一大截，这是高性能电驱普遍转向油冷的原因。

这两项还要和标准口径对齐：驱动电机系统层面的温升与安全考核归 GB/T 18488-2024《电动汽车用驱动电机系统》，该标准对温升等项目有分级要求，具体限值以标准正文为准。报持续功率时必须同时给环境温度、冷却液温度与试验时长，三项缺一项，数字就不可比。

这也解释了它与扁线的组合关系：扁线把槽里塞满铜，铜耗密度上去了，发热更集中，水冷就更吃力；油冷接手，两者的收益才能同时兑现。

#### 油是怎么走到发热点上的

主流有四条路线（四格纵剖对照见顶部「纵剖视图」图）：定子喷油——喷嘴对准绕组端部直接喷，结构最简单、见效最快；转子甩油——油从轴心进入转子，靠离心力甩出去，顺带把转子自身的热带走；油浴——整个定子泡在油里，换热最均匀，但搅油损耗与油量都大；复合式——几种叠加，是持续高功率方案的常见选择。

共同点是都绕开了「隔壳取热」这一层。工程上真正花功夫的不是喷不喷，而是喷哪儿、喷多少、油怎么回流、油温怎么控——油路同时挂在电驱与整车热管理两个系统上，油泵的功耗与油温控制策略会直接吃掉一部分收益。

代价要说清：油泵本身耗功；油路增加密封与污染风险；冷却油与减速器油、电池冷却回路的耦合让热管理更复杂；长期高温下油的氧化与清洁度，是新增的维护课题。

失效与现场判据：油路堵塞、喷嘴偏移或油泵衰减，表现都是「某处先热」——同一工况下某一相或某一侧端部温度持续高于其余部位（现场常用报警口径为相差 10 K 以上），或油泵出口压力低于设计值、回油温度异常升高。处置顺序是先查滤网与喷嘴对位、再查油泵流量，而不是先去改控制器的限功率曲线。拖延的后果是局部绝缘提前老化、端部漆膜碳化，最终表现为匝间短路或对地击穿。

#### 冷却为什么一路走到喷油

工业电机的冷却方式在铭牌上用 IC 代码标出：IC411 是自扇冷（靠轴上的风扇吹机壳），IC416 是强制通风，再往上才是水冷与油冷。它的逻辑是「按工况买冷却」——常年额定运行，风冷够用就不必加水。

车用电机没有这份从容：转速与负载在全域乱跳，还要在极短时间内反复过载，环境温度与安装空间都受限。于是冷却被推着从「吹壳」到「走水道」，再到「喷到绕组上」，每一步都在缩短热源到冷却介质之间的路径。

这条线推到极限就是浸没式冷却：把定子整体泡在绝缘冷却液里，去掉管路与散热齿之间的接触热阻。截至 2026 年，它刚进入部分高端车型的量产应用，成本与维护体系仍是门槛。

### 使用场景

**什么时候用**

- 看散热能力时，问峰值功率能维持多久、持续功率是峰值的多少

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag orange">峰值 250 kW</span><span class="mk-tag green">可持续 10 min 级</span></div><div class="mk-row"><span class="mk-line" style="width:82%"></span></div><div class="mk-row between"><span>持续功率占比</span><span class="mk-tag green">明显高于水冷方案</span></div></div>
```

- 200kW 以上或高转速方案，把冷却方式列为必核项

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>功率等级</span><span class="mk-tag blue">200 kW+</span></div><div class="mk-row between"><span>冷却</span><span class="mk-tag green">油冷</span></div></div>
```

**什么时候不用**

- 只比峰值功率而不问维持时间

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-alert">⚠ 都写 400 kW</div><div class="mk-row between"><span>甲：可维持 3 min</span><span class="mk-tag red">乙：可维持 10 min</span></div></div>
```

- 以为上了油冷就一定不过热：油路设计不当，热点照样超限

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag gray">有油冷</span><span class="mk-tag red">喷淋位置不当</span></div><div class="mk-alert">⚠ 绕组端部仍是热点</div></div>
```

### 容易混淆

- vs **液冷**：是个更大的筐，水冷与油冷都算在内。口语里单说「液冷」通常指水冷；涉及油冷时一般会明确写「油冷」。
- vs **浸没式冷却**：把定子整体泡在绝缘冷却液里，属于油冷的极端形态；与「喷淋到某个部位」不是一回事。
- vs **整车热管理**：指整车层面的热量调度（电池、电驱、乘员舱与热泵协同），比电机冷却高一层。电机油路是它的一个子系统。

### 选择题

油冷电机相比水冷电机，最本质的改进是什么？

- A. 把冷却点从机壳搬到了绕组端部等发热源头上，缩短了热阻路径
- B. 提高了电机的峰值功率上限
- C. 取消了电机对冷却系统的依赖

答案: A

解析: 峰值功率由电磁设计与逆变器电流决定，与冷却方式关系不大。油冷改变的是热量从热源到冷却介质的路径长度——路径短了，同样温升许用值下能持续输出的功率就更高。

### 告诉 AI

查某款车电驱的冷却方案：是水冷还是油冷、属于哪条油冷路线（定子喷油／转子甩油／油浴／复合）、峰值功率与「峰值功率可持续时间」各是多少，注明来源与发布时间。若厂家只给峰值功率而不给持续时间，请明确指出这一项缺失，不要用行业平均值替我补上。

### 接下来学什么

- [[induction-motor]] —— 下一步：换一条技术路线，看异步电机
- [[hairpin-motor]] —— 回到上一站：为什么扁线要配上油冷

### 来源

- 全球电机油冷技术发展与渗透率分析（2026；第三方报告口径，2026 年渗透率预计突破 38%）：https://m.inwwin.com.cn/105/view-1210027-1.html
