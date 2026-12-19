## 106. High-Pressure Die Casting

- id: `high-pressure-die-casting`
- 主题: `t1`

### 你可能会说

> Phone housings this thin, tens of thousands a day? That is die casting country.

### 是什么
High-pressure die casting is a casting method in which a hydraulic ram drives molten metal from the shot chamber into the closed metal mold cavity at high speed and high pressure within fractions of a second, and the metal solidifies under pressure — the workhorse process for high-volume, complex, thin-wall non-ferrous parts. It strings melting and trimming into an automated cycle measured in seconds, one of the highest-volume forming routes for automotive housings and 3C structural parts.

### 别名
Pressure die casting、Die casting、High-pressure die casting、HPDC

### 正文分点
#### Principle
Molten metal is ladled into the shot chamber; the plunger rams it into the closed metal cavity at high speed — filling takes hundredths of a second, the metal sprays into the cavity like mist, and the intensification system then presses on the still-unsolidified core to feed it. Pressure spans the whole "fill — intensify — solidify" sequence; this is the fundamental difference from gravity casting: walls down to a few tenths of a millimeter, lettering and textures, finned complex structures — all fillable only thanks to this pressurized speed and force.
The shot is not one uniform acceleration but three stages: the slow-shot stage pushes the metal surface smoothly up to the gate without waves or entraining shot-chamber air; the fast-shot stage accelerates abruptly at the gate, atomizing the metal into the cavity so it fills the thinnest walls before freezing; the moment filling ends the intensification stage takes over, the plunger keeps advancing and pressure peaks, compacting the still-liquid core. The switchover points are set by the shot curve.

#### What it makes
Aluminum above all; zinc, magnesium and copper alloys are equally mature. Walls from a few tenths of a millimeter to several millimeters, dimensional accuracy typically a few hundredths-to-tenths of a millimeter or better, smooth surfaces usable as-cast; engine blocks, gearbox housings, motor end bells, 3C structural parts, door beams are typical products. The volume threshold is high — die casting dies are among the most expensive casting tools, and at least tens of thousands of pieces are needed to amortize one. Detail is its home turf: one shot forms ribs a few tenths of a millimeter thick, textures, cooling fins, raised lettering and tapped pilot holes, leaving machining for mating faces and hole patterns only; recent mega-casting produces a rear floor or front compartment that used to be welded from several stampings in a single shot.

#### Cold chamber and hot chamber
A cold-chamber machine keeps the melting furnace separate from the shot chamber: each cycle ladles metal into the chamber and rams it, so the chamber is not permanently immersed in hot metal — which is why it can run aluminum, magnesium and copper alloys, and the vast majority of automotive aluminum die castings come from cold-chamber machines. A hot-chamber machine keeps its shot chamber and gooseneck submerged in the furnace; metal is forced straight from the gooseneck into the cavity and drains back after the shot, giving a faster cycle and less oxidation — but only low-melting alloys such as zinc qualify, and zinc hardware, locks and small 3C parts are almost all hot-chamber work.
The choice follows melting point: an alloy hot enough to erode a submerged gooseneck is confined to the cold chamber, while a low-melting alloy is worth the hot chamber's faster cycle.

#### Die, gating and overflow
The die has a fixed half and a moving half; metal travels through the sprue bush, sprue, runner and gate into the cavity, and the gating plus overflow system together decide the filling pattern. Gate position, direction and cross-section are the first decision in die design: aimed at a core it erodes and solders, aimed at a wall it leaves flow marks, and several streams meeting deep in the cavity tend to form cold shuts; overflow wells at the flow end catch cold metal and gas, which then leaves through vents or a vacuum valve.
Dies are usually made of hot-work die steel with a hardened cavity surface to withstand aluminum wash and thermal cycling; their main failure modes are heat-checking cracks, die soldering and parting-line wear, with die life typically tens of thousands to a hundred-odd thousand shots (indicative).

#### Process window and typical parameters
The window is bounded by four parameter groups — pouring temperature, die temperature, shot speed (slow and fast stages) and intensification pressure — plus dwell time and die spray. Aluminum pouring temperature is typically 650–700 °C (indicative) and die temperature typically 150–250 °C; gate velocity in fast shot is typically tens of meters per second, and intensification specific pressure typically tens to a hundred MPa (indicative). Higher speed fills better but raises porosity tendency; a hotter die improves fluidity but increases soldering and distortion risk.
Locking force must hold projected area times specific pressure plus margin: the larger the part and the higher the pressure, the bigger the machine — automotive structural parts commonly run in the thousand-tonne class, mega-casting up to the ten-thousand-tonne class (indicative). Vacuum die casting evacuates the cavity to a rough vacuum before filling, markedly cutting porosity, which is what finally allows solution treatment ([[solution-treatment]]) plus aging ([[age-hardening]]) and welding of die castings.

#### Why porosity is die casting's birthmark
Filling is so fast that cavity gas cannot escape through the vents and is swept into the metal as subsurface porosity; air entrapment in the shot chamber is equally hard to avoid. Sealed inside the compact structure these pores do no harm — but heat the casting (solution treatment, welding) and the trapped gas expands, blistering the surface. So die castings traditionally are not heat-treated and are hard to weld — the remedies are vacuum die casting (evacuating the cavity) or squeeze casting (low speed, high pressure). "Porosity and blistering risk" is the key to reading any die casting's process route. There are three gas sources: air originally in the cavity that cannot escape through the vents in time; air in the shot chamber wrapped into the stream; and gas from the decomposition of die spray and release agents, plus hydrogen dissolved in the aluminum that comes out of solution as it freezes. High pressure packs this gas into shrunken pores whose internal pressure stays above atmosphere after cooling, so any heating pushes outward — porosity is pressed in, blistering is heated out. Porosity is round and bright and sits near the surface and at the fill end; shrinkage is irregular, darker and sits in thick hot spots.

#### Typical defects
Porosity: round bright subsurface holes that show up only after machining. Cold shuts and flow marks: streaks where two fronts meet or at the fill end. Cracks: at thick-thin junctions and ejector positions. Soldering and drag: insufficient draft or a failed release coat pulls streaky gashes. Shrinkage is comparatively mild — intensification presses it out, the other face of die casting's dense structure. More finely: hot tears sit at thick-thin junctions and corners with an oxidized fracture; distortion comes mostly from ejection and uneven cooling; flash from insufficient locking force or a worn parting line; misruns from insufficient filling capability, leaving short metal at the end. Read defects by location and shape first, then work back to venting, feeding, filling or ejection.

#### Alloys and designations
Aluminum is the biggest consumer, usually Al-Si-Cu grades (designations such as ADC12 and A380): silicon gives fluidity and a low hot-tearing tendency, copper adds strength and machinability at some cost in corrosion resistance; Al-Si-Mg grades are tougher but cast less well and lean toward low-pressure, gravity or semi-solid routes; Al-Mg grades resist corrosion best but flow poorly and solder easily. Zinc alloys melt low, hold dimensions and plate easily — hardware and precision small parts are their territory; magnesium is about two-thirds the density of aluminum and shines in thin walls, but melting and filling need inert-gas protection.
Choose by four questions: how thin is the wall, is corrosion resistance enough, are dimensions critical, and is weight saving required.

#### Quality and acceptance criteria
Acceptance has three layers: appearance and dimensions, internal soundness, mechanical properties. Dimensions are checked on a CMM ([[cmm-measurement]]) for mating faces and hole patterns; internals are checked by radiographic testing ([[radiographic-testing]]) or industrial CT ([[industrial-ct]]) for porosity and shrinkage, and leak-tight parts get a leak test ([[leak-testing]]). Criteria are graded by zone: sealing faces, machined faces and load-critical zones may not carry interconnected porosity, and the exact limits follow the customer drawing and technical agreement (no public uniform value).
Die-cast aluminum typically reaches 200–300 MPa tensile strength with 1%–3% elongation at break (indicative); interconnected porosity can be sealed by vacuum resin impregnation for leak-tight parts; weld repair needs dedicated filler and process and risks blistering in the heat-affected zone. Source control remains vacuum die casting, local squeeze and the shot curve.

#### Boundary: what this card covers
This card covers only the high-speed, high-pressure filling route of HPDC: the three shot stages, cold versus hot chamber, die and gating, the process window, common alloys, defects and acceptance criteria. Low-pressure belongs to [[low-pressure-casting]], gravity permanent mold to [[permanent-mold-casting]], the slow-fill plus high-pressure compaction route to [[squeeze-casting]], semi-solid slurry forming to [[semi-solid-forming]] and cavity-side negative-pressure filling to [[vacuum-suction-casting]]; deburring and the inspection overview live in [[deburring]] and [[ndt-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="High-pressure die casting shot cross-section: the plunger drives molten metal from the shot chamber at high speed into the closed metal mold cavity">
  <rect x="70" y="96" width="128" height="30" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="104" y="99" width="92" height="24" fill="var(--orange)" opacity="0.9"/>
  <rect x="44" y="98" width="26" height="26" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M198 100 h24 v22 h-24 Z" fill="var(--orange)"/>
  <rect x="222" y="48" width="34" height="126" fill="var(--gray-4)" opacity="0.35"/>
  <rect x="308" y="48" width="34" height="126" fill="var(--gray-4)" opacity="0.35"/>
  <rect x="256" y="86" width="52" height="46" rx="5" fill="var(--orange)" opacity="0.9"/>
  <circle cx="292" cy="150" r="9" fill="var(--orange)" opacity="0.7"/>
  <path d="M36 111 h18 M46 104 l10 7 -10 7" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="30" y="146">Plunger</text>
    <text font-size="12" x="120" y="150">Shot chamber · metal</text>
    <text font-size="12" x="206" y="36">Fixed die</text>
    <text font-size="12" x="310" y="36">Moving die</text>
    <text font-size="12" x="252" y="76">Cavity · casting</text>
    <text font-size="12" x="304" y="176">Slag well</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="52" y1="134" x2="55" y2="122"/>
    <line x1="272" y1="80" x2="272" y2="86"/>
  </g>
</svg>
```

### 一句话
The plunger shoots chamber metal into the steel cavity at high pressure and speed — king of thin-wall complex parts, and porosity is its birthmark.

### 使用场景
**什么时候用**
- High-volume aluminum and zinc thin-wall complex parts: housings, brackets, structural parts, decorative parts
- Parts wanting stable dimensions, as-cast surfaces and minimal cutting
- One-shot forming of threads, lettering and cast-in inserts
- High-volume housings for cars and the e-drive: gearbox housings, motor end bells, inverter enclosures

**什么时候不用**
- Small batches — the die cannot amortize; sand, permanent mold or machining instead
- Thick heavy sections — internal feeding is hard and shrinkage risk is high; low-pressure or gravity instead
- Structural parts needing heat treatment or heavy welding — trapped gas blisters on heating
- Parts with a wide spread of wall thickness — thick hot spots and thin walls cannot share one feeding and filling window

### 主线位置
当前: 1
标题: HPDC cycle
说明: High-speed shot and intensified solidification are the two core stages; the rest is mold logistics

1. Clamp —— the two die halves close and lock, locking force braced against injection
2. Inject and fill —— the plunger runs slow then fast, metal fills the cavity in an instant
3. Intensify and solidify —— intensification pressure compacts the unsolidified core, feeding it dense
4. Open and eject —— after solidification the die opens, ejector pins push out the casting with its runner and overflows
5. Trim and clean —— runners, overflows and flash cut off; surface checked and stored

### 容易混淆
- vs **Gravity permanent mold casting**：different filling power — die casting fills fast under pressure (thin walls, bigger volume) but carries porosity risk and cannot be heat-treated; gravity filling is calm with dense structure and heat-treatable, but wall and complexity ceilings are low. The difference is filling mode, wall capability and porosity risk.
- vs **Low-pressure casting**：pressure direction and magnitude — low-pressure rises gently from the mold bottom with small pressure (slow but clean, first choice for leak-tight parts); die casting is fast and violent with stronger shape and volume capability. The difference is pressure scale, fill speed and porosity tendency.
- vs **Squeeze casting**：die casting chases "fast filling", squeeze casting flips it to "slow filling + high-pressure compaction" — the metal crystallizes directly under pressure, internally dense and heat-treatable, but shape complexity is lower. The difference is fill speed and feeding mode.
- vs **Closed-die forging**：die casting fills as a liquid and feeds by pressure, carrying gate-line porosity and flow marks; closed-die forging shapes solid metal, giving a dense, continuously flowing structure and better mechanical properties, but it cannot form thin complex internal cavities. The difference is state of matter, density and shape capability.

### 选择题
A machined die-cast aluminum part shows round bright subsurface holes, and someone proposes solution heat treatment to raise its strength. Why is that proposal risky?
- A. Heat treatment would kill the die casting die
- B. Gas inside the subsurface pores expands on heating and blisters the surface
- C. Aluminum alloys cannot be heat treated
- D. Die castings are too thin and would melt
答案: B
解析: The gas swept in during fast filling is die casting's common birthmark — on heating it expands and blisters the surface, exactly why die castings traditionally skip heat treatment and resist welding; some aluminum alloys are expressly heat-treatable (C wrong), and the die or wall thickness has nothing to do with it (A, D wrong).

### 接下来学什么
- [[low-pressure-casting]] —— move the pressure to the mold bottom: the route for leak-sensitive parts
- [[permanent-mold-casting]] —— the gravity sibling in the same metal-mold family
- [[vacuum-suction-casting]] —— the mirror brother: pulling metal up by cavity-side vacuum
- [[squeeze-casting]] —— the same shot hardware in slow-fill, high-pressure form: giving way to feeding and heat treatability
- [[die-forging]] —— the route off liquid and into solid, when dense structure and mechanical properties matter
