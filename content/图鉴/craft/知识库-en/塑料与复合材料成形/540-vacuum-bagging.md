## 540. Vacuum Bagging

- id: `vacuum-bagging`
- 主题: `t5`

### 你可能会说

> Hand lay-up bubbles too much and the autoclave costs too much — vacuum bag it first.

### 是什么
Vacuum bagging covers a laminate with bag film and draws a vacuum, the outside atmosphere pressing the laminate evenly onto the mold as it cures — hand lay-up's "next step up" and the autoclave's "entry-level stand-in"; the consolidating force is the atmosphere itself, and the only equipment is a vacuum pump. In essence it is a "seal plus differential" engineering: the bag isolates the laminate from the surroundings, the pump pulls the bag to negative pressure, and that differential IS the consolidating force.

### 别名
Vacuum bag process、Vacuum bag curing、Bag molding

### 正文分点
#### Principle
After lay-up, cover in sequence with release fabric, absorbent felt, breather felt, then seal a nylon bag film over the whole with sealant tape — vacuum draws the bag near-empty and atmospheric pressure, through the film, presses the laminate evenly onto the mold; room-temperature resins cure right there, prepregs go bag-and-all into an oven along the cure curve. The pressure comes from the atmosphere: more even than hand lay-up's local rollers (a face load), lower than the autoclave (vacuum only, no vessel pressure) — porosity lands exactly between. The whole system's discipline is "seal and hold": a falling gauge is a leak.
The force can be calculated: one standard atmosphere is about 0.1 MPa, roughly 1 kgf per square centimetre; with the bag pulled to 0.08–0.095 MPa gauge vacuum (indicative), the net differential across the laminate is of the same order — hand lay-up has only the local point force of a roller, while the bag delivers a uniform load over the whole face. That is the physical origin of its ability to squeeze small bubbles shut and tighten the plies, and also why it cannot match the autoclave: vessel pressure of 0.3–0.7 MPa (indicative) is several times the atmosphere, and the larger the differential, the smaller the bubbles it can collapse.
Pressure does not squeeze the resin directly: the differential pushes excess resin into the absorbent felt and drives inter-ply air toward the vacuum path, while temperature lowers the resin's viscosity so that flow can keep up. Bagging quality is therefore a meeting of pressure, temperature and time: vacuum alone without heat leaves room-temperature resin too viscous to clear the bubbles; heat alone without vacuum lets volatiles and trapped air expand and arch the bag film up. Bagging sets its window at ambient pressure with only a pump and an oven as equipment — that is the root of its low cost.

#### Consumable stack and bagging
The "bag" is not one film but a stack of consumables laid up in order (from the mold upward): release agent or release fabric, laminate, release fabric, perforated release film, absorbent felt, breather felt, bag film, sealant tape. The division of labour is specific: release fabric leaves a surface that can be bonded directly; the perforated release film lets only excess resin through; absorbent felt soaks up excess resin and controls resin content and thickness; breather felt spreads the vacuum path to every corner of the part; bag film and tape keep the seal. A wrong consumable writes itself straight into quality: too thin an absorbent felt leaves resin behind — resin-rich and thick; too thick over-absorbs and leaves resin-starved white patches; if the breather felt falls short, the vacuum "cannot reach" the far end of a large part and compaction is lost.
Bagging is hand skill: leave enough film to wrap the mold and the consumables, press sealant tape onto a clean flange surface (no release-agent residue), pleat the film at corners to take up the excess, and place the vacuum port where the breather felt reaches. Bag film is commonly nylon (thickness on the order of tens of micrometres, indicative); its temperature rating must cover the cure temperature, and high-temperature cures call for high-temperature tape. After sealing, pull vacuum, listen for leaks, watch the gauge — then move on.

#### What it makes
Small-batch and bench-scale composites (drone structures, boat deck fittings, teaching parts), large parts (the bag follows the mold — size unlimited), and the out-of-autoclave prepreg route (bag plus oven — quality approaching the autoclave with only a pump and oven). Investment is the lowest tier of composites curing routes — nearly every composites shop's first step.
The product spectrum shares one trait — parts neither large nor tiny, volumes modest, strength mid-to-high: drone airframes and propellers, boat fittings, automotive prototype covers and battery-pack lid prototypes, composite tooling and checking fixtures — a tier above hand lay-up (fewer bubbles, a little more fiber content) yet without the autoclave's porosity and consistency. It also often serves as a step inside other processes: prepregs are vacuum-compacted every few plies, honeycomb sandwich skins are bonded to core under bag pressure, and large-area adhesive films are consolidated the same way — it is the general-purpose tool of nearly every composites shop.

#### Process window and cure routes
Vacuum level and hold are the first window: after pulling to target vacuum, close the valve and let it stand, watching how far the needle falls — shop practice usually judges airtightness by a few minutes of stand with a pressure-drop threshold (threshold and time per shop practice, indicative); a failure sends you first to the sealant tape, bag film and fittings. Vacuum must be held throughout cure; losing it mid-cure immediately raises porosity and delamination risk.
Curing splits into two routes: wet lay-up bagged for room-temperature cure or into an oven, with film and tape rated for the temperature; prepregs go bag-and-all into the oven along the resin cure curve — heat-up rate and hold plateau per the resin data sheet, typical order 1–3 °C/min and a mid-temperature plateau of 110–130 °C (indicative). Bagging supplies no vessel pressure: prepregs rely on out-of-autoclave (OOA) material systems and in-bag compaction to approach the autoclave, while the wet route's ceiling is set by resin content, ply compaction and bubble content. For room-temperature wet cure, ambient temperature and humidity are the window (commonly cited 15–30 °C and relative humidity below 80%, industry practice): cold slows cure and early demolding warps, high humidity tends to whiten and tack.
Key parameters and typical magnitudes (indicative; they vary widely with resin system, part thickness and shop practice — defer to the material data sheet and process specification):
- Vacuum: 0.08–0.095 MPa gauge (indicative); leak-rate threshold per shop practice.
- Compaction pressure: about 0.08–0.095 MPa (0.8–0.95 atm, indicative) — one tier below the autoclave's 0.3–0.7 MPa (indicative).
- Wet-route fiber volume fraction: commonly in the 30–40% range (indicative) — above hand lay-up, below the autoclave's 55–65%.
- Ply compaction: vacuum every 1–4 prepreg plies (indicative), held for minutes to a dozen-odd minutes (indicative).

#### Typical defects
Porosity and dry spots: insufficient vacuum or blocked flow paths (listening to the bag before pull, watching the gauge during cure — discipline). Wrinkles: bag film excess pressing in crease marks (cutting and bagging technique). Leaks: sealant tape breaks or film punctures (the hold curve keeps dropping). Resin-rich zones: wrong absorbent felt choice. Acceptance reads porosity, appearance and thickness uniformity.
Grouping them as air, resin and shape is clearer: air — porosity, dry spots, delamination, trapped air under the film, rooted in vacuum level and volatiles; resin — resin-rich (under-absorbed) and resin-starved (over-absorbed), rooted in the absorbent felt, release film and resin viscosity; shape — wrinkles, bridging, uneven thickness, spring-back warping, rooted in film excess and corner handling. Work backwards through the process: the hold record first, then the consumable lay-up, then the cure curve.
Porosity is the most representative criterion: as porosity rises, interlaminar shear, compression and fatigue properties fall with it — porosity is the "break" in the interface. Bagged parts typically sit between hand lay-up and autoclave in porosity; it is invisible to the eye and needs ultrasonic C-scan or a polished cross-section, while dry spots (white patches, unwetted fiber bundles) are strength-zero no-go areas that ring hollow under a tap; resin-rich zones are brittle and heavy, and fibers are bent at wrinkles.

#### The three-step ladder
Hand lay-up (atmosphere, local roller compaction) → vacuum bagging (sealed bag, whole-face atmospheric compaction) → autoclave (vessel pressure plus vacuum) — pressure steps up, porosity steps down, and equipment investment steps up with them. Vacuum bagging is the ladder's middle rung: stronger than hand lay-up, cheaper than the autoclave.
Line up the three pressure levels: hand lay-up works through local roller contact — essentially ambient pressure with no face differential; the bag gives a face differential of about 0.1 MPa; the autoclave adds 0.3–0.7 MPa (indicative) of vessel pressure on top of vacuum, several times the bag. The differential decides how large a bubble can be collapsed and how high the fiber volume fraction can be pushed, and it decides investment too — a pump plus an oven versus a pressure vessel, two orders of magnitude apart. Bagging's value comes from turning bubbles from craft into a reproducible process parameter at one atmosphere; its ceiling is the same atmosphere: one more tier of porosity reduction demands vessel pressure.

#### Inspection and acceptance
Factory inspection starts with appearance (wrinkles, resin-starved white patches, resin-rich areas, bag-film marks), thickness and resin content (ultrasonic thickness, burn-off test; criteria per the technical agreement), then internal quality (ultrasonic C-scan is sensitive to porosity, delamination and inclusions; critical parts add X-ray or industrial CT). Coupons cured in the same bag and cycle as the part — interlaminar shear, flexure and tension — verify that bag's cure quality; bonded and sandwich parts get a tap test first, then C-scan. Criteria follow drawings, technical agreements and part-level specifications — "no visible defects" is not evidence that porosity is acceptable.

#### Boundaries
This card covers only the bagging encapsulation and atmospheric compaction: the autoclave itself belongs to [[autoclave]], the dry-fiber draw-in resin route to [[vacuum-infusion]], open-mold hand lay-up to [[hand-layup]], closed-mold resin injection to [[rtm]], chopped-strand glass mat pressing to [[smc-molding]], and vacuum forming of thermoplastic sheet to [[thermoforming]]. Numbers here are typical magnitudes or indicative, subject to the material data sheet, process specification and customer standard.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Vacuum bagging: the lay-up on the mold sealed under bag film and evacuated, atmospheric pressure pressing the laminate evenly onto the mold">
  <rect x="70" y="140" width="220" height="26" rx="3" fill="var(--gray-4)" opacity="0.5"/>
  <rect x="70" y="130" width="220" height="10" fill="var(--orange)" opacity="0.85"/>
  <path d="M70 130 H290 Q300 130 300 120 V54 Q300 44 290 44 H70 Q60 44 60 54 V120 Q60 130 70 130" fill="none" stroke="var(--brand)" stroke-width="2.4"/>
  <path d="M262 44 V22 H310" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M282 16 l8 6 -8 6" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <circle cx="322" cy="22" r="10" fill="none" stroke="var(--brand)" stroke-width="2.4"/>
  <path d="M104 30 v12 M98 36 l6 6 6 -6" fill="none" stroke="var(--brand)" stroke-width="1.8"/>
  <path d="M140 30 v12 M134 36 l6 6 6 -6" fill="none" stroke="var(--brand)" stroke-width="1.8"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="66" y="186">Mold</text>
    <text font-size="12" x="300" y="140">Laminate</text>
    <text font-size="12" x="316" y="182">Bag (sealed)</text>
    <text font-size="12" x="306" y="50">Vacuum pump</text>
    <text font-size="12" x="84" y="14">Atmosphere compacts</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="88" y1="180" x2="110" y2="168"/>
    <line x1="298" y1="136" x2="292" y2="135"/>
    <line x1="318" y1="176" x2="302" y2="128"/>
  </g>
</svg>
```

### 一句话
Seal the bag, pull the vacuum, and the atmosphere compacts the laminate for you — the entry tier of composites curing.

### 使用场景
**什么时候用**
- Small-batch and bench-scale composites (drones, boat fittings, teaching parts)
- Out-of-autoclave prepreg curing (bag plus oven)
- Large parts — the bag knows no size limit
- Composite repair and secondary bonding: consolidating large-area adhesive films and sandwich skins to core

**什么时候不用**
- Aerospace primary structure — porosity wants vessel pressure
- High-volume composites — that is RTM or SMC's tempo
- Thick sections sensitive to low pressure — thick stacks compact unevenly
- Double-sided cosmetic or tight-tolerance closed-mold parts — that is RTM or press molding

### 主线位置
当前: 1
标题: Vacuum bagging flow
说明: Lay up — bag — evacuate — cure — strip

1. Lay up —— resin and fiber placed layer by layer
2. Bag —— release fabric, absorbent and breather felts in sequence
3. Evacuate —— seal, leak-check, pull to hold
4. Cure —— room temperature or oven per the curve
5. Strip and dress —— bag off, demold; check porosity and appearance

### 容易混淆
- vs **Hand Lay-up and Spray-up**：consolidated vs open — hand lay-up works open with local rollers (many bubbles); bagging seals and compacts with the atmosphere (fewer bubbles, more strength); "practice on hand lay-up, strengthen with the bag". The difference is the pressure environment.
- vs **Autoclave Molding**：atmosphere vs vessel pressure — bagging has only atmospheric load (mid porosity, just a pump and oven); the autoclave doubles vessel pressure with vacuum (lowest porosity, heavy equipment); "bench goes bag, aerospace goes autoclave". The difference is pressure magnitude.
- vs **Vacuum Infusion (VARTM)**：one bag, two uses — bagging seals a laminate that already holds resin and compacts it while curing (an encapsulation method); infusion seals dry fiber and uses the vacuum to draw resin in (a whole forming route); the difference is when the resin enters the bag.
- vs **Vacuum Forming (Thermoforming)**：both names say "vacuum", the object differs — bagging compacts a composite lay-up under bag film (the bag is a consumable, discarded with the part); thermoforming heats a thermoplastic sheet until soft and draws it onto the tool by vacuum (the sheet itself is the product). The difference is whether the bag becomes part of the product.

### 选择题
Where does vacuum bagging's consolidating pressure come from?
- A. The bag film's own elastic shrinkage
- B. The outside atmosphere pressing through the evacuated film onto the mold
- C. Oven heat expanding the trapped air
- D. The resin's cure shrinkage self-pressing
答案: B
解析: With the bag near-vacuum, the outside atmosphere IS the consolidating force (B) — the essential divide from hand lay-up (rollers) and the autoclave (vessel pressure); the film merely transmits the pressure (A).

### 接下来学什么
- [[autoclave]] —— pressure one tier up: autoclave molding
- [[vacuum-infusion]] —— the draw-only resin route: vacuum infusion
- [[hand-layup]] —— its manual predecessor: hand lay-up and spray-up
- [[rtm]] —— the industrial closed-mold step: RTM
- [[thermoforming]] —— the other process called "vacuum": thermoforming
