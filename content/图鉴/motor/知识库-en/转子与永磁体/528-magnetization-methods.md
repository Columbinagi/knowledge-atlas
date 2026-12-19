## 528. Magnetization Methods

- id: `magnetization-methods`
- 主题: `t5`

### 你可能会说

> Magnets arrive "unmagnetized" and get magnetized only after assembly? Why not buy them already magnetic like fridge magnets?

### 是什么
Automotive and industrial motors widely use whole-machine magnetization: magnets are assembled unmagnetized, then a huge pulse current through the stator winding or a dedicated fixture magnetizes the rotor's magnets in one shot — trading for assembly safety and precise field distribution.

### 别名
Whole-machine magnetizing、Pulse magnetizing、Post-assembly magnetizing、Radial/parallel magnetization

### 正文分点
#### Why whole-machine magnetizing
Magnets-on assembly brings three headaches: mutual attraction misalignment, steel-dust contamination, dangerous assembly forces. Unmagnetized magnets are "dull" and easy to place; after assembly one pulse field "lights" them all — a win for line safety and efficiency. The catch: a bad magnetization means rework of the whole machine, so the fixture and process are key investments.

Set the two routes side by side:

| Route | Magnet state at assembly | Upside | Cost |
|---|---|---|---|
| Magnetize first, then assemble | Already magnetic per piece | Each block can be tested for Br, surface flux and demag curve; a small magnetizer suffices; a reject means swapping one magnet | Mutual attraction, dust pickup and chipping at assembly; magnetic shielding needed for logistics and tooling |
| Assemble, then magnetize the whole machine | Unmagnetized | Clean, accurate placement; the fixture sets the magnetization direction for the whole rotor in one shot; no separate magnetizing and re-check per piece | A bad magnetization means tearing down the machine; the fixture must enclose the rotor and carries high energy; through-winding magnetizing loads the winding and insulation with the pulse |

Automotive drive motors pick the latter because a rotor carries many densely packed magnets (V-shape, double-layer), and the mutual-attraction misalignment and dust contamination of magnets-on assembly cannot be held down on a takt line; unmagnetized magnets can be pressed, glued and cured like ordinary structural parts.

#### How it runs
Pulse magnetizing: capacitor banks discharge in milliseconds — tens of kiloamperes into the magnetizing coil — producing a brief extreme field that saturates the magnets. Stored energy follows E=½CV²: a 2000 µF bank charged to 2 kV stores ½×2000×10⁻⁶×2000²≈4 kJ; loop inductance and resistance set the pulse width, and published fixture data give a single discharge of about 3 ms with fixture fields up to the 2.4 T level (typical product values, varying with supply and fixture). Releasing 4 kJ in 3 ms averages about 1.3 MW, so coils, busbars and switches are designed for pulse duty, not continuous current.

Two routes:

- Through the stator winding: the motor's own three-phase winding acts as the coil, pulsed according to its connection. It saves a fixture, but copper loss, end-winding forces and insulation pulse withstand must be checked for the magnetizing duty; the turn count is set for running, and may not give the best magnetizing field distribution.
- Dedicated fixture: an external coil (or a multi-pole fixture) encloses the rotor, so field direction and amplitude are set by fixture geometry and are well controlled; the cost is one fixture per rotor diameter/pole count, plus investment and changeover time.

Multi-pole rotors also split into whole multi-pole fixtures (all poles enclosed at once, fast takt but complex coils) and single-pole indexing fixtures (one small coil, rotor indexed pole by pole; cheaper fixture but pole-to-pole consistency depends on indexing accuracy).

#### Peak field and magnet grades
To "fully" magnetize a magnet, the peak field must exceed the material's intrinsic coercivity Hcj with margin. Common industry practice is to run the fixture peak field at 1.5–3× Hcj (typical practice, varying with grade, fixture air gap and how closed the magnetic circuit is; below that range magnets often come out under-magnetized). For sintered NdFeB, GB/T 13560-2017 classifies material by Hcj into N/M/H/SH/UH/EH/TH classes; the SH class has an Hcj floor around 1592 kA/m (≈2.0 T at 1 T≈795.8 kA/m). Driving such a magnet to saturation across a few millimetres of air gap usually needs a fixture peak field above 3 T — which is why magnetizer energy and coil strength must be large.

Conversely, more peak field is not automatically better: a stronger field raises coil forces, temperature rise and insulation burden, and gives the magnet edge one hard shock (especially when the fixture field opposes the already-magnetized direction), so thin-wall magnets may chip. Select fixtures in the order grade → Hcj target → ampere-turns from air gap and circuit → capacitance and voltage; reversing that order means bending the process to the equipment.

#### Waveform and magnetization direction
The coil geometry sets the magnetization direction pattern: parallel magnetizing (all blocks in one direction) versus radial magnetizing (directions fan radially toward the gap) shape the gap waveform differently — radial fills the gap better while parallel is simpler. The waveform links to back-EMF sinusoidality (see [[back-emf-waveform-sine-vs-trapezoid|Back-EMF Waveform]]).

The discharge waveform matters too: a capacitor discharge is a damped oscillation or a half-wave pulse, and an under-damped loop lets current overshoot in reverse — that half-cycle applies a reverse field to the freshly magnetized magnet, and thin edges demagnetize first. Engineering practice suppresses the reverse overshoot with freewheel diodes, loop resistance or critically damped parameters; if a surface-flux scan shows a low-value ring at the magnet edge, reverse overshoot is the usual suspect.

The product sets the direction: surface-mounted tiles run radial (or parallel, depending on tile orientation), while interior V-shape/bar magnets follow the circuit and take parallel or tangential magnetization; with a whole multi-pole fixture, coil polarity must alternate N/S pole by pole — one reversed pole cancels the flux of a pole pair.

#### Post-magnetizing stabilization and inspection
Magnetizing is not the last step. A magnet suffers irreversible loss the first time it reaches a high temperature or a strong demagnetizing field, so the rotor is thermally stabilized: heat it above the maximum operating temperature, hold, then cool, letting that irreversible loss happen before the machine goes into service. Follow the magnet maker's recommended temperature and hold time; do not improvise.

Inspection has three levels:

- Piece/incoming level: measure Br, Hcb, Hcj and (BH)max per GB/T 3217-2013, Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties, after saturating the sample; sort by Br for pairing (see [[magnet-measurement-sorting|Magnet Measurement and Sorting]]).
- Rotor level: surface-flux scanning (a Hall probe swept around the air gap) to check per-pole amplitude, pole-to-pole symmetry and any low-value edge band.
- Machine level: back-EMF amplitude and waveform (see [[magnet-inspection-after-magnetizing|Magnet Inspection After Magnetizing]]), measured to the no-load/back-EMF test scope of GB/T 1029-2021, Test methods for three-phase synchronous machines; three-phase imbalance and waveform distortion both point at magnetizing or magnetization-direction problems.

Magnetizing quality decides whether the flux linkage ψf hits spec — the crossroads of the magnet chain and the assembly chain.

#### Failure modes and field criteria
- Under-magnetized: back-EMF fundamental more than 5% below design (an empirical criterion; the actual threshold follows the product specification), visibly higher phase current at the same torque, and higher winding temperature rise (judged against the rating and performance requirements of GB/T 755-2025); a surface-flux scan is low across a whole pole rather than locally.
- Wrong direction / locally reversed: distorted back-EMF waveform (flat top or notch), larger torque ripple and electromagnetic noise, with vibration velocity measured to the GB/T 10068-2020 scope; surface-flux scan shows adjacent poles asymmetric or a dip in the middle of one pole.
- Reverse-overshoot demagnetization: a low-value ring of surface flux at the magnet edge; back-EMF amplitude only slightly low but the waveform degrades first; on teardown the edge of a thin-wall magnet looks darkened or chipped.
- Fixture or winding damage: after through-winding magnetizing the winding insulation resistance drops or turn faults appear, or the fixture coil is scorched and the busbar deformed — an energy and cooling design shortfall, not a magnet problem.

Field troubleshooting order: back-EMF amplitude and waveform first (machine level, fastest), then surface-flux scanning to locate the pole or edge (rotor level), then sample magnets for Br/Hcj (material level). When the three levels disagree, suspect the fixture and process before the incoming magnets.

#### Common variants (typology)
By process step: magnetize first then assemble (single-piece magnetizing, good for small batches and many variants), assemble then magnetize the whole machine (the automotive mainstream), and pole-by-pole touch-up after assembly (when one pole is weak after whole-machine magnetizing, top it up with a single-pole fixture).

By power supply: capacitor pulse discharge (mainstream; high energy, millisecond pulses), DC constant-current magnetizing (electromagnet or superconducting coil; high field but heavy equipment and slow takt), and pre-magnetized incoming stock.

By fixture: whole multi-pole fixture (one shot, fast takt), single-pole indexing fixture (cheap, suits large-diameter low-pole-count rotors), through-stator-winding (no fixture, limited by winding parameters).

By magnetization direction: parallel, radial, tangential (spoke rotor), multi-pole Halbach distribution. The selection order is "configuration sets direction → grade sets field strength → batch sets fixture → takt sets supply".

#### How to use the standards
- GB/T 3217-2013, Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties: defines how Br, Hcb, Hcj and (BH)max are measured, with the sample saturated before measurement — the "fully magnetized" criterion of the process ultimately lands on this measurement scope.
- GB/T 13560-2017, Sintered neodymium iron boron permanent magnets: classifies by Hcj and grades by (BH)max, giving magnetic-property and acceptance requirements — the first thing to read when setting the peak magnetizing field.
- GB/T 1029-2021, Test methods for three-phase synchronous machines: the no-load and back-EMF test items and scope used for machine acceptance after magnetizing.
- GB/T 755-2025, Rotating electrical machines — Rating and performance: temperature-rise and performance guarantees, used to judge the over-temperature caused by under-magnetizing.

Boundary: this card covers only why whole-machine magnetizing is used, the two routes, the peak field and the effect of magnetization direction; process parameters and fixtures belong to [[magnetizing-process]], post-magnetizing checks to [[magnet-inspection-after-magnetizing]], the magnet material itself to t2, and magnet temperature behaviour and operating-point calculations to the magnet physics chain (from 504).

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Rotor magnetizing cross-section (perpendicular to the axis): the laminated core is hatched at 45 degrees, four orange magnets sit around its rim, four purple magnetizing fixtures with opposite hatching surround the rotor, and four arrows run from fixtures to magnets showing the magnetizing field direction; the central circle is the shaft bore">
  <defs>
    <pattern id="h528" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <rect width="8" height="8" fill="var(--gray-4)" fill-opacity=".16"/>
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--gray-4)" stroke-width="1.3" opacity=".85"/>
    </pattern>
    <pattern id="h528b" width="7" height="7" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <rect width="7" height="7" fill="var(--purple)" fill-opacity=".1"/>
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--purple)" stroke-width="1.2" opacity=".8"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="150" y="14" width="100" height="26" fill="url(#h528b)" stroke="var(--purple)" stroke-width="1.4"/>
    <rect x="150" y="184" width="100" height="26" fill="url(#h528b)" stroke="var(--purple)" stroke-width="1.4"/>
    <rect x="104" y="52" width="24" height="120" fill="url(#h528b)" stroke="var(--purple)" stroke-width="1.4"/>
    <rect x="272" y="52" width="24" height="120" fill="url(#h528b)" stroke="var(--purple)" stroke-width="1.4"/>
    <circle cx="200" cy="112" r="70" fill="url(#h528)" stroke="var(--text-2)" stroke-width="1.8"/>
    <path d="M252.98 140.17 A60 60 0 0 1 252.98 83.83" fill="none" stroke="var(--orange)" stroke-width="9"/>
    <path d="M228.17 59.02 A60 60 0 0 1 171.83 59.02" fill="none" stroke="var(--orange)" stroke-width="9"/>
    <path d="M147.02 83.83 A60 60 0 0 1 147.02 140.17" fill="none" stroke="var(--orange)" stroke-width="9"/>
    <path d="M171.83 164.98 A60 60 0 0 1 228.17 164.98" fill="none" stroke="var(--orange)" stroke-width="9"/>
    <circle cx="200" cy="112" r="12" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/>
    <line x1="200" y1="41" x2="200" y2="47" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M196 47 h8 l-4 7 Z" fill="var(--brand)"/>
    <line x1="200" y1="183" x2="200" y2="177" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M196 177 h8 l-4 -7 Z" fill="var(--brand)"/>
    <line x1="129" y1="112" x2="135" y2="112" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M135 108 v8 l7 -4 Z" fill="var(--brand)"/>
    <line x1="271" y1="112" x2="265" y2="112" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M265 108 v8 l-7 -4 Z" fill="var(--brand)"/>
    <text x="30" y="24" fill="var(--text)">Fixture</text>
    <line x1="78" y1="28" x2="149" y2="28" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="302" y="32" fill="var(--text)">Magnet</text>
    <line x1="298" y1="36" x2="245" y2="66" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="34" y="198" fill="var(--text)">Core</text>
    <line x1="78" y1="192" x2="152" y2="131" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="219" font-size="12" text-anchor="middle" fill="var(--text-3)">Four-pole fixture magnetizes the rotor (arrows = field)</text>
  </g>
</svg>
```

### 一句话
Magnets are assembled unmagnetized, then one pulse through the winding magnetizes them.

### 使用场景
**什么时候用**
- Understanding why the line has no "assemble with magnets on" step
- Weighing through-winding versus dedicated-fixture routes
- Discussing magnetization direction's effect on back-EMF waveform

**什么时候不用**
- Magnetizing process parameters — the materials topic
- Post-magnetizing inspection methods — the inspection card
- Magnet physics itself — the magnet physics chain

### 主线位置
当前: 3
标题: 拆解部件
说明: The final kick turning "material" into "field source"

1. Keep the reason —— magnets-on assembly is risky and dirty; assemble dull, magnetize later
2. Name the routes —— through-winding saves fixtures; fixtures control waveform
3. Split directions —— parallel versus radial shapes the waveform
4. Tie to inspection —— back-EMF sorting mirrors magnetizing quality

### 容易混淆
- vs **Demagnetization**：demag weakens or erases the field; magnetizing builds it — opposite moves on the same axis.
- vs **Pre-magnetized stock magnets**：small motors often buy magnetic stock and assemble; large automotive machines magnetize whole — scale and safety pick the route.
- vs **Orientation (material)**：pre-sintering "orientation" sets crystal axes; magnetizing sets the macroscopic pattern — orientation first, magnetizing second.

### 选择题
Why do automotive drive motors adopt whole-machine magnetizing?
- A. Unmagnetized magnets are cheaper
- B. Magnet-on assembly risks mutual-attraction misalignment and steel-dust contamination; dull assembly plus one pulse keeps safety and waveform precision
- C. Whole-machine magnetizing needs no fixture
- D. It can be repeated freely for rework
答案: B
解析: Mutual attraction and dust contamination are line-quality hazards; one pulse solves both with fixture-controlled field distribution — fixtures are still needed and failed magnetizing is costly to redo.

### 接下来学什么
- [[magnetizing-process]] —— fixture and parameter details
- [[magnet-inspection-after-magnetizing]] —— how to verify after the pulse

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure of PM synchronous motors): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电磁学》Electromagnetism, 4th ed., Ch. 4 "Steady Magnetic Field" (magnetization of magnetic media): Zhao Kaihua, Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- GB/T 3217-2013, Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties (Br, Hcb, Hcj, (BH)max; saturated sample before measurement), issued 2013, current
- GB/T 13560-2017, Sintered neodymium iron boron permanent magnets (classification by Hcj and grading by (BH)max; acceptance requirements), current
- GB/T 1029-2021, Test methods for three-phase synchronous machines (no-load and back-EMF test scope), current
- GB/T 755-2025, Rotating electrical machines — Rating and performance (temperature rise and performance guarantees), current
- GB/T 10068-2020, Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity, current