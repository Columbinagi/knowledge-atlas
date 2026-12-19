## 404. Concentrated vs Distributed Winding

- id: `concentrated-vs-distributed-winding`
- 主题: `t4`

### 你可能会说

> Some motors have one coil per tooth while others share slots among all three phases — what actually differs between these two winding routes, and which should I pick?

### 是什么
A concentrated winding wraps the coil around a single tooth so a slot essentially belongs to one phase; a distributed winding spreads coils across several slots so the phases interleave around the bore — the first saves copper and labor but carries rough waveforms, the second yields clean waveforms but eats end-winding space.

### 别名
Tooth-coil winding、Fractional-slot concentrated winding、Distributed coil layout、Concentrated/distributed coils

### 正文分点
#### What each looks like
Compare the same core: in a concentrated winding the coil is wound turn after turn around one tooth, with short end turns poking out between teeth; in a distributed winding each coil's two sides sit several slots apart and the end turns stretch across a whole sector. One glance at the end turns tells them apart — tight clusters versus long interleaved spans. In scale: a small machine's concentrated end turns protrude only on the order of ten millimetres per side (coil height plus insulation), while a distributed winding's end turns reach tens of millimetres per side and over a hundred millimetres on medium and large frames (typical values, varying with machine size, pitch and voltage class). Switching the same core to a distributed layout therefore usually lengthens the frame.

#### The concentrated account
The advantages cluster together: short end turns, less copper, easier winding (tooth winding machines wrap coils directly), high slot fill, and a shorter axial length. In copper terms the end turns of a concentrated winding are often only twenty to thirty percent of total copper mass, against thirty to forty percent for a distributed winding (typical values, varying with pitch and machine size).
The price is electromagnetic: one coil per tooth gives a rectangular MMF, rich in harmonics, so the back-EMF waveform is rough and sub-harmonics below the main wave appear; iron loss and noise must be tamed through fractional-slot pairings and pole counts (see [[slots-per-pole-per-phase|Slots per Pole per Phase]] for q). Fractional-slot concentrated windings (such as 12 slots/10 poles or 12 slots/8 poles) typically land at winding factors of 0.866–0.966 (typical values, pairing dependent); the calculation belongs to [[winding-factor|Winding Factor]].

#### The distributed account
Spacing coils around the bore makes the slot EMFs land at different phases, and their vector sum naturally filters high harmonics — a cleaner sinusoidal back-EMF and smoother torque. With a 60° phase belt and q = 3 the distribution factor is typically about 0.96 (typical value; the calculation belongs to [[distribution-factor|Distribution Factor]]). The cost: longer end turns, more copper, heavier winding operations, and slot fill lost to inter-layer insulation (details in [[double-layer-winding|Double-Layer Winding]]). Long end turns also raise end leakage reactance and axial length, so the frame grows with them.

#### How to choose
Judging order: first the waveform and noise requirement (servo and low-noise applications lean distributed), then axial space and the automation line (small fans, pumps and some traction machines go the tooth-wound concentrated route; hairpin flat wire is a distributed winding that filters harmonics with short pitching and many layers per slot — do not mistake it for concentrated), finally a check that the slot-pole pairing can suppress the harmonics. Both routes have mass production behind them; there is no single right answer.

#### Common variants (typology)
- Tooth-wound concentrated (one coil per tooth, full or near-full pitch): simplest structure, shortest ends, heaviest harmonics.
- Fractional-slot concentrated (fractional q, e.g. 12 slots/10 poles or 9 slots/8 poles): the workhorse of the concentrated route, using the slot-pole pairing to push harmonics down to usable levels.
- Distributed single-layer (concentric, chain): one layer per slot, simple end arrangement, common in small and medium induction motors.
- Distributed double-layer (60° phase belt, short pitch): best waveform, two interleaved end layers and a longer axial length, the mainstream for industrial induction machines and generators.
- Hairpin flat wire: a distributed winding with straight conductors, 4–8 layers per slot and short pitching to filter harmonics, the ends welded into a circuit; the end-connection topology belongs to [[lap-and-wave-winding|Lap and Wave Winding]].

#### Dimension chain and process constraints
Axial chain: frame length = core stack length + end-turn axial protrusion at both ends + end insulation and fixing thickness + ducts and baffles. Protrusion is set by pitch, coil height, insulation structure and the number of parallel strands; changing the winding route without changing the frame means finding margin in this chain, and if there is none the frame must grow or the turns must come down.
Process side: a concentrated winding needs the nozzle of the winding machine to reach between the teeth, so the clear width between teeth is a hard constraint (tooth width and mouth size belong to [[stator-slots-and-teeth|Stator Slots and Teeth]]); a distributed winding goes through insertion, forming, tying and impregnation, and must leave phase-to-phase and phase-to-ground insulation distances. GB/T 14711-2025 General safety requirements for small and medium rotating electrical machines specifies electrical clearances and creepage distances to check the end insulation against; temperature rise is judged against the limits of GB/T 755-2025 Rotating electrical machines — Rating and performance, and the thermal class is marked per GB/T 11021-2014 Electrical insulation — Thermal classification and designation (classes B/F/H corresponding to 130/155/180 ℃).

#### How the standards and tests apply
- Temperature rise: GB/T 755-2025 gives the rise limits for each thermal class (class B is on the 80 K order by the resistance method; the exact value is in the standard text). Concentrated end turns cool poorly, so measured rise is often higher than a distributed design; leave margin at the hottest spot.
- Turn insulation: distributed windings are usually formed windings, surge-tested per GB/T 22714-2008 Specification for inter-turn insulation test of formed windings for AC low-voltage machines (up to 1140 V), with the surge peak derived from rated voltage by the formula in that standard (0.2/1.2 μs wavefront); concentrated windings are usually random-wound and checked per their own process specification.
- Performance tests: no-load, locked-rotor, temperature rise and efficiency per GB/T 1032-2023 Test methods for three-phase induction motors; when comparing the two routes, compare at the same load point and cooling condition or the numbers are not comparable.

#### Failure modes and field criteria
- Phase-to-phase short at the end turns: insufficient end insulation distance or poor impregnation, leading to creepage breakdown in service. Symptom: trip, severe current unbalance; criterion: burn marks at the ends, phase-to-phase insulation resistance at zero, and a high-voltage test per GB/T 755-2025 breaking down.
- Turn-to-turn short: adjacent end coils rubbing through the enamel, or excessive tension scratching it during winding. Symptom: local overheating, rising current, falling efficiency; criterion: abnormal surge-test waveform decay (formed windings per GB/T 22714-2008).
- Loose and chafing end turns: failed tying or poor impregnation lets the ends vibrate under electromagnetic force, wearing the main insulation. Symptom: abnormal noise plus falling insulation resistance; criterion: visible loose ties and chafe marks, vibration judged per GB/T 10068-2020.
- Overheated concentrated end turns: short ends mean little cooling area, so the hot spot runs hotter at the same current density. Criterion: temperature rise above the GB/T 755-2025 limits at the same load, and discoloured, brittle end insulation in teardown.
- Over-long distributed end turns: not a failure but shows up as high end leakage reactance, poor voltage regulation and an over-length axial build; criterion: measured end leakage clearly above a comparable short-end design.

Boundary: this card only covers where the coils are placed. How many layers sit in one slot belongs to [[double-layer-winding]], and quantifying distribution belongs to [[slots-per-pole-per-phase]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Side elevation comparing stator end windings: the concentrated winding wraps single teeth with short end turns on each side; the distributed winding spans slots with much longer end turns on each side; both cores have the same stack length, so only the axial end length is compared">
  <rect x="48" y="70" width="120" height="80" fill="var(--gray-5)" stroke="var(--text-2)" stroke-width="2.2"/>
  <rect x="240" y="70" width="120" height="80" fill="var(--gray-5)" stroke="var(--text-2)" stroke-width="2.2"/>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="58" y1="72" x2="58" y2="148"/><line x1="70" y1="72" x2="70" y2="148"/>
    <line x1="82" y1="72" x2="82" y2="148"/><line x1="94" y1="72" x2="94" y2="148"/>
    <line x1="106" y1="72" x2="106" y2="148"/><line x1="118" y1="72" x2="118" y2="148"/>
    <line x1="130" y1="72" x2="130" y2="148"/><line x1="142" y1="72" x2="142" y2="148"/>
    <line x1="154" y1="72" x2="154" y2="148"/><line x1="166" y1="72" x2="166" y2="148"/>
    <line x1="250" y1="72" x2="250" y2="148"/><line x1="262" y1="72" x2="262" y2="148"/>
    <line x1="274" y1="72" x2="274" y2="148"/><line x1="286" y1="72" x2="286" y2="148"/>
    <line x1="298" y1="72" x2="298" y2="148"/><line x1="310" y1="72" x2="310" y2="148"/>
    <line x1="322" y1="72" x2="322" y2="148"/><line x1="334" y1="72" x2="334" y2="148"/>
    <line x1="346" y1="72" x2="346" y2="148"/><line x1="358" y1="72" x2="358" y2="148"/>
  </g>
  <rect x="32" y="82" width="16" height="46" rx="8" fill="var(--orange)"/>
  <rect x="168" y="82" width="16" height="46" rx="8" fill="var(--orange)"/>
  <rect x="208" y="82" width="32" height="46" rx="10" fill="var(--orange)"/>
  <rect x="360" y="82" width="32" height="46" rx="10" fill="var(--orange)"/>
  <g stroke="var(--gray-4)" stroke-width="1" fill="none">
    <line x1="32" y1="58" x2="184" y2="58"/>
    <line x1="32" y1="55" x2="32" y2="61"/>
    <line x1="184" y1="55" x2="184" y2="61"/>
    <line x1="32" y1="61" x2="32" y2="82"/>
    <line x1="184" y1="61" x2="184" y2="82"/>
    <line x1="208" y1="58" x2="392" y2="58"/>
    <line x1="208" y1="55" x2="208" y2="61"/>
    <line x1="392" y1="55" x2="392" y2="61"/>
    <line x1="208" y1="61" x2="208" y2="82"/>
    <line x1="392" y1="61" x2="392" y2="82"/>
    <line x1="108" y1="158" x2="108" y2="150"/>
    <line x1="300" y1="158" x2="300" y2="150"/>
  </g>
  <g font-size="13" fill="var(--text-2)">
    <text x="108" y="24" text-anchor="middle">Concentrated</text>
    <text x="300" y="24" text-anchor="middle">Distributed</text>
    <text x="108" y="172" text-anchor="middle" fill="var(--text-3)">Core</text>
    <text x="300" y="172" text-anchor="middle" fill="var(--text-3)">Core</text>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Side view: end protrusion compared (schematic)</text>
  </g>
</svg>
```

### 一句话
One tooth, short ends; spread slots, long ends

### 使用场景
**什么时候用**
- At project start, drawing the first boundary between concentrated and distributed
- Assessing feasibility of an automated tooth-winding line
- Comparing end-turn length and copper mass between the two routes

**什么时候不用**
- The flat-wire route is fixed and you need a specific slot-pole pairing — go to that card
- You need a numeric winding factor — the winding-factor card computes it
- You are handling end-turn forming details — that is the end-turns card

### 主线位置
当前: 3
标题: 拆解部件
说明: The winding family map: sort the two routes first, then the parameters have a home

1. See both end shapes —— tight tooth clusters vs long interleaved spans
2. Keep each account —— concentrated saves copper but adds harmonics; distributed smooths but extends
3. Memorize the judging order —— waveform need, then space and line, then harmonic check
4. Know where details live —— q, fill factor and winding factor each have their own card

### 容易混淆
- vs **Single- and double-layer windings**：that classification asks how many conductor layers a slot holds; concentrated/distributed asks where the coil is wound. The two axes combine freely.
- vs **Lap and wave windings**：that is the end-connection topology (how coils chain into a circuit), not a placement classification.
- vs **Fractional-slot concentrated winding**：it is the most common concrete form of concentrated winding (one coil per tooth, slots not an integer multiple of poles), not the only one.

### 选择题
A servo motor demands highly sinusoidal back-EMF and low noise, and manual winding capacity is available. Which basic route fits best?
- A. Tooth-wound concentrated winding to save copper first
- B. Distributed winding, using staggered slots to filter harmonics
- C. Concentrated winding with doubled turns to compensate harmonics
- D. Either one freely; let the controller fix the waveform
答案: B
解析: Staggered slot phases sum vectorially and attenuate harmonics naturally — the basic tool for sinusoidal output; A and C leave the harmonics in place; D pushes a hardware problem entirely onto the controller.

### 接下来学什么
- [[slots-per-pole-per-phase]] —— q quantifies the degree of distribution and starts harmonic suppression
- [[winding-factor]] —— both routes' "discount" unified into one number

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.1 "Composition principles and classification of AC windings" and Sec. 4.3 "Three-phase single-layer windings": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. 1997 (2016 reprint), Ch. 2 and Ch. 7 on fractional-slot concentrated windings: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 755-2025 Rotating electrical machines — Rating and performance: SAMR and SAC, 2025
- GB/T 11021-2014 Electrical insulation — Thermal classification and designation: SAMR and SAC, 2014
- GB/T 22714-2008 Specification for inter-turn insulation test of formed windings for AC low-voltage machines: AQSIQ and SAC, 2008
- GB/T 1032-2023 Test methods for three-phase induction motors: SAMR and SAC, 2023
- GB/T 14711-2025 General safety requirements for small and medium rotating electrical machines: AQSIQ and SAC, 2013
- GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft height 56 mm and above — Measurement, evaluation and limits: SAMR and SAC, 2020
