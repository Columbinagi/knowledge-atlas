## 846. Case A: Requirement to Winding

- id: `case-a-requirement-to-winding`
- 主题: `t8`

### 你可能会说

> The theory is all read — given a real motor requirement, where does step one actually start?

### 是什么
Case A takes an imaginary industrial PMSM requirement (no product, vendor or prices) through "requirement → specification → slot-pole → winding" in four steps, laying out each step's input, judgment and output — watching a one-line requirement grow into a parameter set. All numbers are teaching values, for demonstrating magnitude and flow only. Why it exists: in real design the thing most often missed is not the calculation but a judgment that was never made explicit — laying out each step's input, criterion and output is the only way to see which step was guesswork.

### 别名
Case walkthrough、Design walkthrough (requirements)、Requirement-to-parameters、Teaching case A

### 正文分点
#### Input: a one-line requirement
Imagined requirement: constant-torque load, 1500 r/min rated, 7.5 kW-class rated power, 380 V AC via an inverter, IP54, continuous duty S1, maximum speed 1800 r/min.
Translation rules: every word must become a measurable, acceptance-ready target, with the governing standard named —
- S1 continuous duty: per the duty classification of GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, S1 means running under constant load until thermal equilibrium;
- IP54: per GB/T 4942-2021 Degrees of Protection Provided by the Integral Design of Rotating Electrical Machines (IP Code) — Classification, first digit 5 is dust-protected and second digit 4 is splash-proof;
- 380 V / 50 Hz: rated voltage and frequency, which directly set the voltage window for the turn count;
- frame size and mounting: look up the frame from power and pole count per GB/T 4772.1-2025 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers and Flange Numbers, and express the mounting arrangement with an IM code per GB/T 997-2022 Classification of Types of Construction, Mounting Arrangements and Terminal Box Position (IM Code), e.g. IM B3 — table results are those in the standard text;
- reference conditions: the reference operating conditions of GB/T 755-2025 are a coolant temperature of 40 ℃ and an altitude of 1000 m; beyond them the machine must be derated.
Output: rated torque T = 9550 × P ÷ n = 9550 × 7.5 ÷ 1500 ≈ 47.75 N·m (P in kW, n in r/min).
Missing-information checklist (always ask in a real project): cooling method (self-ventilated / forced air / water), ambient temperature and altitude, overload multiple and duration, mounting attitude, load inertia. Miss one of these and the later slot-pole and winding choices may all be wrong — surfacing the unstated is the move Case A most wants to teach.

#### Judgment 1: pole pairs
1500 r/min corresponds to 2 pole pairs (4 poles) at 50 Hz synchronous speed: f = n × p ÷ 60 = 1500 × 2 ÷ 60 = 50 Hz — mains-friendly, gentle iron loss (see [[speed-frequency-pole-pairs|Speed, Frequency and Pole Pairs]] and [[pole-pairs-in-pmsm|Pole Pairs in a PMSM]]).
Other pole counts cost more: a 6-pole (3 pole pairs) machine at 1500 r/min needs 75 Hz, raising iron loss, shrinking the switching-to-fundamental ratio of the inverter and increasing harmonic currents; a 2-pole machine has a 3000 r/min synchronous speed and does not fit; 8 poles run slower and suit direct drive but need a gearbox or a bigger frame. Output: the 4-pole route.

#### Judgment 2: slot-pole pairing
4-pole candidates are 24 slots (q = 2) and 36 slots (q = 3) — q = Q ÷ (2p × m): 24 ÷ (4 × 3) = 2 and 36 ÷ (4 × 3) = 3, both integral and both windable as balanced windings.
- 24 slots: larger slots, easy insertion, cheaper lamination and winding; but fewer slots per pole per phase means higher space harmonics, and the cogging period is LCM(4, 24) = 24 per revolution.
- 36 slots: lower harmonics and a cogging period of LCM(4, 36) = 36 per revolution (finer periods, lower amplitude), hence better NVH; the price is more slot shaping and winding hours, and smaller slot area.
Choosing "efficiency and NVH first, medium volume": 36 slots, double-layer lap winding (see [[slot-pole-combination|Slot-Pole Combination]] and [[slots-per-pole-per-phase|Slots per Pole per Phase]]). Output: 4 poles, 36 slots.

#### Judgment 3: winding initials
Four sub-steps, each with its input and criterion:
1. Current initial: I = P ÷ (√3 × U × cosφ × η) = 7500 ÷ (1.732 × 380 × 0.9 × 0.92) ≈ 13.8 A (cosφ = 0.9, η = 0.92 are teaching assumptions); phase voltage U_ph = 380 ÷ √3 ≈ 219.4 V.
2. Wire gauge: for self-ventilation take current density J = 5 A/mm² (teaching assumption; industrial motors commonly run 4–6 A/mm² depending on cooling) → conductor area A_c = 13.8 ÷ 5 ≈ 2.76 mm² → d = √(4A_c ÷ π) ≈ 1.87 mm → choose standard 1.9 mm wire (area 2.84 mm²), giving J = 13.8 ÷ 2.84 ≈ 4.9 A/mm².
3. Turns: E_ph = 4.44 × f × N_ph × k_w × Φ (f = 50 Hz, winding factor k_w = 0.96 and flux per pole Φ = 0.012 Wb are teaching assumptions) → N_ph = 219.4 ÷ (4.44 × 50 × 0.96 × 0.012) ≈ 86 turns. With 36 slots, double-layer lap, 12 coils per phase and a = 1 parallel path → turns per coil N_c = 86 ÷ 12 ≈ 7.2 → take 7, giving N_ph = 84.
4. Slot fill: 2 layers × 7 turns = 14 conductors per slot, net copper 14 × 2.84 ≈ 39.8 mm²; with a slot area of about 110 mm² (illustrative), net fill ≈ 0.36, feasible; beyond that, change the slot shape or split the strand.
Output: 4 poles, 36 slots, double-layer lap, 7 turns per coil, φ1.9 mm single strand, a = 1 (see [[turns-and-wire-sizing|Turns and Wire Sizing]] and [[slot-fill-factor|Slot Fill Factor]]).

#### Voltage-window check: 86 turns or 72 turns
At 86 turns, the line back-EMF at 1500 r/min is about 380 V; at the 1800 r/min maximum it becomes about 380 × 1.2 = 456 V. After rectifying 380 V AC the DC bus is about 513–540 V, and SVPWM can deliver a maximum line voltage of only about 360–382 V r.m.s. (of the order of U_dc ÷ √2) — 456 V is far beyond it, so the machine must field-weaken (negative id) or reduce turns.
Working back from the maximum speed: N_ph′ = 86 × 382 ÷ 456 ≈ 72 turns → 6 turns per coil. At that point the 1800 r/min line back-EMF is about 382 V, exactly at the ceiling with no margin, so 70 turns is preferable to keep about 3% margin.
The trade-off: 86 turns uses the full voltage at rated speed and has lower copper loss, but needs field weakening at high speed and the weakening current raises copper loss; 70–72 turns needs no weakening, but the same torque takes about 19% more current (86 ÷ 72 ≈ 1.19) and copper loss rises by about 42% (I²). This case is dominated by the constant-torque band with only brief top speed, so 86 turns plus field-weakening capability is chosen; if the high-speed band were long, 70 turns. The criterion is the share of the constant-power band in the duty cycle, not the rated point alone.

#### Common variants (typology)
The same requirement hands over different initial tables on different routes:

| Choice | What it gains | What it costs |
|---|---|---|
| 4 poles (1500 r/min @50 Hz, this case) | Mains-friendly, low iron loss, no high fundamental for the inverter | Less volume and torque density than multi-pole at the same power |
| 6 poles (1000 r/min @50 Hz; 75 Hz for 1500 r/min) | Higher torque density, shorter end turns | Higher frequency → more iron loss and harmonics, worse switching ratio |
| 8 poles (750 r/min @50 Hz) | Low-speed direct drive, may drop the gearbox | Higher frequency or bigger frame, short winding pitch |
| 24 slots (q = 2) | Large slots, easy insertion, low cost | Higher harmonics, 24 cogging periods per revolution |
| 36 slots (q = 3, this case) | Low harmonics, 36 cogging periods per revolution, good NVH | More slot shaping and winding hours |
| Single-layer winding | High slot fill, short ends, cheap | Higher harmonics and leakage reactance; suits small ratings |
| Distributed vs concentrated | Distributed has lower harmonics and noise | Longer ends, more copper loss and labour |
| SPM vs IPM | SPM is simple and cheap | IPM has saliency, a wider field-weakening range and better high-speed efficiency |

#### Failure and field criteria
- Too few turns: current rises for the same torque, copper loss rises with I², and temperature rise exceeds the class-F limit (judged per GB/T 755-2025, of the order of 105 K by the resistance method, exact figures in the standard text). Criterion: temperature-rise test result against rated current.
- Too many turns: at high speed the back-EMF exceeds what the bus can deliver, weakening current grows, the voltage loop saturates and high-speed torque collapses. Criterion: the external-characteristic curve bends down early in the constant-power band, bus-voltage utilization above 95%.
- Too small a gauge: current density above 6 A/mm² (order-of-magnitude ceiling for self-ventilation) and temperature rise over limit. Criterion: heat test and resistance-derived temperature.
- Excess slot fill: insulation is scraped during insertion, causing turn-to-turn shorts. Criterion: failed surge test and dropping insulation resistance (test methods belong to t9).
- Wrong pole count: a 6-pole machine on a 50 Hz supply actually runs at 1000 r/min; or running at 75 Hz raises iron loss and harmonic current. Criterion: no-load speed and back-EMF frequency do not match.
- Unchecked slot-pole pairing: cogging torque above 2%–3% of rated torque (typical value) gives low-speed crawling and poor NVH. Criterion: low-speed no-load current ripple and vibration.

#### How to use the standard clauses
GB/T 755-2025 governs rating and performance (S1, temperature-rise limits, reference conditions); GB/T 4942-2021 governs the IP code; GB/T 4772.1-2025 governs frame-to-power correspondence; GB/T 997-2022 governs mounting arrangements and IM codes. All four must enter the targets at the requirement stage, not be added after the drawings — added late, the frame, mounting and protection all have to be redone. The winding and slot-pole calculation methods themselves (winding factor, harmonic analysis) are electrical-machine textbook content and map to no mandatory national-standard clause.

Boundary: this card covers only the requirement → specification → slot-pole → winding-initials stretch; magnetic, thermal and mechanical checks belong to [[case-b-em-thermal-mechanical|Case B]], prototype iteration to [[case-c-prototype-iteration|Case C]], and single-step mechanics to the respective theory cards (pole pairs, pairing, winding, slot fill).

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Case A's four steps top to bottom: the one-line requirement becomes a torque target of 47.7 N·m, the low-speed band fixes 4 poles and criteria pick 36 slots, then the voltage window and current density give turns and gauge initials; arrows run downward and each step hands over one checkable output">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="76" y="26" width="248" height="34" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="200" y="48" text-anchor="middle" fill="var(--text)">7.5 kW · 1500 r/min · 380 V</text>
    <path d="M194 62 L200 72 L206 62 Z" fill="var(--gray-4)"/>
    <line x1="200" y1="60" x2="200" y2="68" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="76" y="74" width="248" height="34" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="200" y="96" text-anchor="middle" fill="var(--text)">T ≈ 47.7 N·m</text>
    <path d="M194 110 L200 120 L206 110 Z" fill="var(--gray-4)"/>
    <line x1="200" y1="108" x2="200" y2="116" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="76" y="122" width="248" height="34" rx="6" fill="var(--brand)" fill-opacity=".14" stroke="var(--brand)" stroke-width="2.2"/>
    <text x="200" y="144" text-anchor="middle" fill="var(--text)">4 poles · 36 slots (q=3)</text>
    <path d="M194 158 L200 168 L206 158 Z" fill="var(--gray-4)"/>
    <line x1="200" y1="156" x2="200" y2="164" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="76" y="170" width="248" height="34" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="200" y="192" text-anchor="middle" fill="var(--text)">Turns + gauge initials</text>
    <text x="200" y="220" text-anchor="middle" font-size="12" fill="var(--text-3)">Teaching values only; next stop Case B</text>
  </g>
</svg>
```

### 一句话
Requirement to torque, torque to slots, slots to winding — four steps with outputs.

### 使用场景
**什么时候用**
- First time stringing theory into actual design moves
- Teaching newcomers what each step takes in and hands over
- Auditing your own concept for a missing explicit judgment

**什么时候不用**
- Looking for a real product's parameters — every number here is a teaching value
- Single-step mechanics — the respective theory cards
- How the check stage runs — see [[case-b-em-thermal-mechanical|Case B]]

### 主线位置
当前: 4
标题: Learn the design
说明: Case trilogy one: the front half of "learn the design" walked as a real path

1. Requirement conversion —— T = 9550 × P ÷ n
2. Poles from speed —— mains-friendly frequency first
3. Pairing by criteria —— balance + ripple + cost
4. Winding initials —— voltage and current windows

### 容易混淆
- vs **Case B**：A stops at winding initials (concept), B starts at the magnetic check (verification) — division of labor, no overlap.
- vs **Selection catalogs**：catalogs give ready part numbers; this case shows "how the parameters were derived" — the learning object is the process, not the result.
- vs **Imaginary numbers**：every figure is a magnitude demo; a real design gives every number its own provenance and check.

### 选择题
Which inputs directly produce the case's "rated torque ≈ 47.7 N·m"?
- A. Pole pairs and slot count
- B. Rated power 7.5 kW and rated speed 1500 r/min
- C. Voltage 380 V and IP54
- D. Magnet grade
答案: B
解析: T = 9550 × P ÷ n converts power-speed into torque: 7.5 kW and 1500 r/min give the torque directly; poles and magnets decide whether the machine can deliver it, but take no part in the conversion itself.

### 接下来学什么
- [[case-b-em-thermal-mechanical]] —— winding initials enter the check chain: magnetic, thermal, mechanical
- [[requirements-and-specs]] —— revisit step one's translation rules

### 来源
- Electrical Machinery, 5th ed., Ch. 4 "AC windings, their EMF and MMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- Modern Permanent Magnet Motor Theory and Design (1st ed. 1997; 2016 reprint), Ch. 6 "Basic theory of PM synchronous motors and line-start PM synchronous motors", 6.2 Structure of PM synchronous motors: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance：State Administration for Market Regulation / Standardization Administration of China, 2025
- GB/T 4942-2021 Degrees of Protection Provided by the Integral Design of Rotating Electrical Machines (IP Code) — Classification：State Administration for Market Regulation / Standardization Administration of China, 2021
- GB/T 4772.1-2025 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers and Flange Numbers：State Administration for Market Regulation / Standardization Administration of China, 2025
- GB/T 997-2022 Classification of Types of Construction, Mounting Arrangements and Terminal Box Position (IM Code)：State Administration for Market Regulation / Standardization Administration of China, 2022
