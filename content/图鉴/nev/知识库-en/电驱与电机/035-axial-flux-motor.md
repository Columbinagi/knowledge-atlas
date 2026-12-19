## 035. Axial Flux Motor

- id: `axial-flux-motor`
- 分类: `c2`

### 你可能会说

> Everyone calls axial flux the next-generation motor — where exactly does it win, and where does it get stuck?

### 是什么

In an axial flux motor the stator and the rotor are two discs laid out in parallel, and the magnetic lines of force (the flux) cross the narrow gap between them (the air gap) along the shaft axis — it trades the motor's "long" for "flat".

### 详解

- The difference is in the geometry of the magnetic circuit, not in the electromagnetic principle. In a radial motor the flux leaves the air gap along the radius and then has to turn a two-dimensional corner through the stator yoke to close, giving a long path and high reluctance; in an axial motor the air gap is a flat annulus, the flux crosses it almost in a straight line, and the magnetic circuit is close to one-dimensional.
- The geometric dividend can be summed up in one scaling law: radial-motor torque scales roughly with the square of the diameter times the stack length (D²
- L), while an axial motor scales with the cube of the diameter (D³). The air-gap area grows with the square of the diameter and the torque arm grows linearly with it, so multiplying the two gives the cube — which is why, at the same power, the axial length can be squeezed to about a third of the radial one.
- But the theoretical advantage gets diluted by engineering, and the two hardest spots are heat removal and tolerances: the mainstream "sandwich" structure clamps the stator between two rotors, burying the heat source inside; and a flat air gap is extremely sensitive to assembly deviation — any asymmetry between the two sides shows up as vibration.

### 先知道

- PMSM（见 [[pmsm]]）
- How torque relates to diameter and stack length

### 别名

axial flux motor、disc motor、AFPM

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Axonometric view: a sandwich of two rotor discs around one stator disc, the three thin plates threaded on one horizontal shaft; orange arrows cross the flat air gaps along the shaft axis, showing that the flux runs axially."><defs><marker id="mk-035-axial-flux-motor-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-035-axial-flux-motor-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-035-axial-flux-motor-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-035-axial-flux-motor-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-035-axial-flux-motor-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-035-axial-flux-motor-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="90" y1="112" x2="300" y2="112" stroke="var(--text-3)" stroke-width="4"/><ellipse cx="150" cy="112" rx="16" ry="64" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><ellipse cx="189" cy="112" rx="15" ry="70" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><ellipse cx="228" cy="112" rx="16" ry="64" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><line x1="158" y1="82" x2="178" y2="82" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-035-axial-flux-motor-o)"/><line x1="198" y1="82" x2="220" y2="82" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-035-axial-flux-motor-o)"/><line x1="158" y1="142" x2="178" y2="142" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-035-axial-flux-motor-o)"/><line x1="198" y1="142" x2="220" y2="142" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-035-axial-flux-motor-o)"/><line x1="99" y1="76" x2="137.5" y2="73" stroke="var(--text-3)" stroke-width="1"/><text x="56" y="72" fill="var(--text-2)">Rotor disc</text><line x1="155" y1="29" x2="168" y2="58" stroke="var(--text-3)" stroke-width="1"/><text x="155" y="24" text-anchor="middle" fill="var(--text-2)">Air gap</text><line x1="213" y1="29" x2="210" y2="80" stroke="var(--text-3)" stroke-width="1"/><text x="215" y="24" text-anchor="middle" fill="var(--text-2)">Axial flux</text><line x1="189" y1="196" x2="189" y2="183" stroke="var(--text-3)" stroke-width="1"/><text x="189" y="208" text-anchor="middle" fill="var(--text-2)">Stator disc</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Bar chart: three groups of six horizontal bars comparing the power density (kW/kg) of the same class of axial-flux motors — group 1: the same company's active-material basis 25.73 vs complete-machine 1.59–4; group 2: another company's prototype 5-second peak 59 vs on-sale production about 14.6; group 3: after aligning bases, volume-production axial complete machines 10–15 vs volume-production radial complete machines 3.5–5; bar lengths are proportional to the values; brand-coloured bars are comparable bases; grey bars are unaligned bases or the radial side."><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="4" y="76" width="392" height="1" fill="var(--border)"/><rect x="4" y="148" width="392" height="1" fill="var(--border)"/><line x1="10" y1="15" x2="10" y2="209" stroke="var(--border)" stroke-width="1"/><rect x="10" y="15" width="82.86" height="18" rx="2" fill="var(--gray-4)"/><line x1="92.86" y1="24" x2="104.9" y2="24" stroke="var(--text-3)" stroke-width="1"/><text x="108.9" y="28" fill="var(--text-2)">Active-material basis 25.73</text><rect x="10" y="47" width="12.88" height="18" rx="2" fill="var(--brand)"/><line x1="22.88" y1="56" x2="34.9" y2="56" stroke="var(--text-3)" stroke-width="1"/><text x="38.9" y="60" fill="var(--text)">Complete-machine basis 1.59–4</text><rect x="10" y="87" width="190" height="18" rx="2" fill="var(--gray-4)"/><line x1="200" y1="96" x2="212" y2="96" stroke="var(--text-3)" stroke-width="1"/><text x="216" y="100" fill="var(--text-2)">Prototype · 5 s peak 59</text><rect x="10" y="119" width="47.02" height="18" rx="2" fill="var(--brand)"/><line x1="57.02" y1="128" x2="69" y2="128" stroke="var(--text-3)" stroke-width="1"/><text x="73" y="132" fill="var(--text)">On-sale production ~14.6</text><rect x="10" y="159" width="48.3" height="18" rx="2" fill="var(--brand)"/><line x1="58.3" y1="168" x2="70.3" y2="168" stroke="var(--text-3)" stroke-width="1"/><text x="74.3" y="172" fill="var(--text)">Volume axial · complete 10–15</text><rect x="10" y="191" width="16.1" height="18" rx="2" fill="var(--gray-4)"/><line x1="26.1" y1="200" x2="38.1" y2="200" stroke="var(--text-3)" stroke-width="1"/><text x="42.1" y="204" fill="var(--text-2)">Volume radial · complete 3.5–5</text></g></svg>
```

### 一句话

It wins on geometry: the flux travels in a straight line and the torque arm is longer, so the same power fits in a flatter, lighter package; the cost is that the heat source is clamped in the middle, and the flat air gap is extremely sensitive to assembly tolerances.

### 演示注解


Figure note: Axonometric view — two rotor discs sandwich one stator, and the flux crosses the flat air gaps along the shaft.

Schematic: the number of discs, the air gaps and the axial dimensions are schematic and not drawn to the scale of any product. The figure shows the sandwich — two rotor discs around one stator disc, the twin-rotor single-stator layout described in the article; the stator (the heat source) sits in the middle, so wiring and cooling have to pass the rotor side, and the flat air gap is especially sensitive to assembly tolerances.

Comparison information dropped from the old figure is recorded here: in a radial-flux motor the stator and rotor are concentrically nested, and the flux leaves the air gap radially and then turns along the stator yoke to close; in an axial-flux motor the flux crosses the flat air gap in a straight line along the shaft, so the magnetic circuit is closer to one-dimensional. By the scaling law, radial torque goes roughly with D²·L and axial torque with D³, so at the same power the axial length can be cut to about one third of the radial one — that was the point of the old side-by-side figure; only the axial side is drawn now, with the radial half carried by this text.

How to read it: the flux does not go round the side; it crosses the two flat air gaps along the axis. Both rotor discs drive flux through the middle stator in the same direction, and the path returns through the yoke at the outer rim of the rotors; the figure only draws the part that crosses the air gaps.

Figure note: Bar chart — three groups of six bars; power density changes when the basis changes (kW/kg).

Schematic: the three groups are, in order, the same company (active-material basis vs complete-machine basis), another company (prototype 5-second peak vs on-sale production), and aligned volume-production axial vs radial; bar lengths are proportional to the values, range bars are drawn to the upper bound; brand-coloured bars are comparable bases (complete machine, volume production), grey bars are unaligned bases or the radial side; for values and sources see the body section "2026: the volume-production turning point, and the year of the messiest definitions".

### 主线位置

当前: 4

标题: Where this term sits in the "E-Drive & Motors" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. E-Drive Assembly —— a whole assembly, not just a motor
2. Motor Hardware —— why PMSM dominates
3. Windings & Cooling —— hairpin and oil cooling: pushing power density up
4. Other Tech Routes —— induction motors and axial flux
5. Controller & Power Devices —— how DC becomes three-phase AC
6. Transmission —— reducing speed, raising torque, down to the wheels
7. Evaluation —— efficiency maps and metrics

### 正文分点

#### How big the geometric dividend is, and how much of it gets diluted

The torque scaling law is the theoretical advantage most often quoted: axial ∝ D³, radial ∝ D²·L. On that basis, under the constraint of "the same amount of copper and magnet", theory gives several times the torque of a radial machine. Note, though, that this is a ceiling under one particular constraint, not a measured gain at the same volume, the same cooling and the same speed.

A same-constraint simulation in 2025 (same volume, same current density) gave a result of only about 15% higher torque density for the axial design, even though the axial length came down from 138 mm to 66 mm. The drop from "several times" to "15%" comes from three dilutions — heat removal with the heat source buried in the middle of the disc, the centrifugal stress of a large-diameter thin disc, and the tolerance requirement that the two air gaps stay strictly symmetric.

So the more accurate statement is this: axial flux wins consistently on two things — "short axial geometry" and "extreme torque density"; the power-density advantage, on the other hand, is partly clawed back by the radial camp through high speed — torque can only come from geometry and electromagnetic loading, whereas power can be piled up with speed.

#### 2026: the volume-production turning point, and the year of the messiest definitions

2026 is the year this route first genuinely crossed the volume-production threshold. In June, PanGu Power started an axial-flux automated line in Lanxi, Zhejiang, aimed at multiple industries (the company's public figure: 5 lines, annual capacity in the 300,000-unit-set class); the same month, Mercedes-Benz began volume production of an axial-flux motor based on YASA technology at its Berlin plant, first fitted to AMG.EA platform models. Earlier, in March, a Foxconn company took a controlling stake in Belgium's Magnax for about €35.5 million and moved large-scale production to China.

The definitional chaos has to be taken apart (see groups 1 and 2 of the bar-chart comparison at the top). Different denominators: one company published "effective power density 25.73 kW/kg", while the same company's own website gives a complete-machine figure of only 1.59–4 kW/kg — the difference is in the denominator: the former counts only the active material taking part in electromagnetic conversion (excluding housing, shaft system and cooling), the latter is complete-machine mass. Different operating conditions and stages: another technically oriented player's published 59 kW/kg is a 5-second peak on a 12.7 kg prototype on the bench, while its volume-production on-sale series is about 14.6 kW/kg.

Compare after aligning (see group 3 of the bar-chart comparison at the top): once the denominator, the operating condition and the product stage are aligned, dual-rotor single-stator axial motors at volume-production level generally sit at 10–15 kW/kg, and volume-production radial PM motors mostly at 3.5–5 kW/kg (both on a complete-machine basis). The advantage is real, but it is roughly 2–3 times, not five or ten.

#### Where it is irreplaceable, and where the boundary lies

The genuinely irreplaceable cases are where "short axial geometry" becomes a hard constraint: wheel-side and in-wheel drives (the assembly has to fit inside the wheel), the sandwich layer of a range extender (between engine and gearbox), and robot joints (flat actuator bays). In these places a radial motor simply will not fit structurally — it is not a question of efficiency.

The other category is direct drive at extreme torque density: low speed, high torque, and simply no reducer. Torque can only be set by geometry and electromagnetic loading, and this part of the advantage cannot be compensated by speed.

But in the biggest pool of all — the single-motor main drive of mainstream passenger cars — radial flux will stay dominant for a long time: mature supply chain, low cost, strong field-weakening capability for speed extension. A surface-mounted axial motor has low inductance and weak field-weakening, so efficiency in the high-speed region falls off noticeably — test figures put the high-speed end at around 93%, while a radial design still holds above 97% (the specific product and test basis are not public; take it as an order-of-magnitude reference). On cost, the axial premium over radial runs at the 1.5–2× level (it varies widely by topology), and there is no industry consensus yet on when parity arrives.

#### How failures show up: air-gap asymmetry, vibration and demagnetization

The structural strength of axial flux — the flat air gap — is also its most fragile point: as soon as the two gaps are unequal, the rotor sees an axial force pulling the disc toward the larger gap, and that force grows with the deviation, showing up as axial vibration and noise. System-level testing catches it first — GB/T 18488-2024 *Electric drive motor systems for electric vehicles* specifies test methods for temperature rise, vibration and efficiency of the drive motor system (the exact limits and test conditions are subject to the standard text), and the vibration and local overheating caused by air-gap deviation come out in such tests.

The field criterion has three steps: measure first, then judge.

- Air gap: with the machine stopped, measure 4–8 evenly spaced points around the circumference with feeler gauges or a laser displacement sensor; if the difference between the two sides at the same angular position exceeds 10% of the nominal air gap, it counts as asymmetric. A typical passenger-car axial motor has a nominal air gap of 0.5–0.8 mm, so 10% is on the order of 0.05–0.08 mm — the same order that face runout and shim selection must hold during assembly.
- Vibration: at rated speed and no load, if the axial vibration velocity RMS exceeds 2.8 mm/s (the commonly used B/C zone boundary for vibration severity; the exact threshold depends on machine and mounting), or the vibration spectrum shows clear peaks at the rotational frequency and its harmonics, strip down and check the air gap and bearings.
- Demagnetization: at the same speed and oil temperature, if the back-EMF falls more than 5% below its factory value, or torque at the same current falls more than 5%, local demagnetization of the magnets is indicated — the heat source is buried in the middle of the stator, the heat path is longer than in a radial machine, and the demagnetization risk concentrates in high-temperature conditions.

Handling and prevention: for an out-of-tolerance air gap, first re-measure the face runout and coaxiality of stator and rotor, then re-select shims from the measured values (do not "press it flat" with extra preload); for excess vibration, check the symmetric preload of the two rotors and the bearing preload; for demagnetization, review the oil-cooling flow and the temperature protection threshold, and if necessary de-rate the continuous power by one step. On a production line these criteria should move forward to 100% air-gap inspection at the assembly station rather than being left to the end-of-line vibration bench.

### 使用场景

**什么时候用**

- When you see "kW/kg", ask first whether the denominator is complete-machine mass or active material

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Active-material basis</span><span class="mk-tag orange">larger number</span></div><div class="mk-row between"><span>Complete-machine basis</span><span class="mk-tag blue">smaller number</span></div><div class="mk-row"><span class="mk-line" style="width:60%"></span></div></div>
```

- For short-axial cases such as wheel-side drives, range-extender sandwich layers and robot joints, put an axial design into the comparison

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Available axial length</span><span class="mk-tag red">tight</span></div><div class="mk-row between"><span>Radial design</span><span class="mk-tag gray">does not fit</span></div></div>
```

**什么时候不用**

- Comparing a prototype's peak figure with a volume-production complete-machine figure

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Prototype · 5 s peak</span><span>59 kW/kg</span></div><div class="mk-row between"><span class="mk-tag gray">Production · continuous</span><span class="mk-tag gray">about 14.6 kW/kg</span></div></div>
```

- Assuming it can replace radial motors across the board: field-weakening speed extension and cost are still not in its favour

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>High-speed efficiency</span><span class="mk-tag red">can drop to the 93% class</span></div><div class="mk-row between"><span>Cost</span><span class="mk-tag red">1.5–2× premium</span></div></div>
```

### 容易混淆

- vs **Radial-Flux Motor**：stator and rotor are concentric and nested, with the flux crossing the air gap along the radius — the absolute mainstream of today's volume-production passenger-car e-drives. When comparing, remember its power density has to be read on a complete-machine basis.
- vs **Yokeless Segmented Armature**：one specific axial-flux topology: the stator carries no yoke and is split into discrete pole pieces pressed from soft magnetic composite — a design made for manufacturability, and not the whole of axial flux.
- vs **In-Wheel Motor**：that is about where the motor is mounted; axial flux is about which way the flux travels. An in-wheel motor can be built with an axial structure, but the two are not synonyms.

### 选择题

A company publishes an axial-flux motor power density of 25.73 kW/kg. Can that be compared directly with a mainstream radial motor's 4 kW/kg?

- A. Yes — both are motor power densities
- B. No — the first is an "active material" figure and the second a complete-machine figure; the denominators differ
- C. Yes, but first multiply by the motor efficiency

答案: B

解析: The denominators differ: the active-material basis counts only the parts taking part in electromagnetic conversion, leaving out housing, shaft system and cooling; the complete-machine basis is measured on complete-machine mass. For the same company the two can differ by more than five times. Before comparing, the denominator, the operating condition (peak or continuous) and the product stage (prototype or volume production) all have to be aligned.

### 告诉 AI

When comparing an axial-flux with a radial-flux motor, label each item: the denominator basis of the power density (complete-machine mass or active material), whether it is peak or continuous, and whether it is a sample or volume production — with source and publication date noted. If the manufacturer's basis is not stated, write "basis not stated" rather than converting or normalizing it on their behalf.

### 接下来学什么

- [[pmsm]] —— back to the mainstream: the radial structure and its trade-offs
- [[motor-controller]] —— next stop: the stage that turns DC into three-phase AC and sets speed and torque

### 来源

- Industrialization progress of axial-flux motors and sorting out power-density bases（2026；industry research compilation, not an official figure）：https://www.toutiao.com/w/1867292966030336/
- PanGu Power axial-flux motor volume production and published parameters（2026-06；company public figures）：https://m.toutiao.com/article/7648802754798682666
