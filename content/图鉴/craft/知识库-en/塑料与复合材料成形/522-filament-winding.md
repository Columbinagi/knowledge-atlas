## 522. Filament Winding

- id: `filament-winding`
- 主题: `t5`

### 你可能会说

> A hydrogen bottle holding tens of megapascals — wind the fiber on.

### 是什么
Filament winding winds resin-soaked continuous fiber onto a rotating mandrel along programmed paths, curing and demolding into revolved structural parts — the way pressure pipe, hydrogen vessels and rocket casings are made, one of the composites processes that uses fiber strength most fully. The kernel is one sentence: fiber strength only exists along the fiber direction, and winding puts every fiber on the principal stress direction.

### 别名
Fiber winding、FW forming、Tow winding、Filament winding

### 正文分点
#### Principle
Continuous fiber tows (carbon, glass) pass through a resin bath (or run as prepreg tape) and are wound under tension control onto a rotating, traversing mandrel along set paths — the winding angle (fiber vs axis) is fixed by the ratio of mandrel speed to carriage traverse speed: hoop winding (near 90°, against hoop pressure), helical winding (tens of degrees, sharing axial and hoop), longitudinal winding (near 0°, against axial loads). "Winding angle = the answer to the load direction" is winding's mechanical essence: layer upon layer to design thickness, cured, then the mandrel comes out.

The equipment chain: a creel pays out fiber and sets tension, a resin bath supplies resin, the payout eye traverses with the carriage, the mandrel turns on the spindle, and the part finally cures in an oven or autoclave. A two-axis machine has only rotation and traverse; four- and six-axis machines add a swing axis so the payout eye can stay in contact near the polar boss of a dome — small shops mostly wind straight pipe, while vessel domes call for multi-axis machines.

#### What it makes
Revolved pressure-bearing structures: fiberglass pipe and tanks (chemical, water), composite pressure vessels (CNG cylinders, hydrogen bottles — Type III/IV vessels are winding's star application), rocket motor casings, drive shafts, insulator cores. "Internal-pressure revolved bodies" is its core domain — the hoop-to-axial stress ratio under internal pressure is a fixed proportion, fiber angles are laid to that ratio, and material utilization is extreme. Precision and strength: high fiber volume, low porosity, repeatable properties.

On the automotive and energy side the landing points concentrate: Type III/IV bottles for fuel-cell vehicles' hydrogen storage, CNG bottles for CNG vehicles, plus onboard high-pressure lines and drive shafts. On the chemical side: tanks, columns and pipe. Carbon parts have high specific strength and good fatigue performance, suited to repeated charge-discharge pressure; the price is expensive carbon fiber and costly winding machines and program development.

Capability boundary: revolved surfaces only; openings and fittings must be embedded or machined afterwards, and once layer continuity is broken, pressure capacity falls off; for small batches of many variants the programs and tooling do not amortize — "revolved, pressure-bearing, volume production" is its most comfortable niche.

#### The mechanical accounting of the winding angle
In a thin-walled cylinder under internal pressure the hoop stress is twice the axial stress (estimated by pD/2t and pD/4t, calculated values), so the fiber's share is also allocated 2:1 hoop:axial. Under classical netting theory (a simplified model where only fiber carries load and resin only transfers it), a helical layer at 54.7° (the solution of tan²α=2, calculated value) splits its share exactly 2:1 between hoop and axial within the same layer, and the remaining hoop demand is made up by hoop layers — "helical layers + hoop layers" stacked in proportion is why a vessel is wound in that pattern. Real design also has to account for the liner's share and stress concentrations at openings, per design documents and product standards.

There is a geometric cost too: fiber is most stable walking the "geodesic" on the mandrel surface — a geodesic is the shortest path on a curved surface, and fiber can follow it by natural laying without relying on friction, so it will not slip; on the dome transition the geodesic satisfies sinα=r/R (r the polar-opening radius, R the cylinder radius), so a larger polar opening means a larger winding angle. To use a smaller angle you must go non-geodesic and rely on friction or resin tack to "hold" the tow, raising the slippage risk — path design is a trade-off between "hugging the load direction" and "not slipping".

#### Tension is winding's soul variable
Winding tension keeps the fiber "taut": too low and the fiber is slack, strength hollow; too high and inner layers are crushed or the mandrel distorts — a tension program that steps down with layer count (lower outside, so as not to crush the inside) is winding's craft detail. Tension + resin content + winding angle + cure curve jointly decide properties; the "tension program" is the core process page of the winding machine's documentation.

Tension does four jobs: it straightens the fiber; it compacts layers and squeezes out air and excess resin, raising fiber volume; it pre-loads the liner so internal pressure first cancels the preload, shrinking the liner's stress amplitude and lengthening fatigue life; it controls wall thickness and weight. Tension comes from a servo creel or a magnetic-particle brake; speed jumps at direction changes are the easiest place for it to fluctuate, so the ends and the area near the polar openings should slow down — and too much tension can abrade the fiber and snap the tow.

#### Typical defects
Fiber bridging: fiber spans gaps on curved surfaces instead of hugging the mold (a tension/path problem), leaving interlayer voids. Resin-rich bands: uneven wet-out with local resin pockets (brittle, heavy). Wrinkles and slip: tension runaway or wrong viscosity, layers sliding and creasing. Porosity: insufficient vacuum assist, small pores in the cured section (checked by ultrasound). Quality control for wound parts centers on "fiber volume content and porosity" — acid digestion weighing and ultrasonic scanning are the standard means.

A few more: white patches and dry spots (not wet through, or over-squeezed resin, surface runs dry); delamination (under-cure, interlayer contamination or slack tension); liner buckling (a thin liner crushed by tension or unstable on pressure release); polar-opening buildup (fiber crowding into a lump near the polar boss, stress concentration). Classify defects by location — cylinder, dome, polar opening and end each map to their own station.

#### Key parameters and typical magnitudes
The following are typical magnitudes (indicative); actual values follow material data sheets, product standards and process documents:
- Winding angle: hoop near 90°, helical commonly from the teens to the seventies of degrees, longitudinal near 0° (relative to the mandrel axis, indicative).
- Fiber volume content: 50%–65% common for pressure-bearing wound parts (indicative).
- Resin mass fraction: 25%–35% common for wet winding (indicative).
- Porosity: acceptance for pressure-bearing parts commonly within 1%–2% (indicative, per product standard and technical agreement).
- Fiber tow tension: a level of a few percent of breaking strength depending on fiber spec (indicative), the smaller the fluctuation the better.
- Single-layer thickness: after the tow spreads, a layer is commonly on the 0.1–0.5 mm order (indicative); total thickness adds up by layer count.
- Cure: epoxy mid-temperature cure commonly 120–150 °C for several hours (indicative); thick-wall parts ramp in steps to avoid exotherm cracking.
- Burst pressure: pressure vessels' burst pressure is commonly designed at 2× working pressure or above (indicative, per product standard).

#### Materials and liners
Three fiber choices: glass is cheap, corrosion-resistant and low-modulus, used widely for chemical tanks and pipe; carbon has high specific strength and specific modulus and is the load-bearing body of pressure vessels; aramid resists impact but has weak compression strength, often used in hybrid layers. Hybrid lay-ups are routine — carbon carries pressure, glass serves as an outer protective layer; the key is insulation isolation: carbon in contact with an aluminum liner causes galvanic corrosion, so a layer must separate them — a detail of Type III vessels. Epoxy is the mainstream resin; vinyl ester resists corrosion, polyester is cheap, phenolic resists ablation; the sizing agent must match the resin or interlayer shear strength drops directly.

The mandrel is winding's "shape": a metal collapsible mandrel is segmented or tapered and comes apart after winding; complex domes can use a water-soluble or low-melting alloy mandrel. Pressure vessels let the liner double as the mandrel — Type III uses a thin aluminum liner, Type IV a plastic liner (commonly high-density polyethylene), the liner only sealing while the fiber carries pressure. A metal mandrel has a larger thermal expansion than the composite and may seize after cooling; a plastic liner is thin-walled, so it must be supported by air pressure and the tension must not be too high.

#### Winding program and process window
Program design order: first compute the layer mix from loads (how many helical and hoop layers, at what angles), then lay out the path pattern (polar openings, tape width and overlap, geodesic or non-geodesic), then set the tension table (stepping down per layer, slowing at reversals), finally the cure schedule. Helical and hoop layers commonly alternate, with overlaps staggered to avoid bulges; tape width together with winding angle decides coverage efficiency.

The shop-floor window is a race with the resin: wet winding must control resin-bath temperature and viscosity and finish winding before gelation; ambient humidity affects glass fiber's moisture and the interface; too fast and tension cannot keep up, too slow and resin sags. Cure is the last gate — ramp too fast and thick-wall parts retain residual stress from through-thickness gradients and exotherm peaks, even cracking, so cure commonly steps the ramp, holds and cools slowly, followed by post-cure.

#### Inspection and acceptance
Process inspection watches three things: resin content and fiber volume content (acid digestion or burn-off weighing of samples), porosity (microscopy sections or ultrasonic attenuation), and degree of cure. Finished parts are first checked for appearance (white patches, dry spots, wrinkles) and dimensions (wall thickness, coaxiality), then ultrasonically for delamination and bridging — wound parts' most feared defects hide between layers; pressure vessels also get water-pressure hold, burst tests and pressure-cycle fatigue. Inspection and criteria belong to their own cards: ultrasound see [[ultrasonic-testing]], 3D defects see [[industrial-ct]], tightness and water pressure see [[leak-testing]], mechanical acceptance see [[mechanical-testing]]; criteria per product standard and technical agreement.

#### Boundary
Boundary: this card covers only the process, path pattern, tension, liner and inspection of continuous-fiber winding for revolved pressure-bearing parts. Pultrusion goes to [[pultrusion]], hand lay-up and spray-up to [[hand-layup]], resin transfer molding to [[rtm]], vacuum infusion to [[vacuum-infusion]], autoclave cure to [[autoclave]], vacuum-bag compaction to [[vacuum-bagging]], SMC compression to [[smc-molding]]; blow molding of Type IV's plastic liner goes to [[blow-molding]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Filament winding: continuous fiber passes a resin bath and winds onto the rotating mandrel along programmed paths, curing into a revolved pressure-bearing structure">
  <rect x="200" y="76" width="130" height="72" rx="36" fill="var(--gray-4)" opacity="0.45"/>
  <path d="M236 76 q-18 36 0 72 M270 76 q-18 36 0 72 M304 76 q-18 36 0 72" fill="none" stroke="var(--orange)" stroke-width="3" opacity="0.9"/>
  <path d="M336 96 q10 16 0 32" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <g stroke="var(--brand)" stroke-width="1.6">
    <line x1="70" y1="70" x2="70" y2="94"/><line x1="86" y1="70" x2="86" y2="94"/><line x1="102" y1="70" x2="102" y2="94"/>
  </g>
  <path d="M76 94 q10 30 60 30 h100" fill="none" stroke="var(--orange)" stroke-width="2.6"/>
  <rect x="60" y="58" width="52" height="12" fill="var(--surface)" stroke="var(--border)"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="46" y="48">Creel</text>
    <text font-size="12" x="60" y="128">Resin bath</text>
    <text font-size="12" x="222" y="60">Mandrel (spinning)</text>
    <text font-size="12" x="287.8" y="176">Wound to the load</text>
    <text font-size="12" x="60" y="221.4">Tension is the soul: slack sags, tight snaps</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="74" y1="54" x2="82" y2="62"/>
    <line x1="248" y1="66" x2="240" y2="76"/>
  </g>
</svg>
```

### 一句话
Soaked fiber winds onto the spinning mandrel along load-set paths — the composites process that uses fiber strength most fully.

### 使用场景
**什么时候用**
- Internal-pressure revolved bodies: gas cylinders, tanks, pressure pipe, motor casings
- Hydrogen and fuel-gas vessels: Type III/IV hydrogen bottles, CNG cylinders, breathing and firefighting cylinders
- Structures needing fiber aligned exactly to the load (drive shafts, rods, rollers, insulator cores)
- Volume parametric production (process repeatability is superb)

**什么时候不用**
- Non-revolved shapes — winding only wraps surfaces of revolution
- Panels and large curved shells (wing skins, body panels) — lay-up or vacuum infusion
- Complex structures with many openings and fittings — layer continuity broken
- Small batches of many variants — program and tooling development cost too much

### 主线位置
当前: 1
标题: Winding flow
说明: Wet out — wind under tension — cure — demold

1. Mandrel prep —— mount and release-coat the mandrel (or use a liner)
2. Wet out and tension —— creel feeds fiber through the bath, tension program set
3. Wind the path —— hoop and helical alternating, layer by layer to thickness
4. Cure —— oven or room cure (wet) or autoclave (prepreg)
5. Demold and inspect —— pull the mandrel, ultrasonic for porosity

### 容易混淆
- vs **Pultrusion**：revolved body vs constant-section bar — winding wraps revolved parts (pipe, tanks, bottles); pultrusion pulls constant-section straight profiles; "surfaces wind, straight lines pull". The difference is output geometry.
- vs **Lay-up (manual/ATL)**：revolved surfaces vs complex panels — winding suits revolved faces (fast, tension easy to control); lay-up suits large curved and complex shells (wing skins, fuselages); "revolved winds, panels lay". The difference is geometric fit.
- vs **Resin transfer molding**：winding has no closed mold cavity — shape comes from the mandrel and the path; RTM puts a preform into a closed cavity and injects resin — shape comes from the mold. The difference is path vs cavity.
- vs **Blow molding**：blow molding inflates a parison into a hollow part — Type IV's plastic liner is commonly made that way; winding wraps load-bearing fiber on the outside of the liner, so the two are upstream and downstream, not substitutes. The difference is "blow the liner" vs "wind the load layer".

### 选择题
Why are composite hydrogen vessels (Type III/IV) almost always filament wound — the mechanical root reason?
- A. Winding machines are the cheapest
- B. Internal pressure's hoop-to-axial stress ratio is fixed — winding lays fiber angles exactly to that ratio, letting carbon fiber's strength work at full along the load, while the thin metal liner only seals
- C. Winding needs no curing
- D. Winding suits any shape
答案: B
解析: "Fiber laid along the load" is what winding means to a vessel — thin metal liner for sealing + full winding for load, optimal in both weight and safety factor; winding machines and programs are not cheap (A), curing is mandatory (C), and only revolved bodies qualify (D).

### 接下来学什么
- [[pultrusion]] —— fiber direction's other extreme: pultrusion
- [[autoclave]] —— composites' high-end forming: the autoclave
- [[hand-layup]] —— the contrast to winding: hand lay-up and spray-up
- [[ultrasonic-testing]] —— how to find defects inside wound parts
