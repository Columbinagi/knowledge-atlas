## 222. Force on a Current-Carrying Conductor

- id: `force-on-current-conductor`
- 主题: `t2`

### 你可能会说

> Lay a copper bar across two rails, put it between magnet poles, and switch on the current: the bar slides away by itself. Nothing touches it — who is pushing?

### 是什么
The magnet makes a field between its poles, and the bar carries current. Where the two meet, the bar feels a sideways push, perpendicular both to the field and to the current. This is the Ampere force, the last step in a motor's force chain: the magnetic circuit makes the field, the winding supplies the current, geometry supplies the length, and the three together give the force. The formula comes later; first see what each of the three controls.

### 别名
Ampere force、Electromagnetic force、F=BIL、Lorentz force (macroscopic form)

### 正文分点

#### First, an experiment: the bar is pushed away
Lay a copper bar across two parallel rails, place the assembly between the poles of a horseshoe magnet, and connect the rails to a DC supply. Close the switch and the bar slides along the rails; swap the supply polarity and it slides the other way; turn the magnet over and the direction reverses again. Size and direction are both set by the field, the current and the length — none can be missing.

#### Three quantities: B, I, L
B is the flux density where the bar sits, in teslas (T) — in plain words, "how dense the field is", drawn as the horizontal arrows. I is the current in the bar, in amperes (A), drawn as the dot at the centre meaning current out of the page. L is the effective length of the bar inside the field, in metres (m), drawn as the vertical rod. The force is largest when the three are mutually perpendicular; at an angle, only the perpendicular part counts. This card adds only F (Ampere force, the push of a field on a current-carrying conductor, newtons, N) and L; B is defined in [[flux-density-and-permeability|Flux Density and Permeability]], and I is current.

Written out: F = B·I·L. Check the units first: T × A × m = N, exactly force. It is not a new law — it is the force on a moving charge summed along the whole conductor.

#### Formula, dimensions, and when it applies
For a straight conductor, with a nearly uniform field where it sits and the same current along its whole length, the Ampere force is F = B·I·L·sinθ: B is flux density (T), I current (A), L the effective length in the field (m), and θ the angle between B and I; when the three are mutually perpendicular sinθ = 1 and F = B·I·L. In vector form F = I·L×B, with direction from the cross product, equivalent to the left-hand rule. Check dimensions first: T × A × m = (N/(A·m)) × A × m = N, so it closes. State the conditions too: if B varies along the conductor, integrate element by element, F = ∫B·I·dl; with alternating current the force varies in time, instantaneous F(t) = B·i(t)·L, and peak and RMS values must not be mixed; the B in slots and teeth differs greatly from the air-gap value, so engineering estimates use the average air-gap density times the winding factor, with finite element analysis for exact values.
Know the derivation path as well: the force on one moving charge is the Lorentz force F = q·v·B; current in a conductor is drift of many charges, I = n·q·S·v (n carrier density, S cross-section), and summing the single-charge force along the length gives F = B·I·L. The Ampere force is therefore not a new law but the macroscopic average of the Lorentz force — which also explains why the force vanishes the instant the current stops.

#### Order of magnitude: what one conductor gives, what torque follows
- Worked example (calculated values): B = 0.8 T, I = 400 A, L = 0.15 m give F = 0.8 × 400 × 0.15 = 48 N when perpendicular; with a lever arm r = 0.06 m one conductor contributes M = F·r ≈ 2.9 N·m; if 48 conductors around the circumference push the same way, the sum is about 138 N·m.
- Compare with a 100 kW / 3000 r/min machine: rated torque M = 9550·P/n ≈ 318 N·m (calculated value; 9550 converts kW and r/min to N·m). A machine delivers torque through the product of conductor count, current and flux density, not through one large force.
- Typical operating points (typical values, varying with steel grade, magnets and cooling): air-gap flux density 0.6–1.0 T; stator tooth density 1.6–2.0 T, beyond which saturation sets in; copper winding current density 10–20 A/mm², low for continuous duty and high for short-time peaks.
- Order-of-magnitude conclusion: one conductor gives a few to tens of newtons, a whole machine hundreds of newton-metres, and the gap is the geometric amplification of "count × radius".

#### Direction: the left-hand rule
Open the left hand, let the field lines enter the palm, point the four fingers along the current, and the thumb gives the force. This is the left-hand rule (motor rule), used when current is known and force is sought. With the field pointing right and current out of the page as drawn, the thumb points up and the bar moves up. The force is always perpendicular to the plane of B and I; change either and the force turns with it. Details in [[left-right-hand-rules|Left- and Right-Hand Rules]].

#### Landing in a motor: from one bar to shaft torque
In a motor the stator field crosses the gap onto the rotor conductors, and each conductor gets F = B·I·L. All these forces point along the circle's tangent and share the same rotor radius; multiplying each force by the radius and summing gives shaft torque (derived in [[torque-generation-basics|How Torque Is Produced]]). One conductor may give only a few newtons, and with a 0.05 m radius barely a tenth of a newton-metre; but a rotor has hundreds of them, all pushing the same way, and the sum reaches tens of newton-metres. The circuit makes B, the winding supplies I, geometry gives L and the radius — four design variables.

#### Where this analogy breaks
People picture the Ampere force as "wind lifting a flag". Two failures: wind pushes a whole surface, while the Ampere force acts only on a current-carrying conductor and vanishes the instant current stops; and wind direction is external, whereas the Ampere force must be perpendicular to both B and I, forming a right-handed set. One more: a conductor that moves generates back-EMF, which throttles the current — in a real motor, pushing and being pushed happen together.

#### Design trade-off: making the force bigger, and where the cost lands
- Raise B: more output for the same size, smaller volume, but iron loss rises roughly with B², the stator tooth is already near its knee at 1.6–2.0 T, and pushing further only adds excitation current and heat; stronger magnets cost more and bring demagnetization and assembly-force risks.
- Raise I: force is proportional to I, but copper loss is proportional to I², so temperature rise and device current stress climb together; short-time peaks can ride on thermal capacity, continuous duty is limited by cooling.
- Lengthen L: force is proportional to L, but the axial length grows and end leakage reactance, windage and critical speed all get worse; a high-speed machine prefers a larger diameter over more length.
- The real hard constraints are heat, magnetic saturation and installation size, not the formula itself: the design point usually sits where "tooth density near the knee, winding temperature near its limit, length limited by the envelope" meet.

#### Failure and field criteria
- Open phase: a phase without current contributes no Ampere force, and the torque from the remaining two phases turns into a pulsation at twice the electrical frequency. Criteria: clearly unbalanced three-phase currents (one near zero), higher current at the same load, a twice-line-frequency component in torque and vibration, and a DC-resistance measurement to locate the break.
- Magnetic saturation: current keeps rising while force does not rise in proportion, showing as a knee in the current–torque curve, tooth density above about 1.8 T (typical value, grade-dependent), and faster temperature rise. Confirm with no-load and locked-rotor/load tests: asynchronous machines per GB/T 1032-2023, synchronous machines per GB/T 1029-2021, with the exact test items and criteria as the standard text says.
- Short-circuit current surge: F scales with I², so a 10 kA short against a 400 A rating means 25 times the current and about 625 times the force (calculated values); end windings deform, bindings loosen and insulation is damaged. Criteria: DC resistance and inductance deviating from factory values, changed end-winding appearance and dimensions, insulation resistance and withstand-voltage tests; condemning the machine follows the maker's rule, and no unified public clause was found.
- Overheating: winding temperature rise beyond the insulation class limit accelerates ageing. GB/T 755-2025 sets temperature-rise limits (graded by rating and cooling method; exact numbers as the standard text says); GB/T 11021-2014 gives the thermal classes: class B 130 °C, class F 155 °C, class H 180 °C (as the standard text says). Engineering experience: every further 8–10 K of rise roughly halves insulation life — an empirical rule, not a standard clause.

#### Common variants (typology)
The same family has four "forces" that are easy to mix, so mark the boundaries:
- Ampere force F = B·I·L: a macroscopic current-carrying conductor with nearly uniform B and the same current along its length; this card's scope.
- Lorentz force F = q·v·B: a single moving charge, the microscopic origin of the Ampere force; multiply by sinθ when v is not perpendicular to B.
- Static magnetic force (between poles, magnet attracting iron): no current involved; it comes from magnetic dipoles and induced magnetization and does not satisfy F = B·I·L.
- Reluctance torque: needs no current-carrying conductor; it comes from iron seeking the easy-flux direction (minimum reluctance), covered by [[reluctance-torque|Reluctance Torque]].
By current waveform: direct current gives a constant force; alternating current gives an instantaneous force F(t) = B·i(t)·L that varies, and three phases displaced 120° in space with currents displaced 120° in time only combine into a steady rotating torque after summation (the summing belongs to [[torque-generation-basics|How Torque Is Produced]]).

#### How to use the standard clauses
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance governs ratings and temperature rise: look up rated torque and temperature-rise limits by rating and cooling method; this card's F = B·I·L only gives where the force comes from.
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors and GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines govern testing: locked-rotor and load tests measure torque and current and verify the current–torque relation and its saturation knee, per each standard's text.
- GB/T 11021-2014 Electrical Insulation — Thermal Classification and Designation governs thermal class: use it for class B/F/H temperatures; temperature-rise limits and insulation class are two different sets of numbers — do not mix them.
- GB/T 2900.25-2008 Electrical Terminology — Rotating Machines and GB/T 3102.5-1993 Quantities and Units — Electricity and Magnetism govern terms and units: B in T, I in A, L in m, F in N; check dimensions before writing a report.

Boundary: this card covers one conductor only; summing many into torque belongs to [[torque-generation-basics|How Torque Is Produced]]; forces on induced currents belong to [[lenz-law|Lenz's Law]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Ampere force, orthographic schematic: a conductor cross-section carries current out of the page in horizontal field lines and is pushed vertically; F = B·I·L and the effective length are marked">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <rect x="28" y="40" width="204" height="150" rx="4" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
  <g stroke="var(--gray-4)" stroke-width="1.6">
    <line x1="40" y1="70" x2="212" y2="70"/>
    <line x1="40" y1="100" x2="212" y2="100"/>
    <line x1="40" y1="130" x2="212" y2="130"/>
    <line x1="40" y1="160" x2="212" y2="160"/>
  </g>
  <path d="M212 66 l-8 4 v-8 Z" fill="var(--gray-4)"/>
  <path d="M212 96 l-8 4 v-8 Z" fill="var(--gray-4)"/>
  <path d="M212 126 l-8 4 v-8 Z" fill="var(--gray-4)"/>
  <path d="M212 156 l-8 4 v-8 Z" fill="var(--gray-4)"/>
  <rect x="126" y="58" width="8" height="104" rx="3" fill="var(--brand)"/>
  <circle cx="130" cy="110" r="12" fill="var(--brand)"/>
  <circle cx="130" cy="110" r="3" fill="var(--on-brand)"/>
  <line x1="130" y1="84" x2="130" y2="52" stroke="var(--orange)" stroke-width="2.4"/>
  <path d="M130 44 l-5 9 h10 Z" fill="var(--orange)"/>
  <text x="36" y="32" fill="var(--text-2)">Field lines B (T)</text>
  <line x1="96" y1="36" x2="106" y2="70" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="146" y="52" fill="var(--orange)">Force F (N)</text>
  <line x1="142" y1="52" x2="131" y2="62" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="146" y="140" fill="var(--brand)">Length L (m)</text>
  <line x1="142" y1="136" x2="135" y2="140" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="24" y="196" fill="var(--text-2)">Current I out of page (A)</text>
  <line x1="143" y1="192" x2="127" y2="122" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="252" y="92" fill="var(--brand)">F = B·I·L</text>
  <text x="252" y="118" fill="var(--text-2)">T·A·m = N</text>
  <text x="252" y="144" fill="var(--text-3)">Max at 90°</text>
  <text x="252" y="164" fill="var(--text-3)">Shown: B ⟂ I</text>
  <text x="200" y="218" text-anchor="middle" fill="var(--text-2)">Orthographic: force ⟂ the plane of B and I</text>
  </g>
</svg>
```

### 一句话
A current-carrying conductor is pushed sideways: F = B·I·L, ⟂ B and I.

### 使用场景
**什么时候用**
- Computing per-conductor force from winding current, then estimating torque
- Judging a conductor's force direction (with the left-hand rule)
- Understanding "more current or denser field means more torque"

**什么时候不用**
- Magnet-magnet forces with no current — static attraction, no I involved
- Torque details among several current-carrying coils — master one conductor first
- Forces in an induction rotor — same principle, but I is induced

### 主线位置
当前: 2
标题: Grasp the principles
说明: Twelfth card: the last link of the force chain — circuit makes B, winding supplies I, geometry gives L

1. Run the experiment —— the bar is pushed once current flows
2. Name the three —— what B, I and L each control
3. Set the direction —— force perpendicular to the B–I plane
4. Land in the motor —— force times radius sums into torque

### 容易混淆
- vs **Static magnetic force**：magnets attract iron with no current; the Ampere force requires I — different origins.
- vs **Lorentz force**：Lorentz acts on a single moving charge; the Ampere force is its macroscopic sum along a conductor.
- vs **Reluctance torque**：reluctance torque comes from iron seeking the easy flux direction and needs no current-carrying conductor; this card is the electromagnetic branch.

### 选择题
At a conductor: flux density 0.8 T, current 50 A, effective length 0.1 m, B perpendicular to I. The force is about?
- A. 0.4 N
- B. 4 N
- C. 40 N
- D. 400 N
答案: B
解析: F = BIL = 0.8 × 50 × 0.1 = 4 N; one conductor's force is modest, but a rotor has hundreds — multiply by radius and sum, and torque emerges.

### 接下来学什么
- [[left-right-hand-rules]] —— the hand-shape quick reference for directions
- [[torque-generation-basics]] —— the summing chain from one force to machine torque
- [[torque-equation-psi-f-times-iq]] —— t3 turns these forces into a design formula

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 4 "Steady Magnetic Field": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Appendix B "Electromagnetic Torque" §B.1 (forces on current-carrying conductors and ferromagnetic bodies): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008 Electrical Terminology — Rotating Machines: Standardization Administration of China, 2008 (terms for Ampere force and electromagnetic torque)
- GB/T 3102.5-1993 Quantities and Units — Electricity and Magnetism: Standardization Administration of China, 1993 (units and dimensions of T, A, m, N)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: Standardization Administration of China, 2025 (rated torque and temperature-rise limits)
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors: Standardization Administration of China, 2023 (locked-rotor and load tests for torque and current)
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines: Standardization Administration of China, 2021 (torque and current tests on synchronous machines)
- GB/T 11021-2014 Electrical Insulation — Thermal Classification and Designation: Standardization Administration of China, 2014 (class B/F/H thermal classes)
