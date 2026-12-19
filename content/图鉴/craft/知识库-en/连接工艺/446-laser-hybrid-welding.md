## 446. Hybrid Laser-Arc Welding

- id: `laser-hybrid-welding`
- 主题: `t4`

### 你可能会说

> Thick hull plate, long seams, deep and fast — and gaps happen. Go hybrid.

### 是什么
Hybrid Laser-Arc Welding points a laser beam and an arc (usually MIG) into the same pool, two heat sources working together — the laser owns depth and stability, the arc bridges and fills; the "one plus one beats two" of thick-plate high-speed welding. It is a cross-process between laser welding and arc welding, first scaled up on thick-plate panel lines in shipbuilding.

### 别名
Laser hybrid welding、Laser-arc welding、Hybrid welding (shop slang)、HLAW

### 正文分点
#### Principle
Laser and arc (off-axis or coaxial) aim at one pool, the two sources stacked: the laser's keyhole delivers deep fusion (a large aspect ratio) and "pins" the arc to the laser's action point (the arc root stable, no drifting); the arc adds heat and filler (MIG wire), bridging gaps and widening the weld's top. Synergy beyond addition — the arc preheats and the metal absorbs laser better (deeper fusion per watt), the laser compresses the arc so it burns stiffer and denser. Penetration and speed both exceed the simple sum of the two sources alone.

The physics chain behind the nail effect: the vapour and plasma the laser burns inside the keyhole give the arc a low-resistance conductive path, so the arc root is pulled right above the keyhole and its heat flows back into the keyhole rim; in return, the arc's cross-flow blows the laser-induced plasma away and reduces beam shielding — the two sources open the path for each other rather than each doing half the job.

Absorptivity is the other half of the cheap bill: at room temperature a steel plate absorbs only about 30% of a 1 µm fibre-laser beam (typical magnitude); once a keyhole forms, multiple reflections inside the hole drive absorption close to complete, and arc preheating lowers the keyhole threshold. Rough heat-input arithmetic: an 8 kW laser plus a 200 A / 25 V arc at 2 m/min totals about 390 J/mm (calculated, indicative), so with fewer passes the total heat input actually drops.

#### What it makes
One-pass penetration of thick plate at speed: hull structures (thick plate + long seams + fit-up scatter — shipping is hybrid's biggest user), heavy-wall pipe, rail vehicles, high-strength deep welds on car bodies. Thickness to the twenty-millimeter class in one pass (thicker grooves and multi-pass). The headline engineering gain is gap tolerance: pure laser is extremely fit-up sensitive (wide gaps slump); hybrid's arc + wire widens tolerance to the half-millimeter class — "small gaps go pure laser, big gaps go hybrid" is the brothers' dividing line (card 406's hybrid section says the same).

Shipbuilding scaled it first: panel lines in flat-block shops weld 10-20 mm plate in one pass with two-sided forming, skipping turnover and back gouging — thick plate, long straight seams and fluctuating gaps, all three arguments at once. The same logic extends to pipe and pressure-vessel girth seams, rail-vehicle body seams and thick fabricated parts in construction machinery. In NEVs it is not a mainstream process: thin body panels belong to laser welding and spot welding, and hybrid welding is evaluated only for thick aluminium and thick high-strength steel parts.

#### How laser and arc divide the work
The two sources' complementary abilities are hybrid's whole logic: laser — extreme density, deep keyhole, low heat input and distortion, but a tiny spot (fit-up and seam-tracking sensitive, hardly any filler); arc (MIG) — low density but gap-indifferent, strong deposition, wide profiles, yet shallow (thick plate wants passes). Together the laser "navigates" the arc (its root stable at the laser point) and the arc "paves" for the laser (preheat lifts absorption, wire bridges gaps, the top profile widens) — thick-plate seams demanding depth, bridging and speed at once always leave one source short; hybrid completes the set with two.

Look closer at the division: the laser handles opening the keyhole and setting its depth — the penetration ceiling, aspect ratio and HAZ width; the arc handles filling and joining — wire fills gaps and mismatches, sets the weld width and reinforcement, and returns alloy elements burned off (filler composition matters for Al-Mg and galvanized parts). There is no universal optimum ratio: thick plate wants depth, so the laser share rises; wide gaps want bridging, so the arc share rises (indicative). Sequence is also free: laser first keeps the keyhole stable with less spatter; arc first bridges better and gives fuller formation at slightly lower penetration.

#### Typical defects
Porosity: keyhole instability trapping gas on closure (laser's old trouble, reduced but present — bad power ratio worsens it). Humping and undercut: speed too high for the arc to keep up (the pool stretches). Lack of fusion: laser power short or wrong focus (the keyhole gone, only shallow arc remains). Spatter: arc parameters fighting the laser plasma (shield gas and current waveform need co-tuning). Hybrid's parameter space gains a dimension over single-source (laser power and focus + arc current/voltage + source spacing and angle) — "tune apart, then tune together" is process development's discipline.

#### Process window: how parameters are set
Parameters come in three layers. Laser layer: power and spot size set the penetration ceiling, defocus sets the focus — focusing slightly below the surface (negative defocus) gives maximum penetration and is common on thick plate; positive defocus widens the spot and tolerates gaps a little better but cuts penetration. Arc layer: current and voltage set filling and bridging; a fluctuating arc length makes the keyhole shake, and MIG uses pulsed or short-circuit transfer to control droplets. Coupling layer: source spacing and angle, power ratio, and which source leads; the spacing window is usually only a few millimetres wide (indicative) and is found on test plates. The discipline is tune apart, then together: get the laser stable in deep penetration and the arc stable in transfer on their own, then combine them and section the result to read penetration and fusion line. Travel speed is the last knob: push it too far and the pool elongates into humping and undercut.

#### Joint, groove and gap matching
Hybrid welding is mostly butt joints: thin-to-medium plate uses a square groove and one-pass penetration; thick plate uses a narrow V or Y groove with a root face — laser roots, arc fills and caps — and the narrower the groove, the less fill and heat input. Fillet joints serve ship structures and box sections; lap joints are rarer (lap gap is set by the top sheet thickness, and the laser tends to burn through the top sheet). Gap and mismatch are allowed error, not whatever: arc filler widens tolerance from the sub-millimetre level of pure laser, but an excessive gap lets the pool sag and burn through for lack of backing; shops hold the gap in the sub-millimetre to one-millimetre range (tighter on thin plate, indicative). Butt joints with no back access use ceramic backing or back shielding gas for one-side welding with two-side forming.

#### Equipment and tooling: joining two systems
Hybrid welding is the integration of two systems: the laser side is a 1 µm-band fibre laser with a welding head, where protection glass and a cross-jet sit beyond the collimating and focusing lenses — the cross-jet blocks spatter and shields the glass; the arc side is a MIG/MAG power source, wire feeder and torch. Installations range from robot cells to gantry machines: ship panel lines run a gantry head along long straight seams, and pipelines use track carriages or internal welders. Tracking uses laser vision or arc sensing to correct deviation; thick plate distorts, so offline programs carry counter-distortion measured on the job. It is also a laser and strong-arc-light installation, so cells need guarding, interlock and extraction.

#### Material fit: how steel, aluminium and copper behave
Steel is the comfort zone: carbon steel, ship high-strength steel and stainless absorb 1 µm laser well with a low keyhole threshold, and the low heat input suits the softening and cold cracking of high-strength steel — but deep penetration cools fast and raises HAZ hardness, so preheat and interpass temperature still follow the material and the qualified procedure. Aluminium is another story: room-temperature absorptivity is only single-digit percent and conductivity is several times steel's, so keyholing is hard and arc preheating helps; then Mg burn-off, hydrogen porosity and hot cracking follow, making pre-weld cleaning and filler composition critical. Copper reflects too much and zinc vapour from galvanized sheet pushes the pool open; hybrid welding only eases the problem. Combining heat sources does not change metallurgy — steel to aluminium still forms brittle compounds, and that belongs to [[brazing]] and [[friction-stir-welding]].

#### Boundary: what this card covers
This card covers the hybrid process itself — coupling, capability limits, the parameter window, joint and gap, equipment and material fit, defects and inspection. Pure laser goes to [[laser-welding]], MIG/MAG itself to [[mig-mag-welding]], vacuum high-energy beams to [[electron-beam-welding]], long straight thick-plate submerged arc to [[submerged-arc-welding]], plasma arc to [[plasma-arc-welding]], spot welding to [[spot-welding]], brazing to [[brazing]], laser cutting to [[laser-cutting]] and inspection methods to [[ndt-overview]].

Inspection is tiered by joint criticality: visual and dimensional checks first; volumetric defects by radiography or ultrasonic testing — hybrid welds are narrow, and conventional UT struggles on thin sections, so thin parts rely more on RT and sectioned metallography; penetration is verified on a cross-section, and leak-tight parts get helium testing. The acceptance criteria are penetration reached, no lack of fusion, and porosity within limits: incomplete penetration lowers the load class, lack of fusion is a fatigue crack starter, undercut concentrates stress, and cracks are rejectable. Shop discipline is traceable parameters, lens and wire-feed checks, first-piece sectioning plus sampling — one more parameter dimension than a single source, and scaling up without a qualified procedure is the most common failure mode for this equipment.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Hybrid laser-arc welding: laser and MIG arc into one pool — laser for the deep keyhole, arc for bridging and filling, both sources penetrating thick plate in one pass">
  <rect x="50" y="152" width="300" height="42" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="190" y="26" width="20" height="34" rx="4" fill="var(--surface)" stroke="var(--border)"/>
  <line x1="200" y1="60" x2="200" y2="156" stroke="var(--orange)" stroke-width="3"/>
  <ellipse cx="200" cy="152" rx="36" ry="9" fill="var(--orange)" opacity="0.85"/>
  <path d="M193 152 L200 176 L207 152 Z" fill="var(--orange)" opacity="0.9"/>
  <g transform="rotate(28 140 92)">
    <rect x="130" y="76" width="20" height="34" rx="4" fill="var(--surface)" stroke="var(--border)"/>
  </g>
  <line x1="154" y1="106" x2="180" y2="140" stroke="var(--gray-4)" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M176 134 L188 148 L170 148 Z" fill="var(--orange)" opacity="0.75"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="216" y="40">Laser head</text>
    <text font-size="12" x="218" y="112">Laser beam</text>
    <text font-size="12" x="88" y="70">MIG gun</text>
    <text font-size="12" x="92" y="118">Wire</text>
    <text font-size="12" x="134" y="170">Arc</text>
    <text font-size="12" x="248" y="128">Pool (widened top)</text>
    <text font-size="12" x="228" y="188">Deep keyhole</text>
    <text font-size="12" x="58" y="212">Thick plate</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="214" y1="108" x2="203" y2="112"/>
    <line x1="120" y1="66" x2="138" y2="80"/>
    <line x1="112" y1="116" x2="160" y2="122"/>
    <line x1="160" y1="164" x2="176" y2="148"/>
    <line x1="246" y1="132" x2="230" y2="148"/>
  </g>
</svg>
```

### 一句话
The laser digs deep, the arc lays wide, one pool together — thick-plate high-speed welding's gaps filled by two heat sources.

### 使用场景
**什么时候用**
- Hull thick-plate long seams (efficiency and gap tolerance both demanded)
- Heavy-wall pipe and pressure-vessel girth seams
- High-strength deep welds — the engineering answer when pure laser's gap tolerance falls short
- Ship panel lines and flat-block flow lines (thick plate, long straight seams in one pass)
- One-side welding with two-side forming where the back is unreachable (ceramic backing or back gas)
- Batch welding of thick fabricated parts such as booms and frames in construction machinery

**什么时候不用**
- Thin precision parts — pure laser or TIG is cleaner; hybrid's complexity is waste
- Sites without laser equipment — hybrid doubles the equipment investment
- Reflective thin aluminum/copper — the absorption problem persists; assess separately
- Small batches of varied thick plate — programming and qualification cost never pays back
- Fully positional welds in cramped tank interiors — the head cannot get in
- Thin galvanized sheet and thin high-reflectivity copper — porosity and absorptivity eat the advantage

### 主线位置
当前: 1
标题: Hybrid welding flow
说明: Tune the sources apart, then together

1. Groove and clamp —— gap tolerance relaxed to the half-millimeter class; fit up
2. Tune apart —— laser power/focus and arc current/voltage stable each alone
3. Tune together —— spacing, angle and power ratio jointly, against mismatch defects
4. Weld —— one-pass penetration at speed, shield over the pool
5. Inspect —— depth and profile checks, NDT, deliver

### 容易混淆
- vs **Laser Welding**：single vs hybrid — pure laser is deep and fast but gap-sensitive (half a millimeter slumps it); hybrid adds an arc for gap tolerance and filling (more complex equipment); "small gaps pure laser, big gaps hybrid". The difference is source count and bridging.
- vs **MIG/MAG**：hybrid vs single arc — MIG deposits well but shallow (thick plate wants passes and machines); hybrid borrows the laser's depth for one-pass penetration (faster, deeper). The difference is where depth comes from and the speed tier.
- vs **Electron Beam Welding**：hybrid vs an even higher beam — EB's vacuum depth is strongest (extra-thick plate's specialist); hybrid works in atmosphere (ship and pipe practicality); "extra-thick in vacuum goes EB, thick plate in air goes hybrid". The difference is beam type and environment.
- vs **Submerged Arc Welding**：submerged arc vs hybrid — SAW uses flux and multiple wires to raise deposition rate at low cost, but heat input and distortion are high and it stays in flat position; hybrid has low heat input, low distortion, all-position capability and one-pass thick plate. "long straight flat seams race with SAW; distortion- or position-limited work goes hybrid". The difference is shielding medium, heat input and position range.

### 选择题
A shipyard welds 15 mm plate in long seams with fit-up wander near half a millimeter, demanding efficient one-pass penetration. The best method?
- A. Pure laser welding
- B. Hybrid laser-arc welding
- C. TIG welding
- D. Stick welding
答案: B
解析: Half-millimeter gaps exceed pure laser's tolerance (A — wide gaps slump), TIG lacks the depth and speed for one-pass thick plate (C), and stick's stability and tempo cannot carry shipyard long seams (D); hybrid's arc bridges the gap while the laser melts deep and fast — every condition met.

### 接下来学什么
- [[laser-welding]] —— hybrid's deep-fusion root: laser welding
- [[mig-mag-welding]] —— hybrid's arc root: MIG/MAG welding
- [[electron-beam-welding]] —— a higher-energy beam in vacuum: deeper penetration, costlier environment
- [[submerged-arc-welding]] —— the other thick-plate straight-seam route: submerged arc
