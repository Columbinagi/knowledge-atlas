## 532. Rotor Balancing

- id: `rotor-balancing`
- 主题: `t5`

### 你可能会说

> Why does the rotor still need "balancing" after assembly? What happens with an unbalanced rotor at speed?

### 是什么
Rotor balancing measures and removes the rotating mass unbalance (material removal or added weight) to press the centrifugal excitation below the grade limit — the unbalance force grows with the square of speed, so high-speed machines cannot skip this step.

### 别名
Dynamic balancing、Rotor correction、Balancing by removal、Balancing by added weight

### 正文分点
#### One eccentric mass, one square law

Unbalance is a mass distribution whose centre of gravity sits an eccentricity e off the rotation axis: it can be modelled as a small mass at radius e. Spin it and that mass produces a centrifugal force F = m·e·ω² (ω in rad/s), rotating with the rotor and growing with the square of speed. Take a 20 kg rotor with 10 μm eccentricity (calculated values): at 3000 r/min, ω = 2π×3000/60 ≈ 314.2 rad/s, so F = 20 kg × 10×10⁻⁶ m × (314.2 rad/s)² ≈ 20 N; at 12000 r/min, ω ≈ 1256.6 rad/s and F ≈ 316 N. Quadruple the speed and the force goes up sixteen times — that is why a rotor that feels smooth by hand at low speed suddenly shakes on a high-speed machine (mechanism and rating in [[motor-vibration|Motor Vibration]]).

Another way to see it: 10 μm on a 20 kg rotor is 200 g·mm of unbalance — as if 2 g were sitting 100 mm off the axis. Balancing exists to measure that invisible offset, find its phase, and cancel it.

#### Balance quality grades: turning "does it shake" into a number

The balance quality grade G (in mm/s) caps the centre-of-gravity velocity of the rotor, giving a permissible eccentricity e_per = 9549·G/n (e in μm, n in r/min, G in mm/s). Grade G2.5 at 3000 r/min allows 9549×2.5/3000 ≈ 8.0 μm (calculated); the same machine at 12000 r/min is left with about 2.0 μm — the higher the speed, the tighter the same grade becomes.

Converted to unbalance: U_per = e_per × rotor mass. For a 20 kg rotor at G2.5 and 3000 r/min: U_per ≈ 8.0 μm × 20 kg ≈ 160 g·mm; two-plane balancing splits it between the correction planes at about 80 g·mm each; if the correction radius is 100 mm, that is a 0.8 g weight. This order of magnitude explains why a single shim on the balancing machine can flip a result, and why a few grams of mismatch between magnets can scrap a rotor.

A higher grade is not automatically better. Small and medium motor rotors typically use G6.3 or G2.5, automotive high-speed rotors often G2.5 or even G1 (typical values, varying with maker and customer specification); G1 means longer balancing time and a higher scrap rate, so the grade must be chosen together with the machine vibration target, cost and manufacturability rather than by "higher is safer".

#### One plane or two: when static is enough

Correcting in a single plane is static balancing: it removes the resultant unbalance force but not the couple. It is only enough for disc-like rotors that are axially short and whose couple unbalance is negligible; motor rotors are long, with magnets and core distributed unevenly along the axis, and keyways, fans and end rings all add asymmetry, so they are balanced in two planes.

The second criterion is rigidity: a rotor whose operating speed is well below its first critical speed is treated as rigid and a fixed-speed, two-plane procedure is enough; a high-speed rotor crossing its first critical speed must be balanced as a flexible rotor, in several planes at several speeds (critical speed and overspeed testing in [[critical-speed-check]]). The exact rigid/flexible criterion is given in the text of GB/T 9239.11-2025 — do not decide it by rule of thumb.

#### Correcting: removal, added weight and the half key

- Removal (drilling or milling the core or shaft): adds no parts and is reliable; the price is limited correction mass and restricted locations — drilling near the magnets or in a tooth weakens the magnetic circuit, and burrs can short laminations and raise iron loss; a magnet rotor must also be protected from chips, because chips are attracted to the magnets and cannot be cleaned out after assembly. Removal is irreversible, and repeated removal thins the section further.

- Added weight (balance blocks, screws, balance rings): adjustable, repairable, able to correct larger unbalance; the price is an extra part and an extra locking feature (spot weld, thread locker, self-locking nut), and at speed the weight itself sees centrifugal force — if it loosens or fatigues it can fly off, damage the sleeve or rub the bore.

- Half key: a keyed rotor is balanced with an empty keyway, but the key and coupling are fitted later and the mass distribution changes again. IEC 60034-14 requires such rotors to be balanced with a half key in the keyway (a key of half the key height) so that the balanced state matches the assembled state; keyway cross-section dimensions follow GB/T 1095-2003 "Parallel keys — Keyway cross-sections". Whether balancing is done with a half key, a full key or no key must be agreed with the customer and stated on the drawing — if the two sides assume different conventions, the assembled rotor is out of tolerance by construction.

#### Dimension chain and process order

Balancing comes after every rotor part is fitted (magnets, sleeve or banding, key, fan, end rings); every part added later can change the unbalance, and after end bells, resolvers and couplings are fitted the machine still has to pass a vibration acceptance test.

Keep the correction planes close to the two bearings: that is where the unbalance forces act, so correction is most effective; planes in the middle of the rotor couple with each other and turn the job into repeated trial runs. The correction radius r sets the weight: m = U/r — 80 g·mm needs 0.8 g at r = 100 mm but 1.6 g at r = 50 mm, so a larger radius saves weight but is limited by the rotor outside diameter and the sleeve.

The balancing machine support should resemble the real thing: supporting on the rotor's own bearings is most faithful; with roller or cradle supports, stiffness and span change the reading, and the same rotor can differ by a few g·mm between machines. Temperature matters too: magnets, sleeve and core expand differently, so a rotor balanced cold can drift hot; automotive motors often require cold and hot vibration both within limits (typical values, varying with structure and customer specification), which may call for hot balancing or a hot-state compromise.

#### How the standard clauses are used

- GB/T 9239.11-2025 "Mechanical vibration — Rotor balancing — Part 11: Procedures and tolerances for rotors with rigid behaviour": the current edition, fully replacing GB/T 9239.1-2006; drawings, process documents and balancing-machine programs still citing the old number must be updated. Methods and tolerances follow it, corresponding to ISO 21940-11:2016.

- ISO 21940-11:2016 "Mechanical vibration — Rotor balancing — Part 11: Procedures and tolerances for rotors with rigid behaviour": the international counterpart, often quoted directly by export projects or foreign customers; acceptance must stay aligned with the national standard.

- IEC 60034-14 "Rotating electrical machines — Part 14: Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity": the source of the half-key convention for keyed rotors.

- GB/T 10068-2020 "Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity": machine-level vibration assessment; balancing is finally accepted on the complete machine, with limits read from tables by machine class and shaft height.

- GB/T 18488-2024 "Electric drive motor systems for electric vehicles": technical requirements and test methods for automotive drive motor systems; automotive rotor balance grades and machine vibration limits finally land on this standard and the vehicle specification, with the actual numbers in the standard text.

- GB/T 1095-2003 "Parallel keys — Keyway cross-sections": the dimensional basis for the half key and the keyway.

#### Failure modes and field criteria

- Out-of-limit unbalance: vibration rises with the square of speed, the 1× running-speed component dominates, and the phase is stable and repeatable; the criterion is a 1× vibration value above the GB/T 10068-2020 limits (read by machine class and shaft height) or a residual unbalance above the grade specified on the drawing.

- Couple unbalance dominating (a long rotor that was only statically balanced): the 1× phase at the two bearings differs by nearly 180° and the amplitude grows with the square of speed; the criterion is that both the phase difference and the amplitude match this signature and disappear after two-plane balancing.

- A balance weight coming loose or flying off: the vibration amplitude and phase jump suddenly with an abnormal noise, and at speed the weight may damage the sleeve or rub the bore; the criterion is the 1× step change plus a teardown showing a loose, fretted or broken weight and no locking feature.

- Hot-state unbalance: good when cold, with 1× clearly rising when hot; the criterion is a cold-to-hot 1× difference beyond the customer specification, or hot vibration out of limit while cold is fine.

- Balancing machine calibration drift: a batch passes "first time" on the machine yet the machines all fail vibration acceptance; the criterion is a check with a master rotor or a trial weight — if the reading error exceeds the allowance, stop and recalibrate.

- Burrs or lamination shorts from a removal hole: iron loss, temperature and losses rise after correction; the criterion is no-load loss clearly above the batch and burrs bridging laminations at the drilled hole.

#### Common variants (typology)

- Static (single-plane) balancing: disc-like, axially short rotors; rarely used for motor rotors.

- Two-plane dynamic balancing: the standard motor-rotor method, two correction planes at a fixed speed.

- Flexible-rotor balancing in several planes at several speeds: high-speed rotors crossing the first critical speed (see [[critical-speed-check]]).

- Removal, added weight, half key: three correction conventions, combinable, but the half-key convention must be agreed with the customer.

- Component, rotor-assembly, machine-level and field balancing: accuracy and cost increase in that order; field balancing is for large or already-installed rotors that cannot be removed.

- Cold-state and hot-state balancing: high-speed rotors with large thermal expansion differences need both checked.

Boundary: this card covers only quantifying unbalance, balance grades and tolerances, the choice of correction means, and the balancing step and its criteria; unbalance vibration behaviour and rating belong to [[motor-vibration]], critical speed and overspeed testing to [[critical-speed-check]] and part 9, magnet fixing and sleeves to [[magnet-retention-methods]], and balancing-machine operation to t7 process.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic projection (rotor side view): horizontal shaft axis, core-and-magnet outline in the middle, shaft ends on both sides; two dashed vertical lines are correction planes A and B, plane A carries a drilled removal hole, plane B a balance weight on the surface">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="30" y1="107" x2="370" y2="107" stroke="var(--gray-5)" stroke-width="1" stroke-dasharray="10 4 2 4"/>
    <rect x="36" y="101" width="44" height="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="320" y="101" width="44" height="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="80" y="72" width="240" height="72" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="110" y1="58" x2="110" y2="158" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="290" y1="58" x2="290" y2="158" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
    <circle cx="110" cy="96" r="5" fill="var(--surface)" stroke="var(--gray-6)" stroke-width="1.4"/>
    <rect x="283" y="63" width="14" height="9" fill="var(--orange)"/>
    <text x="36" y="52" fill="var(--text)">Plane A (drilled out)</text>
    <line x1="160" y1="56" x2="110" y2="91" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="252" y="52" fill="var(--text)">Plane B (weight)</text>
    <line x1="300" y1="56" x2="292" y2="63" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="30" y="214" font-size="12" fill="var(--text-3)">Rotor side view; dashed = planes</text>
  </g>
</svg>
```

### 一句话
The eccentricity is measured in two planes, then drilled out or counterweighted.

### 使用场景
**什么时候用**
- Planning the rotor assembly flow and the balancing step's position
- Chasing high-speed vibration or bearing life through balance records
- Weighing removal against added-weight correction

**什么时候不用**
- Vibration mechanism and rating — the vibration card
- Critical speed analysis — the critical-speed card
- Balancing machine operation details — process manuals

### 主线位置
当前: 3
标题: 拆解部件
说明: The rotor's last factory gate: eccentricity quantified and removed

1. Know the sources —— sorting, stacking, keyways, assembly offset
2. Grasp the method —— two-plane dynamic balancing: magnitude and phase
3. Keep the means —— removal (drilling) and added weight
4. Hold the criteria —— grade limit + overspeed re-check

### 容易混淆
- vs **Static balancing**：static balances one plane (disc-like parts); rotors need two-plane dynamic balancing — high length-to-diameter makes static insufficient.
- vs **Alignment**：alignment aligns two machines' axes at the coupling during installation; balancing fixes the rotor's own mass distribution at manufacture — different stages.
- vs **Vibration rating**：balancing is a production step removing the exciter; vibration rating is acceptance testing the result — cause and effect.

### 选择题
A rotor runs smoothly at low speed but vibration surges at rated high speed. The best explanation?
- A. An unbalance exists; centrifugal force scales with speed squared and reveals it
- B. A winding turn short
- C. Magnet demagnetization
- D. Too much grease
答案: A
解析: Unbalance excitation grows with the square of speed, magnifying an invisible low-speed offset; B and C do not directly create mechanical vibration, and D affects temperature and damping without the square law.

### 接下来学什么
- [[motor-vibration]] —— how unbalance vibration presents and is rated
- [[critical-speed-check]] —— high-speed rotors must also dodge critical speeds

### 来源
- ISO 21940-11:2016 Mechanical vibration — Rotor balancing — Part 11: Procedures and tolerances for rotors with rigid behaviour, ISO, 2016 (supersedes ISO 1940-1)
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure of PM synchronous motors): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 9239.11-2025 Mechanical vibration — Rotor balancing — Part 11: Procedures and tolerances for rotors with rigid behaviour (2025): fully replaces GB/T 9239.1-2006; the current national edition of methods and tolerances, corresponding to ISO 21940-11:2016.
- GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity (2020): machine-level vibration assessment and limits, the final acceptance basis for balancing.
- GB/T 18488-2024 Electric drive motor systems for electric vehicles (2024): technical requirements and test methods for automotive drive motor systems; the machine-level acceptance basis for automotive rotor balance grades.
- GB/T 1095-2003 Parallel keys — Keyway cross-sections (2003): the dimensional basis for the half key and the keyway section.
- IEC 60034-14 Rotating electrical machines — Part 14: Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity: the source of balancing keyed rotors with a half key fitted.
