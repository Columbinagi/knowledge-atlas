## 420. Wire Gauge and Parallel Paths

- id: `wire-gauge-and-parallel-paths`
- 主题: `t4`

### 你可能会说

> When one wire is too thick to wind we "wind two together", and when one path carries too much current we "split into two paths" — are parallel strands and parallel paths the same thing?

### 是什么
Wire gauge follows the allowed current density; when a single strand is too thick or will not fit, strands are wound in parallel. Parallel paths split a phase's coil groups into several independent circuits — both spread current, but one works at the wire level and the other at the circuit level.

### 别名
Parallel strands、Multi-strand winding、Number of parallel paths、Path pairs

### 正文分点
#### Gauge starts from current density
Wire gauge is not an independent choice: it follows from how much current the circuit carries and how much current density is allowed. The allowable density J is a function of cooling: 4–7 A/mm² is common for small self-ventilated motors, 6–10 A/mm² for medium and large force-ventilated machines, and 10–20 A/mm² or more for liquid-cooled traction motors (typical values, varying with cooling, insulation class and maker's process). The required copper area is A = I / J, rounded to the nominal diameter series of GB/T 6109.1-2025 "Enamelled round winding wire — Part 1: General requirements" (the steps are in the standard text; enamel grades 1, 2 and 3 differ in thickness and therefore in occupied area).

Worked example: a phase current of 30 A at J = 5 A/mm² needs 6.0 mm²; a single φ2.8 mm strand has 6.16 mm² of bare copper, enough electrically, but it is too stiff to bend and will not go into the slot. Only then do two forks appear: split the turn at the wire level, or split the phase at the circuit level. On wording: "halving the gauge" colloquially means halving the current per strand; strictly, equal copper split in two means half the area and about 0.707× the diameter.

#### Parallel strands: several wires in one turn
Two or more enameled wires are wound together as one turn: the turn count stays, each strand carries 1/n of the current, and total copper stays. The 6.0 mm² example splits into 3 × φ1.6 (2.01 mm² each, 6.03 mm² total) or 2 × φ2.0 (3.14 mm² each, 6.28 mm² total). It solves a purely process problem — one wire too stiff to wind neatly, bend, or form into an end.

The bill is process discipline: equal length, same path, equal tension, no crossing or transposition. Otherwise resistance and leakage differ, current divides unevenly, and the hottest strand's enamel fails first. Every added strand adds enamel occupancy, so fill drops (see [[slot-fill-factor|Slot Fill Factor]]), and winding hours and break risk rise; 2–4 strands are common (typical, per maker's process window).

#### Parallel paths: a phase in several circuits
Parallel paths split a phase's coil groups into two or more independent circuits connected across the same supply. Series turns per phase follow N = z·Q/(2m) (z conductors per slot, Q slots, m phases); with a paths, turns per path = z·Q/(2ma) while total turns per phase stay the same — what changes is how many turns and how much current each path carries.

Worked example: 36 slots, 3 phases, 40 conductors per slot (20 turns per coil) give N = 40×36/(2×3) = 240 turns; at a = 2 each path has 120 turns and half the current, so the wire is chosen for I/(2J) and its diameter drops to about 0.707×, making insertion much easier. It solves the design problem of turns and current density refusing to line up while the wire is too stiff, and it moves together with the connection (see [[star-delta-connection|Star and Delta Connection]]).

#### Key values and the standards behind them
- Wire: round wire per GB/T 6109.1-2025 (published 2025-10-05, effective 2026-05-01) for nominal diameters and enamel grades; flat wire per GB/T 7095.1-2008 "Enamelled rectangular copper winding wire — Part 1: General requirements".
- DC resistance and three-phase imbalance: GB/T 1032-2023 "Test methods for three-phase asynchronous motors" specifies the measurement and the imbalance criteria, graded by rating; exact limits are in the standard text.
- Temperature-rise limits: GB/T 755-2025 "Rotating electrical machines — Rating and performance" gives resistance-method limits of 80 K class B, 105 K class F and 125 K class H; uneven strands or path circulating current ultimately hit this line as local temperature rise.
- Turn insulation: for random windings the surge test follows JB/T 9615.1-2000 "Test methods for turn insulation of random windings in low-voltage AC machines"; the criterion is the waveform difference exceeding that standard's allowance — exact values are in the standard text.
- Strand count and path count themselves have no unified national standard (no public clause found): they follow the electromagnetic design and the maker's process window, so any outward number must be labelled "typical" with the maker's basis.

#### Balance: where circulating current comes from
Once paths are paralleled they form a closed loop through the end connectors. Any difference in induced EMF pushes current around it: I_c ≈ ΔE / √(R² + X²), with R and X the path resistance and leakage reactance. Circulating current produces no torque — it is all copper loss and local heating. The sources of ΔE are all asymmetries: unequal turns per path, unequal pitch, asymmetric magnetic positions, air-gap eccentricity, uneven core stacking.

That is why the path count usually divides the pole count (4 poles → 2 paths; 6 poles → 2 or 3 paths), and why each path must occupy symmetric pole positions; fractional-slot windings are stricter. Field judgement follows the same logic: open the end connectors, measure each path's DC resistance, then measure each path's current at no load and on load — one path persistently drawing more current and running hotter at the ends is the signature of circulating current.

#### The trade: what each layer pays
- Strands move only the wire layer: topology unchanged, no new circulating loop; the entire bill is process — equal length, same path, equal tension, and broken strands that are hard to detect.
- Paths move the circuit layer: thinner wire, half the turns per path, easier insertion and end forming; the bill is the symmetry constraint, more end connectors, and a new failure channel (circulating current).
- The two stack: "2 strands × 2 paths" is common. Each added layer raises manufacturing and inspection cost, and one asymmetric layer ruins the rest.
- The order cannot be reversed: fix conductors per slot and turns per phase from the electromagnetic design first (t8 [[turns-and-wire-sizing|Turns and Wire Sizing]]), then choose strands or paths to satisfy the process. Splitting because "the wire is too stiff" and hunting turns afterwards usually breaks the voltage balance.

#### Failure symptoms and field criteria
- One strand broken: that coil's effective area halves and its resistance roughly doubles (3 strands with 1 broken → 1.5×), so the three-phase DC resistances go out of balance; the spot runs hot, then turns into a turn short. Judge by the DC-resistance imbalance criteria of GB/T 1032-2023 together with the surge waveform difference per JB/T 9615.1-2000.
- Uneven strands: current divides unevenly, one strand overheats and its enamel carbonizes; the routine test can pass and only a teardown shows one darkened strand — the classic hidden failure of multi-strand winding.
- Asymmetric paths: high no-load current, three-phase current imbalance, one path's ends clearly hotter; the temperature rise is finally judged against the resistance-method limits of GB/T 755-2025, not against an absolute temperature.
- Wrong gauge arithmetic: treating "parallel strands" as "half the diameter" under-counts copper — two φ1.4 strands are 3.08 mm², not the 6.16 mm² of one φ2.8; current density doubles and copper loss and temperature rise go over together.

#### Common variants (typology)
By "at which layer the current is shared", five types (values typical, varying by product and maker):
- Single round wire: small, low-voltage machines, a = 1, one strand; simplest, limited by wire stiffness and slot fill.
- Multi-strand: 2–4 strands common in random round windings, turn count fixed; most flexible, paid for in equal-length control and break detection.
- Parallel paths: 2–4 paths common in medium and large, high-voltage, multi-pole machines; requires pole-count and magnetic symmetry, e.g. 4 poles with 2 paths.
- Strands × paths: high-current low-voltage machines (such as automotive auxiliary motors) often use 2 strands × 2 paths to get thin wire while keeping the voltage balance.
- Flat conductors side by side and transposed: hairpin-type windings put several rectangular bars per slot; their segmentation and transposition belong to [[hairpin-winding|Hairpin Winding]] and are not counted as strands.

Boundary: this card only covers the two layers (strands and branches) and the symmetry requirement. Phase-to-phase voltage and current relations belong to [[star-delta-connection]], wire size and current density to t8 [[turns-and-wire-sizing]], slot geometry to [[slot-fill-factor]], and flat-conductor segmentation and transposition to [[hairpin-winding]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Strands versus parallel branches (left: orthographic end view along the coil axis, the dashed circle is one turn's boundary holding three parallel strands; right: circuit schematic of one phase split into two parallel paths; schematic proportions, not measured)">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="200" y1="16" x2="200" y2="206" stroke="var(--gray-5)" stroke-width="1" stroke-dasharray="4 4"/>
    <text x="100" y="30" text-anchor="middle" fill="var(--text)">Strands (3 per turn)</text>
    <circle cx="100" cy="118" r="23" fill="none" stroke="var(--gray-5)" stroke-width="1.2" stroke-dasharray="5 4"/>
    <circle cx="100" cy="105.9" r="10.5" fill="var(--brand)"/>
    <circle cx="89.5" cy="124.1" r="10.5" fill="var(--purple)"/>
    <circle cx="110.5" cy="124.1" r="10.5" fill="var(--orange)"/>
    <text x="100" y="196" text-anchor="middle" font-size="12" fill="var(--text-3)">Turns unchanged</text>
    <text x="300" y="30" text-anchor="middle" fill="var(--text)">Paths (2 parallel)</text>
    <line x1="252" y1="70" x2="348" y2="70" stroke="var(--brand)" stroke-width="2.2"/>
    <line x1="252" y1="166" x2="348" y2="166" stroke="var(--brand)" stroke-width="2.2"/>
    <line x1="272" y1="70" x2="272" y2="166" stroke="var(--brand)" stroke-width="2.2"/>
    <line x1="328" y1="70" x2="328" y2="166" stroke="var(--brand)" stroke-width="2.2"/>
    <rect x="259" y="90" width="26" height="14" fill="var(--orange)"/>
    <rect x="259" y="124" width="26" height="14" fill="var(--orange)"/>
    <rect x="315" y="90" width="26" height="14" fill="var(--orange)"/>
    <rect x="315" y="124" width="26" height="14" fill="var(--orange)"/>
    <text x="300" y="196" text-anchor="middle" font-size="12" fill="var(--text-3)">Half turns each, symmetric</text>
    <text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-2)">Schematic: left wire layer, right circuit layer</text>
  </g>
</svg>
```

### 一句话
Strands split a turn; branches split a phase

### 使用场景
**什么时候用**
- Turns and gauge refuse to fit the slot: choosing between strands and paths
- Verifying symmetry and circulating-current risk of multiple paths
- Reading the "strands × paths" fields on a winding datasheet

**什么时候不用**
- Computing current density itself — the copper-loss and thermal cards
- Deciding star or delta — the star/delta card
- Segmenting and transposing flat conductors — the hairpin card

### 主线位置
当前: 3
标题: 拆解部件
说明: How current is shared: strands at the wire level, paths at the circuit level

1. Start from density —— allowable density divides current into copper area
2. Sort out strands —— several wires per turn, turn count fixed
3. Sort out paths —— a phase in several circuits, turns per path shrink
4. Guard symmetry —— equal turns, equal magnetic potential, or circulation burns copper

### 容易混淆
- vs **Strands vs paths**：the easiest pair to mix — strands live inside a turn (several wires per turn), paths inside a phase (several independent circuits); changing either has different consequences.
- vs **Star/delta connection**：connection changes the voltage-current scale between phases; paths change the internal circuit structure of one phase — often tuned together but different levels.
- vs **Slot fill**：more strands affect the fill computation, but fill is a geometric constraint, not a means of sharing current.

### 选择题
A phase needs 4 turns and a single wire is too thick to wind. Which statement is correct?
- A. Switching to 2 parallel paths solves the "too thick to wind" problem
- B. Wind each turn with 2 parallel strands: turns stay 4, wire size halves the load per strand
- C. Parallel strands change the total turns per phase
- D. Paths and strands are fully equivalent, pick either
答案: B
解析: "Too thick" is a process problem solved by strands: the turn keeps its count while wires share it; changing paths also changes turns per path and the voltage balance — not equivalent.

### 接下来学什么
- [[star-delta-connection]] —— how paths and connection jointly set the voltage-current scale
- [[slot-fill-factor]] —— cross-checking strand count against slot area

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.1 "Principles and classification of AC windings": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. 1997 (2016 reprint), Ch. 6 on parallel strands and balanced branches: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 6109.1-2025 Enamelled Round Winding Wire — Part 1: General Requirements, State Administration for Market Regulation and Standardization Administration of China, 2025 (published 2025-10-05, effective 2026-05-01; nominal diameter series and enamel grades 1/2/3)
- GB/T 7095.1-2008 Enamelled Rectangular Copper Winding Wire — Part 1: General Requirements, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008 (effective 2009-03-01)
- GB/T 1032-2023 Test Methods for Three-Phase Asynchronous Motors, State Administration for Market Regulation and Standardization Administration of China, 2023 (DC resistance measurement and three-phase imbalance criteria, graded by rating)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (published 2025-08-01, effective 2026-02-01; resistance-method limits 80 K class B, 105 K class F, 125 K class H)
- JB/T 9615.1-2000 Test Methods for Turn Insulation of Random Windings in Low-Voltage AC Machines, State Bureau of Machinery Industry, 2000 (published 2000-04-24, effective 2000-10-01)
