## 302. Milling

- id: `milling`
- 主题: `t3`

### 你可能会说

> Impeller blades milled on five axes — shaped in one setup.

### 是什么
Milling removes material pass by pass with a rotating multi-tooth cutter against a feeding workpiece — the mainstay of faces, slots, curved surfaces and cavities; the machining center (CNC mill) is the modern shop's core machine. The main motion sits in the tool and the feed in the work — the reverse of turning, so its shape domain is "everything that does not revolve": faces, steps, slots, cavities and free-form surfaces; all the blocky work a lathe cannot do comes to the mill.

### 别名
Milling operations、Milling machine work、CNC machining (colloquially mixed with turning)

### 正文分点
#### Principle
The cutter is "a rotating body studded with teeth", each tooth taking its cut — the work feeds and the shape follows. Climb milling (cutting speed with the feed) cuts thick-to-thin, better surface, longer tool life — CNC milling's default; conventional milling (against) rubs and squeezes, for old machines with backlash. Multi-tooth interrupted cutting is milling's character: efficient, but each tooth takes an impact, loads are cyclical, and chatter and deflection are its standing topics.

Chip thickness varies through the cut: each tooth cuts from zero to maximum with an impact at entry and exit, so feed per tooth fz describes the state better than feed per revolution. Teeth count z, spindle speed n and feed rate vf relate as vf=fz·z·n — at the same vf more teeth mean a lighter load per tooth and a finer surface. That is why milling parameter tables are always built around the per-tooth feed.

#### What it makes
Faces (face milling), steps and slots (end mills, keyseat cutters), contoured surfaces (ball nose, three to five axes), pockets (plunging and ramping), drilling and tapping (machining centers auto-change tools, many ops per setup), gear forms and thread milling. Sizes from millimeter die cores to meter-long beds. Precision: ordinary mills at tenths of a millimeter, CNC finish at hundredths, five-axis die work to mirror. "One setup, all done" is the machining center's value — complex parts (housings, dies, structurals) transform in efficiency.

The machining center buys more than one setup: its tool changer runs milling, drilling, tapping and boring in one machine, concentrating operations and wiping out repeated fixturing error; mill-turn and five-axis bring non-revolved features on a revolved part into the same program. In volume, dies and small-to-medium structural parts are the sweet spot, while single-operation mass production still goes to dedicated machines.

#### The five-axis vs three-axis divide
Three-axis (X/Y/Z linear) suits face work; sides and deep cavities need refixturing. Five axes (plus two rotary) keep the tool at the best angle always — impellers, blades and integral structures are barely possible otherwise (or demand heavy dedicated fixtures). Multi-axis brings "one setup" to complex parts at the price of CAM complexity and dearer machines. Pick axes by geometry and volume: flat work, three axes suffice; impellers and blades demand five.

Between three and five axes sits 3+2 (positioned five-axis): lock the rotary axes at an angle and program as three axes — the fit for multi-face parts and housing hole patterns; true simultaneous five-axis motion is for blades, impellers and complex cavities where the tool axis must change continuously. Ask first whether the tool axis must move continuously, then weigh volume against CAM cost.

#### Cutter types and tool materials
Milling cutters split by job: face mills (large diameter, many teeth, fast on faces), end mills (periphery and end both cut — slots, steps and profiling), ball nose (curved-surface finishing, a smaller radius reaching deeper), bull nose (the ball/flat compromise, rough and finish on dies), keyseat and T-slot cutters (special forms). The material spectrum mirrors lathe tools: HSS for form cutters and slow small lots; coated carbide is the workhorse, and solid carbide end mills are stiff enough for high speed with light depths; ceramic and CBN handle hard milling; diamond coating cuts graphite and composites — graphite dust conducts, so use dedicated extraction and explosion protection. Holder accuracy decides whether every tooth loads evenly; shrink-fit and hydraulic holders typically run out 0.005–0.01 mm.

#### Cutting parameters and feed per tooth
Milling has a four-part parameter set: spindle speed n, feed rate vf (derived from feed per tooth fz), axial depth ap and radial width ae. Roughing has two schools — deep ap with light ae concentrates wear at the bottom edge, light ap with wide ae spreads it along the periphery; modern high-speed machines lean on big ap with small ae in trochoidal paths so heat leaves with the chips.

Order of magnitude (steel, coated carbide end mill, typical): a D10 cutter roughs at ap 1–3 mm, ae 2–5 mm, fz 0.03–0.08 mm/z, vc 80–150 m/min; finishing at ap 0.2–0.5 mm, ae 0.1–0.3 mm, fz 0.01–0.03 mm/z, vc 150–250 m/min. With no confidence, start from the cutter catalog and trim by sound, chip colour and spindle power.

#### Climb, conventional and cutting force
Climb milling cuts thick-to-thin with a gentle entry, but the feed runs with the cutting force — an old machine with backlash will grab, so backlash machines use conventional milling while ball-screw CNC defaults to climb. Cutting force splits into tangential, radial and axial components: the radial component bends the tool and causes deflection, the axial one pulls a helical cutter up or pushes it down, worst at long overhang. Keep overhang within about 4× diameter (rule of thumb, varies with cutter and material) — shorter is always better.

#### Workholding, datums and fixtures
Workholding uses six-point location: a vise for regular parts, clamps for big ones, a vacuum chuck for thin plates, dedicated fixtures for irregular shapes. Datum consistency is the core — design, process and setting datums should coincide; rough from the blank, finish from a machined face, and face the datum true before flipping. Control vise clamping force; fill thin walls with low-melt alloy or wax, or clamp lightly in several stages; press clamps where stiffness is real, or you will chase the program for a part you crushed.

#### CNC programming, CAM and tool setting
Manual programming suits simple contours and hole patterns (G-code canned cycles); complex surfaces need CAM — path strategy (trochoidal, helical, constant-Z, parallel), entry and exit moves and rest-material cleanup all drive efficiency and surface. Setting the work coordinate system is first-piece quality's key: an edge finder or tool setter for X/Y, a tool-length setter for Z; after a tool change the length offset must be updated. Dry run and single-block trial cuts before going live are standard — a crash costs far more than a few slow minutes.

#### Cooling, chip evacuation and tool wear
Chip evacuation is harder in milling than in turning: the deeper the cavity, the more chips get recut, solved with high-pressure through-coolant, air blast or flood flushing; deep pockets use helical ramping and dynamic milling to throw chips clear. Watch three wear signs: the flank wear land, edge chipping, coating spall. Milling is interrupted cutting, so chipping usually arrives before smooth wear, more so with aggressive parameters or hard spots in the blank. Check holder runout regularly — excess runout overloads individual teeth and shortens life fast.

#### Typical defects
Deflection and taper: long tool overhang, cutting force pushing the tool aside — walls wider at top. Chatter: cyclic force waves, scaly or wavy surfaces. Over-cut and under-cut: CAM errors or wrong radius compensation. Witness marks: inconsistent datums between setups, seams misaligned. Chipped edges: interrupted impact or poor chip evacuation. Troubleshoot program and compensation first, then clamping rigidity, then tool wear.

Two more to recognise: deflection taper and barrelling — long overhang, thin walls or high radial force make the wall drift with depth; thermal growth and machine geometry error — size walks in one direction over a run. On the surface, chatter (frequency tied to spindle speed) and witness marks (inconsistent datums between setups). Fix the order: program and offset → fixture and datum → tool overhang and wear → machine geometry and thermal state.

#### Precision, inspection and batch control
Precision layers (industry convention, typical): ordinary milling IT10–IT11, Ra 3.2–6.3 μm; CNC finish milling IT8–IT9, Ra 1.6–3.2 μm; precision machining centers IT7 and around Ra 0.8 μm, with tighter work and mirror finishes going to grinding. Inspect form and position on a CMM (position, profile), size with calipers and micrometers, surface with a roughness tester; first-piece full inspection and SPC on size trends in volume. Five-axis work also verifies contour error along the tool axis, judged with a ballbar or a test piece for the machine's dynamic accuracy.

#### Boundaries: how far this card goes
This card covers milling's tooling, parameters, workholding, programming, defects and precision control. Hole making belongs to [[drilling]], precision hole patterns to [[boring]], fine hole finishing to [[reaming]]; revolved parts to [[turning]]; hardened faces and fine finish to [[grinding]]; thread milling versus tapping to [[tapping-and-threading]]; wire and sinker EDM to [[wire-edm]], [[edm-sinking]]; form and position measurement to [[cmm-measurement]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Milling: the rotating multi-tooth cutter passes over the feeding work, removing material into a face or slot">
  <rect x="90" y="142" width="220" height="46" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="176" y="56" width="42" height="70" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M176 126 l7 8 7 -8 7 8 7 -8 7 8 7 -8" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <rect x="176" y="126" width="42" height="16" fill="var(--surface)" stroke="var(--border)"/>
  <path d="M138 134 A30 30 0 0 1 156 128" fill="none" stroke="var(--gray-4)" stroke-width="2"/>
  <path d="M262 160 h36 M288 152 l11 8 -11 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <path d="M228 118 q14 8 8 24" fill="none" stroke="var(--gray-4)" stroke-width="2"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="228" y="52">Cutter (multi-tooth)</text>
    <text font-size="12" x="292" y="144">Work feeds →</text>
    <text font-size="12" x="150" y="176">Milled face</text>
    <text font-size="12" x="252" y="128">Chips</text>
    <text font-size="12" x="70" y="208">Each edge cuts once; one pass makes a face</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="252" y1="58" x2="224" y2="70"/>
    <line x1="168" y1="176" x2="176" y2="146"/>
  </g>
</svg>
```

### 一句话
The multi-tooth cutter spins and cuts, the work feeds — faces, slots and curves all its business; the machining center is its modern form.

### 使用场景
**什么时候用**
- Milling faces, slots, cavities and complex curves: housings, dies, structurals
- Multi-operation per setup (mill + drill + tap) — the machining center's strength
- Flexible one-offs (CNC programs are the process) through medium-volume die production
- Complex structural parts (impellers, blades, integral frames) formed in one setup on five-axis or mill-turn
- Rough and finish machining of die cavities, electrodes and thin-wall structures

**什么时候不用**
- Pure revolved parts — turning is faster and truer
- Huge volumes of simple contours — stamping or die casting forms them in one shot
- Hardened steel finishing (ordinary tools) — grinding or hard milling (special tools)

### 主线位置
当前: 1
标题: Milling flow
说明: The machining center's typical cycle

1. Clamp and set —— vise or clamps, work coordinate system set
2. Rough —— deep cuts clear stock, uniform finish allowance left
3. Semi-finish and finish —— new tools, higher speeds, size and surface held
4. Drill and tap —— tool change: centers, threads, bores
5. Inspect —— CMM or calipers accept size and form

### 容易混淆
- vs **Turning**：the main motion — milling spins the tool and feeds the work (faces, slots, curves); turning spins the work and travels the tool (revolved parts); "turn the round, mill the flat" is the shop's shorthand. The difference is what rotates and the shape domain.
- vs **Grinding**：interrupted teeth vs micro-grains — milling is efficient through rough and medium; grinding wins precision for the final pass; hardened faces and mirror finishes go grinding. The difference is removal method and precision tier.
- vs **Drilling**：drilling is milling's subset on holes — a machining center drills by changing tools, but pure drilling's efficiency (chip evacuation, guidance) trails a dedicated machine; volume hole patterns go to drill presses or gun drilling. The difference is process focus.

### 选择题
Five-axis machining centers cost far more than three-axis. Which parts "deserve five axes"?
- A. Flat simple parts
- B. Complex curved surfaces (impellers, blades, die faces) — multi-face machining in one setup avoids re-fixturing datum errors
- C. Parts that only need holes
- D. Everything — five axes are universal
答案: B
解析: Five axes buy one-setup forming of complex geometry plus tool-axis optimization — impellers and blades are beyond three axes or cost heavy fixtures; flat parts run fine on three (A), hole-only work needs no interpolation (C), "universal" is a myth — return on investment decides (D wrong).

### 接下来学什么
- [[drilling]] —— the milling family's hole mainstay
- [[boring]] —— the precision route for hole patterns
- [[grinding]] —— milling's precision cleanup: grinding
