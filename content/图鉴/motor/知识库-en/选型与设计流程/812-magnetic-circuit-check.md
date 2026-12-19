## 812. Magnetic Circuit Check

- id: `magnetic-circuit-check`
- 主题: `t8`

### 你可能会说

> With windings and magnets fixed, how do I know the magnetism is enough and nothing saturates? Which spots does the check actually examine?

### 是什么
The magnetic circuit check treats the magnetic path like a "circuit": flux densities at the air gap, teeth and yoke are computed point by point — no oversaturation and controlled bridge state; it is the first gate of electromagnetic feasibility, and failure loops back to windings and magnets. The reason it exists: once the magnet grade and turns are frozen on a drawing, the density margin is largely locked in, and control cannot buy it back later.

### 别名
Magnetic-circuit calculation、Flux-density check、Magnetic loading check、Saturation check

### 正文分点
#### The three flux densities
Air-gap flux density sets torque capability (torque scales with gap density and current — see [[torque-equation-psi-f-times-iq|Torque Equation]]). PM synchronous machines commonly run 0.6–0.9 T at the gap (typical design band, varying with magnet grade and gap length): below 0.6 T the magnet is underused, above 0.9 T the teeth can hardly keep a saturation margin.
Teeth saturate first (narrowest section, most concentrated flux). The lumped-path formula is B_t = B_g·τ_s/(b_t·k_Fe), where τ_s = πD/Q is the slot pitch, b_t the tooth width and k_Fe the stacking factor. Non-oriented electrical steel such as 50W470 starts to bend visibly around 1.7–1.8 T; practice therefore takes 1.75 T as the tooth ceiling (an empirical value that varies with grade) and keeps another 10% margin, i.e. designs to about 1.59 T or less.
Yoke density bounds the core size: B_y = Φ_p/(2·h_y·L·k_Fe), with Φ_p the flux per pole, h_y the yoke height and L the core length; 1.4–1.5 T is the usual ceiling. All three points must sit in a sensible band of the magnetization curve — a design "graded" by sitting on saturation has no retreat against tolerances and heating (see [[magnetization-curve|Magnetization Curve and Saturation]]).

#### The bridge account
Interior-rotor bridges are nonlinear elements: moderately saturated at rated load to preserve salience and flux isolation, yet not fully saturated in a short circuit where isolation is protection — bridge state is checked at both the rated and the worst point (see [[flux-barriers-and-bridges|Flux Barriers and Bridges]] and [[rotor-saturation|Rotor Magnetic Saturation]]).
The numbers: bridge thickness is typically 0.8–1.5 mm (typical values, varying with punching strength and magnet size), the bridge runs at 2.0–2.4 T at rated (deeply saturated, typical), and leakage is held at 5%–10% of total magnet flux (typical). Too thick means excess leakage and less torque at the same current; too thin means root cracking under centrifugal force and alternating torque — the strength criterion belongs to 818. At the worst point the magnet operating point goes to 810 for the demagnetization check; the magnetic-circuit check only has to compute the density there correctly.

#### The input footing
Compute with the measured stacking factor and annealed-state curves (see [[stacking-factor-annealing|Stacking Factor and Annealing]]). The stacking factor is typically 0.95–0.97 for coated laminations (typical); using 1.0 understates density by 3%–5%. Use the supplier's measured B-H curve, not the ideal curve printed on a grade datasheet — the grade in GB/T 2521.1-2016 guarantees loss at 1.5 T/50 Hz, not the shape of the saturation knee. An "exactly saturated" result from ideal grade values usually means "already over" on real hardware — wrong footing is the top source of distorted conclusions.

#### Outputs and the loop back
Outputs: the three densities, the saturation margin ((limit − design)/limit), and the bridge state table. The revision handles, in order: tooth width (slot change) → magnet tier → turns — each move returns to the [[turns-and-wire-sizing|Turns and Wire Sizing]] / [[magnet-selection-in-design|Magnet Selection]] loop.
Why that order: widening teeth changes only the lamination and adds no magnet cost, but it shrinks slot area and raises copper loss and temperature rise (back to the 814/816 accounts); dropping a magnet tier lowers density most directly but costs more current for the same torque and hurts efficiency; changing turns drags back-EMF and the field-weakening point the most, so it comes last.

#### Worked example: 30 kW / 8-pole three-density check
Take a 30 kW, 8-pole (p=4), 3000 r/min machine (f=p·n/60=200 Hz) with stator bore D=120 mm, core length L=90 mm, slots Q=48, tooth width b_t=3.6 mm, yoke height h_y=14 mm, stacking factor k_Fe=0.95 and air-gap density B_g=0.78 T. The dimensions and B_g are assumed for the demonstration; a real project uses its electromagnetic datasheet.
Step 1, slot pitch τ_s=πD/Q=π×120/48=7.85 mm.
Step 2, teeth: B_t=0.78×7.85/(3.6×0.95)=1.79 T — already past the 1.75 T ceiling, fail. Back-calculating for the 10% margin, b_t≥0.78×7.85/(1.59×0.95)=4.05 mm; take 4.1 mm, then B_t=0.78×7.85/(4.1×0.95)=1.57 T, pass.
Step 3, flux per pole Φ_p=B_g·(πD/(2p))·L=0.78×0.0471×0.09=3.31×10⁻³ Wb.
Step 4, yoke: B_y=3.31×10⁻³/(2×0.014×0.09×0.95)=1.38 T, under 1.5 T, pass.
Step 5, the gap value 0.78 T lies in 0.6–0.9 T, pass.
Conclusion: the original design failed only at the teeth; widening 3.6 mm to 4.1 mm passes all three. The cost is less slot area, so with the same turns the wire drops a size or the fill factor rises; copper loss and temperature rise must be recomputed in 814/816 — passing the magnetic check is only the first gate.

#### Common variants (typology)
Family options change the check differently; put them side by side:
- Surface-mounted (SPM): magnets on the rotor surface, effectively a larger gap, gap density typically 0.6–0.8 T; simple path, no bridges, the bottleneck is almost always the teeth.
- Interior (IPM): magnets buried in the rotor, gap density up to 0.8–0.9 T and reluctance torque available; the price is bridge leakage and bridge saturation to check separately, plus the worst-point demagnetization check.
- Tangential/spoke: flux concentrates inside the rotor, gap density can reach 0.9–1.0 T; yoke and bridge densities rise with it, so tooth width and yoke height both grow — otherwise the rotor side saturates first.
- Distributed vs concentrated winding: distributed windings have low MMF harmonics and a flatter tooth-density waveform; concentrated windings shorten the end turns but their sub-harmonics add higher local peaks in teeth and yoke, so the check takes the worst rotor position rather than the average.
- Integer vs fractional slot: integer-slot machines vary little tooth flux with position; fractional-slot q<1 varies more, and peaks can run 5%–10% above the same design value (typical magnitude), so margin is kept against the peak.

#### Failure modes and field criteria
- Tooth saturation: at peak torque the measured phase current runs 10%+ above the linear estimate (typical criterion) and back-EMF THD exceeds 5% (typical criterion); torque refuses to rise under load and embedded tooth thermocouples read clearly hotter than the yoke.
- Yoke saturation: no-load current and core loss rise together, no-load back-EMF comes in 3%–5% below design (typical criterion), and frame temperature runs high.
- Thin bridge: root cracks at the worst point (centrifugal force plus alternating torque), visible on teardown; excessive leakage shows as 5%+ less torque at the same current (typical criterion).
- Magnet operating point below the knee: after high temperature and high current the back-EMF falls permanently by more than 3% (typical criterion) and no-load current rises — irreversible demagnetization; the magnetic check computes the worst-point density, the margin criterion belongs to 810.
- Wrong footing: an "exactly saturated" result from the ideal grade curve shows up as no-load current 8%+ high and back-EMF about 5% low on the prototype — check the stacking factor and the measured curve before blaming the magnets.

#### How to use the standards
- GB/T 2521.1-2016 "Cold-rolled non-oriented electrical steel strip and sheet, fully processed — Part 1: Grain non-oriented steel strip and sheet": the grade encodes thickness plus loss, e.g. 50W470 is 0.50 mm and 4.70 W/kg at 1.5 T/50 Hz; it guarantees loss, not the B-H curve or the saturation knee, so the knee comes from the supplier's measured curve.
- GB/T 13560-2017 "Sintered neodymium iron boron permanent magnetic materials": defines grades and magnetic classes (e.g. the remanence and coercivity class of N45SH); the B_r and H_cj used in the check are measured values or values obtained by the standard method.
- GB/T 3217-2013 "Permanent (hard) magnetic materials — Magnetic test methods": defines how B_r, H_cb and H_cj are measured; when quoting magnetic data, say whether it is a standard measurement or a datasheet typical.
- GB/T 22669-2008 "Test methods for three-phase permanent magnet synchronous motors": at prototype stage, no-load, load and temperature-rise tests verify the magnetic calculation (no-load back-EMF, current at the same torque).
- The calculation method itself (lumped path, bridge treatment, saturation correction) is not specified by any national standard; it comes from textbooks and company design rules. Standards cover material grades, measurement methods and machine acceptance — they do not do the design check for you.

Boundary: this card covers only which spots the magnetic-circuit check verifies; the magnetization curve belongs to [[magnetization-curve]], the bridges to [[flux-barriers-and-bridges]]; structure belongs to t6, winding process to t4/t7, material grades to t7, test methods to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section (1 pole pitch) view of the stator yoke, tooth, air gap and interior rotor with magnet; stator and rotor hatching run in opposite directions">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="100" y="36" width="200" height="28" fill="var(--bg-soft)" stroke="none"/>
    <line x1="100.0" y1="48.7" x2="112.7" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="100.0" y1="61.5" x2="125.5" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="110.2" y1="64.0" x2="138.2" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="122.9" y1="64.0" x2="150.9" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="135.6" y1="64.0" x2="163.6" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="148.4" y1="64.0" x2="176.4" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="161.1" y1="64.0" x2="189.1" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="173.8" y1="64.0" x2="201.8" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="186.6" y1="64.0" x2="214.6" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="199.3" y1="64.0" x2="227.3" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="212.0" y1="64.0" x2="240.0" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="224.7" y1="64.0" x2="252.7" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="237.5" y1="64.0" x2="265.5" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="250.2" y1="64.0" x2="278.2" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="262.9" y1="64.0" x2="290.9" y2="36.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="275.6" y1="64.0" x2="300.0" y2="39.6" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="288.4" y1="64.0" x2="300.0" y2="52.4" stroke="var(--gray-4)" stroke-width="0.8"/>
    <rect x="100" y="64" width="200" height="46" fill="none" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="166" y="64" width="34" height="46" fill="var(--bg-soft)" stroke="none"/>
    <line x1="166.0" y1="76.7" x2="178.7" y2="64.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="166.0" y1="89.5" x2="191.5" y2="64.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="166.0" y1="102.2" x2="200.0" y2="68.2" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="170.9" y1="110.0" x2="200.0" y2="80.9" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="183.6" y1="110.0" x2="200.0" y2="93.6" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="196.4" y1="110.0" x2="200.0" y2="106.4" stroke="var(--gray-4)" stroke-width="0.8"/>
    <rect x="100" y="36" width="200" height="74" fill="none" stroke="var(--border)" stroke-width="2.2"/>
    <rect x="166" y="64" width="34" height="46" fill="none" stroke="var(--border)" stroke-width="2.2"/>
    <rect x="100" y="116" width="200" height="58" fill="var(--bg-soft)" stroke="none"/>
    <line x1="285.9" y1="116.0" x2="300.0" y2="130.1" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="271.7" y1="116.0" x2="300.0" y2="144.3" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="257.6" y1="116.0" x2="300.0" y2="158.4" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="243.4" y1="116.0" x2="300.0" y2="172.6" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="229.3" y1="116.0" x2="287.3" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="215.1" y1="116.0" x2="273.1" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="201.0" y1="116.0" x2="259.0" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="186.9" y1="116.0" x2="244.9" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="172.7" y1="116.0" x2="230.7" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="158.6" y1="116.0" x2="216.6" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="144.4" y1="116.0" x2="202.4" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="130.3" y1="116.0" x2="188.3" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="116.2" y1="116.0" x2="174.2" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="102.0" y1="116.0" x2="160.0" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="100.0" y1="128.1" x2="145.9" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="100.0" y1="142.3" x2="131.7" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="100.0" y1="156.4" x2="117.6" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/><line x1="100.0" y1="170.6" x2="103.4" y2="174.0" stroke="var(--gray-4)" stroke-width="0.8"/>
    <rect x="100" y="116" width="200" height="58" fill="none" stroke="var(--border)" stroke-width="2.2"/>
    <rect x="172" y="130" width="46" height="16" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.8"/>
    <line x1="176" y1="130" x2="176" y2="146" stroke="var(--brand)" stroke-width="0.8"/><line x1="183" y1="130" x2="183" y2="146" stroke="var(--brand)" stroke-width="0.8"/><line x1="190" y1="130" x2="190" y2="146" stroke="var(--brand)" stroke-width="0.8"/><line x1="197" y1="130" x2="197" y2="146" stroke="var(--brand)" stroke-width="0.8"/><line x1="204" y1="130" x2="204" y2="146" stroke="var(--brand)" stroke-width="0.8"/><line x1="211" y1="130" x2="211" y2="146" stroke="var(--brand)" stroke-width="0.8"/>
    <line x1="306" y1="52" x2="262" y2="50" stroke="var(--gray-5)" stroke-width="1"/>
    <text x="310" y="55" font-size="13" fill="var(--text)">Yoke</text>
    <line x1="306" y1="84" x2="196" y2="92" stroke="var(--gray-5)" stroke-width="1"/>
    <text x="310" y="87" font-size="13" fill="var(--text)">Tooth</text>
    <line x1="306" y1="110" x2="252" y2="113" stroke="var(--gray-5)" stroke-width="1"/>
    <text x="310" y="113" font-size="13" fill="var(--text)">Air gap</text>
    <line x1="306" y1="136" x2="214" y2="138" stroke="var(--gray-5)" stroke-width="1"/>
    <text x="310" y="139" font-size="13" fill="var(--text)">Magnet</text>
    <line x1="306" y1="160" x2="266" y2="158" stroke="var(--gray-5)" stroke-width="1"/>
    <text x="310" y="163" font-size="13" fill="var(--text)">Rotor</text>
    <text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Cross-section (1 pole pitch): yoke–tooth–gap–magnet–rotor</text>
  </g>
</svg>
```

### 一句话
Flux crosses yoke, tooth and air gap; the tooth saturates first.

### 使用场景
**什么时候用**
- First round of computation once winding and magnet initials are set
- Recomputation after material or slot changes
- Chasing "torque collapses under load" symptoms back to saturation

**什么时候不用**
- Magnetization-curve mechanics — see [[magnetization-curve|Magnetization Curve and Saturation]]
- Bridge structure itself — see [[flux-barriers-and-bridges|Flux Barriers and Bridges]]
- The worked example — see [[case-b-em-thermal-mechanical|Case B]]

### 主线位置
当前: 4
标题: Learn the design
说明: First gate of the check chain: if the magnetics fail, thermal and mechanical work is wasted

1. Fix the footing —— measured k and annealed curves
2. Check three densities —— gap / tooth / yoke
3. Check bridge state —— rated and worst points
4. Loop revisions —— tooth width / magnet / turns in order

### 容易混淆
- vs **Field simulation**：the magnetic check is fast engineering calculation (lumped-path); simulation resolves the field distribution — design iterates on lumped paths and confirms with simulation; complementary.
- vs **Magnetic vs electric loading**：this check covers the "magnetic side" only; electric loading (current density) belongs to thermal/winding checks — separate accounts.
- vs **"Higher saturation is better"**：saturation level is not a performance metric — sitting on it leaves zero resistance to disturbances.

### 选择题
The check shows tooth flux density pinned at the saturation ceiling. The sensible first revision?
- A. Switch to the highest magnet grade immediately
- B. Widen the teeth (slot/slot-count change) to restore saturation margin
- C. Jump one frame size
- D. Cut slots until unwindable
答案: B
解析: Tooth saturation comes from concentrated flux and insufficient tooth width; widening teeth is the most direct fix. A higher magnet grade worsens saturation (A is backwards), a frame jump is the last resort (C), and D destroys winding feasibility.

### 接下来学什么
- [[loss-efficiency-design]] —— magnetics passed, now the loss budget
- [[thermal-check-design]] —— gate two of the chain

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 3 §3.1-3.2 "Fundamentals of Magnetic-Circuit Calculation": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2521.1-2016 《全工艺冷轧电工钢 第1部分：晶粒无取向钢带（片）》 (Cold-rolled non-oriented electrical steel strip and sheet — Part 1: Grain non-oriented steel strip and sheet): 2016-06-14 published, 2017-05-01 implemented
- GB/T 13560-2017 《烧结钕铁硼永磁材料》 (Sintered neodymium iron boron permanent magnetic materials): 2017-10-14 published, 2018-05-01 implemented
- GB/T 3217-2013 《永磁（硬磁）材料 磁性试验方法》 (Permanent (hard) magnetic materials — Magnetic test methods)
- GB/T 22669-2008 《三相永磁同步电动机试验方法》 (Test methods for three-phase permanent magnet synchronous motors): 2008-12-31 published, 2009-11-01 implemented
