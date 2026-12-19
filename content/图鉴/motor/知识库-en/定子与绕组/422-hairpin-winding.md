## 422. Hairpin Winding

- id: `hairpin-winding`
- 主题: `t4`

### 你可能会说

> The new project fixed a hairpin route; colleagues praise "high slot fill, short ends", but a veteran warns "watch the AC loss at high speed" — how do I weigh this account?

### 是什么
A hairpin winding forms rectangular conductors into U-shaped pins dropped straight into slots, then welds the open ends into a wave circuit — trading high slot fill and short end turns for power density, at the price of AC loss and a welding process.

### 别名
Hairpin winding、Rectangular wire winding、Flat copper wire winding、U-bar insertion winding

### 正文分点
#### What it looks like: a winding you insert
Rectangular conductors are pre-bent into U-shaped "hairpins"; the two legs drop into two adjacent slots (one slot pitch apart), and the open ends sit on the opposite side. Once the slots are full, the open ends are twisted into offset, trimmed, stripped of enamel and welded into a closed circuit. The layout is naturally double-layer (see [[double-layer-winding|Double-Layer Winding]]) and connects by wave logic (see [[lap-and-wave-winding|Lap and Wave Winding]]). Round wire is "wound"; a hairpin is "inserted" — and that fixes the process order: insert U-pins → fill layer by layer → twist → trim and strip → weld → impregnate and cure → test.

The geometry can be calculated before any hardware exists. With Q slots the mechanical slot pitch is 360°/Q and the electrical pitch is 360°·p/Q, where p is the pole-pair count. For a 48-slot, 8-pole machine (p=4) the slot pitch is 7.5° mechanical and 30° electrical; each layer is twisted one slot pitch, i.e. 7.5°. The weld count follows a formula too: each slot holds L layers, so L legs per slot reach the weld end, every hairpin brings two legs and two ends share one weld — hence welds = Q×L/2. For 48 slots and 6 layers that is 144 welds, which is where hairpin quality management concentrates.

#### Where it wins: three gains
The first gain is slot fill: random round wire typically reaches 35%–45%, flat-wire insertion typically 60%–70% (see [[slot-fill-factor|Slot Fill Factor]]), so nearly half again as much copper fits the same slot. The second is end turns: rectangular conductors pack flat against the slot walls and leave only twist-and-weld height at the ends, so the axial length is shorter than a round-wire winding and both core and housing can shrink. The third is cooling: the wide faces touch the slot wall and the layer above, lowering the slot's thermal resistance, so a higher current density is allowed at the same temperature rise.
Add the three and the result is power density: more output in the same volume, or the same output in less volume. Look at it the other way — keep round wire and neither the slot void nor the end length can be recovered, so the same density has to come from a larger frame, with weight and cost following.

#### Key values and the standards behind them
- Flat wire itself: GB/T 7095.1-2008 Enamelled Copper Flat Winding Wire — Part 1: General Requirements defines nominal bare-copper dimensions, corner radius and enamel requirements; the bare copper flat wire's dimensional and resistivity requirements are in GB/T 5584.2-2020 Copper, Aluminium and Their Alloys Flat Wire for Electrical Purposes — Part 2: Copper and Copper Alloy Flat Wire (published 2020-12-14, effective 2021-07-01), whose hard-drawn copper flat wire has a 20 °C DC resistivity no greater than 0.01777 Ω·mm²/m.
- Insulation heat class: winding insulation systems are named per GB/T 11021-2014 Electrical Insulation — Thermal Classification and Designation (B/F/H); temperature-rise limits by the resistance method are in GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, at 80 K for class B, 105 K for class F and 125 K for class H.
- Resistance and imbalance: GB/T 1032-2023 Test Methods for Three-Phase Induction Motors specifies DC resistance measurement and the three-phase imbalance criterion, graded by rating — the exact limits are to be read from the standard text.
- An illustrative slot dimension chain (assumed values, not measured): slot width 6.0 mm = conductor width 4.5 mm + 2×(single-side insulation 0.5 mm + single-side clearance 0.25 mm); slot depth 14.45 mm = 6 layers×1.8 mm + 5 interlayer insulations×0.25 mm + bottom/top insulation 0.8 mm + wedge 1.6 mm. Net slot area = 6.0×(14.45−1.6) = 77.1 mm²; copper area = 6×4.5×1.8 = 48.6 mm²; fill ≈63% — the arithmetic origin of "hairpins stuff more copper in".

#### Cost one: high-frequency AC loss
Eddy currents and the proximity effect inside a rectangular conductor are stronger than in round wire: current is pushed to the surface, so AC resistance rises with frequency (mechanism in [[skin-effect-in-wires|Skin Effect in Wires]]). The magnitude is easy to estimate from the skin depth δ = √(ρ/(π·f·μ₀)): copper at 20 °C gives about 9.3 mm at 50 Hz, 3.3 mm at 400 Hz, 2.3 mm at 800 Hz and 2.1 mm at 1000 Hz (calculated values). Electrical frequency follows f = p·n/60, so an 8-pole (p=4) machine at 12000 r/min runs at 800 Hz, where δ is only about 2.3 mm; a 2.0 mm conductor height is already close to one skin depth, the AC resistance factor is clearly above one, and copper loss and temperature rise climb together at high speed.
The counter is layer transposition: split one conductor along its height into several thin strips and swap their positions at the ends so each strip takes turns near the slot opening and near the slot bottom, while limiting the radial conductor height (engineering practice keeps it within one to two skin depths; this is design experience, not a standard limit). The price is a more complex end structure and extra forming or welding steps — copper loss bought down with process complexity.

#### Cost two: the weld end and process threshold
A 48-slot, 6-layer hairpin stator has 144 welds, and any cold joint is a contact resistance in series with the circuit: at best local overheating and faster insulation ageing, at worst an open circuit or a phase-resistance imbalance. Weld quality is usually controlled through penetration, porosity, misalignment and strip length, sampled by sectioning, X-ray or ultrasound, and contact-resistance measurement — this is manufacturer process specification; no public national-standard clause was found that sets a unified acceptance criterion for copper flat-wire hairpin weld joints (what exists publicly covers general welding and resistance-measurement methods, while the criterion itself is set by the manufacturer).
The process threshold also shows in tooling and repair: hairpins need forming dies, insertion tooling, a twisting machine and laser or TIG welding equipment; welds cannot be undone, so a rework is essentially a rebuild — the opposite of round wire's "wind it again" logic.

#### The trade: hairpin or round wire
- Go hairpin: you buy high slot fill, short ends, direct cooling and high power density; you pay high-frequency AC loss, welding and equipment investment, less design freedom (slot shape, layer count and coil pitch are constrained by forming and welding) and difficult repair.
- Go round wire: you buy flexibility, low cost, and the ability to tune turns through parallel strands and parallel paths (see [[wire-gauge-and-parallel-paths|Wire Gauge and Parallel Paths]]); you pay a fill of only about forty percent, long ends and a larger package for the same power.
- The criterion is not "advanced or not" but the duty cycle: a drive motor with a large high-speed share must account AC and DC resistance separately, or the low-speed dyno data looks great while high-speed efficiency sags; for low-speed, high-torque, small-batch industrial motors, round wire is often the better deal.

#### Failure symptoms and field criteria
- Efficiency drop and over-temperature at high speed: AC loss not controlled. Judge from the efficiency and temperature-rise curves at several speeds on the same machine, with temperature rise judged against the GB/T 755-2025 resistance-method limits by class; a teardown often shows blue-tinted conductors and carbonised enamel at the slot opening.
- Local overheating, phase-resistance imbalance or an open circuit: a cold weld. Judge per the GB/T 1032-2023 DC resistance measurement and imbalance grading, plus contact-resistance sampling of welds; the fault usually sits at the one or two hottest welds.
- Earth or turn-to-turn breakdown: insulation scratched during insertion or twisting, or burrs at the slot opening. Judge by the dielectric withstand and insulation-resistance tests, with test voltage and duration read from the product safety standard; a teardown shows torn slot liner and bright conductor edges.
- End height or angle out of tolerance, assembly interference: twist applied by the wrong angle (it should be one slot pitch, e.g. 7.5° at 48 slots) or a layer inserted in the wrong order. Judge by measuring end height and twist angle, and by checking layer sequence numbers.

#### Common variants (typology)
Four families by conductor shape and welding scheme (values are typical and vary by manufacturer and product):
- Hair-pin (U-shaped): one welded end only, one twisting and one welding pass after insertion; the automotive mainstream, commonly 4–8 layers.
- I-pin (straight bar): both ends are welded, so the weld count is roughly double (about 288 for 48 slots and 6 layers) and the ends are taller, but insertion and forming are simpler.
- X-pin: part of the straight leg at the weld end is removed to press end height down, with a weld structure similar to hairpins.
- S-winding (continuous wave): the conductor bends continuously in an S, with no welds at all and the most compact ends, but complex forming and high demands on wire and tooling.
Layer count is another variant axis: more layers mean higher fill and more transposition freedom, with the weld count rising as Q×L/2; transposed versus non-transposed directly decides high-speed behaviour.

Boundary: this card only covers the hairpin shape and the three trade-offs of gain and cost. The physics of skin and proximity effect belongs to [[skin-effect-in-wires]], end twisting, forming and welding to [[end-turns-and-forming]], wire rolling and coating processes to the materials and processes volume, and the definition and arithmetic of slot fill to [[slot-fill-factor]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Two features of hairpin windings (left: orthographic cross-section of a stator slot with rectangular conductors packed against the walls; right: orthographic front view of one U-shaped hairpin whose two legs sit in adjacent slots and whose open ends are welded; schematic proportions, not measured)">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="62" y="48" width="76" height="124" fill="var(--surface)" stroke="var(--gray-5)" stroke-width="1.6"/>
    <rect x="66" y="52" width="68" height="116" fill="none" stroke="var(--gray-6)" stroke-width="1.2"/>
    <rect x="68" y="55" width="64" height="15" fill="var(--purple)"/>
    <rect x="68" y="77" width="64" height="15" fill="var(--purple)"/>
    <rect x="68" y="99" width="64" height="15" fill="var(--purple)"/>
    <rect x="68" y="121" width="64" height="15" fill="var(--purple)"/>
    <rect x="68" y="143" width="64" height="15" fill="var(--purple)"/>
    <text x="100" y="34" text-anchor="middle" font-size="12" fill="var(--text-2)">Bars pack the walls</text>
    <line x1="100" y1="38" x2="100" y2="54" stroke="var(--gray-5)" stroke-width="1"/>
    <text x="100" y="196" text-anchor="middle" font-size="12" fill="var(--text-3)">Fill about 60%</text>
    <rect x="232" y="44" width="20" height="116" fill="none" stroke="var(--gray-5)" stroke-width="1.2"/>
    <rect x="310" y="44" width="20" height="116" fill="none" stroke="var(--gray-5)" stroke-width="1.2"/>
    <path d="M240 52 V150 Q240 176 266 176 H292 Q318 176 318 150 V52" fill="none" stroke="var(--orange)" stroke-width="6"/>
    <line x1="318" y1="52" x2="348" y2="52" stroke="var(--orange)" stroke-width="5"/>
    <circle cx="318" cy="52" r="5" fill="var(--orange)"/>
    <text x="316" y="34" font-size="12" fill="var(--text-2)">Welded end</text>
    <line x1="330" y1="38" x2="330" y2="52" stroke="var(--gray-5)" stroke-width="1"/>
    <text x="392" y="198" text-anchor="end" fill="var(--text)">U-shaped hairpin</text>
    <line x1="286" y1="194" x2="272" y2="178" stroke="var(--gray-5)" stroke-width="1"/>
    <text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">Schematic: slot section (left), hairpin (right)</text>
  </g>
</svg>
```

### 一句话
Bars fill the slot; the far end is only a weld

### 使用场景
**什么时候用**
- Selecting a new design: weighing hairpin gains against process thresholds versus round wire
- High-speed discussions: accounting AC resistance and conductor transposition
- Aligning with the line on weld-end quality criteria

**什么时候不用**
- Low-cost, small-batch work where round wire suffices — tooling and equipment do not pay back
- Round-wire fill and parallel strands — the round-wire cards
- Flat-wire rolling and enamel processes — the materials topic

### 主线位置
当前: 3
标题: 拆解部件
说明: The new mainstream of automotive windings: complexity traded for power density

1. Know the form —— U-pins inserted, ends welded into circuits
2. Keep the gains —— fill, short ends, direct cooling
3. Face the cost —— skin and proximity effects raise AC resistance
4. Learn the criteria —— high speed demands transposition and separate AC/DC accounting

### 容易混淆
- vs **Round-wire winding**：round wire is wound, hairpin is inserted; round wire is flexible with low fill, hairpin is efficient with new process and AC-loss questions.
- vs **Wave winding**：wave is a connection logic, hairpin a conductor shape — hairpins usually pair with wave, but "hairpin" does not mean "wave".
- vs **Transposed winding**：transposition splits conductors along height to cut AC loss; hairpins often carry transposition to perform, but transposition is not exclusive to hairpins.

### 选择题
A drive motor with a notably high top speed switches to hairpin: dyno data passes at low speed, efficiency drops clearly at high speed. The most likely cause?
- A. Over-high fill degrading cooling
- B. Skin and proximity effects raising AC resistance at high frequency, without conductor transposition
- C. Excessive weld resistance at the ends
- D. Wrong slot-pole combination
答案: B
解析: High speed means high electrical frequency; rectangular conductors' AC resistance climbs with frequency and copper loss grows at high speed without transposition; A runs opposite to the symptom, C and D are different problems.

### 接下来学什么
- [[skin-effect-in-wires]] —— the physics behind AC loss
- [[end-turns-and-forming]] —— weld ends and forming details

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.1 "Principles and classification of AC windings": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. 1997 (2016 reprint), Ch. 6 on winding forms and copper area in the slot: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 7095.1-2008 Enamelled Copper Flat Winding Wire — Part 1: General Requirements: Standardization Administration of China, 2008 (published 2008-06-13, effective 2009-03-01; defines nominal bare-copper dimensions, corner radius and enamel)
- GB/T 5584.2-2020 Copper, Aluminium and Their Alloys Flat Wire for Electrical Purposes — Part 2: Copper and Copper Alloy Flat Wire: State Administration for Market Regulation, Standardization Administration of China, 2020 (published 2020-12-14, effective 2021-07-01; hard-drawn copper flat wire 20 °C DC resistivity ≤0.01777 Ω·mm²/m)
- GB/T 11021-2014 Electrical Insulation — Thermal Classification and Designation: Standardization Administration of China, 2014 (heat classes B/F/H)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: State Administration for Market Regulation, Standardization Administration of China, 2025 (published 2025-08-01, effective 2026-02-01; resistance-method temperature-rise limits 80 K / 105 K / 125 K for classes B / F / H)
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors: State Administration for Market Regulation, Standardization Administration of China, 2023 (DC resistance measurement and three-phase imbalance criterion, graded by rating — exact limits per the standard text)
