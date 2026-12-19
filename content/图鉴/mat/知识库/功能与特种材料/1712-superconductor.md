## 1712. 超导材料

- id: `superconductor`
- 主题: `t7`
- 英文名: Superconducting material

### 是什么
超导材料在临界温度以下电阻真正为零——直流输电零损耗；同时完全排出体内磁通（迈斯纳效应），能稳定承载巨大电流产生强磁场。MRI、聚变装置、磁悬浮背后的「磁场制造者」。它不是一种常温可用的材料，而是一组被低温圈住的工作状态：温度、磁场、电流密度任一越界，超导态即告消失，电阻与磁通同时回来。实用上分两代体系：低温超导（NbTi、Nb3Sn，靠液氦冷却）工艺成熟、成本可控；高温超导（YBCO 与 REBCO 带材）可用液氮或传导冷却，场强上限更高，价格也更贵，「高温」只是相对液氦而言。

### 别名
超导体、低温超导 NbTi/Nb3Sn、高温超导 YBCO/REBCO

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="超导材料示意：温度降到临界温度 Tc 时电阻陡降为零而铜只降到残阻，同时迈斯纳效应把磁力线排出体外使磁铁悬浮；NbTi 需液氦、YBCO 液氮即可，三个临界值任一越界即失超"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">超导：零电阻 + 排磁的「有条件状态」</text><line x1="50" y1="36" x2="50" y2="160" stroke="var(--border)" stroke-width="1.5"/><line x1="50" y1="160" x2="230" y2="160" stroke="var(--border)" stroke-width="1.5"/><text x="36" y="48" text-anchor="middle" font-size="12" fill="var(--text-3)">电阻</text><text x="222" y="172" text-anchor="middle" font-size="12" fill="var(--text-3)">温度</text><line x1="140" y1="160" x2="140" y2="70" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/><text x="140" y="172" text-anchor="middle" font-size="12" fill="var(--text-3)">Tc</text><path d="M60 62 Q140 84 225 96" stroke="var(--text-3)" fill="none" stroke-width="1.5" stroke-dasharray="5 3"/><text x="196" y="72" text-anchor="middle" font-size="12" fill="var(--text-3)">铜：残阻不为零</text><path d="M60 62 Q104 72 136 82 L146 86 Q150 100 150 158 L225 158" stroke="var(--brand)" fill="none" stroke-width="2"/><text x="192" y="132" text-anchor="middle" font-size="12" fill="var(--brand)">超导：Tc 陡降为零</text><rect x="298" y="76" width="46" height="14" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.5"/><text x="321" y="86" text-anchor="middle" font-size="12" fill="var(--orange)">磁铁</text><path d="M300 90 Q268 100 266 116" stroke="var(--orange)" fill="none" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M342 90 Q374 100 376 116" stroke="var(--orange)" fill="none" stroke-width="1.2" stroke-dasharray="4 3"/><rect x="266" y="118" width="110" height="20" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/><text x="321" y="131" text-anchor="middle" font-size="12" fill="var(--brand)">超导体</text><text x="360" y="84" text-anchor="start" font-size="12" fill="var(--text-2)">悬浮</text><text x="321" y="170" text-anchor="middle" font-size="12" fill="var(--text-3)">迈斯纳：磁力线被排出体外</text><text x="200" y="155" text-anchor="middle" font-size="12" fill="var(--text-2)">NbTi 9.2 K 用液氦；YBCO 92 K 液氮（77 K）即可</text><text x="200" y="186" text-anchor="middle" font-size="12" fill="var(--text-3)">Tc·临界磁场·临界电流任一越界即失超——失超保护是磁体标配</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">磁场制造者：MRI、聚变约束、磁悬浮——强场几乎只有超导</text></svg>
```

### 一句话
降到临界温度 Tc，电阻不是变小而是真正归零、电流可以「锁死」永续稳场；迈斯纳效应再把磁力线排出体外——零电阻与抗磁性让超导成为 MRI、聚变与磁悬浮背后的磁场制造者，代价是永远离不开低温系统。

### 演示注解
看图：左图品牌色曲线在 Tc 处垂直跌到零轴、灰虚线是铜只降到残阻；右侧磁铁悬浮在超导体上方、磁力线绕道走——两大效应一图各占一半。

### 正文分点
#### 超导是「有条件的状态」
三个临界值圈定工作区：临界温度 Tc、临界磁场、临界电流密度——任一越界超导即消失。所谓「高温超导」只是相对液氦（4.2 K）而言：YBCO 92 K 已能用便宜的液氮（77 K）冷却，「高温」不等于室温。工程上真正在跑的是三类：NbTi（Tc 9.2 K）加工性好、成本可控，是 MRI 与科研磁体的绝对主力；Nb3Sn 场强更高、但更脆更贵；REBCO 带材把上临界场推到几十特斯拉——聚变强场路线的宠儿。三种材料对应三个场强档，选型时先定场强。

#### 强电应用是主战场
零电阻意味着线圈可以「锁流」永续运转：MRI 磁体 1.5–3 T 稳定场、托卡马克聚变装置的约束磁体、磁悬浮列车与超导输电示范线——强磁场几乎是超导的代名词。它省的不只是电费：同样场强下超导磁体体积与重量远小于铜线圈，磁体设计才能做得紧凑。弱电侧同样重要：SQUID 能测到 10⁻¹⁴ T 量级（脑磁图），超导量子比特是量子计算的主流路线。同一种材料，强电要的是电流密度，弱电要的是低噪声与相干性，两条线的材料形态完全不同。

#### 工程账
低温系统是固定成本：液氦昂贵、补给困难，制冷机要常年跑，所以现代磁体多配制冷机做闭循环，电耗与维护都要算进全生命周期。更凶险的是失超——局部一点变回常态电阻，全部储能瞬间变成焦耳热，磁体可能烧毁，失超保护（检测、加热驱散、能量泄放）是每个超导磁体的标配课题。材料侧，REBCO 带材的制造成本与长度一致性仍是规模化应用的瓶颈；NbTi 便宜但场强上不去，两条路线各有阵地。

#### 怎么选与前沿
选型先看场强与孔径：3 T 以下的常规 MRI 与科研磁体，NbTi 性价比最高；15 T 以上的强场科研与聚变，Nb3Sn 与 REBCO 混搭；需要高场且高温运行，REBCO 带材几乎唯一。前沿集中在三处：REBCO 带材降本与接头技术（聚变磁体越长越怕接头电阻）、高温超导磁体无液氦化（靠制冷机传导冷却）、超导电力设备示范（限流器、电机、输电）。工程落地还要看磁体绕制、浸渍与失超保护，材料好不等于磁体好用。室温超导目前没有可复现的材料，相关宣称以未获独立复现看待。

### 使用场景
**什么时候用**

- MRI 与科研强磁体、聚变约束磁体、量子器件、超导输电示范
- 医疗与科研强磁场（MRI、NMR、加速器与谱仪磁体）
- 高场实验磁体与聚变磁体（Nb3Sn、REBCO 路线）
- SQUID 极弱磁测量与超导量子比特

**什么时候不用**

- 无低温条件的常规场合——超导永远需要冷却
- 中小磁场需求——电磁铁更省更简单
- 大电流但常温的常规电气——铜铝仍然最经济

### 容易混淆
- vs **铜银等良导体**：良导体电阻「低」但不为零；超导是「零」且迈斯纳抗磁——输电损耗与磁悬浮两件事上不可替代。
- vs **永磁体**：永磁体场强止步约 1 T 量级且不可调；超导磁体 3–20 T+ 且场型可设计——「想要强场，只有超导」。
- vs **低温超导与高温超导**：不是温区高低，而是材料体系——低温体系（NbTi/Nb3Sn）靠液氦、工艺成熟、成本低；高温体系（YBCO/REBCO）可用液氮或传导冷却、场强上限高，但带材贵、接头难——选型先看场强与预算。

### 选择题
MRI 选 NbTi 超导磁体而不是电磁铁，最核心的理由是？
- A. 更便宜
- B. 零电阻大电流锁定，3 T 级稳定磁场且无焦耳热
- C. 不需要冷却
- D. 磁场更均匀靠永磁体

答案: B

解析: 3 T 下电磁铁的焦耳热是 MW 级灾难；NbTi 线圈电流锁死后零损耗长期稳场——磁场均匀性与稳定性正是 MRI 的生命线；低温系统是必要代价。

### 接下来学什么
- [[thermoelectric]] —— 能量转换效率问题的另一极
- [[amorphous-alloy]] —— 同为电气损耗攻关的软磁材料

### 来源
- NbTi Tc 9.2 K、YBCO Tc 92 K、MRI 磁体 1.5–3 T 为超导行业通用口径（截至 2026 年 10 月）
- 失超保护为超导磁体工程标准课题
