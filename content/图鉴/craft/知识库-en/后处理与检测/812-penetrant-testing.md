## 812. Penetrant Testing (PT)

- id: `penetrant-testing`
- 主题: `t8`

### 你可能会说

> Aluminum, stainless — surface openings show up in dye.

### 是什么
Penetrant Testing draws dye into surface-opening flaws by capillarity, then "sucks" it back out with developer to reveal them — indifferent to magnetism, it inspects any non-porous material's surface openings.

Its physics has only two links: capillary in, capillary out; the "remove excess penetrant" step in between decides whether the indication comes out clean — the method is choosy about nothing but surface preparation, which is why it is "easy to start, hard to master".

### 别名
PT、Dye penetrant (the red version)、Fluorescent penetrant (the UV version)、Dye check

### 正文分点
#### Principle
Clean surfaces are coated (sprayed) with penetrant — capillarity draws it into surface-opening cracks and pores; after dwell, the excess is wiped, developer (a white powder layer) sprayed — the developer blots the dye back out like blotting paper, drawing red flaw images on white (color-contrast, daylight) or fluorescent images (UV-bright yellow-green). "Capillary in, capillary out" is the whole physics. "Openings" are the precondition: flaws must reach the surface (closed cracks are invisible — MT's ground).

The suction pressure of a capillary scales roughly with surface tension and the cosine of the contact angle, and inversely with the width of the opening — a narrower gap pulls harder but holds less liquid. Penetrants therefore aim for low surface tension (typical order 20–30 mN/m; water is about 72) and near-complete wetting of clean metal.

Developer is the second capillary: a porous powder layer draws the liquid at the flaw mouth out and spreads it sideways, so the indication is wider than the real flaw — an "amplification", not an "image"; liquid from deeper in the flaw keeps replenishing the mouth, so development takes on the order of ten minutes. Color-contrast reads red indications in white light; fluorescent reads yellow-green under UV, where the dark background gives higher contrast.

#### What it makes
Non-ferromagnetic and all materials' surface openings: aluminum parts (castings, welds — aerospace structures' standard check), austenitic stainless (magnetically blind — chemical vessel walls), titanium, plastic and ceramic joints, nonferrous castings' porosity. Portability superb (aerosol kits on site — field maintenance's universal surface check). Fluorescent out-sensitizes color-contrast (UV contrast extreme — fine cracks visible). PT is "the least equipment-hungry of the five" — aerosols suffice, why it is everywhere in field repair.

The industrial landing spots cluster: aerospace aluminum, titanium and stainless structural parts (critical ones run through fluorescent lines, read in a darkroom); chemical and energy austenitic vessels and heat-exchanger welds; forgings, heat-treated and ground parts in automotive and mechanical work, plus machined faces of die castings and weld openings — the common thread is a non-ferromagnetic material, or a geometry too complex to magnetize or energize.

Its strength is "whether and where": indications are direct, run with the flaw direction and can be measured for length; its weakness is "how deep and how big" — PT reports only the surface opening, and depth needs sectioning, UT or experience. If an opening is pressed shut, covered by a coating or plugged with oil, even the most sensitive penetrant cannot get in.

#### The "opening" precondition and surface state
Detection rides "how open the flaw is": sealed surfaces (scale, coatings, greased-shut mouths) keep dye out — cleaning and surface prep are PT's first gate; tight cracks (pressed shut) stay shut to dye (MT's advantage). Too-rough surfaces raise background noise (small indications drowned) — "surface prep is half the work" is PT's saying. Dwell and development times are the procedure's core parameters — skimping time is skimping detection.

Surface preparation runs in order: degrease; remove rust and oxide scale (never with grinding that "smears" the crack mouth shut); strip paint and plating; dry — residual water dilutes the penetrant and forms a film over the mouth. Cleaners must also be compatible with the penetrant; residue weakens wetting.

Roughness cuts both ways: too smooth and the liquid will not cling, so indications fade; too rough and background noise drowns the fine indications. Machining marks, scratches and oxide-scale press marks all show as linear indications and are the most experience-hungry call; porous surfaces (PM parts, graphite pores in cast iron, ceramics) soak the penetrant into the substrate, flooding the background red — effectively unusable.

#### Process window: temperature, time and light
Temperature, time and light are tied together. Workpiece and penetrant temperatures should be close; procedures commonly keep them in a near-ambient band (typical order 10–50 °C, per the process specification): cold raises viscosity and slows ingress, so dwell must lengthen; hot evaporates the penetrant and shifts its composition. Dwell commonly runs from a few minutes to the order of twenty; development in the ten-to-thirty-minute order; the drying temperature after water washing must not bake liquid out of the flaws (typical order 50–70 °C, per the specification).

Light is the hidden parameter: color-contrast reading needs enough white light on the surface (typical order 1,000 lx), while fluorescent work needs the darkroom white background very low (typical order below 20 lx) and enough UV irradiance at the inspection surface (typical order above 1,000 µW/cm²); lamps must warm up and be checked periodically — as a lamp ages, sensitivity quietly drops.

#### Choosing the penetrant system
By display: color-contrast reads in white light with no darkroom, good for the field and one-offs; fluorescent is more sensitive, good for volume lines and critical parts, at the cost of a darkroom and tighter discipline. By removal method there are three: water-washable (emulsifier built in, rinsed directly — simple but easy to over-wash), post-emulsifiable (emulsifier sprayed after dwell, then rinsed — high sensitivity, with emulsification time the critical control; over-emulsifying rinses the penetrant out of the flaws too), and solvent-removable (solvent and cloth, no water needed — the field aerosol kit is this type).

Developers come as dry powder (rough surfaces and welds, with pile-up background to control), water-suspendable (even coverage, needs drying) and solvent-based (fast-drying white background, common in the field). Three questions pick the system: how much sensitivity, is there water and a darkroom on site, and does the takt fit. One compatibility point is often missed: titanium, nickel-base alloys and austenitic stainless running hot must keep penetrant halogens and sulfur low — residual penetrant can take part in stress-corrosion cracking at temperature (per the process documents).

#### Process chain and discipline
The full chain is: pre-clean — dry — penetrate — remove excess — dry — develop — inspect — record — post-clean. Every step has its failure mode: poor cleaning leaves an oil film that blocks ingress; residual water dilutes the penetrant; over-removal washes the liquid already inside the flaw mouth; a thick developer buries the indication in powder while a thin one lacks contrast; too little light or a rushed read loses fine indications. Never skip post-cleaning — residue contaminates later operations and causes corrosion.

The field aerosol kit lives on wipe discipline: blot most of the penetrant with a dry cloth, then wipe one way with a solvent-damp cloth, changing cloths often and never rubbing back and forth — back-and-forth just moves penetrant from one spot to another. Water-washable and post-emulsifiable systems are controlled by water temperature, pressure and spray angle.

#### Typical defects
Misses: under-cleaned surfaces (oil plugging mouths), short dwell, over-washing (dye washed out of flaws — the rookie's classic). False calls: background contamination (residual fluorescence), neighboring parts cross-showing. Wrong developer: too thick buries indications, too thin lacks contrast. Acceptance: "sensitivity blocks (cracked panels) + process discipline" — panels verify the penetrant each shift (penetrants age).

The indication shape hints at the flaw type: cracks read as fine lines, broken or branched; porosity and shrinkage as round dots in clusters; lack of fusion and laminations as long bands or aligned dot lines; grinding cracks as groups perpendicular to the grinding marks or as a network. Reading does three things: separate relevant from non-relevant indications (structural discontinuities, machining marks, oxide-scale press marks, mating faces all show), measure length and direction, and grade to the acceptance standard.

Records must be complete: penetrant batch, temperature, the time of each step, test-block result, indication location and grade — without them the conclusion is not traceable.

#### Failure criteria and re-inspection
System failure has four layers: consumables (penetrant out of date or contaminated, fluorescence faded, developer caked or damp, test-block indication out of tolerance); process (temperature or time drifted without record, wash pressure too high, emulsification time out of control); people (qualification expired, interpretation experience short — PT reading is the most subjective of the surface methods); records (location, size or grade missing).

Re-inspection triggers: the same false indication twice or more in one batch; first and repeat reads disagreeing; a third party finding a miss; any parameter clearly out of window. Re-inspection means a different reader, a fresh penetrant batch, and if needed a cross-check with MT or ET; a remaining doubt goes to sectioning. If any layer fails, the whole batch's conclusion is untrustworthy.

#### Boundary statement
This card covers only the "capillary in, capillary out" route: color-contrast and fluorescent, water-washable, post-emulsifiable and solvent-removable, with its process window, reading and system criteria. Tight cracks in ferromagnetic parts belong to [[magnetic-particle-testing]], online inspection and coating thickness of conductive materials to [[eddy-current-testing]], internal flaws to [[ultrasonic-testing]] and [[radiographic-testing]], overall leak rate of seals to [[leak-testing]], and the five-method selection map to [[ndt-overview]]. The line against visual testing: visual reads only what the eye can see; PT amplifies an invisible opening into a readable indication — an extension, not a replacement.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="PT in three steps: dye wicks into surface openings, the surface is cleaned, developer draws the dye back out revealing the flaw">
  <rect x="70" y="120" width="260" height="44" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M150 120 v-18 M230 120 v-18" stroke="var(--red)" stroke-width="2.4"/>
  <path d="M150 120 v-14" stroke="var(--orange)" stroke-width="4"/>
  <path d="M230 120 v-6" stroke="var(--orange)" stroke-width="3" opacity="0.7"/>
  <rect x="196" y="94" width="68" height="20" fill="var(--surface)" stroke="var(--border)" opacity="0.9"/>
  <path d="M230 94 v10" stroke="var(--orange)" stroke-width="2.4"/>
  <path d="M112 84 h24 M126 76 l13 8 -13 8" stroke="var(--brand)" stroke-width="1.8" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="96" y="62">① Dye enters openings</text>
    <text font-size="12" x="196" y="84">② Wipe the surface</text>
    <text font-size="12" x="280" y="62">③ Developer draws</text>
    <text font-size="12" x="43.6" y="188">Surface-opening flaws (left filled, right being drawn)</text>
    <text font-size="12" x="30.4" y="221.4">"Openings" are the gate: closed cracks and porosity fail</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="282" y1="68" x2="262" y2="90"/>
    <line x1="150" y1="68" x2="150" y2="98"/>
  </g>
</svg>
```

### 一句话
Dye wicks into surface openings and the developer draws it out — magnetic or not, any non-porous material inspects.

### 使用场景
**什么时候用**
- Non-ferromagnetic surface checks: aluminum, stainless, titanium castings and welds
- Field maintenance's portable surface inspection (aerosols ready)
- Composites' and non-metals' surface openings (bonded edges)
- Volume fluorescent PT lines (aerospace standard)
- Final surface acceptance of critical load-bearing parts (forgings, heat-treated and ground parts)

**什么时候不用**
- Porous materials (PM parts, pottery — dye soaks everywhere)
- Tight cracks (MT does better)
- Internal flaws (UT, RT)
- Surfaces with coating, plating or oxide scale left on (the opening is covered)
- High-volume tube/bar/wire online inspection (ET is faster)

### 主线位置
当前: 1
标题: PT flow
说明: Clean — dwell — wash — develop — read

1. Surface clean —— degrease, strip paint and scale, dry
2. Penetrate —— coat, dwell per procedure
3. Remove excess —— wipe or water-rinse (never over-wash)
4. Develop —— spray developer, wait for the draw
5. Read and record —— daylight or UV; report

### 容易混淆
- vs **Magnetic Particle**：capillary vs leakage field — PT takes any non-porous material (aluminum, stainless, titanium) but demands openings; MT takes ferromagnets only (tight cracks too); "breadth of material goes PT, tight cracks go MT". The difference is material domain and the opening demand.
- vs **Eddy Current**：human displays vs electric signals — ET automates inline (tube lines) with no washing; PT is visual but piecewise manual with a messy process; "inline automation goes ET, pocket-portable goes PT". The difference is automation and field-friendliness.
- vs **Leak Testing**：flaw imaging vs leak rate — PT finds "where the flaw is"; gas tests measure "how much it leaks"; on seals they complement (PT locates, leak-testing quantifies). The difference is inspection level.
- vs **Visual Testing**：the eye versus capillary amplification — visual accepts only flaws already visible on the surface; PT amplifies a micron-scale opening into a readable indication; "macro surface goes visual, fine openings go PT". The difference is visibility.

### 选择题
Why does a stainless chemical vessel's internal weld inspection use PT rather than MT?
- A. PT is cheaper
- B. Austenitic stainless is non-magnetic — MT's material premise fails; PT asks only "non-porous + reachable", fitting exactly
- C. PT needs no cleaning
- D. MT cannot inspect welds
答案: B
解析: Magnetism is MT's hard premise — austenitic stainless is out outright; PT is the most material-tolerant (non-porous, non-absorbing only); PT is precisely the most cleaning-fussy (C wrong), and MT on welds is routine (D wrong).

### 接下来学什么
- [[eddy-current-testing]] —— surface inspection automated: eddy current
- [[magnetic-particle-testing]] —— the ferromagnetic contrast: MT
- [[ndt-overview]] —— the five-method map: where PT sits
