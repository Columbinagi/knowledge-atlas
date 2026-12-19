## 530. SMC Compression Molding

- id: `smc-molding`
- 主题: `t5`

### 你可能会说

> A battery cover every few minutes — SMC sheet pressed in.

### 是什么
SMC compression molding cuts sheet molding compound (prepreg sheet of resin + chopped fiber + filler) to shape, loads the die, and cures under heat and pressure — the mass-production pipeline of automotive composites, the "die-casting tempo" of the composites world. Its charge is neither dry cloth nor pellets but a roll of sheet already wet out with resin, waiting only for thickening to a tack-free state; volume tempo, shape freedom and fiber-follows-flow all grow out of that roll.

### 别名
SMC pressing、Sheet molding compound compression、Sheet molding compound pressing、FRP compression molding、BMC bulk molding compound compression (the bulk variant)

### 正文分点
#### Principle
SMC sheet (made on a continuous line: resin paste + chopped fiber + filler sandwiched between films, matured, thickened and cold-stored) is cut, stacked into a heated die, and the press closes — the material flows hot through the cavity, fills it and crosslinks (thermoset logic — kin to the compression entry, only the charge is a fiber-loaded preform sheet); open, demold, trim. "Preform sheet + press cure" packs "composite strength" into "compression tempo": one cycle of minutes, volume production on a line.

The sheet itself comes off a continuous line: resin paste (resin, filler, thickener, initiator and release agent mixed to a paste) is doctored onto a lower film, chopped glass drops from above, a second film covers it, rollers wet it out, and it winds up. Fresh sheet is too soft — the resin must be thin to wet the fibers, yet too thin and it cannot be handled; so the roll goes into a maturation room (indicative 40°C for a day or two) until viscosity lifts to "peels off in one piece", then is cold-stored (indicative 5–15°C) until use.

The cavity process breaks into three stages. Fill: the charge meets the hot die, heats and drops in viscosity, then spreads under pressure and fills the cavity — a contest of charge weight, charge placement and closing speed. Vent: the flow drives air toward the parting line and vents, and vacuum assistance adds a negative pressure; whatever is not driven out stays as pinholes. Cure: crosslinking releases heat while mold temperature holds it, and the part opens only once it has demolding strength — too little and it sticks with low strength, too much and it is brittle while the cycle is wasted.

#### Materials and formulation
The resin paste sets the tone: automotive parts mostly use unsaturated polyester (a balance of cost, process and appearance), vinyl ester for corrosion and water resistance, and epoxy a tier up in strength and heat. The glass is chopped roving, typically 25–35% by weight (indicative), chopped to 12–50 mm (indicative) — longer is stronger and flows worse. Filler is mainly calcium carbonate, up to 40% or more (indicative); the rest thickener, initiator, internal release agent and pigment.

The low-shrink additive is the key to appearance parts: a thermoplastic component is blended into the resin, phase-separates as the thermoset cures, and its micro-shrink compensates bulk shrink, pressing shrinkage from the percent level down to the per-mille level (indicative 0.05–0.3%). Small shrink keeps parts flat, holes stable and surfaces even; the cost is a narrower window and local haze or mottling.

The sibling BMC (bulk molding compound) swaps the sheet for a bulk charge: shorter fiber (indicative 6–12 mm), better flow, suited to small parts, deep cavities and dense inserts; SMC sheet is stronger on large flat covers. Formulation and equipment are shared, only the charge form differs, and the industry often says "SMC/BMC molding" in one breath; move the formula and the whole window moves with it — a change of compound is a change of process.

#### What it makes
Automotive composite volume parts: battery-box covers, tailgates/spoilers, hoods, bumper beams, front-end module brackets; electrical parts (insulating structures); sanitary ware. Strength: chopped fiber, random — isotropic mid-grade (below continuous-fiber laminates), but great shape freedom (deep cavities, integral ribs), good surfaces (paintable in line to A-class). Volume: minutes per piece once dies and press are in — among composites' best mass-production economics (RTM's faster sibling; dearer material, even faster tempo). "Complex shape + volume + composite strength" — the intersection is its ground.

In NEVs the battery-box cover is the most typical landing: insulation, flame retardance, heat resistance, complex shape and tens of thousands a year all hold at once; stamped aluminum needs added welding and insulation treatment, thermoplastic injection lacks strength and heat resistance, and SMC packs the demand into one pressing cycle. Performance magnitudes, roughly (indicative): density about 1.8–2.0 g/cm³, tensile strength about 60–120 MPa, flexural modulus about 7–12 GPa — enough for secondary load-bearing parts, not the answer for primary structure.

#### Mold and equipment
Press tonnage is chosen as "projected area × forming pressure × margin" (design practice 1.2–1.5×, indicative); forming pressure is lower than injection, but the die repeatedly takes thermal cycling and closing impact. Dies are mostly pre-hardened tool steel; volume work uses hardened steel, polished or chrome-plated — the cavity surface is copied onto the part as-is, and on an A-class die polishing hours often exceed machining hours.

The die has to look after three things: parting line and vents (leave air a path without letting much compound escape), ejection (large flat parts need many even ejector points, or they whitening-crack at ejection), and heating circuits (zone-controlled temperature against local under-cure or premature gel). Deep cavities and narrow ribs need a flow check — if the compound gels before it arrives, the part shorts.

#### Flow and fiber orientation are its double-edged quality
SMC "flows" in the die — flow orients the chopped fibers (fibers at the flow front align with it), so strength varies with orientation; flow lines (weld lines where streams meet) and mis-oriented zones are strength weak points. "Designing flow = designing strength" — charge placement, flow distance and thickness distribution decide where fibers land and how they align; flow CAE and tryout are SMC die development's main course (cousin to RTM's flow science).

The orientation mechanism is worth spelling out: as the sheet spreads, the layer against the die surface shears hardest and fibers line up with the flow; the flow front carries fibers forward, and when two streams meet, orientation scrambles and air is folded in — the weld line is both weak and visible. The longer the flow distance, the stronger the along-flow orientation and the worse the cross-flow strength; ribs and bosses — features where the compound must flow around and then fill — are exactly where orientation is most disturbed. Charge layout is therefore engineered: shape, ply count and position decide where the compound flows and where streams meet; in practice the charge sits mid-cavity and covers about half the area (indicative 50–70%), while an off-centre charge reaches one side first and shorts the other.

#### Process window and typical parameters
A set of common magnitudes (indicative; they vary widely with formulation, part thickness and equipment — the material datasheet and process card govern): mold temperature 130–160°C (unsaturated polyester systems), forming pressure 3–10 MPa, deep thin-wall parts up to the 15 MPa class (indicative); closing in two stages — fast approach, slow compaction — lets the compound spread instead of being squirted away; cure about 20–40 s per mm of wall (indicative), so a common 2–3 mm part cycles in 2–4 min.

Tuning follows the same order as compression: stabilize mold temperature first, then set charge weight and placement, then closing speed and pressure, and finally fix cure time on the first shot. The first shot is checked three ways: appearance (shorts, flow lines, pinholes, flash), dimensions (shrink and warp) and cure degree (Barcol hardness or differential scanning calorimetry — method names only); if any fails, move the parameters before blaming the die or the formula.

The window edges are clear: hot die and long time cure fast but narrow the fill window, risking shorts and scorch; cool die and short time fill comfortably but under-cure and stick; low pressure shorts and bubbles, high pressure thickens flash and shifts inserts. Vacuum assistance pushes pinholes down a tier at the cost of a vacuum system and its upkeep.

#### Typical defects
Flow lines and weld lines: where streams meet (weak + visible) — a charge-layout problem. Porosity: entrapped air (vacuum-assisted pressing solves it). Warp: combined uneven shrink of cure and fiber orientation. Resin-rich zones: over-flow dilutes fiber locally (low strength). SMC inspection: "appearance + ultrasonic porosity + mechanical sampling" — weld-line placement and mechanical directionality are the design-review focuses.

The frequent shop-floor set also includes: short shot (charge short, flow blocked, die too cool or venting poor) — corners and rib roots show first; pinholes and bubbles (damp sheet, poor venting, not enough vacuum) — most glaring on appearance parts; under-cure and sticking (temperature or time short, wrong initiator) — soft, smelly parts with tearing edges; ejector whitening and cracks (too few ejector points, ejection too early, local under-cure) — usually near ribs and bosses; delamination and blistering (moisture, volatiles, cure too fast) — most likely at the centre of thick sections.

#### Inspection and acceptance
Acceptance runs four lines at once: appearance compared against limit samples under standard light; dimensions with gauges and CMM; performance sampling for flexural, tensile and impact plus flame retardance and insulation (per customer spec); internals with ultrasound for voids and delamination (see [[ultrasonic-testing]]), and industrial CT on critical parts (see [[industrial-ct]]). Process control matters more than final inspection: log mold temperature, pressure, cure time and sheet-lot number every shift; part weight is the most sensitive flow indicator, and scale building up in the vents makes pinholes appear in batches.

#### Boundaries
Boundaries: this card covers only the process itself — SMC/BMC sheet flowing, filling and curing in a heated die, plus charge layout. Neat thermoset compression and transfer molding belong to [[compression-and-transfer-molding]], dry-cloth liquid resin injection (RTM) to [[rtm]], prepreg and autoclave to [[autoclave]], the thermoplastic volume contrast to [[injection-molding]], and in-mold decoration and painting to [[in-mold-decoration]]; resin synthesis and glass manufacture are out of scope. Values are indicative unless a source is named; the material datasheet, process card and customer standard govern.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="SMC compression: SMC sheet cut and stacked in the heated die, the press closes and the material flows to fill the cavity, chopped fibers orienting with the flow">
  <rect x="104" y="64" width="180" height="42" rx="5" fill="var(--brand)" opacity="0.75"/>
  <rect x="104" y="132" width="180" height="42" rx="5" fill="var(--gray-4)" opacity="0.4"/>
  <path d="M116 106 q84 -22 168 0 q-10 14 -84 14 q-74 0 -84 -14 Z" fill="var(--orange)" opacity="0.85"/>
  <g stroke="var(--orange)" stroke-width="1.6" opacity="0.9">
    <path d="M128 110 q10 12 22 14 M272 110 q-10 12 -22 14"/>
  </g>
  <g stroke="var(--surface)" stroke-width="1.2" opacity="0.9">
    <path d="M150 108 l14 8 M180 106 l14 10 M214 108 l14 8 M244 110 l12 8"/>
  </g>
  <path d="M200 30 v24 M192 47 l8 8 8 -8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="196" y="22">Press closes ↓</text>
    <text font-size="12" x="128" y="52">Upper die</text>
    <text font-size="12" x="152" y="106">SMC flows and fills</text>
    <text font-size="12" x="238" y="132">Fibers orient with flow</text>
    <text font-size="12" x="128" y="196">Lower die (heated)</text>
    <text font-size="12" x="50.2" y="221.4">Flow orients the fiber — design flow, design strength</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="140" y1="48" x2="146" y2="60"/>
    <line x1="254" y1="136" x2="244" y2="120"/>
  </g>
</svg>
```

### 一句话
Sheet stacked into a hot die, flowing to fill, parts out in minutes — the composites world's volume-tempo king.

### 使用场景
**什么时候用**
- Automotive composite volume parts: battery covers, tailgates, front-end modules
- Complex ribbed composite structures (molded in one piece)
- Minute-tempo, tens-of-thousands-a-year volume needs
- Electrical structures where insulation, flame retardance, heat resistance and complex shape combine (indicative)
- Covers with A-class appearance requirements (when formula and paint line are matched)

**什么时候不用**
- Continuous-fiber high-strength parts — lay-up, winding or pultrusion
- Small batches — die and material-line investment will not pay
- Extreme heat — thermoset resin systems limit it
- High recycling requirements — thermosets cannot be re-melted; offcuts only downgrade
- High-precision mating surfaces — shrink and flash need secondary machining
- Clear parts — neither the formula nor the fiber is transparent

### 主线位置
当前: 1
标题: SMC molding flow
说明: Cut and stack — flow and fill — cure

1. Cut and stack —— SMC cut to shape, stacked (cold-stored sheet tempered)
2. Load and close —— placed per the flow design, press closes
3. Flow and fill —— hot material fills the cavity, fibers ride the flow
4. Cure —— soak to crosslink
5. Trim and inspect —— flash off, ultrasonic and mechanical checks

### 容易混淆
- vs **Compression Molding (thermoset)**：fiber charge vs neat — SMC is fiber-loaded preform sheet (a tier stronger, automotive structures); compression uses neat thermoset (appliance housings, tableware); "SMC = compression, reinforced". The difference is reinforcement and performance tier.
- vs **RTM**：prepreg flow vs injection wet-out — SMC's charge carries its own resin and flows to fill (fast tempo, dear material); RTM injects into dry cloth (higher fiber volume possible, slower); "fast tempo SMC, high fiber RTM". The difference is when resin meets fiber.
- vs **LFT Injection**：long-fiber pellets vs sheet — LFT-D directly molds long-fiber thermoplastic (recyclable, even faster); SMC is thermoset (heat-resistant, unrecyclable); "recyclable thermoplastic LFT, heat-proof thermoset SMC". The difference is the resin system.
- vs **Autoclave Prepreg**：short-fiber flow vs continuous-fiber lay-up — SMC flows and fills in the die with chopped fiber orienting along the flow (fast volume, mid strength), while the autoclave lays prepreg ply by ply and continuous fiber carries load along its direction (top performance, slow tempo, high cost); "volume goes to SMC, performance goes to the autoclave". The difference is fiber form, pressure method and performance tier.

### 选择题
EV battery-box covers widely choose SMC over stamped aluminum or thermoplastic injection. Where is the balance point?
- A. SMC is the cheapest
- B. The cover needs "insulation + heat resistance + flame retardance + complex shape + volume" — SMC satisfies it in one: thermoset insulation and flame retardance, molded complexity at minute tempo
- C. SMC is the strongest
- D. SMC recycles the best
答案: B
解析: The battery cover's demand bundle (electrical safety + complex shape + volume tempo) lands exactly in SMC's capability intersection; cost is a ledger shared with aluminum (A), continuous-fiber parts are stronger (C), and thermoset's unrecyclability is a shortcoming, not an edge (D).

### 接下来学什么
- [[compression-and-transfer-molding]] —— the neat-charge parent process: compression molding
- [[rtm]] —— the tempo contrast: resin transfer molding
- [[autoclave]] —— the performance contrast: prepreg and autoclave
- [[injection-molding]] —— the thermoplastic volume contrast: injection molding
