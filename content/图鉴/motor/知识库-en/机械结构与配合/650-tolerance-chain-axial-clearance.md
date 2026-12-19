## 650. Tolerance Chain and Assembly Clearance

- id: `tolerance-chain-axial-clearance`
- 主题: `t6`

### 你可能会说

> Every part's tolerance looks small — how can the assembled bearing still end up "crushed"? And where does that little axial gap come from?

### 是什么
A tolerance chain accumulates a series of parts' dimension tolerances into the final assembly gap: each part concedes a little, and the worst case may crush the bearing or let the rotor wander — compute the gap range with the chain, then control it with shims or preload elements. Skip the chain and the gap is set by "assemble and see", which ends in either interference heating or wandering noise.

### 别名
Dimensional chain、Axial chain、Assembly gap calculation、Cumulative tolerance

### 正文分点
#### Which dimensions stack into the axial gap
Take the common layout "shaft shoulder locates the inner ring, end bell blocks the outer ring": all end-to-end dimensions from the shoulder locating face to the end-bell spigot face form one chain, and the closing link is the assembly gap C:
C = end-bell chamber depth D − shoulder-to-outer-ring distance A − retaining ring thickness t (if a ring is used)
With real numbers: a 6208 bearing is 18 mm wide (width tolerance about 0/−0.12 mm per ISO 492:2014), the retaining ring 2.5 mm, the shoulder-to-outer-ring distance 22 mm (±0.05), the chamber depth 25 mm (+0.1/0); nominal gap C = 25 − 22 − 2.5 = 0.5 mm. Taking limits segment by segment: minimum gap = 25.0 − 22.05 − 2.5 = 0.45 mm, maximum gap = 25.1 − 21.95 − 2.4 = 0.75 mm — the window the design must guarantee. Miss no link: bearing width, ring thickness, shim thickness, bell depth, shoulder position — a missed link means a missed tolerance, and crushing or wandering follows.

#### Extremum and statistical methods: one chain, two answers
GB/T 5847-2004《Dimensional Chains — Calculation Methods》 gives two ways to accumulate. The extremum method (complete interchangeability): closing-link tolerance T0 = ΣTi, each segment's tolerance simply added — three 0.1 mm segments give T0=0.3 mm and a gap of 0.2–0.8 mm; it assumes every part hits its worst value at once, safe but wide, and unusable once the chain grows long. The statistical method: T0 = √(ΣTi²), giving 0.173 mm for the same three segments and a gap of 0.33–0.67 mm — it assumes near-normal distributions and stable processes, greatly narrows the window, and costs process capability (typically Cpk ≥1.33) plus inspection data. Practice: safety-related cases (never crush) or small batches keep the extremum method as the floor; stable high-volume processes may use statistics, but drawings still state acceptance limits by the extremum method, or suppliers dare not quote.

#### Thermal entry: steel shaft versus aluminium frame
The assembly gap is cold; the running gap is hot, and the two can differ: steel 11.5×10⁻⁶/K against aluminium 23×10⁻⁶/K, over a 100 mm axial length at a 60 K rise gives (23−11.5)×10⁻⁶×60×100 ≈ 0.069 mm. If the cold minimum gap is only 0.2 mm, hot it is about 0.13 mm — still safe; if the chain gives a 0.05 mm cold minimum, hot it is already negative — that is the mechanism of "assembles cold, seizes hot". So check the acceptance window against the hot state: C_min(hot) = C_min(cold) − thermal difference ≥ 0.05–0.1 mm (an empirical margin; drawings and technical agreements rule). Count only the relative growth difference — subtracting absolute growth is wrong, and identical materials on both ends produce no change at all.

#### Control means: shims, preload elements, fixed ends
Three common means, each with a price:
- Shim adjustment: measure the gap at assembly and grind or select shims per machine, precision around ±0.02 mm — highest precision but per-unit labour; suits large frames and small batches.
- Wavy washer / disc-spring preload: a constant preload on the floating end (typically tens to hundreds of newtons, maker-dependent) absorbs chain fluctuation elastically — no adjustment, batch-friendly; costs an extra part and axial space.
- Threaded adjustment (thrust screw + lock): field-adjustable and repeatable, but locking reliability depends on process; vibration cases need anti-loosening.
- Fixed both ends (clearance absorbs the chain): simplest structure, but dumps all chain error onto bearing clearance; only for short shafts and small temperature differences.
Choose by volume × precision × serviceability: high volume and no adjustment favour preload elements, single high-precision units favour shims, serviceability favours threaded adjustment.

#### Assembly sequence and measurement criteria
Sequence: measure every link before assembly (shoulder-to-outer-ring distance, bell chamber depth, bearing width, ring thickness) → select shims or preload elements from the measured values → trial-assemble and measure the axial gap with a depth micrometer or dial indicator → after assembly, bar over and measure axial play with a dial gauge → run no-load and log bearing temperature and axial vibration.
Criteria: the assembly gap inside the drawing window (0.2–0.8 mm in the example; follow the drawing); axial play ≤0.1 mm; barring torque smooth with no tight spot; bearing rise after 30 min no-load not above ambient +40 K. Match the instrument to the tolerance: 0.1 mm links are fine with calipers, 0.02 mm shims need micrometers or depth micrometers, and gauge uncertainty follows the 1/10 principle of GB/T 1958-2017.

#### Failure symptoms and criteria
Crushed (gap zero or negative): bearing temperature climbs past 95 °C (a maker's common alarm, not a standard clause), seizure within tens of hours, teardown showing raceway indentations, a deformed cage and a polished ring on the chamber bottom; criterion is a measured post-assembly gap below the lower limit or a clearly high barring torque. Wandering (gap oversized): axial rotor play, a periodic "clunk" in running, axial vibration velocity above the GB/T 10068-2020 limits, extra axial load on the coupling, teardown showing polished bearing faces and a thinned retaining ring. Two diseases on one chain in opposite directions, so judge from both ends — measured gap after assembly plus running temperature/vibration — never by feel alone.

#### Standard clauses in plain words
GB/T 5847-2004 defines the terms (increasing link, decreasing link, closing link) and the two methods — extremum T0=ΣTi and statistical T0=√(ΣTi²) — and requires the limiting sizes of the closing link. ISO 286-1:2010 and GB/T 1800.2-2020 supply the actual upper and lower deviations of each segment, the source of every number in the chain. ISO 492:2014 (GB/T 307.1-2017 domestically) gives bearing width tolerances, so the bearing link cannot be written from habit. GB/T 1958-2017 gives the measurement uncertainty and acceptance principles that decide whether a measured gap passes. Their division of labour: how to compute (5847) → how much each segment gets (286/1800.2/492) → whether the measurement is trustworthy (1958).

Boundary: this card covers only the accumulation and control of the axial chain from shaft shoulder to end-bell spigot face; dimensional tolerances and fits belong to [[fit-tolerance-basics]], bearing ring fits to [[bearing-fits-inner-outer]], bearing layout on the shaft to [[bearing-and-shaft-system]], and chain modeling and tolerance allocation to [[tolerance-chain-design]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Axial tolerance chain schematic comparing two chains (orthographic view): on the upper chain every segment at its minimum still leaves a green gap before the spigot face; on the lower chain every segment at its maximum lengthens bearing and ring so the end bell passes the spigot face by a small orange piece, meaning the gap turns negative and crushes the bearing">
  <line x1="50" y1="34" x2="50" y2="170" stroke="var(--text-2)" stroke-width="2"/>
  <line x1="330" y1="34" x2="330" y2="170" stroke="var(--text-2)" stroke-width="2"/>
  <g font-size="13" fill="var(--text-2)">
    <text x="50" y="26" text-anchor="middle">Shoulder</text>
    <text x="330" y="26" text-anchor="middle">Spigot face</text>
    <text x="88" y="56" text-anchor="middle">Bearing</text>
    <line x1="88" y1="59" x2="88" y2="64" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="139" y="56" text-anchor="middle">Ring</text>
    <line x1="139" y1="59" x2="139" y2="64" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="254" y="56" text-anchor="middle">End bell</text>
    <line x1="254" y1="59" x2="254" y2="64" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
  <rect x="50" y="64" width="76" height="24" fill="var(--orange)" fill-opacity="0.18" stroke="var(--orange)" stroke-width="1.4"/>
  <rect x="126" y="64" width="26" height="24" fill="var(--brand)" fill-opacity="0.15" stroke="var(--brand)" stroke-width="1.4"/>
  <rect x="152" y="64" width="26" height="24" fill="var(--green)" fill-opacity="0.22" stroke="var(--green)" stroke-width="1.6"/>
  <rect x="178" y="64" width="152" height="24" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
  <line x1="152" y1="96" x2="178" y2="96" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="152" y1="93" x2="152" y2="99" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="178" y1="93" x2="178" y2="99" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="165" y="110" text-anchor="middle" font-size="12" fill="var(--text-3)">Gap 0.5</text>
  <rect x="50" y="130" width="84" height="24" fill="var(--orange)" fill-opacity="0.18" stroke="var(--orange)" stroke-width="1.4"/>
  <rect x="134" y="130" width="28" height="24" fill="var(--brand)" fill-opacity="0.15" stroke="var(--brand)" stroke-width="1.4"/>
  <rect x="162" y="130" width="168" height="24" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
  <rect x="330" y="130" width="8" height="24" fill="var(--orange)" fill-opacity="0.85" stroke="var(--orange)" stroke-width="1.4"/>
  <text x="200" y="196" text-anchor="middle" font-size="12" fill="var(--text-2)">Schematic: all-min keeps a gap, all-max passes the face</text>
  <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Shims fitted per unit; a wave washer preloads the float end</text>
</svg>
```

### 一句话
The chain is arithmetic: past the spigot face it crushes the bearing, short of it the rotor wanders.

### 演示注解

Figure note: orthographic view — axial stack at all-minimum vs all-maximum.

### 使用场景
**什么时候用**
- Setting the axial chain and gap window for a new structure
- Post-mortems of seized hot bearings and axial knocking
- Choosing between shim fitting and preload elements

**什么时候不用**
- Radial fits — the bearing-fits card
- Chain methodology — the tolerance-chain-design card
- Thermal checks — the thermal card

### 主线位置
当前: 4
标题: 学会设计
说明: The fit series' closing card: tolerance language turned into axial arithmetic

1. Draw the chain —— shoulder to spigot, end to end
2. Compute twice —— worst case as floor, statistics as reality
3. Keep the thermal entry —— steel-aluminum growth eats the cold gap
4. Learn control —— measured shims or wavy-washer preload

### 容易混淆
- vs **Tolerance chain design (t8)**：that is the methodology (building and allocating chains); this card is the motor's concrete axial result — method versus instance.
- vs **Bearing internal clearance**：clearance lives inside the bearing; the axial gap lives in the assembly chain — together they decide the bearing's fate.
- vs **Shims vs preload**：shims are per-machine and precise; wavy washers are batch-friendly and adjustment-free — split by volume and precision, not by faith.

### 选择题
A newly assembled machine overheats its bearings immediately; teardown finds the end bell pressing the outer ring solid. The most likely chain cause?
- A. The chain reserved no axial gap (or a shim was missed), stacking with thermal growth to crush the bearing
- B. The clearance group is too high
- C. Too little grease
- D. Voltage too high
答案: A
解析: The bell pressing the rings solid means the assembled gap was already zero or negative, and running heat squeezed further — measuring the gap window after assembly is mandatory acceptance.

### 接下来学什么
- [[tolerance-chain-design]] —— chain modeling and tolerance allocation
- [[bearing-and-shaft-system]] —— the layout the gap serves

### 来源
- GB/T 5847-2004 Dimensional Chains — Calculation Methods: Standardization Administration of China, Standards Press of China, 2004 (increasing/decreasing/closing links, extremum T0=ΣTi and statistical T0=√(ΣTi²))
- ISO 286-1:2010 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits: ISO, Geneva, 2010 (source of each segment's tolerance band)
- GB/T 1800.2-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 2: Tables of Standard Tolerance Classes and Limit Deviations for Holes and Shafts: State Administration for Market Regulation, Standardization Administration of China, 2020 (limit deviations of each chain segment)
- ISO 492:2014 Rolling Bearings — Radial Bearings — Geometrical Product Specifications (GPS) and Tolerance Values: ISO, Geneva, 2014 (bearing width tolerances)
- GB/T 307.1-2017 Rolling Bearings — Radial Bearings — Geometrical Product Specifications (GPS) and Tolerance Values: Standardization Administration of China, 2017 (domestic bearing width and ring tolerance basis)
- GB/T 1958-2017 Geometrical Product Specifications (GPS) — Geometrical Tolerancing — Verification: Standardization Administration of China, 2017 (measurement uncertainty and acceptance principles)
- GB/T 10068-2020 Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits of Vibration: State Administration for Market Regulation, Standardization Administration of China, 2020 (axial vibration acceptance limits)
