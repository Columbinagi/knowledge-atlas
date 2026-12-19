## 606. Bearings and Shaft System

- id: `bearing-and-shaft-system`
- 主题: `t6`

### 你可能会说

> One bearing at each end, done? Then why the talk of a "fixed end and a floating end"?

### 是什么

Motor bearing systems are almost always "one fixed end + one floating end": the fixed end locks the rotor's axial position, the floating end lets the shaft grow thermally — resolving the conflict between "the shaft expands with heat" and "the rotor must not wander". Its second job is to define the path the load takes from rotor to frame: the inner ring sits on the shaft, the outer ring sits in the housing bore, and the balls are pinched between them.

### 别名

Bearing arrangement、Shaft system layout、Fixed-floating scheme、Bearing support system

### 正文分点

#### Fixed end vs floating end: do the thermal math first
A shaft does grow. A 400 mm steel shaft (linear expansion coefficient about 11×10⁻⁶/K) rises 40 K and lengthens by roughly 11×10⁻⁶×400×40 ≈ 0.18 mm (calculated value). The internal clearance of a deep-groove ball bearing is only a few micrometres to a couple of tens of micrometres — the growth is one to two orders of magnitude larger than the clearance. Clamp both ends and the growing shaft has nowhere to go but into the bearings: clearance is eaten away, raceways and balls are pressed axially, temperature climbs further, and the end state is seizure or spalling.
So the layout must divide the work. At the drive end (fixed end) the inner ring is locked by a shoulder or locknut, and the outer ring is clamped both ways by a cover shoulder: this bearing alone sets the rotor's axial position. At the non-drive end (floating end) the inner ring is still locked to the shaft, but the outer ring keeps a clearance in its chamber and can slide axially — thermal growth sends the shaft "lengthening" toward the float, and the float clearance is what that 0.18 mm is reserved for.
The cost must be stated too: a sliding outer ring means fretting wear and noise risk, so the chamber needs controlled roundness and surface finish. Clamping both ends (cross-location) is used only for vertical, thrust-loaded or axially stiff duties, and its price is tight control of preload and temperature rise.

#### Who fits inside whom: inner ring, outer ring, balls
The division of labour in one deep-groove ball bearing is fixed:
- the inner ring sits on the shaft and rotates with it, held axially by a shaft shoulder plus locknut (or adapter sleeve);
- the outer ring sits in the cover's bearing chamber, does not rotate, and takes the reaction from the frame;
- the balls run between the two raceways, carrying load from inner to outer ring while replacing sliding with rolling — friction falls to the order of one thousandth.
Take 6208 (d 40 mm, D 80 mm, B 18 mm, per GB/T 276-2013 Rolling bearings — Deep groove ball bearings — Boundary dimensions): the inner-ring bore is that 40 mm and the outer-ring diameter that 80 mm.
The fits follow from this: the inner ring rotates and sees a rotating load, so it is made tight (e.g. shaft journal φ40 k6: +0.018/+0.002); the outer ring is stationary under a local load, so it may be looser (e.g. chamber φ80 H7: +0.030/0), and the floating end looser still. "Tight inside, loose outside" is not a habit — it is dictated by load direction.
The load path can be counted at a glance: rotor → shaft → inner ring → balls → outer ring → cover chamber → frame → foundation. Any ring with clearance or binding shows up as vibration and temperature rise at the next link.

#### Clearance: the gap the whole system leaves
The radial gap inside the bearing is its clearance; for a deep-groove ball bearing in group 0 (C0) at about 40 mm bore it is typically of the order of 6–20 μm (typical values; the tables of GB/T 4604.1-2012 Rolling bearings — Internal clearance — Part 1: Radial internal clearance for radial bearings govern). This gap is shared by the whole system: an interference fit swells the inner ring and eats part of it, and the inner ring running hotter than the outer eats another part. So operating clearance = assembly clearance − interference effect − temperature-difference effect.
That is the deeper reason for "tight inner, loose outer": the inner ring must be tight (otherwise the ring creeps on the shaft and the journal wears), and the clearance lost to that tightness has to be given back through the outer-ring gap and the freedom of the floating end. The criteria live here too — as clearance approaches zero the bearing seizes hot and temperature spikes; too much clearance brings noise, vibration and axial float together.

#### Load spectrum, lubrication and speed
Radial load comes from rotor weight, unbalanced magnetic pull and coupling forces; axial load from vertical self-weight and the axial component of helical or worm gearing. Selection converts the load spectrum into an L10 life (the method belongs to [[bearing-life-design|Bearing Life Check]]; vertical machines are covered in [[horizontal-vs-vertical-mounting|Horizontal vs Vertical Mounting]]).
Small and medium motors are mostly grease-lubricated: shields or seals keep the grease inside the bearing, and its life is set by soap degradation and evaporation, strongly tied to speed and temperature. The speed limit is the stricter of the bearing catalogue limit and grease life (actual figures vary with maker and grease grade — use the current catalogue). Only high-speed or hot duties move to oil mist, oil bath or circulating oil.

#### Assembly order and field criteria
Assembly order: clean the journal and chamber → heat the bearing (oven or induction, per the maker's temperature limit, never above it) → seat it against the shaft shoulder → fit the non-drive-end cover → insert the rotor → fit the drive-end cover → tighten diagonally → turn the shaft by hand (no binding, no noise) → check that the floating-end outer ring can still micro-slide axially.
Field criteria:
- Temperature: a rolling bearing's outer ring should generally stay below 95 ℃ measured (an industry-accepted criterion, not a harmonised national limit — the maker's instructions rule); above that, schedule a stop and inspect.
- Vibration: whole-machine vibration is assessed to GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity; bearing faults usually surface first in the high-frequency band.
- A floating end that does not float: on strip-down, fretting marks on the outer-ring face and scoring on the chamber wall; in service, one bearing runs clearly hotter than the other, worse when hot.
- Electrical erosion: shaft current breaks the oil film and leaves a washboard pattern (dense axial striations) on the raceway, with continuous high-frequency vibration and noise.
- Starvation and contamination: discoloured raceways, hardened black grease, worn cage — noise rises before temperature does.

#### How to use the standards
Five standards each cover one slice: GB/T 276-2013 fixes boundary dimensions (d/D/B, for selection and drawing); GB/T 275-2015 Rolling bearings — Fits gives the fit-selection rules (rotating or local load, inner or outer ring); GB/T 4604.1-2012 gives clearance groups and values; GB/T 6391-2010 Rolling bearings — Dynamic load ratings and rating life gives the L10 method; GB/T 10068-2020 governs whole-machine vibration assessment. When checking a drawing, read four things together — fit designation + clearance group + lubrication method + seal type; miss one and the bearing callout is incomplete.

Boundary: this card covers only the fixed-floating split, the load path through the rings and balls, and clearance plus field criteria for the bearing system. Ring fits belong to [[bearing-fits-inner-outer]], life checks to [[bearing-life-design]], and failure-mark reading to [[bearing-failure-analysis]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Upper half longitudinal section of a deep groove ball bearing along its axis: shaft, inner ring, ball, outer ring and cover housing bore nest from the centre outwards, an orange arrow carries the radial load from shaft through inner ring, ball and outer ring into the housing bore, and the centre line is the axis">
  <defs>
    <pattern id="h606-shaft" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="h606-inner" width="4" height="4" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="h606-outer" width="5" height="5" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="h606-house" width="8" height="8" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="h606-ball" width="6" height="6" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="6" y2="0" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" fill="var(--text-2)">
    <rect x="30" y="160" width="340" height="45" fill="url(#h606-shaft)" stroke="var(--text-2)" stroke-width="2.4"/>
    <rect x="176" y="142" width="48" height="18" fill="url(#h606-inner)" stroke="var(--text-2)" stroke-width="2"/>
    <circle cx="200" cy="124" r="16" fill="url(#h606-ball)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="176" y="94" width="48" height="14" fill="url(#h606-outer)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="150" y="55" width="100" height="39" fill="url(#h606-house)" stroke="var(--text-2)" stroke-width="2.4"/>
    <line x1="20" y1="205" x2="380" y2="205" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="7 4 2 4"/>
    <line x1="320" y1="159" x2="320" y2="124" stroke="var(--orange)" stroke-width="2"/>
    <path d="M320 120 l-6 9 h12 Z" fill="var(--orange)"/>
    <text x="6" y="150">Shaft</text>
    <line x1="20" y1="154" x2="33" y2="161" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="60" y="152">Inner ring</text>
    <line x1="132" y1="152" x2="174" y2="150" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="60" y="120">Ball</text>
    <line x1="92" y1="124" x2="185" y2="124" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="300" y="110">Outer ring</text>
    <line x1="296" y1="110" x2="224" y2="103" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="300" y="64">Housing bore</text>
    <line x1="296" y1="68" x2="248" y2="74" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="8" y="220" font-size="12" fill="var(--text-3)">Upper half section: radial load path from shaft to bore</text>
  </g>
</svg>
```

### 一句话

One end locks, the other yields to heat growth — so no bearing is preloaded.

### 使用场景

**什么时候用**
- New designs fixing the bearing layout (fixed/floating/cross-located)
- Early-bearing-failure hunts checking assembly and fits
- Vertical or thrust discussions in bearing selection

**什么时候不用**
- Fit tolerances — the bearing-fits card
- Life calculation — the bearing-life card
- Failure-mark reading — the bearing-failure card

### 主线位置

当前: 3
标题: 拆解部件
说明: How the rotor is held: the classic locating-versus-yielding split

1. Keep the layout —— fixed end locates, floating end yields
2. Keep the loads —— radial weight and magnetic pull, axial weight and thrust
3. Keep lubrication —— grease first, catalog limits rule
4. Know the landscape —— bearings top the failure statistics

### 容易混淆
- vs **Fixed end vs locating bearing**：a locating bearing is a part (paired angular contacts); the fixed end is a layout role — part versus duty.
- vs **Cross-location**：clamping both ends serves thrust cases at the cost of preload and temperature control — not the default answer.
- vs **Bearing fits**：the layout answers "which end locks"; the fits answer "how tight the rings sit" — use the two cards together.

### 选择题
A horizontal motor's non-drive-end outer ring sits in an overly tight (interference) chamber fit; after summer full load its bearing runs hot. The likely cause?
- A. Thermal growth is jammed — the bearing is axially squeezed as the shaft lengthens
- B. Wrong grease grade
- C. Rotor unbalance
- D. Winding heat conducted over
答案: A
解析: The floating end should let the outer ring slide; interference locks the slide, and thermal growth axially crushes the bearing — the classic "floating end that does not float".

### 接下来学什么
- [[bearing-fits-inner-outer]] —— choosing the ring fits
- [[bearing-life-design]] —— loads into life

### 来源
- GB/T 276-2013 Rolling Bearings — Deep Groove Ball Bearings — Boundary Dimensions, Standardization Administration of China, 2013
- GB/T 275-2015 Rolling Bearings — Fits, Standardization Administration of China, 2015
- GB/T 4604.1-2012 Rolling Bearings — Internal Clearance — Part 1: Radial Internal Clearance for Radial Bearings, Standardization Administration of China, 2012
- GB/T 6391-2010 Rolling Bearings — Dynamic Load Ratings and Rating Life, Standardization Administration of China, 2010
- GB/T 10068-2020 Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits of Vibration Severity, Standardization Administration of China, 2020
- GB/T 755-2019 Rotating Electrical Machines — Rating and Performance, Standardization Administration of China, 2019
