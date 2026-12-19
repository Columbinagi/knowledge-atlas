## 408. Resistance Spot Welding

- id: `spot-welding`
- 主题: `t4`

### 你可能会说

> Thousands of welds on a car body, one every few seconds — spot-welding robots.

### 是什么
Resistance spot welding drives huge current through the faying surfaces of two lapped sheets, resistance heat melting a nugget at the contact — the automotive body's welding mainstay, thousands of spots per car.

### 别名
Spot welding、Contact spot welding、Resistance welding (the broad family)

### 正文分点
#### Principle
Two thin sheets lap, upper and lower electrodes clamp under force; thousands to tens of thousands of amperes at low voltage pass — the greatest resistance concentrates at the sheets' interface (current from top sheet to bottom must cross it), resistance heat melting a small nugget there; power off, hold pressure, solidify — one weld spot. "The interface is the highest resistance, so it melts there" is resistance welding's physical core; pressure runs throughout (clamp — energize — hold), which is why it is called pressure welding. No electrode, no wire — the parent melts itself.

Why the interface, of all places: current enters the stack from one electrode, crosses both sheets and leaves through the other, so the loop carries several resistances in series; only microscopic asperities really touch between the sheets, the current is forced through those points, and contact resistance and current density peak there together. The copper electrodes conduct heat well and are water-cooled, whisking heat away, so the sheet interiors run cooler than the interface — the strongest heat source coincides with the worst heat sink, and the nugget grows from the interface, symmetric and lens-shaped. As it grows, the surrounding metal yields plastically under pressure and forms a ring that confines the liquid; power is cut but pressure stays, the nugget solidifies inside that plastic ring and shrinkage is pressed shut — "hold" is not waiting for cooling, it is forging the solidification shrinkage; the "button" a peel test reveals is exactly the nugget, torn out with a ring of base metal.

#### What it makes
Lap spot welding of thin sheet: automotive bodies (galvanized steel, thousands to tens of thousands of spots per car), appliance shells, cookware, metal furniture, battery tabs (small spot welders). Thickness usually tenths to a few millimeters (don't mismatch sheet thicknesses wildly — the thin one melts before the thick one heats). Efficiency: a spot in under a second; robotic multi-guns (servo guns) run blistering tempos — automation-friendliness is its signature. Quality is "nugget diameter and tensile-shear strength" — the spot is invisible, judged by peel testing (test coupons peeled every shift) and parameter management of force, current, time.

The car body is its biggest stage: floors, side frames, closures, longitudinal beams, seat frames — stamped parts that all rely on it to become a structure.

#### Guns, electrodes and the welding cell
A robotic spot welding system is a gun, a transformer, a controller and a cooling circuit mounted on the robot's sixth axis; guns come as C-type and X-type — the C-type reaches into side-frame apertures, the X-type opens wide for flat laps. Electrode caps are copper alloy (chrome-zirconium copper is common), their tip diameter and face radius set the current density, and water cools them from inside. Actuation is pneumatic or servo: a servo gun programs force, and as the nugget grows it pushes the electrodes slightly apart, so an abnormal displacement curve often shows up before a defect does; caps wear and pick up metal, so they are dressed automatically at a set spot count.

#### Spot layout: pitch, edge distance and shunting
Spots run in rows along the lap flanges of stampings, and the flange must be wide enough for gun access and a complete nugget; pitch and edge distance follow load, sealing and corrosion requirements (tens of millimetres is common in the industry, indicative) — denser is not automatically better. Shunting is spot welding's own loss: a finished spot sits in parallel with the one being made, part of the current shortcuts through earlier spots or fixtures, less crosses the interface and the nugget shrinks; more layers and denser spacing make shunting worse — which is why schedules are tiered by stack-up and why pitch cannot shrink without limit. The welding sequence uses symmetric skip welding, working from the middle outwards so heating and shrinkage distortion cancel each other.

#### The nugget is invisible — parameters ARE the quality
Spot welding's three parameters (current, time, force) couple: big current long time makes an oversized nugget or blows through with expulsion; low force raises contact resistance and spatters, high force lowers resistance and fails to penetrate. Plants lock parameter sets in "weld schedules" paired with peel-test discipline (coupons peeled each shift, nugget diameters measured). Galvanized sheet is harder than bare (zinc's low melting point goes first, the interface state shifts) — parameters need their own tuning. "Parameters + peel tests" instead of "watching the pool" is resistance welding's distinctive quality system.

A schedule is far more than three numbers: current waveform (preheat, weld and temper pulse amplitudes and durations), electrode shape and tip diameter, single versus dual pulse, gun configuration. Galvanized and high-strength steels usually run multi-pulse — the former conditioning the zinc layer and cutting expulsion, the latter giving the heat-affected zone a temper. Parameters drift too: electrode wear, coating, oil and sheet gap, and the shunting that grows as spots accumulate all change the actual heat. Countermeasures are periodic verification (secondary current meter, force gauge), dressing the caps at a set spot count, first-piece and periodic peel tests, and in-process monitoring (dynamic resistance, electrode displacement) — "schedule + peel + monitoring" replaces the fusion welder's "watch the pool".

#### Galvanized and high-strength steel: two real-world problems
Galvanized sheet is the body's corrosion-protection default, and it makes spot welding harder: zinc melts at only a bit over four hundred degrees Celsius (about 419 °C), vaporizes first, and the zinc vapour leaves porosity and carries expulsion out; molten zinc also reacts with the copper electrode to form copper-zinc alloy, sticking to the tip and growing it, which lowers current density and shortens electrode life. The countermeasures are higher current density, shorter weld time, a preheat pulse to condition the zinc layer and more frequent dressing — galvanized and bare steel take two different schedules.

High-strength steel is hard at the heat-affected zone: welding heat tempers the hard martensite back, so the weakest point moves from the nugget into the HAZ; these steels also have a narrow current window — too little and the nugget is undersized, too much and it expels or burns through. The answer is a temper pulse and tighter monitoring; and it is exactly in these joints that laser welding, structural adhesive and riveting compete with spot welding.

#### Typical defects
Virtual welds (cold welds): no nugget or too small — an indentation on the surface but zero strength. Expulsion: current-force mismatch sprays molten metal out (spatter pits). Deep indentation: force too high or time too long, surface dented. Electrode sticking: tip welds to the part (zinc layer), burrs on spots. Cracks and shrinkage: nugget solidification issues. Most spot defects "hide inside" — ultrasonic NDT plus destructive peeling together; that is its quality difficulty.

Reading defects along the parameter-to-defect causal chain is faster: too little current or too much shunting gives a small nugget or a virtual weld; too much current or time gives expulsion, deep indentation, even burn-through; too little force expels and sticks to the electrode, too much force dents deeply without a bigger nugget. When a defect appears, ask first "too little heat or too much?", then check the parameters and the state of the electrodes. Scrap and repair are distinct: a nugget below the experience floor, an interface fracture, or shrinkage cracks linking up mean scrap; light expulsion and indentation can be dressed out; missed and virtual welds are re-welded or supplemented to the repair standard, never patched by grinding.

#### Inspection and failure criteria
The quality metric is nugget diameter and penetration, judged mainly by destructive sampling. A peel test pries the coupon open: the nugget tears out of one sheet as a full "button", meaning the nugget is large enough and the joint is ductile; a flat break along the interface (interface fracture) means the nugget is undersized or the interface brittle, and fails outright. A chisel test drives a chisel into the lap edge to see whether the spot cracks or falls off — quick shop-floor judgement; metallography measures nugget diameter, penetration and the HAZ structure. The usual empirical criterion: nugget diameter no less than four times the thinner sheet's thickness (five in some cases) — industry experience, per the process document.

NDT is harder than for fusion welding: the nugget sits between the sheets, ultrasound needs a dedicated probe and reference blocks, and multiple layers and galvanizing interfere with the signal. Production therefore leans more on in-process monitoring (current, time, electrode displacement and dynamic resistance logged and compared spot by spot) plus first-piece peel and per-shift sampling — reliability is not inspected in, it is guaranteed by schedule and monitoring.

#### Scope: what this card covers
This card covers only two-sided resistance spot welding of steel and galvanized steel thin sheets. Seam welding is its continuous version (roller electrodes, leak-tight seam), projection welding takes its contact from pre-stamped bosses, stud welding swaps the spot for a fastener — each has its own card; aluminium bodies are joined mainly by self-piercing riveting, adhesive bonding and laser welding, because of aluminium's conductivity, oxide film and electrode life. Spot welds are discrete and not leak-tight; sealing belongs to seam welding or sealant.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Spot welding: upper and lower electrodes clamp and carry huge current, the lapped sheets' interface melting into a nugget">
  <rect x="188" y="30" width="24" height="56" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M188 86 L212 86 L200 108 Z" fill="var(--brand)" opacity="0.85"/>
  <rect x="80" y="108" width="240" height="16" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="80" y="124" width="240" height="16" fill="var(--bg-soft)" stroke="var(--border)"/>
  <ellipse cx="200" cy="124" rx="20" ry="12" fill="var(--orange)" opacity="0.9"/>
  <path d="M188 140 L212 140 L200 162 Z" fill="var(--brand)" opacity="0.85"/>
  <rect x="188" y="162" width="24" height="56" rx="3" fill="var(--brand)" opacity="0.85"/>
  <g stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="5 4" fill="none">
    <path d="M200 30 v130"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="222" y="44">Upper electrode</text>
    <text font-size="12" x="60" y="104">Sheet 1</text>
    <text font-size="12" x="60" y="142">Sheet 2 (lapped)</text>
    <text font-size="12" x="252" y="150">Molten nugget</text>
    <text font-size="12" x="222" y="200">Lower electrode</text>
    <text font-size="12" x="23.8" y="221.4">Contact resistance in the current path IS the heat source</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="264" y1="146" x2="222" y2="128"/>
  </g>
</svg>
```

### 一句话
Huge current crosses the lap between two electrodes and resistance heat melts an unseen nugget — thousands of them on a car body.

### 使用场景
**什么时候用**
- Volume spot joining of lapped thin sheet: bodies, appliances, furniture
- Structures spot strength suffices (no sealing demanded)
- Automated high-speed production — robots spot weld extremely fast
- Assemblies located first and welded out later: tack spots after fixturing, then complete the schedule
- Battery tabs and small electronics — a light-duty version of the same principle

**什么时候不用**
- Gas/water-tight demands — spots are discrete; seam welding for seals
- Thick plate or one-offs — force and current demands too big for a single piece
- Cosmetic front faces — indentations and spatter show
- Aluminium primary structure — the oxide film and high conductivity leave too narrow a window; self-piercing riveting or adhesive bonding is the norm
- Direct steel-to-aluminium laps — the interface forms brittle intermetallics, spot welding is unreliable
- Closed cavities the gun cannot reach — stud welding, riveting or adhesive bonding instead

### 主线位置
当前: 1
标题: Spot welding flow
说明: Clamp — energize — hold, a three-beat rhythm

1. Lap and locate —— fixture positions the lap zone
2. Clamp —— electrodes close and press, contact made
3. Energize —— huge current crosses the interface, nugget forms
4. Hold —— power off, pressure held, nugget solidifies
5. Release and check —— electrodes open; coupons peeled per shift

### 容易混淆
- vs **Seam Welding**：spot vs seam — spot welding makes discrete points (locating strength); seam welding's rolling electrodes lay a continuous sealed seam (fuel tanks, vessels); "spots for strength, seams for tightness". The difference is electrode form and sealing.
- vs **Projection Welding**：same resistance heat — projection welding pre-stamps bosses on the part, current concentrating through them (multiple spots at once or special shapes; nut projection welding is an automotive classic); spot welding's interface is made by the electrodes directly. The difference is where the contact comes from.
- vs **Brazing**：parent melts vs filler melts — spot welding's parent itself fuses into a nugget; brazing's parent never melts; spot is strong with low distortion, brazing joins dissimilar metals. The difference is what melts.
- vs **Laser Welding**：discrete spots vs a continuous seam — spot welding builds structure along the lap edge through spot count and layout carrying load; laser fuses the whole lap, stiffer and better sealed, but sensitive to gap and coating and more expensive to install. The difference is joint form and leak-tightness.

### 选择题
Why does a spot-weld shop peel test coupons every shift to measure nugget diameter, instead of trusting visual checks?
- A. Visual inspection gear is too dear
- B. The nugget hides between the sheets — a normal surface indentation says nothing about the internal nugget; virtual welds only show by destruction or ultrasound
- C. Peeling cleans the electrodes incidentally
- D. The standard demands it though it means nothing
答案: B
解析: Spot welding's quality metric (nugget diameter) physically hides in the interface — "the unseen nugget" is exactly resistance welding's quality-management core difficulty, and peeling is the cheap reliable sample; peeling has nothing to do with electrode cleaning (C), and a virtual weld installed on a car is serious — the peel test earns its keep (D wrong).

### 接下来学什么
- [[seam-welding]] —— spot welding's continuous version: seam welding
- [[projection-welding]] —— resistance welding's close relative: contact from pre-stamped bosses
- [[riveting]] —— the mechanical joint that replaces spot welding on aluminium bodies
- [[adhesive-bonding]] —— spot welding's partner: structural adhesive mixed with spots
- [[laser-welding]] —— the modern alternative for continuous sealed seams: laser welding