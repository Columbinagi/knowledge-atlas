## 005. 动力电池

- id: `battery-system`
- 主题: `t4`
- 英文名: Traction Battery

### 你可能会说

> 电池这块我该先知道什么？

### 是什么

整车的能量来源，也是单车里最贵的一块：从电芯的化学体系，到模组与成组，再到电池管理系统与安全设计。

### 详解

- 这是一条主题导言，不是技术词条：只说明这一块讲什么、现在什么状态。
- 目前状态（2026-10-02）：一批共 10 条已全部上线，本主题收官。化学体系类数字随市场变动，引用时以卡内标注的时点与口径为准。

### 先知道

- 无

### 别名

电池、动力电池包

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：本主题的阅读顺序——电芯（化学体系）→ 成组（模组与包）→ BMS（看住电池）→ 安全、寿命与电压平台；四个方框用箭头串成一条线。"><defs><marker id="mk-battery-system-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-battery-system-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-battery-system-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-battery-system-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-battery-system-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-battery-system-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><g transform="translate(0,14)"><rect x="36" y="36" width="110" height="44" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="91" y="62.55" text-anchor="middle" fill="var(--on-brand)">电芯（化学体系）</text><line x1="150" y1="58" x2="186" y2="58" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-battery-system-b)"/><rect x="190" y="36" width="150" height="44" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="265" y="62.55" text-anchor="middle" fill="var(--brand)">成组（模组 → 包）</text><line x1="265" y1="84" x2="265" y2="122" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-battery-system-b)"/><rect x="236" y="126" width="144" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="308" y="152.55" text-anchor="middle" fill="var(--brand)">BMS 看住</text><line x1="234" y1="148" x2="220" y2="148" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-battery-system-b)"/><rect x="36" y="126" width="180" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="126" y="152.55" text-anchor="middle" fill="var(--text-2)">安全 · 寿命 · 电压</text></g></g></svg>
```

### 一句话

从电芯的化学体系到整包与 BMS，再落到安全、寿命和电压平台——这一块按这条线读。


### 演示注解


图注：流程视图——电芯→成组→BMS，再看安全与寿命。

示意图把主题的读法压成一条线：先看电芯（化学体系四类：铁锂、三元、锰铁锂、钠离子），再看成组（模组 → CTP → CTC/CTB），然后看 BMS 怎么把电池看住；安全、寿命、电压平台是本主题最后三张卡。10 张卡都在线（2026-10-02 收官），化学体系的市场份额数字变动快，引用以卡内时点与口径为准。

### 正文分点

#### 这一块讲什么

已上线一批共 10 条（2026-10-02）：电芯 → 磷酸铁锂 → 三元锂 → 锰铁锂 → 钠离子电池 → 成组方式演进 → BMS 电池管理系统 → 热失控 → 电池寿命与衰减 → 电池与电压平台——从「电芯是什么、化学体系怎么分性格」讲到「怎么组包、怎么管住它」，再看安全、寿命与衰减，最后落到「电压平台为什么由电池决定」。

#### 先记住这几个量级

读这一块之前，先把四个量级记在脑子里，后面每张卡的取舍都在这几把尺子上量。

能量密度：这里说的是电芯级质量能量密度，磷酸铁锂约 90–160 Wh/kg、三元约 150–220 Wh/kg（行业技术资料口径，头部量产电芯已做到 205 Wh/kg 上下，截至 2026 年前后）——注意口径是「电芯级」，整包还要打成组折扣，两个数不能混着比。

电压：单体标称电压铁锂约 3.2 V、三元约 3.6–3.7 V；整包平台常见 400 V 与 800 V 两级，串多少节，用平台电压除以单体电压反算（怎么「串」出平台见 [[voltage-platform]]）。

热稳定性：正极分解温度铁锂约 500–800 °C、三元约 200–300 °C，热失控触发温度铁锂约 250–300 °C 以上、三元约 120–200 °C（材料级口径，见 [[lfp]]、[[thermal-runaway]]）——这是化学起点，不是整车安全结论。

寿命：循环寿命按「完整充放电循环、容量衰减到初始值 80%」判终点，铁锂的行业普遍口径在 3000 次以上、三元 1500–2500 次（见 [[battery-degradation]]）。

尺寸也给一个锚：4680 圆柱电芯是直径 46 mm、高 80 mm，18650 是直径 18 mm、高 65 mm——型号数字本身就是「直径 × 高」的尺寸链，所以读到 4680 时它在说形态，不是在说化学（见 [[battery-cell]]）。

#### 标准地基：几份文件撑起这一块

这一块的说法不凭印象，主要落在下面几份标准与规范上。编号与名称要对得上；条款细节以标准正文为准，这里只讲它管什么。

GB 38031-2025《电动汽车用动力蓄电池安全要求》：系统级安全底线，对热扩散提出「不起火、不爆炸」的要求，并覆盖振动、机械冲击、浸水、底部撞击等滥用工况，2026 年 7 月起强制实施（见 [[thermal-runaway]]）。

GB/T 31484-2015《电动汽车用动力蓄电池循环寿命要求及试验方法》：规定循环寿命的试验与判定口径——「衰减到初始容量 80%」这类说法，出处就在这一路试验方法上。

GB/T 31486-2015《电动汽车用动力蓄电池电性能要求及试验方法》：单体电池的室温放电容量、倍率放电、低温放电、荷电保持等电性能试验口径，是「电芯级参数」的基准（见 [[battery-cell]]）。

GB/T 38661-2020《电动汽车用电池管理系统技术条件》：BMS 的功能与性能要求——状态估计、故障诊断、报警与保护，管的是「怎么把电池看住」（见 [[bms]]）。

GB/T 34015《车用动力电池回收利用》：梯次利用与拆解回收的系列规范，回答「电池退役之后去哪」这个问题。

用这些标准记住一条：标准给的是底线与试验口径，不是产品排名。同一条标准下两条化学路线都能合格，差别在成本、能量密度与场景适配。

#### 常见失效与现场判据

主题导言也要知道「这一块会怎么坏」，否则读后面的安全与寿命卡没有落点。三类典型失效，判据都能在现场量出来。

一致性失效（木桶效应）：现象是整包可用容量明显低于「最低单体容量 × 串联节数」，续航先掉、充电时间变长。判据是静置 2 小时后测单体开路电压，极差超过 50 mV（磷酸铁锂平台区、25 °C 附近的工程判据，各厂 BMS 标定不同）；充电末端单体压差进一步拉大即可确认。处置：先做一次完整充放电均衡，仍超标就换模组，并回头检查分选与成组工艺（见 [[battery-cell]]）。

热失控：现象是冒烟、异味、单体温度在数秒内陡升。判据分两层：标准层，GB 38031-2025 以「不起火、不爆炸」作系统级判定；现场层，以温度传感器突升、单体电压骤降、烟雾报警三者同时出现为准，单个信号不足以判定。处置：立即断开高压、疏散人员，按 [[thermal-runaway]] 的流程处置，不要靠近搬动。

绝缘失效：现象是仪表报绝缘故障、充电中断。判据是电池包绝缘电阻低于 100 Ω/V（GB 38031 对绝缘电阻的要求口径，按最大工作电压折算，具体测试条件以标准正文为准）。处置：断开高压维修开关，排查冷却液渗漏、线束磨损与箱体凝露。

#### 三个常见误判

第一个，把电芯参数当整包参数：电芯 205 Wh/kg 不等于整包 205 Wh/kg，成组后要打折，中间隔着结构件、冷却与壳体。

第二个，把化学安全当系统安全：铁锂的化学起点更稳，但新国标下两条路线都要过「不起火、不爆炸」；反过来，也不能因为三元的热失控新闻更多就断定它不合规（见 [[lfp]]、[[ternary]]）。

第三个，把装机份额当技术优劣：份额是成本、供应链与政策的合力，不是性能排名；同一个数字换个统计口径（装机量、产量、交强险）就能差出几个百分点，引用时必须带口径与时点。

### 接下来学什么

- [[battery-cell]] —— 本主题第一条：电芯，从这里开始
- [[start-here]] —— 图鉴总览：三层九主题与当前覆盖情况

### 来源

- GB 38031-2025《电动汽车用动力蓄电池安全要求》（强制性国家标准，2026-07-01 起实施；系统级安全要求，热扩散「不起火、不爆炸」）
- GB/T 31486-2015《电动汽车用动力蓄电池电性能要求及试验方法》（单体电池电性能试验口径；循环寿命的试验方法见 GB/T 31484-2015）
