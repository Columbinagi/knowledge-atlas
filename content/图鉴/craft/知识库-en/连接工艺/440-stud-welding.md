## 440. Stud Welding

- id: `stud-welding`
- 主题: `t4`

### 你可能会说

> Thousands of shear studs on the deck — one pull of the trigger each.

### 是什么
Stud welding draws an arc or discharges a capacitor to melt the stud's end against the parent, then forges it in — one trigger pull per stud at second-class tempo, the mass fastening of structural shear studs and thin-sheet fixings. It swaps drill-tap-bolt for a single fusion weld: the joint is permanent, the backside usually shows no protrusion, and quality is guaranteed by machine parameters rather than the welder's hand.

### 别名
Shear stud welding (the steelwork name)、Stud planting、Arc stud welding、Capacitor discharge stud welding (CD, the storage variant)、Short-cycle stud welding (gas-shielded variant without ferrules)、Shear connector welding (the composite-deck usage name)

### 正文分点
#### Principle
The stud sits in a dedicated gun aimed at the parent; first "lift and strike" — the stud lifts a short stroke, striking an arc between its end and the parent, both faces melting pools; at the set time the stud is pressed in by spring or solenoid, the pool solidifying into a fusion ring around the stud's root — the "arc — melt — forge" trio, all automatic in the gun; the operator only locates and pulls the trigger. The joint is essentially fusion welding (not mechanical screwing); strength rides the fusion ring's completeness, so the joint is permanent.

The arc burns inside the small chamber the ferrule encloses: the stud's end melts into liquid metal and the arc pressure blows a shallow crater (the pool) into the parent; when the timer ends, the spring drives the stud down, squeezing the surplus liquid out to the root and turning it up along the ferrule's inner wall as a flash collar. What stays between the stud end and the parent solidifies into the fusion ring — the joint's real weld and its weakest section, where stress concentrates, which is exactly why the bend test is aimed at it.

Forging is not pressing a solid stud into the pool: the plunge stroke must match the melt volume so the end truly sinks into liquid metal. Too shallow and an unfused interface is trapped between end and parent; too deep and the pool is squeezed empty, thinning the ring. The machine locks lift height, time, current and forging into one interlocked parameter set — a miniature manual weld lasting about a hundred milliseconds.

#### Two schools: arc and capacitor discharge
Arc stud welding draws from an arc power source, arc duration tenths of a second to a second — big energy, big studs: floor-deck shear studs and boiler membrane-wall pins, usually with ferrules shielding the pool. Capacitor discharge (CD) dumps stored charge in milliseconds — minimal heat input, almost no distortion or backside mark, dedicated to thin sheet and small diameters: automotive body fixings, electrical cabinets, appliance panels. Selection logic: "thick and big draws an arc, thin and small discharges", with clear boundaries in equipment, cost and plate range.

Between the two sits a middle option: short-cycle (SC) stud welding compresses the weld time to tens of milliseconds and drops the ferrule for shielding gas (or a self-shielded stud), with lower heat input than regular arc and a larger diameter range than CD — suited to thin-walled parts and places a ferrule cannot reach; the price is dedicated equipment and studs and a narrower parameter window. Selection asks four questions: stud diameter, parent thickness (thin sheet that fears burn-through goes CD), whether the ferrule fits, and whether the visible face must stay unmarked.

#### Key parameters and process window
The parameters are one interlocked set: welding current, weld time, lift height and forging stroke, overlaid with ferrule (or shielding gas), stud protrusion and surface condition. Typical magnitudes, for memory: an M13 stud runs hundreds of amps for a few tenths of a second; M19–M22 runs over a thousand amps for about a second; CD discharges in milliseconds (order-of-magnitude figures, varying with equipment and stud size, subject to procedure qualification).

Each parameter maps to a failure channel: too little current or time leaves shallow penetration and a narrow ring — lack of fusion; too much current or time brings spatter, burn-through and stud necking. Lift height sets arc length: too high and the arc wanders, prone to arc blow; too low and it shorts as soon as it strikes. Forging shapes the flash — thick on one side, thin on the other means the gun is tilted or the forge off-centre.

The window is also bounded by parent and position: arc stud welding wants parent thickness roughly no less than a third of the stud diameter (empirical magnitude, subject to procedure qualification), or thin sheet burns through and should switch to CD. Zinc coating, oil and moisture breed porosity and spatter — clean the surface and dry the ferrules before welding. Flat position is the steadiest; vertical and overhead need special guns and ferrules, and CD is far more position-tolerant.

#### Metallurgy and joint form
Stud welding is small-pool, fast-freeze fusion: the pool is only a few to a dozen cubic millimetres, surrounded by thick, fast-conducting parent while the ferrule traps heat at the root, so cooling is quick — the ring solidifies as fine-grained cast structure with a narrow heat-affected zone. That is the metallurgical reason it distorts little and works on thin sheet.

Fast cooling has a price: with high carbon equivalent, thick plate or humid conditions, hardened HAZ structure plus diffusible hydrogen raises cold-cracking risk, so preheat or hydrogen control per procedure qualification is needed. Dissimilar materials can be joined by CD's low heat input, but the interface forms intermetallic compounds whose strength and corrosion resistance must be qualified separately. Shear studs mainly carry transverse shear and uplift moment: force passes from the shank through the ring into the parent, so ring area and penetration are the load-bearing section.

#### What it makes
Fastening one end of studs, shear connectors, anchors, insulation pins and pins to structures: composite floor decks' shear connectors (stud welding is steel construction's standard step), hull insulation fixing, grounding terminals, curtain-wall anchors, body and appliance locating bosses. It replaces "drill — tap — bolt" — at volume the tempo is fast, the backside unmarked (CD), consistency machine-guaranteed rather than welder-dependent.

Composite decks are the biggest user: profiled steel sheet laid on steel beams, studs fired through the sheet into the beam (with special ferrules) to tie the concrete slab and the beam into a composite section; bridges, boiler membrane walls and curtain walls use it for anchors and pins. On the automotive side CD welds harness clips, grounding posts and trim mounts — no mark on the thin visible face.

#### Typical defects
Broken or missing fusion ring: insufficient energy, short time or dirty surfaces — the root's ring never forms (bend tests snap it open to see). Tilted or off-position studs: shifted magnetic base, unvertical gun. Burned-through thin sheet: arc welding applied past its range (switch to CD). Asymmetric flash: forging force or lift mis-set, the ring thick one side thin the other. Porosity: damp ferrules or shield failure. Trade sampling: bend plus torque.

Two more are easy to miss: stud necking — the length below the neck visibly shrinks because melt volume was excessive and part of the shank burned away; ferrule lock-on — a damp ferrule or the wrong ferrule size leaves it stuck after cooling. Read defects in order: energy first, then position and surface state, then ferrule and gun.

#### Quality inspection and failure criteria
After welding, look first: the ring continuous all round, flash even and symmetric, no porosity or cracks, stud square to the parent; then check post-weld length — the before/after length difference of a batch reflects melt and forging; too short means burned away, too long means not pressed home, the fastest in-line criterion (tolerances per the process document). Destructive sampling per the acceptance code: bend about thirty degrees to test ring continuity — a fracture at the ring means lack of fusion or slag; torque on threaded studs, pull tests on insulation pins and anchors.

Scrap and repair are kept distinct: lack of fusion, cracks, burn-through and a missing ring are rejects; after removal, grind clean and weld a new stud, with repair parameters per the repair procedure and the repaired item re-inspected. Sampling rates and acceptance for shear studs follow the steel-structure acceptance code and design documents; boilers and pressure vessels follow their own welding procedures. The quality logic mirrors resistance welding: the process is locked by the machine, the result assured by first-piece and sampling checks.

#### Boundary: what this card covers
This card covers only the principle, parameters, defects and inspection of arc and capacitor-discharge stud welding on steel parents. Stud layout and composite-beam shear design belong to structural design; welding power sources and arc physics to [[smaw]] and [[mig-mag-welding]]; one-shot multi-spot welding of preformed bosses to [[projection-welding]]; removable fastening to [[threaded-fasteners]]; post-weld non-destructive methods to [[ndt-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Stud welding: the gun lifts the stud and strikes an arc, both faces melting, then forges it in — a fusion ring forming around the root">
  <rect x="60" y="160" width="280" height="30" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="176" y="18" width="48" height="34" rx="6" fill="var(--gray-4)" opacity="0.5"/>
  <rect x="186" y="52" width="28" height="70" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M186 122 h28 l-4 10 h-20 Z" fill="var(--brand)" opacity="0.85"/>
  <path d="M192 132 h16 v16 h-16 Z" fill="var(--orange)" opacity="0.7"/>
  <path d="M178 130 q22 -12 44 0" fill="none" stroke="var(--orange)" stroke-width="2.4" stroke-dasharray="5 4"/>
  <ellipse cx="200" cy="160" rx="26" ry="7" fill="var(--orange)" opacity="0.85"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="236" y="36">Gun (lifts and strikes)</text>
    <text font-size="12" x="240" y="100">Stud (end melting)</text>
    <text font-size="12" x="64" y="140">Arc gap</text>
    <text font-size="12" x="252" y="188">Fusion ring all round</text>
    <text font-size="12" x="60" y="221.4">Bend ~30° to check the ring: straighten or replace</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="254" y1="32" x2="226" y2="44"/>
    <line x1="88" y1="136" x2="174" y2="132"/>
  </g>
</svg>
```

### 一句话
The arc melts the stud's end and the gun forges it in — one pull per stud, seconds each, and the fusion ring decides the outcome: the shear-stud production line.

### 使用场景
**什么时候用**
- Volume shear studs on composite floor decks (hundreds to thousands a panel, fired through profiled sheet)
- Anchors, pins and insulation pins on bridges, towers and boiler membrane walls
- Volume fixings and grounding posts on thin sheet (CD — fast, mark-free, low distortion)
- Harness clips and trim mounts on automotive bodies and appliances
- Replacing drill-tap-bolt on assembly lines for tempo and consistency

**什么时候不用**
- Removable joints — threaded fastening
- A handful of one-off studs — drilling and tapping or a welded plate is easier
- Fatigue-critical primary joints — the fusion ring cannot carry them
- Thin sheet with only arc equipment — it burns through; switch to CD or riveting
- Unweldable parents such as high-carbon steel or cast iron — riveting, adhesive bonding or projection welding
- Closed cavities or awkward positions without a dedicated gun — access fails; use a welded plate or riveting

### 主线位置
当前: 1
标题: Stud welding flow
说明: Arc — melt — forge; one trigger per stud

1. Surface prep —— degrease and derust the parent, clean the stud's end
2. Chuck and locate —— stud into the gun, ferrule or magnetic base locates
3. Arc and melt —— lift and strike, faces melt into pools
4. Forge in —— the stud presses home, the root rings solid
5. Clean and inspect —— ferrule off, check the ring, bend/torque sampling

### 容易混淆
- vs **Projection Welding**：different heat source and object — projection is resistance welding, heating pre-made bosses' contact resistance, welding collared nuts and studs; stud welding melts the end directly by arc or discharge. The difference is heat mechanism and part class.
- vs **Threaded Fastening**：permanent vs removable — stud welding fuses the fastener dead to the parent; threads preload and come apart. The difference is joint nature: one rides a fusion ring, the other preload and friction.
- vs **Stick Welding**：automation level — stick builds the weld manually point by point; stud welding's gun runs the whole cycle, quality independent of craft. The difference is process control and tempo.
- vs **Friction Welding**：solid state against fusion — friction welding heats the interface by friction into the plastic state and forges it, with no liquid phase at all; stud welding must melt the end liquid and freeze a fusion ring. The difference is bonding mechanism and HAZ form.

### 选择题
Why does the trade stud-weld hundreds of shear studs on a floor deck rather than stick-weld each one?
- A. Stud welding needs no power
- B. The dedicated gun automates arc, melt and forge — seconds per stud, ring consistency machine-guaranteed; the volume scenario hits exactly
- C. Stick welding cannot weld pin shapes
- D. Stud-welded joints are far stronger than stick welds
答案: B
解析: Hundreds at a stretch test tempo and consistency — stud welding hands the cycle to the machine, one stud a second with a stable ring; it still needs an arc power source (A wrong), stick can weld studs just slowly and unstably (C wrong), and joint strength differs by no order of magnitude (D wrong). On site the studs also fire through profiled sheet into the beam, and the dedicated ferrule and gun handle strike, shielding and forming in one go — stick welding in that crevice is slow and hard to keep consistent.

### 接下来学什么
- [[projection-welding]] —— the resistance-welding relative for volume fasteners: projection welding
- [[threaded-fasteners]] —— the removable counterpoint: threaded fastening
- [[friction-welding]] —— a close relative that also ends in a forge, but in the solid state: friction welding
- [[ndt-overview]] —— how to check after welding: non-destructive testing overview
