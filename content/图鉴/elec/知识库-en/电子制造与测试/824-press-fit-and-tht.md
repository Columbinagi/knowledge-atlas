## 824. Press-fit & THT

- id: `press-fit-and-tht`
- 主题: `t8`

### 你可能会说

> Do connectors always have to be "soldered" on? Some are "pressed", aren't they?

### 是什么
Press-fit and through-hole technology (THT's two routes: press-fit joins pin and plated bore by controlled mechanical pressure — an elastic, gas-tight contact without solder; soldering fixes pin to bore with molten metal) are two implementations of through-hole joining. They exist because connectors and power devices need mechanical strength and current capacity far beyond SMD joints. Press-fit removes "soldering" altogether, trading the pin's elasticity and a tight bore fit for the joint; both routes share plated through-holes as their common language, and differ in "force or heat".

### 别名
Press-fit process、Through-hole insertion、THT assembly、Solderless press connection

### 正文分点
#### Principle
Two routes' mechanisms: press-fit (pins shaped with specific cross-sections — pressing in creates elastic metal contact with the bore wall forming a gas-tight zone; joint quality is characterized by the "insertion-force curve" — too little force leaves weak contact, too much damages the bore; bore tolerance and plating thickness are the two design partners) and soldering (wave or selective soldering fills the pin-bore gap with molten solder, see [[wave-selective-soldering]]). Press-fit's unique advantages: no thermal stress (parts never see solder heat), reversible (pull out and re-fit — rework friendly), solder-free. Design-fit core: bore, copper and pin geometry together set contact pressure.

Metal touches metal only at micro asperities; current squeezing through those spots creates constriction resistance, and surface oxide films add a film resistance on top. Press-fit has no flux to "wash" the film away — it can only break the oxide by contact pressure and squeeze soft plating into real contact area. So the crux is not "can it be pressed in" but "how much pressure is left after pressing": the compliant section bows against the bore, springs back past the narrowest point, and presses the gap down below the micron level, sealing oxygen out — that is the gas-tight contact.

The insertion-force curve is a continuous record of that physics: force rises with displacement, peaks at the narrowest point, falls back as the pin passes it, and rises again when the housing seats — the peak measures interference, the final value tells "bottomed out or not".

#### Compliant pins and the fit discipline
Press-fit builds "elasticity" into the pin itself. The most common section is the eye-of-the-needle: a slender slot in the middle leaves two elastic beams that close while pressing in and reopen past the narrowest point to grip the bore wall; C-beams and twin beams also exist. Good design hinges on elastic reserve — nominal interference is only tens of microns, while the elastic travel must keep several times that as margin (typical magnitude, per connector spec). When temperature cycles swell the bore and relax the copper, the reserve still compensates; if the bore is too small or interference too large, the beams are nearly closed at insertion with zero reserve, and pressure decays within a few cycles — "tighter is more reliable" is an illusion.

The board side must be treated as a mechanical fit, not as an ordinary via: surplus in a soldered hole is filled by solder, but surplus in a press-fit bore eats elastic travel directly — so bore tolerance, wall roughness, copper density and hole position need their own process class (hole formation and copper belong to [[pcb-fabrication]]). Typical press-fit bores are around 1 mm, with a band tighter by one class than wave-solder holes (±0.05 mm magnitude, typical, per connector and board-fab specs); copper is typically 20–25 µm average and uniform over depth (typical) — too thin and the pin scrapes through or thermal cycling cracks it, too thick and it narrows the bore and raises insertion force. Off-center holes make the pin press in skewed and scrape the wall; thin boards lack retention, thick boards may not bottom out; solder residue or oxide in the bore stops the pin short.

#### Press-fit process window
The window is guarded by three things: press, alignment and curve. The press must be "slow and steady": a servo press descends at controlled speed, the board needs rigid backing, and the tool covers the connector body instead of loading one spot — too fast is impact, weak backing is board bow. Before pressing, check three things: pin coplanarity and straightness, bore contamination and oxide, board warp and locating pins.

Curve monitoring separates press-fit from plain insertion: record force–displacement per connector or pin row, and judge acceptance against limits plus a shape template rather than "did it bottom out". In a multi-pin row the single-pin anomaly averages out; critical parts need zone sensing or single-pin sampling. After pressing, check full seating, skew, board-face witness marks and a first-article cross-section. Rework is a limited resource: the bore is permanently deformed after pull-out, so the same bore can usually be re-pressed only once or twice (per connector spec), and a pulled connector is generally scrapped.

#### What it does
High-strength mechanical connection (the mainline for connectors under vibration — vehicle connectors use press-fit widely), high current capacity (large cross-section pins against a broad bore-wall contact — power parts), reversible assembly (pull and replace at rework without heating the board).

Three often-overlooked values: no thermal damage — press-fit avoids solder temperature, so heat-sensitive parts need no second thermal shock; no solder residue — no flux or dross, lower corrosion risk; low parasitics — power modules connect pins straight to busbars, short path and low inductance. The price is a more accurate board and a press on the line.

#### The soldered side of through-hole
The other route is soldering: wave soldering sweeps a molten wave across the board bottom to fill every through-hole at once, while selective soldering repairs point by point with a small nozzle (mechanism in [[wave-selective-soldering]]). Solder wets and capillaries into the hole, forming copper–tin intermetallics — a metallurgical, permanent joint; the price is solder heat around 250 °C (typical), flux residue, and fill quality that depends on outgassing and shadowing.

Compare the trade-offs: solder strength comes from the joint and bore wall, and solder itself is weak, so heavy parts often need lead forming or tie-downs; press-fit retention comes from elasticity, usually higher and more stable, but a deformed bore is hard to recover. Soldering tolerates rework (re-solder repeatedly); press-fit rework is limited. Cost favours mature soldering at volume; press-fit needs dedicated equipment and a tighter board, but saves solder and cleaning. Three questions decide: how high are the mechanical and current demands? can the board hold tight tolerances and full copper? which matters more, rework or heat sensitivity?

#### Key metrics or failure modes
Four anchors: insertion-force curve (the acceptance basis against a qualification window), contact resistance (the electrical reading of the press zone), bore/copper fit (oversized bores lose pressure, undersized damage the wall — a tolerance discipline on the PCB side), and fretting wear (micro-motion under vibration — the root of long-term resistance drift). Typical failure scenes: "connector batches with abnormal contact resistance" — bore tolerance drift at the board fab or pin geometry flaws; "insertion-force curve alarms" — press control or bore-fit problems; the curve is the first evidence.

All four anchors must land on measurable quantities: the curve's peak and final-value window; contact resistance measured by four-wire method down to the milliohm level (typical magnitude, limits per product spec); retention sampled against a pull-out lower limit; fretting from resistance change after temperature-vibration combined testing. Add bore-wall integrity (cross-section or X-ray for copper cracks and lip lift, inspection in [[xray-inspection]]) and insertion depth.

Failure chains are worth more than single points: bore out of tolerance → low pressure → higher resistance and lower retention → fretting under vibration → wear debris and oxide → resistance drift and rising temperature → thermal relaxation → pressure drops again. Another chain: thin copper or voids → pressed-in scraping → bore wall opens after thermal cycling.

#### Failure criteria and shop-floor triage
Four layers of criteria: the press curve out of window stops the part on the spot; contact resistance over limit or spread widening; retention below the pull-out floor; cross-section showing wall cracks, copper fracture or resin whitening. Fail any layer and the lot is held. Triage follows "curve — bore — pin — press — board": which curve segment is off (a high peak usually means a small bore or a big pin; a low final value means not bottomed out or contamination), then measure bore, copper and position, then pin coplanarity and plating, then tool, backing and alignment, and finally board warp and storage oxide. Contain, confirm by cross-section, reconcile with the board fab or connector supplier — never "press it once more", since a second press only pushes the wall deformation one step further.

#### When not to use it
Fine-pitch signal parts (SMT is the density mainline) — press-fit serves the "high-current, high-force" minority; thin boards or weak bore walls (press-fit demands mechanical margin). Two more: nodes that need unlimited rework — press-fit bore life is finite; lines without a press and curve monitoring, or a board fab that cannot hold the press-fit bore class — pressing anyway leaves yield to luck. This card covers "the two through-hole routes".

#### Boundary
This card covers the mechanism, fit discipline and criteria of the two through-hole routes; the soldering process window belongs to [[wave-selective-soldering]], bore diameter, copper and surface finish belong to [[pcb-fabrication]], the connector body to [[connector-technology]], connection life under vibration to [[vibration-fatigue]], bore inspection to [[xray-inspection]], and volume-rework flow to [[yield-rework]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Press-fit versus solder: press-fit forms elastic gas-tight contact without heat and is reversible; solder fills with molten metal permanently; insertion-force curve and contact resistance flagged">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Through-hole joining: press-fit and solder</text>
  <rect x="30" y="44" width="160" height="66" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="110" y="64" font-size="12" fill="var(--text-2)" text-anchor="middle">Press-fit: mechanical pressure</text>
  <rect x="88" y="72" width="14" height="30" rx="2" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>
  <rect x="106" y="72" width="14" height="30" rx="2" fill="var(--surface)" stroke="var(--border)"/>
  <text x="132" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">elastic gas-tight · no heat · reversible</text>
  <rect x="210" y="44" width="160" height="66" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="290" y="64" font-size="12" fill="var(--text-2)" text-anchor="middle">Solder: molten metal</text>
  <rect x="268" y="72" width="14" height="30" rx="2" fill="var(--surface)" stroke="var(--border)"/>
  <line x1="264" y1="96" x2="288" y2="96" stroke="var(--brand)" stroke-width="4"/>
  <text x="290" y="88" font-size="12" fill="var(--text-2)" text-anchor="middle">solder fills the gap · permanent</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="120" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="114" y="138" text-anchor="middle">Insertion-force curve: window</text>
    <text font-size="12" x="128.7" y="154" text-anchor="middle">low = weak contact · high = wall damage</text>
    <rect x="206" y="120" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="284.5" y="124" text-anchor="middle">Contact resistance: quality reading</text>
    <text font-size="12" x="286" y="168" text-anchor="middle">fretting wear = long-term drift</text>
  </g>
  <rect x="34" y="174" width="332" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="217.8" y="191" font-size="12" fill="var(--text-2)" text-anchor="middle">three design partners: bore tolerance × hole copper × pin geometry</text>
  <text x="237.6" y="214" font-size="12" fill="var(--text-2)" text-anchor="middle">vehicle connectors favor press-fit: vibration + current + serviceability</text>
</svg>
```

### 一句话
Press-fit "mechanical, solderless, reversible" versus solder "molten, permanent" — the two through-hole routes; press-fit trades the compliant pin's elastic reserve and a tight bore fit for life, the insertion-force curve is the first evidence of quality, and bore/pin fit is a design discipline.

### 使用场景
**什么时候用**
- Choosing assembly processes for vehicle connectors and power parts
- Attribution of "contact resistance anomalies" and "insertion-force alarms"
- Board-level joints that must avoid a second soldering thermal cycle
- Connection reviews for high-current, high-vibration nodes
- Reconciling press-fit bore tolerances with board-fab capability

**什么时候不用**
- Fine-pitch signal parts — SMT is the mainline
- Thin boards without press-fit mechanical margin
- Nodes that need unlimited rework
- When the board fab cannot hold the press-fit bore class
- Desoldered or already-reworked boards with solder residue in the bore

### 主线位置
当前: 2
标题: Electronics manufacturing chain: bare board to delivery
说明: Press-fit and soldering are the two through-hole routes

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **Press-fit versus through-hole soldering**：press-fit "elastic, reversible, no heat", soldering "metallurgical, permanent, with heat" — permanence trades against serviceability.
- vs **Board press-fit versus wire terminal crimping**：press-fit presses "pins into PCB bores" (board level), crimping presses "wires into terminals" (harness level) — two different "presses".
- vs **Insertion force versus retention force**：insertion "the force pressing in" (process window), retention "the force holding when pulled" (reliability metric) — opposite directions.
- vs **Press-fit bore versus via**：a press-fit bore conducts and carries mechanical load, with diameter and copper governed by the fit; a via only interconnects layers and carries no mechanical load — both metallized, two sets of requirements.

### 选择题
A press-fit connector batch shows "clearly wider contact-resistance spread". The fit factor to check first?
- A. Reflow peak temperature
- B. PCB bore tolerance and hole copper — press-fit quality is decided by the bore-side tolerances versus pin geometry; board-fab drift is a common root
- C. AOI threshold settings
- D. Coating film thickness
答案: B
解析: Press-fit contact quality = bore tolerance band × hole copper × pin geometry — widening resistance spread first suspects bore/finish drift at the board fab or pin sizing; soldering options are irrelevant to press-fit.

### 接下来学什么
- [[wave-selective-soldering]] —— the soldered side of the through-hole route
- [[vibration-fatigue]] —— press-fit connection life under vibration
- [[connector-technology]] —— the broader connector landscape
- [[pcb-fabrication]] —— where press-fit bore and copper come from
- [[xray-inspection]] —— inspecting bore quality through the board

### 来源
- Press-fit design guide (name reference)
- Connector assembly process textbook (name reference)
