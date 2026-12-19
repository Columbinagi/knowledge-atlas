## 304. Interior PM Rotor and Salience

- id: `interior-pm-rotor-salience`
- 主题: `t3`

### 你可能会说

> Nearly every automotive traction motor is interior-PM: the magnets moved from the outer surface into slots in the rotor laminations. Besides being stronger, what did that move change?

### 是什么

An interior PM rotor buries magnets in slots cut in the laminated rotor core, leaving a ring of iron outside them as a bridge. Centrifugal force rides on the iron, so the magnets no longer depend on adhesive and a sleeve. More important is the magnetic path: magnet permeability is near air, so flux along the magnet direction (direct axis) must cross an extra layer of "almost air", while flux across the magnet direction (quadrature axis) mostly runs in iron. One path is harder, the other easier, the inductances differ, and salience follows.

### 别名
IPM、Interior rotor、Buried-magnet rotor、IPMSM

### 正文分点

#### First look: magnets buried in slots
The rotor is stacked from laminations punched with magnet slots; the magnets are inserted and then retained. A thin iron bridge usually separates each slot from the rotor's outer surface, and end barriers stop flux from short-circuiting at the ends. The magnets no longer face the air gap — the most visible difference from a surface machine.

#### Where salience comes from
Flux along the direct axis must pass through the magnets; with permeability near air, that segment has high reluctance, so the direct-axis inductance Ld is small, in henries (H). Flux along the quadrature axis avoids the magnets and runs through iron, so reluctance is low and the quadrature-axis inductance Lq is large, in henries (H). Hence Ld＜Lq. Their ratio is the saliency ratio, dimensionless; a larger ratio means the two paths differ more.

#### How the asymmetry becomes torque
Flux prefers the low-reluctance path, so the rotor is dragged toward alignment — that is reluctance torque. It appears only when direct-axis current is non-zero: tilt the current vector slightly toward the negative direct axis (the demagnetizing direction) and reluctance torque adds to magnet torque, squeezing extra force from the same current. Signs and details belong to [[reluctance-torque]]; this card only says where the term comes from.

#### Two dividends: mechanics and weakening
With magnets buried, the iron carries centrifugal force (safe at speed) and shields the magnets, making demagnetization margin easier to secure. The quadrature path is mostly iron, so a weakening field passes easily and high-speed extension is strong. Automotive duty wants both high speed and wide speed range, and it collects both dividends.

#### The costs: leakage, bridges and process
The iron bridges between magnets and between magnet and rotor surface give flux short-circuit paths, so leakage exceeds a surface machine. A thin bridge is weak; a thick one leaks — the design iterates. Magnets are inserted then magnetized, or the assembly is magnetized as a whole, which is more involved than gluing tiles. Structure belongs to [[interior-pm-rotor-structure]] and t5; this card keeps the electromagnetic consequences.

#### Dimension chain: magnets, bridges and flux barriers
The interior rotor's size account runs along the radius: rotor OD → outer bridge → magnet slot (magnet thickness) → flux barrier → shaft bore. Typical values, varying with lamination design and supplier:

- outer bridge thickness 1–3 mm, end bridges of the same order;
- magnet thickness 3–6 mm;
- single-sided air gap 0.5–1.0 mm;
- flux barrier (air slot) width 1–2 mm;
- lamination stacking factor 0.95–0.97.

The bridge cuts both ways: a thin bridge leaks less, raises the saliency ratio and torque density, but concentrates stress at its root, so repeated centrifugal load at high speed can start a fatigue crack; a thick bridge is strong, but flux short-circuits through it, so part of the magnet is bought for nothing. The usual practice is to size the bridge from the centrifugal force at top speed against the allowable stress of the steel, then check leakage and saturation electromagnetically — the two constraints converge together. Flux barriers break the iron path between adjacent poles so N-pole flux cannot return to S through the core; too narrow and the barrier fails, too wide and the rotor loses stiffness, another trade. The stacking factor sets the effective iron length and the saturation level: a loose stack yields less torque from the same magnets.

#### A worked example: how much torque salience buys
Take an 8-pole (p = 4) interior machine: ψf = 0.08 Wb, Ld = 0.20 mH, Lq = 0.40 mH (typical; Ld and Lq usually sit in the 0.1–0.5 mH range).

- id = 0 control, iq = 200 A: T = 1.5·p·ψf·iq = 1.5×4×0.08×200 = 96 N·m.
- Add id = −100 A with iq = 200 A: the magnet term is still 96 N·m, and the reluctance term 1.5·p·(Ld−Lq)·id·iq = 1.5×4×(−0.0002)×(−100)×200 = +24 N·m, giving 120 N·m. Reluctance torque is 20% of the total; the current magnitude √(200²+100²) ≈ 223.6 A, and torque per amp rises from 0.48 to about 0.54 N·m/A (+12%).
- Saliency ratio ξ = Lq/Ld = 2; characteristic current i_ch = ψf/(Ld−Lq) = 0.08/0.0002 = 400 A — at that current the reluctance term is comparable to the magnet term.

The sign is the whole point: for an interior machine Ld＜Lq, so (Ld−Lq) is negative and id must be negative (demagnetizing) for the reluctance term to be positive and add to the magnet torque. Positive id magnetizes instead, makes the term negative, and wastes current while pushing toward the demagnetization boundary.

#### Saliency ratio and field-weakening multiple: typical automotive ranges
Automotive IPMs have a saliency ratio of typically 1.5–3: a single-layer bar shape sits low (about 1.5), V shapes and multi-layer designs reach 2.5 and above. The field-weakening multiple (top speed / base speed) is typically 1.2–2.5, with a base speed typically 3000–6000 r/min (typical values, design-dependent).

A larger saliency ratio means a bigger reluctance share at the same current, and in the weakening region a negative id still produces reluctance torque as compensation, widening the constant-power range. There are two costs. First, small Ld means the same negative id produces more demagnetizing flux, pushing the magnets closer to demagnetization, so the margin must be checked separately. Second, large Lq makes the Lq·iq term in the voltage equation larger, so the voltage saturates earlier at high speed, which works against speed extension. A larger saliency ratio is therefore not automatically better; it is set together with magnet grade, bus voltage and top speed.

#### Standards and acceptance basis
- GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors: the Chapter 6 no-load test includes no-load back-EMF measurement, used to infer ψf; it applies to line-start three-phase PM synchronous motors, and inverter-fed machines may refer to it.
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines: routine synchronous-machine tests (winding resistance, no-load, short circuit, temperature rise).
- GB/T 18488-2024 Drive Motor System for Electric Vehicles: performance and test requirements for automotive drive motor systems.
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: ratings, temperature rise, guaranteed values.
- GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets: grades and magnetic properties.
- GB/T 32877-2022 Specific Test Methods for Determining Losses and Efficiency of Converter-Fed AC Motors: losses and efficiency under converter supply.

No public standard clause was found for measuring Ld/Lq, or for limits on the saliency ratio and field-weakening multiple; both are design indices, measured in practice by voltage/current vector methods or computed by finite elements (common engineering practice), with values taken from the design file and supplier data.

#### Common variants (typology)
All called "interior", but the magnet layout changes the saliency ratio and the process cost a lot:

| Variant | What you get | What you pay |
|---|---|---|
| Single-layer bar (radial) | Simple laminations, low cost, easy magnet insertion | Lower saliency ratio (about 1.5), less reluctance torque |
| Single-layer V | Higher saliency ratio, more concentrated gap flux | Complex slot shape, stress concentration at the bridge root |
| U shape / multi-layer | Highest saliency ratio (above 2.5), wide weakening range | Complex process, poor iron utilisation, many leakage paths |
| Spoke type (radial concentration) | Thick magnets, high gap flux after concentration | Large rotor OD; magnets carry centrifugal force, so a sleeve is needed |
| Single layer vs double layer | Double layer gives higher saliency and lower torque ripple | Higher lamination and assembly cost |
| SynRM / PM-assisted reluctance | No or little magnet, low cost, heat tolerant | Low torque density, so a larger frame for the same power |

#### Failure modes and on-site criteria
- Demagnetisation: at the same speed and temperature the no-load back-EMF falls more than 5% below its initial value, and the current for the same torque rises. Measurement follows Chapter 6 of GB/T 22669-2008; action in [[magnet-temperature-risk]] and [[short-circuit-demag-protection]].
- Bridge fatigue cracking: repeated centrifugal load at speed cracks the bridge root, lowering rotor stiffness; it shows up as rising vibration and noise, even rubbing. Criterion: vibration above the limits of GB/T 755-2025 or the supplier's; confirm cracks by dye penetrant on teardown.
- Excessive leakage: Kt more than 5% below design, with higher current for the same torque and lower efficiency. Criterion: no-load back-EMF deviates from design, and the locked-rotor torque test does not match.
- Runaway field weakening: in the high-speed region the bus-voltage utilisation exceeds 95% and the current loop saturates; torque collapses once id hits its negative limit. Criterion: the dynamometer torque-speed curve bends down early in the weakening region instead of running flat as designed.
- Loss of synchronism: position error accumulates and stall or overcurrent protection trips, mostly when torque margin in the weakening region is insufficient.

Where the analogy breaks: "Flux is like water, always taking the wide channel" explains the direction of reluctance torque. But flux is not water: iron saturates, and at high current the "wide channel" narrows, so reluctance is not constant; water does not narrow its own channel as flow grows.


Boundary: this card covers only the electromagnetic consequences of salience (Ld＜Lq, reluctance torque and field weakening); magnet layout and flux barriers belong to [[interior-pm-rotor-structure]], and the sign and direction of the reluctance term belong to [[reluctance-torque]].
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Interior PM rotor cross-section, cut perpendicular to the shaft axis: two magnets buried in the rotor core, the core hatched and the magnets solid; the d-axis dashed line crosses the magnets with high reluctance, the q-axis rides iron with low reluctance; the caption notes Ld smaller than Lq">
    <defs>
    <pattern id="hatch-304-r" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="150" cy="112" r="68" fill="url(#hatch-304-r)" stroke="var(--gray-4)" stroke-width="1.2"/>
  <path d="M193.5 91.7 A 48 48 0 0 1 193.5 132.3" fill="none" stroke="var(--orange)" stroke-width="12"/>
  <path d="M106.5 132.3 A 48 48 0 0 1 106.5 91.7" fill="none" stroke="var(--orange)" stroke-width="12"/>
  <circle cx="150" cy="112" r="15" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="150" y="116" text-anchor="middle" fill="var(--text)">shaft</text>
  <line x1="150" y1="112" x2="232" y2="112" stroke="var(--purple)" stroke-width="2" stroke-dasharray="6 4"/>
  <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--purple)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(232 112) rotate(0)"/>
  <line x1="150" y1="112" x2="150" y2="42" stroke="var(--green)" stroke-width="2" stroke-dasharray="6 4"/>
  <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--green)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(150 42) rotate(-90)"/>
  <text x="150" y="30" text-anchor="middle" fill="var(--green)">q-axis: all iron</text>
  <line x1="120" y1="34" x2="138" y2="66" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="236" y="66" fill="var(--purple)">d: crosses magnets</text>
  <line x1="232" y1="70" x2="198" y2="98" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="236" y="134" fill="var(--orange)">Magnets (buried)</text>
  <line x1="236" y1="128" x2="202" y2="116" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="8" y="66" fill="var(--text-2)">Rotor core</text>
  <line x1="64" y1="62" x2="104" y2="82" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="200" text-anchor="middle" fill="var(--text-2)">d crosses air, q rides iron: Ld ＜ Lq</text>
  <text x="200" y="216" text-anchor="middle" fill="var(--text-3)">Iron carries the magnets; more torque and speed range</text>
  </g>
</svg>
```

### 一句话
Buried magnets: the d-axis crosses them (small Ld), the q-axis rides iron

### 使用场景
**什么时候用**
- Evaluating high-speed, wide-speed-range traction schemes
- Estimating the reluctance-torque share and planning current-angle control
- Running the full surface-versus-interior comparison

**什么时候不用**
- Magnet layouts (V or radial) and flux-barrier structure — t5
- Pure-reluctance SynRM schemes — no magnet flux, a different road
- Low-speed servos wanting the simplest control — surface machines are more direct

### 主线位置
当前: 2
标题: Grasp the principles
说明: Third body-structure card: salience is the IPM's soul; reluctance torque and weakening grow from here

1. Find the root —— magnets near air, the d-axis path is hard
2. Collect dividends —— reluctance torque adds, mechanics harden
3. Know the costs —— leakage, bridges and process
4. Meet the equation —— the salience term waits in the torque equation

### 容易混淆
- vs **Surface-mounted rotor (SPM)**：SPM magnets sit on the surface with a uniform gap and no salience; IPM magnets are buried and salience comes from their "air nature".
- vs **Synchronous reluctance machine (SynRM)**：both work on Ld≠Lq, but SynRM has no magnets and no PM flux linkage; the IPM has magnet flux as its base.
- vs **Wound-field salient machines**：their salience comes from pole shape, usually Lq＞Ld; the IPM's Ld＜Lq is a magnet-made "inverted salience" — do not mix the directions.

### 选择题
In an interior PMSM, Ld is smaller than Lq. The direct reason?
- A. The winding direction differs
- B. The d-axis path crosses magnets whose permeability is near air, raising reluctance
- C. Flux barriers make the q-axis harder
- D. The magnets are too thick
答案: B
解析: Magnet permeability is near air, so d-axis flux crosses an extra layer of almost air, raising reluctance and lowering inductance; q-axis flux avoids the magnets and runs in iron with large inductance — hence Ld＜Lq. C reverses the direction.

### 接下来学什么
- [[reluctance-torque]] —— the mechanism that cashes salience into torque
- [[field-weakening-concept]] —— how salience makes weakening more efficient
- [[dq-axes-concept]] —— describing all this with two axes

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure) and §6.4 (magnetic-circuit analysis): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors, Standardization Administration of China, 2008 (issued 2008-12-31, effective 2009-11-01; Chapter 6 no-load test includes no-load back-EMF measurement; applies to line-start three-phase PM synchronous motors, inverter-fed machines may refer to it)
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines, Standardization Administration of China, 2021 (routine synchronous-machine tests)
- GB/T 18488-2024 Drive Motor System for Electric Vehicles, Standardization Administration of China, 2024 (performance and test requirements for automotive drive motor systems)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, Standardization Administration of China, 2025 (ratings, temperature rise and guaranteed values)
- GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets, Standardization Administration of China, 2017 (issued 2017-10-14, effective 2018-05-01; grades and magnetic properties)
- GB/T 32877-2022 Specific Test Methods for Determining Losses and Efficiency of Converter-Fed AC Motors, Standardization Administration of China, 2022 (losses and efficiency under converter supply)
