## 060. 整车安全

- id: `vehicle-safety`
- 分类: `c9`
- 英文名: Vehicle Safety

### 你可能会说

> 都说这车安全——是撞之前能避开，还是撞了扛得住？为什么碰撞测试拿高分的车，新闻里照样撞得很惨？

### 是什么

整车安全是一辆车「让人少出事、出事少受伤」的整套体系：主动安全在事故发生前出手，从制动与 ABS、ESC 这些机械底盘能力，到 AEB 自动紧急制动、车道保持等 ADAS 电子延伸；被动安全在事故发生时与之后兜底，靠车身吸能与乘员舱、安全带与气囊等约束系统保护乘员，电动车上还要再加上碰撞后高压断电与电池防护。把关分两道：GB 强制标准是底线，不达标不能上市；C-NCAP、C-IASI 等评级在底线之上打分，量出的是天花板。

### 详解

- 分层按「时间点」划：事故发生前出手的是主动安全，事故发生时与之后兜底的是被动安全。判断一个功能属于哪层，问一句「它起作用的时刻在碰撞之前还是之后」：AEB 在碰撞前刹车，主动安全；气囊在碰撞中弹出，被动安全。
- 「主动安全」这个词有新旧两层含义：传统上指制动与 ABS、ESC 这类机械与底盘能力；今天常说的 AEB、车道保持等 ADAS，是它的电子化延伸——感知与决策交给了传感器与软件，执行动作的仍是制动与转向那些底盘机构。两层含义并存，读旧资料按旧口径理解即可。
- 电动车在两层框架之外新增了高压电安全（碰撞后断开高压、绝缘监测）与电池热失控防护两个维度；它们不是第三层，而是被动安全在电动车上的加宽——保护对象从「乘员身体」扩展到「乘员身体加电危险」。
- 边界：功能安全（ISO 26262）管电控系统自身失效时不出现不合理危害，整车碰撞安全管碰撞中的结构保护，两套标准、两套话语，别混在一起问。

### 先知道

- 整车构成（见 [[vehicle-systems]]）
- 三电系统总览（见 [[three-electric]]）

### 别名

整车安全、汽车安全、车辆安全、汽车主被动安全

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：左侧主动安全块（事故前出手：AEB、ESC、车道保持），右侧被动安全块（事故时与之后：车身吸能、气囊、高压断电），中间一条竖直虚线标出碰撞时刻，说明两层按事故发生的时点划分。"><defs><marker id="mk-vehicle-safety-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-vehicle-safety-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-vehicle-safety-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-vehicle-safety-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-vehicle-safety-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-vehicle-safety-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="14" y="66" width="182" height="88" rx="10" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><rect x="204" y="66" width="182" height="88" rx="10" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.6"/><text x="105" y="44" text-anchor="middle" font-weight="700" fill="var(--brand)">主动安全</text><line x1="105" y1="50" x2="105" y2="66" stroke="var(--brand)" stroke-width="1"/><text x="295" y="44" text-anchor="middle" font-weight="700" fill="var(--orange)">被动安全</text><line x1="295" y1="50" x2="295" y2="66" stroke="var(--orange)" stroke-width="1"/><text x="200" y="44" font-size="12" text-anchor="middle" fill="var(--text-3)">碰撞时刻</text><line x1="200" y1="52" x2="200" y2="204" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="4 4"/><text x="105" y="97" font-size="12" text-anchor="middle" fill="var(--brand)">事故前出手</text><text x="105" y="123" font-size="12" text-anchor="middle" fill="var(--text-2)">AEB、ESC、车道保持</text><text x="295" y="97" font-size="12" text-anchor="middle" fill="var(--orange)">事故时与之后</text><text x="295" y="123" font-size="12" text-anchor="middle" fill="var(--text-2)">车身吸能、气囊、高压断电</text></g></svg>
```

### 一句话

主动安全把事故概率压下去，被动安全把伤害上限压下去；法规决定能不能上市，评级决定在同类里排第几——「安全」一个词，背后是这四件事。

### 演示注解


图注：流程视图——碰撞时刻把整车安全切成主动、被动两层。

示意图：以「碰撞时刻」一条竖线把安全切成两块，是教学简化——AEB 等主动系统的作用区间可延伸到碰撞瞬间，气囊弹出后约束系统仍在起作用，两层的边界并不总是干净利落；制动、AEB、车身、气囊只列代表性名目，不是完整清单。

两道关未入图：法规（GB 强制标准）决定这辆车能不能上市，评级（C-NCAP、C-IASI）在底线之上打分，两者是「先过底线、再量天花板」的关系；图中的功能名目只列代表项，完整清单见正文。

### 主线位置

当前: 7

标题: 它在「整车与平台」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 整车构成 —— 一辆车拆成哪几大系统
2. 动力形式 —— 纯电、插混与增程怎么分
3. 平台与底盘 —— 一套底子衍生多款车
4. 分级与属性 —— 分级、风阻与质量
5. 开发流程 —— 一款车从立项到量产
6. 车身与制造 —— 车身结构到一体压铸
7. 整车安全 —— 安全框架到碰撞测试

### 正文分点

#### 按「事故的时间点」分两层，各自回答一个问题

整车安全的第一刀切在时间点上：事故发生之前出手的是主动安全，事故发生时与之后兜底的是被动安全。主动安全回答「怎么让事故不发生或少发生」——传统上指制动系统与 ABS 防抱死、ESC 车身稳定控制这些机械与底盘能力，今天常说的 AEB 自动紧急制动、车道保持等 ADAS 功能，是把感知与决策交给传感器和软件之后的电子化延伸，执行动作的底盘机构本身没变。被动安全回答「事故躲不开时，怎么把伤害上限压住」——靠车身前后的吸能区把碰撞能量耗掉、乘员舱保持完整，靠安全带与气囊等约束系统把人固定在受保护的位置。两层是接力关系：主动安全尽量把碰撞能量降下来，被动安全接着把剩余能量对人的伤害兜住。

这个时间点切法还有一个实用价值：看到任何一项安全配置，先问它起作用的时刻，就能把它挂进框架——预碰撞预警、自动制动挂在左边（事故前），车身结构、约束系统挂在右边（事故中与事后），碰撞后断高压、解锁车门这些则属于被动安全在电动车与法规上的延伸项。

#### 两道关：法规是底线，评级是天花板

在售的每一辆车都要先过法规这道底线。强制性国标规定了最低的安全要求：正面碰撞乘员保护是 GB 11551-2014《汽车正面碰撞的乘员保护》（2014-09-03 发布、2015-01-01 实施，现行）；后碰撞是 GB 20072-2024《乘用车后碰撞安全要求》（2024-12-31 发布、2026-07-01 实施，代替 GB 20072-2006——旧版名《乘用车后碰撞燃油系统安全要求》，2024 版把「燃油系统」从名称中拿掉）。不满足强制标准的车不能上市销售，所以「在售」本身就意味着底线已过。

评级则是在底线之上再加码。C-NCAP 由中汽中心于 2006 年 3 月 2 日发布首版，使中国成为全球第六个建立 NCAP 体系的国家/地区，规程几经改版，最新为 2024 年版管理规则（含 MPDB 正面碰撞、侧面柱碰撞、行人保护、AEB 等附录工况）；C-IASI（中国保险汽车安全指数）由中保研汽车技术研究院运营，从耐撞性与维修经济性、车内乘员、车外行人、车辆辅助安全、新能源汽车专项五个维度评级，其《测试评价规程（2026 版）》于 2026-08-13 发布、2027-03-01 实施。评级机构测的是法规之外或更严的工况，结果供横向比较与选购参考，不是法律门槛——评级怎么撞、星级怎么读，留给下一张卡展开。

#### 电动车的增量维度：高压电与热失控

同样的两层框架，电动车要多答两个问题。一是高压电安全：碰撞瞬间高压回路要能自动断开，配合绝缘监测避免二次电击；GB 38031-2025 修订时完善了绝缘电阻要求，并新增了包含交流电路电池系统的绝缘电阻要求。二是电池热失控防护：GB 38031-2025《电动汽车用动力蓄电池安全要求》于 2025 年 4 月发布、2026-07-01 实施，把热扩散测试的技术要求从「着火、爆炸前 5 分钟提供热事件报警信号」收紧为「不起火、不爆炸（仍需报警），烟气不对乘员造成伤害」，同时新增底部撞击测试与快充循环后安全测试（300 次快充循环后做外部短路测试，要求不起火、不爆炸）（中国政府网转新华社，2025-04-15）。变化方向一句话就能记住：从「起火前留出逃生时间」变成「根本不许起火」。

### 使用场景

**什么时候用**

- 读测评或宣传语时，先分清说的是哪一层：配置表上的功能多为主动安全，碰撞成绩与星级属于被动安全

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>AEB、车道保持</span><span class="mk-tag blue">主动安全</span></div><div class="mk-row between"><span>车身、气囊、星级</span><span class="mk-tag orange">被动安全</span></div></div>
```

- 对比两车安全性之前，先对齐比较的层次与口径：比主动配置、比碰撞成绩、比电池安全专项是三件事，混着比没有意义

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>比哪一层</span><span class="mk-line" style="width:52%"></span></div><div class="mk-row"><span>比哪个口径</span><span class="mk-line" style="width:38%"></span></div></div>
```

**什么时候不用**

- 不要把「没被测过」当成「不安全」：C-NCAP 按年度选取车型、匿名购买测评，未上榜不等于未达标，法规底线对每一辆在售车都生效

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>没测过 = 不安全</span><span class="mk-tag red">不成立</span></div><div class="mk-row between"><span class="mk-tag gray">底线看法规</span><span class="mk-tag gray">榜单看评级</span></div></div>
```

- 不要拿功能安全的等级去推碰撞安全：ISO 26262 管电控系统失效，管不了碰撞中车身怎么变形

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>功能安全等级高</span><span class="mk-tag gray">说的是电控失效</span></div><div class="mk-row between"><span>不等于碰撞成绩好</span><span class="mk-tag red">两套话语</span></div></div>
```

### 容易混淆

- vs **碰撞测试**：碰撞测试是测量手段，整车安全是被测量的对象与体系；测试怎么撞、星级怎么读，下一张卡专门展开。
- vs **功能安全**：功能安全（ISO 26262）管电控系统自身失效时不出现不合理危害，是与整车碰撞安全相邻的另一套体系，不管碰撞结构与乘员保护。
- vs **ADAS**：ADAS 是主动安全的电子化延伸，只覆盖「避撞」这一层；ADAS 配置高不代表被动碰撞成绩好，反过来也不成立。

### 选择题

某在售车型宣传「C-NCAP 综合得分率超过 90%」，下面哪个理解是对的？

- A. 它说明该车在法规之上加测的更多工况里表现好；能否上市靠的是满足 GB 强制标准，评级不是准入门槛
- B. 它说明该车参加了 C-NCAP 测评才被允许上市，不参加测评的车不能销售
- C. 它说明该车在真实事故中乘员有 90% 的概率不受任何伤害

答案: A

解析: 强制标准是每一辆在售车都必须满足的底线，评级（C-NCAP、C-IASI 等）是在底线之上选取更多更严的工况（如 MPDB 正面碰撞、侧面柱碰撞、行人保护、AEB 场景）做的加测，用得分率在车型间横向比较。得分率测量的是特定试验工况下的表现，既不是上市准入条件，也不能换算成真实事故中的受伤概率。

### 告诉 AI

请按两层框架解释「整车安全」：主动安全（制动与 ABS/ESC、AEB 自动紧急制动、车道保持等）与被动安全（车身吸能与乘员舱、安全带与气囊等约束系统、碰撞后高压断电），并说明法规底线（GB 强制标准）与评级天花板（C-NCAP、C-IASI）的区别。凡引用国家标准，请注明标准号、版本年份与发布、实施时间；凡引用测评结果，请注明机构与规程版本年份。查不到权威出处的数据直接写「未公开」，不要用行业平均值补位，也不要把试验得分换算成真实事故风险。

### 接下来学什么

- [[crash-testing]] —— 下一站：碰撞测试与安全评级，安全怎么被测量、星级怎么读
- [[battery-system]] —— 相关：电池安全是电动车整车安全的新增维度，动力电池主题会展开

### 来源

- GB 38031-2025《电动汽车用动力蓄电池安全要求》发布、2026-07-01 实施，热扩散要求调整为「不起火、不爆炸（仍需报警）」，新增底部撞击测试与快充循环后安全测试（中国政府网转新华社，2025-04-15）：https://www.gov.cn/lianbo/bumen/202504/content_7018797.htm
- GB 11551-2014《汽车正面碰撞的乘员保护》现行，2014-09-03 发布、2015-01-01 实施（国家标准全文公开系统，截至 2026-09 查询）：https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=290A78A7D1665437A160104DCE7FA380
- GB 20072-2024《乘用车后碰撞安全要求》现行，2024-12-31 发布、2026-07-01 实施，全部代替 GB 20072-2006（国家标准全文公开系统，截至 2026-09 查询）：https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=DC53F4F01C79EF0B11F993B4ABD78BEC
- C-NCAP 首版 2006-03-02 发布、中国为全球第六个建立 NCAP 体系的国家/地区、2024 版为最新一代测评规程（中汽测评 C-NCAP 官网「关于我们」，截至 2026-09）：https://www.c-ncap.org.cn/aboutus?columnId=7b969748ec9f442da3e708a0fa56c0f9
- C-IASI《测试评价规程（2026 版）》2026-08-13 发布、2027-03-01 实施，测评维度含耐撞性与维修经济性、车内乘员、车外行人、辅助安全、新能源汽车专项（中保研 C-IASI 官网，2026-08-13）：https://ciasi.org.cn/news/show-125.html
