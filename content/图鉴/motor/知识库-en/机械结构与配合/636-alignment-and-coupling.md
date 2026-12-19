## 636. Alignment and Coupling

- id: `alignment-and-coupling`
- 主题: `t6`

### 你可能会说

> Isn't the coupling "flexible"? How can misalignment still wreck the bearings?

### 是什么
Alignment makes the motor shaft and load shaft coaxial: parallel offset, angular deviation and axial gap all must pass — a misaligned axis "bends" the bearings and coupling every revolution; the elastic coupling cushions, it never cures. Poor alignment beats a good motor: vibration, early bearing failure and seal leaks mostly come from here.

### 别名
Shaft alignment、Correcting、Coupling installation、Coaxial calibration

### 正文分点
#### The three elements: parallel, angular, axial gap
Parallel offset (parallel axes laterally shifted, in mm), angular deviation (axes crossing at an angle, usually quoted in mm/100 mm or arc-minutes), axial gap (end-face distance between the two coupling halves, leaving thermal-growth allowance). Each is measured and corrected independently: parallel offset is shimmed up or down under the motor feet; angular deviation by the shim difference between front and back feet; axial gap by axial location and allowance. The conversion is pure geometry: 0.05 mm/100 mm is about 1.7′ (arctan 0.0005), which on a 200 mm coupling is roughly 0.1 mm of face gap — so "0.1 mm radial" and "0.1 mm face" are not the same quantity and the report must say which one it is.

#### How to measure: dial indicator and laser
Dial-indicator method: the bracket is clamped to one coupling half and the stylus touches the other half's outside diameter (radial) and face (angular), reading every 90° at 0°, 90°, 180° and 270°; half the radial reading difference gives the correction direction, and the face difference is scaled by the foot spacing and measuring radius into front/back shim amounts. Indicators usually resolve 0.01 mm and should be read to half a division; a flexy bracket injects false readings — the most common beginner error. A laser alignment tool gives offset, angle and the shim amounts for each foot directly, resolves to 0.01 mm / 0.01°, and logs cold and hot readings.
Order matters: check soft foot first (see [[lifting-and-feet|Lifting and Feet]]; a 0.05 mm feeler under any foot is a failure), then align. With soft foot present, a good alignment walks away as soon as the bolts are tightened.

#### How much: bands by speed and coupling type
GB 50231-2009 sets general requirements for levelling and alignment of machinery installations; the allowable radial displacement and axial tilt of the two coupling halves are fixed by the equipment technical documents and the coupling type. Coupling-maker catalogues give banded typical values (typical values, varying by maker): rigid flanged couplings are tightest, usually within 0.05 mm radial; elastic couplings (jaw, pin, disc) commonly allow on the order of 0.10 mm near 1500 r/min, tightening to about 0.05 mm at 3000 r/min, less still on high-speed trains. The rule is that higher speed means tighter tolerance — centrifugal force and twice-frequency excitation grow with speed, so the same offset imposes roughly four times the load at 3000 r/min as at 1500 (proportional to speed squared).

#### Hot state: aligned cold, drifting warm
Shafts grow with heat: ΔL＝α·L·ΔT, with steel at about 11.5×10⁻⁶/K, a 350 mm shaft warming 40 K grows about 0.16 mm. High-speed trains (steam turbines, large pumps, compressors) therefore call for cold alignment with offset and face gap pre-set per the equipment documents, and a hot re-check once at temperature; motor and load warm differently, and the axial gap must also be dimensioned for hot growth. General-purpose motors warm little and can be aligned cold, but the axial gap must never be bottomed out — bottoming pushes the bearing onto one side.

#### The coupling's division of labour: cushioning is not absolution
Elastic couplings absorb torsional vibration and small offsets through elastic elements, at the price of element wear, heat and ageing; they tolerate misalignment but are not a licence for it, and running out of tolerance still eats the elements and bends the bearings. Gear couplings allow larger angles but need lubrication and sealing; disc couplings need no lubrication and have controllable axial stiffness, common on high-speed trains; rigid flanged couplings transmit most directly and demand the tightest alignment. Automotive drive discs are often integrated into the rotor shaft (flange straight to the reducer), with alignment guaranteed by the flange spigot and dowel pins; the spigot centres automatically, but its faces must not be nicked or contaminated.

#### Failure signatures and field criteria
① Vibration dominated by 2× rotation, strong radially and noticeable axially: the classic misalignment fingerprint (see [[motor-vibration|Motor Vibration]]). ② Uneven elastic-element wear, heat and rubber dust: angular deviation too large. ③ Raceway spalling on one side of the bearing, seal wear and oil leaks: long-term misalignment pushing the shaft sideways (see [[bearing-failure-analysis|Bearing Failure Analysis]]). ④ Vibration growing after the feet are tightened: soft foot or wrong tightening order.
Criteria: velocity r.m.s. above the class A limit of GB/T 10068-2020 for that centre height and mounting (e.g. 1.3 mm/s for 56≤H≤132 rigidly mounted) is a failure — re-check alignment before touching anything else; a re-measured radial offset above the coupling catalogue allowance (on the order of 0.05 mm at 3000 r/min) must be corrected; a change of more than 0.03 mm across tightening indicates soft foot or a wrong sequence (field practice). The zone evaluation of ISO 20816-1:2016 answers "can this machine keep running", which is a different question from the factory limit.

#### Assembly order: one wrong step and everything is redone
Levelling (shims) → soft-foot check → initial alignment (laser or dial) → tighten the feet diagonally in 2–3 passes → re-measure (tightening typically shifts 0.02–0.05 mm) → hot re-check → record and file (radial, angular and axial values all kept). Alignment records must state measuring points, bracket position, cold/hot state and instrument, or the next failure analysis has nothing to compare against.

Boundary: this card covers only the three alignment elements, measuring and adjusting, coupling roles and criteria; coaxiality and other GD&T belong to [[geometric-tolerance-datums]], rotor balancing to [[rotor-balancing]], bearing failure marks to [[bearing-failure-analysis]], and installation levelling to [[lifting-and-feet|Lifting and Feet]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Alignment tolerance curve view: speed on the horizontal axis, allowable radial offset on the vertical, the curve tightening with speed, with 0.10 mm and 0.05 mm points marked">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="70" y1="170" x2="366" y2="170" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="70" y1="170" x2="70" y2="42" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M370 170 l-9 -4 v8 Z" fill="var(--gray-4)"/>
    <path d="M70 38 l-4 9 h8 Z" fill="var(--gray-4)"/>
    <text x="362" y="190" text-anchor="end" font-size="12" fill="var(--text-3)">r/min</text>
    <text x="76" y="34" font-size="12" fill="var(--text-3)">mm</text>
    <path d="M80 56 L142 90 L215 130 L287 141 L355 146" fill="none" stroke="var(--brand)" stroke-width="2"/>
    <line x1="70" y1="130" x2="215" y2="130" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="5 3"/>
    <line x1="215" y1="130" x2="215" y2="170" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="5 3"/>
    <text x="96" y="50" text-anchor="middle" font-size="13" fill="var(--text)">0.10 mm</text>
    <line x1="110" y1="55" x2="136" y2="86" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="258" y="158" text-anchor="middle" font-size="13" fill="var(--text)">0.05 mm</text>
    <line x1="246" y1="152" x2="219" y2="132" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="308" y="108" text-anchor="middle" font-size="13" fill="var(--text)">typical limit</text>
    <line x1="300" y1="114" x2="278" y2="136" stroke="var(--text-3)" stroke-width="1.2"/>
  </g>
</svg>
```

### 一句话
Curve view: the higher the speed, the tighter the allowable radial offset (typical values)

### 使用场景
**什么时候用**
- Alignment work at installation and after overhaul
- Re-checking when vibration is dominated by 2×
- Checking coupling selection and allowable offsets

**什么时候不用**
- Coaxiality and other GD&T — the GD&T card
- Rotor balancing — the balancing card
- Bearing failure marks — the bearing failure card

### 主线位置
当前: 3
标题: 拆解部件
说明: Making two shafts one: three elements, measuring, hot state and criteria

1. Name the elements —— parallel, angular, axial gap
2. Learn measuring —— four-point dial method or laser
3. Know the bands —— higher speed, tighter tolerance
4. Judge —— 2× vibration and uneven element wear

### 容易混淆
- vs **Vibration**：vibration is the result, misalignment one of its causes — look for a dominant 2× first.
- vs **Balancing**：unbalance is 1×, misalignment is 2× — different frequency fingerprints.
- vs **Soft foot vs alignment**：soft foot is a false alignment caused by an uneven mounting face, exposed only after tightening — check soft foot before aligning.

### 选择题
A machine vibrates mainly at 2× rotation, strongly radially and noticeably axially. The most likely cause?
- A. Coupling misalignment
- B. Rotor unbalance
- C. Loose bearing outer ring
- D. Electromagnetic force waves
答案: A
解析: 2× rotation is the classic misalignment fingerprint, usually with axial vibration; unbalance is 1× and electromagnetic is twice supply frequency.

### 接下来学什么
- [[motor-vibration]] —— verifying alignment with the spectrum
- [[bearing-failure-analysis]] —— the final victim of chronic misalignment

### 来源
- GB 50231-2009 General Code for Construction and Acceptance of Mechanical Equipment Installation Engineering: Ministry of Housing and Urban-Rural Development, 2009 (general levelling and alignment requirements; coupling allowances per equipment documents)
- GB/T 10068-2020 Mechanical Vibration of Machines with Shaft Centre Heights of 56 mm and Above — Measurement, Evaluation and Limits: Standardization Administration of China, 2020 (class A/B limits used to verify alignment)
- ISO 20816-1:2016 Mechanical vibration — Measurement and evaluation of machine vibration — Part 1: General guidelines: ISO, 2016 (zone evaluation on non-rotating parts)
- Coupling manufacturer catalogues (jaw/disc/gear coupling installation tolerance tables, typical values varying by maker): basis for the 0.10 mm and 0.05 mm field control values
