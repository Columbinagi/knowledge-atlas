## 644. Bearing Fits: Inner and Outer Ring

- id: `bearing-fits-inner-outer`
- 主题: `t6`

### 你可能会说

> The inner ring goes on the shaft, the outer into the end bell — how are the two fits chosen? And is "tighter is better" true?

### 是什么
Bearing fits follow "the ring carrying the rotating load goes tight, the ring under a static load goes loose": inner rings turning with the shaft take k6/m6-class shaft fits, static outer rings take H7/J7-class chamber fits — too tight eats clearance, too loose creeps and wears; both are diseases.

### 别名
Bearing chamber fits、Ring tolerances、Bearing mounting fits、Seat fits

### 正文分点
#### Why "whoever turns runs tight" — the load decides
The criterion is not "does the shaft turn" but "does the ring turn relative to the load direction". GB/T 275-2015《Rolling Bearings — Fits》 gives the selection rule: a ring rotating or oscillating relative to the load (inner ring turning with the shaft under a fixed load direction — the motor's usual case) → choose an interference fit, so the mating faces cannot slide; a ring static relative to the load → clearance or light transition, easy to mount and free to float; load direction rotating with the shaft so neither ring is settled → interference on both. The standard also adjusts by load: light loads may relax one tier, heavy or shock loads tighten one, and thin-walled rings, hollow shafts and aluminium end bells — parts a press "deforms at a touch" — need smaller interference, or the inner ring is expanded and the outer flattened and clearance is eaten first. A wrong fit does not fail on the spot; it arrives late as temperature rise, noise and wear marks after hundreds of hours — so the logic and criteria belong before assembly.

#### Inner ring in three tiers: k6, m6, js6
Take a 6208 deep-groove ball bearing on a φ40 shaft journal (bore P0 tolerance about 0/−0.012 mm, per the ring tolerances of ISO 492:2014 and GB/T 307.1-2017):
- k6 (φ40 limit deviations +0.018/+0.002 mm): interference 0.002–0.030 mm. The common tier for medium motors, continuous running and a fixed load direction; mounting needs a press or heat, dismantling a puller.
- m6 (+0.023/+0.007 mm): interference 0.007–0.035 mm. Heavy loads, shock loads, a sufficiently stiff journal; it eats more clearance, so a C3 clearance group is usually paired.
- js6 (±0.008 mm): interference at most 0.020 mm, clearance at most 0.008 mm. Light loads, frequent dismantling or loose two-way location; the weakest creep resistance of the three.
The tiers trade creep resistance against mounting cost and clearance margin, not "precision level": one tier tighter adds a heating step and more clearance budget, one lighter saves effort but leaves the creep risk to the shop floor.

#### Outer ring in three tiers: H7, J7, K7
Still with the 6208's φ80 outer diameter, P0 OD tolerance about 0/−0.015 mm, the three common chamber choices:
- H7 (0/+0.030 mm): clearance 0–0.045 mm. Floating ends, light loads, where the outer ring must slide axially; at 0.045 mm the ring already has room to creep, so a shoulder or wave spring usually holds it.
- J7 (+0.018/−0.012 mm): clearance at most 0.033 mm, interference at most 0.012 mm — transition. The tier most used in motor end bells: easy pressing, and still not loose enough to creep when hot.
- K7 (+0.009/−0.021 mm): interference at most 0.021 mm, clearance at most 0.024 mm. Heavy-load fixed ends or where the outer ring must be strictly located.
The logic is the mirror of the inner ring: the fixed end uses the interference side of K7/J7, the floating end the clearance side of H7/J7, and the two ends need not match; making the floating end interference is a layout-level error — thermal growth crushes the bearing.

#### How interference eats clearance — a three-link size chain
Working clearance is a subtraction, not a fixed value: working clearance = original clearance − loss from interference mounting − thermal change − preload occupancy (if preloaded). A 6208's C0 radial clearance is typically about 8–28 μm (consult the tables of GB/T 4604.1-2012; values vary with bore band and group). With the k6 maximum interference of 0.030 mm and the engineering estimate that interference compresses the inner ring by about 0.8 times its value (typical, varying with series and wall thickness), clearance loses about 24 μm — exactly the C0 lower limit; add temperature rise and preload and the fit ends up negative, with raceway heating and flaking only a matter of time. So the standard move for heavy interference is "compute fit and clearance group together": once interference exceeds 0.02 mm, check the remaining clearance; if short, move to C3 (about 18–38 μm, still per the standard tables) or reduce the interference. The same logic as [[tolerance-chain-axial-clearance|Tolerance Chain and Assembly Clearance]]: write every link as a number with units and subtract, never "about right".

#### Hot state: aluminium end bell versus steel ring
Running hot, the shaft heats faster than the housing and the two ends move opposite ways: journal growth tightens the inner ring (steel 11.5×10⁻⁶/K; at a 60 K rise a φ40 journal grows about 0.028 mm); the aluminium chamber grows and loosens the outer ring (aluminium 23×10⁻⁶/K; at the same 60 K a φ80 bore grows about 0.110 mm while the steel outer ring grows only about 0.055 mm, so the net clearance grows by about 0.055 mm). A J7 transition chosen cold can slide past 0.05 mm clearance hot — which is why aluminium end bells creep more readily than cast iron. Check with working temperature, not room temperature: the cold interference must cover the hot relaxation; if it cannot, add a shoulder or elastic preload in the structure rather than blindly tightening the cold fit one tier.

#### Assembly sequence and heating temperature
Follow "measure first, heat, press, re-measure":
1. Clean the mating faces — oil, burrs and nicks; burrs are the usual source of false interference.
2. Measure the journal and chamber sizes and the original clearance, record them and reject out-of-spec parts.
3. Light fits press with tools (force on the ring face, never on raceways or cage); heavy interference heats the inner ring by induction to 100–110 °C; open flame and hammering are forbidden.
4. After the ring seats and cools, measure clearance and running torque; then press the outer ring into the end bell and assemble.
Heating can be computed: required growth δ = interference + assembly clearance (about 0.01 mm), ΔT = δ/(α·D). For φ40 and δ=0.04 mm, ΔT ≈ 87 K, i.e. heat from 20 °C to about 107 °C; above 120 °C there is a tempering risk (catalog guidance), so no "heat it red and drop it on".

#### Failure symptoms and field criteria
Creep (outer-ring walk): teardown shows a bright ring on the chamber bore, a polished outer diameter and iron powder in the grease; criterion — bright ring wider than 2 mm, or the chamber running 10 K hotter than a sister machine: scrap the end bell. Inner-ring walk: the journal is worn down 0.01–0.03 mm, blued or circumferentially scored; the shaft needs build-up or replacement. Too tight: post-fit clearance below half the original lower limit, no-load rise quickly above 40 K, outer-ring alarm commonly set at 95 °C (a maker's practice, not a standard clause), early raceway flaking. Overheating and looseness can disguise each other — too little clearance can present as creep once the outer ring expands hot, so judge with the combination: temperature rise, vibration velocity and wear-mark location together, never one number alone.

#### Standard clauses in plain words
GB/T 275-2015 centers on a "load nature → fit nature" selection table (rotating load interference, static load clearance or transition, undetermined direction interference on both, plus light/heavy corrections). ISO 492:2014 and GB/T 307.1-2017 set the ring's own tolerances: single-plane mean bore deviation, OD deviation, width deviation, radial runout — the bore is not H and the OD is not h, so generic hole/shaft tolerances do not transfer. GB/T 4604.1-2012 gives radial clearance groups and values; GB/T 5371-2004 gives interference-fit calculation (contact pressure, transmitted load, thick-wall cylinder assumption) — use it when the interference must be computed exactly, not an experience factor.

Boundary: this card covers only the fit direction of inner and outer rings, the three tiers, the clearance link and assembly criteria; fixed/floating layout belongs to [[bearing-and-shaft-system]], life and load to [[bearing-life-design]], fit language to [[fit-tolerance-basics]], axial stack-up to [[tolerance-chain-axial-clearance]], and thermal check to t8.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Bearing fit half section along the axis (upper half only): the grey shaft at the bottom shares its surface with the inner ring (interference), the end-bell housing above keeps an exaggerated 5-pixel gap to the outer ring (clearance fit), and balls sit between the rings; hatching direction separates shaft, inner ring, outer ring and housing">
  <defs>
    <clipPath id="cInner"><rect x="130" y="144" width="140" height="14"/></clipPath>
    <clipPath id="cOuter"><rect x="130" y="112" width="140" height="14"/></clipPath>
    <clipPath id="cHouse"><rect x="100" y="82" width="200" height="25"/></clipPath>
    <clipPath id="cShaft"><rect x="60" y="158" width="280" height="32"/></clipPath>
  </defs>
  <line x1="40" y1="190" x2="360" y2="190" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="10 4 2 4"/>
  <rect x="60" y="158" width="280" height="32" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2"/>
  <g clip-path="url(#cShaft)" stroke="var(--gray-4)" stroke-width="0.8">
    <line x1="60" y1="164" x2="340" y2="164"/><line x1="60" y1="170" x2="340" y2="170"/>
    <line x1="60" y1="176" x2="340" y2="176"/><line x1="60" y1="182" x2="340" y2="182"/>
    <line x1="60" y1="188" x2="340" y2="188"/>
  </g>
  <rect x="130" y="144" width="140" height="14" fill="var(--brand)" fill-opacity="0.12" stroke="var(--text-2)" stroke-width="2"/>
  <g clip-path="url(#cInner)" stroke="var(--brand)" stroke-width="0.9">
    <line x1="126" y1="158" x2="140" y2="144"/><line x1="134" y1="158" x2="148" y2="144"/>
    <line x1="142" y1="158" x2="156" y2="144"/><line x1="150" y1="158" x2="164" y2="144"/>
    <line x1="158" y1="158" x2="172" y2="144"/><line x1="166" y1="158" x2="180" y2="144"/>
    <line x1="174" y1="158" x2="188" y2="144"/><line x1="182" y1="158" x2="196" y2="144"/>
    <line x1="190" y1="158" x2="204" y2="144"/><line x1="198" y1="158" x2="212" y2="144"/>
    <line x1="206" y1="158" x2="220" y2="144"/><line x1="214" y1="158" x2="228" y2="144"/>
    <line x1="222" y1="158" x2="236" y2="144"/><line x1="230" y1="158" x2="244" y2="144"/>
    <line x1="238" y1="158" x2="252" y2="144"/><line x1="246" y1="158" x2="260" y2="144"/>
    <line x1="254" y1="158" x2="268" y2="144"/><line x1="262" y1="158" x2="276" y2="144"/>
    <line x1="270" y1="158" x2="284" y2="144"/>
  </g>
  <rect x="130" y="112" width="140" height="14" fill="var(--orange)" fill-opacity="0.12" stroke="var(--text-2)" stroke-width="2"/>
  <g clip-path="url(#cOuter)" stroke="var(--orange)" stroke-width="0.9">
    <line x1="140" y1="112" x2="126" y2="126"/><line x1="148" y1="112" x2="134" y2="126"/>
    <line x1="156" y1="112" x2="142" y2="126"/><line x1="164" y1="112" x2="150" y2="126"/>
    <line x1="172" y1="112" x2="158" y2="126"/><line x1="180" y1="112" x2="166" y2="126"/>
    <line x1="188" y1="112" x2="174" y2="126"/><line x1="196" y1="112" x2="182" y2="126"/>
    <line x1="204" y1="112" x2="190" y2="126"/><line x1="212" y1="112" x2="198" y2="126"/>
    <line x1="220" y1="112" x2="206" y2="126"/><line x1="228" y1="112" x2="214" y2="126"/>
    <line x1="236" y1="112" x2="222" y2="126"/><line x1="244" y1="112" x2="230" y2="126"/>
    <line x1="252" y1="112" x2="238" y2="126"/><line x1="260" y1="112" x2="246" y2="126"/>
    <line x1="268" y1="112" x2="254" y2="126"/><line x1="276" y1="112" x2="262" y2="126"/>
    <line x1="284" y1="112" x2="270" y2="126"/>
  </g>
  <rect x="100" y="82" width="200" height="25" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2"/>
  <g clip-path="url(#cHouse)" stroke="var(--gray-4)" stroke-width="0.8">
    <line x1="100" y1="87" x2="300" y2="87"/><line x1="100" y1="92" x2="300" y2="92"/>
    <line x1="100" y1="97" x2="300" y2="97"/><line x1="100" y1="102" x2="300" y2="102"/>
  </g>
  <circle cx="165" cy="135" r="9" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
  <circle cx="200" cy="135" r="9" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
  <circle cx="235" cy="135" r="9" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
  <g font-size="13" fill="var(--text-2)">
    <text x="20" y="40">Housing bore</text>
    <line x1="104" y1="44" x2="120" y2="82" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="278" y="124">Outer J7 (clear)</text>
    <line x1="288" y1="122" x2="272" y2="119" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="18" y="150">Inner k6 tight</text>
    <line x1="108" y1="150" x2="130" y2="150" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="345" y="175">Shaft</text>
    <line x1="344" y1="175" x2="340" y2="175" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
  <text x="200" y="220" text-anchor="middle" font-size="12" fill="var(--text-3)">Half section: inner tight, outer clear, clearance computed</text>
</svg>
```

### 一句话
The inner ring hugs the shaft; the outer keeps a gap.

### 使用场景
**什么时候用**
- Joint selection of ring tolerances and clearance groups
- Root-causing bearing overheating and creep wear
- Setting press/heated assembly process and acceptance

**什么时候不用**
- Layout (fixed/floating) — the bearing-and-shaft card
- Life calculation — the bearing-life card
- Failure-mark reading — the bearing-failure card

### 主线位置
当前: 4
标题: 学会设计
说明: Fit card two: the rolling bearing's special fit logic

1. Keep the principle —— rotating load tight, static load loose
2. Keep the coupling —— interference eats clearance; groups restore it
3. Know the dynamics —— hot tightens, loose creeps; both are diseases
4. Hold the process —— press or heat, no hammering, drawings rule

### 容易混淆
- vs **Generic shaft-bore fits**：bearing rings are thin-walled precision parts with their own tolerance system (catalog-listed); generic logic does not transfer.
- vs **Clearance groups vs fits**：clearance groups (C0/C3...) compensate fits and heat; fit codes set tightness — designed jointly.
- vs **Fixed vs floating end**：the floating end's outer ring must slide (clearance/light transition); making it interference is a layout-level error.

### 选择题
A motor's outer ring was fitted with heavy interference (not vertical, not an outer-ring-rotating case); later the chamber shows wear and creep marks. The soundest reading?
- A. A static outer ring should keep sliding ability; locking the floating end with interference creates abnormal loads, and uneven contact then creeps and wears
- B. The bearing model is too small
- C. Over-greasing
- D. Voltage fluctuation
答案: A
解析: The static outer ring's fit exists to preserve sliding; interference locks the floating end, thermal growth adds abnormal load, and uneven contact creeps and wears — return to "who turns runs tight" and the drawing.

### 接下来学什么
- [[bearing-and-shaft-system]] —— the layout logic the fits serve
- [[bearing-life-design]] —— clearance and loads into the life account

### 来源
- GB/T 275-2015 Rolling Bearings — Fits: Standardization Administration of China, 2015 (fit selection by rotating/static load, light-heavy corrections)
- ISO 492:2014 Rolling Bearings — Radial Bearings — Geometrical Product Specifications (GPS) and Tolerance Values: ISO, 2014 (ring tolerance values and clearance definitions)
- GB/T 307.1-2017 Rolling Bearings — Radial Bearings — Geometrical Product Specifications (GPS) and Tolerance Values: Standardization Administration of China, 2017 (domestic ring tolerances and inspection)
- GB/T 4604.1-2012 Rolling Bearings — Internal Clearance — Part 1: Radial Internal Clearance for Radial Bearings: Standardization Administration of China, 2012 (clearance groups and values)
- GB/T 5371-2004 Limits and Fits — Calculation and Selection of Interference Fits: Standardization Administration of China, 2004 (contact pressure and transmitted-load calculation)
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits: State Administration for Market Regulation, Standardization Administration of China, 2020 (limit deviations for k6, m6, js6, H7, J7 and K7)
