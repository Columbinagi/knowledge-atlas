## 806. Slot-Pole Combination

- id: `slot-pole-combination`
- 主题: `t8`

### 你可能会说

> Why can't pole count and slot count be chosen independently? Why is the "odd pairing" of 12 slots and 10 poles actually popular?

### 是什么
The slot-pole combination is the pairing of pole count and slot count: it decides winding feasibility, cogging torque, torque ripple and cost; the criteria are winding balance, cogging period and process cost — evaluated as whole sets, never single picks. It exists because poles and slots, once on the drawing, lock windings, cogging and tooling together; every later change costs more.

### 别名
Pole-slot selection、Slot-pole ratio、Winding layout option、p/q combination

### 正文分点
#### Why they cannot be free
Poles fix electrical frequency and magnetic scale (see [[pole-pairs-in-pmsm|Pole Pairs in a PMSM]]: for p pole pairs at n r/min the frequency is f = p·n/60); slots fix the winding layout, cogging torque and slot-shape process. The combination must also satisfy winding-symmetry conditions — some pairings cannot produce a balanced three-phase winding at all. Selection therefore picks from the set of feasible combinations: compute q and the LCM first, then check whether the slot shape and end space fit, and only then compare performance. The reason is blunt: once poles and slots reach a drawing they lock windings, cogging and tooling together, and every later change costs more.

#### Criterion 1: winding balance
Slots per pole per phase q = Q/(2p·m) (see [[slots-per-pole-per-phase|Slots per Pole per Phase]], m = 3 phases) fixes the winding form first: integer q is a classic distributed winding; fractional q (12 slots / 10 poles gives q = 12/(10×3) = 0.4) is realized as a fractional-slot winding. Note that the slot-to-pole ratio of 1.2 for 12s10p is not q — q is 0.4, the single easiest cell to mis-copy in a candidate table.
There is also an integer-group condition: with t = GCD(Q, 2p), a symmetric three-phase layout requires Q/(3t) to be an integer. For 12s10p, t = GCD(12,10) = 2 and Q/t = 6 is divisible by 3, so it passes; the pairing is a 6-slot/5-pole unit machine repeated twice. Counter-example 8s6p: t = 2 and Q/t = 4 is not divisible by 3, so no symmetric three phase exists — cross such candidates off the table before drawing a winding diagram. Fractional-slot practice also has a lower bound: vehicle designs commonly keep q ≥ 0.25 (typical design experience, not a standard), because lower q makes both winding factor and harmonics hard to manage.

#### Criterion 2: cogging and ripple
The fundamental cogging period per revolution equals LCM(2p, Q) (see [[cogging-torque|Cogging Torque]]): 12s10p gives LCM(10,12) = 60 periods per revolution; 24s4p gives only LCM(4,24) = 24; 48s8p gives 48. A larger LCM means finer periods, smaller energy per period and usually lower amplitude — that is the arithmetic reason 12s10p (q = 0.4) suppresses cogging. Finer periods fix amplitude, not frequency: 60 periods/rev at 9000 r/min becomes 60×9000/60 = 9000 Hz of torque harmonic, so NVH must be judged by order (whole-machine vibration is assessed to GB/T 10068-2020). Fractional-slot concentrated windings owe their automotive mainstream status (common practice for passenger-car drive motors as of 2025) to exactly this plus short end turns.

#### Criterion 3: process and cost
More slots = more slot shapes, more winding/insertion time, tighter end space; at fixed bore diameter slots and tooth width trade off, and magnetic checking bounds the slot count (see [[magnetic-circuit-check|Magnetic Circuit Check]]) — the final pairing is the intersection of "good electromagnetics, windable, manufacturable". Two process limits are hard: the slot opening must pass the magnet wire and the slot wedge, with 2–3 mm common for 12s10p (typical value, set by wire diameter and slot insulation); and end-turn axial length shrinks with slot count — a concentrated winding's end turns are typically 20%–30% shorter than a distributed winding of the same rating (typical design experience). That shortness buys fill factor, but it also removes heat-transfer area, so the thermal check (see [[thermal-check-design|Thermal Check]]) must be rerun.

#### Worked example: from a spec table to a windable pairing
Requirement: a PMSM with 9000 r/min maximum speed and 120 N·m peak torque. Candidates: A = 24s4p (distributed, q = 2), B = 12s10p (concentrated, q = 0.4), C = 8s6p (a filler candidate).
Step 1, electrical frequency: f = p·n/60. A with p = 2 gives 2×9000/60 = 300 Hz; B with p = 5 gives 5×9000/60 = 750 Hz. At the same speed B's iron loss and switching count scale with frequency, 750/300 = 2.5×, so it needs 0.25–0.35 mm thin electrical steel (typical range) and a fresh loss check (see [[power-flow-in-motor|Power Flow in a Motor]]).
Step 2, balance: A has t = GCD(24,4) = 4 and Q/(3t) = 24/12 = 2, an integer, pass; B has t = 2 and Q/(3t) = 12/6 = 2, pass; C has t = 2 and Q/(3t) = 8/6, not an integer, fail — discarded.
Step 3, cogging: A has LCM(4,24) = 24, B has LCM(10,12) = 60; B's cogging amplitude is usually lower, but its cogging frequency is 2.5× A's.
Conclusion: B wins on electromagnetics and end-turn length at the price of 750 Hz iron loss and switching stress; if the loss check fails, fall back to A (300 Hz) and accept longer end turns and more copper; C is out. One extra criterion: keep the top electrical frequency below about one tenth of the inverter switching frequency (typical engineering practice — 750 Hz implies a 10 kHz-class switch rate), otherwise current ripple and iron loss both worsen.

#### Common variants (typology)
Put the family side by side and each choice's price becomes visible:
- Integer-slot distributed (24s4p q = 2, 36s6p q = 2, 48s8p q = 2): high winding factor, low MMF harmonics, few but controllable cogging periods; the price is long end turns, more copper and more stamping/winding hours as slot count rises.
- Fractional-slot concentrated (12s10p q = 0.4, 9s8p q = 0.375, 12s14p q = 0.286): short end turns, high fill factor, physical phase separation and good fault tolerance; the price is sub-harmonic content, rotor eddy-current loss and NVH risk, often forcing magnet segmentation or extra thickness (see [[rotor-skew-and-segmentation|Rotor Skew and Segmentation]]).
- Same 12 slots: 12s10p (q = 0.4, LCM = 60) versus 12s8p (q = 0.5, LCM = 24). The latter has fewer, larger cogging periods but a more favourable q = 0.5 for winding factor and manufacturing; the former has finer cogging, shorter end turns and higher frequency.
- Single-layer versus double-layer: a single-layer winding fills each slot with one coil side, giving high fill and short ends but larger MMF harmonics; a double-layer winding allows short pitching and distribution, improves harmonics and adds one process step.
- Pole-count step: at the same speed, 8 poles (p = 4, 600 Hz at 9000 r/min) lose less iron than 10 poles (750 Hz), but torque density and magnet mass must be recalculated — more poles is not automatically better.

#### Failure modes and field criteria
- The pairing cannot be wound at all: the layout shows overlapping phase belts or no symmetry; a prototype with phase-to-phase DC resistance imbalance above 2% (typical criterion) shows current imbalance, circulating current and local overheating — the Q/(3t) gate should have caught this before the prototype.
- Cogging/ripple over target: low-speed crawling and judder, zero-load torque peak-to-peak above 1%–2% of rated torque (typical company specification) — check the LCM first, then skew and slot opening; do not add skew to mask a bad pairing.
- Electromagnetic noise: the LCM-order radial force wave excites kHz-range noise near 9000 r/min (9 kHz class for 12s10p) and shows as a fixed order in the spectrum; acceptance follows the GB/T 10068-2020 vibration limits, and an over-limit result should first be checked against pairing order and slot opening.
- Too many slots: crowded end turns, fill factor approaching its ceiling and winding temperature rise over limit (criterion in [[thermal-check-design|Thermal Check]]); the symptom is a temperature rise 10 K or more above a sibling design at the same load.

#### How to use the standards
- GB/T 18488-2024 Drive motor systems for electric vehicles governs system acceptance (torque, efficiency, temperature rise and the test basis); specific limits are set by the standard text, and it does not prescribe a slot-pole combination.
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors governs what is measured on the bench and how (temperature rise, torque); a pairing's quality is finally settled by that test data.
- Selection criteria (q, LCM, slot opening, fill factor) come from electric-machinery textbooks and company design rules; the standards provide the acceptance line, not the design formula.
- Keep textbook editions straight: Electric Machinery, 5th ed. (Tang Yunqiu, 2014), Ch. 4 gives q and the winding factor; Modern Permanent Magnet Machines: Theory and Design, Ch. 6 gives the fractional-slot concentrated pairing table. Page numbers follow the copy at hand.

Boundary: this card covers only how the slot-pole combination is chosen; the definition of q belongs to [[slots-per-pole-per-phase]], the cogging mechanism to [[cogging-torque]]; speed range and field weakening to [[speed-range-design|Speed Range Design]], magnetic circuit and tooth-width checks to [[magnetic-circuit-check|Magnetic Circuit Check]], and the winding parameters to [[turns-and-wire-sizing|Turns and Wire Sizing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Slot-pole selection as a three-gate process: winding balance, cogging period and process cost must all pass, then merge into the feasible set">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="24" y="42" width="104" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="76" y="76" text-anchor="middle" font-size="13" fill="var(--text)">Winding balance</text>
    <rect x="148" y="42" width="104" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="200" y="76" text-anchor="middle" font-size="13" fill="var(--text)">Cogging period</text>
    <rect x="272" y="42" width="104" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="324" y="76" text-anchor="middle" font-size="13" fill="var(--text)">Process cost</text>
    <line x1="76" y1="98" x2="76" y2="132" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="200" y1="98" x2="200" y2="132" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="324" y1="98" x2="324" y2="132" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="76" y1="132" x2="324" y2="132" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="200" y1="132" x2="200" y2="164" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M196 162 l4 8 4 -8 Z" fill="var(--gray-5)"/>
    <rect x="136" y="170" width="128" height="40" rx="8" fill="var(--brand)"/>
    <text x="200" y="196" text-anchor="middle" font-size="13" fill="var(--on-brand)">Feasible set</text>
    <text x="200" y="220" text-anchor="middle" font-size="12" fill="var(--text-3)">Example: 12 slots, 10 poles, q = 0.4</text>
  </g>
</svg>
```

### 一句话
Three gates — balance, cogging, cost — must all pass.

### 使用场景
**什么时候用**
- Concept-stage shortlisting of poles and slots into a candidate table
- Returning to the pairing layer when cogging or ripple misses target
- Reviewing whether a supplier's pairing choice has stated criteria

**什么时候不用**
- The definition of q — see [[slots-per-pole-per-phase|Slots per Pole per Phase]]
- Cogging mechanics — see [[cogging-torque|Cogging Torque]]
- The worked example — see [[case-a-requirement-to-winding|Case A]]

### 主线位置
当前: 4
标题: Learn the design
说明: The concept layer's core choice: the pairing decides windings and magnetics below, speed range above

1. List candidates —— pre-screen by q and LCM
2. Pass the balance gate —— can a symmetric three phase be laid
3. Compare cogging and ripple —— LCM coupled with skew
4. Check process cost —— slot count, tooth width, end space

### 容易混淆
- vs **Pole-pair selection**：pole pairs govern frequency and magnetic scale (see [[pole-pairs-in-pmsm|Pole Pairs in a PMSM]]); the pairing governs windings and ripple — poles first, pairing next.
- vs **Fractional-slot winding**：non-integer q does not mean infeasible — fractional-slot is a legitimate scheme and still must satisfy balance.
- vs **Skewing**：skew is the post-pairing remedy for cogging (see [[rotor-skew-and-segmentation|Rotor Skew and Segmentation]]), never a substitute for a poor pairing.

### 选择题
Between 36 slots (q=3) and 24 slots (q=2), both 4-pole, what is 36 slots' most direct cost?
- A. It cannot be wound as three phase
- B. More slot shapes and winding time, tighter end-turn space
- C. Higher electrical frequency
- D. Different pole pairs
答案: B
解析: More slots mean more slot shapes and winding labor with compressed teeth and crowded end turns; both q values are balanced and windable (A wrong), and at 4 poles neither frequency nor pole pairs change (C, D wrong).

### 接下来学什么
- [[turns-and-wire-sizing]] —— with the pairing fixed, fill in the winding parameters
- [[cogging-torque]] —— the mechanics behind criterion 2

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 4 "AC Windings, Their EMF and MMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 §6.2 "Structure of PM Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 18488-2024《电动汽车用驱动电机系统》Drive motor systems for electric vehicles: issued and effective 2024-05-28
- GB/T 22669-2008《三相永磁同步电动机试验方法》Test methods for three-phase permanent magnet synchronous motors: issued 2008-12-31, effective 2009-11-01
