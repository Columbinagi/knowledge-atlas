## 206. Flux Density and Permeability

- id: `flux-density-and-permeability`
- 主题: `t2`

### 你可能会说

> Electromagnetic cards keep jumping between B, H and μ — which is which, and which of them is the "gap flux density 0.8 T" printed on design sheets?

### 是什么
Take the same coil, first around an iron core and then out in the air, and pass the same current: the field lines crowd together in the iron and thin out in the air. The coil is the same, the current is the same, and the only difference is the material the flux travels through. Split that observation into three quantities: flux density says "how tightly the lines crowd", field intensity is "the push from current", and permeability is "how many times a material amplifies that push into density". This card's job is to nail down each quantity's unit, typical magnitude and conversion — every number on later electromagnetic cards has to trace back to some H and some material's μ.

Analogy: think of this amplification as a magnifying glass — the same field intensity passes through the material and the flux density comes out larger. Where the analogy fails: a magnifier has a fixed power, but permeability changes with field intensity — once the density is high the material saturates and the amplification drops by itself.

### 别名
Flux density、The B-H-μ trio、Magnetic induction、Gap flux density

### 正文分点

#### Move the coil around first
Same coil, same current: lines are dense in iron and sparse in air. So "how dense the flux is" depends not only on the current but on the material the flux travels through. The three quantities below simply unpack that observation.

#### B: how dense the flux is
Flux density B, in tesla (T), means "how much flux passes each square metre" — 1 T is 1 weber per square metre. Motor teeth run at roughly 1.5 to 1.8 T and the gap at a few tenths of a tesla; beyond the material's limit it saturates, the core heats and efficiency falls. Nameplates never print it, yet every design sheet contains it. That unit relation is written in GB/T 3102.5-1993, Quantities and units of electricity and magnetism: 1 T = 1 Wb/m²; keep symbols and units aligned with it on reports and design sheets.

#### H: the push set by current
Field intensity H, in amperes per metre (A/m), means "how many ampere-turns each metre of this segment carries". It follows directly from current and turns, defined in [[ampere-law-and-mmf|Ampere's Law and MMF]]. H is the "pushing" quantity; B is the result, "how far the road was pushed open". The unit ampere per metre is literally ampere-turns divided by metres, so H depends only on current, turns and path length, never on the material — the material only decides how much B a given H buys.

#### μ: the material turns H into B
Permeability μ, in henries per metre (H/m), means "for the same H, how many times this material raises B", written B = μ × H. The vacuum permeability μ0 is a constant, 4π×10⁻⁷ H/m (about 1.257×10⁻⁶ H/m); a material's multiple of it is the relative permeability μr, dimensionless. Silicon steel reaches μr of thousands below saturation and collapses toward 1 afterwards — that behavior belongs to [[magnetization-curve|Magnetization Curve and Saturation]]. Two magnitudes to hold first: unsaturated silicon steel has μr typically 2000–8000, air has μr = 1, a gap of more than three orders of magnitude.

#### How it runs in a motor
The design chain is one line: N·I → H → B = μH → gap flux density → torque potential. In the gap μ ≈ μ0, so gap density comes almost entirely from N·I and gap length; in iron μ is huge and flux travels "cheaply". B is the axis shared by every later electromagnetic card. Typical design points (chosen values, not standard limits): gap 0.7–1.0 T, teeth 1.5–1.8 T, yoke 1.2–1.5 T. Non-oriented silicon steel saturates around 2.0 T, so once a tooth is pushed above 1.9 T the magnetizing current climbs steeply — the three values are chosen as a set and cannot be raised one at a time.

#### Units and dimensions of the three quantities
Align units before writing a card, reading a drawing or filling a design sheet; it is the cheapest error-proofing there is. Per GB/T 3102.5-1993, Quantities and units of electricity and magnetism (adopted from ISO 31-5:1992): flux density is in tesla (T), 1 T = 1 Wb/m²; field intensity in amperes per metre (A/m); permeability in henries per metre (H/m). The units are self-consistent too: T = (H/m)·(A/m). Relative permeability μr is the ratio of μ to μ0, dimensionless — write "μr = 5000", never "5000 H/m", the most common slip on edited design sheets. Terminology follows GB/T 2900.25-2008, Electrotechnical terminology — Rotating electrical machines (identical to IEC 60050-411:1996): B is flux density (formerly magnetic induction), H is magnetic field intensity.

#### Same H, two materials: work it out
Put numbers in and the division of labour becomes obvious. Take H = 100 A/m on some segment (a common low-excitation magnitude, not a design limit): in unsaturated iron with μr = 5000, B = μ0·μr·H = 1.257×10⁻⁶ × 5000 × 100 ≈ 0.63 T; the same H in air (μr = 1) gives B = 1.257×10⁻⁶ × 100 ≈ 1.26×10⁻⁴ T, i.e. 0.13 mT. Same push, and the density in iron is 5000 times that in air — that multiple is exactly what "dense lines in iron" means. Run it backwards: to hold 1 T across a 1 mm gap, the gap needs H = B/μ0 = 7.96×10⁵ A/m, so the magnetomotive force is F = H·l = 7.96×10⁵ × 0.001 ≈ 796 A, roughly 800 ampere-turns. Almost all of those 800 ampere-turns are spent on 1 mm of air, while the iron segment's share is negligible because its μ is large — that is the root of "the gap eats most of the MMF" in a magnetic circuit.

#### Magnetic polarization J: standard-table B vs design-sheet B
One layer further down: the B in a material standard's table and the B on a design sheet are strictly speaking different quantities. Inside iron, B = μ0·H + J, where J is the magnetic polarization (also in tesla), the part the material itself is magnetized to; μ0·H is the part that exists even in vacuum. In engineering iron J dominates: at H = 5000 A/m, μ0·H ≈ 6.3 mT while J is about 1.7 T, a difference below 0.4 percent, which is why both are casually called "flux density". The measurement convention still has to be kept apart: GB/T 3655-2022, Methods of measurement of the magnetic properties of electrical steel strip and sheet by means of an Epstein frame, measures at a given peak magnetic polarization (or peak field intensity), a given frequency and a sinusoidal induced voltage; the B50 in the GB/T 2521.1-2016 grade table by definition means the magnetic polarization at H = 5000 A/m (the symbol stays B; the exact definition follows the standard text), while "tooth flux density 1.6 T" on a design sheet means flux density. Mixing the numbers is harmless; mixing them up in a report or against a standard is not.

#### Failure modes and field criteria
There is no "broken part" at this layer; failure means the magnetic circuit drifts off its design point, and the observable consequences are magnetizing current, loss and temperature rise.
- No-load current turns nonlinear: measure I0 at several voltages in a no-load test (method in GB/T 1032-2023, Test methods for three-phase asynchronous motors; the voltage steps follow the standard text). On a healthy circuit I0 is roughly linear in U; if a further 10 percent of voltage brings more than 30 percent more I0, the operating point has passed the knee of the magnetization curve and μ has collapsed. This is a rule of thumb, not a standard limit.
- Loss and temperature rise climb together: as density rises, iron loss grows roughly with the square of B (typical exponent 1.6–2.4 depending on grade and frequency), so no-load loss leaves spec first; judge the temperature ceiling against the thermal classes of GB/T 11021-2014, Electrical insulation — Thermal classification (F class 155 °C, H class 180 °C as class temperatures), then keep margin.
- Local hot spot with normal I0: an infrared scan finds one core section a distinct step hotter than its neighbours, usually from a burr short between laminations or an over-high design density there. No-load current may look normal and only loss and temperature are off — so "I0 is normal" does not prove the magnetic circuit is fine.

#### How to use the standard clauses
Use standards as four lines of reference, not as a table of limits.
1. Terminology and units: GB/T 2900.25-2008 fixes the names, GB/T 3102.5-1993 the units and symbols.
2. Material data: GB/T 3655-2022 (power frequency, Epstein frame, up to 400 Hz) and GB/T 10129-2019 (400 Hz–10 kHz, medium frequency) prescribe how magnetic properties are measured; both require (23±5) °C ambient and demagnetization before the test, and a curve measured outside those conditions cannot go straight into a design.
3. Machine verification: the no-load test of GB/T 1032-2023 yields field-measurable I0 and no-load loss, from which the operating point can be inferred.
4. There is no national "flux density ceiling": how high B goes is a design choice set by the material's magnetization curve, iron loss and temperature rise together. Any claim that "the standard forbids tooth density above some value" is false — standards govern measurement and terminology, not design points.

#### Common variants (typology)
Set the sibling quantities side by side and the boundaries clear up:
- Flux density B (T, = Wb/m²): how tightly flux crowds at a point — a point quantity; every "density" on a design sheet is this.
- Flux Φ (Wb): the total through a surface — a surface quantity; B times area gives Φ, a boundary covered by [[magnetic-field-basics|Magnetic Field Basics]].
- Magnetic polarization J (T): the material's own magnetized part, B = μ0·H + J; material standard tables usually quote it.
- Field intensity H (A/m): the push from current, fixed by N·I and path length, independent of material.
- Absolute permeability μ (H/m) versus relative permeability μr (dimensionless): μ = μ0·μr; μr is a pure multiple.
- Soft magnetic material versus air: unsaturated silicon steel has μr typically 2000–8000, air has μr = 1, more than three orders apart — this is why a motor can keep flux "inside" iron; the material side unfolds in [[ferromagnetic-materials|Ferromagnetic Materials]].

Boundary: this card only covers units, dimensions, magnitudes and the conversion B = μH for B, H and μ; field-line pictures and the point/surface distinction between B and Φ belong to [[magnetic-field-basics]], the derivation from N·I to H to [[ampere-law-and-mmf]], the full fall of μ with H to [[magnetization-curve]], why iron's μ is large and how soft and hard magnetic materials split to [[ferromagnetic-materials]], segment-by-segment circuit calculation to [[magnetic-circuit-concept]], and hysteresis and eddy-current loss to [[hysteresis-loss]] and [[eddy-current-loss]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow diagram: magnetomotive force N·I gives field intensity H (e.g. H=100 A/m); the same H through iron (μr≈5000) gives B≈0.63 T and through air (μr=1) gives B≈0.13 mT, governed by B=μH">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <text x="200" y="16" text-anchor="middle" fill="var(--brand)">B = μH</text>
    <rect x="120" y="26" width="160" height="44" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/>
    <text x="200" y="54" text-anchor="middle" fill="var(--text)">N·I (ampere-turns)</text>
    <line x1="200" y1="70" x2="200" y2="84" stroke="var(--text-3)" stroke-width="1.6"/>
    <polygon points="195,82 205,82 200,90" fill="var(--text-3)"/>
    <rect x="120" y="90" width="160" height="56" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/>
    <text x="200" y="114" text-anchor="middle" fill="var(--text)">H = N·I/l</text>
    <text x="200" y="136" text-anchor="middle" fill="var(--text-2)">e.g. H = 100 A/m</text>
    <line x1="200" y1="146" x2="200" y2="158" stroke="var(--text-3)" stroke-width="1.6"/>
    <line x1="95" y1="158" x2="305" y2="158" stroke="var(--text-3)" stroke-width="1.6"/>
    <line x1="95" y1="158" x2="95" y2="168" stroke="var(--text-3)" stroke-width="1.6"/>
    <polygon points="90,166 100,166 95,173" fill="var(--text-3)"/>
    <line x1="305" y1="158" x2="305" y2="168" stroke="var(--text-3)" stroke-width="1.6"/>
    <polygon points="300,166 310,166 305,173" fill="var(--text-3)"/>
    <rect x="20" y="174" width="150" height="50" rx="4" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/>
    <text x="95" y="196" text-anchor="middle" fill="var(--text)">Iron core μr≈5000</text>
    <text x="95" y="214" text-anchor="middle" fill="var(--brand)">B≈0.63 T</text>
    <rect x="230" y="174" width="150" height="50" rx="4" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/>
    <text x="305" y="196" text-anchor="middle" fill="var(--text)">Air μr=1</text>
    <text x="305" y="214" text-anchor="middle" fill="var(--brand)">B≈0.13 mT</text>
  </g>
</svg>
```

### 一句话
Iron: dense lines, large B. Air: sparse lines, small B. B = μ×H.

### 使用场景
**什么时候用**
- Aligning concepts when design sheets say "tooth 1.6 T" or "gap 0.8 T"
- Estimating gap density from N·I and checking core saturation
- Preparing vocabulary before magnetization curves and hysteresis/eddy losses

**什么时候不用**
- Pure circuit problems — B, H, μ do not apply to circuit analysis
- The B-H relation inside permanent magnets — that follows the demagnetization curve, see t5
- Transient field problems — the design chain speaks of steady-state points

### 主线位置
当前: 2
标题: Grasp the principles
说明: Fourth card: N·I, H, B and μ string into one design chain that every later card shares

1. Separate B and H —— result versus driver, never mixed
2. Meet μ —— the material's gain, iron thousands of times air
3. Thread the chain —— N·I → H → B → gap density
4. Fit the motor —— tooth, yoke and gap densities each checked

### 容易混淆
- vs **Flux**：flux is the total (weber), B the density (tesla); B times area gives flux.
- vs **"Magnetic induction" (older name)**：the old textbook name for B; the same quantity, just a different label.
- vs **H versus electric field intensity E**：similar names, different dimensions — H for magnetic fields, E for electric; do not cross them as a beginner.

### 选择题
In the same core coil, doubling the current doubles H, yet measured B rises only about 5 percent — the most likely explanation?
- A. Measurement error
- B. The core is near saturation: μ falls sharply as H grows, and B barely follows
- C. The turn count changed
- D. μ0 changed
答案: B
解析: B = μH holds only while μ is stable; past the magnetization curve's knee μ collapses, so larger H yields only a slowly rising B — the signature of saturation.

### 接下来学什么
- [[magnetization-curve]] —— see B's full journey against H and the knee point
- [[ferromagnetic-materials]] —— why iron's μ is huge and why steel adds silicon
- [[magnetic-circuit-concept]] —— where B sits in the magnetic circuit and acts

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 6 "Magnetic Media": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 3102.5-1993《电学和磁学的量和单位》Quantities and Units of Electricity and Magnetism：国家技术监督局，1993（equivalent to ISO 31-5:1992）
- GB/T 2900.25-2008《电工术语 旋转电机》Electrotechnical Terminology — Rotating Electrical Machines：国家质量监督检验检疫总局、国家标准化管理委员会，2008（identical to IEC 60050-411:1996）
- GB/T 3655-2022《用爱泼斯坦方圈测量电工钢带(片)磁性能的方法》Methods of Measurement of the Magnetic Properties of Electrical Steel Strip and Sheet by Means of an Epstein Frame：国家市场监督管理总局、国家标准化管理委员会，2022
- GB/T 10129-2019《电工钢带(片)中频磁性能测量方法》Methods of Measurement of the Magnetic Properties of Electrical Steel Strip and Sheet at Medium Frequencies：国家市场监督管理总局、国家标准化管理委员会，2019
- GB/T 2521.1-2016《全工艺冷轧电工钢 第1部分：晶粒无取向钢带（片）》Fully-Processed Cold-Rolled Electrical Steel — Part 1: Non-Oriented Steel Strip (Sheet)：国家质量监督检验检疫总局、国家标准化管理委员会，2016
- GB/T 1032-2023《三相异步电动机试验方法》Test Methods for Three-Phase Asynchronous Motors：国家市场监督管理总局、国家标准化管理委员会，2023
- GB/T 11021-2014《电气绝缘 耐热性和表示方法》Electrical Insulation — Thermal Classification and Designation：国家质量监督检验检疫总局、国家标准化管理委员会，2014
