## 530. Rotor Skew and Segmentation

- id: `rotor-skew-and-segmentation`
- 主题: `t5`

### 你可能会说

> Twisting the magnets along the axis cuts noise? What does skewing sacrifice, and what does segmentation buy back?

### 是什么
Skewing twists the magnets along the axis by about one slot pitch, averaging out the slotting effect — cogging torque drops sharply, at the price of a fundamental discount and harder assembly; segmented skew cuts each magnet into offset pieces, recovering manufacturability as a compromise. It exists because in an integer-slot machine cogging torque is often hard to push below an automotive NVH target by slot-opening shaping alone, while skew averages it along the axis at a controlled cost.

### 别名
Magnet skewing、Skewed poles、Segmented skew、Axially staggered magnets

### 正文分点
#### Where cogging comes from, and why skew averages it out

The stator's teeth make the air-gap permeance ripple once per tooth pitch: high under a tooth, low over a slot. Every tooth pitch the rotor turns completes one cycle of that ripple, the stored magnetic energy in the gap swings with it, and the rate at which that energy falls with angle is the cogging torque (principles and numbers in [[cogging-torque]], measurement in [[cogging-torque-test]]). Skew does not delete cogging; it twists the magnet along the axis to build a phase difference: every axial slice still sees its own cogging wave, but integrated over the whole stack length the peaks land at different mechanical angles and cancel. What the machine feels is cogging averaged along the axis — and because it is an average, the tolerance on the skew angle and on segment position directly sets how much residual is left.

#### How much skew: count cogging periods, not "one slot pitch"

The skew angle must be derived from the cogging period. Cogging repeats 360°/LCM(Z, 2p) mechanical degrees, where Z is the stator slot count and 2p the pole count. In an integer-slot machine this equals one stator slot pitch: 48 slots, 8 poles gives 360°/48 = 7.5° mechanical, which is 7.5° × 4 = 30° electrical. In a fractional-slot machine the two differ widely: 12 slots, 10 poles has a cogging period of 360°/60 = 6° mechanical (30° electrical), while one stator slot pitch is 30° mechanical (150° electrical).

The cost of either choice follows from the fundamental skew factor k_sk = sin(α/2)/(α/2), with α the fundamental electrical angle in radians (values below are calculated; like the winding [[pitch-factor|Pitch Factor]], it is a sin x/x-type discount factor): 48 slots / 8 poles skewed by 30° electrical gives k_sk = sin15°/0.2618 ≈ 0.9886, a fundamental loss of about 1.1%; 12 slots / 10 poles skewed by one full slot pitch (150° electrical) gives k_sk = sin75°/1.309 ≈ 0.738, a fundamental loss of about 26% — cogging goes down and torque and efficiency go down with it, the classic "over-skew" failure. The same 12/10 machine skewed by one cogging period (6° mechanical) keeps k_sk at 0.9886.

#### The costs: fundamental discount and process difficulty

The first cost is the fundamental discount quantified above: it grows monotonically with skew angle, and when the angle is chosen wrongly it is not "a little" but a two-digit percentage. The second is process: a fully skewed magnet needs skewed magnet slots (skewed laminations or a skewed-cut magnet), the magnet has to be pushed in at an angle, friction and jamming are worse than in a straight slot, and stack-up location is easier to shift out of position.

The third cost is often missed: axial force. A one-directional skew leaves an axial component of the magnetic pull, so the rotor is pushed toward one end and the locating bearing sees extra axial load and axial vibration. Cancelling it requires a herringbone (bidirectional) skew, where the two halves lean opposite ways and the axial forces cancel — at the price of two skew directions, doubled tooling and doubled assembly work.

#### Segmented skew: cutting continuous skew into 2–4 steps

Segmented skew cuts each pole's magnet into m pieces along the axis (2–4 is common in automotive rotors), each piece staying a straight block, each rotated by "one cogging period ÷ m" relative to the previous one — equivalent to a stepped skew. Process is far easier: straight blocks machine, slot and bond well, laminations need no skewed slots, and the smaller magnets have lower eddy-current loss. The price is residual cogging: the m steps still cancel the cogging fundamental exactly (their phase sum is zero), but each step is a rectangular window whose own higher harmonics are not cancelled, leaving residual cogging dominated by the m-th order; more segments means less residual and more steps and assembly work.

The inter-segment stagger angle is an angular dimension that must carry a tolerance: 48 slots / 8 poles in 3 segments gives 7.5°/3 = 2.5° mechanical. With no angle tolerance on the drawing, GB/T 1804-2000 "General tolerances — Tolerances for linear and angular dimensions without individual tolerance indications" applies: medium class m, short side 10–50 mm, is ±30′ (±0.5°) — a 20% phase error on a 2.5° stagger, and residual cogging rises noticeably. The stagger angle must therefore be toleranced explicitly and checked on the first piece; the default general tolerance cannot carry it. GB/T 1184-1996 "Geometrical tolerances — Tolerances of form and of position without individual tolerance indications" covers only straightness, flatness, perpendicularity, symmetry and circular runout; it can cover segment face perpendicularity, not the stagger angle.

#### Dimension chain and assembly order

Segmented skew has three dimension-chain items: segment length (the segments must sum to the stack length, with a bond line typically 0.1–0.3 mm — typical value, varies with the bonding process), stagger angle (each segment relative to the previous one), and angular location on the shaft (a location notch in the laminations or a tooling pin, never visual alignment).

Assembly order: laminate the stack (with location notch) → press or shrink onto the shaft → load magnets segment by segment at the stagger angle → bond between segments or mechanically interlock → cure → fit the sleeve or banding (see [[magnet-retention-methods|Magnet Retention Methods]]) → magnetize as a whole (see [[magnetization-methods|Magnetization Methods]]) → dynamic balance (see [[rotor-balancing|Rotor Balancing]]). Two steps cannot be swapped: magnetization must come after bonding and curing, otherwise the magnets attract each other and the stagger angle cannot be set accurately; balancing must come after all parts are fitted, because the skew segments themselves are a new unbalance source.

#### Standards and acceptance

Skew is a design measure, but acceptance lands on a few measurable things, and the standards split the job:

- Cogging torque: GB/T 30549-2014 "Permanent-magnet AC servo motors — General specification" defines cogging torque and gives both the lever method and the torque-meter method — the skew result is judged on that curve; method and criteria are in [[cogging-torque-test]].

- Angle tolerance: GB/T 1804-2000 covers angular general tolerances (medium class m, short side 10–50 mm: ±30′); functional angles such as the skew angle and the stagger angle must be toleranced on their own rather than left to it.

- Noise: GB/T 10069.1-2006 "Measurement of airborne noise emitted by rotating electrical machines and the noise limits — Part 1: Method for the measurement of airborne noise emitted by rotating electrical machines" governs how noise is measured — skew is meant to cut noise, so acceptance compares sound pressure levels at the same measuring points and the same operating point, not "it sounds quieter".

- Vehicle-level machine: GB/T 18488-2024 "Electric drive motor systems for electric vehicles" specifies technical requirements and test methods for automotive drive motor systems; the NVH and efficiency effects of skew are finally accepted on machine-level vibration, noise and the efficiency map, with limits as given in the standard text and the vehicle targets.

- Magnet stock: segmented magnets are purchased to grades of GB/T 13560-2017 "Sintered neodymium iron boron permanent magnet materials", while segment dimensions and coating are specified separately on the drawing (grades and temperature behaviour in [[magnet-grade-families|Magnet Grade Families]]).

#### Failure modes and field criteria

- Wrong skew direction or wrong segment order: the cogging phases that should cancel now add, so cogging torque goes up instead of down. Symptoms are low-speed judder, launch vibration and NVH out of target; the criterion is that the measured cogging waveform period does not match the theoretical slot/pole period (a wrong period points straight at a wrong magnet distribution), and the cogging peak exceeds the design target.

- Out-of-tolerance segment stagger: residual cogging rises and axial vibration grows; the criterion is a first-piece angle measurement out of tolerance, or a cogging peak that fluctuates noticeably from batch to batch.

- Axial force of a one-directional skew: axial vibration velocity is clearly higher than radial, the locating bearing runs hotter, and a teardown shows axial off-load marks on the raceway. Machine vibration is assessed per GB/T 10068-2020 "Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity", and the axial component must be looked at separately.

- Debonding between segments: magnet segments shift and rattle, and in the worst case rub the bore. The criterion is a teardown showing opened bond lines, wider gaps between segments and scuff marks on the magnet surface.

- Over-skew: torque and efficiency both fall below design and the back-EMF constant is below tolerance while cogging is indeed very low — "excellent cogging but poor efficiency" is the fingerprint of too much skew.

#### Common variants (typology)

- Continuous skew: one magnet runs the full stack at a slant. Most effective, hardest to process, largest axial force.

- Segmented skew: 2–4 stepped segments, the automotive mainstream, a performance-versus-manufacturability compromise.

- Herringbone (bidirectional) skew: two halves lean opposite ways and cancel the axial force, at the price of two skew directions and a joint in the middle.

- Stator slot skew: the skew is put in the stator core, magnets stay straight and easy to fit, but skewed stator laminations hurt slot fill and stack-up; usually an either-or choice against rotor skew.

- Skew plus auxiliary slots: skew takes out the cogging fundamental, auxiliary slots shave the residual harmonics; stacking both needs care that the fundamental loss does not accumulate.

- One easily confused "segmentation": slicing a magnet into several axial pieces with insulation between them is done to break eddy-current loops and cut magnet eddy loss (see [[eddy-current-loss|Eddy-Current Loss]]), which is a different job from the phase-offset segmentation of skew — one breaks circuits, the other offsets phase; both can be done at once, but they must not be confused.

Skew mainly fights cogging and low-order tooth harmonics; the rest of the torque ripple (field harmonics, current harmonics) depends on the slot-pole combination and on control (see [[torque-ripple|Torque Ripple]]). So before adding skew, confirm that cogging really is the main offender; the NVH target breakdown is in [[nvh-targets-design|NVH Targets]].

Boundary: this card covers only the geometry, angle conventions, costs, dimension chain and failure criteria of skew and segmented skew; cogging torque principles and numbers belong to [[cogging-torque]], measurement and criteria to [[cogging-torque-test]], the rest of the torque ripple to [[torque-ripple]], the NVH target breakdown to [[nvh-targets-design]], magnet fixing to [[magnet-retention-methods]], magnet eddy loss to [[eddy-current-loss]], and stator-side slot skew to t3.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic projection (cylindrical surface developed): horizontal axis is axial, vertical axis is circumferential; top shows continuous skew with the magnet band running at a slant along the axis; bottom shows segmented skew with the magnet cut into three pieces, each stepped by one angle, dashed lines marking the segment joints">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="30" y1="186" x2="30" y2="52" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M30 44 l-4 9 l8 0 Z" fill="var(--gray-4)"/>
    <line x1="30" y1="186" x2="352" y2="186" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M360 186 l-9 -4 l0 8 Z" fill="var(--gray-4)"/>
    <line x1="70" y1="62" x2="330" y2="86" stroke="var(--orange)" stroke-width="12"/>
    <line x1="154" y1="138" x2="154" y2="184" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="252" y1="138" x2="252" y2="184" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="70" y1="150" x2="148" y2="150" stroke="var(--orange)" stroke-width="10"/>
    <line x1="160" y1="162" x2="246" y2="162" stroke="var(--orange)" stroke-width="10"/>
    <line x1="258" y1="174" x2="330" y2="174" stroke="var(--orange)" stroke-width="10"/>
    <text x="44" y="32" fill="var(--text)">Circumferential</text>
    <text x="165" y="30" fill="var(--text)">Continuous skew</text>
    <line x1="252" y1="36" x2="272" y2="80" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="60" y="128" fill="var(--text)">Segmented skew</text>
    <line x1="118" y1="132" x2="180" y2="162" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="318" y="206" fill="var(--text)">Axial</text>
    <text x="44" y="220" font-size="12" fill="var(--text-3)">Orange = magnet; dashed = joint</text>
  </g>
</svg>
```

### 一句话
Slice the magnet along the axis and the cogging peaks cancel out.

### 使用场景
**什么时候用**
- NVH discussions: weighing options when cogging runs high
- Comparing full and segmented skew on process and performance
- Sizing the skew angle and segment count

**什么时候不用**
- Cogging's principle and numbers — the cogging card
- Stator slot skew — pick one side, rotor or stator
- Magnet fixing details — the retention card

### 主线位置
当前: 3
标题: 拆解部件
说明: The magnets' last geometric trick: a twist along the axis for quietness

1. Keep the principle —— the slotting saw averages along the axis
2. Keep the costs —— fundamental discount and assembly complexity
3. Meet segmentation —— 2–4 staggered pieces, the mainstream compromise
4. Pair wisely —— confirm cogging is the main offender before skewing

### 容易混淆
- vs **Stator skewing**：one lives on the rotor's magnets, the other on the stator's core; same mechanism, similar effect — pick one, don't stack.
- vs **V layout**：the V shapes flux within the plane; skew averages along the axis — orthogonal tools, combinable.
- vs **Full vs segmented**：full is thorough but process-hard; segmented trades residual cogging for manufacturability — a capacity question, not a "better" question.

### 选择题
An automotive motor's cogging torque exceeds target and hurts launch NVH, with limited line capability. The realistic option?
- A. Continuous full skew
- B. Segmented skew (magnets cut into 2–4 staggered pieces)
- C. A higher magnet grade
- D. More winding turns
答案: B
解析: Segmented skew approximates continuous skew with small steps, leaving little residual cogging while straight pieces stay buildable; full skew strains the line, and C and D do not address cogging.

### 接下来学什么
- [[cogging-torque]] —— what exactly skew is fighting
- [[magnet-retention-methods]] —— how skewed magnets are fixed

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure of PM synchronous motors: segmented and skewed magnets): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electrical Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 1804-2000 General tolerances — Tolerances for linear and angular dimensions without individual tolerance indications (2000): angular general tolerance medium class m for short sides >10–50 mm is ±30′; the inter-segment stagger angle is a functional angle and must be toleranced explicitly.
- GB/T 1184-1996 Geometrical tolerances — Tolerances of form and of position without individual tolerance indications (1996): covers only straightness, flatness, perpendicularity, symmetry and circular runout — not the stagger angle.
- GB/T 30549-2014 Permanent-magnet AC servo motors — General specification (2014): defines cogging torque and both the lever and torque-meter measurement methods.
- GB/T 10069.1-2006 Measurement of airborne noise emitted by rotating electrical machines and the noise limits — Part 1: Method for the measurement of airborne noise emitted by rotating electrical machines (2006): the noise measurement basis for accepting a skew design.
- GB/T 18488-2024 Electric drive motor systems for electric vehicles (2024): technical requirements and test methods for automotive drive motor systems; machine-level NVH and efficiency acceptance.
- GB/T 13560-2017 Sintered neodymium iron boron permanent magnet materials (2017): grades, magnetic properties and acceptance for segmented magnets.
- GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity (2020): machine vibration assessment; the axial component caused by one-directional skew must be examined separately.
