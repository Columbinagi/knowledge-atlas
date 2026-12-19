## 810. Magnet Selection

- id: `magnet-selection-in-design`
- 主题: `t8`

### 你可能会说

> How is a magnet grade actually chosen? Is "just buy the best" right, and how much demagnetization margin is enough?

### 是什么
Magnet selection fixes the grade family on two coordinates — operating point and temperature: first the coercivity demanded by the worst case (large current + high temperature), then the remanence and volume demanded by the magnetic circuit; performance tiers and cost rise together, and selection is really about keeping the right margin. Why it deserves its own card: the magnet is the only part that "remembers" an overload — one irreversible demagnetization permanently lowers performance, so selection is computed on the worst case, never estimated from rated operation.

### 别名
Magnet selection、Grade choice、Permanent-magnet material choice、Temperature-class choice

### 正文分点
#### Two-step selection
Step one fixes the coercivity tier by "no demagnetization in the worst case": the demagnetizing field at maximum load current, highest ambient temperature and short-circuit conditions combined must leave the operating point above the demag-curve knee (see [[demag-curve-working-point|Demagnetization Curve and Working Point]]); step two fixes remanence and volume by the magnetic circuit's appetite (see [[remanence-and-coercivity|Remanence and Coercivity]]).
Put the two steps in computable form: first Hcj(T) ＝ Hcj(20 ℃)×[1＋α×(T－20 ℃)], with α the coercivity temperature coefficient (sintered NdFeB typically −0.55 to −0.60 %/K, typical values varying with supplier and grade); then the worst-case demagnetizing field H_d (short-circuit current, overload current and high temperature combined); the criterion is H_d ≤ 0.8×Hcj(T) (the 20% margin typical of company rules — standards do not set it). Step two backs out magnet area and thickness from the hot remanence: Br(T) ＝ Br(20 ℃)×[1＋β×(T－20 ℃)] with β of −0.11 to −0.12 %/K (typical values, varying with supplier) — the magnetic circuit must use hot Br; this is the step most often skipped.

#### Temperature classes
The N/M/SH/UH/EH families denote different applicable temperature ceilings (the letters N/M/SH/UH/EH only differ in their temperature ceiling; see [[magnet-grade-families|Magnet Grade Families]]); at equal remanence, higher temperature class costs more — choose by the actual maximum working temperature, not by imaginary margins.
The family-to-ceiling mapping is a supplier-datasheet convention, not a mandatory national-standard clause: N/M/H/SH/UH/EH commonly correspond to about 80/100/120/150/180/200 ℃ maximum working temperature (typical values, varying with supplier; consult the datasheet), and at equal Br each step up raises Hcj and price. Selection is therefore not "hotter is safer" but "the real maximum temperature falls inside a family's ceiling and the worst-case demag criterion passes" — if the temperature can be brought down, the family can come down.

#### Demagnetization margin
How much margin is a direct safety-versus-cost trade: stated as a criterion — "the minimum working point's field strength must stay above the knee with a design margin set by company rules and failure cost"; overload and short-circuit margins are checked separately (see [[short-circuit-demag-protection|Short Circuit and Demagnetization Risk]]).
Keep two margins apart: the knee margin (working point relative to the demag-curve knee) and the Hcj margin (H_d relative to Hcj(T), i.e. H_d/Hcj(T)); field reviews and plants use the latter because it converts directly into allowed temperature and current. Overload at twice rated current and a three-phase symmetric short are two different duty lines: the short-circuit demagnetizing field is usually larger but comes with high temperature and a short duration, so the worst combination is taken as "high temperature + short circuit", not at rated operation.

#### Consistency and sorting
With the family fixed, sorting granularity and pairing rules follow (see [[magnet-measurement-sorting|Magnet Measurement and Sorting]]) — inconsistent magnets silently eat the electromagnetic balance the design worked to build; supply and sorting are part of selection, not procurement's side note.
Sorting screens two quantities, Br and Hcj: the Br bin affects KT and cogging-torque consistency, the Hcj bin affects demag safety. Mixing bins in one motor raises torque ripple, current imbalance and NVH, so the rule "same bin per motor" versus "bin by rotor position" is fixed before price is discussed.

#### Worked example: fixing the family at a 150 ℃ worst case
Inputs (assumed values, to show the method): maximum working temperature 150 ℃; at 20 ℃ the candidate families are SH with Br 1.30 T and Hcj 1592 kA/m, UH with Hcj 1990 kA/m, EH with Hcj 2388 kA/m (typical N42-series values, varying with supplier); coercivity coefficient −0.55 %/K; worst-case demagnetizing field H_d ＝ 520 kA/m (assumed for a high-temperature plus short-circuit case).
Step 1, Hcj at 150 ℃: the rise is 130 K, so the factor is 1－0.0055×130 ＝ 0.285; SH gives 1592×0.285 ＝ 453.7 kA/m, UH 566.6 kA/m, EH 679.6 kA/m.
Step 2, apply the criterion H_d ≤ 0.8×Hcj(150): Hcj(150) ≥ 520/0.8 ＝ 650 kA/m is required; SH at 453.7 fails, UH at 566.6 fails, EH at 679.6 passes (520/679.6 ＝ 0.765, an actual margin of 23.5%).
Step 3, the performance price: Br(150) ＝ 1.30×(1－0.0012×130) ＝ 1.097 T, 15.6% below room temperature; the magnetic circuit must be recomputed at 1.097 T, otherwise KT estimated from cold Br is about 18% too high.
Conclusion: choose EH. Trade-off: if cooling is strengthened and the maximum working temperature is held to 120 ℃, SH gives Hcj(120) ＝ 1592×(1－0.0055×100) ＝ 716 kA/m ≥ 650 and becomes usable — temperature and family convert into each other, which is why thermal design and magnet selection must be discussed together (see [[thermal-check-design|Thermal Check]]).

#### Common variants (typology)
- Sintered NdFeB versus bonded versus hot-pressed: sintered bodies reach Br 1.2–1.45 T with a full Hcj bin range (typical values, varying with supplier) and are the automotive main magnet; bonded magnets reach Br about 0.5–0.8 T (typical), form freely and can be moulded into assemblies, but sit one tier lower in performance and temperature; hot-pressed or hot-deformed magnets fall between, with constrained orientation and shape.
- Grade families N/M/H/SH/UH/EH: rising temperature ceiling and price; at equal Br a higher family raises Hcj, buying demag safety at cost.
- Orientation and magnetization: parallel, radial and multi-pole magnetization change the surface-flux distribution and eddy-current loss; surface-mounted rotors mostly use parallel or radial, interior rotors mostly parallel-magnetized blocks.
- Platform family versus custom bins: a shared family amortizes purchasing and sorting cost but every motor must still be re-checked at its worst case; custom bins fit performance tightly at the price of supply-chain and bin-management complexity.

#### Failure modes and field criteria
- Irreversible demagnetization: no-load back-EMF falls more than 5% below the as-built value (typical criterion, compared at the same temperature and speed), or torque drops clearly at the same current; teardown shows discoloured patches on magnet faces and a surface-flux scan 10% low.
- Reversible high-temperature weakening: hot torque is low and current high, recovering as temperature falls — this is the Br coefficient at work, not demagnetization; do not condemn the magnet.
- Poor consistency: rising torque ripple and current imbalance, prominent NVH orders; check against the batch Br/Hcj sorting record and the back-EMF waveform.
- Coating failure: rust after salt spray or damp heat, magnet swelling and a loose rotor fit, in the extreme a rub (criteria: uneven air gap, rub marks).
- Over-specified family without thermal support: cost rises and performance does not — the typical over-design symptom; a review should demand the worst-case temperature and H_d calculation.

#### How to use the standards
- GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets gives grade designations and magnetic-property ranges (Br, Hcj, Hcb and so on) and is the basis for "the grade matches the drawing"; it does not say which family to choose or how much margin to keep — specific values per the standard text and the supplier datasheet.
- GB/T 3217-2013 Methods of measurement of the magnetic properties of permanent magnet (hard magnetic) materials gives the Br/Hcj measurement method used for binning and incoming inspection.
- GB/T 18488-2024 Drive motor systems for electric vehicles governs system-level acceptance (torque, efficiency, temperature rise); performance lost to demagnetization finally shows up on the system bench, and specific limits sit in the standard text.
- Textbook: Modern Permanent Magnet Machines: Theory and Design, Ch. 2 covers permanent-magnet properties and selection (Br, Hcj, demag curve, temperature coefficients), and formulas follow that source.

Boundary: this card covers only how a magnet grade is chosen; the demag curve and working point belong to [[demag-curve-working-point]], sorting and measurement to [[magnet-measurement-sorting]]; where the hot temperature comes from belongs to [[thermal-check-design]], and whether the magnetic circuit is fed belongs to [[magnetic-circuit-check]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Hcj–temperature curves (schematic): Hcj of the SH, UH and EH families falls linearly with temperature; at 150 ℃ only EH meets the 650 kA/m worst-case demand">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="62" y1="44" x2="62" y2="172" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="62" y1="172" x2="340" y2="172" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="62" y1="87.1" x2="340" y2="152.5" stroke="var(--brand)" stroke-width="1.8"/>
    <line x1="62" y1="65.9" x2="340" y2="147.6" stroke="var(--orange)" stroke-width="1.8"/>
    <line x1="62" y1="44.6" x2="340" y2="142.7" stroke="var(--purple)" stroke-width="1.8"/>
    <line x1="62" y1="137.3" x2="340" y2="137.3" stroke="var(--text-2)" stroke-width="1.2" stroke-dasharray="5 4"/>
    <line x1="320" y1="44" x2="320" y2="172" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="3 4"/>
    <line x1="344" y1="148" x2="322" y2="147.8" stroke="var(--text-3)" stroke-width="1"/>
    <line x1="344" y1="120" x2="322" y2="141.8" stroke="var(--text-3)" stroke-width="1"/>
    <line x1="344" y1="104" x2="322" y2="135.8" stroke="var(--text-3)" stroke-width="1"/>
    <text x="346" y="152" fill="var(--brand)">SH</text>
    <text x="346" y="116" fill="var(--orange)">UH</text>
    <text x="346" y="100" fill="var(--purple)">EH</text>
    <text x="62" y="30" font-size="12" fill="var(--text-2)">Hcj (kA/m)</text>
    <text x="62" y="188" text-anchor="middle" font-size="12" fill="var(--text-2)">20 ℃</text>
    <text x="320" y="188" text-anchor="middle" font-size="12" fill="var(--text-2)">150 ℃</text>
    <text x="398" y="188" text-anchor="end" font-size="12" fill="var(--text-2)">T (℃)</text>
    <text x="66" y="160" font-size="12" fill="var(--text-3)">Demand Hcj ≥ 650 kA/m (20% margin)</text>
    <text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Schematic: Hcj falls with T; at 150 ℃ only EH passes</text>
  </g>
</svg>
```

### 一句话
Worst-case point sits in SH: choose SH or a hotter family.

### 使用场景
**什么时候用**
- Concept-stage grade-family and tier selection
- Re-checking demagnetization margin at overload/short-circuit and adjusting the family
- Reviewing magnet specifications (family, sorting, orientation) for coherence

**什么时候不用**
- The physics of Br/Hc — see [[remanence-and-coercivity|Remanence and Coercivity]]
- Reading the demag curve — see [[demag-curve-working-point|Demagnetization Curve and Working Point]]
- Manufacturing and sorting processes — see [[magnet-manufacturing-overview|Magnet Manufacturing Overview]]

### 主线位置
当前: 4
标题: Learn the design
说明: Magnets are the most expensive performance-and-safety knob: the family sets the safety floor, the tier sets the performance ceiling

1. Compute the worst case —— demagnetizing demand at current × temperature × short circuit
2. Fix the family —— temperature class covering the real maximum
3. Fix the tier and volume —— backed out by the magnetic circuit
4. Fix sorting and orientation —— closed with the supply chain

### 容易混淆
- vs **Higher grade is better**：a higher tier is costlier and does not necessarily raise performance — temperature classes solve temperature, remanence tiers solve magnetics; do not mix them.
- vs **Safety factor**：magnets are brittle with drifting magnetic parameters; the margin logic differs from structural safety factors.
- vs **Bonded magnets**：one tier lower in performance but formable into complex shapes — main magnets remain sintered bodies (see [[magnet-manufacturing-overview|Magnet Manufacturing Overview]]).

### 选择题
A motor sees 85℃ ambient with 2× overload duty. When picking the magnet family, one should?
- A. Pick the room-temperature N family for cheapness
- B. Pick an SH or higher temperature family based on "85℃ ambient plus overload temperature rise"
- C. Jump straight to the highest EH family
- D. Treat family as temperature-independent
答案: B
解析: Families follow the real worst working temperature (ambient plus self-heating): 85℃ ambient plus overload heating usually exceeds the N family's range. C is over-design, A is a safety hole, D is a misconception.

### 接下来学什么
- [[magnetic-circuit-check]] —— with magnets fixed, does the circuit get fed
- [[temperature-effects-on-magnets]] —— how the margin drifts with temperature

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 2 "Properties and Selection of Permanent Magnet Materials": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2017
- GB/T 3217-2013 Methods of measurement of the magnetic properties of permanent magnet (hard magnetic) materials: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2013
- GB/T 18488-2024 Drive motor systems for electric vehicles: State Administration for Market Regulation / Standardization Administration of China, issued and effective 2024-05-28
