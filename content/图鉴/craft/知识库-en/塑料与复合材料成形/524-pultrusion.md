## 524. Pultrusion

- id: `pultrusion`
- 主题: `t5`

### 你可能会说

> Fiberglass rods and channel profiles — pulled out continuously.

### 是什么
Pultrusion pulls resin-soaked continuous fiber through a heated die, curing as it goes — the making of fiberglass profiles (rods, channels, I-sections); the composites world's "extrusion line". It ties three things onto one line — continuous fiber, constant section, in-line cure: fiber fully loaded axially, the section fixed by the die hole, length unbounded — the only composites route that discharges continuously like extrusion.

### 别名
Pultrusion molding、Continuous pultrusion、Pulforming (a pulling-plus-forming variant)

### 正文分点
#### Principle
Thousands of continuous fibers are drawn off a creel, bundled parallel and wet out with resin, then fed into a heated steel die — the fiber cures in the die's heat and is pulled out continuously at constant speed by the puller, emerging as cured profile, cut to length. "Pull" is the drive (the puller drags it), "pulsion" the state (sized under compression in the die) — unlike plastics extrusion's "push": resin is pulled out cured, not pushed out molten. Section = die hole shape; length unlimited. Fiber highly oriented (axially), axial strength extreme.

Seen as a line, pultrusion is a head-to-tail continuous flow: the creel pays out roving, a guide comb spreads the fibers parallel with even tension, the bundle soaks in a resin bath (or resin is injected into it in an injection die), a preforming plate gathers the loose bundle into the die-entry shape, the bundle crosses the zone-heated steel die to cure, and the puller draws it out while a flying saw cuts to length. There is no "one piece at a time" concept on the line, only speed, temperature and tension — and that is the fundamental difference from batch composites processes.

#### Resin and fiber: how they are paired
Resin sets temperature resistance, corrosion resistance and the process window; fiber sets strength and stiffness. Unsaturated polyester is cheap and fast-curing, used for building profiles and general industrial parts; vinyl ester resists hydrolysis and corrosion better and is preferred in chemical and marine service; epoxy gives the best mechanics and fatigue life but cures slowly and runs viscous, used for wind-blade pultruded plates and carbon structures; polyurethane cures fast, is tough and shrinks little, lately entering window and PV-frame profiles; phenolic is flame-retardant with low smoke, used in rail and mining. Reinforcement is mainly untwisted continuous roving, with continuous filament mat or chopped strand mat added for transverse strength, plus a polyester surfacing veil outside: it sacrifices a little strength for a smooth surface and resistance to UV and abrasion. Fiber content is the core of the recipe: glass mass fraction is commonly 60%–80% (typical magnitude) — higher means stronger, but harder wet-out, higher pull resistance and a more starved surface.

#### What it makes
Constant-section composite bars: fiberglass pultruded profiles (building grating, cable trays, stair rails), FRP rebar (concrete reinforcement — corrosion-proof steel substitute), utility crossarms, insulating rods, fishing-rod blanks, window profiles (glass-fiber frames), bicycle tubes. High axial strength (continuous fiber through), weak transverse (no cross fiber — some lines add transverse mat to compensate). Precision: stable section (die-set), length free. Volume: continuous lines (kilometers of stock a day) — high-volume standard sections are its economic domain.

The largest use is turning continuous fiber into batch standard parts: building grating, walkway planks, cable trays, handrails, cooling-tower supports (corrosion-proof, insulating, maintenance-free); FRP rebar, anchors and bridge deck panels in bridges and tunnels (steel replacement, salt-fog resistant); utility and telecom insulating poles and crossarms; wind-blade pultruded spar caps (wide unidirectional panels, high fiber content, consistent batches); PV frames and window profiles (glass-reinforced polyurethane, low expansion, thermally insulating). Hollow profiles can be pultruded too — a mandrel occupies the cavity and is withdrawn past the die to give a closed section; more complex sections need combined dies and multi-path preforming, on one condition: the section never changes along the length.

#### Key parameters and typical magnitudes
Industry-common magnitudes to build a sense of scale; for actual values use supplier data and process documents — items marked "indicative" are order-of-magnitude estimates, not acceptance criteria.
- Fiber content: glass mass fraction commonly 60%–80%, volume fraction around 40%–60% (typical magnitude).
- Line speed: on the order of 0.2–1.5 m/min (indicative); polyester and vinyl ester run fast, epoxy and thick-wall parts run slow.
- Die temperature: zone-controlled, commonly 120–180 °C (indicative); entry zone low, exit zone high, set by the resin system.
- Die length: commonly 0.6–1.2 m (indicative); slow-curing resins get a longer die.
- Pull force: no universal value; use the steady value for the same product and settings as baseline, and treat a jump as abnormal (qualitative).

#### Process window: speed–temperature–cure point
Tuning freedom centers on three variables: pull speed, die temperature distribution and resin formulation, which together decide where the cure point sits inside the die. The target is explicit: gelation must land past the middle of the die and before the exit — too early and the bundle hardens at the entry, friction and pull force rocket, the surface tears or even plugs the die; too late and the profile exits without strength, gets drawn thin, the section distorts, and post-cure shrinkage adds cracks and dimensional drift.

Read the cure point from shop-floor signals: pull-force curve (should be steady; a jump means early gelation or scale build-up), exit surface (tacky = undercured, powdery = overheated), dimensions and Barcol hardness (low = not cured through), cut end (whitening or delamination = a cure or wet-out problem). Tuning order is normally the die temperature curve first, then the initiator system, then pull speed as fine trim: temperature sets reaction rate while speed sets residence time — coarse and fine knobs respectively.

Equipment and environment belong to the window too: a preforming plate that transitions too sharply breaks filaments, while one that is too long accumulates resin; uneven tension lets fiber drift and bows the profile; shop temperature shifts resin viscosity and pot life; a resin bath is cheap but smells of styrene, whereas an injection die is closed and suits low-emission systems such as epoxy.

#### The "strong axially, weak transversely" character
All fiber runs along the pull direction — axial tensile strength near the fiber's own limit, but transverse shear and interlayer strength ride on resin (the short board). Design with this character in mind: pultruded parts suit "axial loading" (ties, posts, ribs), not transverse-shear-critical structures (or add cross plies). Anisotropy is composites' universal topic, and pultrusion pushes it to the extreme — "right direction a gem, wrong direction a trap".

In magnitude terms, glass pultruded profiles reach axial tensile strength of hundreds of MPa and axial modulus of about 20–40 GPa (typical magnitude), while transverse tension and interlaminar shear are only a fraction — transverse strength in design is almost always carried by mat, fabric or structural measures. Three countermeasures: keep the load path close to the pull direction (ties, posts, truss chords); add transverse reinforcement where transverse loads land, or switch to a multi-directional lay-up process; design joints for the weak transverse direction, widening edge and end distances at bolt holes, cut-outs and rivet points. The most common failure in practice is choosing from axial data and then using the part in a transverse duty: transverse cracking gets blamed on a material batch when the load direction simply does not match the fiber direction.

#### Typical defects
Surface cracks and white spots: bad cure curve (runaway exotherm in the die), surface cracking or powdery resin. Exposed fiber (starved): resin content low, dry fibrous surface. Bowing: skewed pulling or uneven cure, profile bends. Section drift: die wear or pull-speed fluctuation. Tuning orbits the triple coupling of "pull speed — die temperature — resin formula" — speed and temperature set where the cure point lands; misplace it and surface and strength both lose.

Match defects to process variables and tuning gains direction: surface cracks and white spots point to runaway cure exotherm or release friction (die too hot, speed too slow, high shrinkage); starved patches and exposed fiber point to poor wet-out (high viscosity, uneven tension); internal voids point to entrained air, volatiles or moisture; bowing and twist point to uneven tension, uneven die temperature left-to-right, or skewed pulling; section drift points to die wear, speed fluctuation or undercure; delamination and end cracking point to insufficient transverse strength, cutting shock or post-cure stress. Defects rarely come alone — one setting often produces two or three at once, so read pull force and temperature curves first, then the defect.

#### Quality inspection and failure criteria
Pultrusion is continuous production, so quality control mainly lives on the line: log pull speed, zone die temperatures, pull force, resin temperature and formula batches — parameter drift usually shows up before defects do. On the first piece and after die changes, inspect section dimensions, appearance, Barcol hardness, fiber content (burn-off) and short-beam shear or axial tension; sample at frequency in production, and add boiled or humid-aged strength retention for corrosion and outdoor service. Internal voids, delamination and fiber-orientation anomalies go to ultrasonic testing (see [[ultrasonic-testing]]), and mechanical properties follow [[mechanical-testing]]. Failure criteria fall into three groups: dimensions or appearance out of tolerance, mechanical properties below the standard or allowable value, and retention below target after durability testing; limits follow the product standard and technical agreement.

#### Boundary: what this card covers
This card covers pultrusion's principle, formulation, process window, defects and inspection criteria only. Plastics extrusion for contrast is [[extrusion]]; revolved-body winding is [[filament-winding]]; batch curing in autoclave and vacuum bag belongs to [[autoclave]] and [[vacuum-bagging]]; hand lay-up, RTM and vacuum infusion belong to [[hand-layup]], [[rtm]] and [[vacuum-infusion]]; SMC compression molding belongs to [[smc-molding]]; ultrasonic and mechanical testing belong to [[ultrasonic-testing]] and [[mechanical-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Pultrusion: continuous fiber tows are wet out with resin and fed through a heated die, curing as they are pulled out continuously as constant-section profile">
  <g stroke="var(--brand)" stroke-width="1.6">
    <line x1="46" y1="88" x2="130" y2="100"/><line x1="46" y1="100" x2="130" y2="106"/><line x1="46" y1="112" x2="130" y2="112"/><line x1="46" y1="124" x2="130" y2="118"/><line x1="46" y1="136" x2="130" y2="124"/>
  </g>
  <rect x="130" y="92" width="34" height="40" rx="3" fill="var(--orange)" opacity="0.8"/>
  <rect x="164" y="88" width="70" height="48" rx="3" fill="var(--gray-4)" opacity="0.45"/>
  <rect x="234" y="102" width="120" height="20" fill="var(--orange)" opacity="0.85"/>
  <path d="M356 92 h20 M364 84 l13 8 -13 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="34" y="76">Continuous fiber</text>
    <text font-size="12" x="122" y="90">Resin wet-out</text>
    <text font-size="12" x="156" y="150">Heated die (cures in passing)</text>
    <text font-size="12" x="252" y="94">Profile pulled out</text>
    <text font-size="12" x="60" y="221.4">Axial fiber full: strong lengthwise, weak across</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="182" y1="156" x2="198" y2="138"/>
  </g>
</svg>
```

### 一句话
Soaked fiber passes a heated die, curing as it is pulled — the composites world's "extrusion line", axial strength fully loaded. Axially it is home ground; transverse loading and varying sections are its boundary.

### 使用场景
**什么时候用**
- Volume constant-section composite bars: grating, trays, rails, FRP rebar
- Long bars in corrosive service (chemical, marine — composites replacing steel/aluminum)
- Insulating parts (glass-epoxy pultrusion's insulation)
- Batch output of wide unidirectional panels such as wind-blade spar caps and PV module frames (pultruded-plate variants)
- Long-exposure infrastructure members: bridge deck panels, anchors, walkway planks, cooling-tower supports

**什么时候不用**
- Variable sections or revolved bodies — pultrusion only makes constant straight stock
- Transverse-shear-critical parts — the anisotropy short board
- Small batches — line investment and commissioning cost too much
- Complex parts needing multi-directional lay-up or a large transverse-reinforcement share — go to lay-up, winding or RTM
- Functional parts with precision mating or sealing faces — exit accuracy is not enough and secondary machining cuts fiber

### 主线位置
当前: 1
标题: Pultrusion flow
说明: Creel — wet out — die cure — pull and cut

1. Creel off —— continuous fibers drawn parallel
2. Wet and bundle —— resin tank soaks, preformer bundles
3. Die cure —— sized and cured in the heated die
4. Continuous pull —— the puller draws at constant speed
5. Cut to length —— cut on demand, inspect and stock

### 容易混淆
- vs **Plastics Extrusion**：pull vs push — pultrusion "pulls" (the puller drags, curing in the die); plastics extrusion "pushes" (the screw pumps melt); composites vs plastics, curing vs melting — two separate logics. The difference is material and drive.
- vs **Filament Winding**：straight bars vs revolved bodies — pultrusion makes straight profiles (axial fiber full); winding makes revolved pressure parts (angles adjustable); "straight bars pull, round bottles wind". The difference is output geometry.
- vs **Pultruded plate**：profile vs panel — pultruded wide flat panel is pultrusion's variant (wind-blade pultruded plate is the star — mass wide unidirectional panel). The difference is section form.
- vs **Metal Drawing**：same "pull", opposite mechanism — metal drawing thins and stretches a bar by plastic deformation, with no resin and no cure; pultrusion fixes a fiber bundle into a section by resin cure — the fiber is never thinned, the section is set rather than reduced.

### 选择题
FRP rebar for concrete reinforcement is almost always pultruded. Which advantage ties directly to "continuous axial fiber"?
- A. Pultrusion can make any section
- B. Continuous axial fiber lets FRP rebar's tensile strength work at full along the load direction (the bar's axis) — exactly right to replace steel in concrete's axial tension
- C. Pultrusion needs no resin
- D. Pultrusion is slow and careful
答案: B
解析: Rebar inside concrete mainly takes axial tension — pultrusion's "axial fiber fully loaded" matches that load pattern, with corrosion resistance thrown in free; sections are die-limited (A), resin is mandatory (C), and pultrusion is a fast process (D backwards).

### 接下来学什么
- [[filament-winding]] —— the revolved contrast: winding
- [[autoclave]] —— composites forming's closing entry: the autoclave
