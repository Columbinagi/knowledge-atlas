## 035. 风阻系数

- id: `drag-coefficient`
- 分类: `c8`
- 英文名: Drag Coefficient

### 你可能会说

> 发布会上老说「风阻系数 0.2 几」，这个数到底在比什么？为什么两台车都标 0.23，跑高速的耗电却能差出一截？

### 是什么

风阻系数（Drag Coefficient，通常写作 Cd）是一个没有单位的数，用来衡量车身造型「迎面切风」的效率——它等于空气阻力除以「½ × 空气密度 × 车速² × 迎风面积」。正因为算法里已经把迎风面积除掉了，它单独并不代表阻力的大小：真正决定实际阻力的是 Cd 与迎风面积 A 的乘积，行业里把这个乘积记作 CdA。

### 详解

- 它描述的是造型效率，不是阻力大小。空气阻力 F = ½ × ρ × v² × Cd × A：Cd 说的是气流被「理顺」的程度，A（迎风面积）说的是车正面有多大，两者相乘才是要顶的那股风。同一台车、同样的车速下，Cd 再低，只要车身更大更高，实际阻力照样可能更大。
- 它被车速放大得很厉害。阻力随车速的平方增长，而克服阻力所需的功率随车速的立方增长：车速从 60km/h 提到 120km/h，速度只翻一倍，阻力变成 4 倍，功率变成 8 倍。所以同一个 Cd，在市区几乎感觉不到，在高速上被急剧放大。
- 它必须先对齐口径才有意义。Cd 不是车的固有属性：同一台阿维塔12，在中国汽研 2025 年 5 月 9 日的风洞公开直播里，按不同配置与车辆状态测出的数值落在 0.2172 到 0.2972 之间。换一套轮毂、动用后视镜、升降空气悬架、开闭进气格栅，都会改动这个数。

### 先知道

- 整车构成（见 [[vehicle-systems]]）
- 车型分级（见 [[vehicle-segments]]）
- 迎风面积与空气密度的含义

### 别名

风阻系数、空气阻力系数、风阻、Cd 值

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="正投影视图：左侧低矮轿车、右侧高大 SUV 的侧视轮廓，两车同标 Cd 0.23；各自车头旁的橙色竖向括号标出迎风高度（轿车小、SUV 大）；地面线下的两条短引线注明迎风面积小与大；顶部写 CdA = Cd × A，说明同一 Cd 下迎风面积越大，实际要顶的风阻越大。"><defs><marker id="mk-drag-coefficient-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-drag-coefficient-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-drag-coefficient-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-drag-coefficient-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-drag-coefficient-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-drag-coefficient-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="10" y1="172" x2="390" y2="172" stroke="var(--gray-4)" stroke-width="1.2"/><path d="M40 172 L40 146 Q40 139 49 137 L74 133 L100 108 Q106 101 114 101 L150 101 Q159 101 163 108 L176 133 L176 172 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><circle cx="66" cy="172" r="11" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="66" cy="172" r="4.5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="150" cy="172" r="11" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="150" cy="172" r="4.5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><path d="M224 172 L224 120 Q224 112 232 110 L236 110 L244 84 Q248 77 256 77 L333 77 Q341 77 345 84 L352 110 L363 110 Q371 112 371 120 L371 172 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><circle cx="244" cy="172" r="12" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="244" cy="172" r="5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="352" cy="172" r="12" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="352" cy="172" r="5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><line x1="126" y1="46" x2="126" y2="99" stroke="var(--text-3)" stroke-width="1"/><text x="126" y="40" text-anchor="middle" fill="var(--text-2)">轿车 · Cd 0.23</text><line x1="300" y1="42" x2="300" y2="75" stroke="var(--text-3)" stroke-width="1"/><text x="300" y="36" text-anchor="middle" fill="var(--text-2)">SUV · Cd 0.23</text><line x1="30" y1="103" x2="30" y2="170" stroke="var(--orange)" stroke-width="1.4"/><path d="M30 99 L27 106 L33 106 Z" fill="var(--orange)" stroke="none" stroke-width="1.6"/><path d="M30 174 L27 167 L33 167 Z" fill="var(--orange)" stroke="none" stroke-width="1.6"/><line x1="210" y1="79" x2="210" y2="170" stroke="var(--orange)" stroke-width="1.4"/><path d="M210 75 L207 82 L213 82 Z" fill="var(--orange)" stroke="none" stroke-width="1.6"/><path d="M210 174 L207 167 L213 167 Z" fill="var(--orange)" stroke="none" stroke-width="1.6"/><line x1="30" y1="196" x2="30" y2="175" stroke="var(--text-3)" stroke-width="1"/><text x="6" y="210" fill="var(--text-2)">迎风面积小</text><line x1="210" y1="196" x2="210" y2="175" stroke="var(--text-3)" stroke-width="1"/><text x="186" y="210" fill="var(--text-2)">迎风面积大</text><text x="200" y="20" font-size="12" text-anchor="middle" fill="var(--text-3)">CdA = Cd × A</text></g></svg>
```

### 一句话

Cd 说的是造型效率，迎风面积说的是车有多大；两个乘起来才是真正要顶的那股风——所以别拿一个 Cd 去比两台车，先把它换算成 CdA。

### 演示注解


图注：正投影视图——同为 Cd 0.23，面积越大 CdA 越大。

示意图：两种车身轮廓与迎风高度均为示意，两车同标「Cd 0.23」是为了说明 Cd 单独不决定阻力（市场上轿车与 SUV 标称同一水平 Cd 的情形确实存在）；图中未画出车尾气流分离与涡流的位置，也未画出底盘、轮拱与后视镜等细节件。

旧图底部的完整阻力式（空气阻力 = ½ × 空气密度 × 车速² × Cd × A）与「克服阻力所需功率随车速立方涨」一句不再上屏；两车同标 Cd 0.23 只为说明 Cd 单独不决定阻力，车身轮廓与迎风高度括号都是简化示意。

### 主线位置

当前: 4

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

#### Cd 是「效率」，CdA 才是「阻力」

Cd 的算法已经把迎风面积除掉了：Cd = 空气阻力 ÷（½ × 空气密度 × 车速² × 迎风面积）。换句话说，它回答的是「每平方米迎风面积、每单位气流动压，会产生多少阻力」，是一个纯粹的无量纲效率指标。这解释了一个反常识的现象：一些追求下压力的跑车，Cd 反而高于普通家用轿车，却未必更费——因为它的迎风面积小得多，而且它本来就不打算把风「让」过去。反过来，一台 Cd 很漂亮的 SUV，实际阻力也未必低于一台 Cd 平庸的轿车。

所以比较两台车的空气阻力，正确的做法是先把 Cd 换算成 CdA：CdA = Cd × 迎风面积，单位是平方米，同一车速下数值越小，实际阻力越小。麻烦在于厂商公布 Cd 的多、公布迎风面积的少——迎风面积要在风洞里连同阻力一起测，一般不单独作为宣传口径。查不到时就应当写「未公开」，而不要拿车宽乘以车高去反推一个看起来精确的数：那是估算，不是数据，两者在结论上会被混为一谈。

#### 为什么高速上它突然变成主角

风阻对车速是平方关系，对功率是立方关系：60km/h 提到 120km/h，车速只翻一倍，空气阻力变成 4 倍，克服它所需的功率变成 8 倍。低速时电耗主要花在滚动阻力与起步加速上；车速一上百，空气阻力就成了行驶阻力里占比最高的一项——这是中国汽研风洞中心对高速工况的公开表述（2025-09-16）。

对纯电动车，这一项的代价直接落在续航上。中国汽研引用《国际清洁交通委员会（ICCT）白皮书》的口径：车辆风阻每降低 10%，油耗大约下降 2.6%，二氧化碳排放相应减少约 3%；对新能源车而言，低风阻还意味着电耗更低、续航更长，并可能让动力电池少背一些电量。要注意「降 10% 换来多少」这类换算对测试工况非常敏感：综合工况与 120km/h 等速工况不是一回事。以蔚来工程师给出的测算为例，一台续航 700km 的纯电轿车风阻降 10%，综合工况续航约提升 3%，而在 120km/h 等速工况下约提升 8%（经济日报转述，2025-05-12）——引用时必须带上工况前提，否则数字无法复现。

#### 同一个「0.2 几」，为什么不能直接比

因为数字的取得条件并不统一。国内目前关于风阻系数测试的口径，主要来自中国汽车工程学会的团体标准 T/CSAE 146—2020《汽车整车空气动力学风洞试验 气动力风洞试验方法》，其基准工况是风速 120km/h，同时模拟路面与车轮转速；行业里也常用 160km/h。同一个车型在不同风洞、不同风速、不同车辆状态下测出的结果可以有明显偏差——这正是 2025 年阿维塔12 风阻争议的焦点，同一台车在公开直播中六个工况测出的数值跨越了 0.08 左右。

因此读到任何一个 Cd，先问三件事：什么风速、什么车辆状态（轮毂、后视镜、悬架高度、进气格栅开闭）、是不是量产状态。宣传口径通常会取「最好看的那一个配置」：蔚来 ET7 官方公布的量产车成绩是 0.208（2021-10-19），比亚迪 SEAL 官方标称 0.219 Cd（2023），这类数字往往对应特定轮毂与空气动力学件，换一套配置就会变。至于怎么把它降下来，手段基本是名词级的几处：封闭式前脸、隐藏式门把手、低风阻轮毂、平整底盘、后视镜造型——每一处都只贡献很小的一点，所以越到低处越难降。

#### 量产车风阻「跑偏」：现象、判据与处置

现象：开发阶段风洞目标 Cd 0.21，量产车按同一基准复测却落到 0.23 上下，高速续航比目标短一截；或者同一配置的两台车，一台 Cd 正常、另一台明显偏高。

判据（现场怎么判）：在同一风洞、同一风速（120 km/h，按 T/CSAE 146—2020 的基准工况）、同一车辆状态下做三组对照——① 用胶带临时封住前脸格栅、门缝与底盘护板接缝后复测，Cd 下降 ≥0.005（约 2%）即判定该处是主要泄漏源；② 实测量产车与工程样车 Cd 差 >0.01（相对 4%–5%），判定为超差；③ 用高度尺量四轮处车身高度，与设计值差 >10 mm、或左右差 >5 mm，判定为悬架/装配超差，先复调再复测。续航侧的换算：按「120 km/h 等速下 Cd 降 10% 续航约升 8%」折算，Cd 涨 5% 对应续航约少 4%（以上阈值属企业内控口径，不是国标限值）。

处置与预防：按申报配置恢复空气动力学件（轮毂、后视镜、格栅状态、底盘护板）并复测确认；主动格栅在 120 km/h 应处关闭位，若卡在开启位则重新标定或更换执行器；把空气动力学件写进配置矩阵与 BOM 锁定，量产抽检把 Cd/CdA 列为例测项，前脸与门缝的面差、间隙纳入下线检测。

### 使用场景

**什么时候用**

- 比较两台车的高速能耗时，先把 Cd 换算成 CdA 再比

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>只看 Cd</span><span class="mk-tag gray">造型效率</span></div><div class="mk-row between"><span>Cd × 迎风面积</span><span class="mk-tag blue">实际阻力（CdA）</span></div></div>
```

- 读到一个 Cd 数字时，先问它的风速与车辆状态

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>风速（120 或 160km/h）</span><span class="mk-line" style="width:58%"></span></div><div class="mk-row"><span>轮毂与后视镜</span><span class="mk-line" style="width:46%"></span></div><div class="mk-row"><span>悬架高度与格栅状态</span><span class="mk-line" style="width:36%"></span></div></div>
```

**什么时候不用**

- 拿 Cd 当整车水平的总评：它只管气动效率这一路

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Cd 0.21</span><span class="mk-tag blue">气动效率</span></div><div class="mk-row between"><span>「所以这台车全面更强」</span><span class="mk-tag red">不成立</span></div></div>
```

- 用不同口径的 Cd 直接排序「谁风阻更低」

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>A 车 0.208（低风阻轮毂）</span><span class="mk-tag orange">特定配置</span></div><div class="mk-row between"><span>B 车 0.29（量产标配）</span><span class="mk-tag red">口径不同</span></div></div>
```

### 容易混淆

- vs **CdA**：Cd 是无量纲的效率系数，CdA 是 Cd 乘上迎风面积后的结果，单位是平方米，直接对应实际阻力。两台车 Cd 相同而 CdA 不同是常态——车越大越高，迎风面积就越大。看到「风阻 0.23」要先弄清说的是哪一个，两者之间差着一个迎风面积。
- vs **风噪**：风阻管「推得动吗」（能耗与续航），风噪管「吵不吵」（气动噪声，属于 NVH）。两者同源于车身周围的气流，通常也在同一次风洞测试里一起测，但并不是一回事：中国汽研把「低风阻」与「低风噪」分开、各评十款车（2025-09-16），就是因为造型上的一处改动可能压低了阻力却抬高了噪声。
- vs **下压力（气动升力）**：风阻是气流在行驶方向上的分力，下压力是垂直方向、把车压向地面的那一部分。两者常常互相牵制——压低风阻往往要牺牲下压力，追求高速稳定性的车会主动接受更高的 Cd。所以低风阻只是气动设计的一个目标，不等同于设计更好。

### 选择题

两台车都标称风阻系数 0.23，能否据此判断它们在同一车速下的空气阻力一样大？

- A. 能，Cd 相同，同车速下阻力就相同
- B. 不能，还要看各自的迎风面积 A，实际阻力由 Cd × A（CdA）决定
- C. 不能，因为还要把车速换算成 m/s 之后才能比较

答案: B

解析: 空气阻力 F = ½ × 空气密度 × 车速² × Cd × A，Cd 只是其中一个乘数，迎风面积 A 也在里面。Cd 相同的两台车，只要一大一小，实际阻力就不同。此外还有两个前提：两个 Cd 必须是在可比的风速与车辆状态下测得的，否则连 Cd 本身都不宜直接比。

### 告诉 AI

请解释某款车的风阻时，先说明它的 Cd 是在什么风速、什么车辆状态（轮毂、后视镜、悬架高度、进气格栅开闭）下测得的，以及是否量产状态；若要比较两台车，请把 Cd 换算成 CdA（Cd × 迎风面积）再比——迎风面积查不到就写「未公开」，不要用车宽乘以车高反推一个精确数字。凡引用具体数值，请给出官方或第三方机构来源与时间锚点；涉及「风阻降多少、续航提升多少」时，请同时说明测试工况。

### 接下来学什么

- [[vehicle-mass]] —— 整车质量：另一项决定能耗与性能的整车属性（整备质量 / 总质量）
- [[vehicle-segments]] —— 回看：轿车与 SUV 的迎风面积为什么差这么多

### 来源

- 风洞测试基准工况 120km/h 与 T/CSAE 146—2020，及国内风阻测试长期缺乏统一国标的现状（第一财经「揭秘风洞测试江湖」，经央广网转载，2025-05-12）：http://auto.cnr.cn/2015xc/20250512/t20250512_527166609.shtml
- 中国汽研发布「2025 年度十佳低风阻低风噪车型」：中国品牌新车型风阻系数总体处于 0.2—0.3Cd、燃油车时代通常 0.25—0.4Cd、高速时空气阻力通常是各类外力中占比最高的一种、《ICCT 白皮书》风阻降 10% 油耗降 2.6% 的口径（科技日报，2025-09-16）：http://www.stdaily.com/web/gdxw/2025-09/16/content_401807.html
- 阿维塔12 风洞测试公开直播：同一台车六种工况实测 0.2172—0.2972，以及蔚来工程师关于「120km/h 等速下风阻降 10% 续航约提升 8%」的测算转述（经济日报，2025-05-12）：https://www.jingjiribao.cn/static/detail.jsp?id=585705
- 蔚来 ET7 风阻系数 0.208（蔚来官方博客，2021-10-19）：https://us.nio.com/blog/nios-continuous-innovations-and-power-solutions
- 比亚迪 SEAL 风阻系数 0.219 Cd（比亚迪官方规格文件，2023）：https://www.byd.com/material/byd-site/zm/product/seal-rhd/BYD%20SEAL%20Vehicle%20Specifications.pdf