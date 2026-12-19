## 808. Wave & Selective Soldering

- id: `wave-selective-soldering`
- 主题: `t8`

### 你可能会说

> Big "legged" parts like connectors — can they not go through reflow?

### 是什么
Wave and selective soldering (the two through-hole routes: the wave sweeps molten solder across the board bottom and solders every through-hole in one pass; selective soldering uses a small nozzle to solder only designated points or regions) are the two routes for through-hole joining. They exist because large-pin, high-strength parts do not suit pure SMT — a joint through the board hole is one of the most reliable forms. The dividing line is not "what gets soldered" but how heat and solder are delivered: the wave treats the whole board as one object and gives solder in bulk; selective soldering treats each joint as an object and gives solder by program — and that line sets each route's board types, takt time and cost.

### 别名
Wave soldering、Selective wave soldering、Through-hole soldering、THT soldering

### 正文分点
#### Principle
Wave soldering in three steps: flux spraying → preheat → wave contact (the wave sweeps the board bottom; wave height, immersion depth and belt speed decide joint formation). Selective soldering is a "miniature wave": a small nozzle travels by program, fluxing, heating and soldering only designated joints — the answer for mixed boards (mostly SMD plus a few through-hole parts, where a full wave would re-melt the already-soldered SMD joints). Both routes balance the three-way trade of flux amount, temperature and contact time.

Only two actions really happen in soldering: wetting and filling. Flux dissolves the oxide films on copper and pins and shuts out air, so molten solder can spread over a clean face; the narrow gap between bore wall and pin forms a capillary channel, and solder is drawn into the hole, climbing from the bottom up. So hole fill is really about whether the surface is clean enough, whether the bore can vent gas, and whether the liquid solder gets enough time and temperature.

Preheat evaporates flux solvents, brings the activators up to working temperature, and cuts the temperature difference between board and molten solder — too large a difference shocks components. Wave contact is a brief "give solder + take solder": the wave pushes solder into the bore and drives gas out; as the board leaves, surface tension pulls the excess back to the pot and leaves the joint contour. The dual wave runs "turbulent first, laminar second": the first wave pushes solder into the bore, the second carries away the excess and smooths the shape. Selective soldering applies the same physics point by point, in three forms: single-point, drag and dip.

#### Process window: four knobs
Joint quality is set by four interdependent knobs: preheat temperature, solder pot temperature, contact time, and conveyor angle (which, with belt speed and wave height, fixes immersion depth).

Preheat: board top side commonly 90–120 ℃, lead-free often at the upper end (typical magnitude). Too little and the flux never activates while the bore stays cold; too much and the flux burns off early, making wetting worse.

Solder temperature: commonly 240–260 ℃ for leaded and 250–270 ℃ for lead-free (typical magnitude). Low side raises viscosity and slows wetting, inviting icicles and bridging; high side accelerates copper erosion, makes more dross and raises thermal-damage risk.

Contact time: commonly 2–4 s (typical magnitude), set by belt speed, wave width and immersion depth. Too short leaves the bore unfilled; too long scours the joint repeatedly and adds bridging and thermal damage.

Angle and immersion depth: conveyors commonly run a 3–7° tilt (typical magnitude) so solder drains back along the pins and leaves fewer icicles; immersion is commonly half to most of the board thickness — too shallow gives poor contact, too deep raises bridging and warpage risk.

The four knobs cannot be tuned one at a time: lowering pot temperature to save copper means buying wetting back with contact time or preheat, and speeding the belt to gain takt thins the hole-fill margin. First fix a window that reliably yields good joints, then hunt for the takt-versus-cost balance inside it — a change of board type, solder alloy or flux means re-validating.

#### Flux and solder: two invisible variables
Flux comes in three families by residue behaviour: rosin, water-soluble (strong activation, must be washed after soldering) and no-clean; application is commonly spray (thrifty, even) or foam (generous, good for heavily oxidized surfaces). Too little flux and wetting suffers; too much leaves more residue and can fill the bore and cause voids.

The alloy sets the temperature window: leaded eutectic melts around 183 ℃ — good wetting, wide window, but restricted by environmental rules; lead-free SnAgCu melts in the 217–220 ℃ magnitude, with a narrower window, slower wetting and faster copper erosion. Copper erosion is a long-term account: molten solder keeps dissolving copper from bore walls and pins, copper content in the pot rises with production, and past the limit joints turn brittle — analyze the bath and de-copper or replace the alloy on a schedule (limits and intervals per the alloy spec and process documents).

Dross is the daily account: oxide skins on the bath surface waste solder and can be carried up by the wave to form inclusions and solder balls; nitrogen shielding cuts dross, at the cost of gas consumption and equipment complexity.

#### Route choice for mixed boards
Mixed boards have four routes: full wave with a pallet fixture — SMD zones masked, only through-hole areas exposed, fast takt but fixtures are board-specific; selective soldering — SMD zones never touch molten solder, but takt accumulates point by point, with nozzle and program upkeep as added cost; through-hole reflow — pins ride the reflow oven with the SMD side and the bore is filled by extra paste from the stencil, saving a step but leaving large-thermal-mass connectors under-heated; press-fit — interference fit without molten solder, vibration-proof but needing dedicated equipment and pins — see [[press-fit-and-tht]].

The choice compresses into three questions: how many through-hole joints, and how scattered? how close are the SMD zones to the through-hole zones? what are the volume and changeover rate? Many and scattered favours wave or selective; few and small can try through-hole reflow; the closer the zones, the more selective wins; one board type at high volume favours wave with a fixture. A common double-sided mixed chain: side A SMT reflow → side B SMT reflow → selective through-hole soldering → cleaning → inspection.

#### What it does
Reliable soldering of through-hole connectors and power parts, selective processing of mixed boards (leaves soldered SMD zones untouched), and a complete route for double-sided mixed assembly. For heavy inserted parts such as high-current lugs, relays, transformers and large capacitors, the through-hole joint carries both electrical connection and mechanical fixing — it is conductor and structure at once, which is why they stay on the board.

#### Key metrics or failure modes
Four anchors: hole fill (does solder climb the bore), bridging and icicles (neighbouring joints connected), flux residue, and selective repeat accuracy (nozzle positioning and thermal compensation). Typical scenes: "connector joints under-filled in batches" — insufficient preheat leaves the bore too cold; "mixed board's SMD joints re-melted" — a board that should have gone selective was pushed through the full wave.

Hole fill is a causal chain: poor bore plating → wetting never starts; wrong bore-to-pin clearance (too tight vents badly); insufficient preheat → solder freezes; flux failure → surfaces not clean; short contact time or the wave shadowed by tall components (shadow effect). Acceptance commonly uses the general yardstick of "vertical fill reaching more than half the hole height", with the exact ratio set by product class and technical agreement; judgement uses X-ray and cross-section.

Bridging and icicles happen at the moment solder leaves: tight pin spacing, long pins, oversized solder-mask openings, too little flux, low pot temperature, mismatched belt speed and angle all leave a bridge or a spike. Countermeasures: wider pad spacing, kept solder mask dams, thieving pads where needed.

Flux residue is a slow metric: no-clean does not mean no residue — residue absorbs moisture and drives electrochemical migration and leakage; water-soluble residue is corrosive and must be washed with ionic contamination verified. Selective soldering adds a repeat-accuracy layer: a clogging nozzle shrinks solder volume gradually, so failures often show as "boards turn bad in batches from board N onward". Other defects: solder balls, voids, lifted parts, thermal damage and board warp.

#### Inspection, verification and equipment upkeep
Inspection runs in three layers: visual for appearance (contour, icicles, bridging, residue), X-ray for bore fill and hidden bridging, cross-section as the destructive arbiter; selective joints are often hidden by connectors, so X-ray and first-article cross-sections matter more. Process windows are measured, not guessed: thermocouples trace the profile and a coupon with a representative through-hole array runs the parameter matrix, then re-validation after any board type or alloy change. Equipment upkeep maps onto defects: wave machines need wave stability, dross control, bath analysis and conveyor-finger cleanliness; selective machines need nozzle checks (clogging, wear, solder build-up), pot level and bath analysis, and program review.

#### When not to use it
Pure-SMD boards (no through-hole parts) — go straight to reflow; this card covers "through-hole soldering", and the solderless press-fit variant lives at [[press-fit-and-tht]].

Other cases not worth forcing: connectors so fine-pitched that the wave cannot avoid bridging (switch to selective or through-hole reflow, and validate); boards carrying very low-temperature parts (batteries, plastics, sensors); thin or large boards that flex under the wave; very small volumes with frequent changeovers, where a dedicated fixture never pays back. Conversely, an all-through-hole board with hundreds of joints is too slow point by point under selective soldering — the full wave is the right answer.

#### Boundary
This card covers only the two through-hole soldering routes: principle, process window, route choice for mixed boards, defects and inspection, equipment upkeep. SMT placement and reflow belong to [[smt-assembly]] and [[reflow-soldering]]; solderless press-fit to [[press-fit-and-tht]]; post-solder protection to [[conformal-coating]]; X-ray reading of bore fill and bridging to [[xray-inspection]]; yield and rework to [[yield-rework]]; incoming and PCB quality to [[incoming-quality]] and [[pcb-fabrication]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Wave versus selective: full-board wave for all-through-hole boards; a small nozzle for mixed boards protecting soldered SMD zones; hole fill and bridging flagged">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Two routes for through-hole soldering</text>
  <rect x="30" y="42" width="160" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="110" y="60" font-size="12" fill="var(--text-2)" text-anchor="middle">Wave: whole board</text>
  <line x1="30" y1="80" x2="190" y2="80" stroke="var(--brand)" stroke-width="3"/>
  <path d="M 30 80 q 10 -8 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0" fill="none" stroke="var(--brand)"/>
  <text x="106" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">all-TH board · one pass</text>
  <rect x="210" y="42" width="160" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="290" y="60" font-size="12" fill="var(--text-2)" text-anchor="middle">Selective: point by point</text>
  <line x1="210" y1="80" x2="370" y2="80" stroke="var(--border)"/>
  <circle cx="250" cy="80" r="8" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <circle cx="300" cy="80" r="8" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="290" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">mixed board · SMD zones untouched</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="122" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="114" y="140" text-anchor="middle">Hole fill: solder climbs the bore</text>
    <text font-size="12" x="114" y="156" text-anchor="middle">poor preheat → pseudo joint</text>
    <rect x="206" y="122" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="286" y="126" text-anchor="middle">Bridging: neighbors connected</text>
    <text font-size="12" x="294" y="156" text-anchor="middle">wave parameters and spacing</text>
  </g>
  <text x="200" y="192" font-size="12" fill="var(--text-2)" text-anchor="middle">flux amount × temperature × contact time</text>
  <text x="200" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">mixed board through full wave → SMD joints re-melted</text>
</svg>
```

### 一句话
The wave solders "the whole board at once", selective soldering "point by point by program" — the two through-hole routes; hole fill and bridging are the key metrics, and a mixed board through the full wave re-melts its SMD zone, so the route is chosen by fit, not by rank.

### 使用场景
**什么时候用**
- Choosing the soldering process for connectors and power parts
- Route planning for mixed boards (SMD + through-hole)
- Attribution of "poor hole fill" and "bridging" problems
- Sequencing a double-sided mixed board (which side reflows first, where through-hole soldering sits)
- Machine selection and process-window validation for wave vs selective
- Acceptance criteria and cross-section reading for through-hole joints

**什么时候不用**
- Pure-SMD boards — straight reflow
- Solderless through-hole joining — press-fit
- Fine-pitch connectors forced through the wave — validate first, or switch to selective / through-hole reflow
- Boards with very low-temperature parts — the wave's heat load hurts them first
- All-through-hole boards with hundreds of joints under selective — takt never pays
- Using through-hole reflow for every large connector — big thermal mass stays under-heated

### 主线位置
当前: 2
标题: Electronics manufacturing chain: bare board to delivery
说明: Through-hole soldering is the other half of "placement and soldering"

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **Wave versus reflow**：wave "through-hole parts, a wave under the board", reflow "SMD parts, the whole board through the furnace" — component class decides the route.
- vs **Wave versus selective**：wave "solders everything once", selective "solders by program point by point" — all-TH boards versus mixed boards.
- vs **Wave versus through-hole reflow**：the wave fills the bore by contact with liquid solder, through-hole reflow by paste volume and a reflow profile — large-thermal-mass connectors usually only take the former.
- vs **Hole fill versus pad wetting**：hole fill looks "up the bore" (vertical), wetting looks "across the pad" (planar) — two inspection faces of a through-hole joint.

### 选择题
On a mixed board (many SMD parts plus four through-hole connectors) the connector joints under-fill and some SMD joints turn dull. The soundest process attribution?
- A. The board went through a full wave — the through-holes under-fill and the soldered SMD joints re-melt; switch to selective soldering
- B. Reflow peak too high
- C. Poor placer accuracy
- D. Board warpage
答案: A
解析: Both symptoms share one source — the full wave starves the through-holes (preheat/contact time) and re-melts the SMD joints (dull); the mixed-board answer is selective soldering that touches only the through-hole zone.

### 接下来学什么
- [[press-fit-and-tht]] —— the solderless branch of the through-hole route
- [[reflow-soldering]] —— the SMD route for contrast
- [[conformal-coating]] —— the protection step after soldering
- [[xray-inspection]] —— how to read hole fill and hidden bridging by X-ray

### 来源
- Wave soldering textbook (name reference)
- Selective soldering application guide (name reference)
