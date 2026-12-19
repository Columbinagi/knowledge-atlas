## 802. Shot Peening

- id: `shot-peening`
- 主题: `t8`

### 你可能会说

> Double a spring's life — hammer compressive stress into the surface.

### 是什么
Shot Peening bombards the surface with high-speed shot, plastic deformation planting residual compression — springs, gears and crankshafts' invisible armor and fatigue-life multiplier, the value king of anti-fatigue treatment. It lays on no coating and adds no heat; it only reworks the stress state and microstructure of the skin, a few tens of micrometres to a few tenths of a millimetre deep.

### 别名
Shot peening treatment、Shot strengthening、Stress peening (the variant)、Sand blasting、Scale cleaning

### 正文分点
#### Principle
Small steel shot (or glass, ceramic) bombards the surface at speed (air or wheel accelerated) — each pellet a micro "hammer", dimpling the skin plastically; countless dimples' plastic deformation leaves residual compressive stress (the elastic core squeezing the skin back), with work hardening and grain refinement besides. "Surface compression" is the core output: fatigue cracks usually start in surface tension zones — compression "presses down" the surface, delaying both crack birth and growth. "Trading work hardening for fatigue life" is peening's physics (work hardening's engineering application).

How the compression stays: the pellet presses a dimple into the impact point and the skin around it is pushed aside and permanently stretched; on unloading the elastic core underneath wants to spring back but is blocked by the now "swollen" skin — skin in compression, core in tension, one self-balanced stress field.

Compressive depth and work hardening are twin metrics: the bigger and faster the shot, the deeper the layer (plain steel commonly a few tenths of a millimetre), the surface grains hammered finer with hardness rising. But overworking makes the skin brittle and flaky — past a point more peening drives compression down, not up.

Why fatigue: cracks usually start in surface tension zones; compression pre-loads the skin so service tension must cancel it first before a crack can open — initiation life stretches by multiples, and short cracks are pressed shut.

#### What it makes
Anti-fatigue parts' standard post-treatment: springs (leaf and coil — peening is mandatory spring-making, life gains measured in multiples), gear roots (bending fatigue's key spot — after carburize-quench), crank fillets, connecting rods, landing gear and blades (blade peen forming — forming as a bonus). Effect metrics: the "Almen strip" (a standard strip's arc height — the industry measure of intensity) + coverage (the share of surface struck). Peening also cleans (shot blasting — but that is scale removal, a different aim).

Two variants go beyond fatigue: peen forming strikes one side of a thin sheet only, the unbalanced compression bowing it to the required contour — wing skins and other large panels take their shape this way; stress peening peens the part under a preload (a spring pre-compressed, say), so on release the compression stacks higher.

#### Peening vs shot blasting: same name, different fate
Shot blasting (the sand-blast family) removes surface matter (scale, old paint), the pellet as "sandpaper" — no compression sought (even controlled against distortion); shot peening manufactures a compressive layer (the pellet as "hammer") — parameters (hardness, speed, angle, coverage) all designed around compression. "Blasting is judged clean, peening is judged by arc height" — two acceptance systems, similar names, opposite philosophies.

Equipment blurs the two even further: one wheel-blast machine both cleans and peens, and the difference sits in shot shape and the acceptance language — round shot, high speed, high coverage, arc-height acceptance means peening; angular grit, low intensity, cleanliness acceptance means blasting.

#### Typical defects
Low coverage: an incomplete compressive layer (Almen + coverage checks). Over-peening: roughness worsens, thin walls distort (the pellet turning cutter, marring). Weak compression: pellet speed/hardness/angle off (Almen arc short). Contamination: broken shot embedded in the surface (shot management — broken-pellet ratio controlled). Acceptance is the trio "Almen arc + coverage + surface state" — among post-processing, one of the few quantified by standard test strips.

When intensity or coverage drifts, debug in order: first the parameters (air pressure, wheel speed, flow, distance, angle) for drift, then the shot (size, hardness, broken-shot ratio, roundness), then the operator (missed areas, poor overlap, wrong masking). A short arc usually means low pressure, worn shot gone fine or too little flow; a tall arc usually means excess speed or harder shot — do not read it as "peened harder", because over-peening flakes the surface and ruins roughness.

Another class is invisible: shot embedded in soft material (aluminium, titanium) becomes a corrosion source; peening streaks (nozzle moving too fast, uneven overlap) show up after painting. Critical parts add roughness plus a residual-stress profile by X-ray diffraction or hole drilling — that measurement belongs to [[residual-stress-testing]].

#### Equipment and shot media
Peening has two acceleration routes: compressed-air peening (nozzle) and centrifugal wheel blasting (the wheel throws the shot). The air nozzle reaches into cavities and aims at fillets and gear roots, which suits local work and complex parts; wheel blasting covers large areas at high throughput — leaf springs and wide plate — but cannot reach shadowed zones.

Media is chosen by whether iron contamination matters: cast steel shot is cheap and hard, the workhorse for steel parts, but it fractures and broken shot with sharp corners scratches the surface; cut-wire shot is round, long-lived and leaves a better surface; glass and ceramic shot carry no iron and suit aluminium, titanium, stainless and pre-plating work. Peening needs round shot — angular grit is the "sandpaper" of cleaning and deburring, and using it to peen only cuts the surface.

Shot size and hardness set "how deep and how rough": big shot hits deeper, leaves a thicker layer and a coarser finish; small shot stays shallow and fine; hardness must match the work — too soft cannot dimple it, too hard fractures early. Broken-shot ratio and size distribution are screened and topped up per batch. Aim the nozzle as close to normal as possible and fix distance and travel speed in the process card: an oblique stream cuts impact, and peening by feel drifts both intensity and coverage.

#### Intensity calibration: Almen strips and coverage
Industry measures intensity with the Almen strip: a standard spring-steel strip clamped in a holder, peened on one side, bows as the skin takes compression, and the arc height read off the gauge is the intensity. Type A (about 1.27 mm thick) is standard; higher intensity uses the thicker C, lower the thinner N; arc height is quoted in mil or millimetres — 8A means 0.008 in ≈ 0.20 mm on an A strip. Common parts sit around 4A–12A, per drawing and process specification.

Intensity is defined by the saturation curve: hold the parameters and keep extending the time; arc height rises fast then flattens, and the first point where "double the time adds no more than 10% arc height" is the intensity point, its time the saturation time. Strips must be mounted properly, peened on one face only and checked periodically; change pressure, shot, flow, distance or angle and the arc moves.

Coverage is a different thing: the share of the surface struck by dimples, where the industry's "100%" verdict is that 98% of the surface is already covered (no original surface visible). Coverage accumulates with time and flow, and volume work controls it by time multiples (double the time ≈ 200%). The two are not interchangeable — intensity is "how hard", coverage is "how complete"; an arc that passes with coverage short is the commonest hidden defect. One arc height can come from big shot at low speed or small shot at high speed, yet depth and roughness differ, so the specification must carry the shot spec too.

#### Process window and operation sequence
Where peening sits in the route is set by two rules: the compressive layer must not be cut away by a later process, nor relaxed by later heat. The classic order is rough machine — heat treat (carburize, quench, temper) — finish machine (grind) — peen — surface treatment/assembly: grinding removes the stressed skin, so peening follows final grinding; if high-temperature drying or stress-relief annealing comes after, compression is discounted, so the hot steps go first.

Before peening, mask mating faces, threads, bearing seats, sealing faces and precision holes — shot changes size and roughness and assembly accuracy goes with it. Thin walls and long rods bow when peened on one side: peen symmetrically on both faces or inside a dedicated fixture; peen forming exploits that bow on purpose, which is another route.

Temperature is compression's enemy: steel starts relaxing noticeably above roughly 200–300 ℃, aluminium far lower (order 100–150 ℃), the exact point depending on material and holding time. Parts serving hot discount the gain, and reviews must count thermal relaxation.

#### Scope and boundaries
This card covers only peening done to introduce residual compression: mechanism, equipment and media, intensity and coverage calibration, operation sequence, defects and acceptance. Shot blasting for scale and surface soil is out of scope — its acceptance is cleanliness ([[cleanliness-testing]]); roller burnishing of regular faces belongs to [[burnishing]]; work-hardening theory to [[work-hardening]]; residual-stress measurement to [[residual-stress-testing]]; roughness to [[roughness-measurement]]; carburizing and grinding to [[carburizing]] and [[grinding]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Shot peening: high-speed shot dimples the surface plastically, a residual compressive layer forming against fatigue">
  <rect x="70" y="150" width="260" height="40" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="70" y="150" width="260" height="12" fill="var(--brand)" opacity="0.45"/>
  <path d="M100 150 a8 5 0 0 0 16 0 M170 150 a8 5 0 0 0 16 0 M240 150 a8 5 0 0 0 16 0" fill="var(--surface)" stroke="var(--border)"/>
  <g fill="var(--gray-4)">
    <circle cx="120" cy="72" r="5"/><circle cx="170" cy="58" r="5"/><circle cx="230" cy="66" r="5"/><circle cx="282" cy="78" r="5"/>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1.4" stroke-dasharray="4 4">
    <line x1="122" y1="79" x2="108" y2="146"/><line x1="171" y1="65" x2="178" y2="146"/><line x1="231" y1="73" x2="248" y2="146"/>
  </g>
  <path d="M92 170 h216" stroke="var(--red)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.7"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="82" y="42">Shot stream (as hammers)</text>
    <text font-size="12" x="60" y="136">Compressive skin</text>
    <text font-size="12" x="252" y="170">Core tension balances</text>
    <text font-size="12" x="60" y="221.4">Dimples = plastic flow = compression</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="240" y1="136" x2="220" y2="148"/>
  </g>
</svg>
```

### 一句话
Shot as hammers hammers compression into the skin — strengthening you cannot see or touch, doubling fatigue life.

### 使用场景
**什么时候用**
- Fatigue-critical parts: springs, gear roots, crank fillets, rods
- Post-treatment of carburized-quenched parts (compression stacking — carburize + peen)
- Aerospace structurals' anti-fatigue requirements
- Ground surfaces that need their skin compression restored (peening after final grinding)

**什么时候不用**
- Static or low-cycle parts (small gains)
- Precision mating faces (peening changes size and roughness — mask them)
- Thin soft materials (distortion runs away)
- Hot service (steel above 200–300 ℃ relaxes the compression)
- Parts with macroscopic cracks (peening does not repair a crack, only delays initiation)

### 主线位置
当前: 1
标题: Shot peening flow
说明: Shot as hammers; compression is the product

1. Set parameters —— pellet material/size, speed, angle specced
2. Almen check —— strip arc height confirms intensity
3. Peen —— face by face, coverage monitored
4. Unmask and clean —— mating faces masked ahead; shot cleaned off
5. Inspect —— arc height, coverage, roughness accepted

### 容易混淆
- vs **Shot Blasting**：hammer vs sandpaper — peening pursues compression (Almen acceptance); blasting pursues cleanliness (cleanliness acceptance); one name, two philosophies. The difference is aim and acceptance system.
- vs **Roller Burnishing**：pellet cloud vs roller — burnishing rolls the surface (deeper compression, brighter finish, regular revolved faces); peening covers complex curves (full coverage); "regular faces roll, complex faces peen". The difference is tool form and geometric reach.
- vs **Work Hardening**：local vs whole — peening is work hardening's "surface-point application" (only the skin hardens, with compression); bulk cold deformation hardens throughout; peening is work hardening's engineered subdivision. The difference is the acted region.
- vs **Wheel Blasting (Centrifugal)**：compressed air vs spinning wheel — air peening reaches cavities and local areas; wheel blasting covers large areas at high output but misses shadowed zones; both can peen and both can clean, so the choice follows geometry and batch size.

### 选择题
Spring (leaf) manufacturing almost always peens. The physics behind the fatigue gain?
- A. The surface got smoother
- B. Residual surface compression offsets the working tension — fatigue cracks start in tension zones, and the compressed layer delays both birth and growth by multiples
- C. The pellets knocked the rust off
- D. The surface hardened, so it resists wear
答案: B
解析: Springs fail by fatigue — cracks start in surface tension zones, and peening's compression fights them directly (gains in multiples); peening actually roughens (A backwards), cleaning is a by-product not the aim (C), and the hardness gain is not the fatigue mechanism's core (D).

### 接下来学什么
- [[ndt-overview]] —— fatigue's gatekeeper: NDT
- [[work-hardening]] —— peening's physical base: work hardening
- [[residual-stress-testing]] —— compression needs data: residual stress measurement
- [[burnishing]] —— the regular-face counterpart: roller burnishing
