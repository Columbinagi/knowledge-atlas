## 724. Magnetizing Process

- id: `magnetizing-process`
- 主题: `t7`

### 你可能会说

> How does a magnet get "magnetized" after assembly? Why do some motors ship magnetized and others get magnetized on site?

### 是什么
Magnetizing uses one strong pulse field to push magnets into saturation — an irreversible one-shot act and the last forming step that turns a magnet from a material into a field source; the two common routes are magnetize-then-assemble and magnetize-the-finished-rotor, and the magnetizing fixture's pole shape also shapes the magnet surface field, directly affecting the back-EMF waveform.

### 别名
Magnetization process、Magnetizing step、Pulse magnetizing、Magnetization treatment

### 正文分点
#### One pulse: from "inert" to fully saturated
A magnetizer is three parts: a capacitor bank, a discharge switch and a magnetizing coil (the fixture). The bank charges to a set voltage; when the switch fires, a millisecond-scale current pumps through the coil and creates a field at the magnet far above its intrinsic coercivity HcJ (intrinsic coercivity: the reverse field the material resists before it starts to demagnetize). Domains swing to the applied field; when the pulse ends the magnetized state stays — magnetizing is irreversible, and undoing it takes a separate demagnetizing step.

Only four parameters matter: peak field, pulse width, bank voltage and cycle time. Peak field is set at 2.5–3× the magnet's HcJ (a common engineering rule; for an N-series grade with HcJ around 950 kA/m this works out to roughly 3.0–3.6 T, varying with grade and fixture), with extra margin for thin-walled magnets and multi-pole whole-ring fixtures. The load is inductive: kilovolt-level bank voltage, tens of kiloamps and a pulse width of 2–5 ms (typical values, equipment-dependent) — coil wire gauge, insulation, busbars and clamping are designed for that pulse, not for continuous current. Pulse Joule heating warms the coil and the magnet together, so cycle time is limited by cooling; as the magnet approaches the grade's temperature limit, the surface field measured right after magnetizing is already discounted (temperature effects: [[temperature-effects-on-magnets|Temperature Effects on Magnets]]).

#### Process window: saturation floor and damage ceiling
The floor asks whether every domain has turned. Too little field leaves part of the magnet unsaturated: surface field and total flux run low, back-EMF follows, and magnets disagree with one another — thin sections, sharp corners and magnets far from the pole face reach the under-magnetized zone first. The ceiling asks whether the part survives: push field and current higher and coil insulation breakdown, fixture deflection, chipped corners and micro-cracks appear first; sintered NdFeB is brittle, so sharp corners and thin walls fail mechanically before the magnetics do.

The window is fixed on the first article: step the field up on a reference sample of the same grade, plot surface field against applied field, and the step where it stops rising is the saturation floor; deliberately over-pulsed samples set the damage ceiling. The line then runs to the process card and samples. No public standard fixes magnetizing parameters — this window is an in-house process (no public clause found).

#### How the two routes differ in process terms
Why automotive lines mostly magnetize the assembled rotor is covered in [[magnetization-methods|Magnetization Methods]]; here only the process consequences:

- Single-part magnetizing: each magnet passes the fixture alone — field and direction are controlled best, and every piece can be flux-tested and binned; the price is a fully magnetic line, where assembly must guard against magnets snapping together, picking up chips and pinching fingers, and tooling must be non-magnetic.
- Semi-assembly / whole-rotor magnetizing: one fixture covers the full circumference, cycle time is short and assembly stays clean; the price is that the stator core gives the pulse flux a low-reluctance bypass, so the field that actually reaches the magnets must be calibrated by measurement, and a missed pole can only be fixed by demagnetizing the whole rotor and re-pulsing.

The choice is not about which is more advanced: high volume with automated assembly goes to the whole rotor; many variants, low volume and tight pole-shape control go to single parts.

#### Pole-face shape writes the surface waveform
On a surface-mounted rotor the air-gap flux density is almost a copy of the magnetization pattern on the magnet surface: the fixture pole-face geometry — pole-arc coverage over pole pitch (pole-arc ratio, typical design values 0.7–0.85), face radius and edge chamfers — all show up in that pattern. A rectangular pole face gives a near-trapezoid distribution, with a wide flat top and fast commutation; an eccentric arc, edge chamfers or a segmented face push the distribution toward a sinusoid and cut the harmonics.

So when the back-EMF waveform is out of spec while magnets and winding both check out, the fixture is the next stop: verify pole-arc ratio, fixture-to-rotor centering and pole-to-pole field consistency. Worn fixtures or drifting centering make pole fields unequal, which shows up as three-phase imbalance and torque ripple (see [[torque-ripple|Torque Ripple]]; waveform targets: [[back-emf-waveform-sine-vs-trapezoid|Back-EMF Waveform]]).

#### Magnetizing direction must match the material's orientation
Sintered NdFeB has its easy axis frozen by the orientation field during manufacturing (orientation belongs to [[magnet-manufacturing-overview|Magnet Manufacturing Overview]]); magnetizing only lets domains swing along that axis. A field aligned with the easy axis reaches the grade's surface field; magnetizing 90° off can leave only a fraction of it while the part looks perfect — the most invisible error, detectable only by flux or surface-field measurement.

#### Process failures and what to change
- Under-magnetizing: back-EMF fundamental below design (a common in-house gate of 5%, typical value, per the product specification), with higher current and temperature rise at the same torque; a surface-field scan reads uniformly low over a whole pole, not a local notch. Action: demagnetize and re-pulse; still low, check the fixture and bank voltage.
- Over-pulse damage: chipped corners, darkened edges or micro-cracks, with locally low surface field; if the chip eats into the bond or coating area the part is scrapped — glue does not hide it.
- Heat demagnetization after magnetizing: drying, shrink-fitting or varnish curing above the grade's temperature limit drops the whole surface field; the criterion is a re-measured surface field more than 5% below the value right after magnetizing (typical in-house) — fix the process temperature, not the magnetizing field.
- Fixture and winding damage: magnetizing through the stator winding can drop insulation resistance or cause turn-to-turn faults; fixture coils blacken and busbars deform — an energy and cooling design shortfall, not a magnet incoming issue.

#### Incoming and in-line inspection
- Magnet incoming: Br, HcJ and (BH)max per GB/T 3217-2013 Methods of measurement of magnetic properties of permanent magnet (hard magnetic) materials, with samples saturated before measurement; grade acceptance per GB/T 13560-2017 Sintered neodymium iron boron permanent magnet materials.
- After magnetizing, per part: total flux (Helmholtz coil) or surface field (Hall probe) against a reference sample, measured at 23±2 ℃; sampling per the AQL plan of GB/T 2828.1-2012, and a failing lot is demagnetized and re-pulsed as a lot.
- Whole machine: no-load back-EMF amplitude and waveform, three-phase imbalance, per the product specification and GB/T 1029-2021 Test methods for three-phase synchronous machines.

#### How to use the standard clauses
- GB/T 3217-2013: governs how magnetic properties and flux are measured (saturation before measurement) — the final yardstick for "fully magnetized", not the magnetizing parameters.
- GB/T 13560-2017: governs grades, magnetic minimums and dimensional tolerances; read the magnet's HcJ here before setting the peak field.
- GB/T 2828.1-2012: governs how many pieces to sample and how to judge a lot.
- Magnetizing parameters (peak field, pulse width, cycle time) have no unified national standard; put them in the process card and the technical agreement (no public clause found) — do not cite a non-existent "magnetizing standard" in acceptance terms.

#### Common variants (typology)
Four classes by magnet form × fixture form:

| Variant | Fixture and field | Benefit | Cost |
|---|---|---|---|
| Single tile, one at a time | single-pole fixture, radial or parallel field | best control of field and direction, per-piece flux test | fully magnetic line, slow cycle |
| Whole ring magnet, multi-pole | multi-pole radial fixture, one pulse | fast cycle, consistent pole pitch | one fixture per diameter and pole count |
| Flat tiles, parallel field | parallel-field fixture | simple coils, suits square and bar magnets | near-trapezoid surface field, more harmonics |
| Thin or segmented magnets | stacked or segmented fixture with gap compensation | counteracts under-magnetizing of thin walls | tight fixture fit and wear limits |

Boundary: This card covers the magnetizing step itself — pulse parameters, the process window, pole-face effects on the surface field, process failures and incoming/in-line inspection. Why automotive lines mostly magnetize after assembly, and how fixtures and power supplies are classified, belong to [[magnetization-methods|Magnetization Methods]]; how magnets are made to [[magnet-manufacturing-overview|Magnet Manufacturing Overview]]; grades and the material's fixed easy axis to [[magnet-grade-families|Magnet Grade Families]]; back-EMF waveform targets and the winding side to [[back-emf-waveform-sine-vs-trapezoid|Back-EMF Waveform]]; and post-magnetizing judgement items and sampling rules to [[magnet-inspection-after-magnetizing|Magnet Inspection After Magnetizing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Rotor cross-section perpendicular to the shaft axis: the small central circle is the blank shaft bore; the outer ring is the rotor core shown with 45-degree hatching; the magnet ring uses fine vertical hatching; four magnetizing pole shoes sit on the diagonals with opposite 45-degree hatching, separated from the magnet by an air gap; dashed arrows show the radial pulse magnetization direction, opposite on adjacent poles." width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="h724a" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <rect width="8" height="8" fill="var(--gray-4)" fill-opacity=".14"/>
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--gray-4)" stroke-width="1.3" opacity=".85"/>
    </pattern>
    <pattern id="h724b" width="7" height="7" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <rect width="7" height="7" fill="var(--purple)" fill-opacity=".1"/>
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--purple)" stroke-width="1.2" opacity=".8"/>
    </pattern>
    <pattern id="h724c" width="6" height="6" patternUnits="userSpaceOnUse">
      <rect width="6" height="6" fill="var(--orange)" fill-opacity=".2"/>
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--orange)" stroke-width="1" opacity=".9"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="135" cy="112" r="62" fill="url(#h724c)" stroke="var(--orange)" stroke-width="1.4"/>
    <circle cx="135" cy="112" r="50" fill="url(#h724a)" stroke="var(--text-2)" stroke-width="1.8"/>
    <circle cx="135" cy="112" r="14" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/>
    <path d="M216 146.4 A88 88 0 0 1 169.4 193 L160.8 172.8 A66 66 0 0 0 195.8 137.8 Z" fill="url(#h724b)" stroke="var(--purple)" stroke-width="1.6"/>
    <path d="M100.6 193 A88 88 0 0 1 54 146.4 L74.2 137.8 A66 66 0 0 0 109.2 172.8 Z" fill="url(#h724b)" stroke="var(--purple)" stroke-width="1.6"/>
    <path d="M54 77.6 A88 88 0 0 1 100.6 31 L109.2 51.2 A66 66 0 0 0 74.2 86.2 Z" fill="url(#h724b)" stroke="var(--purple)" stroke-width="1.6"/>
    <path d="M169.4 31 A88 88 0 0 1 216 77.6 L195.8 86.2 A66 66 0 0 0 160.8 51.2 Z" fill="url(#h724b)" stroke="var(--purple)" stroke-width="1.6"/>
    <line x1="75.6" y1="52.6" x2="94" y2="71" stroke="var(--brand)" stroke-width="2" stroke-dasharray="5 3"/><path d="M98.2 75.2 L91.6 73.4 L96.4 68.6 Z" fill="var(--brand)"/>
    <line x1="171.8" y1="75.2" x2="190.2" y2="56.8" stroke="var(--brand)" stroke-width="2" stroke-dasharray="5 3"/><path d="M194.4 52.6 L192.6 59.2 L187.8 54.4 Z" fill="var(--brand)"/>
    <line x1="194.4" y1="171.4" x2="176" y2="153" stroke="var(--brand)" stroke-width="2" stroke-dasharray="5 3"/><path d="M171.8 148.8 L178.4 150.6 L173.6 155.4 Z" fill="var(--brand)"/>
    <line x1="98.2" y1="148.8" x2="79.8" y2="167.2" stroke="var(--brand)" stroke-width="2" stroke-dasharray="5 3"/><path d="M75.6 171.4 L77.4 164.8 L82.2 169.6 Z" fill="var(--brand)"/>
    <text x="18" y="36" fill="var(--text)">Magnetizing head</text>
    <line x1="56" y1="40" x2="79" y2="56" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="246" y="100" fill="var(--text)">Magnet ring</text>
    <line x1="242" y1="106" x2="196" y2="112" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="10" y="88" fill="var(--text)">Rotor core</text>
    <line x1="66" y1="92" x2="86" y2="98" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="216" font-size="12" text-anchor="middle" fill="var(--text-3)">Cross-section: 4 poles pulse; arrows = field direction</text>
  </g>
</svg>
```

### 一句话

One pulse saturates the magnets; the pole shape also sets the field waveform.

### 使用场景
**什么时候用**
- Choosing the magnetizing route (part vs rotor) and designing the fixture
- Chasing back-EMF waveform deviations with the pole shape in the checklist
- Defining post-magnetizing inspection items and criteria

**什么时候不用**
- How magnets are manufactured — see [[magnet-manufacturing-overview|Magnet Manufacturing Overview]]
- Magnet physics and grades — see [[magnet-grade-families|Magnet Grade Families]]
- Retention and assembly safety — see [[magnet-retention-methods|Magnet Retention Methods]]

### 主线位置
当前: 4
标题: Learn the design
说明: Magnetizing is the last forming step of the magnet line: route, fixture and inspection are decided together

1. Choose the route —— part or rotor magnetizing, by line layout and safety
2. Design the pole shape —— coupled with the back-EMF waveform target
3. Set pulse parameters —— field above saturation demand, temperature controlled
4. Inspect after magnetizing —— flux/waveform sampling per [[magnet-inspection-after-magnetizing|Magnet Inspection After Magnetizing]]

### 容易混淆
- vs **Magnet manufacturing**：manufacturing guarantees "the material can be saturated"; magnetizing guarantees "it really is saturated in this motor" — an upstream/downstream pair.
- vs **Demagnetizing**：demagnetizing is the reverse purpose (erasing for recovery); similar equipment physics, opposite goal.
- vs **Orientation design**：the material's fixed easy axis (orientation) and the applied field direction (from the fixture) must agree — a mismatch is a design error.

### 选择题
A motor shows excessive back-EMF harmonics and torque ripple; magnet and winding designs have been re-verified as correct. Which item should still be checked?
- A. The magnetizing fixture's pole shape and magnetizing uniformity
- B. Terminal-box bolt torque
- C. Fan cowl color
- D. Nameplate font
答案: A
解析: The back-EMF waveform is decided jointly by the magnet surface field distribution and the winding; pole shape and uneven magnetizing are a commonly overlooked waveform source and belong on the checklist once magnets and winding check out.

### 接下来学什么
- [[magnet-inspection-after-magnetizing]] —— how the magnetizing result is judged and sampled
- [[back-emf-waveform-sine-vs-trapezoid]] —— where the waveform target comes from and what decides it

### 来源

- Pulse magnetizing to saturation and the pole-shape control of the magnet surface field follow 《现代永磁电机理论与设计》 Theory and Design of Modern Permanent Magnet Machines (1st ed. 1997; reprinted 2016), Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0, on magnet magnetization and magnetic circuits.
- GB/T 3217-2013 Methods of measurement of magnetic properties of permanent magnet (hard magnetic) materials, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2013; the actual pulse field (several tesla) depends on the fixture and magnet grade and is set by in-house process cards, not unified in public standards (no public clause found).
- GB/T 13560-2017 Sintered neodymium iron boron permanent magnet materials, 2017: grades, magnetic properties and dimensional tolerances; look up a magnet's HcJ here before setting the peak field.
- GB/T 2828.1-2012 Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection, 2012: sampling basis for lot inspection after magnetizing.
- GB/T 1029-2021 Test methods for three-phase synchronous machines, 2021: no-load back-EMF and waveform tests at machine level.
