## 430. Pitch Factor

- id: `pitch-factor`
- 主题: `t4`

### 你可能会说

> The other term of the winding factor is the pitch factor — how does short pitch's "shortfall" convert into a discount?

### 是什么
The pitch factor kp quantifies the discount from a short-pitch coil's two sides being less than 180° apart in voltage phase: kp = cos(ε/2), with ε the electrical angle of the pitch shortfall; for the ν-th harmonic it is cos(ν·ε/2) — short pitch fines harmonics far harder.

### 别名
Pitch coefficient、Short-pitch factor、Span discount、kp

### 正文分点
#### Where the shortfall comes from
In a full-pitch coil the two sides stand exactly on adjacent N and S pole centers: their voltages are strictly antiphase and sum to the maximum. Short pitch pulls one side back by ε: the phase gap narrows from 180° to 180°−ε, and when the vectors add, each one "misses" a slice of the other — that is the discount's picture.

#### Formula and a worked read
Fundamental: kp = cos(ε/2). ε is the electrical angle of the gap between pitch and pole pitch: pole pitch 6 slots, pitch 5 slots means a 1-slot gap. If the slot pitch is 30° electrical, then ε=30° and kp = cos(15°) ≈ 0.966 — a 5/6 short pitch concedes only about 3% on the fundamental.

#### Two equivalent forms, don't mix them
kp = cos(ε/2) and kp = sin(90°·y/τ) are the same statement in two forms: substituting ε = (1 − y/τ)·180° gives cos(ε/2) = cos(90°(1 − y/τ)) = sin(90°·y/τ). Use the sine form when a drawing gives span y and pole pitch τ, the cosine form when reasoning about the notch and harmonics; both hold per harmonic: kpν = sin(ν·90°·y/τ) = cos(ν·ε/2). The point is that ε is electrical, not mechanical: the same span shortfall maps to different ε in a 4-pole and an 8-pole machine (electrical angle = mechanical angle × pole pairs), so treating the slot-count difference as ε is off by a whole step.

#### Harmonics take the heavy fine
The ν-th harmonic's factor is kpν = cos(ν·ε/2): the shortfall ε is magnified ν times for that harmonic. With ε≈30°, the 5th harmonic sees an effective 150° gap and kp5 = cos(75°) ≈ 0.26 — cut by more than seventy percent. That is the core logic of "choosing pitch": aim the shortfall near 180° for the target harmonics (see [[coil-pitch|Coil Pitch]]).

#### Work the harmonic ledger: the kp spectrum
For q=2, 30° electrical slot pitch and 5/6 pitch (ε=30°), substitute kpν = cos(ν·ε/2) term by term (computed values): fundamental kp1 = cos15° ≈ 0.966; 5th kp5 = cos75° ≈ 0.259; 7th kp7 = cos105° = −0.259, magnitude 0.259, the minus sign meaning phase reversal; 11th kp11 = cos165° ≈ −0.966 and 13th kp13 = cos195° ≈ −0.966. The spectrum says short pitch is not a blanket harmonic cut: it pins the 5th and 7th near a quarter of the fundamental while letting the 11th and 13th through almost unchanged and reversed in phase. In a 48-slot 8-pole machine the tooth harmonics are exactly Z/p±1 = 12±1, i.e. the 11th and 13th — short pitch is nearly useless against them, which is the hand-off to [[harmonics-and-winding-design|Harmonics and Winding Design]].

#### How to cite standards and handbooks
kp is a dimensionless design coefficient; standards do not directly prescribe "what value to take" — this card finds no public clause fixing a pitch-factor value, so cite the measurable consequences and the terminology instead: terms and symbols per GB/T 2900.25-2008 Electrical Terminology — Rotating Machines (identical to IEC 60050-411:1996), so drawings and reports use its definitions of pitch, pole pitch and winding factor; the temperature-rise consequence per GB/T 755-2025 Rotating Machines — Rating and Performance (resistance method: Class B 80 K, Class F 105 K, Class H 125 K); harmonic-induced vibration per GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft heights 56 mm and above — Measurement, evaluation and limits, graded A/B at routine test (vibration severity in mm/s); the no-load and temperature-rise tests themselves per GB/T 1032-2023 Test methods for three-phase asynchronous motors (asynchronous) or GB/T 1029-2021 Test methods for three-phase synchronous machines (synchronous). Handbooks give formulas and worked examples; standards give acceptance criteria — cite both.

#### Design trade-off: the gain and three bills
Start with the gain: the target harmonic's kpν is driven near zero, and the end winding shortens with the span. Then three bills: (1) the fundamental discount must be bought back with more effective turns or a longer core (kp1 falls from 1 to 0.966, i.e. about 3.5% more effective turns at the same voltage); (2) in double-layer windings the top and bottom layers are often in different phases, so a larger short pitch raises the layer-to-layer voltage and the layer and phase insulation must be designed for it (insulation split: [[slot-and-phase-insulation|Slot and Phase Insulation]]); (3) over-shortening drags the fundamental down too — a 2/3 pitch (ε=60°) leaves 0.866 of the fundamental, a 13.4% loss, and since a symmetrical three-phase line voltage contains no 3rd harmonic, paying that price for the 3rd is usually a bad trade. In practice 5/6 and 7/8 are the common steps: 7/8 protects the fundamental and mainly kills the 7th, 5/6 goes after the 5th and 7th together (step choice and end-winding gain: [[coil-pitch]]).

#### Failure symptoms and field criteria
- Too little short pitch (or a full pitch where a short one was due): pronounced 5th/7th ripple in the no-load back-EMF, distorted line voltage, tonal noise peaks at 5f and 7f, and vibration over the GB/T 10068-2020 limit; criterion: 5th/7th amplitudes in the back-EMF spectrum outside the design-spectrum tolerance band (no unified national limit found; use the customer specification) or vibration severity over the limit.
- Too much short pitch: no-load back-EMF about 3% below design (the fundamental discount of a 5/6 pitch), higher current at the same load, more copper loss and temperature rise; criterion: temperature rise approaching the GB/T 755-2025 limit with loss segregation showing high copper loss.
- Telling them apart in the field: low back-EMF with high current — count the span first and check y/τ against the drawing (one slot wrong shifts kp a whole step); normal back-EMF with high noise/vibration — inspect the harmonic spectrum and mechanical causes, and do not touch the pitch first. Counting spans is the fastest check during teardown.

#### Back into the total
kp multiplies with kd into [[winding-factor|Winding Factor]]; their pictures differ — kd is a multi-vector bend (see [[distribution-factor|Distribution Factor]]), kp is a single coil's shortfall — but both run the same business: small fundamental concessions for large harmonic fines.

Boundary: this card only derives the pitch term, its notch and its formula. Choosing the pitch itself belongs to [[coil-pitch]], the in-group spread to [[distribution-factor]], their product to [[winding-factor]], and the global harmonic trade-off to [[harmonics-and-winding-design]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Pitch factor curve (chart): the horizontal axis is the electrical short-pitch angle ε from 0 to 60 degrees, the vertical axis is kp; the fundamental kp1 = cos(ε/2) falls gently while the 5th cos(5ε/2) and the 7th cos(7ε/2) cross zero quickly; the dashed line marks the 5/6 pitch at ε=30 degrees with the three readings 0.966, 0.259 and -0.259 (schematic values computed from the formula, not measured)">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="60" y1="35" x2="360" y2="35" stroke="var(--gray-6)" stroke-width="1"/>
    <line x1="60" y1="155" x2="360" y2="155" stroke="var(--gray-6)" stroke-width="1"/>
    <line x1="60" y1="35" x2="60" y2="155" stroke="var(--gray-5)" stroke-width="1.2"/>
    <line x1="60" y1="95" x2="360" y2="95" stroke="var(--gray-5)" stroke-width="1"/>
    <line x1="210" y1="35" x2="210" y2="155" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="4 4"/>
    <polyline points="60,35 110,35.23 160,35.91 210,37.04 260,38.64 310,40.62 360,43.04" fill="none" stroke="var(--brand)" stroke-width="2"/>
    <polyline points="60,35 110,40.62 160,56.43 210,79.47 260,105.42 310,129.41 360,146.96" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <polyline points="60,35 110,45.85 160,74.48 210,110.53 260,140.96 310,154.77 360,146.96" fill="none" stroke="var(--purple)" stroke-width="2"/>
    <circle cx="210" cy="37.04" r="3" fill="var(--brand)"/>
    <circle cx="210" cy="79.47" r="3" fill="var(--orange)"/>
    <circle cx="210" cy="110.53" r="3" fill="var(--purple)"/>
    <text x="60" y="20" fill="var(--text)">kp vs short-pitch angle ε (curve)</text>
    <text x="52" y="35" text-anchor="end" font-size="12" fill="var(--text-2)">1.0</text>
    <text x="52" y="95" text-anchor="end" font-size="12" fill="var(--text-2)">0</text>
    <text x="52" y="155" text-anchor="end" font-size="12" fill="var(--text-2)">-1</text>
    <text x="60" y="172" text-anchor="middle" font-size="12" fill="var(--text-2)">0°</text>
    <text x="210" y="172" text-anchor="middle" font-size="12" fill="var(--text-2)">30°</text>
    <text x="360" y="172" text-anchor="middle" font-size="12" fill="var(--text-2)">60°</text>
    <text x="210" y="190" text-anchor="middle" font-size="12" fill="var(--text-3)">Short-pitch angle ε (electrical)</text>
    <text x="366" y="44" font-size="12" fill="var(--brand)">1st</text>
    <text x="366" y="126" font-size="12" fill="var(--orange)">5th</text>
    <line x1="366" y1="133" x2="356" y2="145.88" stroke="var(--orange)" stroke-width="1"/>
    <text x="366" y="158" font-size="12" fill="var(--purple)">7th</text>
    <line x1="366" y1="165" x2="356" y2="148.36" stroke="var(--purple)" stroke-width="1"/>
    <text x="60" y="213" font-size="12" fill="var(--text-2)">ε=30°: 0.966 / 0.259 / -0.259 (schematic)</text>
  </g>
</svg>
```

### 一句话
Opposed sides differ by 2L; the short pitch leaves 0.966 x 2L

### 使用场景
**什么时候用**
- Hand-computing the pitch term or verifying a drawing's pitch choice
- Back-solving from a harmonic spectrum: how much short pitch kills the 5th and 7th
- Combining with the distribution factor into the full kw

**什么时候不用**
- The spreading discount — the distribution-factor card
- The combined total — the winding-factor card
- The global harmonic plan — the harmonics card

### 主线位置
当前: 3
标题: 拆解部件
说明: Second item of the winding factor: the pitch shortfall and its harmonic fines

1. Find the gap —— short pitch narrows the sides' angle by ε
2. Keep the formula —— fundamental kp = cos(ε/2)
3. Verify a number —— 5/6 pitch gives ≈0.966, only 3% conceded
4. Watch harmonics —— cos(ν·ε/2) heavily fines the 5th and 7th

### 容易混淆
- vs **Winding factor kw**：kp is the pitch term alone; kw = kd × kp is the total — never use the part as the whole.
- vs **Distribution factor kd**：kd bends several slot vectors; kp shortens one coil's span — discounts from different geometry.
- vs **Skewed poles/slots**：skew averages tooth harmonics along the axis, unrelated to the span gap; both are harmonic tools with independent mechanisms.

### 选择题
A winding has pole pitch 6 slots and pitch 5 slots (5/6 short), slot pitch 30° electrical. Its fundamental pitch discount is about?
- A. cos(15°) ≈ 0.966
- B. cos(30°) ≈ 0.866
- C. cos(75°) ≈ 0.26
- D. 1
答案: A
解析: The shortfall ε = 1 slot pitch = 30°, so kp = cos(15°) ≈ 0.966; 0.866 would be a full-slot gap, and 0.26 is the 5th harmonic's kp5.

### 接下来学什么
- [[winding-factor]] —— multiply with distribution into the total
- [[harmonics-and-winding-design]] —— pitch's place in the suppression toolbox

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.4 "Induced EMF of AC windings in a sinusoidally distributed air-gap field": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.5 "Higher harmonics in the induced EMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008 Electrical Terminology — Rotating Machines: definitions of pitch, pole pitch and winding factor (identical to IEC 60050-411:1996)
- GB/T 755-2025 Rotating Machines — Rating and Performance: temperature-rise limits and dielectric test acceptance (resistance method: Class B 80 K, Class F 105 K, Class H 125 K)
- GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft heights 56 mm and above — Measurement, evaluation and limits: vibration severity in mm/s, grades A/B
- GB/T 1032-2023 Test methods for three-phase asynchronous motors: no-load, temperature-rise and related tests
- GB/T 1029-2021 Test methods for three-phase synchronous machines: corresponding tests for synchronous machines
