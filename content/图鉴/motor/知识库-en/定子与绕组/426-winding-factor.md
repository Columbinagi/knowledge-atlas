## 426. Winding Factor

- id: `winding-factor`
- 主题: `t4`

### 你可能会说

> The design report says kw = 0.94 and calls it "the winding's discount" — what exactly is being discounted, and who sets it?

### 是什么
The winding factor kw is how much of the fundamental field the winding actually harvests: coils spread across slots and pitch shorter than full make each side's voltage land at slightly different phases, so the vector sum is smaller than the algebraic one — kw = distribution factor × pitch factor, typically in the mid-nineties percent.

### 别名
Winding utilization factor、Fundamental winding factor、kw、Combined distribution-pitch factor

### 正文分点
#### Why the discount exists
The ideal winding stands all conductors in one place with both coil sides facing the pole centers — every voltage in phase. A real winding spreads over q slots (each a slot-pitch apart in phase) and may run short pitch (two sides' voltages less than 180° apart) — vector summation falls below algebraic. That is the whole origin of the discount.

First, clear up a common misconception: kw is not efficiency, and not a loss coefficient. It neither heats nor consumes power; it only answers "with the same flux and the same turns, how much voltage can be stacked up" — what is discounted is the vector sum of voltages, while the copper and the iron are all still there. A low-kw winding is therefore not "inefficient"; it is "the same output needs more copper or a longer core". The price of kw is finally paid in current compensation, which shows up as temperature rise — that path is in the failure section.

Strictly, the fundamental has a third term: the skew factor ksk. With a skewed stator or rotor, the voltage induced in one conductor shifts continuously in phase along the axis, and integrating along the length discounts it once more; small and medium machines often use no skew or rotor skew only, so engineering estimates take ksk = 1, but high-speed low-noise designs with skew must multiply it in (kw = kd × kp × ksk).

#### Reading the formula
kw = kd × kp (distribution times pitch; rigorous treatment adds tooth-harmonic terms). kd owns the spreading stagger (see [[distribution-factor|Distribution Factor]]), kp owns the pitch shortfall (see [[pitch-factor|Pitch Factor]]). Both are below one, so kw typically lands between 0.85 and 0.96.

Both factors have closed forms: kd = sin(qγ/2) / [q·sin(γ/2)], where γ = p×360°/Z is the electrical angle between adjacent slots (p pole pairs, Z total slots); kp = sin(ν × coil-pitch electrical angle / 2), which for the fundamental with 5/6 short pitch is sin(150°/2) = sin75° ≈ 0.966. The general form is kwν = kdν × kpν × kskν — the subscript ν cannot be dropped: each harmonic order has its own set, and the fundamental set cannot be carried over to the 5th and 7th.

Remember the validity boundary of the closed form: the kd above holds only for integer-slot, 60° phase-belt windings (q an integer). With fractional q (fractional-slot windings, concentrated windings) the coil voltage vectors do not sit on a regular polygon; kw must be obtained by adding vectors one by one on the slot-EMF star diagram, and no single formula applies (method at the end of [[distribution-factor]]). Also, kdν can be negative — the sign only means that harmonic order is reversed as a whole; take the magnitude when comparing sizes.

#### Where the discount multiplies in
kw converts physical turns into effective turns: N-eff = N × kw. It then rides into every electromagnetic quantity — flux linkage ψf, back-EMF, torque per ampere all scale with effective turns. In proposal comparisons a 3% kw edge means 3% more voltage and torque from the same copper — why this is a core design parameter.

Work a concrete example to bring the discount from formula to number: 48 slots, 8 poles, q = 48/(8×3) = 2, slot angle γ = 4×360°/48 = 30°; choose 5/6 short pitch (coil pitch 150° electrical). kd = sin(2×30°/2) / [2×sin(30°/2)] = sin30°/(2×sin15°) ≈ 0.966; kp = sin(150°/2) = sin75° ≈ 0.966; kw ≈ 0.933. With N = 40 series turns per phase, flux per pole Φ = 0.008 Wb and f = 100 Hz, the induced EMF per phase E = 4.44 f N kw Φ ≈ 4.44×100×40×0.933×0.008 ≈ 132.6 V; estimating with full pitch kw = 0.966 gives about 137.2 V for the same turns. The 4.6 V gap, about 3.4%, is the real magnitude of a one-digit kw error on a prototype: back-EMF runs low, so at constant supply voltage the current must rise, copper loss grows with current squared, and temperature rise follows.

One more caution: N-eff = N × kw holds for the fundamental only. Use it for fundamental back-EMF and torque; for harmonic losses and tooth harmonics, switch to the matching kwν, or the harmonic content will be underestimated (see [[harmonics-and-winding-design]]).

#### One chain of three cards
This card gives the map: kw = kd × kp; the next two unpack kd and kp separately, and [[harmonics-and-winding-design|Harmonics and Winding Design]] shows how the discount conveniently filters harmonics — four cards, one chain, read in order.

#### Family comparison and typical values (typology)
kw is not a constant one may casually take as 0.95; it is fixed by three things — slots per pole per phase q, coil pitch, and skew. The values below are computed from the closed-form formulas for integer-slot 60° phase-belt windings (calculated values, not standard limits):
- Integer slot q=2, full pitch: kd 0.966 / kp 1.000 / kw 0.966
- Integer slot q=2, 5/6 short pitch: kd 0.966 / kp 0.966 / kw 0.933
- Integer slot q=3, 5/6 short pitch: kd 0.960 / kp 0.966 / kw 0.927
- Integer slot q=4, 5/6 short pitch: kd 0.958 / kp 0.966 / kw 0.925
- 12-slot 8-pole concentrated winding: kd 1.000 / kp 0.866 / kw 0.866
- Fractional-slot windings (incl. concentrated): kd and kp from the star diagram; kw commonly 0.866–0.95 (typical)

Three things to read from the list:
- The distribution discount is gentle on the fundamental. Going from q = 2 to q = 4 drops kd only from 0.966 to 0.958; for a 60° phase belt, however large q grows, kd cannot pass the limit 3/π ≈ 0.955. Adding q to raise kw is futile; adding q buys harmonic suppression and smoother torque instead (see [[distribution-factor]]).
- Short pitch is the sharper knife. 5/6 short pitch cuts kp to 0.966, about 3% of turns utilization, in exchange for strongly weakened 5th and 7th harmonics (see [[pitch-factor]] and [[harmonics-and-winding-design]]). A full-pitch winding has the highest kw but the dirtiest harmonics.
- The concentrated winding looks the simplest but has kw of only 0.866 (12 slots, 8 poles: kd = 1, kp = sin60°), 7 points below the integer-slot family — the same flux needs 7% more turns or a longer core. What it buys back is very short ends, high slot fill and simple processing (end-turn typology in [[end-turns-and-forming]]); that trade is often worth it at high frequency and short axial length.

Fractional-slot windings (q a fraction) have no closed-form kd; kw must be summed vector by vector on the slot-EMF star diagram. For the same slot/pole combination, double-layer versus single-layer and different pitches all change kw. At selection time one compares not a single number but a set: "kw + harmonic spectrum + end-turn length".

#### Failure and field criteria
Once kw is wrong at the design stage the whole electromagnetic chain goes wrong, and the symptoms all disguise themselves as something else:
- kw overstated (designed at 0.95, actually 0.90): back-EMF at the same turns runs about 5% low; under constant supply voltage or field weakening the current rises, copper loss grows about 10% with the square, and temperature rise may cross the GB/T 755-2025 limits (resistance method: Class B 80 K, Class F 105 K, Class H 125 K). Criterion: when measured no-load back-EMF deviates from the calculation by more than 5%, check kw and series turns first — do not suspect the magnet grade yet (±5% is an example threshold, set by the project's tolerance).
- kw understated (especially when a fractional-slot winding is treated with the integer-slot formula): back-EMF runs high, field-weakening current grows, high-speed efficiency drops; adding turns to reach the voltage then lengthens the ends, raises leakage reactance and grows the axial size (ends and dimension chain in [[end-turns-and-forming]]).
- Counting harmonics with the fundamental kw only: harmonic content is underestimated, torque ripple and iron loss run high, and vibration noise peaks at tooth-harmonic frequencies; the criterion is the distortion factor of the no-load line voltage and the tooth-harmonic peak in the vibration spectrum (harmonics in [[harmonics-and-winding-design]]).
- Treating kw as efficiency: judging machine efficiency by kw yields the opposite conclusion — a low kw only means low copper utilization; efficiency also depends on how copper loss, iron loss and mechanical loss split.

Field order of judgement: first measure DC resistance and no-load back-EMF (methods per GB/T 1029-2021 or GB/T 1032-2023), convert the measured back-EMF into kw and compare with the design; then run the temperature rise per GB/T 755-2025; finally tear down and look for rubbed enamel and loose binding at the ends (troubleshooting path in [[winding-failure-modes]]). The three steps are electrical, thermal, mechanical; reverse the order and a kw problem gets misdiagnosed as a magnet or process problem.

#### How to use the standard clauses and handbooks
- GB/T 2900.25-2008 "Electrotechnical Terminology: Rotating Electrical Machines" unifies the terms winding, pitch, pole pitch and distributed winding — align the full name and symbol of kw with it when writing reports and checking drawings; it sets no value for kw, so do not use it as a pass line.
- GB/T 1029-2021 "Test methods for three-phase synchronous machines" and GB/T 1032-2023 "Test methods for three-phase induction motors" give the methods for no-load characteristics, winding DC resistance and temperature rise — kw can only be verified through "measured back-EMF vs calculation", with the test procedure following these two.
- GB/T 755-2025 "Rotating electrical machines — Rating and performance" gives the temperature-rise limits — a kw deviation finally settles on whether the temperature rise crosses them (resistance method: Class B 80 K, Class F 105 K, Class H 125 K).
- No public national standard setting a value or lower bound for the winding factor was found; 0.85–0.96 is the common engineering range in textbooks and handbooks, and the actual scheme follows the electromagnetic design report. The numbers 0.966, 0.933, 0.866 here are computed from the closed forms; the derivation is in Electrical Machinery, 5th ed., Sec. 4.4, and PM machine usage in Theory and Design of Modern Permanent Magnet Machines, Ch. 6 (editions listed in the Sources section).

Boundary: this card gives only the overall map of kw, the entry points to the formulas, and where the discount multiplies in. The derivation of the distribution discount kd belongs to [[distribution-factor]], the pitch discount kp to [[pitch-factor]], and harmonic filtering by the discount to [[harmonics-and-winding-design]]; the methods and standard basis for verifying kw (no-load back-EMF and temperature-rise tests) belong to the test volume.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Phasor diagram (vector-sum diagram, chart view): why the winding factor is below one — on the left four in-phase voltages add head to tail and the total equals the sum of the four; on the right four voltages are staggered by one slot angle, so the head-to-tail chain ends closer to its start, and the shortened ratio is the winding factor">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="200" y1="16" x2="200" y2="206" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="110" y1="150" x2="110" y2="121" stroke="var(--brand)" stroke-width="2"/>
    <line x1="110" y1="119" x2="110" y2="90" stroke="var(--brand)" stroke-width="2"/>
    <line x1="110" y1="88" x2="110" y2="59" stroke="var(--brand)" stroke-width="2"/>
    <line x1="110" y1="57" x2="110" y2="30" stroke="var(--brand)" stroke-width="2"/>
    <path d="M110 26 L106 34 L114 34 Z" fill="var(--brand)"/>
    <circle cx="110" cy="150" r="2.5" fill="var(--text-3)"/>
    <line x1="250.0" y1="150.0" x2="238.5" y2="122.3" stroke="var(--brand)" stroke-width="2"/>
    <line x1="238.5" y1="122.3" x2="239.8" y2="92.3" stroke="var(--brand)" stroke-width="2"/>
    <line x1="239.8" y1="92.3" x2="253.7" y2="65.7" stroke="var(--brand)" stroke-width="2"/>
    <line x1="253.7" y1="65.7" x2="277.5" y2="47.4" stroke="var(--brand)" stroke-width="2"/>
    <path d="M 277.5 47.4 L 273.6 55.5 L 268.7 49.1 Z" fill="var(--brand)"/>
    <circle cx="250" cy="150" r="2.5" fill="var(--text-3)"/>
    <line x1="250" y1="150" x2="277.5" y2="47.4" stroke="var(--orange)" stroke-width="2.5"/>
    <text x="8" y="26" fill="var(--text)">In phase</text>
    <text x="8" y="44" font-size="12" fill="var(--text-2)">Sum = 4 phasors</text>
    <text x="310" y="26" fill="var(--text)">Staggered</text>
    <text x="288" y="44" font-size="12" fill="var(--text-2)">Sum &lt; 4</text>
    <text x="286" y="108" fill="var(--text)">Resultant</text>
    <line x1="286" y1="104" x2="268" y2="83" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="196" text-anchor="middle" font-size="12" fill="var(--text-2)">Phasor diagram: kw = kd x kp, about 0.85 to 0.96</text>
  </g>
</svg>
```

### 一句话
In phase, full sum; staggered, discounted: that is kw

### 演示注解

Figure note: chart view — head-to-tail sum length for in-phase vs staggered voltages.

### 使用场景
**什么时候用**
- Comparing two winding proposals: quantifying whose turns work harder
- Landing ψf and back-EMF calculations on effective turns
- Reviewing winding changes (new q, new pitch) and their output impact

**什么时候不用**
- The distribution discount alone — the distribution-factor card
- The short-pitch discount alone — the pitch-factor card
- Harmonics rather than the fundamental — the harmonics card

### 主线位置
当前: 3
标题: 拆解部件
说明: The master gate of the three winding-calculation cards: kw turns geometry into output

1. Grasp the origin —— spreading and short pitch sum voltages out of phase
2. Keep the formula —— kw = kd × kp, typically 0.85–0.96
3. See where it multiplies —— physical turns become effective, everything discounts
4. Enter the parts —— the next two cards unpack kd and kp

### 容易混淆
- vs **Slot fill**：fill counts how much copper fits (geometry/process), kw counts how hard the copper works (electromagnetics) — unrelated coefficients.
- vs **Power factor**：power factor is about voltage-current phase at the supply; kw is internal winding geometry — both below one, different origins.
- vs **kd and kp**：kw is their product and the umbrella name; kd owns spreading, kp owns pitch — each computed on its own card.

### 选择题
Two proposals with equal turns: A has kw=0.90, B has kw=0.95. With the same current and magnetic circuit, how much more torque does B deliver, roughly?
- A. About 5%
- B. About 10%
- C. Exactly the same
- D. Cannot be judged
答案: A
解析: Effective turns = physical turns × kw, and torque scales with effective turns: 0.95/0.90 ≈ 1.056, about 5–6% more.

### 接下来学什么
- [[distribution-factor]] —— discount one: computing the spreading stagger
- [[pitch-factor]] —— discount two: computing the pitch shortfall

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.4 "Induced EMF of AC windings in a sinusoidally distributed air-gap field": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. 1997 (2016 reprint), Ch. 6 on the winding factor: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 2900.25-2008 Electrotechnical Terminology: Rotating Electrical Machines: Standardization Administration of China, 2008 (terms of winding, pitch, pole pitch, distributed winding)
- GB/T 1029-2021 Test methods for three-phase synchronous machines: State Administration for Market Regulation, Standardization Administration of China, 2021 (no-load characteristic, winding DC resistance and temperature-rise test methods)
- GB/T 755-2025 Rotating electrical machines — Rating and performance: State Administration for Market Regulation, Standardization Administration of China, 2025 (published 2025-08-01, effective 2026-02-01; resistance-method temperature-rise limits Class B 80 K, Class F 105 K, Class H 125 K)
