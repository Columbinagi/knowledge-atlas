## 802. PCB Fabrication

- id: `pcb-fabrication`
- 主题: `t8`

### 你可能会说

> How does the stackup drawing in the design tool become a real green board?

### 是什么
PCB fabrication (which turns copper foil and dielectric into a multilayer interconnect substrate per the designed stackup and artwork, using etching, lamination, plating, drilling and surface finish) is the "foundation production line" of electronic parts. It solves this problem: routes and vias in the design must become a precise copper network, and substrate quality (impedance, hole copper, surface flatness, insulation reliability) directly decides every later assembly step and all electrical behavior. It does not design circuits — it only turns the design into a real object that can be soldered, can conduct and can endure, so its process capability in turn bounds the minimum line width, minimum hole size and layer count a design may use.

### 别名
PCB fabrication、PCB manufacturing、Printed-circuit-board manufacturing、Substrate production、Multilayer lamination、Blank-board fabrication

### 正文分点
#### Principle
The core process chain: inner-layer imaging (photoresist + etching forms copper routes) → lamination (prepreg bonds the layers) → drilling (mechanical/laser) → hole metallization (plating makes the barrel conductive — the via's life) → outer-layer imaging → surface finish (HASL/ENIG/OSP) → forming and testing (flying probe or test fixture checks opens and shorts). Impedance control is the core process capability for high-speed boards (see [[signal-integrity]]).

The order is not a flow preference but a physical constraint: artwork must be made on flat copper, lamination must follow completed artwork, holes must be drilled through in one pass after lamination, and metallization must be plated while the hole wall is fresh. The chain therefore behaves as "precision stacks layer by layer, defects amplify layer by layer" — inner-layer line width, lamination registration and drill position each drift a little, and the end result is an insufficient annular ring or out-of-tolerance impedance.

#### Stackup and materials
The stackup is the "drawing of the drawing": copper foil thickness (1 oz ≈ 35 µm, 2 oz ≈ 70 µm, typical magnitude, per the stackup table), dielectric, layer count and layer order together decide impedance, thickness and thermal behavior. FR-4-class laminates have a dielectric constant of about 4.2–4.6 and a loss tangent of about 0.02, typical magnitude; high-speed boards move to low-loss laminates whose dielectric constant can be 3.3–3.8 (typical magnitude, per the laminate datasheet).

CTE mismatch is the root of hole reliability: FR-4 expands by ten-odd ppm/°C in-plane, while in the Z axis above the glass-transition temperature it can reach tens of ppm/°C (typical magnitude); in thermal cycling copper and resin expand out of step and the hole wall carries shear. The first stackup discipline is symmetry — copper weight, dielectric thickness and layer order symmetric about the center — otherwise lamination leaves unbalanced internal stress and the board warps (layout belongs to [[pcb-layout-emc]]).

#### Imaging and lamination
Inner-layer imaging is subtractive: copper-clad → resist lamination → exposure → develop → etch → strip. Accuracy is the stack of exposure registration, resist resolution and etch undercut; thicker copper undercuts more, so lines get thinner and the cross-section trapezoidal. Common line/space capability starts at the 100 µm magnitude and advanced fabs reach 50 µm (typical magnitude, per the fab capability sheet).

Lamination bonds core and prepreg under temperature and pressure: the prepreg flows, fills the gaps and then cures. Too little pressure leaves resin voids and delamination; too much thins the dielectric and moves impedance; registration relies on inner-layer targets and X-ray drilling, with common alignment tolerance in the tens of µm (typical magnitude).

#### Drilling and hole metallization
Drilling opens the path between layers: mechanical drills commonly start at 0.2–0.3 mm; the higher the aspect ratio, the harder it is to plate uniformly, with common fab capability around 8:1 (typical magnitude, per the fab capability sheet). Drill wear roughens the wall and smears resin over the inner-layer copper, so desmear is required before plating; laser microvias can reach 0.1 mm.

Hole metallization starts with electroless copper and continues with electroplating. Hole copper thickness is the first variable of via life — the industry commonly requires an average of 20–25 µm (typical magnitude, per the customer specification); poor plating throwing power makes the barrel thin and the surface thick, and bubbles or contamination create plating voids. The barrel corner is a stress concentration, voids grow from it into an open — which is how "cross-section finds copper voids, open after thermal cycling" happens.

#### Surface finish and solderability
Bare copper oxidizes, so a surface finish is plated or coated over the pads: HASL (cheap, solderable, poor flatness), ENIG (flat, long shelf life, suited to fine pitch and press-fit, with black-pad risk), OSP (low cost, flat, short shelf life, protection degrades after multiple reflows), immersion tin and silver (flat; tin whiskers and silver migration must be assessed). Selection depends on pad density, storage and reflow count, reliability and cost.

Selection also needs shelf-life management: the ENIG gold layer is very thin (commonly 0.05–0.1 µm, typical magnitude), the nickel underneath is what actually takes part in soldering, and nickel quality decides joint strength.

#### Key parameters and process window
Common magnitudes (typical magnitude or industry convention, per the stackup table, fab capability sheet and customer specification): copper foil 1 oz ≈ 35 µm, 2 oz ≈ 70 µm; impedance control commonly ±10%, tight links ±5%; hole copper average 20–25 µm; board thickness tolerance commonly ±10%; warpage commonly ≤0.5%–0.75%. These are review anchors.

DFM translates these anchors into fab capability: minimum line width and spacing, minimum hole size and annular ring, hole-to-line and hole-to-hole spacing, solder-mask bridge width, panel border, impedance layers and reference planes. Beyond-capability work is not impossible, but it trades yield and cost — and you must ask whether the capability sheet is routine capability or sample capability.

#### Special requirements for automotive electronics
The divide between automotive and consumer boards is environment and life: wide temperature, thermal cycling, vibration, damp-heat bias and salt spray all demand more stable laminates, plating and solder mask. The means are high-glass-transition-temperature laminates, thicker hole copper, larger annular rings, CAF-resistant (conductive anodic filament) base material and tighter ionic cleanliness; on the assembly side, conformal coating ([[conformal-coating]]) and press-fit ([[press-fit-and-tht]]) add requirements on the surface finish.

Automotive electronics also demands traceability and consistency: lot, board number, date code and process parameters must be traceable ([[traceability-mes]]); incoming material is sampled by lot and suppliers are audited ([[incoming-quality]]); changing the laminate, finish or fab must be re-qualified. On high-layer-count boards such as domain controllers, more layers and denser holes concentrate CAF and hole-copper risk, so acceptance is stricter than for general boards.

#### What it does
Materializes the design artwork into an interconnect substrate; provides the capability the "design rules" allow (minimum line width, minimum hole size, layer count — the factory-side counterpart of DFM rules); substrate-level quality assurance (open/short test, impedance sampling, cross-sectioning and reliability testing). One level up, PCB fabrication is the "incoming and substrate" stage of electronics manufacturing (see [[pcba-flow]]): output quality decides placement yield and first-pass test yield, and lead time plus panelization decide the pace of the whole ramp (see [[npi-ramp]]).

#### Key metrics or failure modes
Four anchors: impedance tolerance (the core high-speed metric — within ±10% is a common target), hole copper thickness (via reliability), board warpage (the source of placement accuracy and joint stress), and surface-finish solderability (shelf time and oxidation). Typical failure scenes: "a via opens after temperature cycling" — thin hole copper or plating voids, located by cross-sectioning; "measured impedance deviates" — dielectric-thickness tolerance out of control.

Three more high-frequency failures: delamination and resin voids — moisture, contamination or a lamination profile out of control; CAF failure — copper filaments short between holes under damp-heat bias; black pad and brittle joints — corroded ENIG nickel with appearance passing while strength collapses. Never judge by electrical test alone: a board that passes open/short may still ship with thin hole copper, small annular rings or hidden voids.

#### Failure criteria and diagnosis
The locating order is "symptom first, then layer, then cross-section": opens and shorts start with electrical test and flying-probe net locating, then X-ray for holes and joints, then cross-section for hole copper, annular ring, interfaces and plating; impedance starts with test coupons and the stackup table, then TDR; delamination and CAF are reproduced with damp-heat bias testing and scanning acoustic microscopy. Acceptance is tiered by the IPC system and the customer specification; automotive is stricter than consumer.

Criteria must state the conditions, the standard and the acceptance scale — thermal-cycle count, damp-heat bias voltage and duration, and cross-section location all change the verdict. Disposition splits into "batch" and "cause": isolate the lot and widen sampling for a single-point failure; stop the line, change parameters and trace shipped lots for a systemic problem; cross-sections and process data are the arbitration evidence in a supplier claim.

#### When not to use it
Manufacturing inside the chip (wafer level) — semiconductor processes; this card governs only the fabrication of the "printed circuit board" as a part. PCB layout and stackup design belong to [[pcb-layout-emc]] and [[signal-integrity]]; placement and soldering belong to [[smt-assembly]]; component incoming quality belongs to [[incoming-quality]].

Nor treat "the fab says it can" as "the design is fine" — can-build and build-stable are different things: the former reads the capability sheet, the latter reads yield, discipline and lot consistency. And do not conflate PCB fabrication with PCBA assembly: a qualified bare board comes first, and only then does assembly yield come into play.

#### Boundaries and neighboring content
Boundary: this card covers only the bare-board process chain — stackup, imaging, lamination, drilling, hole metallization, surface finish and electrical-test acceptance, plus the key parameters and failure criteria. Board-level design and layout: [[pcb-layout-emc]], [[signal-integrity]]; assembly and soldering: [[smt-assembly]], [[reflow-soldering]]; inspection: [[spi-aoi]], [[xray-inspection]]; conformal coating and press-fit: [[conformal-coating]], [[press-fit-and-tht]]; traceability and incoming: [[traceability-mes]], [[incoming-quality]]; reliability testing and failure analysis: [[reliability-testing]], [[field-failure-analysis]]. Vehicle-level packaging and model differences belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="PCB process chain: inner-layer imaging, lamination, drilling, hole metallization, surface finish, forming and test; impedance tolerance and hole copper thickness flagged as the two key metrics">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">PCB: the foundation line of copper and dielectric</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="20" y="46" width="70" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="55" y="62" text-anchor="middle">Inner layer</text>
    <text font-size="12" x="55" y="76" text-anchor="middle">etch</text>
    <rect x="98" y="46" width="62" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="129" y="62" text-anchor="middle">Laminate</text>
    <rect x="168" y="46" width="62" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="62" text-anchor="middle">Drill</text>
    <rect x="238" y="46" width="70" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="273" y="62" text-anchor="middle">Plate holes</text>
    <rect x="316" y="46" width="62" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="347" y="62" text-anchor="middle">Finish</text>
  </g>
  <path d="M 90 64 h 8 M 160 64 h 8 M 230 64 h 8 M 308 64 h 8" stroke="var(--gray-4)"/>
  <rect x="40" y="104" width="150" height="44" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="115" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">Impedance tolerance: core</text>
  <text x="115" y="138" font-size="12" fill="var(--text-2)" text-anchor="middle">dielectric thickness × line width</text>
  <rect x="210" y="104" width="150" height="44" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="285" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">Hole copper: via lifetime</text>
  <text x="285" y="152" font-size="12" fill="var(--text-2)" text-anchor="middle">cross-section finds voids</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="168" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="122.1" y="185" text-anchor="middle">failure: via opens in thermal cycling</text>
    <rect x="214" y="168" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="294" y="171" text-anchor="middle">DFM rules = factory capability</text>
  </g>
  <text x="200" y="212" font-size="12" fill="var(--text-2)" text-anchor="middle">design rules must land inside real process capability</text>
</svg>
```

### 一句话
PCB fabrication turns design artwork into a substrate via "imaging → lamination → drilling → metallization → finish" — impedance tolerance and hole copper thickness are the two reliability metrics to watch hardest, and automotive boards add another layer of environment and process evidence.

### 使用场景
**什么时候用**
- PCB supplier and stackup reviews for high-speed boards and domain-controller boards
- Analysis of substrate-class problems like "via opens" or "impedance deviation"
- Matching DFM rules against fab capability sheets (line width, hole size, annular ring, aspect ratio)
- Automotive laminate and surface-finish selection (high glass-transition temperature, CAF resistance, ENIG versus HASL)
- Incoming inspection and fab audits (cross-sections, hole copper, impedance coupons)
- Locating and claiming failures such as thermal-cycle opens, delamination and CAF

**什么时候不用**
- Wafer-level chip processes — the semiconductor domain
- PCB layout and routing design — the layout and signal-integrity cards
- Board-level problems after assembly — the placement and soldering cards
- Component incoming quality — the incoming and supplier cards

### 主线位置
当前: 1
标题: Electronics manufacturing chain: bare board to delivery
说明: The PCB is the product of the "incoming and substrates" segment

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **PCB versus PCBA**：PCB is the substrate (this card's product), PCBA is the finished assembly (a later segment, see [[pcba-flow]]) — board first, assembly after.
- vs **Through via versus blind/buried via**：through vias span the board, blind and buried vias span part of it — cost and density differ, and laser vias are smaller and pricier.
- vs **Impedance design versus impedance test**：design gives the "target impedance", the factory gives the "measured report" — both must agree to pass.
- vs **HASL versus ENIG**：HASL is cheap and solderable but not flat; ENIG is flat and long-lived but carries black-pad risk — choose by pad density and reliability.
- vs **PCB fabrication versus PCB design**：fabrication builds to the drawing and answers "can it be built, and built stably"; design defines the stackup and routing and answers "should it be drawn this way" — DFM is the bridge (see [[pcb-layout-emc]]).

### 选择题
A high-speed board's "via opens after temperature cycling"; the cross-section finds voids in the hole copper. The soundest root cause and action?
- A. Placement offset — retune the pick-and-place machine
- B. Hole-metallization plating defect (copper voids) — a PCB fabrication problem; claim against the board supplier and tighten its plating-parameter control
- C. Reflow temperature too high
- D. Software misconfiguration
答案: B
解析: Copper voids are a plating defect — thermal cycling expands the weak spot into an open; responsibility sits in PCB fabrication and the cross-section is the arbitration evidence; placement (A) and reflow (C) happen after fabrication.

### 接下来学什么
- [[signal-integrity]] —— the electrical consequence of impedance tolerance
- [[smt-assembly]] —— the next stop where the substrate enters assembly
- [[pcb-layout-emc]] —— layout and routing: the mirror image of process capability
- [[conformal-coating]] —— board-level protection and the surface-finish interface
- [[vibration-fatigue]] —— the test-view of via reliability

### 来源
- PCB fabrication process textbook (name reference)
- High-speed board impedance control guide (name reference)
