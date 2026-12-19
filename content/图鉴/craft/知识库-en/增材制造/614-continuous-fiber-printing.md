## 614. Continuous Fiber Reinforced 3D Printing

- id: `continuous-fiber-printing`
- 主题: `t6`

### 你可能会说

> The printed part needs real strength — lay the fiber along the load.

### 是什么
Continuous fiber reinforced printing lays continuous carbon/glass fiber tows into a plastic matrix as layers are printed, creating genuine structural strength — the "structural-parts patch" for ordinary 3D printing.

It is not a question of swapping in another plastic: it moves composite laminate design into layer-by-layer deposition — where the fiber sits, which way it points and whether it stays continuous decide directly whether the part can serve as a structural part.

### 别名
Continuous fiber 3D printing、CFRT printing (continuous fiber reinforced thermoplastic)、Fiber-reinforced FDM、3D printing

### 正文分点
#### Principle
Ordinary FDM uses chopped-fiber-filled filament (fibers cut to micron scale — limited reinforcement); continuous fiber printing instead feeds a whole continuous fiber tow (carbon, glass, aramid) through the print head where it soaks in resin and is "laid" into each layer along load paths — the fiber is never cut and runs continuously through the part. The head is a dual-nozzle structure: one extrudes the matrix plastic (nylon etc.), one lays the continuous fiber; fiber direction follows the slicing program (laid along the main load direction). "Continuous fiber + steerable direction" upgrades "printing plastic" into "printing composite structures".

The equipment chain is "matrix filament + fiber spool + dual nozzles": one nozzle extrudes the thermoplastic matrix FDM-style, the other heats the fiber tow and presses it into the freshly laid matrix layer. The tow is either impregnated by molten matrix inside the print head (in-line impregnation) or pre-impregnated (prepreg route); thermoplastic melt is highly viscous (orders of magnitude above thermoset resin, indicative), so impregnating a multi-strand tow in-line is hard and voids easily remain inside the tow — impregnation capability is the core metric of these machines.

Where the strength comes from: load passes from matrix into fiber by interfacial shear, then the fiber carries the tension. If a chopped fiber is shorter than the "critical length", it fails the interface in shear and pulls out whole before ever reaching its own strength — the critical length for carbon fiber in a thermoplastic matrix is often on the order of a few tenths of a millimeter (indicative), which is exactly the scale of common chopped fibers, so reinforcement stays limited; a continuous fiber's length is the whole path, far above the critical length, so its tensile strength is actually usable. The price is directionality: fiber is strong only along the direction it is laid, transverse and interlayer strength still come from the matrix, and it can only turn within its own layer — the mechanical character is "strong in-plane, weak transverse, weak between layers".

#### What it makes
Structural replacement: metal-part substitution checks (brackets and fixtures losing weight and machining), drone arms and frames, custom jigs and fixtures (carbon-printed pieces at aluminum-grade strength), sporting-goods prototypes. Strength: along the continuous fiber path, strength and specific stiffness far exceed ordinary FDM (differences of tens of times are possible) — "where the fiber goes, strength goes"; design must plan fiber paths like laminate design. Limits: fiber paths are constrained by printing (no over-bending), interlayers remain the weakness, and cost is high (dedicated machines plus fiber feedstock).

Typical parts are "weight-reduction substitutes for metal parts": drone arms and frames, robot end effectors and grippers, prosthetics and orthoses — their common ground is a relatively single load direction, small batches and custom shapes, which is exactly what "designable paths plus no mold" delivers. In the EV industry the more common uses are production-line jigs, battery-pack handling fixtures and metal-substitution samples for design verification, while production structural parts still have to pass material qualification. Performance must be recorded per direction: specific strength and specific stiffness along the fiber can reach several to tens of times those of ordinary FDM parts (indicative, depending on fiber type, volume fraction and path), comparable to aluminum alloy; transverse and interlayer values may be only a fraction of that.

#### "Fiber path design" is its design methodology
The core of conventional composites processes (winding, lay-up) is laminate design; continuous fiber printing brings that mindset into additive: fiber along the main load direction, hole reinforcement (rings around bolt holes), rib routing along load lines — the slicer must support fiber-path editing. "You print the path, not the shape" is this process's design view: the same part with different fiber paths differs in strength by multiples.

In practice it is four steps: first load analysis (FEA or hand-calculating principal stress directions) to find the main load direction and the stress concentrations at holes and fillets; then path planning — straight runs along the main tensile direction, loops around holes, ribs along load lines; then "anchoring" — both path ends must land in areas with enough matrix coverage, since fiber ends that hang in space or sit at an edge cannot carry load; finally check symmetry, because asymmetric fiber layers top and bottom make thin-walled parts warp after cooling. The slicer turns these constraints into software: common fill patterns are concentric (loop after loop along the contour), isotropic (crossing directions) and directional (fixed angle); the constraints are just as hard — a minimum bend radius, and no crossing or overlap within a layer.

#### Key parameters and typical magnitudes
Scale and content: matrix layer height is commonly on the order of 0.1–0.2 mm, fiber layer thickness is usually in the same band as the matrix layer or slightly thicker (indicative), and a flattened fiber tow is often around 1 mm wide; the fiber volume fraction of a whole part commonly falls in the mid-teens to low thirties percent (indicative). Tensile strength along the fiber can reach the hundreds of MPa and modulus the tens of GPa (indicative); compressive strength is limited by fiber microbuckling and is usually lower than tensile.

Thermal and moisture behavior: carbon fiber's axial CTE is near zero or even slightly negative, while a nylon matrix sits at tens to over a hundred ×10⁻⁶/°C (indicative), so on cooling the matrix wants to shrink and the fiber will not allow it — warping and residual stress come from there; nylon absorbs moisture, growing in size and dropping in strength, so both spools and filament must be kept dry.

#### Process window and how to use it
Equipment and materials: industrial continuous fiber printers are mostly dual-nozzle, with a heated bed, fiber tension control and break detection; matrices are commonly nylon, chopped-carbon-filled nylon and high-temperature matrices such as PEEK/PEI; fibers are commonly carbon (highest strength and stiffness, most expensive), glass (cheaper, tougher, one strength tier lower) and aramid (impact and cut resistant) — selection starts from service temperature, main load direction and environment.

Slicing starts with the print orientation so the main load falls in the XY plane; then fiber layer count and placement, more layers where loads are higher; then concentric rings, minimum bend radius and anchor length. Lay-down speed must be synchronized with fiber feed: too fast breaks the tow, too slow piles up wrinkles. In post-processing carbon fiber is abrasive, so drilling and milling use carbide tools and low feed; threads use heat-set brass inserts or embedded inserts.

#### Typical defects
Poor fiber impregnation: weak tow-matrix bonding, pull-out failure (smooth, resin-free fibers on the fracture face) — impregnation quality is the machine's core metric. Delamination: the Z-direction weakness persists (print orientation management). Path drift: print speed mismatched with fiber feed, fiber wanders off the planned path. Resin-rich zones: fiber-to-matrix ratio out of balance. Inspection relies on "fracture observation + mechanical testing" — continuity and impregnation are the two headline metrics.

These defects each have a cause: poor impregnation comes from high melt viscosity; delamination from low interlayer temperature, insufficient compaction or contaminated interfaces; path drift from tension fluctuation and feed/nozzle desynchronization. Fiber breakage is the most common stop cause — a damp spool, burrs along the guide path or too tight a bend radius will all break the tow, and printing on after a break leaves that stretch as an un-reinforced "empty lay". Look at the fracture: a tensile fracture should show a mix of fiber breakage and matrix tearing; a smooth, whole-tow pull-out means an impregnation or interface problem; for batch parts, use metallographic sections or CT samples to check fiber volume fraction and porosity, plus mechanical sampling.

#### Failure criteria and retest
Engineering judgement follows "load direction + failure mode": overload along the fiber is tensile fiber fracture; transverse loading gives matrix cracking and fiber-matrix debonding; interlayer loading gives delamination (Z is weakest); compression gives fiber microbuckling; under long-term load the thermoplastic matrix creeps. The criterion must be written as "direction + load + allowed deformation or residual strength", not a single strength number. Retest first checks the print log and appearance, then dimensions and CT, and finally mechanics; small parts with out-of-spec delamination or porosity are scrapped and reprinted, while structural parts are evaluated, thickened or re-pathed and reprinted for verification.

#### Boundary
Boundary: this card covers only the forming mechanism, path design, parameter window and defect criteria of continuous fiber reinforced printing. Chopped-fiber filament and ordinary FDM belong to [[fdm]]; multi-material and multi-nozzle switching belong to [[multi-material-printing]]; autoclave, vacuum bagging and prepreg lay-up belong to [[autoclave]], [[vacuum-bagging]]; constant-section continuous fiber belongs to [[pultrusion]] and bodies of revolution to [[filament-winding]]; metal powder beds and wire-arc additive belong to [[slm]] and [[waam]]; machining and assembly joints to [[milling]], [[tapping-and-threading]], [[threaded-fasteners]]; NDT and mechanical testing to [[ndt-overview]], [[industrial-ct]], [[mechanical-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Continuous fiber printing: the head feeds thermoplastic filament and a continuous fiber tow together, the fiber embedding along print paths to give structural strength">
  <rect x="196" y="28" width="40" height="36" rx="3" fill="var(--gray-4)" opacity="0.5"/>
  <rect x="104" y="132" width="190" height="52" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g stroke="var(--gray-4)" stroke-width="1.2"><path d="M104 150 h190 M104 168 h190"/></g>
  <path d="M118 142 h160" stroke="var(--orange)" stroke-width="3.4"/>
  <path d="M118 160 q44 10 88 0 q44 -10 88 0" fill="none" stroke="var(--orange)" stroke-width="3.4"/>
  <path d="M116 96 L216 130" stroke="var(--brand)" stroke-width="2.2"/>
  <path d="M116 96 h-18 M104 88 l-12 8 12 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="244" y="44">Dual-channel head</text>
    <text font-size="12" x="60" y="86">Continuous fiber →</text>
    <text font-size="12" x="120" y="196">Fiber embeds along the path</text>
    <text font-size="12" x="60" y="221.4">Fiber path = load design: strength follows paths</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="248" y1="40" x2="240" y2="48"/>
    <line x1="88" y1="92" x2="112" y2="96"/>
  </g>
</svg>
```

### 一句话
Continuous fiber lays into plastic layers along the print path — ordinary 3D printing gains the "structural parts" plate it was missing.

What it buys is not precision but "direction-controllable structural strength"; the barrier is equipment, feedstock and path design.

### 使用场景
**什么时候用**
- Lightweight structural parts replacing metal or aluminum (fixtures, brackets, arms)
- Custom structural parts with a clear main load direction
- Small and medium batches of composite structures (no molds)
- Lightweight parts with a single dominant load direction, such as drone arms and robot end effectors
- Weight-reduction verification for metal-to-composite substitution (print first to validate load paths)
- Lightweight substitutes for production jigs and battery-pack handling fixtures

**什么时候不用**
- Multi-directional complex loads — path design is constrained
- Mass production — compression molding of composites wins on cost
- High-temperature environments — the matrix is still thermoplastic
- Parts under repeated impact or needing isotropic toughness — transverse and interlayer directions are the weak point
- High-precision mating and sealing surfaces formed directly — leave stock and machine after printing

### 主线位置
当前: 1
标题: Continuous fiber printing flow
说明: Matrix and fiber printed in dual channels

1. Model and path design —— define fiber paths and hole reinforcement
2. Slice and layer —— allocate matrix layers and fiber layers
3. Dual-channel print —— plastic and continuous fiber deposited together
4. Post-process —— remove supports, machine interfaces
5. Inspect —— fracture-face and load testing

### 容易混淆
- vs **Chopped-fiber FDM**：continuous vs chopped — chopped-fiber filament reinforces only modestly (slightly isotropic); continuous fiber fully provisions along paths (structure-grade strength); "prototypes chopped, structures continuous". The difference is fiber form and strength magnitude.
- vs **Autoclave composites**：printing vs lay-up — continuous fiber printing needs no mold and is fast per piece (but the precision/performance ceiling sits below prepreg); autoclave is the performance benchmark (but tooling and equipment are heavy); "printing is fast, the autoclave is extreme". The difference is performance tier and volume mode.
- vs **Pultrusion**：straight-continuous vs path-continuous — pultruded fibers run straight through (constant-section rods); printed fibers bend along paths (complex shapes); "straight rods pull, shaped parts print". The difference is geometric freedom.
- vs **Filament Winding**：body of revolution vs non-axisymmetric part — winding wraps continuous fiber around a mandrel (tension-controlled, high fiber content), while printing lays fiber on a plane and stacks layers (no mandrel, free shape); "wind the round, print the odd". The difference is geometric freedom and fiber tension control.

### 选择题
"Where the fiber goes, strength goes" — what does this demand of the designer in continuous fiber 3D printing?
- A. More fiber is always better
- B. Design fiber paths from load analysis — lay fiber along principal stress directions, ring-reinforce around holes, treating every part like a laminate design
- C. Fill every layer with fiber
- D. Distribute fiber direction randomly
答案: B
解析: Continuous fiber printing brings "laminate design" into additive — load analysis decides fiber paths, and paths decide strength distribution; blanket filling or random distribution is wasteful and inefficient (A, C, D) — this is composites design's universal methodology.

### 接下来学什么
- [[multi-material-printing]] —— another dimension of additive: multi-material printing
- [[fdm]] —— the base process: FDM
- [[autoclave]] —— the performance benchmark for composites: autoclave curing
- [[pultrusion]] —— constant-section continuous fiber: pultrusion
- [[filament-winding]] —— continuous fiber for bodies of revolution: filament winding
