## 055. 效率 MAP

- id: `efficiency-map`
- 分类: `c4`
- 英文名: Efficiency Map

### 你可能会说

> 宣传页上那张彩色等高线图（效率 MAP）到底怎么看？为什么工程师都盯着它？

### 是什么

效率 MAP 是把电机在每个「转速 × 扭矩」工作点的效率实测出来、再连成等效率线的平面图——峰值效率只是图上的一个点，这张图讲的是整个工作域里效率的地形。

### 详解

- 怎么测出来的：按 GB/T 18488.2 在台架上把全转速—扭矩域划出数十到上百个测点，逐点稳态运行、量输入电功率与输出机械功率，效率相除，最后插值连成等高线。电机本体、控制器、系统三张 MAP 分开测，损耗各归各。
- 怎么读：横轴转速、纵轴扭矩，闭合曲线是等效率线；图中部那块「高原」是高效区，高原的最高点就是峰值效率。低速大扭矩区与高速弱磁区效率明显掉下去——这两个「洼地」也是 MAP 的一部分。
- 为什么它是电驱的核心评价工具：车的工作点散布全图，GB/T 18488-2024 考核「高效工作区（效率不低于 85%）占总工作区的百分比」，考核的就是面积而不是那个最高点。

### 先知道

- 永磁同步电机（见 [[pmsm]]）
- 减速器（见 [[reducer]]）
- 等高线图的读法

### 别名

效率图、效率场、MAP 图

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="曲线视图：横轴转速、纵轴扭矩的效率 MAP 示意——外圈是 85% 等值线，内圈是 90% 等值线，中心用点标出峰值位置，高效区落在中低转速、中高扭矩一带。"><defs><marker id="mk-055-emap-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-055-emap-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-055-emap-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-055-emap-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-055-emap-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-055-emap-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="60" y1="178" x2="60" y2="44" stroke="var(--text-3)" stroke-width="1.2" marker-end="url(#mk-055-emap-t3)"/><line x1="58" y1="176" x2="364" y2="176" stroke="var(--text-3)" stroke-width="1.2" marker-end="url(#mk-055-emap-t3)"/><ellipse cx="195" cy="112" rx="125" ry="48" fill="var(--brand-light)" fill-opacity="0.35" stroke="var(--brand)" stroke-width="1.4"/><ellipse cx="185" cy="104" rx="62" ry="26" fill="var(--brand)" fill-opacity="0.1" stroke="var(--brand)" stroke-width="1.4"/><circle cx="185" cy="104" r="4" fill="var(--orange)" stroke="none" stroke-width="0"/><text x="52" y="38" text-anchor="end" fill="var(--text-2)">扭矩</text><text x="364" y="198" text-anchor="end" fill="var(--text-2)">转速</text><text x="100" y="136" font-size="12" text-anchor="middle" fill="var(--text-2)">高效区</text><text x="296" y="40" font-size="12" fill="var(--brand)">85% 等值线</text><line x1="294" y1="44" x2="283" y2="78" stroke="var(--brand)" stroke-width="1"/><text x="296" y="66" font-size="12" fill="var(--brand)">90% 等值线</text><line x1="294" y1="70" x2="234" y2="89" stroke="var(--brand)" stroke-width="1"/><text x="196" y="108" font-size="12" fill="var(--orange)">峰值</text><line x1="194" y1="108" x2="189" y2="105" stroke="var(--orange)" stroke-width="1"/></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="曲线视图：效率 MAP 上叠加一次 CLTC 循环的工况点——外圈 85% 等值线围成高效区，城市工况点密集落在高效区内，高速巡航点落在右侧高效区之外的弱磁区。"><defs><marker id="t4-efficiency-map-ax" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="60" y1="178" x2="60" y2="44" stroke="var(--text-3)" stroke-width="1.2" marker-end="url(#t4-efficiency-map-ax)"/><line x1="58" y1="176" x2="364" y2="176" stroke="var(--text-3)" stroke-width="1.2" marker-end="url(#t4-efficiency-map-ax)"/><ellipse cx="175" cy="104" rx="108" ry="42" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><g fill="var(--text-2)"><circle cx="134" cy="131" r="2.2"/><circle cx="172.2" cy="112.8" r="2.2"/><circle cx="150.1" cy="79.8" r="2.2"/><circle cx="165.7" cy="106.3" r="2.2"/><circle cx="177.6" cy="90.4" r="2.2"/><circle cx="164.7" cy="83.4" r="2.2"/><circle cx="139.7" cy="97.8" r="2.2"/><circle cx="234.3" cy="91.7" r="2.2"/><circle cx="174.3" cy="72.8" r="2.2"/><circle cx="227.6" cy="115.4" r="2.2"/><circle cx="183.9" cy="111.6" r="2.2"/><circle cx="148.2" cy="100.7" r="2.2"/><circle cx="250.3" cy="91.8" r="2.2"/><circle cx="175.3" cy="119.8" r="2.2"/><circle cx="224.4" cy="125.7" r="2.2"/><circle cx="131.6" cy="122.7" r="2.2"/><circle cx="221.3" cy="98.9" r="2.2"/><circle cx="145.9" cy="111.5" r="2.2"/><circle cx="208.3" cy="85.5" r="2.2"/><circle cx="169.1" cy="125.7" r="2.2"/><circle cx="217.9" cy="88.9" r="2.2"/><circle cx="116.4" cy="121" r="2.2"/><circle cx="143.7" cy="126.9" r="2.2"/><circle cx="202.7" cy="126.5" r="2.2"/><circle cx="134.9" cy="77.8" r="2.2"/><circle cx="231.7" cy="81.9" r="2.2"/><circle cx="141.3" cy="119.2" r="2.2"/><circle cx="220.3" cy="116.4" r="2.2"/><circle cx="125.6" cy="78.7" r="2.2"/><circle cx="198" cy="103.2" r="2.2"/><circle cx="234.4" cy="125.3" r="2.2"/><circle cx="219" cy="106.9" r="2.2"/><circle cx="151.9" cy="130.2" r="2.2"/><circle cx="187.9" cy="90.7" r="2.2"/><circle cx="98.6" cy="100.9" r="2.2"/><circle cx="218.2" cy="130.7" r="2.2"/><circle cx="173.1" cy="132.5" r="2.2"/><circle cx="184.8" cy="125.7" r="2.2"/><circle cx="105.9" cy="115" r="2.2"/><circle cx="226.3" cy="86.8" r="2.2"/></g><g fill="var(--orange)"><circle cx="322" cy="114" r="2.2"/><circle cx="340.6" cy="129.8" r="2.2"/><circle cx="338.1" cy="140.8" r="2.2"/><circle cx="321.7" cy="143.5" r="2.2"/><circle cx="332.2" cy="131.5" r="2.2"/><circle cx="333.4" cy="117.4" r="2.2"/><circle cx="315.9" cy="121.7" r="2.2"/><circle cx="324.3" cy="127.1" r="2.2"/><circle cx="303.1" cy="130.3" r="2.2"/><circle cx="341" cy="147.3" r="2.2"/><circle cx="325.1" cy="136.4" r="2.2"/><circle cx="315.2" cy="146.2" r="2.2"/></g><line x1="90" y1="64" x2="90" y2="78.1" stroke="var(--text-2)" stroke-width="1"/><line x1="104" y1="154" x2="134" y2="131" stroke="var(--text-2)" stroke-width="1"/><line x1="322" y1="46" x2="322" y2="114" stroke="var(--orange)" stroke-width="1"/><text x="52" y="38" text-anchor="end" fill="var(--text-2)">扭矩</text><text x="64" y="58" fill="var(--text-2)">高效区</text><text x="64" y="168" fill="var(--text-2)">城市工况</text><text x="394" y="38" text-anchor="end" fill="var(--orange)">高速巡航（弱磁区）</text><text x="364" y="198" text-anchor="end" fill="var(--text-2)">转速</text></g></svg>
```

### 一句话

峰值效率只是图上一个点，车却跑遍全图——评价电机看的是高效区的「面积」，不是最高的那个「点」。

### 演示注解


图注：曲线视图——等效率线套住高效区，中心为峰值（示意）。

示意图：等效率线为典型形态（峰值与高效区位置为常见量级），非某款产品的实测 MAP；实际 MAP 用颜色梯度表达，此处用等值线简化。

旧图撤下的标注记于此。① 轴刻度（扭矩 0–300 Nm、转速 0–20000 rpm）——只是典型量级，不是本图要说的信息，已删。② 七个「常用工况点（示意）」——把 CLTC 工况点叠到 MAP 上讲的是「车实际住在图哪一角」，属于正文「正文分点」第三节的内容；本图只回答「效率的地形长什么样」，故删。③ 旧图的四圈等值线（97% / 95% / 90% / 85%）简化为两圈：85% 是 GB/T 18488-2024 的高效区门槛（正文有口径），90% 是正文提到的另一条常用统计线；93% 及更高的圈正文没有给出阈值，不画。④ 旧图「峰值 ≈97%」的数字不再标在图上（该数值见正文使用场景的示例口径），只保留「峰值」二字与中心点，避免把单点当结论。

看图要点：等效率线越靠中心效率越高；高效区是一块面积、不是一个点。低速大扭矩与高速弱磁两端的「洼地」用外圈之外的空白示意，未单独标注。

图注：曲线视图——工况落点：城市工况点聚在高效区内，高速巡航点落在高效区外。

示意：两团散点只表工况点落区的相对位置与疏密，不是某款车的实测工况点；外圈等值线即 85% 高效区门槛（GB/T 18488-2024），数值与出处见正文「为什么看「高效区占比」，不看峰值点」。

### 主线位置

当前: 7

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

#### 这张图怎么读，又是怎么来的

读图三步：先看坐标（横轴转速、纵轴扭矩，每个点是一个工作点）；再看等效率线（同一条线上效率相同，越靠中心越高）；最后看高效区的位置与面积。典型形态是：高效「高原」落在中低转速、中高扭矩一带——恰好是城市通勤最常用的区间；低速大扭矩（起步）与高速弱磁（极速巡航）两端效率明显下降。

它不是画出来的，是测出来的：台架上把整个工作域划成网格，逐点稳态运行、量进出的功率、算效率，再插值连线。GB/T 18488.2 对这套流程有完整规定，而且电机本体、控制器、系统三张图分开出——哪一段拖后腿，图上一目了然。

#### 为什么看「高效区占比」，不看峰值点

因为电耗是「按工况加权」的结果。车一年到头跑的转速—扭矩组合，只占 MAP 上的一小片；这一片落在高原里，电耗才真好看。国标的口径也跟着这个逻辑走：GB/T 18488-2024 规定额定电压下系统最高效率不低于 85%，高效工作区（效率不低于 85%）占总工作区的百分比按产品技术文件规定——考核对象是面积。中国汽车工程学会的能效分级方法里，还给出了用网格法数格子算占比的统一算法。

读宣传数字时要补两个问题：一是阈值——「高效区占比 88%」是按 85% 线算的还是按 90% 线算的？阈值不同，占比不可比。二是对象——电机本体的高效区和含控制器、减速器的系统级高效区不是一回事。两个问题不问清，数字之间没有可比性。

#### 工况点落在图上哪里，整车电耗就长什么样

把一次 CLTC 循环的工况点叠到 MAP 上，就是一张「这辆车实际住在哪里」的地图（见顶部「工况落点」图）：城市工况密集落在高原，电耗扎实；高速巡航被甩进右侧的弱磁区，效率下降——高速电耗偏高在 MAP 上有直接的解释。

MAP 还会和速比联动：减速器把横轴按速比缩放后映射到车轮。同样的电机 MAP，配不同的速比，整车落在图上的区域就不同——所以「电机 MAP + 速比」放在一起看，才是完整的整车效率故事。这也是为什么 MAP 是主线里承上启下的一张图：电机的本体设计（前六条）最终都要落到这张图上被检验。

#### 两种「对不上」：失效现象与现场判据

最常见的失效不是电机坏了，而是「MAP 漂亮、实车不省电」。现象：宣传峰值 97%、高效区占比也高，实车高速电耗却明显偏高。现场判据：把整车 CAN 记录的转速—扭矩点叠回 MAP——若高速巡航段工作点大量落在 85% 等值线之外，或按工况加权的系统效率比台架最高效率低 8 个百分点以上（典型量级，随车型不同），就说明评价用的是「全图面积」，而车实际只住在「图的一角」。处置：选型阶段按工况加权效率比较，而不是按全域面积比；技术协议里同时锁定 MAP 的测试条件（母线电压、冷却液温度）与系统最高效率 ≥85% 的门槛——后者是 GB/T 18488-2024《电动汽车用驱动电机系统》的要求，前者不锁，两张图就没有可比性。

第二种是边界条件下的效率塌陷。现象：冷态台架 MAP 合格，热态或低电压时动力受限、电耗上升。判据：冷却液升到 65 °C、母线电压降到最低工作电压时，同一工作点效率比 25 °C 额定电压下低 2–3 个百分点以上（工程经验量级，非标准限值），或系统最高效率跌破 85%。处置：要求供应商补交热态与低电压 MAP，热管理按持续功率而不是峰值功率设计；否则台架与实车两张图永远对不上。

### 使用场景

**什么时候用**

- 看到「高效区占比 XX%」的宣传，先问阈值与对象

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag orange">占比 88%</span><span class="mk-tag gray">按哪条线？</span></div><div class="mk-row between"><span>阈值</span><span class="mk-tag blue">≥85% / ≥90% 不可互比</span></div><div class="mk-row between"><span>对象</span><span class="mk-tag gray">电机本体 / 系统级</span></div></div>
```

- 用 CLTC 工况点的落图位置，预判真实电耗

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag green">城市工况</span><span>落在高效高原</span></div><div class="mk-row between"><span class="mk-tag orange">高速巡航</span><span>进入弱磁洼地</span></div></div>
```

**什么时候不用**

- 拿峰值效率当整车效率表现

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">峰值 97%</span><span>单一工况点</span></div><div class="mk-row between"><span class="mk-tag gray">整车电耗</span><span class="mk-tag gray">全工况加权</span></div></div>
```

- 拿不同阈值的高效区占比直接横比

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">A：88%（≥85%）</span><span class="mk-tag gray">阈值 85%</span></div><div class="mk-row between"><span class="mk-tag red">B：80%（≥90%）</span><span class="mk-tag gray">阈值 90%</span></div><div class="mk-alert">⚠ 阈值不同，占比不可比</div></div>
```

### 容易混淆

- vs **峰值效率**：一个是图上的最高点，一个是整张图的地形。峰值效率好看不等于常用工况效率高。
- vs **发动机万有特性图**：同构概念（燃油机版叫 BSFC 图）。差别在量级：燃油机高效区约 25%–40% 且很窄，电机 85%–97% 且宽得多——这正是电车敢用单挡减速器、油车必须多挡的根本原因。
- vs **工况加权效率**：MAP 是一张图，工况加权效率是按工况分布把图上各点效率加权算出来的一个数。前者是地形，后者是你要住的房子的平均采光。

### 选择题

同口径下对比两台电机：A 峰值效率 97.5%、高效区占比 82%；B 峰值效率 96.8%、高效区占比 90%。某款以城市通勤为主的车，用哪台的电耗大概率更好？

- A. A，峰值效率更高
- B. B，常用工况大概率更多落在它更大的高效区里
- C. 无法判断，因为效率都是测不准的

答案: B

解析: 峰值效率是单一工况点的数字，城市通勤车的工作点散布在中低速中低扭矩区域——高效区占比高 8 个百分点的 B，把这些常用点罩住的机会更大。C 错在否认测量本身：MAP 是台架按标准方法逐点实测的，口径对齐后可比。

### 告诉 AI

查某款车驱动电机的效率信息：峰值效率、高效区占比及其阈值口径（按 ≥85% 还是 ≥90% 统计）、对象是电机本体还是系统级、CLTC 工况效率或实际电耗反馈，逐项注明来源与发布时间。查不到的项目直接写「未公开」，不要用峰值效率替高效区占比补位。

### 接下来学什么

- [[motor-evaluation]] —— 下一站：把效率放回整套评价指标里，看它们怎么互相牵制
- [[reducer]] —— 回上一站：速比怎么把这张图映射到车轮

### 来源

- GB/T 18488-2024《电动汽车用驱动电机系统》官方全文：最高效率不低于 85%、高效工作区占比、峰值持续时间（M1/N1 类 10 s）等条款（国家标准全文公开系统）：https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=357BEAB88E0A32A0375FE08E07DA5648
- 《电动汽车用驱动电机系统及电驱动总成能效等级和试验方法》报批稿：85% 等值线与网格法计算高效区面积占比（中国汽车工程学会）：http://img.sae-china.org/web/2020/06/%E3%80%8A%E7%94%B5%E5%8A%A8%E6%B1%BD%E8%BD%A6%E7%94%A8%E9%A9%B1%E5%8A%A8%E7%94%B5%E6%9C%BA%E7%B3%BB%E7%BB%9F%E5%8F%8A%E7%94%B5%E9%A9%B1%E5%8A%A8%E6%80%BB%E6%88%90%E8%83%BD%E6%95%88%E7%AD%89%E7%BA%A7%E5%92%8C%E8%AF%95%E9%AA%8C%E6%96%B9%E6%B3%95%E3%80%8B%E2%80%94%E2%80%94%E6%8A%A5%E6%89%B9%E7%A8%BF.pdf
- 效率 MAP 的台架测试方法与高效工作区统计口径解读（GB/T 18488.2 高效工作区测试；英飞凌开发者社区技术文章）：https://community.infineon.com/t5/%E5%8D%9A%E5%AE%A2/%E7%BB%AD%E8%88%AA%E9%97%AE%E9%A2%98%E6%88%90%E5%BF%83%E5%A4%B4%E5%88%BA-%E7%94%B5%E5%8A%A8%E6%B1%BD%E8%BD%A6%E7%9A%84%E5%8A%A8%E5%8A%9B%E6%80%BB%E6%88%90%E6%95%88%E7%8E%87%E6%9C%89%E5%95%A5%E7%8C%AB%E8%85%BB/ba-p/543766
- 电机 MAP 形态解读：高效区位置、低速与高速效率洼地、电压对功率曲线的影响（中国质量新闻网，2026-06-24）：https://www.cqn.com.cn/auto/content/2026-06/24/content_9162182.htm
- 效率 MAP 与日常驾驶电耗的关系解读：城市高原区与高速洼地（行业科普整理）：http://www.xxmr.cn/news/133328
