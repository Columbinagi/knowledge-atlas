## 416. Phase Belts

- id: `phase-belts-60`
- 主题: `t4`

### 你可能会说

> On the winding table a column alternates "U+, U−, W−, W+" down the slots — by what rule? And what does a 60-degree phase belt mean?

### 是什么
Slot phase assignment is the allocation table of "which phase and which layer each slot belongs to"; a phase belt is the electrical-angle width each phase occupies per pole — the standard is the 60-degree belt, which keeps the three phases perfectly symmetric around the bore. It matters because one wrong belt breaks that symmetry: current unbalance, torque ripple and unequal temperature rise all start here.

### 别名
Slot phase assignment、Phase belt layout、60-degree phase belt、Slot-to-phase table

### 正文分点
#### What slot assignment is
The winding layout table lists one row per slot: slot number, which phase (positive or negative of U/V/W) the upper layer belongs to, and the lower layer. It is the execution sheet that turns q and pitch into concrete coils — winding, connection and inspection all follow it. Change slots, poles or pitch and the whole table is re-laid.
The order of building it is fixed: start at slot 1 with a slot-pitch electrical angle α = 360°×p/Z; q slots drop into one 60° belt, and belts cycle U+ W− V+ U− W+ V−; in a double-layer winding one layer is then shifted along the pitch, which is how slots end up with different phases top and bottom. Take 4 poles and 24 slots (p=2, α=30°, q=2): slots 1–2 are U+, 3–4 W−, 5–6 V+, 7–8 U−, 9–10 W+, 11–12 V−, and slots 13–24 repeat the pattern — each phase takes 8 slots around the bore.

#### Reading the 60-degree belt
One pole pitch is 180° electrical; dividing it evenly among the phases gives each phase 60° per pole, ordered U+ W− V+ U− W+ V− around the bore — the 60-degree phase belt. The three phases stand 120° apart in space, positive and negative half-belts pair up in reverse, and the MMF symmetry is best — the default for nearly all machines.
Reading a table takes three steps: (1) mark the pole pitch — 180° electrical equals τ slots (6 slots in a 4-pole 24-slot machine); (2) cut each pole into three equal 60° pieces with q slots each; (3) fill from U+ by cycling U+ W− V+ U− W+ V−. Symmetry needs three conditions at once: equal belt width, equal slot count per phase, and positive and negative belts standing 180° electrical apart — only then does the air-gap MMF keep odd harmonics alone, with even and triplen components cancelling.

#### Other belts
A 120-degree belt gives each phase 120° per pole: the distribution is wider but the positive and negative half-belts crowd under the same pole, so MMF harmonics actually worsen — seen only in special cases; a 30-degree belt (upper and lower layers offset) serves high-end designs squeezing harmonics further. Industry and automotive default to 60 degrees.
A 30-degree belt is made by halving the 60° belt: with even q, upper and lower layers are offset by half a slot pitch (30° electrical), so the effective belt width halves and belt harmonics plus stray loss drop; the price is more slots whose top and bottom layers belong to different phases, which complicates inter-layer insulation and connection. A dual three-phase design instead offsets two three-phase sets by 30° electrical in space, cancelling the 6th torque ripple (common industry practice, varies by design). A 120-degree belt mostly shows up in pole-changing multi-speed machines: the base pole count is laid out with 60° belts, and after pole changing the other pole count lands on 120° belts, whose MMF half-waves are asymmetric and carry even harmonics — felt as worse vibration and noise, so pole-changing schemes must have their harmonics checked.

#### Common variants (typology)
By belt width and use, the common grades are:
- 60° belt: the standard answer for integer-slot windings; with q≥1 each belt holds q slots and three-phase symmetry is best;
- 30° belt: double layer with even q, layers offset half a slot pitch, squeezing belt harmonics and stray loss at the cost of more complex connection;
- 120° belt: the non-base pole count of pole-changing multi-speed machines and a few special windings, with skewed harmonics;
- dual three-phase / six-phase: two three-phase sets offset 30° in space, for fault tolerance and low torque ripple;
- special belts for fractional slots: when the slot-pitch electrical angle α exceeds 60°, not even one slot fits inside a belt (e.g. 10 poles, 12 slots, α=150°), the per-pole division reading fails and the slot-vector star diagram takes over — that is a slot-pole combination problem and is not covered here.
The symmetry conditions stay the same three: phases 120° apart in space, equal series turns per phase, equal resistance and reactance per phase; only with all three do the benefits of a 60° belt exist.

#### Dimension chain: belt width → pitch → end turns
Belt width is an electrical angle; in geometry it becomes an arc length. On a frame with 120 mm stator bore and 24 slots, the slot-pitch arc is π×120/24 ≈ 15.7 mm, so a 60° belt with q=2 covers about 31.4 mm of arc, and the pole pitch τ=6 slots is 180°. The relation between coil pitch y and the belt is the short-pitch angle β = 180° − y×α: with y=5, β=30°, the two coil sides land in neighbouring belts, so the end jumpers must cross belt boundaries — their length and clearance start from this. The narrower the belt (30°), the more boundaries at the same slot count, and the tighter the jumper and inter-layer insulation layout — the geometric price of harmonic suppression.

#### How to use the standards
- GB/T 2900.25-2008 Electrotechnical terminology — Rotating electrical machines: phase, winding and pole pitch terms align with it; a winding table must not define "belt" and "phase assignment" two different ways.
- GB/T 1032-2023 Test methods for three-phase induction motors: three-phase current and DC resistance measurement methods are in it; a wrong belt shows up first as unbalance, and test data is where the criterion comes from (limits per the standard's text and the maker's acceptance spec).
- GB/T 755-2025 Rotating electrical machines — Rating and performance: temperature-rise limits are graded by insulation class; with unbalance the phase carrying more current exceeds the rise limit first, so a rise difference is secondary evidence of a belt or connection error.
- GB/T 1029-2021 Test methods for three-phase synchronous machines: three-phase balance and steady-state short-circuit characteristic tests follow it, and they verify belt symmetry on synchronous machines.

#### Failure and field criteria
Two belt errors dominate: a coil polarity reversed during winding or connection (U+ wired as U−), which costs that phase a pole pair; or a belt boundary shifted by one slot, which skews the whole table. Both show as three-phase current unbalance, lost output, more vibration and noise, and local overheating — clearest at no load.
Criteria in order of cost: (1) measure three-phase DC resistance first — balanced resistance rules out an open circuit or bad joint, leaving polarity or belt; (2) apply 3–6 V DC (a dry cell) and check polarity slot by slot with a compass, seeing whether the N/S alternation matches the belt table (typical practice); (3) compare no-load current with a sister machine — clearly high and unequal across phases points at polarity; (4) three-phase back-EMF amplitude or waveform mismatch points at the belt or the turn count. The general failure chain and its three starting points belong to [[winding-failure-modes|Winding Failure Modes]].

#### Ties to q and distribution
The q slots of one phase fall inside a 60° belt, each offset by one slot-pitch angle — "distribution" is exactly this staggering inside the belt, quantified by [[distribution-factor|Distribution Factor]]. When reading any winding table, locate the belt boundaries first, then q and pitch; the order never tangles. q and belt width are bound together: a 60° belt means qα=60°, so q=2 gives α=30° and q=3 gives α=20° — the slot-pitch angle moves with q, and the distribution factor moves with it.

Boundary: this card only covers the slot-to-phase table and how to read 60-degree belts. The definition of q belongs to [[slots-per-pole-per-phase]], the discount from belt-internal shifting belongs to [[distribution-factor]], and winding symmetry with its harmonic content belongs to [[harmonics-and-winding-design|Harmonics and Winding Design]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Circumferential development view (bore unrolled): one 180° pole pitch split into three 60° belts U+, W−, V+, each holding q=2 slots">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="60" y="46" width="100" height="48" fill="var(--brand)" fill-opacity="0.85"/>
    <rect x="160" y="46" width="100" height="48" fill="var(--green)" fill-opacity="0.85"/>
    <rect x="260" y="46" width="100" height="48" fill="var(--orange)" fill-opacity="0.85"/>
    <rect x="60" y="46" width="300" height="48" fill="none" stroke="var(--gray-4)" stroke-width="2.2"/>
    <line x1="160" y1="46" x2="160" y2="94" stroke="var(--text-2)" stroke-width="1.6"/>
    <line x1="260" y1="46" x2="260" y2="94" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="79" y="100" width="12" height="16" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="129" y="100" width="12" height="16" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="179" y="100" width="12" height="16" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="229" y="100" width="12" height="16" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="279" y="100" width="12" height="16" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="329" y="100" width="12" height="16" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <text x="110" y="78" text-anchor="middle" fill="var(--on-brand)">U+ 60°</text>
    <text x="210" y="78" text-anchor="middle" fill="var(--on-brand)">W− 60°</text>
    <text x="310" y="78" text-anchor="middle" fill="var(--on-brand)">V+ 60°</text>
    <text x="44" y="132" font-size="12" fill="var(--text-2)">Slot</text>
    <line x1="72" y1="128" x2="79" y2="108" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="24" text-anchor="middle" font-size="12" fill="var(--text-2)">Development view: 180° pole pitch in three belts</text>
    <text x="200" y="152" text-anchor="middle" font-size="12" fill="var(--text-3)">Each 60° belt holds q=2 slots; next pole U− W+ V−</text>
  </g>
</svg>
```

### 一句话
180° split in three: U+, W−, V+, 60° each

### 使用场景
**什么时候用**
- Reading a winding layout or insertion drawing to verify per-slot phase and polarity
- Discussing winding symmetry and balance, checking whether the belt split is standard
- Tracing the origin of the distribution effect from belt to slots

**什么时候不用**
- Computing q — the slots-per-pole-per-phase card
- Quantifying the distribution discount — the distribution-factor card
- Selecting the slot-pole pairing — that card

### 主线位置
当前: 3
标题: 拆解部件
说明: How to read a winding table: belts first, then slots, then pitch

1. Meet the slot table —— which phase and layer each slot belongs to
2. Read 60 degrees —— pole pitch in thirds, U W V cycling symmetric
3. Know the exceptions —— 120° and 30° belts and their special uses
4. Link to distribution —— staggering inside the belt is the distribution effect

### 容易混淆
- vs **q value**：q counts slots per pole per phase; the belt measures the electrical angle of that span — a count and its angle twin.
- vs **Phase (t2)**：phase in electromagnetics is a time shift of a sinusoid; a phase belt is a spatial electrical-angle zone on the bore — time domain versus space.
- vs **120-degree belt**：it is not the "more advanced" option — wider distribution but worse MMF harmonics; 60 degrees stays the default.

### 选择题
In a double-layer winding with 60-degree phase belts, what is the belt order under one pole pitch?
- A. U+, V+, W+ each 60°
- B. U+, W−, V+ each 60°, alternating polarity and cycling
- C. U+ spans 120° and W− spans 60°
- D. One 180° belt per phase
答案: B
解析: The 60-degree belt cycles U+ W− V+ / U− W+ V−, keeping phases 120° apart with polarity pairs symmetric; A lacks polarity alternation, C and D are other belts or wrong splits.

### 接下来学什么
- [[distribution-factor]] —— the quantified discount of staggering inside the belt
- [[slots-per-pole-per-phase]] —— how q maps onto belt width

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.1 and Sec. 4.2 on phase-belt arrangement: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. 1997 (2016 reprint), Ch. 6 on phase belts and winding symmetry: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 2900.25-2008 Electrotechnical Terminology — Rotating Electrical Machines, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008 (phase, winding, pole pitch terms)
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors, State Administration for Market Regulation and Standardization Administration of China, 2023 (three-phase current and DC resistance measurement)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (temperature-rise limits graded by insulation class)
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines, State Administration for Market Regulation and Standardization Administration of China, 2021 (three-phase balance and steady-state short-circuit characteristic tests)
