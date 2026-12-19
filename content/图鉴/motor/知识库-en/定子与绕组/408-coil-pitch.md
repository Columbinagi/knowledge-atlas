## 408. Coil Pitch

- id: `coil-pitch`
- 主题: `t4`

### 你可能会说

> The drawing marks a coil "spanning slots 1 to 6", but the pole pitch works out to 6 slots — deliberately one short. What for?

### 是什么
Pitch is the number of slots between the two active sides of a coil; equal to the pole pitch it is full pitch, deliberately shortened it is short pitch — short pitch sacrifices a little fundamental to severely weaken harmonics like the 5th and 7th. It is a tunable parameter because the phase difference between the coil sides is set directly by how many slots they span: spanning the full 180° keeps the fundamental intact but passes every harmonic as well, while shortening them deliberately re-splits the account between fundamental and harmonics.

### 别名
Coil span、Winding pitch、Full and short pitch、Pole-pitch ratio

### 正文分点
#### Counting the pitch
A coil's two sides lie in two slots; the number of slot pitches between them is the pitch y (in slots). The pole pitch τ is the distance between adjacent pole centers, also counted in slots: τ = Z/2p. y = τ is full pitch; y < τ is short pitch, with ratios of 5/6, 7/8 and 2/3 of the pole pitch common in practice; y > τ is long pitch, rarely used in AC windings.

What actually matters is the pitch in electrical degrees: the electrical angle per slot is α = p×360°/Z, so the two sides sit y·α apart, exactly 180° at full pitch. As a coefficient, the fundamental pitch factor is kp1 = sin(y/τ × 90°): a 5/6 pitch gives kp1 = sin75° ≈ 0.966, a 2/3 pitch gives kp1 = sin60° ≈ 0.866. Note the fractional-slot concentrated winding: its coil spans just one slot (y=1) while τ = Z/2p is not an integer (1.2 slots for 12 slots/10 poles), so y/τ = 0.833 and kp1 is still about 0.966 — that is where the saying "concentrated windings are short-pitched by nature" comes from.

#### The full-pitch account
In a full-pitch coil the two sides face the centers of adjacent N and S poles, so their induced voltages sit exactly 180° apart and sum to the maximum — the fundamental takes no discount (kp1 = 1). But the pitch factor follows the same formula for every harmonic, kpν = sin(ν·y/τ × 90°), and at full pitch every odd ν yields ±1: the 5th, 7th, 11th and 13th pass undiminished, tooth harmonics (the ν = Z/p ± 1 family) included. Harmonic amplitudes fall off roughly as 1/ν — the 5th is about 1/5 of the fundamental, the 7th about 1/7 — and they drag iron loss, torque ripple and electromagnetic noise up with them. So full pitch is not "better": it simply bets the whole account on the fundamental, and only pays off where q is large enough that distribution alone suppresses the harmonics.

#### Trading fundamental for harmonics
With short pitch the two sides' voltage phase gap narrows from 180°, so the fundamental is discounted by kp1 = sin(y/τ × 90°), while each harmonic's phase gap is stretched ν times and punished far harder. For a 5/6 pitch: the fundamental kp1 ≈ 0.966 (a loss of only about 3.4%), the 5th kp5 = sin(5×75°) = sin375° = sin15° ≈ 0.259, and the 7th kp7 = sin(7×75°) = sin525° = sin165° ≈ 0.259 — both cut to about 26%. That is the classic trade of distributed windings: 3.4% of the fundamental buys more than three-quarters off both the 5th and the 7th.

Other pitch angles settle differently: a 7/8 pitch gives kp1 ≈ 0.981 (almost no fundamental loss) but kp5 ≈ 0.556 and kp7 ≈ 0.195 — strong on the 7th, weak on the 5th, good where the 5th is already small; a 2/3 pitch gives kp1 ≈ 0.866 (13% fundamental loss) and kp3 = sin180° = 0, wiping out the 3rd harmonic — but a symmetric three-phase line voltage carries no 3rd harmonic anyway, so 2/3 is reserved for special connections and harmonic-injection schemes, and an ordinary three-phase motor should not pay that 13%. Choosing the pitch angle is really placing the "fundamental loss" and "target-harmonic residue" curves side by side and picking their crossing.

#### A bonus along the way: end turns, copper and leakage
A shorter pitch shortens the coil end turns too: the axial end-turn overhang shrinks roughly linearly with the span, a 5/6 pitch saves about one-sixth — a dozen or so millimetres in a typical build (typical value, varying with span, voltage class and end-turn insulation thickness). What is saved is not only copper: end-turn copper loss, end-turn leakage reactance and radial end-turn thickness all drop, and the axial space freed can be spent on a longer core or a shorter frame. The cost must be booked as well — with short pitch the upper and lower coil sides in one slot often belong to different phases, the layer-to-layer voltage rises, and the slot's inter-layer insulation must be designed for the phase-to-phase voltage (insulation layout belongs to [[slot-and-phase-insulation]]); the change in end-turn leakage also slightly shifts breakdown torque and starting current, so the electromagnetic design must be rechecked.

#### Dimension chain: pitch, end-turn length, axial space
Core length L, axial end-turn overhang e and the frame bore length form one chain: e is set by y/τ, coil height, end-turn insulation and tying thickness; a shorter pitch shrinks e, so a longer L fits inside the same frame bore and the output rises. The reverse also holds — if the pitch is shortened too hard to suppress harmonics, the fundamental loss must be recovered through L or turns, and whatever cannot be recovered lands on temperature rise. Pitch is never an isolated aesthetic choice: it moves the electromagnetic account (kp), the structural account (e, frame length) and the insulation account (layer voltage) at the same time.

#### Common variants (typology)
Sort by y/τ and purpose; match the family first when selecting:
- Full pitch (y = τ): full fundamental, all harmonics pass; used where q is large and distribution alone suppresses harmonics, or where maximum fundamental EMF is wanted.
- 5/6 short pitch: the most common compromise — only 3.4% fundamental loss while both the 5th and 7th drop to about 26%; the default for industrial induction motors and most PM machines.
- 7/8 short pitch: almost no fundamental loss (0.981), mainly suppressing the 7th while leaving half the 5th; suits pairings whose 5th is already small.
- 2/3 short pitch: 13% fundamental loss for a zero 3rd harmonic; worth it only for special connections, harmonic injection or certain DC/salient-pole structures.
- Unequal pitch (varying span per slot): coils of one phase take different spans to cancel one particular tooth harmonic, at the cost of complicated arrangement and tooling.
- Fractional-slot concentrated winding, y=1: an equivalent short-pitch ratio around 0.83, the shortest end turns and simplest process — the mainstream family for automotive and servo machines; its harmonics are absorbed by the slot-pole pairing and double-layer staggering rather than by pitch.

#### How to use the standards
- Terminology: GB/T 2900.25-2008 "Electrotechnical terminology — Rotating electrical machines" fixes the terms "pole pitch" and "coil pitch"; drawings and test reports must align to it so that pitch is never written where pole pitch is meant.
- The pitch value itself: no public clause has been found that mandates "the pitch shall be a given fraction of the pole pitch" — it is a design freedom, and the standards govern the consequences rather than the value. State this explicitly so design practice is not mistaken for a standard requirement.
- Acceptance of the consequences: the fundamental discount and harmonic losses end up as efficiency and temperature rise, judged against GB/T 755-2025 "Rotating electrical machines — Rating and performance" (resistance-method limits: 80 K class B, 105 K class F, 125 K class H); vibration is assessed per GB/T 10068-2020 "Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits".
- Test verification: the no-load, locked-rotor, heat test, losses and efficiency, and impulse-voltage inter-turn test of GB/T 1032-2023 "Test methods for three-phase induction motors" are the final evidence that the pitch was chosen right.
- Safety and insulation: GB/T 14711-2025 "General safety requirements for small and medium rotating electrical machines" sets general safety requirements for withstand voltage, insulation and temperature rise; the higher layer voltage caused by short pitch must survive the withstand test.

#### Failure modes and field criteria
- Wrong slot span at winding (y=5 made as y=6, or a coil reversed): that coil's EMF is phase-shifted and the three phases are no longer symmetric. Criterion: the three DC resistances are unbalanced (the wrong span changes each phase's series length) and the no-load currents clearly differ; count the spans at the end turns to confirm — do not blame the magnetic circuit first.
- Excessively short pitch (2/3 or shorter by mistake): kp1 falls below 0.866, so at the same turns the back-EMF and output drop by more than a tenth and the temperature rise exceeds the GB/T 755-2025 limits. Criterion: the measured line back-EMF is about 13% below design while the no-load current runs high.
- Layer-to-layer breakdown inside the slot: short pitch puts different phases in the upper and lower layers of one slot, so the layer carries close to the phase-to-phase voltage and the weakest insulation punctures from inside the slot, showing up as a phase-to-phase or earth short. Criterion: the power-frequency withstand test or insulation resistance drops and the impulse waveform is unbalanced across phases; on strip-down the puncture sits between the layers inside the slot, not at the end turns — that is how it is told apart from end-turn abrasion.
- Harmonics not suppressed (full pitch where short pitch was intended): high 5th/7th harmonic currents, high iron loss, elevated temperature rise and noise peaks at 5 and 7 times the fundamental. Criterion: no-load loss above a same-frame reference and vibration/noise peaks exactly at 5× or 7× the fundamental; "loud noise" alone does not convict the pitch — read the order first.
- End-turn phase-to-phase short: the phase-to-phase voltage gradient concentrates at the short-pitched end turns, and worn end-turn insulation punctures between phases. Criterion: a sudden jump in leakage current during the withstand test and arc marks at the end turns on strip-down; the location (end turns vs inside the slot) separates it from layer breakdown.
- Field reminder: pitch cannot be measured on a running machine — check the drawing or strip the end turns and count spans. Blaming "high vibration, high temperature rise" on pitch directly is a common misdiagnosis; check the slot-pole pairing, air gap and eccentricity first, then come back to pitch.

Boundary: this card only covers the geometry of pitch versus pole pitch and the full-pitch/short-pitch trade-off. Turning it into a factor belongs to [[pitch-factor]], arranging the whole harmonic spectrum belongs to [[harmonics-and-winding-design]], how layer count constrains pitch freedom belongs to [[double-layer-winding]] and [[single-layer-winding]], end-turn forming belongs to [[end-turns-and-forming]], and inter-layer insulation belongs to [[slot-and-phase-insulation]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Front-view orthographic schematic of a coil spanning slots (stator circumference unrolled along the air gap into a straight line): the upper full-pitch coil spans six slot pitches and faces the pole centres; the lower short-pitch coil spans only five, so its end turns are visibly shorter; grey bars are slots, arcs are coil end turns">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <text x="20" y="20" font-size="12" fill="var(--text-2)">Pole pitch τ = Z / 2p (counted in slots)</text>
    <text x="20" y="38" font-size="12" fill="var(--text-2)">Coil pitch y = slots spanned by its two sides</text>
    <g transform="translate(48,0)"><rect x="89" y="64" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="125" y="64" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="161" y="64" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="197" y="64" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="233" y="64" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="269" y="64" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="305" y="64" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M96 64 C96 44 312 44 312 64" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <rect x="89" y="152" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="125" y="152" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="161" y="152" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="197" y="152" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="233" y="152" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="269" y="152" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="305" y="152" width="14" height="48" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M96 152 C96 132 276 132 276 152" fill="none" stroke="var(--purple)" stroke-width="2.2"/></g>
    <text x="20" y="92" fill="var(--text)">Full pitch y=6</text>
    <text x="20" y="180" fill="var(--text)">Short pitch y=5</text>
    <text x="20" y="218" font-size="12" fill="var(--text-3)">One slot short: shorter ends, 5th and 7th cut</text>
    <line x1="72" y1="88" x2="89" y2="88" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="72" y1="176" x2="89" y2="176" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
Full span keeps the fundamental; one less slot cuts 5th/7th

### 使用场景
**什么时候用**
- Reading winding drawings to confirm coil span against pole pitch
- Weighing harmonic suppression options and short pitch's gains versus costs
- Comparing end-turn length and copper use across winding proposals
- Testing whether an unexpectedly low back-EMF comes from too short a pitch

**什么时候不用**
- You need the numeric pitch factor — the pitch-factor card computes it
- You are back-solving pitch choice from a harmonic spectrum — the harmonics card
- Hairpin wave-winding pitch constraints — the hairpin and lap/wave cards
- How the end turns are formed and tied — the end-turn forming card

### 主线位置
当前: 3
标题: 拆解部件
说明: From the geometric "how many slots a coil spans" to the short-pitch trade for harmonics

1. Learn to count —— pitch y and pole pitch τ, both in slots
2. Memorize full pitch —— fundamental intact, harmonics pass too
3. Understand short pitch —— small fundamental loss, heavy 5th/7th fine
4. Take the bonus —— shorter end turns, less copper and space

### 容易混淆
- vs **Pole pitch**：pole pitch is the distance between adjacent pole centers (a geometric fact); pitch is the coil's own span (a design choice) — they are equal only in full pitch.
- vs **Pitch factor**：the pitch factor converts pitch into a discount ratio; pitch itself is a slot count.
- vs **Skewed poles/slots**：that twists the magnet or core along the axis to average tooth harmonics, unrelated to slot span; both may be combined but their mechanisms differ.

### 选择题
A 4-pole, 24-slot motor has a pole pitch of 6 slots; the coil spans slots 1 to 6 (y=5). What is the main benefit of being one slot short?
- A. Slot fill factor improves
- B. The 5th and 7th harmonics are weakened, at a small fundamental discount
- C. Series turns per phase increase
- D. The pole-pair count changes
答案: B
解析: The 5/6 short pitch widens the 5th/7th harmonics' phase shortfall toward 180° and fines them heavily, while the fundamental drops by about cos(15°); fill factor, turns and pole count are untouched.

### 接下来学什么
- [[pitch-factor]] —— how much short pitch actually discounts
- [[harmonics-and-winding-design]] —— where pitch sits in the full harmonic-suppression toolkit

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.5 "Higher harmonics in induced EMF" and Sec. 4.8 "Air-gap field and reactance produced by three-phase windings": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. 1997 (2016 reprint), Ch. 6 on coil pitch and harmonic suppression: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 2900.25-2008 Electrotechnical terminology — Rotating electrical machines: National Technical Committee for Rotating Machinery Standardization, AQSIQ and SAC, 2008 (definitions of pole pitch and coil pitch)
- GB/T 755-2025 Rotating electrical machines — Rating and performance: SAMR and SAC, 2025 (temperature-rise and performance limits)
- GB/T 1032-2023 Test methods for three-phase induction motors: SAMR and SAC, 2023 (no-load, heat test, losses and efficiency, impulse-voltage inter-turn test)
- GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits: SAMR and SAC, 2020
- GB/T 14711-2025 General safety requirements for small and medium rotating electrical machines: AQSIQ and SAC, 2013 (withstand voltage, insulation and temperature rise)

