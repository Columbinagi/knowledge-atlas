## 808. Turns and Wire Sizing

- id: `turns-and-wire-sizing`
- 主题: `t8`

### 你可能会说

> Are turns and wire gauge independent knobs? Why does moving one send current, voltage and temperature all moving?

### 是什么
Turns and wire gauge are the winding's two main knobs: turns set the back-EMF and current (voltage matching), gauge sets current density and copper loss (thermal matching); together they decide the slot fill — move one and the other must follow. They occupy two cells on a drawing yet settle three accounts at once: voltage, torque and temperature rise.

### 别名
Winding parameter design、Turn-gauge matching、Main winding parameters、Turns and wire size

### 正文分点
#### What turns set
Turns set the EMF and torque constants: more turns give a larger KT (the torque constant: newton-metres per amp) — less current for the same torque, but a higher EMF that compresses the high-speed window; turns serve the "voltage window" first: top-speed EMF must not cross the inverter voltage (see [[kt-and-ke-constants|Torque Constant and EMF Constant]] and [[voltage-equation-and-emf-limit|Voltage Equation and the EMF Limit]]).
Write the formulas out: with N series effective turns per phase, air-gap flux Φ (Wb) and winding factor k_w, the RMS back-EMF is E = 4.44·f·N·Φ·k_w where f = p·n/60 (p pole pairs, n in r/min); for a surface-mounted PMSM the torque constant is KT = 1.5·p·λ with λ = N·Φ·k_w (newton-metres per amp of peak current). Read together: turns raise E and KT linearly, so the voltage window and the torque requirement share one knob — clamp E's ceiling from top speed first, then check whether KT is enough.

#### What gauge sets
Wire gauge (or flat-wire section) is chosen by the current-density ceiling: natural cooling, self-ventilation and water cooling each have a sensible band (order-of-magnitude statement; the criterion settles in thermal checking); current density directly drives copper loss and temperature rise (see [[copper-loss|Copper Loss]] and [[thermal-check-design|Thermal Check]]).
In practice current density is the proxy for the thermal constraint: natural cooling 4–6 A/mm², forced air 6–9 A/mm², water cooling 10–15 A/mm² (typical values, varying with insulation class, cooling structure and continuous or short-time duty — not standard limits). Copper loss P_cu = 3·I²·R scales with the square of current density: raising J from 8 to 12 A/mm² multiplies copper loss by (12/8)² = 2.25× at the same copper area, and temperature rise is amplified through the thermal-resistance chain — so the final gauge verdict belongs to the thermal check (F-class limits follow GB/T 755-2025; specific values per the standard text).

#### Parallel strands and paths
Too thick to wind? Wind multiple strands in hand; parallel paths change the effective turns (turns per path × paths = the total-turns effect) — turns, strands-in-hand and paths are computed together (see [[wire-gauge-and-parallel-paths|Wire Gauge and Parallel Paths]]).
The three relate as N = turns per coil × coils per phase ÷ parallel paths a; each path carries I_phase/a, and the conductor section is chosen from that path current and J. Strands must have equal section and closely equal length — unequal section or length drives circulating current between strands and extra heating; multi-strand winding usually fills better than one thick wire (small circles pack a slot more easily at the same copper area), but strand insulation and AC resistance rise with it.

#### The joint check: fill and heat
Turns × gauge must fit the slot: verify the slot fill (see [[slot-fill-factor|Slot Fill Factor]]); changing one tier of turns forces a gauge recalculation — the two knobs always turn together, and turning one alone is a classic design accident.
Fill factor = copper area in the slot ÷ slot area; for round wire count conductor sections per slot × single-wire area, and a double-layer winding has two coil sides per slot, so conductors = 2 × turns per coil. Practical ceilings are commonly 40%–45% for round wire (typical value, set by slot shape, slot insulation and winding process) and 60%–70% for flat wire or hairpin (typical value); exceeding the ceiling does not add copper usefully — it bruises insulation, causes turn-to-turn shorts and stops the winding machine.

#### Worked example: 400 V platform, 8 poles, 9000 r/min
Inputs (assumed values, to show the method): DC bus U_dc = 540 V, top speed 9000 r/min, 8 poles (p = 4), 5 kW at 3000 r/min, air-gap flux Φ = 0.0017 Wb, winding factor k_w = 0.933 (typical).
Step 1, voltage window: the SVPWM phase-voltage peak ceiling is U_dc/√3 = 540/1.732 = 311.8 V, i.e. 311.8/√2 = 220.5 V RMS; keep 5% regulation margin, so E ≤ 220.5×0.95 = 209.5 V at top speed.
Step 2, series turns: f = p·n/60 = 4×9000/60 = 600 Hz; E = 4.44×600×N×0.0017×0.933 = 4.23·N. Setting 4.23·N ≤ 209.5 gives N ≤ 49.5, rounded to whole coils: N = 48 (8 coils × 6 turns). Back-substituting, E = 4.23×48 = 202.8 V, 202.8/220.5 = 92% of the ceiling, pass with 8% margin.
Step 3, torque and current: λ = N·Φ·k_w = 48×0.0017×0.933 = 0.0761 Wb; KT = 1.5×4×0.0761 = 0.457 N·m/A (peak current); rated torque T = 9550·P/n = 9550×5/3000 = 15.9 N·m; I_peak = 15.9/0.457 = 34.8 A and I_rms = 34.8/√2 = 24.6 A.
Step 4, gauge: at water-cooled J = 10 A/mm² (typical tier) the copper area needed is A = 24.6/10 = 2.46 mm²; two parallel strands of φ1.25 mm (1.227 mm² each) give 2.45 mm² and J = 24.6/2.45 = 10.0 A/mm², pass.
Step 5, fill: 24 slots double-layer, 2 coil sides × 6 turns = 12 conductor sections per slot, copper area 12×2.45 = 29.4 mm²; with a 70 mm² slot the fill is 29.4/70 = 42%, inside the 40%–45% round-wire band, pass.
Conclusion: 48 turns with 2×φ1.25 passes the voltage window, current density and fill together. With N = 54 (9 turns per coil), E = 4.23×54 = 228.4 V > 220.5 V and top speed falls to 9000×220.5/228.4 ≈ 8690 r/min, so the design fails — which is why turns are clamped by the voltage window first.

#### Common variants (typology)
- Round wire versus hairpin: round wire fills 40%–45%, is process-mature and tool-universal; hairpin fills 60%–70%, shortens end turns and cools better, but needs forming and laser welding, a wider slot opening, and shows significant AC and proximity loss at high frequency — check it explicitly above 8000 r/min.
- Distributed versus concentrated: distributed windings have long ends, use more copper and produce low harmonics; concentrated windings have short ends and high fill but larger harmonics and rotor eddy-current loss, so KT and end resistance differ even at identical turns.
- Single-layer versus double-layer: a single-layer slot holds one coil side, giving high fill and short ends, but larger MMF harmonics and only whole-coil turns adjustment; a double-layer winding allows short pitching and finer adjustment at one extra process step.
- Integer-slot versus fractional-slot: integer-slot designs have many coils per phase and wide turns freedom; fractional-slot designs are constrained by the unit-machine repeat count, so turns often change only in whole-machine steps.
- Cooling tiers: natural / forced air / water correspond to the 4–6 / 6–9 / 10–15 A/mm² bands (typical values); the same gauge may be allowed more than twice the current after a cooling change.

#### Failure modes and field criteria
- Too few turns: low back-EMF, higher current for the same torque and copper loss rising as I²R, so temperature rise exceeds the GB/T 755-2025 insulation-class limits (criterion: resistance-method temperature rise over limit); peak current also hits the inverter current limit, seen as torque sag during acceleration with bus current pinned.
- Too many turns: top-speed back-EMF approaches or exceeds the usable bus voltage (above 95%), field-weakening current is forced up, high-speed efficiency drops and over-voltage protection may trip (criteria: E/U_ph,max > 0.95 at top speed; field-weakening current above the typical 30% of rated).
- Too thin a wire: J runs high, local hot spots and insulation ageing or burn-out follow (criteria: over-limit temperature rise, falling insulation resistance, withstand-voltage or turn-to-turn test breakdown); teardown shows discoloured, brittle enamel wire in the slot.
- Wrong strands or paths: unequal current between strands or paths, circulating current and local heating (criterion: phase-to-phase DC resistance imbalance above the typical 2%, or one phase clearly hotter at the same duty).
- Fill too high: winding bruises insulation and shorts turns (criteria: failed turn-to-turn surge test, high withstand-voltage leakage current) — this is a process red line, not an electromagnetic one.

#### How to use the standards
- GB/T 755-2025 Rotating electrical machines — Rating and performance gives the acceptance basis for temperature rise and performance: limits are graded by insulation class and the specific values sit in the standard text; it does not tell you how many turns to choose, only whether the choice passes.
- GB/T 6109.1-2025 Round enamel-covered winding wires — Part 1: General requirements gives wire sizes, insulation grades and test requirements; align the gauge with it (size series, enamel thickness grade) instead of padding the section with non-standard wire.
- GB/T 18488-2024 Drive motor systems for electric vehicles governs system-level acceptance (torque, efficiency, temperature rise) and is the final criterion in vehicle terms.
- Textbook formulas: Electric Machinery, 5th ed., Ch. 4 gives E = 4.44·f·N·Φ·k_w and the winding factor; the KT = 1.5·p·λ form follows the relevant chapters of Modern Permanent Magnet Machines: Theory and Design (page numbers follow the copy at hand).

Boundary: this card covers only how turns and wire gauge are paired; the EMF limit belongs to [[voltage-equation-and-emf-limit]], the fill-factor definition to [[slot-fill-factor]]; the thermal check belongs to [[thermal-check-design|Thermal Check]], and flux Φ and the magnetic circuit to [[magnetic-circuit-check|Magnetic Circuit Check]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Stator-slot cross-section (schematic): dots are copper conductors, blanks are insulation and gaps; turns give the count, wire diameter the thickness, and together they set the fill factor">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="60" y="40" width="200" height="140" rx="4" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="84" cy="62" r="9" fill="var(--brand)"/>
    <circle cx="110" cy="62" r="9" fill="var(--brand)"/>
    <circle cx="136" cy="62" r="9" fill="var(--brand)"/>
    <circle cx="162" cy="62" r="9" fill="var(--brand)"/>
    <circle cx="188" cy="62" r="9" fill="var(--brand)"/>
    <circle cx="214" cy="62" r="9" fill="var(--brand)"/>
    <circle cx="240" cy="62" r="9" fill="var(--orange)"/>
    <circle cx="84" cy="90" r="9" fill="var(--brand)"/>
    <circle cx="110" cy="90" r="9" fill="var(--brand)"/>
    <circle cx="136" cy="90" r="9" fill="var(--brand)"/>
    <circle cx="162" cy="90" r="9" fill="var(--brand)"/>
    <circle cx="188" cy="90" r="9" fill="var(--brand)"/>
    <circle cx="214" cy="90" r="9" fill="var(--brand)"/>
    <circle cx="240" cy="90" r="9" fill="var(--brand)"/>
    <circle cx="84" cy="118" r="9" fill="var(--brand)"/>
    <circle cx="110" cy="118" r="9" fill="var(--brand)"/>
    <circle cx="136" cy="118" r="9" fill="var(--brand)"/>
    <circle cx="162" cy="118" r="9" fill="var(--brand)"/>
    <circle cx="188" cy="118" r="9" fill="var(--brand)"/>
    <circle cx="214" cy="118" r="9" fill="var(--brand)"/>
    <circle cx="240" cy="118" r="9" fill="var(--brand)"/>
    <circle cx="84" cy="146" r="9" fill="var(--brand)"/>
    <circle cx="110" cy="146" r="9" fill="var(--brand)"/>
    <circle cx="136" cy="146" r="9" fill="var(--brand)"/>
    <circle cx="162" cy="146" r="9" fill="var(--brand)"/>
    <circle cx="188" cy="146" r="9" fill="var(--brand)"/>
    <circle cx="214" cy="146" r="9" fill="var(--brand)"/>
    <circle cx="240" cy="146" r="9" fill="var(--brand)"/>
    <line x1="270" y1="56" x2="249" y2="62" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="274" y="58" fill="var(--text)">Wire dia. d</text>
    <line x1="270" y1="104" x2="249" y2="90" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="274" y="108" fill="var(--text)">Turns N</text>
    <line x1="270" y1="154" x2="260" y2="146" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="274" y="158" fill="var(--text)">Stator slot</text>
    <text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--text-3)">Cross-section (schematic): dots = copper, blank = insulation</text>
  </g>
</svg>
```

### 一句话
Turns and wire gauge share one slot: fill factor is their joint result.

### 使用场景
**什么时候用**
- Filling winding parameters once the slot-pole pairing is fixed
- Recomputing gauge and temperature when changing turns (voltage platform or KT shift)
- Reviewing winding parameter sheets at the slot-fill and current-density items

**什么时候不用**
- How the winding factor discounts — the chain at [[winding-factor|Winding Factor]]
- The slot fill definition — see [[slot-fill-factor|Slot Fill Factor]]
- The worked example — see [[case-a-requirement-to-winding|Case A]]

### 主线位置
当前: 4
标题: Learn the design
说明: The winding parameter layer: turns and gauge translate specs into actual copper layout

1. Turns vs voltage window —— top-speed EMF stays inside
2. Gauge vs current density —— tier chosen by cooling
3. Strands and paths —— three numbers computed together
4. Slot-fill acceptance —— a layout that does not fit is void

### 容易混淆
- vs **More turns is better**：turns both lower current and lower top speed — the voltage window is the only judge.
- vs **Current-density limits**：the limit varies with cooling and insulation class (criterion-based, no universal constant); this card gives the frame, the values come from thermal checks.
- vs **Winding factor**：turns are "how many", the winding factor is "how much they count" — separate matters (see [[winding-factor|Winding Factor]]).

### 选择题
With the bus voltage unchanged, doubling series turns per phase — how do KT and top speed change?
- A. Both unchanged
- B. KT about doubles, top speed about halves
- C. KT about halves, top speed about doubles
- D. Both double
答案: B
解析: EMF and KT both scale with turns — doubling turns halves the current for the same torque but doubles the EMF, halving the base speed at fixed voltage; this is the two-ended effect of the turns knob.

### 接下来学什么
- [[magnet-selection-in-design]] —— the other main knob: the magnets
- [[slot-fill-factor]] —— the first acceptance item of the linkage

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 4 "AC Windings, Their EMF and MMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 18488.1-2015 Electric Propulsion Motor Systems for Electric Vehicles — Part 1: Technical Specifications: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015 (superseded by GB/T 18488-2024; kept for historical comparison)
- GB/T 18488-2024《电动汽车用驱动电机系统》Drive motor systems for electric vehicles: issued and effective 2024-05-28 (replaces GB/T 18488.1-2015 and GB/T 18488.2-2015)
- GB/T 755-2025《旋转电机 定额与性能》Rotating electrical machines — Rating and performance: 2025
- GB/T 6109.1-2025《漆包圆绕组线 第1部分：一般规定》Round enamel-covered winding wires — Part 1: General requirements: issued 2025-10-05, effective 2026-05-01 (fully replaces GB/T 6109.1-2008)
