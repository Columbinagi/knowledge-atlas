## 348. Abrasive Flow Machining

- id: `abrasive-flow-machining`
- 主题: `t3`

### 你可能会说

> Internal channels a tool can never reach — send "flowing sandpaper" through instead.

### 是什么
Abrasive flow machining is a finishing process that presses a viscoelastic abrasive-laden medium back and forth through the workpiece's passage, the grains scraping the walls to deburr and polish — internal bent passages and cross-hole intersections where no tool reaches are its home turf, the "medium-carries-grains" branch of the material-removal family.

The real dividing line between it and grinding or honing is tool form: abrasive flow has no fixed-shape cutter, only a medium that deforms to follow the passage — it offers no rigid backing, so it can enter any through-passage, yet it can only sweep the wall and cannot correct size or form error.

### 别名
Extrusion honing、Abrasive flow polishing、Viscous media abrasive extrusion

### 正文分点
#### Principle
The workpiece clamps between upper and lower media cylinders with its passage filled by a semi-solid viscoelastic medium (polymer carrier loaded with abrasive grains — it handles like putty). Pistons press the medium from one end to the other: the medium "flows" like a fluid around the bends, and the grains it carries slide along the passage walls, scraping. One cycle removes micrometer-scale material; how much comes off is tuned by four things together — pressure, cycle count, grain size and medium viscosity: more pressure and more cycles remove more, coarse grains cut hard, fine grains polish. Every wall the medium passes gets scraped evenly — burrs off, sharp edges rounded, roughness down a tier.

Look at how a grain is loaded: the carrier holds it semi-fixed — normal pressure presses it into the wall, the medium drags it tangentially, and it goes from rubbing to ploughing to micro-cutting, with the chips carried out of the passage by the medium. Semi-fixed is the key — softer than a grinding wheel's bonded grain, more controllable than a peening grain in free flight: it cuts, yet it does not bruise the surface.

#### Medium formulation: carrier, abrasive and viscosity
The medium is a formulation: the carrier is usually a polyurethane-type polymer elastomer, which sets the elasticity and the ability to hold grains; the abrasive does the cutting — silicon carbide and aluminum oxide are the most common, boron carbide and diamond for hard stock, with grit from tens to hundreds of micrometers (indicative).

Viscosity is the third knob: too thin and grains settle out and are not carried; too thick and it will not squeeze through tight passages, with the pressure all spent on flow. Viscosity also drifts with temperature, so series production needs temperature control; the exact ratios and abrasive share are proprietary — published sources give no numbers — not disclosed.

#### What it makes
Deburring and polishing inside bent lines, hydraulic manifold cross-holes, mold cooling channels, impeller air passages and injector orifices — any through-passage where "tools cannot enter and heads cannot swing". Two bonus accounts: rounding the cross-hole intersection raises fatigue life a step (the crack source is removed), and one tier lower wall roughness lowers flow resistance (fuel and hydraulic flow consistency improves). Batch consistency is strong — same fixture, same cycle, near-identical removal per part, ideal for series finishing. Outer flat surfaces are not its fight (conventional grinding and polishing are cheaper), and bulk stock removal is not its job either.

The industry map has a pattern: automotive injector nozzles and fuel lines, hydraulic manifolds and pump bodies, mold cooling channels, aerospace blades and nozzles, and the internal channels of additive manufacturing (AM) parts — printed walls are rough and hold unfused powder, which the medium polishes out and carries away. On the batch side, one fixture can string several parts and parallel several channels, finishing the same features across the whole lot in one cycle.

#### The medium is "sandpaper that flows"
Three roles of the medium to keep straight: the viscoelastic carrier decides "can it get around the bend" — too thin and it will not hold grains, too stiff and it will not pass a tight corner; the abrasive decides "can it cut" — grain size matched to workpiece hardness, coarse-sharp grains for hard stock, fine grains for final polish; viscosity and pressure decide "where it scrapes" — media naturally take the low-resistance path, so the fixture must balance flow resistance so even dead corners get their share of flow. The four-parameter interplay (pressure / cycles / grain / viscosity) is the operator's core feel — wrong settings mean either nothing comes off or over-removal and out-of-tolerance.

Look closer and the medium behaves like a viscous fluid carrying a grain suspension: where shear rate is high (narrow gaps, the outside of tight bends) it thins and passes easily; where it is low (wide cavities, dead corners) the flow slows and cutting weakens; grain concentration and size distribution also affect how evenly a cross-section is cut. "Can it flow through" is only the first layer; "does the flow divide evenly" is the second — and that one depends on the fixture, not on the medium's good intentions.

#### One-way and two-way: the two machine forms
Two-way is the most common: the part clamps between two cylinders and the pistons push alternately, so the medium crosses back and forth. Both ends get swept and uniformity is good; the price is seals at both ends and a fixture that takes pressure in both directions.

One-way pushes the medium in at one end and out (or back to a tank) at the other, passing through once. It suits long passages, high flow and continuous production: high throughput and short cycle time, but medium consumption is high and uniformity leans more on parameter stability. Which one to use depends on passage aspect ratio, batch size and the cycle-time trade-off.

#### Fixtures and flow paths: balancing the flow
In abrasive flow the fixture is first of all a flow divider: the medium always takes the path of least resistance, and without intervention a large straight hole eats all the flow while fine holes and dead corners get almost no grains. The fix is to choke the easy paths and route a separate channel to the dead corners, so every branch sees comparable resistance.

A production fixture has three more duties: every part must see the same resistance when several are strung in series or parallel (otherwise some over-finish and some under-finish in the same cycle); parting faces and interfaces must seal reliably; and the structure must be easy to strip and wash (trapped medium carries the last batch's abrasive into the next). A fixture often costs more than machine depreciation — the process is cheap on tools and expensive on tooling.

#### Parameters and typical magnitudes
The usual tuning order: pick viscosity and grit from the smallest cross-section and the stock to be removed, set cutting intensity with pressure, add uniformity with cycle count, and finally hold viscosity steady by temperature. Extrusion pressure commonly sits in the few-MPa range, removal per cycle in the micrometer range, finishing stock within tens of micrometers, and Ra drops from the 1–3 μm range to the 0.2–0.8 μm range — all indicative magnitudes that vary widely with material and passage shape, good as a starting point but never as an acceptance value.

Parameters are set from test coupons: run a "cycles versus removal" curve on the same material and passage features, find the plateau where removal levels off, then lock the process card. Production watches three drift sources: medium temperature, medium life (blunted grains cut less), and part batch (hardness and burr form change).

#### Medium management: blunting, contamination and life
The medium is a consumable and also a recyclable "tool": in service the grains blunt and fracture, so cutting power decays all along; metal chips, cleaning fluid and air dragged in by parts change viscosity and uniformity. Management means checking viscosity and temperature on schedule, topping up or renewing the whole batch by part count, and filtering out coarse particles and chips.

There is no unified criterion for medium life — shops set replacement intervals by experience, and quantitative figures are not disclosed. Quality rests on a first-off plus periodic sampling: if removal drops across the board, check the medium before touching the pressure.

#### Typical defects
Over-removal: pressure or cycles pushed too far — bore mouths oversize and sharp edges over-round, the most expensive failure in series (parts scrapped). Scratches: grain size too coarse or stray large particles in the medium score the walls. Uneven polish: fixture flow resistance not balanced — the entry section polishes well while deep pockets under-finish; a borescope shows the sheen mismatch along the passage. Medium residue: fine passages not flushed clean — medium seeps out after assembly and contaminates the system; fine passages need a dedicated cleaning and inspection step. Read defects through "parameters and flow resistance" — runaway removal means pressure/cycles, uneven polish means fixture balance.

Two less obvious failures: a thin burr that is folded back rather than cut — with weak parameters or too fine a grit the burr is blunted and its root stays at the bore mouth, so it looks bright by eye while a borescope from the side still shows a lip; and abrasive embedding in soft stock (aluminum, copper) — grains pressed into the substrate only surface during assembly or plating. Acceptance is "look plus measure": borescope the sheen and bore-mouth rounding along the passage, compare roughness and a first-off section.

#### Boundary: what this card covers
This card covers the "medium carries grains, pressure drives, through-passage finishing" branch: it does not correct geometry, does not remove bulk stock and does not enter blind cavities.

For hole size and form error, go to [[honing]]; forming the passage itself is upstream work for [[drilling]] and [[edm-sinking]]; for visual gloss only and no internal passage, [[polishing]] is the more direct route.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Abrasive flow machining: abrasive-laden viscoelastic media pressed by pistons back and forth through the bent passage in the workpiece, grains scraping burrs off and polishing the walls">
  <rect x="150" y="30" width="100" height="46" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
  <rect x="158" y="36" width="84" height="12" fill="var(--text-2)" opacity="0.55"/>
  <rect x="140" y="86" width="120" height="54" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
  <path d="M170 140 C 170 108, 230 118, 230 86" fill="none" stroke="var(--orange)" stroke-width="12" opacity="0.8"/>
  <path d="M170 140 C 170 108, 230 118, 230 86" fill="none" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>
  <rect x="150" y="150" width="100" height="46" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
  <rect x="158" y="178" width="84" height="12" fill="var(--text-2)" opacity="0.55"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="256" y="48">Piston press</text>
    <text font-size="12" x="258" y="104">Loaded medium</text>
    <text font-size="12" x="258" y="140">Grains scrape</text>
    <text font-size="12" x="56" y="118">Bent passage</text>
    <text font-size="12" x="44" y="214">Media squeezed through: burrs off, edges round</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="252" y1="44" x2="244" y2="42"/>
    <line x1="254" y1="100" x2="238" y2="106"/>
    <line x1="254" y1="136" x2="234" y2="120"/>
    <line x1="92" y1="114" x2="164" y2="132"/>
  </g>
</svg>
```

### 一句话
Abrasive-loaded "putty" pressed back and forth through the passage — burrs and roughness in the bends scraped away together.

### 使用场景
**什么时候用**
- Cross-hole intersections and internal bent lines: hydraulic manifolds, fuel galleries, mold cooling channels
- Impeller air passages and injector orifices: internal-wall polish and bore-mouth rounding
- Series parts needing repeatable finishing: same fixture and cycle, stable removal
- Heat-treated parts needing passage finishing — a cold process with no heat effect, so the achieved structure and hardness survive
- Internal channels of additive manufacturing parts — polish printed walls and flush out unfused powder

**什么时候不用**
- Outer surfaces and flats — conventional grinding and polishing are cheaper and more controllable
- Bulk stock removal — micrometers per cycle, not a roughing process
- Blind cavities — medium cannot flow in and out, no cycle can be built
- Tight dimensional or form requirements — it lowers roughness without correcting geometry, so the tolerance chain must come from upstream

### 主线位置
当前: 1
标题: Abrasive flow machining flow
说明: The core is "media scrape-through" — four parameters tuned together decide how much comes off

1. Clamp and seal —— workpiece in the fixture, passage interfaced to the media cylinders
2. Charge the medium —— abrasive-laden medium fills the passage and both cylinders
3. Press and cycle —— pistons drive the medium through the passage to the set cycle count
4. Release and clean —— medium retracts into the cylinders; part out and flushed thoroughly
5. Inspect —— borescope along the passage; bore mouths and roughness re-checked

### 容易混淆
- vs **Honing**：both internal-hole finishing — honing runs rigid stones pressed to the wall on a straight-line path (it corrects hole size and geometry); abrasive flow's medium is soft and follows the passage shape (it only deburrs and polishes, correcting no geometry). The difference is tool rigidity and form-following.
- vs **Ultrasonic Machining**：both special machining — ultrasonic hammers grains locally with a vibrating tool (it can sink shaped holes and cavities); abrasive flow drives all grains under pressure along the walls (through-passages only). The difference is how grains are driven and what they work on.
- vs **Shot Peening**：two uses of grains — peening blasts grains at the surface to build compressive stress (no geometry change); abrasive flow lets grains scrape material off to finish the passage (geometry changes). The difference is purpose and family (surface treatment vs material removal).
- vs **Thermal Deburring (TEM)**：both are batch deburring — thermal deburring seals the part in a chamber with a combustible gas mixture and ignites it, burning the burrs off in an instant (it acts on every surface at once, edge rounding is uncontrollable, and thin walls and threads are at risk); abrasive flow only scrapes the passage walls the medium passes (local, controllable, cold). The difference is the energy source and the reach.

### 选择题
Why is abrasive flow machining the first choice for burrs at the cross-hole intersections inside a hydraulic manifold, rather than hand deburring?
- A. AFM equipment is cheaper than a file
- B. The intersections are unreachable by tools and hands; the medium squeezes around the bends and scrapes the hidden burrs evenly clean
- C. AFM straightens the manifold as a bonus
- D. Hand deburring has no effect at all
答案: B
解析: The core conflict is unreachable burr locations, and form-following media is exactly AFM's specialty (B right); the equipment costs more than hand tools (A wrong); AFM straightens nothing (C wrong); hand deburring works where it can reach — the issue is it cannot reach (D wrong).

### 接下来学什么
- [[honing]] —— the rigid-stone version of internal finishing
- [[waterjet-cutting]] —— the grain-sharing relative: water carrying abrasive to cut
- [[polishing]] —— the neighbor that only chases visual gloss: polishing
- [[edm-sinking]] —— upstream passage forming: sinker EDM

