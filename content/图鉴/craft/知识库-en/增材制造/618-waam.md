## 618. Wire Arc Additive Manufacturing (WAAM)

- id: `waam`
- 主题: `t6`

### 你可能会说

> The cheapest route to a two-meter blank — the arc stacks it layer by layer.

### 是什么
Wire Arc Additive Manufacturing (WAAM) continuously melts metal wire with a mature arc welding heat source, building large metal parts layer by layer — the "cheapest large-part blank" route in the additive world.

Its position is set by three facts: the wire is a bulk welding consumable, bought by the kilogram; the heat source and wire feed are existing welding equipment, with no powder bed, vacuum chamber or costly optics; the price is millimeter-scale layers, a rough surface and a coarse structure, whose shortcomings must be made up by machining, heat treatment and inspection.

### 别名
Wire arc additive manufacturing、WAAM、Arc wire additive、Wire-arc additive、Plasma/arc wire deposition、3D printing

### 正文分点
#### Principle
An arc welder (MIG/MAG, TIG, plasma) + wire feeder + robot arm or gantry — the arc melts the wire into the pool while the arm moves along layer paths, stacking the wire into a solid. High deposition efficiency (several kilograms per hour), feedstock is standard welding wire (cheap, full range), and the machine is welding gear plus motion (investment far below metal powder beds). Coarseness is its character: tall layers (millimeters), wavy surface (leave generous machining allowance), coarse internal structure (repeated thermal cycles between layers). "Using welding's mature system to make large blanks" is its positioning.

One level deeper: the arc is maintained between the wire tip and the pool, the wire is fed continuously at the wire-feed speed and melts into the pool as droplets; the robot follows the sliced paths, so the pool travels and solidifies into a bead, the next bead overlaps alongside it, and the next layer covers them. The heat source sets its temper — gas metal arc welding (MIG/MAG) uses the wire as the electrode: high efficiency, low cost, the workhorse for large parts.

Layer height and bead width are not free choices: the wire volume melted per unit time, divided by travel speed and spread over the bead width, is roughly the layer thickness — setting layer height is really setting the ratio of wire-feed speed to travel speed, and overshooting leaves a cumulative height error. The interlayer boundary is re-heated by the next layer, so the whole part cycles through heating and cooling: slow cooling leaves coarse columnar grains, the root cause of the coarse structure, height-dependent properties and residual stress.

#### Machines and wire
A production line breaks into five blocks: heat source and wire feed (welder, wire feeder, shielding gas), motion (a six-axis robot with a positioner, or a gantry), substrate and fixturing, process monitoring, and slicing and path software. The first selection variable is part size: robot working envelopes are commonly on the order of two meters (indicative); the positioner does more than turn the part — it tilts the build face close to horizontal so gravity flattens the pool and steeper overhangs can be held.

The wire is standard welding wire: carbon steel, stainless steel, aluminum and titanium all have matching solid-wire grades; wire diameter is commonly 1.0–1.6 mm (indicative). The wire's surface condition, copper coating and moisture go straight into the pool; titanium is extremely sensitive to oxygen and nitrogen, so it needs a trailing shield or a local inert chamber, or else a brittle oxide layer forms between layers. The substrate must be flat, and either the same alloy or weldable — if the substrate warps, everything stacked on it warps too.

#### Key parameters and process window
WAAM has no universal parameter table — parameters follow the material, wire diameter, heat source and part shape — but the window magnitudes are stable: layer height commonly on the order of 1–3 mm (indicative), single-bead width on the order of 5–15 mm (indicative), wire-feed speed of a few meters per minute and travel speed of hundreds of millimeters per minute; for steel the current often sits in the 100–300 A range (indicative), which works out to heat input on the order of a few tenths to about one kJ/mm (indicative). These figures only build a sense of magnitude; the process qualification and the machine manual govern.

What actually decides the outcome is three invisible parameters: interlayer temperature, stepover ratio and cooling rhythm. Too low an interlayer temperature leaves poor interlayer fusion and cold laps; too high accumulates heat, coarsens the structure and worsens distortion — titanium especially must hold interlayer temperature down, aluminum must avoid hot cracking and sagging. Too little overlap leaves unfused grooves between beads that show up after machining. Results are also logged by magnitude: as-deposited dimensional accuracy from a few tenths of a millimeter to a few millimeters (indicative), machining allowance commonly several millimeters (indicative), deposition rate commonly several kilograms per hour (indicative).

#### Paths, distortion and cooling
After slicing, each layer is one bead or several: thin walls run a single bead back and forth; thick walls run several beads side by side. Large flat faces use alternating paths to spread the heat; rotational parts use circumferential or helical paths. Large parts also need distortion prediction and inverse compensation — predict how the part will warp, pre-bend the model the other way, so that after deposition, cooling and machining it lands back on the design shape.

Thermal stress accumulates layer by layer: each new layer shrinks as it cools while the layer below constrains it; the bigger the part and the more concentrated the path, the higher the stress — typically the substrate edges curl up, long beams bow and thin walls bulge. The countermeasures come as a package — symmetric and spread paths, interlayer dwell or forced cooling, substrate preheat and clamping, interlayer rolling or peening (grain refinement), and finally stress-relief annealing and machining bring the shape back. Overhang is the geometric weak point: angles that are too steep need the positioner to tilt the part or temporary supports.

#### What it makes
Large near-net blanks: aerospace titanium structural preforms (large frames — 60–70% material saved over forgings, no giant dies), ship propeller blade blanks, large mold blanks, bridge and construction members, oversize parts (beyond any powder-bed machine). Materials: steel, titanium, aluminum, nickel (the welding-wire system covers it all). Delivery form: near-net blank + machining (no illusions about surface finish — allowance left in millimeters). "Large part + medium volume + expensive material (big savings)" is WAAM's economic sweet spot.

By industry: aerospace large titanium frames, beams and joint blanks are the most typical (beyond powder beds, expensive material, small volume); ship and energy propeller, pump impeller and valve-body blanks; large mold bases and inserts; stainless steel nodes for bridges and buildings. WAAM delivers a near-net blank, not a finished part: layer ripples, dimensional deviation and residual stress will not let a build surface serve as a mating face.

#### The near-net-shape vs forging ledger
Large titanium forgings need a giant press + dear dies + oversized stock (high removal rates) — WAAM stacks near-net shapes from cheap wire (high material utilization, no dies, modest equipment) but structure and fatigue fall below forgings (compensated by HIP plus inspection) and lead time is longer. The industry places WAAM in the "medium volume, complex geometry, expensive material" band — where forging/casting cost structures compete with additive cost structures.

In material terms the ledger is plainer still: a large titanium forging commonly runs a buy-to-fly ratio of more than ten to one, or a few to one (industry practice, indicative), and the machined chips are recovered only at scrap value; a WAAM near-net blank brings buy-to-fly within a few to one, saving the most expensive part of the material — though HIP, full inspection and process qualification still go onto the bill.

On properties one has to be honest: as-deposited tensile strength can match a forging, while ductility, fracture toughness and fatigue life are usually a tier lower; what cannot be made up is why it mostly serves as a blank. Hybrid routes therefore land earlier — depositing flanges, bosses and stiffeners directly onto a forged or cast blank, keeping the expensive forging material only where the load is harshest.

#### Post-processing and the machining chain
The post-processing chain runs roughly: stress-relief anneal (steel) or vacuum anneal (titanium, nickel) → HIP (aerospace criticals) → saw or wire-EDM the substrate off → machining (large five-axis, allowance in millimeters) → surface treatment → inspection. Order matters: relieve stress too late and the part distorts again after machining. Machining is the big cost block; "scan + adaptive machining" is now common — scan the blank, generate the program from it, and absorb distortion and layer-height error into the allowance.

#### Typical defects
Interlayer defects and porosity: poor shielding or parameters (weld-type defects are amplified layer upon layer in additive) — X-ray and ultrasonic full inspection. Distortion and warping: thermal stress accumulates layer by layer (large parts need distortion prediction and back-compensated paths — the core software/process problem). Structure inhomogeneity: repeated thermal cycles make properties vary by height (sampling tested layer by layer). Wavy surface: rough layer ripples (covered by machining). WAAM's quality management inherits the welding NDT system plus additive's layered character.

Classifying by which link goes wrong is easier to remember: material and shielding — porosity (mostly hydrogen porosity; aluminum and titanium are sensitive), oxidation (the alpha layer on titanium), slag inclusions; heat input and path — interlayer lack of fusion, hot and cold cracking; heat and constraint — warping, cracking, substrate distortion. Inspection is matched to the defect type: volumetric defects (porosity, slag) by radiography and industrial CT; laminar lack of fusion is orientation-sensitive to ultrasound, so the scanning direction must be chosen; structure and properties by metallography, hardness and witness samples.

#### Boundary: what this card covers
This card covers only the arc-wire additive route. Other metal additive branches: laser powder beds belong to [[slm]], electron-beam powder beds to [[ebm]], laser synchronous powder feed and repair to [[ded]], laser cladding to [[laser-cladding]], binder jetting to [[binder-jetting]]; in heat treatment, stress relief belongs to [[stress-relief-annealing]], annealing to [[annealing]], hot isostatic pressing to [[hot-isostatic-pressing]]; in inspection, radiography to [[radiographic-testing]], ultrasound to [[ultrasonic-testing]], CT to [[industrial-ct]], metallography to [[metallographic-analysis]], mechanical testing to [[mechanical-testing]]; machining to [[milling]] and [[turning]], forging comparisons to [[free-forging]] and [[die-forging]], continuous casting to [[continuous-casting]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Wire arc additive: an arc torch continuously melts metal wire, stacking a large near-net-shape blank layer by layer">
  <rect x="170" y="26" width="52" height="40" rx="4" fill="var(--gray-4)" opacity="0.5"/>
  <rect x="184" y="66" width="24" height="26" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M196 92 v14" stroke="var(--orange)" stroke-width="2.4"/>
  <path d="M190 106 L202 106 L196 124 Z" fill="var(--orange)" opacity="0.85"/>
  <path d="M140 70 h44 M172 62 l13 8 -13 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <path d="M186 108 L206 108 L196 128 Z" fill="var(--orange)" opacity="0.85"/>
  <path d="M110 148 q86 -26 180 0 v10 q-90 22 -180 0 Z" fill="var(--brand)" opacity="0.45"/>
  <g stroke="var(--brand)" stroke-width="1.4" opacity="0.7">
    <path d="M112 152 q88 -24 176 0 M116 158 q80 -22 168 0"/>
  </g>
  <path d="M120 170 h160 v22 h-160 Z" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="236" y="40">Torch (arc melts wire)</text>
    <text font-size="12" x="70" y="64">Wire fed on →</text>
    <text font-size="12" x="110" y="132">Layered blank (near-net)</text>
    <text font-size="12" x="120" y="208">Baseplate</text>
    <text font-size="12" x="50.2" y="221.4">Cheapest large-part route: forging wins on properties</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="240" y1="36" x2="226" y2="48"/>
    <line x1="106" y1="66" x2="136" y2="72"/>
  </g>
</svg>
```

### 一句话
An arc melts wire, stacking large blanks layer by layer — the cheapest large-part route in additive, with properties backfilled by later forging-grade treatment.

### 使用场景
**什么时候用**
- Large metal blank parts (titanium structural preforms, propellers, mold blanks)
- Parts of expensive material with high removal rates (big material savings)
- Medium-volume or one-off large parts (no die investment)
- Large structures where several parts or features are merged into one, cutting joints and assembly
- Shops without a powder bed or vacuum chamber but with welding and robotics already in place
- Local repair and remanufacturing of large parts (build up, then machine back)

**什么时候不用**
- Small precision parts — SLM is far finer
- Mass production — forging and casting are more economical
- As-printed surfaces and tolerances — machining is mandatory
- Thin walls, lattices and fine channels — powder beds are the better fit
- High-fatigue critical load-bearing parts (without HIP and process qualification) — forgings remain the baseline
- Shops without large machining, heat treatment and inspection — a blank on its own does not become a part

### 主线位置
当前: 1
标题: WAAM process flow
说明: Wire stacks the big part; allowance is left for machining

1. Path planning —— layer paths and distortion compensation
2. Baseplate prep —— clean and preheat
3. Layer-by-layer deposition —— arc melts wire, robot follows the paths
4. Intermediate stress relief —— relieve by height bands, prevent warping
5. Machine and inspect —— cut to size with allowance, NDT full inspection, deliver

### 容易混淆
- vs **Directed Energy Deposition (DED)**：wire vs powder — WAAM's arc feeds wire (cheap, fast, coarse); DED's laser feeds powder (fine, dear, gradient-capable); "big blanks go WAAM, fine repair goes DED". The difference is energy source, material form and precision tier.
- vs **Open Die Forging**：stacking vs pressing — WAAM is die-free near-net shaping (structure and fatigue below forgings); forging is the dense-structure performance benchmark (but dies and presses are a high threshold); "medium-volume complex parts go WAAM, highly loaded criticals go forging". The difference is performance tier and volume.
- vs **Continuous Casting**：layer stacking vs continuous strand — WAAM makes "part blanks" (a part shape stacked in layers); continuous casting makes "material" (constant-section stock); "WAAM makes parts, continuous casting makes stock". The difference is what the output is.
- vs **Hardfacing and welding**：same origin, different goal — welding joins two parts into one joint, hardfacing lays a layer on a surface, and WAAM stacks those layers into a part shape; heat source, wire and metallurgy are shared, but acceptance looks at dimensions, structure and properties, not joint strength.

### 选择题
A large titanium aerospace structural blank switches from conventional forging to WAAM. What is the most direct economic reason?
- A. WAAM parts have better fatigue properties
- B. Forgings need a giant press, dear dies and extreme removal rates on titanium — WAAM stacks a near-net blank from cheap wire, saving material and dies; at medium volume the unit cost wins
- C. WAAM needs no machining
- D. WAAM prints the fastest
答案: B
解析: "Expensive material + high removal rate + dear dies" is WAAM's sweet spot — near-net shaping lifts material utilization from a few tenths under forging to the greater part; properties and fatigue still favor forgings (A wrong), machining allowance must be left (C wrong), and speed is no advantage (D).

### 接下来学什么
- [[annealing]] —— crossing into heat treatment: annealing
- [[ded]] —— the laser-side contrast of the additive family
