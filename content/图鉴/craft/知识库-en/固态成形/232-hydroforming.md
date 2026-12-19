## 232. Hydroforming (Tube Hydroforming)

- id: `hydroforming`
- 主题: `t2`

### 你可能会说

> An exhaust line as one integral hollow body — pump the tube full of pressure.

### 是什么
Hydroforming (internal high-pressure forming) seals a tube blank inside a closed die and injects high-pressure liquid to "inflate" the tube into a complex-section hollow part — the mainstay for automotive exhaust lines, subframes and other hollow structural members.

By blank form it splits two ways — tube hydroforming and sheet hydroforming (fluid-cell drawing); this card covers the most common, and most automotive, branch: tube internal high-pressure forming.

### 别名
Internal high-pressure forming、Tube hydroforming、THF、Sheet hydroforming (the sheet variant)

### 正文分点
#### Principle
The pre-bent tube goes into a split die; punches at both ends seal the tube and feed material axially while high-pressure liquid (hundreds of megapascals) fills the bore — liquid pressure "pushes" the wall onto the die cavity, a round tube bulging into shaped sections (square, trapezoidal, complex bodies with bosses); the axial punches advance in sync to prevent over-thinning. "Internal liquid as a flexible punch" is the essence: the die makes only the outer form, the cavity forms naturally under pressure — a closed section in one shot. The timing of pressure and axial feed (low-pressure pre-bulge first, high-pressure seating second, feed synchronized) is the process core.

Why liquid instead of a rigid punch: the bore of a shaped closed section is bent, variable in section, sometimes branched — a rigid punch could not be pulled out once inserted; liquid flows in, transmits pressure, and the pressure is equal everywhere on the liquid surface (Pascal's principle), so the wall is loaded uniformly. That is the root reason it can form complex interiors.

One forming takes three stages: low-pressure pre-bulging lifts the wall clear so the punches do not wrinkle the tube ends; the mid-pressure stage raises pressure and feeds in sync, pushing the wall gradually toward the cavity; the high-pressure hold seats the corners, branches and ribs — that stage is calibration. Hold lasts a few to a dozen-plus seconds (indicative), longer for more complex and longer sections.

#### Stress and wall thickness: internal pressure pulls hoop, feed pushes axially
The wall carries three stresses at once: hoop tension from the pressure, axial compression from the punches, and through-thickness pressure from the die. Hoop tension drives the bulging and is the source of thinning; axial compression makes material at the ends flow toward the middle and gives back what bulging consumed. Superposed, the equivalent stress that reaches yield is lower than under internal pressure alone — axial feed in effect helps pressure open the tube.

Hoop stress can be estimated as a thin-walled cylinder: roughly σθ ≈ pD/(2t). The larger the diameter and the thinner the wall, the higher the stress at the same pressure, and the easier it thins and cracks — large thin-wall sections are the hardest class. The bulge amount (percent change in section perimeter) sets how much feed is needed and how much the wall thins: a few percent to twenty or thirty percent for simple sections (typical magnitude), more locally at branches. Wall thickness is not made uniform but distributed by load — that is the design freedom it gains over a stamped-welded part.

#### Process window: the pressure — feed — time triangle
The curve is made of three lines: how pressure rises, how the punches advance, and how long each stage lasts. Pressure too fast drives a local spot past its limit and cracks at a corner or transition; feed too fast piles material into folds that get pressed dead in the cavity and cannot be flattened; feed too slow over-thins the bulge zone. Commissioning order: seal first, then die closing, then pre-bulge and feed timing, and only then pressure and corner radii — if an earlier link is not stable, tuning the rest is wasted.

Order of magnitude of the pressures: tens of megapascals for pre-bulging, hundreds of megapascals at calibration (typical magnitude; it varies with tube diameter, wall thickness, material and corner radii). Clamping force must hold the die closed before internal pressure builds: pressure acting on the projected cavity area tries to push the die open, and when clamping is short the halves part slightly and liquid escapes through the parting face. Sealing uses polyurethane or composite seal rings pressed against the tube-end bore; the tube ends must be flat, burr-free and not oval. A cavity corner radius that is too small stops metal flowing in, leaving the corner unfilled or cracked (typically a few times the wall thickness, indicative).

#### Tube blank and material: welded vs seamless, and where the weld goes
Automotive structural parts mostly use welded tube — lower cost, uniform wall; parts with high pressure and strict fatigue duty use seamless tube. The weld seam is a weak band: ductility and fatigue below the parent metal, so it should be placed away from the maximum bulge zone and the corners, ideally in the low-strain neutral zone; the inner weld bead affects sealing and liquid flow and may need scarfing. "Welded or seamless, and where the seam goes" is the first design question for a hydroformed part.

Material sets how far the tube can expand: low-carbon steel has good ductility and a wide window; ferritic stainless steel resists heat and corrosion and is the mainstream for exhaust systems; aluminum alloy has narrow room-temperature ductility and usually goes through warm hydroforming (medium heated to 100–300 °C, indicative). Selection looks at elongation (how much it can bulge), the strain-hardening exponent n (whether it can keep bulging as it deforms) and the plastic strain ratio r (thinning resistance). Cold-drawn stock has low ductility and needs annealing first ([[annealing]]); tube bending is the upstream pass ([[bending]]), and inner wrinkling or outer thinning there directly decides the hydroforming result.

#### What it makes
Automotive hollow structurals: exhaust manifolds and lines (engine-hot parts — stainless hydroforming), subframes (closed sections beat open stamped-welded assemblies on stiffness-to-weight), instrument-panel beams, seat frames, radiator piping; bicycle frames; bathroom hardware. Sections change from round to square, single-chamber to branched (T-branches — bulging out a branch is hydroforming's party trick). Strength: closed section + work hardening — stiff and light (replacing the traditional "stamp two halves + spot weld" hollow part: fewer welds, better sealing, less weight). Volume: once dies and high-pressure equipment are in, medium and large batches. "Hollow + variable section + closed section" — three keywords lock its shape domain.

Battery-electric cars have no exhaust system, but subframes, torsion beams, instrument-panel beams and seat frames — chassis and body hollow parts — remain, and aluminum space frames also use warm hydroforming. The section can vary continuously along the axis, can twist, can carry branches — the three things stamped-welded construction is worst at.

#### The competition with "stamped-welded hollow parts"
The traditional hollow routes: stamp two halves and spot weld (welds, poor sealing, heavy) or bend a round tube and weld flanges (one section only). Hydroforming yields a closed shaped section in one shot — far fewer welds, high stiffness-to-weight, sections designed to the load (bulge thicker where loaded). Its ledger pits "dear dies + high-pressure equipment" against "welding steps saved" — the bigger and more complex the part, the more hydroforming wins; simple straight tubes just get bent.

Broken down, the cost ledger reads: stamped-welded has low fixed investment, but welding, weld inspection and distortion correction carry a large share of unit cost; hydroforming has high fixed investment (internal high-pressure press, high-pressure station, dies) and its unit cost is mostly cycle time and energy. The bigger the part, the more complex the section and the larger the batch, the more hydroforming wins; for small batches of simple parts stamped-welded is cheaper. Fewer welds also buy fatigue and sealing gains.

#### Typical defects: how to recognize them
Bursting: pressure-feed mismatch (too little feed bursts it, pressure too fast bursts it). Wrinkling: axial feed too fast (the wall piles into folds pressed dead in the cavity — "pressing folds in" vs "using folds" is the craft's art of measure). Over-thinning: bulge ratio too large (local thinning past the limit). Branch won't form: insufficient pressure or tube ductility. The "pressure — feed — time" triangle is commissioning's three-variable equation — hydroforming engineers spend half their lives tuning it.

Bursts mostly start at the corners, transitions and branch roots — the bulge zone; the crack sits where "stress concentration plus thinnest wall" meet, and its location tells whether pressure was too fast or feed too short. Wrinkles split into dead and live: a fold pressed into the final cavity and past flattening is dead, and only the feed curve can cure it; a fold that can still be sized flat is live and gets pressed out later.

Over-thinning is the hidden defect — the part looks fine while the wall is below the design allowance, and fatigue life is already discounted, so wall thickness must be controlled as a dimensional tolerance. An under-filled branch means insufficient pressure, too small a corner radius or too little ductility; a leak is checked at the tube ends and seals first; scratches and dents come from hard particles in the blank or a galled cavity. The usual triage order is leak first, then wrinkles, then bursts.

#### Quality and inspection: the pressure curve is the health record
Dimensions are checked on a CMM ([[cmm-measurement]]) or with dedicated gauges for section and end ports; a hydroformed part seats well and springs back less than a stamping, but trimmed edges still need sizing. Wall thickness is measured ultrasonically ([[ultrasonic-testing]]) at points along the axis and around the section; sealing is proven by air-leak or hydrostatic test ([[leak-testing]]), and parts such as subframes and exhaust lines are often 100% leak tested. Welds and corners are sampled with penetrant or ultrasonic testing, and samples go to burst and fatigue rigs.

Hydroforming also has a process-quality tool rare elsewhere: every part's pressure–displacement curve is recorded and alarms when it leaves the window. The process chain is: tube bending → cut ends and deburr → load and seal → fill and pre-bulge → pressure up and feed to seat → high-pressure hold → vent and open → trim ends ([[laser-cutting]] or saw) → clean → inspect; cycle time is on the order of tens of seconds (indicative).

#### Boundary: what this card covers, and what it does not
This card covers tube internal high-pressure forming only. Sheet hydroforming and fluid-cell drawing belong to [[deep-drawing]]; the bent tube blank belongs to [[bending]]; the alternative route for revolved thin walls belongs to [[spinning]]; cup-shaped bulk forming belongs to [[cold-extrusion]]; plastic hollow parts belong to [[blow-molding]]; sealing acceptance belongs to [[leak-testing]] and internal inspection to [[ultrasonic-testing]]. Adjacent processes are linked, not re-taught.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Hydroforming: the tube blank is sealed in a closed die, high-pressure liquid injected from the ends bulging it into a complex-section hollow part, axial feed at the ends">
  <rect x="118" y="54" width="164" height="44" rx="4" fill="var(--gray-4)" opacity="0.4"/>
  <rect x="118" y="124" width="164" height="44" rx="4" fill="var(--gray-4)" opacity="0.4"/>
  <path d="M132 98 h30 v24 h-30 Z" fill="var(--surface)" stroke="var(--border)"/>
  <path d="M238 98 h30 v24 h-30 Z" fill="var(--surface)" stroke="var(--border)"/>
  <path d="M162 110 h26 q12 0 12 -16 q0 -16 12 -16 h56 v64 h-56 q-12 0 -12 -16 q0 -16 -12 -16 h-26 Z" fill="var(--orange)" opacity="0.85"/>
  <path d="M96 110 h26 M112 102 l13 8 -13 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="196" y="44">Upper die</text>
    <text font-size="12" x="196" y="192">Lower die</text>
    <text font-size="12" x="56" y="94">High-pressure liquid →</text>
    <text font-size="12" x="186" y="112">Tube bulged to shape</text>
    <text font-size="12" x="23.8" y="208">Internal pressure + axial feed: hollow parts in one piece</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="150" y1="90" x2="168" y2="100"/>
    <line x1="230" y1="188" x2="230" y2="170"/>
  </g>
</svg>
```

### 一句话
The tube blank sealed in a closed die, high-pressure liquid "inflating" from inside — hollow structural parts formed integrally.

### 使用场景
**什么时候用**
- Automotive hollow structurals: exhaust lines, subframes, beams, seat frames
- Lightweighting with closed shaped sections (stiffness-to-weight sensitive)
- Hollow parts wanting fewer welds and better sealing (replacing stamp-and-weld)
- Hollow parts whose section varies continuously along the axis, or that need branches or ribs

**什么时候不用**
- Simple straight tube bends — a bender does it directly
- Small batches — high-pressure equipment and dies will not pay
- Very small sections or very thin walls (buckling hard to control)
- Parts with an unchanged section that only need an equal-diameter hollow bend — welded tube plus tube bending is cheaper

### 主线位置
当前: 1
标题: Hydroforming flow
说明: Bend — seal — internal bulge — seat

1. Bend the tube —— pre-bend to the axis shape
2. Load and seal —— tube into the die, punches seal both ends
3. Pre-bulge and feed —— low-pressure pre-bulge, punches feed axially in sync
4. High-pressure seating —— pressure up, the wall seats on the cavity
5. Open and take out —— vent, open, cut the ends, inspect

### 容易混淆
- vs **Deep Drawing**：sheet vs tube — drawing pulls flat sheet into an open shell (sheet forming); hydroforming inflates a closed tube into a shaped hollow (tube forming); "sheet draws, tube hydroforms". The difference is blank form.
- vs **Blow Molding**：liquid pressure vs gas blowing — blow molding inflates a melted parison (plastic hollow parts); hydroforming inflates solid metal tube (metal structurals); "plastics blow, metals bulge". The difference is material and blank temperature.
- vs **Metal Spinning**：external roller vs internal liquid — spinning herds material from outside round by round (revolved thin walls); hydroforming inflates integrally from inside (variable-section hollows); "revolved bodies spin, shaped cavities hydroform". The difference is drive method and shape domain.
- vs **Sheet Hydroforming**：sheet vs tube — sheet hydroforming presses a flat blank into a cavity to make an open shell (the sheet variant), while this card inflates a closed tube into a shaped hollow; "sheet fluid-cell, tube internal high pressure". The difference is blank form and whether the blank is closed.

### 选择题
A subframe switches from "two stamped halves + spot welding" to a single hydroformed tube. The biggest performance gain?
- A. Cheaper material
- B. A closed shaped section in one shot — far fewer welds (welds are stiffness and sealing weak points), sections designed to the load, stiffness-to-weight markedly up
- C. Hydroforming needs no dies
- D. Hydroformed tubes are fatter
答案: B
解析: "Fewer welds + closed section + load-optimized shape" in one is why hydroforming has spread through automotive chassis parts; dies and equipment actually cost more (A, C backwards), and tube diameter is set by design (D).

### 接下来学什么
- [[deep-drawing]] —— the sheet-forming contrast: deep drawing
- [[bending]] —— hydroforming's upstream pass: tube bending
- [[spinning]] —— the other route to revolved thin walls
- [[leak-testing]] —— sealing acceptance for hydroformed parts
