## 714. Induction Hardening

- id: `induction-hardening`
- 主题: `t7`

### 你可能会说

> Only that one journal needs hardness — the induction coil sorts it in seconds.

### 是什么
Induction hardening uses electromagnetic induction to flash-heat the workpiece's surface layer and water-quenches it immediately — "harden only where hardness is wanted", the mainstay of local wear hardening on shafts, with tempo in seconds.

It changes no composition — it only converts the surface structure to martensite, unlike thermochemical treatments such as carburizing or nitriding, which add elements to the surface.

### 别名
High-frequency quenching (colloquial umbrella)、Induction heat hardening、Surface hardening (the physical-class umbrella)

### 正文分点
#### Principle
The workpiece sits in an induction coil (copper tube wound); the coil carries high-frequency AC — the alternating field induces eddy currents in the surface layer (skin effect: current concentrates within the "current penetration depth", shallower at higher frequency); within seconds the surface reaches quenching temperature (the core still cold), then water sprays quench it — the surface martensitizes hard while the core keeps its Q&T toughness. The trio of "electromagnetic heating + surface-only heat + seconds tempo": no composition change (medium-carbon steel suffices), case depth set by frequency, seconds per piece (volume lines' favorite).

The physical root of "surface-only" heating is the skin effect: an alternating current concentrates toward the surface of a conductor, and the higher the frequency, the thinner the concentrated layer. The coil's high-frequency AC generates an alternating magnetic field, which induces same-frequency eddy currents in the workpiece surface — the eddy currents become Joule heat in the steel's own resistance, and ferromagnetic material adds a share of hysteresis loss; once the surface passes the Curie point (about seven-hundred-odd degrees for iron) the magnetism disappears and only eddy-current heating remains. Penetration depth varies inversely with the square root of frequency, and gets deeper as resistivity rises: the hotter the steel, the higher its resistivity, so the hot layer keeps growing deeper by itself — a second variable besides frequency.

Fast heating is the third key: the surface crosses the transformation temperature in a fraction of a second to a few seconds, and conduction has no time to carry the heat into the core. Rapid heating also pushes the critical temperature up by tens of degrees and leaves the austenite grains no time to grow — the martensite that forms is fine and relatively tough, but the window narrows: a little more power density and fine grain turns into overheating.

The water spray follows immediately: the surface cools far faster than the critical cooling rate and austenite turns into martensite, while the core never reached transformation and keeps the tough structure of its pre-treatment (usually Q&T). Martensite formation comes with a volume expansion — the surface wants to swell and the cold core will not let it, so residual compressive stress is left in the surface layer. That is the mechanical reason induction hardening raises bending and torsional fatigue life, and the reason crank shoulder fillets must be hardened.

#### What it makes
Local shaft hardening: crank journals and fillets (crank induction hardening is engine industry standard), cam lobes, spline shafts, machine spindles, gears (tooth-by-tooth hardening of large modules). Depth tenths of a millimeter to several (frequency and time controlled). Low distortion (only the surface heats, core cold — slender parts warp far less than through quenching), light oxidation/decarburization (fast heating). "Shafts + local + volume" is its golden scenario. Low temper after (or self-tempering — the core's residual heat tempers the surface).

Automotive and construction machinery are its main battlefield: crank main and connecting-rod journals, camshaft lobes and journals, half shafts, driveshafts, CV-joint races, piston rods, pins, and tooth-by-tooth hardening of large-module gears — anything "regular revolved surface or profile-followable narrow band + high volume" belongs here. Case depth is often tenths of a millimeter to a few millimeters (typical order, per drawing), with 50–60 HRC at the surface and 25–35 HRC in the core (industry convention).

#### Frequency sets depth — the core of selection
High frequency (hundreds of kHz) gives shallow layers (within 1–2 mm — small parts), medium frequency (a few kHz, several mm — journals), line frequency (tens of mm — deep cases on big parts). The "frequency-depth" mapping lets designers pick the equipment tier to the case requirement; fillets harden too (shoulder-fillet quenching — the anti-fatigue detail; carburizing and induction both manage it, machining cannot). Induction process design is essentially "magnetic field geometry design" — the coil's shape decides the hardness distribution.

Common bands make a starting point for selection: line frequency (the 50 Hz order) reaches depths of ten-odd millimeters, for rolls and large shafts; medium frequency (hundreds of hertz to tens of kilohertz, a few kilohertz typical on journals) gives several millimeters and is the journal workhorse; high frequency (tens to hundreds of kilohertz) gives tenths of a millimeter to just over one millimeter, for small parts, thin cases and single gear teeth; the so-called super-audio band (about twenty to a hundred kilohertz) sits between the two. Frequency only decides which layer the heat prefers; the actual depth also depends on power, time, hardenability and cooling: pick the band from the depth requirement, then tune power and time.

The coil is this process's "cutting tool": wound from copper tube and water-cooled from inside, with a gap to the workpiece of one to a few millimeters (typical order — the smaller the gap, the higher the efficiency, but the greater the collision and arcing risk). Plain journals use a single- or multi-turn ring; shoulder fillets use a dedicated fillet coil so the fillet also enters the hardened case; hardening only a narrow band calls for a flux concentrator to squeeze the flux into that strip.

#### Typical defects
Depth short or over: frequency/power/time mismatch (hardness-traverse check). Quench cracks: quench too fierce or fillet overheating (the corner effect — fields concentrating at sharp corners is induction's classic trap). Soft bands: scan overlap zones (continuous quenching's seam soft band — design it into non-critical areas). Distortion: asymmetric spraying (symmetry management). Checks are "depth + surface hardness + cracks (magnetic particle)" — crack inspection is mandatory (crack risk higher than nitriding).

Quench cracking is the number-one risk, and the causal chain is clear: keyways, oil holes and step corners concentrate the flux → local overheating → transformation stresses stack up → the surface tears in tension as it cools; too-high water pressure, too-low water temperature and high carbon content all amplify it. So induction parts almost always get magnetic particle inspection. Under-heating does the opposite: undissolved ferrite is left behind, hardness will not come up and the case is short.

The rest are matched to parameters by symptom: soft bands are usually the scan overlap zone tempered by the following pass (a tempered band); depth out of spec means checking frequency and scan speed first, then lot-to-lot hardenability variation; distortion means checking spray symmetry; burning and burn pits mean power density too high, gap too small or dwell too long. The inspection set adds runout for distortion.

#### Process window: power, time and spray
The parameters form a chain, not independent knobs: frequency sets depth → power density sets the heating rate (0.5–2 kW/cm² typical order) → heating time sets temperature (usually within seconds per piece) → the delay from power-off to spray sets the degree of self-tempering → spray time and pressure set the final cooling rate. Too long a delay and the surface tempers itself with residual heat, losing hardness; too fierce a quench and cracking risk rises. The spray must be ring-shaped and symmetric, with pressure, temperature and flow written into the process card; a clogged nozzle is the most common shop-floor variable.

Water is the most common medium (fast cooling, cheap); alloy steels, complex shapes and higher-carbon parts switch to a polymer quench fluid (PAG type, i.e. polyalkylene glycol solution) to slow the cooling down. Check the coil periodically for distortion, leaks and deposits — once the coupling changes, power changes and depth drifts. Verify depth and hardness on a witness coupon for the first piece, then sample-inspect the batch.

#### Tempering, self-tempering and residual stress
Induction parts can skip the tempering furnace: spray only briefly after power-off and let the core's residual heat temper the surface to the 150–220 °C order — that is self-tempering: fast and cheap on energy, but the temperature is controlled indirectly through time and scatters widely; parts that need uniform hardness still go through furnace low tempering (150–200 °C, holding one to two hours order). Tempering relieves the quenching stress, lets retained austenite partly transform, and relaxes part of the residual compressive stress.

Also keep the two heat-treatment stages apart: Q&T is the pre-treatment that gives the core toughness and a uniform structure; induction hardening is the final surface treatment and only touches the surface. Reverse the order and you have simply tempered the hardened case away.

#### Material premise: why medium-carbon steel
Induction hardening changes no composition, so the hardness ceiling can only come from the carbon already in the steel: 0.35–0.55% typical order (45, 40Cr, 42CrMo, 50Mn and the like); below about 0.3% the ceiling is clearly not enough, above 0.6% cracking becomes sensitive and needs gentler cooling and stricter tempering.

Alloying elements (chromium, manganese, molybdenum) raise hardenability, so at the same cooling rate the case is easier to make deep and the transition zone steeper; the price is higher overheating and cracking risk, which is why alloy-steel parts rely more on polymer quench fluid and precise power control. The prior structure also enters the window: forgings are normalized or Q&T first to break up banded segregation and coarse pearlite, because a non-uniform structure makes hardness and depth wander on the same part. Ductile-iron parts need controlled graphite morphology and matrix pearlite — graphite nodules are stress raisers inside the case, so poor iron means more quench cracks.

#### Boundary statement
This card covers only the heating mechanism, depth selection, process window, tempering and defect criteria of induction hardening. Transformation and the critical cooling rate belong to [[quenching]], tempering transformations to [[tempering]], Q&T to [[quench-and-temper]], carburizing and nitriding to [[carburizing]] and [[nitriding]], laser hardening to [[laser-hardening]], crack detection by magnetic particle to [[magnetic-particle-testing]], case-depth metallography to [[metallographic-analysis]], hardness testing to [[hardness-testing]], and post-quench straightening to [[straightening]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Induction hardening: the coil around the journal induction-heats the surface past transformation in seconds, water spray quenching it into a hard case">
  <rect x="110" y="70" width="180" height="100" rx="10" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/>
  <rect x="110" y="70" width="180" height="100" rx="10" fill="none" stroke="var(--orange)" stroke-width="9" opacity="0.55"/>
  <path d="M84 58 h232 M84 182 h232" stroke="var(--brand)" stroke-width="6" opacity="0.8"/>
  <path d="M84 58 v124" stroke="var(--brand)" stroke-width="6" opacity="0.8"/>
  <g stroke="var(--orange)" stroke-width="1.6" fill="none">
    <path d="M92 84 q-8 10 0 20 M92 116 q-8 10 0 20 M92 148 q-8 10 0 20"/>
  </g>
  <path d="M200 40 v-12 M192 34 l8 -8 8 8" stroke="var(--brand)" stroke-width="2" fill="none" transform="rotate(180 200 34)"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="72" y="212">Induction coil (copper, MF/HF)</text>
    <text font-size="12" x="252" y="48">Surface self-heats</text>
    <text font-size="12" x="252" y="196">Water quenches it</text>
    <text font-size="12" x="60" y="34">Local shaft hardening · seconds</text>
    <text font-size="12" x="60" y="48">Frequency sets depth</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="72" y1="204" x2="92" y2="188"/>
    <line x1="252" y1="56" x2="262" y2="72"/>
    <line x1="252" y1="190" x2="266" y2="176"/>
  </g>
</svg>
```

### 一句话
The coil flash-heats the surface, water quenches it on the spot — hard only where wanted, in seconds.

### 使用场景
**什么时候用**
- Local shaft wear hardening: crankshafts, camshafts, spindles, splines
- Volume surface-hardening lines at seconds tempo
- Fillet fatigue strengthening (shoulder fillets hardened)
- Surface re-hardening of Q&T parts: the core is already set, only the surface is topped up

**什么时候不用**
- Loaded gear flanks (extreme contact fatigue) — carburizing
- Precision parts demanding micro distortion — nitriding
- Irregular complex faces — coils are hard to make (carburize or laser harden)
- Low-carbon parts — not enough carbon for high hardness (carburize or change the material)
- Thin-wall or corner-dense parts — overheating and cracking risk is high, assess case by case
- One-offs and small batches — coil and setup cost cannot be spread

### 主线位置
当前: 1
标题: Induction hardening flow
说明: Seconds tempo: induce — spray — temper

1. Q&T pre-treatment —— the core quenched and tempered first (toughness base)
2. Induction heat —— high-frequency current heats the surface in seconds
3. Spray quench —— synchronized spray, surface martensitizes
4. Low temper —— or self-tempering, stress released
5. Grind and inspect —— grind the journal, check depth, cracks, hardness

### 容易混淆
- vs **Carburizing**：physical vs chemical — induction changes only structure (medium-carbon steel, shallow fast cheap); carburizing changes composition (low-carbon steel, deep, contact-fatigue proof); "journals induce, gears carburize". The difference is mechanism, material and depth.
- vs **Furnace Through-Quenching**：surface vs whole — induction hardens only the surface (tough core, low distortion, fast); through quenching hardens everywhere (more distortion); "local induction, whole-body furnace". The difference is hardening extent.
- vs **Laser Hardening**：coil vs beam — laser hardening needs no coil and reaches odd local shapes (flexible, dear, thinner case); induction is fast and cheap on regular shaft faces; "regular shafts induce, odd shapes laser". The difference is geometric adaptability.
- vs **Flame Hardening**：coil vs flame — flame hardening heats the surface with an oxy-acetylene flame and then sprays water; cheap equipment, workable on very large parts and for on-site repair, but depth is governed by flame and travel speed with poor repeatability; induction works through the electromagnetic field, parameters are programmable and depth is stable, suiting volume regular parts. The difference is the heat source.

### 选择题
Why do crank journals widely use induction hardening rather than carburizing — the core process reason?
- A. Induction cases are deeper
- B. Journals are regular revolved faces at huge volume — induction's seconds tempo and low distortion fit perfectly, and journal wear needs no carburizing-class depth
- C. Induction creates no internal stress
- D. Induction needs no quench medium
答案: B
解析: Cranks are volume parts and journals regular cylinders — induction's efficiency advantage fully cashes in; carburizing is deeper but journals do not need it (A backwards); the water quench still makes stress and needs tempering (C wrong), and water IS the medium (D wrong).

### 接下来学什么
- [[carburizing]] —— the loaded-flank contrast: carburizing
- [[nitriding]] —— low-distortion precision: nitriding
- [[quenching]] —— the transformation basics behind induction hardening
- [[tempering]] —— what low tempering after the quench does
- [[laser-hardening]] —— the flexible contrast for odd local faces
- [[metallographic-analysis]] —— how case depth and structure are checked
- [[hardness-testing]] —— how surface hardness and traverses are measured
- [[magnetic-particle-testing]] —— the mandatory check for quench cracks
