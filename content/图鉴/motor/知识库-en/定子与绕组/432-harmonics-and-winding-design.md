## 432. Harmonics and Winding Design

- id: `harmonics-and-winding-design`
- 主题: `t4`

### 你可能会说

> q, pitch, distribution, skew — are they all aimed at "harmonics"? What exactly are harmonics in winding design, and how do they get pressed down layer by layer?

### 是什么
Harmonics are the components of MMF and back-EMF that deviate from a pure sine; winding design suppresses them with its own three tools — distribution, short pitch and skew — conceding a little fundamental while cutting low-order harmonics by large factors.

### 别名
Harmonic suppression、Winding filtering、Low-order harmonic reduction、MMF harmonics

### 正文分点
#### Where harmonics come from
Three sources: the pole field itself is not a pure sine (magnet shape, saturation and slotting all add roughness); the winding's discrete distribution (its MMF is a staircase, not a smooth sine); and current harmonics from supply and control (the control side belongs to part 4). This card handles only what the winding can fight.

#### The winding's three weapons
Distribution (q slots staggered in phase — [[distribution-factor|Distribution Factor]]): attenuates the ν-th harmonic by kdν. Short pitch (the shortfall magnified ν times — [[pitch-factor|Pitch Factor]]): heavily fines target harmonics via kpν. Skewed slots or poles (a twist of about one slot pitch along the axis): averages tooth ripple over the length, at the price of a fundamental discount (see [[rotor-skew-and-segmentation|Rotor Skew and Segmentation]]).

#### Tooth harmonics are the stubborn ones
Their order is set by the slot count (of the 2mq·k±1 family), and distribution and short pitch nearly fail against them — they share the winding factor with the fundamental. The answer is to change tracks: fractional-slot pairings break their tidy ranks, skew averages their spatial period, and slot-opening and pole-arc shaping weakens their source (pairing selection in [[slot-pole-combination|Slot-Pole Combination]]).

#### The kwν spectrum, term by term
For a 48-slot 8-pole machine with q=2 and 5/6 pitch (30° electrical slot pitch), computed values: fundamental kd1≈0.966, kp1≈0.966, kw1≈0.933; 5th kd5≈0.259, kp5≈0.259, kw5≈0.067, only 7% of the fundamental; 7th kd7≈−0.259, kp7≈−0.259, kw7≈0.067; 11th kd11≈−0.966, kp11≈−0.966 and 13th kd13≈−0.966, kp13≈−0.966, whose product gives kw11≈kw13≈0.933 — nearly back to the fundamental, only reversed in phase. The tooth harmonics of a 48-slot 8-pole machine are exactly Z/p±1 = 12±1, the 11th and 13th, so "the tooth bar does not drop" in the figure is arithmetic, not drafting. Review a winding by listing kwν order by order, never by the fundamental kw alone; if the 11th and 13th stay high, it is time for skew or fractional slots.

#### Standards and tests: what to measure, what to judge by
Harmonics themselves have no unified national limit — no public clause fixing an upper bound on back-EMF harmonic content was found; it usually lives in the customer specification or the company standard. What can be cited is the consequences and the test route:
- Vibration: harmonic torque ripple and force waves reach the frame and end bells; grade A/B per GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft heights 56 mm and above — Measurement, evaluation and limits, vibration severity in mm/s.
- Temperature rise: harmonic iron and copper loss raise temperature; judge by the GB/T 755-2025 Rotating Machines — Rating and Performance resistance-method limits (Class B 80 K, Class F 105 K, Class H 125 K).
- Tests: asynchronous machines per GB/T 1032-2023 Test methods for three-phase asynchronous motors (no-load, locked-rotor, temperature rise); synchronous machines per GB/T 1029-2021 Test methods for three-phase synchronous machines.
- Terms: tooth harmonic, winding factor and related names per GB/T 2900.25-2008 Electrical Terminology — Rotating Machines.
When reporting waveform data, state the measurement point (line or phase voltage), speed, load and analysis bandwidth — the same machine's THD can differ by several points between conventions, and a number without the convention is not a report.

#### Design trade-off: what each of the four weapons costs
- Distribution: no extra slot space, but the end winding grows and the fundamental takes a kd discount; q is limited by the slot count.
- Short pitch: the shortened end winding is the gain, at the cost of a kp discount on the fundamental and higher layer voltage; it is nearly useless against the 11th/13th tooth harmonics.
- Skewed slots/poles: the most direct tooth-harmonic tool, at the cost of a skew factor below 1 on the fundamental, more complex tooling and a slightly longer axial build; for a one-slot skew the fundamental discount is on the order of cos(skew angle/2) (computed, depends on the skew pattern).
- Fractional slots: break up the tooth-harmonic spectrum and shorten the end winding, at the cost of lower harmonic orders (fractional-order harmonics may appear), higher vibration/noise risk and more complex analysis.
None of the four is free; selection is a ranking of "which consequence is least acceptable", not "apply all four".

#### Failure symptoms and field criteria
- Untreated tooth harmonics: low-speed crawling, starting shudder, and slot-count-related periodic components in back-EMF and current; criterion: peak-to-peak cogging torque as a share of rated torque (automotive practice often asks for the 1%–2% order, a typical value varying with product and customer specification, no unified national limit) or a dominant Z/p±1 component in the low-speed current spectrum.
- Residual 5th/7th: distorted no-load back-EMF, tonal noise peaks at 5f and 7f; criterion: vibration severity over the GB/T 10068-2020 limit, or noise-spectrum peaks outside the technical specification.
- Ignored 11th/13th: high-frequency iron loss and local overheating, uneven temperature distribution; criterion: temperature rise over the GB/T 755-2025 limit while loss segregation shows high iron loss.
- Check order: compute the kwν spectrum (design), then measure waveform spectra (bench), then inspect vibration and temperature rise (field) — reversing the order misreads control-side current harmonics as a winding problem.

#### Consequences and acceptance
Unsuppressed harmonics become three accounts: iron loss and temperature rise, torque ripple and vibration noise (see [[torque-ripple|Torque Ripple]] and [[cogging-torque|Cogging Torque]]), and back-EMF distortion. Acceptance uses back-EMF waveform tests and spectra (testing in part 9); on the design side, walk the kwν spectrum harmonic by harmonic.

Boundary: this card only covers the harmonics the winding itself can suppress and its three tools, distribution, short pitch and skew. Current harmonics from the controller belong to the control volume (Part 4), their effect on output to [[torque-ripple]] and [[cogging-torque]], and skew as built on the rotor to [[rotor-skew-and-segmentation]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Harmonic amplitude spectrum (spectrum bar chart, chart view): with the fundamental normalized to 1, a 48-slot 8-pole, q=2, 5/6-pitch winding pushes the 5th and 7th down to about 0.07 by distribution and short pitch, while the 11th/13th tooth harmonics stay near 0.93 and can only be handled by skew or fractional slots (schematic values computed from the formula, not measured)">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="50" y1="44" x2="50" y2="150" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="50" y1="150" x2="384" y2="150" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="50" y1="62" x2="384" y2="62" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 3"/>
    <rect x="66" y="62" width="34" height="88" fill="var(--brand)"/>
    <rect x="130" y="144" width="16" height="6" fill="var(--purple)"/>
    <rect x="154" y="144" width="16" height="6" fill="var(--purple)"/>
    <rect x="250" y="68" width="52" height="82" fill="var(--orange)"/>
    <line x1="126" y1="176" x2="176" y2="176" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="126" y1="176" x2="126" y2="170" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="176" y1="176" x2="176" y2="170" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="248" y1="176" x2="302" y2="176" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="248" y1="176" x2="248" y2="170" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="302" y1="176" x2="302" y2="170" stroke="var(--orange)" stroke-width="1.6"/>
    <text x="8" y="36" font-size="12" fill="var(--text-3)">Relative amplitude</text>
    <text x="44" y="62" text-anchor="end" font-size="12" fill="var(--text-2)">1.0</text>
    <text x="44" y="150" text-anchor="end" font-size="12" fill="var(--text-2)">0</text>
    <text x="66" y="166" font-size="12" fill="var(--text-2)">1st</text>
    <text x="126" y="166" font-size="12" fill="var(--text-2)">5th, 7th</text>
    <text x="248" y="166" font-size="12" fill="var(--text-2)">Tooth kw≈0.93</text>
    <text x="151" y="196" text-anchor="middle" font-size="12" fill="var(--text-2)">Dist.+pitch: 0.07</text>
    <text x="282" y="196" text-anchor="middle" font-size="12" fill="var(--text-3)">Skew / frac. slots</text>
  </g>
</svg>
```

### 一句话
Distribution and pitch cut 5th and 7th; tooth harmonics need another route

### 演示注解

Figure note: chart view — harmonic spectrum normalized to the fundamental, tooth harmonics marked.

### 使用场景
**什么时候用**
- Winding review: checking the kwν attenuation spectrum order by order
- When waveform or noise misses targets: locating low-order harmonics versus tooth harmonics
- Linking with slot-pole selection to price the electromagnetic gain of changing slots

**什么时候不用**
- Current harmonics injected by the controller — part 4's territory
- Numeric cogging torque — the cogging card
- Skew implementation details — the rotor skew card

### 主线位置
当前: 3
标题: 拆解部件
说明: Closing the three calculation cards: the discount, viewed differently, is a filter

1. Know the sources —— pole waveform, discrete distribution, supply harmonics
2. Use the three weapons —— distribution, pitch, skew each own a segment
3. Spot tooth harmonics —— same factor as the fundamental, so change tracks
4. Land acceptance —— waveform spectra and the kwν list, order by order

### 容易混淆
- vs **Cogging torque**：cogging is one consequence of tooth harmonics (a locating torque); this card covers harmonics themselves and the suppression tools.
- vs **Switching-frequency noise**：that is PWM-induced high-frequency current content from the inverter side — outside the winding's reach.
- vs **Winding factor**：kw discounts the fundamental; harmonic analysis reads kwν per order — same formula family, different subjects.

### 选择题
An integer-slot winding already uses distribution and short pitch well, yet the 13th tooth harmonic remains prominent. What is the reasonable next step?
- A. Enlarge the pitch shortfall to press it further
- B. Change tracks: move to a fractional-slot pairing or add skew
- C. Add turns to dilute the harmonic
- D. Raise the current
答案: B
解析: Tooth harmonics share the winding factor with the fundamental, so distribution and pitch fail against them; fractional-slot pairings break the ranks and skew averages along the axis — the correct direction.

### 接下来学什么
- [[torque-ripple]] —— the first consequence of harmonics at the output
- [[cogging-torque]] —— the most visible product of tooth harmonics

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.5 "Higher harmonics in the induced EMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. 1997 (2016 reprint), Ch. 6 on tooth harmonics and harmonic suppression: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft heights 56 mm and above — Measurement, evaluation and limits: harmonic vibration graded A/B, severity in mm/s
- GB/T 755-2025 Rotating Machines — Rating and Performance: temperature-rise limits (resistance method: Class B 80 K, Class F 105 K, Class H 125 K) and dielectric test acceptance
- GB/T 1032-2023 Test methods for three-phase asynchronous motors: no-load, locked-rotor and temperature-rise tests
- GB/T 1029-2021 Test methods for three-phase synchronous machines: corresponding synchronous-machine tests
- GB/T 2900.25-2008 Electrical Terminology — Rotating Machines: terms for tooth harmonics and winding factors
