## 126. Chip Process Node

- id: `chip-process-nodes`
- 主题: `t1`

### 你可能会说

> Phone chips boast of ever-smaller nanometers — why do car chips still ride "old processes"?

### 是什么
A process node (the manufacturing generation of a chip line, denoted by figures like 28nm or 7nm) sets how many transistors fit on a wafer, how fast they switch, and how much they leak. It exists because chips want different things: compute silicon chases density and energy efficiency, control silicon chases reliability, maturity and cost — each matches a different node, and newer is not automatically better.

It is at once a cost curve and a risk curve: the newer the node, the taller the step in density and efficiency — but design spending, qualification time and supply-life uncertainty climb with it. Choosing a node is, in effect, picking a route the chip can follow through a ten-year service life.

### 别名
Process technology、Fabrication node、Nanometer process、Manufacturing generation、Technology node、Process generation

### 正文分点
#### Principle
The node number originally meant transistor gate length; today it is largely a marketing label, and nanometer figures from different vendors cannot be compared directly. The real differences are three: transistor density, switching speed with leakage, and unit cost. Each new node raises density and lowers per-transistor cost, but design-verification and tape-out costs climb a full step — the reason fewer and fewer players can afford advanced nodes.

Behind the number is a set of geometry: contacted gate pitch (CPP, the centre-to-centre spacing of adjacent gates), minimum metal pitch (MMP, the repeat pitch of the finest wiring layer) and standard-cell height (counted in metal tracks). Together they set how many transistors fit per unit area (MTr/mm²). "Same generation" means these figures sit roughly in the same band, not that any dimension happens to equal the node name; SRAM bit-cell area is often used as the density anchor because it is regular, comparable and shows the true gap between two processes. That is why two "7nm" processes can differ by a generation in density: the node name is each vendor's own "equivalent generation", not an internationally standardised physical quantity.

The economic watershed came in the mid-2000s: once Dennard scaling (the empirical rule that power falls generation after generation with size) failed, clock frequency stopped rising with each node, and the benefit of an advanced node became "more transistors at the same power" instead of "faster". At the same time mask counts climbed from a few dozen layers on mature nodes to seventy or eighty on advanced nodes; an advanced-node mask set reaches the tens-of-millions-of-dollars magnitude, and the investment from design to volume production can reach the hundreds of millions (industry figures, varying widely with node and design complexity). Per-transistor cost fell steadily on mature nodes and clearly slowed after 28nm — an advanced node pays off only on large dies with large shipment volumes.

#### What it does
The automotive process map (industry figures as of 2026): power devices skip advanced nodes entirely — IGBT/SiC are vertical-structure devices judged on materials and packaging; analog chips stay on mature nodes (precision and voltage tolerance barely track node generations, and mature lines yield higher at lower cost); MCUs sit on mature-to-mid nodes (tens of nanometers) where reliability data is abundant; ADAS and cockpit SoCs take the most advanced nodes — compute and energy efficiency are existential.

Laid out this way, each category's stopping point has a hard reason. Power devices run on specialty process lines with feature sizes in the micron to sub-micron range (typical magnitude); the focus is thick metal, deep trenches and passivation, and performance is set by materials, structure and packaging. Analog and power management rely on BCD processes (bipolar, CMOS and DMOS power devices on one platform), typically at the 0.18µm/0.13µm class, where matching, voltage tolerance and thick metal matter more than density. MCUs sit mostly at 55/40nm, some at 28nm; what pins them there is embedded Flash — charge-storage eFlash gets harder and harder below 28nm, so MCU node migration trails logic chips by a step. Cockpit and ADAS SoCs use the 7/5nm class, packing more GPU/NPU per area with lower power per TOPS.

Advanced nodes, in turn, solve density and efficiency for large chips, not for every circuit: their devices and interconnect are optimised for low-voltage logic, on-chip voltage tolerance is typically around 1V, and IO sits mostly at 1.8V/3.3V, so high-voltage, isolation and precision-analog parts must stay on mature or specialty nodes. Hence the multi-chip combination of "advanced node for digital, mature node for power and interfaces", tied back together by advanced packaging (see [[advanced-packaging]]); and because SRAM scales slowly and takes a growing share of area, packaging and memory become the other half of an advanced node's computing power.

#### Key metrics or failure modes
Three anchors: yield ramp time (early nodes yield poorly; automotive parts dare not be first users), automotive availability of libraries and IP (validated design libraries on advanced nodes are scarce), and lifetime (vehicles demand decade-long supply; advanced nodes turn over in a few years — "buying into a dying node" is a real risk). Typical failure scene: a part on a too-new node shows unstable yields at volume, shipments slip, and project schedules cascade.

Each metric has its own reading. Density means MTr/mm², but also CPP/MMP and cell height — the node name alone misleads through "equivalent generations". Performance means frequency at the same power, not peak clock. Cost means wafer price per square millimetre against the efficiency gain, times die area and yield. Leakage means the static-power share, which grows at advanced nodes. Yield can be estimated with the Poisson model: yield ≈ e^(−defect density × die area) (indicative formula) — a new node has high defect density, and a big SoC die multiplies the area, so the pressure peaks early in volume production.

Project-level failures are more common than device-level ones: yield ramp delays (one to two years is common, industry figure); missing IP (safety libraries, analog IP and automotive IO are often incomplete on advanced nodes, forcing a downgraded design); lifetime mismatch (vehicles plan for a decade-plus, advanced nodes turn over every two to three years, and when the end-of-life notice comes the replacement is often not pin-compatible); re-qualification (changing nodes usually means repeating automotive qualification and vehicle validation, see [[aec-q100]]); and single-point capacity (advanced nodes are concentrated in a few fabs, and automotive's small share is squeezed out first when capacity is short).

#### When not to use it
Pushing control-class chips onto advanced nodes is "advanced for its own sake": qualification, IP ecosystem and lifetime supply all deteriorate together. Advanced processes belong on compute-dense, efficiency-sensitive silicon.

The other end is a trap as well: an old node can enter end-of-life, with lines shutting down, capacity squeezed and specialty-process upkeep getting dearer; during the last global chip shortage it was mature-node capacity that was tightest (industry figure). "Mature" does not mean "always available" — check lifetime status, fab and origin, and whether multi-sourcing exists (see [[chip-supply-chain]]).

#### Structure transitions: high-k, FinFET and GAA
When planar transistors shrink far enough, short-channel effects dilute the gate's control over the channel and leakage becomes hard to hold back. The first move was to change the gate stack: a high-k dielectric plus a metal gate, trading physical thickness for lower tunnelling leakage, landed around the 45nm generation. The second was to stand the channel up: the fin field-effect transistor (FinFET) wraps the gate around a fin on three sides and became mainstream from roughly the 20nm generation. The third wraps all four sides: gate-all-around (GAA) uses stacked nanosheets as the channel and arrived around the 3nm generation. The more three-dimensional the structure, the more process steps and cost; device sizes also become discrete, and the continuous sizing and matching that analog design needs get worse.

#### Lithography and interconnect: the other two legs
Density depends not only on transistors but on lithography and interconnect. On the lithography side, 193nm immersion lithography draws fine features through multiple patterning, at the price of doubled masks and process steps; extreme-ultraviolet lithography (EUV, wavelength 13.5nm) cuts the multi-patterning, but its tools and upkeep are extremely expensive. On the interconnect side, as wires narrow, copper resistivity rises through surface scattering and a growing share of barrier layers, and RC delay gradually outweighs transistor speed — which is why advanced nodes stack a dozen-plus metal layers. Process, lithography and interconnect must advance together for a node to be manufacturable.

#### Capacity tiers: 200mm, 300mm and specialty processes
Fabs split by wafer diameter: 200mm lines serve mature nodes and specialty processes — power devices, analog, MEMS; 300mm lines carry advanced nodes and also mid-range nodes such as 28/40/55nm. Mature lines are cheap but hard to expand; an advanced line's capital spending reaches the tens-of-billions-of-dollars magnitude (industry figure), and fewer and fewer players can build one.

#### Making the choice: product first, node second
The order is roughly: 1) write the product requirement — functions, compute class, real-time behaviour, temperature and safety level, target cost and annual volume; 2) fix the node band by category — power devices, BCD, eFlash mid-range and advanced SoC each go where they belong; 3) check the supply side — automotive IP completeness, qualification status and temperature-grade coverage, and whether the vendor roadmap keeps investing; 4) check lifetime and multi-sourcing — supply commitment, change-notification mechanism, second source and dispersed origins; 5) run the total account — wafer, masks, design, packaging, test, qualification and inventory, spread over each chip; 6) lock the PDK version and process corners, and put high-temperature and lifetime validation up front. The node chosen is not the most advanced — it is the one that is sufficient, qualifiable and supplyable for ten years.

#### Boundaries
This card covers only the meaning of process nodes, generational differences, the automotive distribution and the selection order. Materials belong to [[semiconductor-materials]], design and tape-out to [[chip-design-flow]], packaging to [[ic-packaging]] and [[advanced-packaging]], automotive qualification to [[aec-q100]], failure physics to [[chip-failure-mechanisms]], supply to [[chip-supply-chain]], chip categories to [[automotive-mcu]] and [[automotive-soc]], power devices to [[igbt]] and [[sic-mosfet]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Automotive process distribution: a mature-to-advanced axis with power devices, analog chips and MCUs on the mature side, ADAS and cockpit SoCs on the advanced side, annotated density and efficiency rising with newer nodes while reliability data follows maturity">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Where vehicle chips sit on the process axis</text>
  <line x1="30" y1="160" x2="372" y2="160" stroke="var(--gray-4)"/>
  <path d="M 30 160 L 372 160" stroke="var(--brand)" stroke-width="3" opacity="0.2"/>
  <text x="34" y="180" font-size="12" fill="var(--text-2)">mature nodes</text>
  <text x="330" y="180" font-size="12" fill="var(--text-2)" text-anchor="middle">advanced nodes</text>
  <g>
    <rect x="34" y="96" width="70" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text x="69" y="117" font-size="12" fill="var(--text-2)" text-anchor="middle">Power devices</text>
    <rect x="116" y="96" width="62" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text x="147" y="117" font-size="12" fill="var(--text-2)" text-anchor="middle">Analog</text>
    <rect x="186" y="96" width="60" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text x="216" y="117" font-size="12" fill="var(--text-2)" text-anchor="middle">MCU</text>
    <rect x="280" y="52" width="88" height="78" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text x="324" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">ADAS / cockpit</text>
    <text x="324" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">SoC</text>
    <text x="324" y="114" font-size="12" fill="var(--text-2)" text-anchor="middle">compute-hungry</text>
  </g>
  <text x="200" y="40" font-size="12" fill="var(--text-2)" text-anchor="middle">newer node: density↑ efficiency↑ cost↑</text>
  <text x="214.5" y="206" font-size="12" fill="var(--text-2)" text-anchor="middle">reliability data follows maturity → automotive leans mature nodes</text>
</svg>
```

### 一句话
The process node is a seesaw between "density and efficiency" and "maturity and cheapness" — compute chips sit on one end, control chips on the other.

### 使用场景
**什么时候用**
- Understanding why chip prices differ by orders of magnitude
- Assessing process risk for in-house or purchased parts (yield, IP, lifetime)
- Analyzing supply delays: "too new a node" and "a dying node" are both traps
- Judging which node band a category should land in: power devices, analog, MCU, SoC
- When reviewing a chip plan, asking whether automotive IP, qualification status and temperature grade exist on that node

**什么时候不用**
- Comparing performance across vendors by nanometer figures — wordings do not align
- Choosing the newest node for a control chip — triple deterioration, zero benefit
- Pricing or negotiating a chip by node alone (cost also depends on die area, yield and packaging)
- Treating the node as a reliability metric (reliability comes from qualification, design margin and lifetime data)

### 主线位置
当前: 2
标题: Chips from requirement to vehicle
说明: Node choice happens in design and manufacturing, setting the cost and risk curves of the whole chip

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **The nanometer number**：node names are marketing labels; same-generation figures from different vendors differ in density — compare density, efficiency and cost, not the number.
- vs **Power-device processes**：IGBT/SiC do not follow the planar-shrink roadmap — performance lives in materials and vertical structure (see [[semiconductor-materials]]), nothing to do with nanometers.
- vs **Automotive qualification**：advanced nodes are not intrinsically non-automotive — it is "fewer validated libraries, less data, faster turnover" that slows adoption, not a prohibition.
- vs **Advanced packaging**：advanced packaging decides how dies connect and stack; the process decides how small the inside of a die can be drawn. The two are often sold together, but investment, supply chain and validation paths are entirely different (see [[advanced-packaging]]).

### 选择题
An MCU team evaluates the next product's node. Which argument best supports "stay on a mature node"?
- A. Mature nodes are more fashionable
- B. Mature nodes have abundant reliability data, automotive-ready IP libraries and long lifetimes — matching automotive supply requirements
- C. Mature nodes deliver more TOPS
- D. Advanced node yields are always lower and can never be used
答案: B
解析: An MCU wants reliability, qualification readiness and decade-long supply — a mature node provides all three. C is irrelevant to MCU needs, A is not an engineering argument, and D overstates — new nodes ramp slowly rather than being forbidden.

### 接下来学什么
- [[semiconductor-materials]] —— beyond processes, materials rule power devices
- [[chip-design-flow]] —— how node choice shapes the tape-out schedule
- [[chip-supply-chain]] —— the supply consequences of node turnover and end-of-life

### 来源
- Semiconductor manufacturing process textbook (name reference)
- Automotive chip process trend analysis (as of 2026, name reference)
