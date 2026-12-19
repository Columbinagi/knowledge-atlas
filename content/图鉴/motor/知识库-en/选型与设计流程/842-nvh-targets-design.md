## 842. NVH Targets

- id: `nvh-targets-design`
- 主题: `t8`

### 你可能会说

> "A bit quieter" is not a specification — how are NVH targets written so they can actually be judged?

### 是什么
NVH (Noise, Vibration, Harshness — the umbrella for what is heard and felt) targets turn "sounds/feels wrong" into judgeable specifications: sound-level limits, vibration-velocity limits, and frequency-band requirements (electromagnetic orders and mechanical bands governed separately); the motor body's NVH battlefield is the electromagnetic force waveform, and the design handles should engage as early as the slot-pole stage. Why it exists: NVH is a subjective sensation, and only targets written as measurable, judgeable, contract-ready clauses can veto a concept at design stage and pass or fail a machine at acceptance.

### 别名
Noise-vibration targets、Acoustic specs、NVH specification、Quietness targets

### 正文分点
#### How to write them
An NVH target must be written as four measurable parts that can go into a technical agreement: ① total level — A-weighted sound pressure level in dB(A) or sound power level, with measuring point and distance stated; ② band/order limits — given separately for electromagnetic orders, rotation frequency and fan blade-passing frequency; ③ measuring point and distance — a free-field point source drops 20lg2≈6 dB per doubling of distance, so a dB(A) figure without distance is not comparable; ④ duty — rated, peak and maximum speed each get their own figure, because noise varies with both speed and current.
A bare total level misses single-frequency spikes: a narrow-band whine is a tiny share of the total yet the main source of complaints — so the limit must be written as "total plus band" in pairs (see [[motor-noise-nvh|Noise and NVH]] and [[vibration-limit-standards|Vibration Limit Standards]]).

#### Electromagnetic sources
Cogging torque and radial force waves excite stator deformation at order frequencies. The lower the spatial order of the radial force wave (orders 1–4), the more the stator bends as a whole (oval, triangle) and the higher the radiation efficiency; high-order waves only make the stator vibrate locally and radiate little. So low-order waves are the main culprit; the slot-pole pairing sets the order structure and skew/segmentation shrink amplitudes (see [[cogging-torque|Cogging Torque]], [[rotor-skew-and-segmentation|Rotor Skew and Segmentation]], [[slot-pole-combination|Slot-Pole Combination]]) — NVH criteria belong in the concept-stage pairing choice, not post-prototype patching.
Inverter supply adds the switching frequency and its sidebands: if the switching frequency lands on a structural mode, or inside the 1–5 kHz range where the ear is most sensitive, the result is a piercing high-frequency squeal. NVH criteria must therefore list the controller switching frequency as an interface condition (see [[inverter-matching|Inverter Matching]]).

#### Mechanical and aero
Bearing noise (clearance and preload, worse after electrical erosion), rotor unbalance (1× rotation-frequency vibration), fan aero noise (broadband; blade-passing frequency = blade count × rotation frequency) — treat by source, never blame everything on electromagnetics (see [[fan-cowl-and-fan|Fan Cowl and Fan]] and [[rotor-balancing|Rotor Balancing]]).

#### Order frequencies: a worked example
Take 4 poles, 36 slots, rated 1500 r/min, maximum 6000 r/min:
- mechanical rotation frequency f_r = n/60: 25 Hz rated, 100 Hz maximum;
- electrical frequency f_e = p·f_r (p = 2 pole pairs): 50 Hz rated, 200 Hz maximum; the lowest-order radial force wave is about 2f_e, i.e. 100 Hz / 400 Hz;
- cogging period = LCM(2p, Q) = LCM(4, 36) = 36 per revolution, so 36×25 = 900 Hz rated and 3600 Hz at maximum speed (the same figure as the 36-slot passing frequency);
- a 9-blade fan has blade-passing frequency 9×f_r: 225 Hz rated, 900 Hz maximum.
Criterion: compare these excitation frequencies with the stator/frame structural modes; a separation below 15%–20% is judged a resonance risk (engineering rule of thumb, not a standard limit). Example (illustrative values): if the 900 Hz slot-passing frequency is only about 5% away from a stator mode at 950 Hz, changing the slot count, adding ribs or skewing is cheaper than adding isolation after the prototype — and because the excitation frequency follows speed while the modal frequency stays fixed, the two may meet again near maximum speed, so sweep the whole operating speed range rather than checking the rated point only.

#### Verification and criteria
Semi-anechoic or acoustic-room testing (see [[vibration-noise-test|Vibration and Noise Test]]). Measuring points, environment and background-noise correction follow GB/T 10069.1-2006 Measurement and Limits of Noise of Rotating Electrical Machines — Part 1: Measurement Methods. Noise limits follow GB/T 10069.3-2024 Measurement and Limits of Noise of Rotating Electrical Machines — Part 3: Noise Limits, which grades limits by frame size, cooling method and load condition; the exact figures are those in the standard text. Vibration is measured and graded A/B (velocity r.m.s., mm/s) per GB/T 10068-2020 Mechanical Vibration of Rotating Electrical Machines with Shaft Heights of 56 mm and Above — Measurement, Evaluation and Limits; that standard applies to machines with shaft centre height 56 mm and above, and smaller or automotive machines may refer to its measurement and evaluation methods with applicability stated in the agreement. Electric-vehicle drive-motor systems must additionally meet the noise requirements of GB/T 18488-2024 Electric Drive Motor Systems for Electric Vehicles.
Acceptance clauses are written once and for all: measuring point, distance, duty, background-noise threshold, limit and reject rule (see [[design-output-bom-drawings|Design Outputs]]).

#### Common variants (typology)
All aiming at "low noise", but different routes carry different costs:

| Variant | What NVH gains | What it costs |
|---|---|---|
| 24-slot/4-pole (q = 2) | Fewer slots, cheaper lamination and winding | Low slot-passing frequency (600 Hz at 1500 r/min), closer to structural modes; higher harmonic content |
| 36-slot/4-pole (q = 3) | Low harmonics, 36 cogging periods per revolution, finer noise | More slot shaping and winding labour |
| 48-slot/8-pole | Higher force order (order 8), lower radiation efficiency | Slot-passing frequency rises to 1200 Hz, closer to switching sidebands |
| Straight vs skewed/segmented | Skew cuts cogging and force amplitudes; whine drops clearly | Skew factor below 1 (mean torque drops), more complex process |
| Distributed vs concentrated winding | Distributed winding has fewer MMF harmonics and lower noise | Longer end turns, more copper loss and volume |
| Air-cooled vs water-cooled | Water cooling has no fan aero noise and a well-damped frame | Adds water circuit, sealing and cost |

#### Failure and field criteria
- Single-frequency whine: one narrow peak far above its neighbouring bands, with an order matching the slot-pole or switching frequency; subjectively "piercing" rather than "loud". Criterion: if that order peak exceeds the band limit the machine fails, even when the total level passes.
- Resonance roar: appears only in one speed band and disappears beyond it; on an order-tracking plot the peak frequency does not move with speed but stays at a structural mode frequency, which means structural resonance rather than stronger excitation. Criterion: no resonance point inside the operating speed range, or the resonance peak below the limit.
- Bearing noise: continuous high-frequency "hiss" or periodic "clicks" with bearing temperature rising; teardown shows raceway spalling or indentation. Criterion per GB/T 10068-2020 vibration evaluation plus bearing temperature trend.
- Electromagnetic squeal rising with current: light at no load, heavy under load; on a load step the order amplitude rises roughly with the square of current — electromagnetic force, not a mechanical part.
- Fan noise: strongly speed-related, a broadband lift that drops clearly when the fan is removed (see [[fan-cowl-and-fan|Fan Cowl and Fan]]).

#### How to use the standard clauses
GB/T 10069.1-2006 governs "how to measure" (points, environment, background correction); GB/T 10069.3-2024 governs "how much" (frame size, cooling method, load grading); GB/T 10068-2020 governs vibration measurement and evaluation; GB/T 18488-2024 governs the technical requirements for automotive drive-motor systems. Using a measurement standard as a limit, or a vibration limit to judge noise, is a misapplied clause.

Boundary: this card covers only how NVH targets are written, how the electromagnetic/mechanical/aero sources are separated, how order frequencies are calculated and how acceptance enters the agreement; noise mechanics is [[motor-noise-nvh]], test methods are [[vibration-noise-test]], cogging mechanics is [[cogging-torque]] and the inverter side is [[inverter-matching]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Two noise signatures compared (chart view): electromagnetic noise is a train of narrow spikes, mechanical and aero noise is a continuous broadband band; one limit line is crossed by the electromagnetic spikes, so a bare total level misses narrow peaks">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="128" y="66" width="250" height="44" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="128" y="132" width="250" height="44" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <path d="M154 110 L160 50 L166 110 Z" fill="var(--orange)"/>
    <path d="M196 110 L200 86 L204 110 Z" fill="var(--orange)"/>
    <path d="M236 110 L240 96 L244 110 Z" fill="var(--orange)"/>
    <path d="M278 110 L284 74 L290 110 Z" fill="var(--orange)"/>
    <path d="M320 110 L326 100 L332 110 Z" fill="var(--orange)"/>
    <path d="M128 176 L128 158 Q152 142 176 160 Q198 174 222 154 Q248 134 272 158 Q296 176 320 150 Q344 128 368 156 L378 158 L378 176 Z" fill="var(--green)" fill-opacity=".16" stroke="var(--green)" stroke-width="1.6"/>
    <line x1="128" y1="60" x2="378" y2="60" stroke="var(--gray-5)" stroke-width="1.4" stroke-dasharray="6 4"/>
    <text x="132" y="52" fill="var(--text-3)" font-size="12">Limit</text>
    <text x="120" y="92" text-anchor="end" fill="var(--text)">EM</text>
    <line x1="124" y1="88" x2="128" y2="88" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="120" y="158" text-anchor="end" fill="var(--text)">Mech/aero</text>
    <line x1="124" y1="154" x2="128" y2="154" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="206" text-anchor="middle" font-size="12" fill="var(--text-3)">A bare total misses spikes crossing the limit</text>
  </g>
</svg>
```

### 一句话
EM noise spikes narrow, mechanical noise spreads wide — judge by band.

### 演示注解

Figure note: chart view — narrow EM spikes versus broadband mechanical noise.

### 使用场景
**什么时候用**
- Writing noise/vibration clauses (with band requirements) at spec stage
- Invoking NVH criteria in slot-pole and skew decisions
- Localizing whine/roar sources by frequency band

**什么时候不用**
- Noise mechanics in detail — see [[motor-noise-nvh|Noise and NVH]]
- Test methods — see [[vibration-noise-test|Vibration and Noise Test]]
- Cogging mechanics — see [[cogging-torque|Cogging Torque]]

### 主线位置
当前: 4
标题: Learn the design
说明: The design chain's acoustic dimension: NVH criteria start vetoing concepts at the pairing stage

1. Write the spec —— total + band, in pairs
2. EM-side handles —— pairing/skew engaged early
3. Mechanical split —— bearings/balance/fan each their own
4. Contractual acceptance —— points and duty into the agreement

### 容易混淆
- vs **"Total level OK = quiet"**：a passing total level with a narrow spike still feels bad — band limits are mandatory, not a bonus.
- vs **A-weighted vs linear levels**：A-weighting follows hearing sensitivity (low frequency suppressed); mechanism diagnosis uses linear/narrow-band spectra — different footings for different jobs.
- vs **NVH vs vibration standards**：vibration limits (mm/s) and noise (dB) are separate indicator sets, matching touch versus hearing (see [[vibration-limit-standards|Vibration Limit Standards]]).

### 选择题
A motor passes its total sound level, yet users complain of "an annoying single-frequency whine". The likely source and the missing criterion?
- A. Fan broadband noise; missing total-level limit
- B. Electromagnetic order forces (cogging/radial waves); missing narrow-band limit
- C. Terminal-box resonance; missing insulation criterion
- D. Loose nameplate; missing torque spec
答案: B
解析: A single-frequency whine is the signature of electromagnetic order forces; a bare total level misses narrow-band spikes — specs need band limits, treated by pairing and skew.

### 接下来学什么
- [[motor-noise-nvh]] —— the mechanics of the three source families
- [[vibration-noise-test]] —— how the targets are measured

### 来源
- GB/T 10069.1-2006 Measurement and Limits of Noise of Rotating Electrical Machines — Part 1: Measurement Methods: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2006
- GB/T 18488.1-2015 Electric Propulsion Motor Systems for Electric Vehicles — Part 1: Technical Specifications: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015
- GB/T 10069.3-2024 Measurement and Limits of Noise of Rotating Electrical Machines — Part 3: Noise Limits：State Administration for Market Regulation / Standardization Administration of China, 2024
- GB/T 10068-2020 Mechanical Vibration of Rotating Electrical Machines with Shaft Heights of 56 mm and Above — Measurement, Evaluation and Limits：State Administration for Market Regulation / Standardization Administration of China, 2020
- GB/T 18488-2024 Electric Drive Motor Systems for Electric Vehicles：State Administration for Market Regulation / Standardization Administration of China, 2024
