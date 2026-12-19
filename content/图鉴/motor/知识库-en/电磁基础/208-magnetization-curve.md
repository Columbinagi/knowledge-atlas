## 208. Magnetization Curve and Saturation

- id: `magnetization-curve`
- 主题: `t2`

### 你可能会说

> The design sheet says "keep tooth density within 1.6 T" — why does flux density have a ceiling, and what happens if we push past it?

### 是什么
Take a ring sample of silicon steel, wind a coil on it, and raise the exciting current step by step — which raises the field intensity step by step — measuring flux density at every step. Join the measured points and the result is not a straight line: a gentle start, a steep middle, then an almost flat run after a certain bend. That bend is the knee; the flat part after it is saturation — push the field further and flux density barely moves, while iron loss keeps climbing.

Analogy: think of the knee as a ceiling — hit it and you can rise no further. Where the analogy fails: a ceiling is a hard stop, but saturation is gradual — flux density still creeps up, only each extra unit of field intensity buys less and less flux density.

### 别名
B-H curve、Saturation curve、Magnetization characteristic、Saturation region

### 正文分点

#### Measure a curve
The horizontal axis is field intensity H (A/m, ampere-turns per metre), the vertical axis flux density B (T, flux per square metre); both are defined in [[flux-density-and-permeability|Flux Density and Permeability]]. Same sample, same coil, only the current changes, and you get a measured curve of "how B grows with H". Different steel grades have different shapes and knee positions.

#### How standards prescribe the measurement
The curve is measured, not sketched, and the method is itself standardized. GB/T 3655-2022, Methods of measurement of the magnetic properties of electrical steel strip and sheet by means of an Epstein frame, uses an Epstein frame (the sample stacked into a square with magnetizing and measuring windings) and measures at a given peak magnetic polarization (or peak field intensity), a given frequency and a sinusoidal induced voltage, up to 400 Hz; the sample is demagnetized first and the ambient held at (23±5) °C. Between 400 Hz and 10 kHz, GB/T 10129-2019 (medium-frequency methods) takes over, while production sampling usually uses the single-sheet tester of GB/T 13789-2022. Why the conditions matter: a silicon steel B-H curve shifts with frequency, stress and temperature, so a curve measured without demagnetization or outside (23±5) °C cannot be compared directly with a grade's guaranteed values.

#### What the three segments do
Initial segment: small H flips domains and B rises steadily. Linear segment: B is nearly proportional to H, with permeability at its maximum — designs mostly live here. Past the knee: domains are nearly aligned, larger H buys little new B, and permeability falls from thousands toward 1.

#### Key numbers on the curve
A few positions to read off first — they are where the "T" values on a design sheet come from.
- Maximum permeability: the slope peak in the linear segment; put the operating point near it and the same H buys the most B. Per Table 2 of GB/T 6983-2022, Magnetic iron, grade DT4a has a maximum permeability of at least 0.0088 H/m; dividing by μ0 gives μr ≈ 7000 — the source of "pure iron amplifies seven thousand times".
- B50: the magnetic polarization at H = 5000 A/m, one of the guaranteed values of non-oriented silicon steel grades. In GB/T 2521.1-2016, grade 50W470 (0.50 mm thick, 4.70 W/kg at 1.5 T/50 Hz) guarantees a B50 of roughly 1.6 T or more; the exact value follows the standard's grade table.
- Saturation polarization Bs: the plateau the curve finally flattens onto — about 2.0 T for Fe-3%Si steel and 2.1–2.15 T for pure iron (typical values, varying with grade and purity). A tooth design point can only sit below Bs with margin; that is the physical origin of the "within 1.6 T" rule.

#### After the knee
Three consequences: permeability collapses, so the same ampere-turns yield far less flux; the reactive current surges and power factor worsens; iron loss grows steeply with B and temperature climbs. Designs keep tooth density before the knee (roughly 1.5 to 1.8 T for silicon steel) and leave margin in the yoke.

#### How to judge the knee
"Knee" is not defined in the terminology standards; it is an engineering reading of the curve, and there are three ways to judge it.
1. Slope method: compute the differential permeability μd = ΔB/ΔH point by point. In the linear segment μd is near its peak, at the knee it falls to about half the peak, and in deep saturation it approaches μ0 (1.257×10⁻⁶ H/m). Most reliable, but it needs the whole measured curve.
2. Increment method: another 10 percent of H buys less than 1 percent of B, so the curve is already lying in saturation — a field rule of thumb, not a standard limit.
3. No-load method: measure the I0-U curve in the no-load test of GB/T 1032-2023; the voltage where it starts to turn up is where the magnetic circuit reaches the knee.
All three point at the same bend, only the data source differs: curve, catalogue, machine.

#### What saturates first in a motor
The narrowest channel saturates first: teeth hit the knee before the yoke; the air gap never saturates, but its density is capped by the upstream segments. Rotor bridges (t5) are even deliberately saturated to "switch" the magnetic circuit — saturation is both enemy and tool.

#### Choosing the operating point
The curve is a measured catalog curve, not a universal straight line. Choosing the operating point is a bargain between the density ceiling and core volume: push density down and the core grows; push it up and losses and reactive current rise. Put numbers on the bargain: dropping density from 1.7 T to 1.5 T needs about 13 percent more core area for the same flux (1.7/1.5), while iron loss falls about 22 percent ((1.5/1.7)²); going the other way, from 1.6 T to 1.8 T raises iron loss about 27 percent ((1.8/1.6)²). So the "density ceiling" is not about whether you may cross it — every bit past it is paid for in copper, iron and temperature rise.

#### Failure modes and field criteria
Saturation is not "broken", it is "off"; but running off it eventually breaks things.
- No-load current over spec: I0 30–50 percent above design with gap and turns correct is the first fingerprint of a density chosen too high; the criterion is the same no-load method — the I0-U curve turns up before rated voltage.
- Core overheating burns insulation: iron loss grows with B², hot spots appear first at teeth and yoke corners; the criterion is no-load loss above the guaranteed value and core temperature rise past the limit of its insulation class (the temperature-rise table of GB/T 755-2025, Rotating electrical machines — Rating and performance, roughly 80/105/125 K for classes B/F/H), with slot insulation discoloured and burn marks between laminations on teardown.
- Vibration and noise grow: over-saturation distorts the magnetizing current (mainly third harmonic), raising electromagnetic noise and vibration; the criterion is vibration measured per GB/T 10068-2020 (shaft centre height 56 mm and above), above the limit for its grade and already obvious at no load.

#### Common variants (typology)
Four curves in the same family, completely different jobs — do not mix them.
- Initial magnetization curve: measured from the fully demagnetized state with H raised monotonically — this card's subject; it shows "how well the material magnetizes".
- Normal (basic) magnetization curve: the locus of the tips of a family of hysteresis loops; catalogue look-ups and design selections usually use this one, and its values differ slightly from the initial curve.
- Hysteresis loop: the closed ring traced as H cycles, its area the loss per cycle, covered by [[hysteresis-loss]]; it does not answer "how B grows monotonically with H".
- AC magnetization curve: measured at a given frequency, B and H out of phase and loss included, deviating further from the DC curve as frequency rises; medium-frequency measurement per GB/T 10129-2019.
- Air-gap line: the straight line B = μ0·H, μr = 1, never saturating — the reference the iron curve is compared against; this is the split where "the gap is computed on a straight line, the iron is read off a curve".

Boundary: this card covers only the monotonic B-H curve, how to judge the knee and the consequences of saturation; domain mechanisms and the soft/hard magnetic split belong to [[ferromagnetic-materials]], cyclic loss to [[hysteresis-loss]], eddy-current loss to [[eddy-current-loss]], segment-by-segment circuit calculation to [[magnetic-circuit-concept]], steel grades and lamination processes to t7 ([[iron-loss-grade-naming]]), and the permanent magnet's second-quadrant curve to t5 ([[demag-curve-working-point]]).

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Magnetization curve: in the B-H plane the curve rises through an initial region and a linear region, then flattens into saturation beyond the knee; the knee and the design operating point are marked">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="46" y1="180" x2="362" y2="180" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="46" y1="180" x2="46" y2="34" stroke="var(--gray-4)" stroke-width="1.6"/>
    <text x="368" y="184" text-anchor="end" fill="var(--gray-4)">H (A/m)</text>
    <text x="36" y="34" fill="var(--gray-4)">B (T)</text>
    <path d="M46 180 C 84 178, 112 160, 142 112 C 162 78, 184 62, 224 54 C 272 46, 316 44, 348 43" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <circle cx="142" cy="112" r="4" fill="var(--orange)"/>
    <text x="150" y="86" text-anchor="middle" fill="var(--orange)">Knee point</text>
    <line x1="150" y1="90" x2="144" y2="106" stroke="var(--gray-4)" stroke-width="1"/>
    <circle cx="110" cy="140" r="4" fill="var(--green)"/>
    <text x="58" y="114" fill="var(--green)">Design operating point</text>
    <line x1="122" y1="118" x2="110" y2="136" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="316" y="40" fill="var(--text-2)">Saturation</text>
    <line x1="314" y1="44" x2="302" y2="45" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="52" y="198" fill="var(--text-2)">Initial</text>
    <line x1="92" y1="192" x2="62" y2="178" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="118" y="198" fill="var(--text-2)">Linear</text>
    <line x1="164" y1="192" x2="130" y2="126" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
B follows H, then flattens past the knee: more H buys little B.

### 使用场景
**什么时候用**
- Checking tooth, yoke and gap densities for distance from the knee
- A universal tool for reading magnet and steel catalog curves
- Explaining field phenomena like "more current, no more flux"

**什么时候不用**
- Permanent-magnet operating points — those use the second-quadrant curve, see [[demag-curve-working-point|Demagnetization Curve and Working Point]]
- Gap density calculation — air is linear and never saturates, so the vacuum permeability is enough
- High-frequency dynamic magnetization — this card covers quasi-static DC behavior

### 主线位置
当前: 2
标题: Grasp the principles
说明: Fifth card: the magnetization curve justifies "flux density has a ceiling"; saturation runs through core design and loss analysis

1. Measure the curve —— raise H step by step, record B
2. Read the segments —— initial, linear, saturated
3. Keep the consequences —— permeability collapse, reactive surge, iron-loss rise
4. Find the spot —— teeth first, yoke next, bridges exploited
5. Choose the point —— density ceiling versus core volume

### 容易混淆
- vs **Demagnetization curve**：the magnetization curve lives in the first quadrant ("how well it magnetizes"); the demag curve lives in the second quadrant ("how a magnet holds out when weakened"), see t5.
- vs **B-H hysteresis loop**：the magnetization curve is the monotonic rising skeleton; the hysteresis loop is the closed ring of cycling, its area the loss, see [[hysteresis-loss|Hysteresis Loss]].
- vs **The linear gap**：air never saturates and stays strictly linear; saturation happens only in ferromagnetic segments.

### 选择题
A motor's no-load current reads 50 percent above design, with the gap and turns correct. The most likely design cause?
- A. Bearing friction too high
- B. Core flux density chosen too high, past the knee — saturation inflates the magnetizing (reactive) current
- C. Windage too high
- D. Winding temperature too high
答案: B
解析: No-load current is mostly magnetizing reactive current; past the knee permeability collapses, so holding the same flux takes far more MMF than expected — surging no-load current is saturation's fingerprint.

### 接下来学什么
- [[ferromagnetic-materials]] —— behind the curve: domains and the ferromagnetic family
- [[hysteresis-loss]] —— the price of cycling: loop area is the loss
- [[magnetic-circuit-check]] —— how t8 designs check density segment by segment

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 6 "Magnetic Media": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 3655-2022《用爱泼斯坦方圈测量电工钢带(片)磁性能的方法》Methods of Measurement of the Magnetic Properties of Electrical Steel Strip and Sheet by Means of an Epstein Frame：国家市场监督管理总局、国家标准化管理委员会，2022
- GB/T 10129-2019《电工钢带(片)中频磁性能测量方法》Methods of Measurement of the Magnetic Properties of Electrical Steel Strip and Sheet at Medium Frequencies：国家市场监督管理总局、国家标准化管理委员会，2019
- GB/T 13789-2022《用单片测试仪测量电工钢带(片)磁性能的方法》Methods of Measurement of the Magnetic Properties of Electrical Steel Strip and Sheet by Means of a Single Sheet Tester：国家市场监督管理总局、国家标准化管理委员会，2022
- GB/T 2521.1-2016《全工艺冷轧电工钢 第1部分：晶粒无取向钢带（片）》Fully-Processed Cold-Rolled Electrical Steel — Part 1: Non-Oriented Steel Strip (Sheet)：国家质量监督检验检疫总局、国家标准化管理委员会，2016
- GB/T 6983-2022《电磁纯铁》Magnetic Iron：国家市场监督管理总局、国家标准化管理委员会，2022
- GB/T 1032-2023《三相异步电动机试验方法》Test Methods for Three-Phase Asynchronous Motors：国家市场监督管理总局、国家标准化管理委员会，2023
- GB/T 755-2025《旋转电机 定额与性能》Rotating Electrical Machines — Rating and Performance：国家市场监督管理总局、国家标准化管理委员会，2025
- GB/T 10068-2020《轴中心高为56mm及以上电机的机械振动 振动的测量、评定及限值》Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits of Vibration：国家市场监督管理总局、国家标准化管理委员会，2020
