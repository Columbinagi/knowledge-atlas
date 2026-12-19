## 300. Turning

- id: `turning`
- 主题: `t3`

### 你可能会说

> This shaft's outer diameter — spin it on the lathe and take it cut by cut.

### 是什么
Turning rotates the workpiece while a tool feeds axially or radially, removing material — the mainstay of revolved surfaces; shafts, discs, sleeves, threads and faces all come from the lathe. The work carries the main motion and the tool only traverses, so the shape domain is naturally the surface of revolution about the axis; one setup and one pass can take an OD to size.

### 别名
Turning operations、Lathe work、Rotary cutting (an old name)

### 正文分点
#### Principle
The workpiece spins in the spindle (the main motion), the tool feeds along the ways (the feed motion), and the tip shaves off excess layer by layer. Rotation + feed defines turning's shape domain: every surface of revolution about the axis — ODs, bores, faces, cones, threads, formed profiles (form tools or copy attachments). Efficiency and precision come from the rigid rotating system: spindle runout, toolpost stiffness and tailstock support jointly set quality — why "the lathe is the mother of machine tools": its precision system is the reference for all others.

The tip path is a helix — one feed per revolution. Theoretical roughness follows h≈f²/(8rε) (illustrative): f=0.2 mm/r and rε=0.8 mm give h≈6 μm. The lead angle sets the cut's cross-section — a 90° lead cuts thick narrow chips and keeps thrust low, the slender-shaft choice; a 45° lead spreads heat better but pushes the work harder.

#### What it makes
Rough and finish machining of revolved parts: shafts (stepped, plain, screw blanks), discs (flanges, gear blanks), sleeves (bushings, cylinders), cones and spheres, internal and external threads, parting and grooving. Size range enormous: watch parts at tenths of a millimeter to ten-plus-meter heavy shafts. Precision: ordinary lathes at hundredths of a millimeter, precision lathes to microns; roughness in the micron-Ra class, finish turning approaching mirror. "Turn first, grind second" is the standard route — turning sets geometry and size, grinding collects precision and finish.

A C-axis and live tooling let a CNC lathe mill flats and drill radial holes, removing the second setup; roughing clears stock and finishing collects size, leaving a few hundredths to a few tenths (typical order) for grinding. Housing bores that cannot be spun go to [[boring]], [[drilling]] and machining centers.

#### The tool and the cutting trio
Turning quality orbits three: cutting speed (how fast it spins), feed (how fast it travels), depth (how deep it cuts). Carbide and coated tools make high-speed steel cutting routine; tool geometry (rake, relief, lead angles) sets cutting force and chip form. Chip breaking (chips must not run as dangerous ribbons) rides the insert's chipbreaker — reading insert wear and chip shape is the turner's daily lesson.

Order-of-magnitude numbers (coated carbide, typical): roughing steel takes depth 1–5 mm, feed 0.2–0.8 mm/r, speed 100–200 m/min; finishing 0.1–0.5 mm, 0.05–0.2 mm/r, 200–350 m/min. Convert with vc=πdn/1000 — at the same vc a larger diameter turns slower. Materials differ by an order of magnitude: aluminium 300–1000 m/min and up, cast iron 80–200, stainless and titanium 30–120, superalloys 20–40.

#### Tool materials and grade systems
Lathe tool materials run a ductile-to-hard spectrum: HSS for complex form tools and slow small lots; coated carbide is the workhorse, indexable inserts changing fast and consistently; cermet and ceramic take heat but hate shock; CBN cuts hardened steel; PCD and diamond cut aluminium and copper but never iron-family metals. Pick by material family first — ISO 513 splits P steel, M stainless, K cast iron, N non-ferrous, S superalloys and titanium, H hardened, and the insert-box code is the selection map; then match chipbreaker and nose radius (0.2–1.2 mm common, small radii suit slender work). Keep tool overhang within about 1.5× the shank height.

#### Chips, built-up edge and chipbreaking
Chips are the cutting-state gauge: silver curls mean conservative parameters; blue-bright chips mean a hot zone and fast wear; broken chips read cast iron; long ribbons are the dangerous case, solved by chipbreaker geometry, a changed path or program chip-breaking. Built-up edge is the low-speed ductile problem: welded metal on the tip makes size wander and tears the surface when it sheds — leave that window by going mid-to-high speed, or very low with heavy cooling, and keep a clean final pass for finishing.

#### Cutting heat and cooling
Cutting heat concentrates in a short contact zone at the tip and most of it leaves with the chips (typical 60–80%, varying with parameters and material); the rest enters work, tool and coolant. The work grows as it heats: a φ100 mm steel part up 40 K expands radially about 11×10⁻⁶×100×40≈0.044 mm (computed, illustrative) — half a common finish tolerance, the origin of "measures good, cools oversize".

Cooling comes in three tiers: flood is commonest; high-pressure through-tool coolant reaches behind the tip for deep holes and tough materials; minimum-quantity lubrication and dry cutting suit cast iron and some aluminium. Fluids split into emulsion, semi-synthetic and neat oil; magnesium must avoid water-based fluid — chips react with water releasing hydrogen, an explosion risk (qualitative, follow the safety rules).

#### Tool wear and life
Wear has four typical modes: flank wear (VB, the usual criterion), cratering, notch wear, and chipping or coating spall. A classic ISO 3685 blunt criterion is an average flank wear VB=0.3 mm (the standard text and shop documents govern). Life tracks speed strongly: Taylor's vc·T^n=C, with n roughly 0.2–0.3 for carbide on steel (typical order, illustrative) — a 20% speed rise can halve life. Shops change tools by time, by count or by condition (spindle power, size trend); waiting for a visible chip is too late.

#### Workholding and truing
Workholding options each fit somewhere: a three-jaw chuck self-centres with repeat location typically 0.02–0.05 mm (varying with chuck condition) for batch discs and sleeves; a four-jaw independent chuck handles eccentric or irregular parts; a collet runs true for small-diameter finishing; centres with a driving dog give long shafts a common datum; a steady or follow rest supports slender work; a mandrel locates on the bore to turn thin-wall sleeve ODs without crushing. The rules are datum consistency and one setup — never split a feature across two operations, every reclamp adds locating error. Release and lightly reclamp thin walls before finishing, and dial them in before cutting.

#### Slender shafts, thin walls and deep holes
Slender shafts (length-to-diameter above roughly 10) are a stiffness problem: thrust deflects the work, cutting it barrel-shaped with chatter. The fix is a package — a follow rest travelling with the tool, a spring-loaded tailstock centre absorbing thermal growth, a 90° lead angle holding thrust down, reverse feed pulling the work straight, and generous coolant; drop one part and the result fades. Thin-wall sleeves fail at clamping: axial clamping, split bushes and liquid-plastic centring help, or rough, release, stress-relieve and finish.

#### Threading and formed surfaces
Threading makes feed a fixed parameter — it must equal the pitch, one pitch per revolution. Metric threads have a 60° flank angle and their size and tolerance follow the GB/T 192–197 series; cut in repeated passes with flank or modified-flank infeed to balance the load, index multi-start threads, and grind the profile true and mount it square to the axis. Formed surfaces come from form tools (simple profiles, small lots), copy attachments (volume) or CNC interpolation; small standard threads in volume go to [[tapping-and-threading]], chipless to [[thread-rolling]].

#### Typical defects
Oversize: tip wear drifts the diameter (ODs growing batch by batch) — offsets correct it in production. Chatter marks: insufficient workpiece or tool stiffness, regular ripples on the surface. Taper error: spindle-to-ways misalignment or long overhang letting the tool deflect. Built-up edge and tearing: low-speed cutting of ductile material welds a burr to the tip, marring the surface. Sort defects into "size, geometry, surface" first, then trace to tooling, stiffness or parameters.

Two more slip past easily: deflection taper and barrelling — long overhang plus thin walls make size drift along the axis and get blamed on the ways; thermal drift — size walks one way over dozens of parts and shrinks back after a stop. Fix the inspection order: program and offsets → setup and truing → tool wear and overhang → machine accuracy and thermal state.

#### Precision, inspection and batch control
Precision layers by process route (industry convention, typical order): rough turning IT11–IT13, Ra 6.3–12.5 μm; semi-finish IT8–IT10, Ra 3.2–6.3 μm; finish IT7–IT8, Ra 1.6–3.2 μm (high-speed finishing near 0.8); IT5–IT6 and Ra 0.1–0.8 μm need grinding and lapping, grind stock usually 0.2–0.4 mm. Inspect with the right tools: micrometer on ODs, plug or bore gauges in holes, dial indicator for runout, roughness tester on surfaces; first-piece full inspection plus lot sampling, and SPC on key sizes. Settle thermal-state measurement to the standard temperature before judging.

#### Boundaries: how far this card goes
This card covers turning's principle, parameters, tooling, workholding, defects and precision control. Holes belong to [[drilling]] and [[boring]], fine holes to [[reaming]]; faces, slots and curves to [[milling]]; hardened surfaces and fine finish to [[grinding]]; planing and slotting history to [[planing-and-slotting]]; deburring to [[deburring]], roughness acceptance to [[roughness-measurement]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Turning: the chuck spins the work, the tool feeds axially removing material into a revolved surface, chips curling off">
  <circle cx="122" cy="112" r="46" fill="var(--gray-4)" opacity="0.45"/>
  <rect x="122" y="104" width="150" height="16" fill="var(--orange)" opacity="0.75"/>
  <rect x="252" y="140" width="22" height="40" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M252 134 l10 -14 10 14 Z" fill="var(--brand)" opacity="0.85"/>
  <path d="M268 118 q12 -10 4 -22" fill="none" stroke="var(--gray-4)" stroke-width="2"/>
  <path d="M100 76 A44 44 0 0 1 152 74" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M152 74 l-9 1 M152 74 l-2 9" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="60" y="52">Chuck (spins)</text>
    <text font-size="12" x="152" y="92">Workpiece spins</text>
    <text font-size="12" x="278" y="152">Tool feeds →</text>
    <text font-size="12" x="284" y="96">Chips</text>
    <text font-size="12" x="30.4" y="204">Spin and feed — shafts, discs, sleeves, threads: one cut</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="120" y1="48" x2="134" y2="60"/>
    <line x1="292" y1="100" x2="278" y2="110"/>
  </g>
</svg>
```

### 一句话
The work spins, the tool feeds — revolved surfaces cut a pass at a time, and the chips are the ledger of material gone.

### 使用场景
**什么时候用**
- One-stop turning, boring, drilling, grooving and threading of revolved parts
- One-offs to volume — CNC lathes flex small batches, cam lathes fly at volume
- Rough and finish before grinding (leaving grind stock)
- Shaft end faces, centre holes and shoulders in one clamping, datum kept

**什么时候不用**
- Non-revolved shapes — housing faces go to milling
- Very hard materials (hardened steel finish-machined directly) — grinding or hard turning (special tools)
- Complex multi-face parts — mill-turn or machining centers

### 主线位置
当前: 1
标题: Turning flow
说明: Setting up true is everything's precondition

1. Clamp and true —— three-jaw chuck or centers, dial it in
2. Set the tool —— tip datum and offsets set
3. Rough —— deep cuts clear stock fast, finish allowance left
4. Finish —— light cuts high RPM, size and surface held
5. Inspect and swap —— measure diameter and surface, adjust offsets or unload

### 容易混淆
- vs **Milling**：who spins — turning spins the work while the tool travels straight (revolved parts); milling spins the tool while the work feeds (faces, slots, curves); shafts go lathe, housings go mill — the machine shop's most basic split. The difference is which rotates and the shape domain.
- vs **Boring**：turning can bore (work spins, tool feeds an inner circle); boring specializes in large precise bores (spindle or tool feeds); housing bores must be bored (the work cannot spin), revolved bores turn directly. The difference is whether the work spins and the bore range.
- vs **Grinding**：cutting vs abrading — turning removes fast with a single-point tool (rough/medium); grinding collects precision with micro-grains (finish); hardened steel cannot be conventionally turned — it grinds. The difference is removal method and precision tier.

### 选择题
A batch of turned shafts runs progressively oversize toward the end of the lot. The likeliest cause?
- A. The bar stock got thicker
- B. The tip wears shorter, the real depth of cut shrinks and the diameter grows — add an offset
- C. The machine heating up drops the spindle
- D. The coolant ran out
答案: B
解析: Tip wear shrinks the effective depth of cut, and the diameter grows by "what you don't cut you keep" — batch production manages this drift with offsets (or auto compensation), turning's classic dimensional drift; bar-size variation is another class of problem (A), and thermal growth or coolant loss matter but with different signatures (C, D).

### 接下来学什么
- [[milling]] —— turning's mirror twin: milling
- [[boring]] —— turning's hole branch: boring
- [[grinding]] —— turning's precision cleanup: grinding
