## 608. Motor Shaft

- id: `motor-shaft`
- 主题: `t6`

### 你可能会说

> How complicated can a plain round bar be? Why does a motor shaft need strength, stiffness and critical speed checked separately?

### 是什么
The shaft is the rotating skeleton that carries torque: it links the rotor mass and electromagnetic torque to the output extension — strength for torque, stiffness for gap and vibration, critical speed for the high-speed ceiling; three checks, none optional. More precisely, it is a stepped shaft of functional sections: each diameter is not chosen at random but derived from what sits on that section, whether it must be ground, and what it must locate.

### 别名
Rotating shaft、Main shaft、Rotor shaft、Drive shaft

### 正文分点

#### How a shaft is divided: duty first, diameter second
A small or medium motor shaft usually has five sections, end to end: extension → bearing seat → core seat → bearing seat → extension (a single-extension shaft keeps only a bearing seat and a fan seat at the other end). Each diameter follows from what mounts there:
- Bearing seat: fixed by the bearing bore. A 132 frame commonly uses 6308 (d 40 mm, D 90 mm, B 23 mm, per GB/T 276-2013 Rolling bearings — Deep groove ball bearings — Boundary dimensions), so the journal is φ40 with a k6 fit (+0.018/+0.002), the interference keeping the inner ring from creeping.
- Extension: fixed by the mating part. A 132 frame extension is D 38 mm, E 80 mm (GB/T 4772.1-2025 Rotating electrical machines — Dimensions and output ratings — Part 1: Frame numbers 56 to 400 and flange numbers 55 to 1080, clause 5 frame numbers and clause 8 shaft-end dimensions). Note D 38 is thinner than the φ40 journal — not an error: the extension is sized to the standard interface, not to the bearing.
- Core seat: fixed by the rotor core bore, typically 8–12 mm larger than the journal (common practice), leaving interference for the shrink fit and allowance for grinding.
- Shoulder: every diameter change makes a shoulder, and it does two jobs — it axially locates the bearing inner ring and the core, and it gives the grinding wheel room to run out. The shoulder must be tall enough to catch the ring face (commonly 3–5 mm, scaled to bearing size), and its root fillet must be smaller than the bearing's inner-ring chamfer; otherwise the ring never seats on the shoulder and the axial location is fiction.

The dimension chain starts here: the centre distance between the two bearing seats is the bearing span, which feeds straight into the critical-speed calculation; the core-seat length is the stator core length plus room for ducts and end plates.

#### Strength: static strength is only a threshold
Shaft diameter is estimated from torsional shear: τ = T / (0.2 d³), where T is the torque in N·m; for 45 steel the allowable torsional shear stress is commonly taken in the 25–45 MPa band (a common design-manual range, varying with safety factor and heat treatment). The property base of 45 steel is tensile strength σb ≥ 600 MPa and yield strength σs ≥ 355 MPa (GB/T 699-2015 Quality carbon structural steels).
The real weak points are not the plain sections but the keyway and the shoulders: a keyway removes a chunk of section and its root fillet is a geometric discontinuity, with stress concentration factors commonly around 1.8–2.5 (design-manual values). A 132 frame D 38 extension takes a 10×8 parallel key, with shaft groove depth t₁ = 5.0 mm and hub groove depth t₂ = 3.3 mm (GB/T 1095-2003 Parallel keys — Keyways — Cross-sectional dimensions, tables; the key itself to GB/T 1096-2003 Parallel keys — Ordinary type).
But enough static strength is not safety: the motor shaft sees pulsating torque plus rotating bending, which is fatigue, and the fatigue limit is typically only about four tenths of the tensile strength. The check logic is therefore "static strength sets the lower diameter bound + fatigue and stress concentration set the life"; both must pass (calculations belong to [[mechanical-check-design|Mechanical Check]]).

#### Stiffness and critical speed: gap quality and the high-speed ceiling
Bending stiffness decides two things: where the rotor sits inside the air gap, and where the first critical speed falls. Too much deflection opens the gap on one side, unbalanced magnetic pull grows, and vibration and noise rise with it — a positive feedback loop: deflection → uneven gap → magnetic pull → more deflection.
The first critical speed scales with the square of the diameter and inversely with the square of the span, so both "fatter shaft" and "shorter span" push it up, at different prices: a fatter shaft drags the bearing, cover and frame up with it, adding cost and volume; a shorter span squeezes core length and cuts power density. The engineering criterion is that a rigid shaft runs at no more than 0.7 times its first critical speed (the standard rotordynamics margin; a flexible shaft must sit above 1.3 times; the calculation belongs to [[critical-speed-check|Critical Speed Check]]). High-speed machines generally push all three at once — fatter shaft, shorter span, better balance grade (balance to GB/T 9239.1-2006 Mechanical vibration — Balance quality requirements for rotors in a constant (rigid) state — Part 1: Specification and verification of balance tolerances).

#### Material and process: tempering first, surface hardening as needed
The mainstream is quenched-and-tempered 45 steel, which delivers "tough core, strong whole" — a shaft must survive bending and torsional shock, so the core must not be hard. Bearing seats and extensions often get induction hardening afterwards, surface hardness 45–52 HRC (typical values, varying with the maker's process), case depth 1–2 mm: hard outside against wear (ring creep at the seat, mounting wear at the extension), tough inside against shock — that is the trade behind surface hardening.
Demanding high-speed or high-power cases move to alloy steels such as 40Cr or 42CrMo, whose alloying raises hardenability; above that come large forged shafts. Heat treatment raises performance without changing the check logic; process details live in process manuals.

#### Assembly order and dimension-chain review
Typical order: centre-drill both ends (one chuck, one centre, for coaxiality) → turn all diameters, grind the bearing seats → shrink or key the core onto the shaft → fit the axial stop ring or circlip → press the bearing (the force must go through the ring being fitted: inner ring when mounting on the shaft, never hammer the outer ring) → fit the cover → fit the coupling → turn by hand.
Review the axial dimension chain: the core's axial position is set by one shoulder and closed at the other end by a stop ring or circlip, and the accumulated tolerance across both ends sets the rotor's axial centring in the stator. Off-centre, the axial magnetic pull grows and one bearing carries more load.

#### Field criteria and failures
- Extension runout: measured per GB/T 4772.1-2025 clause 9, with limits stepped by extension diameter (consult the standard tables; typical requirements are of the order of 0.05 mm). Out of tolerance, first check whether the shaft is bent, then whether the grinding setup was right.
- Bearing-seat wear and inner-ring creep: a journal worn below φ40.002 (the k6 lower deviation) has lost its fit; field practice takes 0.02 mm of wear or 0.01 mm of out-of-round as the repair threshold (brush plating, spraying or a new shaft), otherwise the replacement bearing creeps as well.
- Keyway-root cracks: magnetic particle or dye penetrant finds them first, running along the root fillet; a beach-mark fatigue fracture is typical, while a 45° shear lip means a one-off torsional overload.
- Deflection-driven gap unevenness: a prominent 2× running-speed component in the vibration spectrum, assessed to GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity.
- Shoulder-root cracks: mostly on shafts that were repeatedly stripped or had too small a shoulder fillet — an undersized radius is the main cause.

Boundary: this card covers only the shaft's section duties, why the three checks exist, and field criteria for the shaft; strength and stiffness calculations belong to [[mechanical-check-design]], critical speed to [[critical-speed-check]], and extension/key interfaces to [[shaft-extension]] and [[shaft-key]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic side view of a motor shaft: one horizontal stepped shaft, left to right shaft extension, bearing seat, rotor core seat, bearing seat and extension, a shoulder face at each diameter change, a dashed keyway in the extension, and a dimension line below marking the 160 bearing span">
  <g font-size="13" fill="var(--text-2)">
    <line x1="30" y1="120" x2="372" y2="120" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="7 4 2 4"/>
    <path d="M40 105 H120 V100 H160 V94 H280 V100 H320 V105 H360 V135 H320 V140 H280 V146 H160 V140 H120 V135 H40 Z" fill="none" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="56" y="105" width="40" height="7" fill="none" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 2"/>
    <text x="40" y="72">Shaft extension</text>
    <line x1="48" y1="76" x2="58" y2="103" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="206" y="64">Core seat</text>
    <line x1="212" y1="68" x2="212" y2="92" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="34" y="160">Keyway</text>
    <line x1="56" y1="162" x2="66" y2="110" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="100" y="160">Bearing seat φ40 k6</text>
    <line x1="126" y1="162" x2="136" y2="138" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="140" y1="164" x2="140" y2="188" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="300" y1="164" x2="300" y2="188" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="140" y1="184" x2="300" y2="184" stroke="var(--brand)" stroke-width="1.4"/>
    <path d="M140 184 l7 -4 v8 Z" fill="var(--brand)"/>
    <path d="M300 184 l-7 -4 v8 Z" fill="var(--brand)"/>
    <text x="176" y="179" font-size="12" fill="var(--brand)">Bearing span 160</text>
    <text x="30" y="205" font-size="12" fill="var(--text-3)">Stepped shaft: each diameter follows its duty</text>
  </g>
</svg>
```

### 一句话
One shaft, three duties: the middle carries the rotor, the ends are supported, the outer ends deliver torque.

### 使用场景

**什么时候用**
- Laying out the strength and stiffness account during a mechanical check
- High-speed discussions about critical speed and shaft diameter
- Broken-shaft analysis, back-reading the load from the fracture face

**什么时候不用**
- Key and extension interface details — see the matching cards
- Bearing-seat fits — see the bearing-fits card
- Material and heat-treatment process — see process manuals

### 主线位置
当前: 3
标题: 拆解部件
说明: The rotating skeleton itself: three duties on one bar, three checks, none optional

1. Know the three sections —— core seat, bearing seat, extension
2. Remember the two loads —— torque strength and bending stiffness
3. Know the critical speed —— the high-speed ceiling is set by the shaft system
4. Remember fatigue —— stress concentration is where cracks start

### 容易混淆
- vs **Shaft extension**：the extension is the shaft's output section (part of the part); the shaft is the whole bar — part versus whole.
- vs **Shaft system**：the shaft system is shaft + bearings + coupling (606); the shaft is one part inside it — system versus component.
- vs **Shaft versus stator**：the stator does not rotate and carries no torque; the shaft is the only rotating torque carrier — do not load the stator with the shaft's duty.

### 选择题
A motor shaft shows a crack at the keyway root after only one year, while the static-strength check had ample margin. Most likely mechanism?
- A. Rotating-bending/torsional fatigue at the keyway stress raiser
- B. Insufficient material strength
- C. Static torsional overload
- D. Thermal deformation
答案: A
解析: Stress concentration plus cycling torque is the classic fatigue incubator; a static margin cannot govern fatigue life — the most common shaft failure mechanism.

### 接下来学什么
- [[shaft-extension]] —— the shaft's output section in detail
- [[critical-speed-check]] —— stiffness and critical-speed checks

### 来源
- GB/T 4772.1-2025 Rotating Electrical Machines — Dimensions and Output Ratings — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080, Standardization Administration of China, 2025
- GB/T 276-2013 Rolling Bearings — Deep Groove Ball Bearings — Boundary Dimensions, Standardization Administration of China, 2013
- GB/T 699-2015 Quality Carbon Structural Steels, Standardization Administration of China, 2015
- GB/T 1095-2003 Parallel Keys — Keyways — Cross-Sectional Dimensions, Standardization Administration of China, 2003
- GB/T 1096-2003 Parallel Keys — Ordinary Type, Standardization Administration of China, 2003
- GB/T 9239.1-2006 Mechanical Vibration — Balance Quality Requirements for Rotors in a Constant (Rigid) State — Part 1: Specification and Verification of Balance Tolerances, Standardization Administration of China, 2006
- GB/T 10068-2020 Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits of Vibration Severity, Standardization Administration of China, 2020
