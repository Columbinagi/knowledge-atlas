## 406. Slots per Pole per Phase

- id: `slots-per-pole-per-phase`
- 主题: `t4`

### 你可能会说

> The proposal sheet says q=2, q=0.4 — what is this number actually saying, and why do automotive motors love fractional q?

### 是什么
q is the slots per pole per phase — after distributing the stator slots among poles and phases, how many slots each phase gets under each pole (q = Z/2pm); it is the first parameter that quantifies the degree of distribution and steers waveform quality. It exists because a three-phase winding is symmetric only if the slots are spread evenly around the circumference, and how far they are spread (the magnitude of q) simultaneously decides whether the fundamental adds up fully and whether harmonics cancel each other.

### 别名
Slot distribution ratio、Slots per pole per phase distribution、q value、Slot allocation per pole per phase

### 正文分点
#### Reading the definition
One pole pair p means 2 poles, three phases m=3, and the stator has Z slots: q = Z/(2pm). There are two equivalent readings: "how many slots each phase occupies under one pole" — q=2 means two slots per phase under every pole, so the coils of each phase are stretched around the bore; or "how many slot positions each pole-phase gets" — q=0.4 means only 0.4 of a slot, so it takes five poles to accumulate 2 slots. For symmetry Z must be a multiple of 3; write q as a lowest-terms fraction q = b + c/d and the denominator d must not be a multiple of 3 (d=3, 6, 9… gives an asymmetric three-phase set) — that is the first screening rule for slot-pole pairings.

The electrical angle between adjacent slots is α = p×360°/Z. For 12 slots and 10 poles, α = 5×30° = 150°: adjacent slot EMFs differ by 150°, which is exactly why a q=0.4 winding cannot drop tidy 60° phase belts into slots the way q=2 can — belt boundaries often fall between two slots, and slots must be "lent" to a neighbouring phase by a double layer or a special connection.

#### Integer-slot and fractional-slot families
When q is an integer (8 poles/48 slots, q=2; 4 poles/24 slots, q=2) it is an integer-slot winding: a fixed number of slots per phase under every pole, tidy 60° phase belts, a clear repetition period, mature design and process; the price is that tooth harmonics (orders of the ν = Z/p ± 1 family) arrive in ranks, the more so the smaller q is. How to pick the slot-pole pairing from the candidates belongs to [[slot-pole-combination|Slot-Pole Combination]].

When q is a proper fraction (8 poles/12 slots, q=0.5; 10 poles/12 slots, q=0.4) it is a fractional-slot winding: the slot count is deliberately out of step with the pole count, each pole-phase gets less than one slot, and the coils are mostly concentrated windings slipped over single teeth. The price is sub-harmonics in the MMF (orders below the fundamental, set by the denominator of q) that bring low-frequency vibration and extra iron loss, suppressed by the pairing and by double-layer staggering; the gain is short end turns, few slots and low cogging torque, which is why automotive and servo motors use this family heavily.

A non-integer q greater than 1 (1.5, 2.5) is a fractional-slot distributed winding, common in low-speed direct-drive machines and hydro generators: it keeps the waveform benefit of distribution and short pitching while letting the slot count match the pole count, at the price of a more complicated coil arrangement and connection.

#### The q ledger: waveform and losses
The larger q is (the wider the distribution), the smaller the phase difference between adjacent slot voltages, so the fundamental adds up with a controlled discount and harmonics average out more cleanly — the air-gap MMF approaches a sine. But at a given pole count a larger q means more slots and smaller slots: insulation takes a bigger share, slot fill drops, and winding labour rises. A small q (especially fractional concentrated windings) has weak distribution, so harmonic and sub-harmonic suppression must come from the pairing itself; in exchange the end turns are short, copper use is low and the process is simple. The bill lands on efficiency, temperature rise and vibration noise — not merely on the calculation sheet. The exact fundamental discount is the job of [[distribution-factor|Distribution Factor]].

#### Dimension chain: slot count, tooth width, slot width, slot pitch angle
Once q and the pole count are fixed, Z is locked: Z = 2pmq, and it must be a multiple of 3. Z is chained to the stator bore D: around the circumference approximately πD = Z(b_t + b_s), with b_t the tooth width and b_s the slot width. At a fixed bore, more slots make both tooth and slot narrower — tooth width sets the tooth flux density (iron loss and saturation), slot width sets how much copper fits (slot fill and output), and the two trade against each other. The slot pitch angle α = p×360°/Z further sets the phase difference between adjacent slot EMFs, so q is not an isolated parameter but the point where pole count, slot count, tooth width, slot width and slot pitch angle are tied into a dimension chain that must be fixed together. That is why changing q usually forces a rework of the lamination, the core length and the winding scheme at the same time.

#### Common variants (typology)
Sort by how the slots are spread; match the family first when selecting:
- Integer-slot, small q (q=2–5): 60° phase belts, the default family for industrial induction motors and ordinary generators; tidy arrangement, predictable harmonic spectrum, the easiest process.
- Integer-slot, large q (q≥4): common in low-speed large-diameter machines; finer distribution and better waveform, paid for with many small slots and a high insulation share.
- Fractional-slot concentrated windings (q<0.5): 8 poles/12 slots q=0.5, 10 poles/12 slots q=0.4, 12 poles/10 slots q≈0.28; one coil per tooth, short end turns, high slot fill — the common family for automotive drives and servos.
- Fractional-slot distributed windings (non-integer q>1, e.g. 1.5, 2.5): keep short pitching and distribution, used in hydro generators and low-speed direct-drive wind power.
- Unit machine: take t = gcd(Z, p); the whole machine is t repetitions of an identical unit machine. The larger t is, the more repetitions, the fewer low-order harmonics, and the simpler design and process. The denominator d of q is not the same thing as the unit count t: first group the candidates by t, then compute q and the harmonics for each.

#### How to use the standards
- Terminology: GB/T 2900.25-2008 "Electrotechnical terminology — Rotating electrical machines" fixes the definitions of pole pitch, coil pitch and winding; the formula for q lives in textbooks, but drawings, test reports and contracts must align their terms to this standard so that "slots per pole per phase" is never confused with "slots per pole".
- Performance and temperature rise: the harmonic loss caused by a small q shows up as low efficiency and high temperature rise, judged against GB/T 755-2025 "Rotating electrical machines — Rating and performance" (resistance-method limits: 80 K for class B, 105 K for class F, 125 K for class H).
- Testing: GB/T 1032-2023 "Test methods for three-phase induction motors" lists no-load, locked-rotor, heat test, losses and efficiency, and the impulse-voltage inter-turn test; whether a q is good or bad is settled by these test data.
- Inter-turn insulation: a fractional-slot concentrated winding has few turns per slot and short end turns, so winding quality matters more; random-wound windings are compared by impulse voltage per GB/T 22719.1-2008 "Inter-turn insulation of random-wound AC low-voltage machines — Part 1: Test methods" (for rated voltages up to 1140 V).

#### Failure modes and field criteria
- Wrong slot-pole pairing (denominator d of q a multiple of 3, or Z not a multiple of 3): the three phases are asymmetric, no-load current is unbalanced and one phase runs hotter. Criterion: the three DC resistances match yet the no-load currents clearly differ — after ruling out broken strands and bad contacts, the asymmetry points to the slot-pole and magnetic circuit.
- Excessive sub-harmonics from a fractional q: low-frequency electromagnetic vibration and noise, with spectral peaks near 1/d of the fundamental. Criterion: the vibration exceeds the limits of GB/T 10068-2020 "Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits", and the peak frequency matches the sub-harmonic order computed from the pairing.
- Tooth harmonics in ranks (integer q too small): high no-load current and iron loss, temperature rise beyond the GB/T 755-2025 limits, and cogging torque causing low-speed crawl. Criterion: no-load loss above a same-frame reference machine, and the noise and torque-ripple frequencies sit on the tooth-harmonic orders.
- Early inter-turn degradation: a fractional-slot concentrated winding has short end turns and few turns, so a scratched strand first shows up as a three-phase mismatch in the impulse waveform; judged by the comparison method of GB/T 22719.1-2008. A burnt winding is already the late stage.
- Field pitfall: q is not directly measurable; in the field it can only be back-calculated from slot count and pole count. If auxiliary or ventilation slots are counted while stripping the machine, q comes out wrong and a healthy pairing is misread as a design defect.

Boundary: this card only covers the definition of q, the integer and fractional families, the dimension chain and the acceptance route. Choosing the slot-pole combination belongs to [[slot-pole-combination]], turning q into a discount factor belongs to [[distribution-factor]], and reading the phase-belt width per pole belongs to [[phase-belts-60]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Slot-sequence orthographic projection of slots per pole per phase (stator circumference unrolled along the air gap into a straight line): the upper row shows integer q=2, where six slots form one pole pitch and each phase takes two adjacent slots; the lower row shows fractional q=0.4, where the same six slots span five pole pitches and dashed pole boundaries cut through the U/V/W phase groups; colours only mark phase ownership, proportions schematic">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <text x="252" y="38" text-anchor="middle" font-size="12" fill="var(--text-2)">1 pole pitch (6 slots)</text>
    <line x1="150" y1="46" x2="354" y2="46" stroke="var(--text-2)" stroke-width="1.2"/>
    <line x1="150" y1="44" x2="150" y2="50" stroke="var(--text-2)" stroke-width="1.2"/>
    <line x1="354" y1="44" x2="354" y2="50" stroke="var(--text-2)" stroke-width="1.2"/>
    <text x="14" y="78" fill="var(--text)">q=2 integer</text>
    <line x1="96" y1="76" x2="158" y2="74" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="150" y="56" width="34" height="36" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <rect x="184" y="56" width="34" height="36" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <rect x="218" y="56" width="34" height="36" fill="var(--orange)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <rect x="252" y="56" width="34" height="36" fill="var(--orange)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <rect x="286" y="56" width="34" height="36" fill="var(--green)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <rect x="320" y="56" width="34" height="36" fill="var(--green)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <text x="252" y="124" text-anchor="middle" font-size="12" fill="var(--text-2)">5 pole pitches (6 slots)</text>
    <line x1="150" y1="132" x2="354" y2="132" stroke="var(--text-2)" stroke-width="1.2"/>
    <line x1="150" y1="130" x2="150" y2="136" stroke="var(--text-2)" stroke-width="1.2"/>
    <line x1="354" y1="130" x2="354" y2="136" stroke="var(--text-2)" stroke-width="1.2"/>
    <text x="14" y="164" fill="var(--text)">q=0.4 fraction</text>
    <line x1="104" y1="162" x2="158" y2="160" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="150" y="142" width="34" height="36" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <rect x="184" y="142" width="34" height="36" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <rect x="218" y="142" width="34" height="36" fill="var(--orange)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <rect x="252" y="142" width="34" height="36" fill="var(--orange)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <rect x="286" y="142" width="34" height="36" fill="var(--green)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <rect x="320" y="142" width="34" height="36" fill="var(--green)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <g stroke="var(--text-2)" stroke-width="1.2" stroke-dasharray="3 3">
      <line x1="190.8" y1="136" x2="190.8" y2="178"/>
      <line x1="231.6" y1="136" x2="231.6" y2="178"/>
      <line x1="272.4" y1="136" x2="272.4" y2="178"/>
      <line x1="313.2" y1="136" x2="313.2" y2="178"/>
    </g>
    <text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--text-3)">Blue U, orange V, green W: 6 slots span 1 vs 5 poles</text>
  </g>
</svg>
```

### 一句话
q=2 takes two slots; q=0.4 rotates every slot

### 使用场景
**什么时候用**
- Reading a design sheet or paper's slot-pole table: compute q first to identify the winding family
- Estimating waveform and cogging risk with a first-order distribution judgment
- Giving quantitative language when asked why the automotive motor picked that slot count
- Screening a candidate pairing: check that Z is a multiple of 3 and the denominator of q is not a multiple of 3

**什么时候不用**
- You need how much q discounts the fundamental — the distribution-factor card
- You are choosing among candidate slot-pole pairings — the pairing card
- You are deciding how to wind the end turns — the concentrated/distributed and layer cards

### 主线位置
当前: 3
标题: 拆解部件
说明: The core parameter of winding design: one q splits integer-slot and fractional-slot families

1. Learn to compute —— q = Z/2pm, slots spread over poles and phases
2. Sort two families —— integer-slot ranks tidy; fractional slots stagger to break harmonics
3. Tie to waveform —— larger q means wider distribution and better averaging
4. Read magnitudes —— industrial q=2–5; automotive hairpins like small fractional q

### 容易混淆
- vs **Slot-pole combination**：the combination is the selection problem (which pair to choose); q is just one number describing the pair, and the choice also weighs tooth harmonics, balance and process.
- vs **Distribution factor**：the distribution factor converts q into a discount ratio; q is the parameter, the factor is the result.
- vs **Phase belt**：a phase belt describes the angular span each phase occupies per pole (60° belts and so on); q counts slots, a belt measures degrees.

### 选择题
For a three-phase stator with 10 poles and 12 slots, what is q?
- A. 1.2
- B. 0.4
- C. 2.5
- D. 1.0
答案: B
解析: q = Z/(2pm) = 12/(2×5×3) = 0.4 — a classic fractional-slot concentrated configuration; mistakes usually come from mishandling 2p.

### 接下来学什么
- [[distribution-factor]] —— convert q into the fundamental's actual discount
- [[slot-pole-combination]] —— how to choose among candidates; q is only one criterion

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.1 "Composition principles and classification of AC windings" and Sec. 4.5 "Higher harmonics in induced EMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. 1997 (2016 reprint), Ch. 6 on fractional-slot windings and slot-pole combinations: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 2900.25-2008 Electrotechnical terminology — Rotating electrical machines: National Technical Committee for Rotating Machinery Standardization, AQSIQ and SAC, 2008 (definitions of pole pitch, coil pitch and winding)
- GB/T 755-2025 Rotating electrical machines — Rating and performance: SAMR and SAC, 2025 (temperature-rise and performance limits)
- GB/T 1032-2023 Test methods for three-phase induction motors: SAMR and SAC, 2023 (no-load, heat test, losses and efficiency, impulse-voltage inter-turn test)
- GB/T 22719.1-2008 Inter-turn insulation of random-wound AC low-voltage machines — Part 1: Test methods: AQSIQ and SAC, 2008 (rated voltages up to 1140 V)
- GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits: SAMR and SAC, 2020

