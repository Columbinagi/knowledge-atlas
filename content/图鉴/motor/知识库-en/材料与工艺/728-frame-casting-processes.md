## 728. Frame Casting and Die Casting

- id: `frame-casting-processes`
- 主题: `t7`

### 你可能会说

> Frames come as cast iron, aluminum die cast, or machined from tube — by what criteria do we pick the blank route?

### 是什么
Three mainstream frame blank routes: cast iron (heavy, well damped), aluminum die casting (small-medium, light, cooling fins in one shot), and machined steel/aluminum stock (high precision, small batches); selection weighs weight, batch size, cooling and precision. The blank route decides where stiffness comes from, how tolerances cash out, and at what batch the cost turns.

### 别名
Frame blank process、Cast-iron frame、Die-cast aluminum frame、Machined frame

### 正文分点
#### Cast-iron frame: thick walls, damping and grade
Gray iron (GB/T 9439-2023 Grey iron castings, superseding GB/T 9439-2010) damps through its graphite flakes, with a higher damping capacity than steel, so the frame behaves better on vibration and noise; it is thermally stable and has a low expansion coefficient (10–12×10⁻⁶/K, typical material value), which makes the temperature fit with core and shaft gentle.
Grades are set by the tensile strength of a separately cast test bar: HT200 not below 200 MPa, HT250 not below 250 MPa (grades and mechanical requirements of GB/T 9439-2023). Higher grades mean more strength but poorer castability and machinability at higher cost — motor frames usually land on HT200/HT250.
The price is weight and lead time: small-medium walls are commonly 6–8 mm (typical design-handbook value, varies with size and structure), sand casting needs a generous machining allowance, and the cycle runs in weeks; shrinkage porosity and gas porosity are the main quality points.

#### Die-cast aluminum frame: thin walls, fins and porosity
Aluminum die casting (GB/T 15114-2023 Aluminium alloy die castings, superseding GB/T 15114-2009) forms cooling fins, thin walls and mounting lugs in one shot: walls commonly 2.5–4 mm (typical value, varies with alloy and part shape), outside draft about 1° and inside draft 2–3° (typical process values) — too little draft and the part sticks and galls, an abrupt wall change and shrinkage porosity follows.
The quality gate is internal: gas porosity, shrinkage porosity, cold shuts. Internal defects in die castings are graded under Annex G (normative) of GB/T 15114-2023; note that GB/T 11346-2018 Radiographic testing of aluminium alloy castings — defect classification explicitly does not apply to aluminum alloy die castings — die-cast acceptance must cite Annex G of 15114, not a casting standard.
The other side of aluminum is thermal expansion: about 23×10⁻⁶/K (typical value), roughly twice that of cast iron, so fits with core and end bells must be calculated by temperature.

#### Machined frame: no casting defects, no tooling cost
Turned/milled from tube or stock: no porosity or shrinkage, dimensional accuracy set by the machine, revisions cost only a program change; high cost per part with poor material utilization, fitting small batches, high precision or explosion-proof/special housings. Profile wall thickness and roundness come from the extrusion die and ratio, while the frame bore and spigot are finish-turned in the same setup — ordinary turning reaches IT7.

#### How casting tolerance and machining allowance are called out
Blank dimensional tolerances are called out by CT grade under GB/T 6414-2017 Castings — dimensional tolerances, geometrical tolerances and machining allowances: aluminum die casting commonly CT6–CT8 (typical process level); sand casting is clearly coarser, with the grade looked up by moulding method in that standard's tables; machining allowance uses the MA grade.
The dimension chain cashes out like this: blank tolerance (CT) plus machining allowance (MA) → rough machining → finish machining to the fit tolerance. Three faces on a frame must always keep secondary machining: the spigot (locating the end bell), the bore (fitting the stator core, commonly H7), and the foot mounting face. With no allowance called out, machining can only chase the casting by "borrowing material", and spigot-to-bore coaxiality goes straight out of control.

#### Process windows and typical deviations
- Cast iron: pouring temperature commonly 1350–1450 ℃ (typical value, varies with grade and wall); stress-relief annealing before and after rough machining (commonly 500–600 ℃, typical value), otherwise the part creeps out of shape after machining and the spigot loses concentricity.
- Aluminum die casting: metal temperature commonly 620–680 ℃, die temperature 180–250 ℃, intensification pressure 40–80 MPa (all typical process values, varying with alloy, shot weight and machine). Low die temperature gives cold shuts and misruns; high die temperature gives sticking and shrinkage porosity; low intensification pressure gives shrinkage porosity in thick sections.
- In common: an abrupt wall change always creates a hot spot, and a hot spot always creates shrinkage porosity. Design either keeps walls uniform, or puts a riser/insert at the hot spot (die casting), or adds allowance and machines it away (sand casting).

#### The fit with the core: size the aluminum frame by temperature
The frame bore and the stator core are an interference or transition fit (commonly H7/h6, H7/js6 and similar). The aluminum frame's key issue is expansion: roughly twice that of cast iron, so the interference changes markedly over the working temperature rise.
Worked example: bore φ200 mm, temperature rise 80 K — an aluminum frame (α = 23×10⁻⁶/K) grows about 200×23×10⁻⁶×80 ≈ 0.37 mm in diameter, a cast-iron frame (α = 11×10⁻⁶/K) about 0.18 mm. With the same nominal interference the aluminum frame goes loose hot and tight cold; the correct approach is to check the minimum interference at the maximum working temperature (no loosening) and the maximum interference at room temperature (no cracking the core).
That is the price of a light aluminum frame: 30 %–40 % lighter (typical value), but the fit design needs one extra calculation.

#### How incoming and finished parts are inspected
- Iron castings: appearance (burned-on sand, cracks, mould shift), dimensions accepted to the CT grade of GB/T 6414-2017, tensile strength of a separately cast bar (HT200 not below 200 MPa), metallography and ultrasonic testing where needed; leak test on sealing faces and oil passages.
- Die castings: dimensions and geometry per GB/T 15114-2023 (dimensional inspection refers to GB/T 3177, geometrical to GB/T 1958), internal defects graded under Annex G, air/water pressure leak test on sealing faces. Die castings are not graded by casting radiography (GB/T 11346-2018 does not apply); disputed parts are sectioned and judged under Annex G.
- Sampling: inspection level and AQL per GB/T 2828.1-2012 Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection, with the specific values written into the technical agreement.
- First article: full dimensions plus a section on every new die or new lot (to locate shrinkage at hot spots); production starts only after the first article passes.

#### Failure modes and on-site criteria
- Porosity/shrinkage on a sealing face → leakage at the frame-to-end-bell joint: judged by pressure drop in the leak test, or oil traces on the joint face; the criterion is pressure drop beyond the technical condition within the hold time.
- Cold shut/misrun → missing metal in cooling fins or thin walls: appearance and fin-root thickness sampling, below the drawing minimum is scrap.
- Shrinkage porosity in a thick hot spot → holes exposed after machining, stripped threads: any hole on a machined face is a rejection, graded under Annex G of GB/T 15114-2023.
- Uneven walls/residual stress → spigot distortion after machining, end bell that will not seat or is off-centre: spigot gap out of tolerance, vibration over limit; the criterion is radial and face runout of the spigot beyond the drawing.
- Wrong interference (especially aluminum frames) → core loose when hot, or press-fit cracks when cold: the criterion is an abnormal press-force curve, or the core pushing out during rework.
- Iron frame cracks → cracked feet or lugs: found by magnetic particle or dye penetrant; pouring and shake-out residual stress is the root cause.

#### Cost and the batch-size turning point
Sand-cast iron: wooden/metal patterns are cheap, cost per part scales roughly linearly with weight, worthwhile from a few dozen pieces; long lead time and large allowances are the downside.
Aluminum die casting: high one-off tooling cost (typically tens of thousands to a few hundred thousand yuan, varying with part weight and die complexity), low cost per part and fast cycle — the die pays back only around the thousand-piece level (typical rule of thumb).
Machining: no tooling cost, highest cost per part, fitting prototypes and small batches; revisions cost only a program change, making it the default for prototypes and special machines.

#### Common variants (typology)
| Blank route | Wall/tolerance (typical) | Strength | Limit | Batch fit |
|---|---|---|---|---|
| Gray iron, sand cast | walls 6–8 mm; coarser CT (look up GB/T 6414-2017) | good damping, thermally stable, low cost | heavy, long cycle, large allowance | medium-large batches, medium-large frames |
| Ductile iron | walls can be thinner than gray iron; higher strength | strength and toughness | harder casting control, higher cost | heavy-duty, shock loads |
| Aluminum die cast | walls 2.5–4 mm; CT6–CT8 | light, fins in one shot, fast cycle | high die cost, porosity risk | 1,000+ units, small-medium |
| Aluminum gravity cast (sand/permanent mould) | thicker walls; coarser CT | cheaper tooling, denser than die casting | slow cycle, lower precision | small-medium batches, large parts |
| Steel/aluminum profile machined | wall set by profile; IT7 reachable | no defects, high precision, fast revisions | costly per part, low material utilization | prototypes, small batches, special |
| Welded steel plate | plate thickness by structure; machined after welding | flexible, suits very large parts | weld fatigue and distortion | very large, one-off |

Boundary: This card covers only how to choose the frame blank route, each route's process window and quality points, how tolerance and machining allowance are called out, and how those tolerances cash out in the core fit. The frame's structural function and mounting datums belong to [[motor-frame|Motor Frame]], spigot fit details to [[spigot-fit-frame-end-bell|Spigot Fit: Frame and End Bell]], the end bell's thin-wall die-casting quality points to [[aluminum-end-bell-casting|Aluminum End Bell Casting]], and the assembly sequence to [[motor-assembly-process|Motor Assembly Process]]; non-destructive testing and defect grading of castings belong to the relevant casting inspection standards (die castings: Annex G of GB/T 15114-2023). Grade and material selection trade-offs are design decisions and belong to t8.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-sections of three frame blanks at the same outer diameter: left is a thick-walled gray-iron frame, middle a thin-walled aluminum die casting with cooling fins above and below, right an even thinner machined profile; in each section the inner rings are the stator core and the rotor, and frame versus core are distinguished by hatch direction and spacing with thickened boundaries." width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="pA" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--text-3)" stroke-width="1"/></pattern>
    <pattern id="pB" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(135)"><line x1="0" y1="0" x2="0" y2="5" stroke="var(--text-3)" stroke-width="1"/></pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="74" cy="100" r="62" fill="url(#pA)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="74" cy="100" r="50" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/>
    <circle cx="74" cy="100" r="44" fill="url(#pB)" stroke="var(--text-2)" stroke-width="1.4"/>
    <circle cx="74" cy="100" r="30" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/>
    <circle cx="74" cy="100" r="18" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="74" cy="100" r="5" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/>

    <circle cx="200" cy="100" r="62" fill="url(#pA)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="182" y="24" width="6" height="14" fill="url(#pA)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="196" y="24" width="6" height="14" fill="url(#pA)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="210" y="24" width="6" height="14" fill="url(#pA)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="182" y="162" width="6" height="14" fill="url(#pA)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="196" y="162" width="6" height="14" fill="url(#pA)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="210" y="162" width="6" height="14" fill="url(#pA)" stroke="var(--text-2)" stroke-width="1.2"/>
    <circle cx="200" cy="100" r="56" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/>
    <circle cx="200" cy="100" r="44" fill="url(#pB)" stroke="var(--text-2)" stroke-width="1.4"/>
    <circle cx="200" cy="100" r="30" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/>
    <circle cx="200" cy="100" r="18" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="200" cy="100" r="5" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/>

    <circle cx="326" cy="100" r="62" fill="url(#pA)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="326" cy="100" r="58" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/>
    <circle cx="326" cy="100" r="44" fill="url(#pB)" stroke="var(--text-2)" stroke-width="1.4"/>
    <circle cx="326" cy="100" r="30" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/>
    <circle cx="326" cy="100" r="18" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="326" cy="100" r="5" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/>

    <text x="74" y="192" text-anchor="middle" fill="var(--text)">Cast iron</text>
    <text x="200" y="192" text-anchor="middle" fill="var(--text)">Die cast</text>
    <text x="326" y="192" text-anchor="middle" fill="var(--text)">Machined</text>
    <text x="200" y="214" font-size="12" text-anchor="middle" fill="var(--text-2)">Same OD: thick iron / finned die-cast / thin profile</text>
  </g>
</svg>
```

### 一句话

Cast iron damps with thick walls, die casting sheds heat with fins, machining buys precision.

### 使用场景
**什么时候用**
- Choosing a frame blank route by the four constraints
- Reviewing frame drawings for machining allowance and casting tolerance callouts
- Tracing frame problems (porosity leaks, loose fits, thermal stress) to their process origin

**什么时候不用**
- The frame's structural function and mounting datums — see [[motor-frame|Motor Frame]]
- Spigot fit details — see [[spigot-fit-frame-end-bell|Spigot Fit: Frame and End Bell]]
- The end bell's thin-wall die-casting quality points — see [[aluminum-end-bell-casting|Aluminum End Bell Casting]]

### 主线位置
当前: 4
标题: Learn the design
说明: The blank route decides where stiffness comes from and how tolerances cash out

1. Choose by four constraints —— weight / volume / cooling / precision
2. Set machining allowance —— mating faces (spigot, bore, feet) reserved for finishing
3. Check the thermal fit —— aluminum frame vs core interference computed with temperature
4. Verify quality points —— porosity and shrinkage judged by inspection or leak test

### 容易混淆
- vs **The frame structure card**：that card covers "what a frame is and does"; this one covers "how the part is made" — two views of one part (see [[motor-frame|Motor Frame]]).
- vs **End bell die casting**：same process family, but end bells are thinner-walled with higher bearing-seat precision; the frame's main battle is fins and the core fit.
- vs **Welded frames**：steel-plate welded frames serve very large or special machines, combining machined precision with welding flexibility; small-medium machines stay cast or die cast.

### 选择题
For a 1,000-unit batch of small motors requiring light weight and good cooling, the best frame blank route is?
- A. Gray-iron casting
- B. Aluminum die casting with fins in one shot
- C. Turning from solid steel bar
- D. Welded steel plate
答案: B
解析: Light weight + fins + die cost amortized over 1,000 units is exactly the die-casting profile; cast iron is heavy, machining is costly per unit, welding suits very large frames — none match the constraint set.

### 接下来学什么
- [[aluminum-end-bell-casting]] —— the end bell on the same process chain: thinner walls, tighter bearing seats
- [[spigot-fit-frame-end-bell]] —— where blank tolerances cash out as spigot fit quality

### 来源

- GB/T 9439-2010 Grey iron castings, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2010 (grades, mechanical properties and casting defect requirements).
- GB/T 15114-2009 Aluminium alloy die castings, same authorities, 2009 (dimensional tolerances, porosity and surface quality); machining allowances, porosity rejection limits and inspection levels are set by in-house standards and not unified publicly (no public clause found).
- GB/T 9439-2023 Grey iron castings (superseding GB/T 9439-2010), State Administration for Market Regulation & Standardization Administration of China, 2023 (HT200/HT250 grades, separately cast test bar tensile strength not below 200/250 MPa; casting defect requirements).
- GB/T 15114-2023 Aluminium alloy die castings (superseding GB/T 15114-2009), same authorities, 2023 (dimensional inspection refers to GB/T 3177, geometrical to GB/T 1958; Annex G normative internal-defect grading).
- GB/T 6414-2017 Castings — dimensional tolerances, geometrical tolerances and machining allowances, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2017 (CT dimensional tolerance grades and MA machining allowance grades, callout and look-up).
- GB/T 2828.1-2012 Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection, 2012 (inspection level and AQL framework for casting and die-casting incoming inspection).
- GB/T 11346-2018 Radiographic testing of aluminium alloy castings — defect classification, Standardization Administration of China, 2018 (does not apply to aluminium alloy die castings; die-cast internal-defect acceptance cites Annex G of GB/T 15114-2023).
