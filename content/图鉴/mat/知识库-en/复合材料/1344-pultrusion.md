## 1344. Pultruded Composite Profile

- id: `pultrusion`
- 主题: `t5`
- 分类: `c20`

### 是什么
Pultrusion is a composite product made by pulling continuous fiber (glass, carbon or hybrid) through a resin bath, then into a heated die to cure and shape, pulled continuously by a haul-off and cut to length. "Pull glass into shape like extruding noodles" — noodles are pushed, it is pulled: the haul-off drags the fiber forward, and the die only sets the cross-section and heats it to cure. Its defining feature is highly oriented fiber along the length: axial tensile strength and modulus are high, transverse and interlaminar performance weak; the cross-section is set by the die — round rod, square tube, angle, I-beam, grating all work — and length is theoretically unlimited, so unidirectional strength and volume production come together. Common matrices are unsaturated polyester, vinyl ester and epoxy, chosen by corrosion, temperature and strength requirements.

### 别名
Pultruded glass fiber reinforced polymer, pultruded profile (glass/carbon)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Pultrusion schematic: fiber bundle passes through a resin bath into a heated die, then a haul-off pulls a continuous profile out to length; fiber is highly aligned with the axis so axial strength is high while transverse strength is weak, and spar caps, grating and cable strength members all come off this line"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Pultrusion: pulling glass into profiles</text><line x1="24" y1="60" x2="66" y2="64" stroke="var(--brand)" stroke-width="1.2"/><line x1="24" y1="75" x2="66" y2="75" stroke="var(--brand)" stroke-width="1.2"/><line x1="24" y1="90" x2="66" y2="86" stroke="var(--brand)" stroke-width="1.2"/><rect x="70" y="48" width="54" height="54" fill="var(--bg-soft)" stroke="var(--border)"/><text x="97" y="118" text-anchor="middle" font-size="12" fill="var(--text-3)">Resin bath</text><line x1="128" y1="75" x2="138" y2="75" stroke="var(--border)" stroke-width="1.5"/><path d="M138 75 l-8 -4 v8 z" fill="var(--border)"/><rect x="142" y="60" width="70" height="30" fill="var(--surface)" stroke="var(--border)"/><text x="177" y="118" text-anchor="middle" font-size="12" fill="var(--text-3)">Heated die</text><line x1="216" y1="75" x2="226" y2="75" stroke="var(--border)" stroke-width="1.5"/><path d="M226 75 l-8 -4 v8 z" fill="var(--border)"/><rect x="230" y="66" width="130" height="18" fill="var(--brand)"/><text x="295" y="118" text-anchor="middle" font-size="12" fill="var(--text-3)">Continuous profile</text><line x1="60" y1="142" x2="156" y2="142" stroke="var(--brand)" stroke-width="2.5"/><path d="M160 142 l-9 -4 v8 z" fill="var(--brand)"/><text x="110" y="136" text-anchor="middle" font-size="12" fill="var(--text-2)">Strong axial</text><line x1="182" y1="132" x2="182" y2="152" stroke="var(--border)" stroke-width="2"/><path d="M182 156 l-4 -8 h8 z" fill="var(--border)"/><text x="200" y="148" font-size="12" fill="var(--text-3)">Weak lateral</text><text x="200" y="172" text-anchor="middle" font-size="12" fill="var(--text-3)">One setup, all-day run — spar caps · grating · cable core</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Unidirectional — long parts with clear load direction</text></svg>
```

### 一句话
Fiber bundle through resin, through a heated die, pulled continuously — one setup, all-day run profiles with axial strength a notch above laminated plate; the price is weak transverse performance, so it only serves long parts with a clear load direction.

### 演示注解
Figure note: left to right is one line — fiber bundle, resin bath, heated die, then the pulled brand-colored bar; the long and short arrows below are what unidirectional to the extreme means.

### 正文分点
#### Continuous production logic
Fiber bundles are drawn through a resin bath to wet out, into a heated die to cure, then pulled continuously and cut — one setup, all-day run; wind turbine spar caps, optical cable strength members and grating treads all come off this line. The economics come from continuity: the die stays hot and the pull never stops, output is set by line speed, and die and energy cost per meter of profile is low — exactly why it can compete on price with steel and aluminum profiles. The process window centers on a few points: fiber tension must be even or fiber distribution across the section is uneven; wet-out must be thorough or dry fiber leaves voids and scattered strength; die temperature is staged, gel at the entrance and cure at the exit, and a mismatch between pull speed and temperature gives furry surfaces or uncured cores.

#### Unidirectional performance taken to the extreme
Fiber is highly aligned with the axis — axial strength a notch above laminated plate; the price is weak transverse performance, so parts with a clear load direction are its battlefield. Why stronger than laminate: a laminate is laid up in multiple directions, each ply sharing load for the others, so the fiber fraction along the main load direction is diluted; in a pultrusion almost all fiber points axially, and at the same fiber volume fraction the axial strength and modulus are maxed out. The cost is structural — there is almost no transverse fiber reinforcement, only resin and the interface, so transverse tension, interlaminar shear and stress concentration at holes are weak spots. The engineering answer is to keep load on the axis: rods, beams and grating load bars are designed for unidirectional stress; where transverse load or holes are unavoidable, locally reinforce the connection zone or switch to layup or winding.

#### Glass pultrusion and carbon pultrusion
Glass pultrusion is cheap and plenty (grating, profiles, electrical insulation parts); carbon pultrusion makes wind spar caps and high-strength rods — pick the fiber by load and budget. Glass pultrusion is the market mainstay: cheap raw material, mature process, corrosion resistance, electrical insulation, density about a quarter of steel, widely used in chemical platform grating, cable trays, cooling tower structure, guardrail and building profiles. Carbon pultrusion costs an order of magnitude more but has far higher modulus and strength, mainly where weight saving or stiffness decides the outcome — wind blade spar caps, bridge strengthening plates, high-strength rods. The two fibers can also be mixed: carbon on the side that needs stiffness, glass elsewhere, trading cost against performance.

#### Connections and secondary processing
A pultrusion is a long straight part, and real structures always need splicing and holes — the step where trouble most easily appears. Drilling cuts the axial fiber, so stress concentration at the hole edge is high: drill per the process procedure, avoid delamination and burrs, and add a bushing or wider edge distance for load-bearing holes. There are three main connection methods: bolted, removable but needing preload and edge distance control; bonded, with even load distribution but where surface preparation and adhesive thickness decide strength and temperature resistance is limited by the adhesive; and hybrid connections using both. Transversely loaded joints need special care — transverse strength is only a small fraction of axial, and bolt bearing and splitting often happen before the axial break.

### 使用场景
**When to use**

- Wind blade spar caps, structural grating and profiles, optical cable strength members, sucker rods
- Chemical and offshore platform grating, guardrail, walkway — corrosion resistance, coating-free maintenance
- Electrical and telecom insulating structural parts, cable trays — insulation plus light weight

**When not to use**

- Multi-axial structural parts — unidirectional orientation is weak transversely; choose laminate or weave
- Small batches of odd shapes — the pultrusion die is expensive and not worth opening
- Joint zones needing large openings or transverse load — transverse strength is weak, needs local reinforcement or a process change
- Precision parts with tight appearance and tolerance — it is a constant-section continuous part; complex shapes need secondary machining

### 容易混淆
- vs **cfrp laminate plate**：Orientation and process split — laminate is laid in multiple directions with balanced load, pultrusion is unidirectional extreme and continuous; planar structures by layup, long parts by pultrusion.
- vs **smc**：Continuous versus chopped — SMC with short glass is compression molded into three-dimensional small parts, pultrusion makes long straight continuous-fiber parts; process and performance class both differ.
- vs **Filament winding**：Both are continuous-fiber processes — winding lays fiber around a body of revolution, can do multi-angle and closed shells, with pipes and pressure vessels as typical parts; pultrusion can only make constant-section long straight parts. Shells of revolution versus long profiles.

### 选择题
Wind blade spar caps use carbon pultruded plate rather than laminate plate; the decisive consideration is?
- A. Pultruded plate is lighter
- B. Laminate cannot carry load
- C. Pultruded plate is cheaper
- D. Spar load runs almost entirely along the blade span — pultrusion's unidirectional extreme plus continuous production (tens-of-meters spar) satisfies both

答案: D

解析: The spar is a long part in bending — a single, clear load direction, exactly the home field of unidirectional pultrusion; only pultrusion can produce tens of meters continuously, and the multi-axial performance of layup goes unused.

### 接下来学什么
- [[wind-blade]] —— the full-machine application of pultruded spar caps
- [[cfrp]] —— the contrast of the layup route

### 来源
- Continuous pulling process and unidirectional orientation are the common pultrusion industry stance (as of 2026-10)
