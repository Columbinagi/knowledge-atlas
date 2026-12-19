## 534. Vacuum Assisted Resin Infusion (VARTM)

- id: `vacuum-infusion`
- 主题: `t5`

### 你可能会说

> A blade tens of meters long — vacuum sucks the resin into the fiber.

### 是什么
Vacuum infusion (VARTM) lays dry fiber on a single-sided mold, seals it under a vacuum bag, and lets vacuum draw resin "into" the fiber layers — the value king of large composites (wind blades, hulls).

### 别名
VARTM、Vacuum assisted resin infusion、Vacuum infusion、VIP process

### 正文分点
#### Principle
Dry fiber lay-up (glass/carbon cloth per the lay-up design) sits on a single rigid mold face, topped with release fabric, flow media, resin and vacuum lines — the whole stack sealed under bagging film; vacuum "compacts" the stack; the resin pot connects and vacuum draws resin along the flow media "into" the fiber (atmosphere is its "pump"); after full wet-out, close, cure, strip the bag and demold. "Atmosphere as the press" is its cleverest economy: no press, no vessel — one plastic film compacts the fiber and drives the resin in.

The driving pressure difference is the gap between atmosphere and the negative pressure in the mold cavity: a vacuum gauge reading -0.09 MPa means the pressure actually pushing the resin is about 0.09 MPa (indicative). One atmosphere is both its motive force and its ceiling — the pressure cannot be turned up, only the resistance pulled down: lower the viscosity, add flow media, shorten the flow path.

The flow is described by Darcy's law: velocity is proportional to permeability and pressure difference, and inversely proportional to resin viscosity and flow length. For one-dimensional infusion the fill time grows with the square of the flow length (indicative) — double the distance, about four times the time; "big parts must be networked and zoned" follows from this.

Two-scale flow follows: in-plane, the resin sprints along the high-permeability flow media; through thickness, it then seeps slowly a few millimeters into the laminate — turning a run of meters into a seep of millimeters. Thicker laminates and denser fiber make through-thickness permeation slower and the hold-down longer. Vacuum has a second duty: pulling air trapped in the lay-up and resin volatiles out, and compacting the laminate; insufficient vacuum brings bubbles and resin starvation together.

#### What it makes
Large composite parts: wind blades (tens of meters — infusion is nearly the only viable route), hulls, large composite tooling, tanks and vats, structural strengthening plates. Tooling is single-sided rigid only (matched-die cost cut by more than half) — large parts' die economics crush the alternatives; fiber volume mid-high (better than hand lay-up's compaction, below autoclave); thickness biased high (the bag side is free). Volume: one-offs to medium batches (wind blades at ten-thousand-a-year scale — infusion's proof of scale). Resins: epoxy, polyester, vinyl ester (low-viscosity injection grades).

#### Flow networking is big-part engineering
The variants all evolve along "make the resin spread better": high-permeability surface flow media, a semi-rigid upper mold, zoned injection. Wind blades are the largest single application — the longer the blade, the more obvious the single-mold economy against matched dies; automotive and rail coaches use it for covers and battery-pack top covers, mid/low-stress shells.

On a tens-of-meters blade the resin "must travel meters" — flow-front management is large-part infusion's engineering core: flow media (high-permeability layers steering the resin), zoned multi-port injection (valves sequencing the flow), flow simulation rehearsals — "the resin must finish the course before gel" is a race against time: viscosity climbs as cure chemistry starts, and an unfinished run is dry-spot scrap. A blade infusion runs for hours — the whole flow network is a disposable engineering apparatus (stripped after).

Networking is a set of cooperating parts: flow media (a high-permeability layer carrying resin from the inlet across the field), the spiral tube or resin feed lines (trunk roads), zone valves and multi-port injection (sequencing the valves and steering the flow), vacuum lines and vent positions (deciding where the last resin meets). Where the net goes, the resin goes first — the network's shape is effectively the route drawn for the flow front.

The time account must be done up front: fill time must be shorter than gel time with margin left (often three to five tenths kept in reserve, indicative); viscosity falls as temperature rises and climbs with crosslinking, so "heat to thin" and "low temperature for slow gel" must be used together. Run a fill simulation first, then validate the front shape with a short-shot tryout, watching during infusion whether the resin lines flow and whether the outlet shows a continuous resin stream.

#### Typical defects
Dry spots: converging or wandering fronts trap unwetted zones (white patches, zero strength) — a flow-media layout problem. Starved laminate: weak vacuum, poor compaction (loose fibers on the fracture). Leaks: bag damage (vacuum drops — infusion aborted, rework). Resin pools: low spots collecting resin (overweight + brittle). Field management reads "the vacuum curve + the flow front" — the resin line's state and the vacuum gauge are the operator's dashboard.

A few more high-frequency defects: race tracking (a high-permeability edge channel short-circuits the resin), fiber wash (too high an inlet velocity scattering the fiber), scorch (concentrated exotherm in thick sections), thickness deviation (uneven bag compaction), and bridging (the bag film spanning a concave corner, so pressure cannot reach). Back-trace over four causes — flow, sealing, temperature, material — then check the resin batch.

#### Key parameters and typical magnitudes
The following are common industry magnitudes (indicative); they vary widely with resin, fiber, tooling and environment — the material data sheet, process card and customer standard govern:
- Vacuum level: gauge pressure above -0.09 MPa (residual absolute pressure within about 10 kPa, indicative); the pressure-drop threshold for the hold-and-leak test follows the plant's own specification.
- Resin viscosity (at injection temperature): on the order of 200–500 mPa·s (indicative).
- Gel time: longer than fill time, usually with three to five tenths of margin (engineering practice, indicative).
- Fiber volume fraction: 45%–55% (indicative); hand lay-up about 25%–35% and prepreg autoclave 55%–65% as references.
- Resin mass fraction: about 35%–45% (indicative, converted from fiber density).
- Porosity: below 1%–3% (indicative), better than hand lay-up, short of the autoclave.
- Fill time: tens of minutes for small and medium parts; several hours for blades tens of meters long (indicative).
- Thickness tolerance: the bag side is a free face, commonly taken as ±5%–10% or per drawing (indicative).
- Environment: temperature and humidity controlled to the resin system (industry practice).

#### Auxiliary stack and process window
From the mold face upward: release agent or gelcoat, dry fiber lay-up, peel ply, flow media, resin feed lines and spiral tube, breather, vacuum bag film and sealant tape; the vacuum line connects at the end or the highest point. Auxiliaries are a one-shot apparatus, torn off with the bag after infusion, and their cost is amortized into every part.

Startup sequence: tooling and release preparation, lay-up and auxiliaries, bagging, evacuation and leak check (hold and watch the pressure drop), resin preheat and vacuum degassing, open the valves in order, watch the front, clamp the lines once the outlet shows continuous resin, cure, strip the bag and demold, inspect.

The window has three edges: vacuum level (compaction and degassing), resin viscosity and temperature (flow speed), gel time (working time); step over any one and dry spots, starvation or bubbles follow. The first article is checked by a short-shot tryout, weighing and ultrasonic scanning; production holds stability through process records.

#### Resin and fiber systems
Infusion resins share requirements: low viscosity, long gel time, low exotherm, a match to the fiber sizing, and good degassing. Epoxy performs best and shrinks little on cure (about 1%–3%, indicative); unsaturated polyester is cheapest and cures at room temperature, with volumetric shrinkage commonly quoted at 5%–8% in industry practice; vinyl ester resists water and chemicals and is common in hulls and tanks. Two components are metered and mixed by ratio, degassed under vacuum before injection; a wrong ratio or poor mixing leaves uncured patches.

Fiber is mostly glass (cost), with carbon for high-stiffness parts; multi-axial non-crimp fabric (NCF) is the main lay-up for large shells, laid in 0°, ±45° and 90°; sandwich structures use PVC, PET or balsa core. The sizing must match the resin system, or the interface is weak and prone to water uptake.

#### Tooling and equipment
The mold is a single-sided rigid one: glass-reinforced plastic (GRP) molds for large curved surfaces, wood or foam for prototypes, steel for volume; the mold face sets the gloss of the tool side, while the other face is shaped by the bag — roughness and thickness deviation both come from the bag side. Equipment: vacuum pump and buffer tank, vacuum gauges and data logging, a heatable resin pot, feed lines and valves, heating blankets or an oven. Fixed investment is far below the autoclave's, but the auxiliaries are a continuous consumable.

#### Inspection and acceptance
Process records start with the vacuum curve: whether vacuum held throughout, whether it dropped during infusion; then resin flow, outlet condition and cure temperature. The finished part is first checked for appearance (white patches, dry spots, resin-rich areas, wrinkles) and thickness/profile ([[cmm-measurement]]); internal quality by ultrasonic C-scan for porosity, delamination and dry spots ([[ultrasonic-testing]], [[ndt-overview]]), with industrial CT added for critical parts ([[industrial-ct]]); fiber content by burn-off, degree of cure by Barcol hardness or DSC; mechanical sampling for tensile, flexural and interlaminar shear ([[mechanical-testing]]); vessels and hulls get air-tightness or hydrostatic tests ([[leak-testing]]). Acceptance follows the drawing, technical agreement and customer standard.

#### Scope
This card covers vacuum infusion only: single mold plus vacuum bag, the negative-pressure principle of drawing resin in, flow networking, auxiliaries, window and defect criteria. Bagging itself — its auxiliaries and handling — belongs to [[vacuum-bagging]]; closed matched-die injection to [[rtm]]; prepreg cure in the vessel to [[autoclave]]; open-mold hand lay-up to [[hand-layup]]; SMC compression to [[smc-molding]]; winding and pultrusion to [[filament-winding]] and [[pultrusion]]. All values are indicative; the process card, material data sheet and customer standard govern.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Vacuum infusion: dry fiber on a single-sided mold sealed under a vacuum bag, negative pressure drawing resin in to wet the fiber layers">
  <path d="M70 150 q130 34 260 0" fill="none" stroke="var(--gray-4)" stroke-width="10" opacity="0.4"/>
  <g stroke="var(--brand)" stroke-width="1.8">
    <path d="M96 140 q104 -30 208 0 M100 130 q100 -28 200 0 M104 120 q96 -26 192 0"/>
  </g>
  <path d="M84 112 q116 -30 232 0" fill="none" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <path d="M70 150 q130 34 260 0 l-4 -8 q-126 30 -252 0 Z" fill="none" stroke="var(--border)" stroke-width="1"/>
  <path d="M60 84 h30 M74 76 l14 8 -14 8" stroke="var(--orange)" stroke-width="2.4" fill="none"/>
  <path d="M96 88 q10 16 4 26" fill="none" stroke="var(--orange)" stroke-width="2.4"/>
  <path d="M330 90 v16 M322 98 l8 9 8 -9" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="46" y="70">Resin inlet →</text>
    <text font-size="12" x="316" y="76">Vacuum draw</text>
    <text font-size="12" x="240" y="104">Bag film</text>
    <text font-size="12" x="150" y="136">Dry fiber wetting out</text>
    <text font-size="12" x="84" y="200">Single-face mold (bag makes the other)</text>
    <text font-size="12" x="4" y="221.4">Half the tooling: the only viable road for meter-long blades</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="252" y1="108" x2="240" y2="118"/>
    <line x1="96" y1="196" x2="104" y2="154"/>
  </g>
</svg>
```

### 一句话
Seal the bag and vacuum "sucks" resin into the dry fiber — the value king of large composite parts.

### 使用场景
**什么时候用**
- Large composite parts: wind blades, hulls, large vessels
- Single-face appearance parts (die-cost-sensitive large work)
- One-offs to medium batches (no press, no vessel, flexible line)
- Sandwich skins infused in one shot (core and glass in the same bag)
- Structural strengthening of buildings and bridges: bonding and impregnating carbon-fiber sheets or plates
- Lines that need low volatiles as a replacement for open-mold hand lay-up

**什么时候不用**
- Aerospace primary structure (autoclave's ceiling is higher)
- Precision double-glossy parts (the bag face is rough — RTM)
- Small parts at volume (tempo too slow — SMC or RTM)
- Thick load-bearing sections (wet-out and exotherm hard to control — staged infusion or prepreg instead)
- Complex deep cavities with many inserts (the bag bridges and pressure cannot reach)
- Aerospace-grade parts at high fiber volume (stricter porosity limits)

### 主线位置
当前: 1
标题: Vacuum infusion flow
说明: Lay up — bag — evacuate — infuse

1. Lay up —— dry fiber laid on the single-face mold per design
2. Bag —— flow media and bag sealed, resin lines connected
3. Evacuate and leak-check —— vacuum compacts, hold and check for leaks
4. Infuse —— open the valves, monitor the flow front
5. Cure and demold —— after full wet-out, cure; strip the bag and dress

### 容易混淆
- vs **Resin Transfer Molding (RTM)**：single mold + bag vs matched cavity — infusion's single face + bag (large-part die economics, rough free face); RTM's rigid matched dies (both faces glossy, small/medium parts); "large parts infuse, small/medium RTM". The difference is die structure and size domain.
- vs **Hand Lay-up**：vacuum vs hand rolling — hand lay-up wets by hand (many bubbles, excess resin); infusion wets under negative pressure (few bubbles, controlled resin content); "hand lay-up is its manual ancestor". The difference is wet-out method and consistency.
- vs **Vacuum Bagging**：the same bagging tools, a different resin entry — vacuum bagging compacts and cures a laminate already wet with resin, while vacuum infusion bags the dry fiber first and then draws the resin in; "wet first, press later" against "bag first, draw later". The difference is when the resin enters.
- vs **Autoclave**：atmosphere vs vessel pressure — infusion has one atmosphere of force (mid-high quality, near-zero equipment); the autoclave runs several atmospheres plus cure curves (top quality, dear equipment); "value infusion, extreme autoclave". The difference is pressure magnitude and performance tier.

### 选择题
Why can tens-of-meters wind blades be made almost only by vacuum infusion?
- A. Infusion is the fastest
- B. The blades are huge — no autoclave fits them and matched dies are infeasible; single mold + bag is the only realistic answer under the twin constraints of size and cost
- C. Infusion needs no resin
- D. Infusion outperforms the autoclave
答案: B
解析: The twin constraints of "size + cost" screen the process — within large composites' feasible set, infusion stands alone; tempo is not fast (A), resin is still needed (C), and its properties sit below the autoclave (D backwards).

### 接下来学什么
- [[rtm]] —— the matched-die contrast: resin transfer molding
- [[hand-layup]] —— the manual contrast: hand lay-up
- [[autoclave]] —— one tier more pressure: autoclave molding
- [[vacuum-bagging]] —— the shared bagging craft: vacuum bagging
- [[filament-winding]] —— another road for bodies of revolution: filament winding
