## 124. Advanced Packaging

- id: `advanced-packaging`
- 主题: `t1`

### 你可能会说

> One die is not enough, two are too slow — can't they just be assembled together?

### 是什么
Advanced packaging is the family of technologies integrating multiple dies (or chiplets — functionally partitioned dies manufactured separately and assembled) into one package with extremely short interconnects: flip-chip, 2.5D (dies side by side on an interposer), 3D (stacked dies) and chiplet assembly. It exists because a monolithic chip grows bigger and costlier, while different functions do not need the same process — building separately and assembling keeps both performance and cost in range. What separates it from conventional packaging is not whether there are solder balls, but whether the interconnect lives inside the package and serves data exchange between multiple bare dies.

### 别名
Advanced packaging technology、Chiplet integration、2.5D/3D packaging、Heterogeneous integration

### 正文分点
#### Principle
In conventional packaging, data between dies takes the long road (die → pin → PCB → pin → die), paying for it in speed and power; advanced packaging moves the interconnect inside the package — an interposer (a silicon or organic substrate carrying high-density wiring) has traces one order of magnitude finer than PCB lines, shrinking die-to-die distance from centimeters to millimeters. 3D stacking goes further, using through-silicon vias (TSVs — vertical conductors through the silicon) to connect stacked dies directly.

Short interconnects pay off in two places. First, charging: trace resistance and parasitic capacitance both grow with length, so at the same voltage swing there is less charge to drive and lower energy per bit. Second, transceiver overhead: off-package high-speed links rely on SerDes, paying for clock recovery, equalization and encoding at a few pJ per bit; inside the package a wide-and-slow parallel bus drops that to the sub-pJ per-bit range (industry practice).

Density is another scaling axis. Conventional packaging is limited by the pin count it can fan out at the package edge; advanced packaging uses micro-bump arrays (small solder bumps on the die face) at pitches in the tens of microns, raising edge connection count by one to two orders of magnitude; finer still is hybrid bonding (copper-to-copper contact plus anneal, no solder), reaching single-digit-micron pitches (reported industry figures). TSVs add via drilling, insulation, copper fill and thinning-to-expose steps (typical order: ~10 µm diameter, ~100 µm depth), and each one pays a yield penalty.

#### What it does
The most direct automotive beneficiary is the ADAS SoC: compute chiplets on an advanced node, interface and analog chiplets on mature nodes, assembled in one package — compute enjoys advanced-node performance without making the whole die pay advanced-node prices. Stacked high-bandwidth memory also depends on 2.5D/3D integration to ease the AI workload's bandwidth bottleneck.

Three patterns recur: a compute-interface split (interface chiplets handle Ethernet, camera serial links and PCIe — large area, process-insensitive); compute-memory adjacency (stacked memory beside the logic die, over wide interposer buses); and replicating one compute chiplet to scale compute per product tier. Cockpit-ADAS fusion platforms also split the safety island, real-time cores and AI accelerators into separate chiplets.

#### Key metrics or failure modes
Three anchors: interconnect density (connections per square millimeter), package thermal resistance (dies packed together concentrate heat, making thermal design harder), and known-good die (KGD — every chiplet must be verified good before assembly, or the whole package is scrapped). Typical failure scene: interposer micro-bumps fatiguing under temperature cycling, hidden inside the package and invisible from outside — diagnosis needs X-ray and acoustic scanning, far harder than board-level joint failures.

Quantify with four groups: bump pitch and edge connection count set bandwidth density, and open chiplet interconnect specifications (the UCIe family) give bandwidth density and efficiency targets usable as a comparison yardstick; energy per bit sets how many extra watts the same bandwidth costs; the junction-to-case and junction-to-board thermal resistances set hotspot temperature — with several dies heating together the hotspot can sit well above the package average (illustrative); KGD coverage times assembly yield gives final yield. One commonly overlooked metric is warpage: silicon, substrate and molding compound expand differently, so the package bows between reflow and room temperature, and past the process window it yields cold joints and cracks.

#### The economics of splitting dies
A common claim is that splitting a die raises yield, but under the Poisson random-defect model (yield roughly e to the power of minus defect density times area), splitting the same total area into n dies while still requiring all of them good leaves theoretical yield unchanged — the gain does not come from there. The real accounting has three lines: interface, analog and cache circuits that do not need the leading node stay on mature nodes, so advanced-node prices are paid only for compute; a single lithographic exposure field is about 26 mm × 33 mm (about 858 mm², the exposure-field figure), so any larger die must be stitched or split; and one chiplet reused across product tiers spreads tape-out and qualification cost.

The costs multiply too: four chiplets at 95% yield each have a theoretical assembly ceiling of only about 0.95⁴ ≈ 81% (calculated value), before counting assembly yield loss; each extra chiplet adds KGD test cost and each extra process step adds cycle time. The rule is that three conditions must hold together: stable partition boundaries, a single die large enough that cost or the exposure field breaks, and interconnect bandwidth high enough to justify the packaging cost. Partition placement follows process needs, IP reuse and interconnect traffic — cut on the wrong boundary and the die-to-die links become the bottleneck instead.

#### Process window and form factor choice
Form follows interconnect density and cost. Flip-chip is the baseline: bumps face down onto the substrate, a shorter path and more pins than wire bonding, at the cost of underfill (epoxy filling the die-to-substrate gap and relieving joint stress). 2.5D adds an interposer on top of flip-chip: a silicon interposer offers the finest wiring and can host TSVs, but it is itself a large silicon piece whose area exceeds the exposure field and must be stitched, so it is expensive; organic or redistribution-layer (RDL) interposers are cheaper with coarser lines and suit medium density. 3D stacks dies directly — shortest interconnect and smallest footprint, at the cost of blocked heat paths and a whole stack lost when one layer fails. Fan-out rebuilds a molded wafer and re-routes it, sitting between the two in density.

The process chain runs roughly wafer thinning, dicing, placement, underfill, molding or lid attach, ball attach and test. The window is in the details: micro-bump placement accuracy is on the order of ten microns and hybrid bonding needs sub-micron alignment (industry practice); at fine pitch underfill flows poorly and voids become stress concentrators; molding-to-substrate expansion mismatch sets warpage, and exceeding the window causes cold joints and shift during reflow. Between forms, ask about cooling and rework first: 2.5D dies sit side by side, so heat can leave upward to a heatsink; 3D heat must pass down through the upper die, the middle layer runs hottest, and a stack cannot be tested or reworked layer by layer — automotive programs usually go 2.5D first and reserve stacking for regular, power-controlled memory.

#### Automotive-specific constraints
Consumer advanced packaging turns over every two to three years; automotive must carry ten-plus years of supply and a field life above a decade (industry practice). Temperature cycling is wider: −40 to 125 °C is the common band, and positions near the power source reach −40 to 150 °C (AEC-Q grade practice); every power-up is a cycle, accumulating tens of thousands over a vehicle's life, which magnifies slow failures such as bump fatigue and interfacial delamination. Damp heat is harsh too: absorbed moisture vaporizes at high temperature and delaminates interfaces; multi-die modules get their own AEC-Q volume, with more test items than single-die packages.

Supply chain is the second constraint: high-density 2.5D/3D capacity sits with a few players, and automotive customers compete with consumer electronics for allocation; when chiplets come from different vendors, responsibility boundaries, failure-analysis data and change notification must be written into the agreements. Functional safety is the third: die-to-die interconnects become a new failure path, so the links need CRC, retry and redundant lanes, and training failures must be detected and degraded; splitting safety functions into a dedicated safety chiplet helps isolation, but interconnect diagnostic coverage must enter the argument.

#### Failure criteria and troubleshooting
Criteria come in three layers. Electrical: interconnect resistance drift past a limit, opens and shorts, rising link bit-error rate, training failure. Functional: intermittent failures, cold-start failures, or the reverse — failing only hot or only cold. Physical: X-ray or CT for bump voids, cracks and bridges, acoustic scanning for interfacial delamination and fill voids, cross-sectioning for crack paths — the layers have to agree, or the only path left is swapping parts. Troubleshooting differs from board level: first ask whether failures track temperature and cycle count (tracking cycles → bump or interface fatigue; failing at power-up → assembly defect; failing hot → thermal resistance or leakage), then whether they cluster by lot. Inside the package the evidence is often electrical only, so non-destructive methods come first and cross-sectioning last — which is why advanced-package repair is expensive.

#### When not to use it
Single-function, small chips gain nothing from advanced packaging's cost and process barriers; for early products with unstable partition boundaries, stabilize the architecture before chiplet-izing — cut on the wrong line and rework costs far more than the savings.

A few more cases to hold back on: when bandwidth needs are modest and interconnect is not the bottleneck, 2.5D only adds cost and failure points; small-volume projects cannot amortize masks, tooling and process development; teams without multi-die test and failure-analysis capability cannot localize a problem; when system cooling is not settled, multi-die packaging raises heat flux, so solve cooling first.

Boundary: this card covers advanced packaging's interconnect principles, form-factor trade-offs, the economics and automotive constraints. Conventional package forms and moisture sensitivity levels are in [[ic-packaging]]; process node choice in [[chip-process-nodes]]; heterogeneous SoC coordination in [[automotive-soc]]; memory bandwidth in [[automotive-memory]]; automotive qualification items in [[aec-q100]]; failure physics in [[chip-failure-mechanisms]]; custom silicon routes in [[custom-asic]]; supply-chain risk in [[chip-supply-chain]]; line-level interconnect inspection in [[xray-inspection]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="2.5D package structure: two chiplets side by side on a high-density interposer, which connects to the package substrate and PCB, contrasted with the conventional package's long detour through the PCB">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">2.5D: short interconnects assemble the dies</text>
  <rect x="46" y="42" width="90" height="34" rx="4" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="91" y="63" font-size="12" fill="var(--text-2)" text-anchor="middle">Chiplet A · advanced node</text>
  <rect x="146" y="42" width="90" height="34" rx="4" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="191" y="49" font-size="12" fill="var(--text-2)" text-anchor="middle">Chiplet B · mature node</text>
  <rect x="40" y="82" width="200" height="22" rx="4" fill="var(--brand)" opacity="0.25" stroke="var(--brand)"/>
  <text x="140" y="97" font-size="12" fill="var(--text-2)" text-anchor="middle">interposer · high-density wiring</text>
  <rect x="36" y="110" width="210" height="20" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="141" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">package substrate</text>
  <rect x="32" y="138" width="218" height="16" rx="3" fill="var(--surface)" stroke="var(--gray-4)"/>
  <text x="141" y="150" font-size="12" fill="var(--text-2)" text-anchor="middle">PCB</text>
  <line x1="91" y1="76" x2="91" y2="82" stroke="var(--gray-4)"/>
  <line x1="191" y1="76" x2="191" y2="82" stroke="var(--gray-4)"/>
  <rect x="280" y="40" width="104" height="114" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-dasharray="4 3"/>
  <text x="332" y="62" font-size="12" fill="var(--text-2)" text-anchor="middle">Conventional</text>
  <path d="M 292 92 L 322 78 L 352 92 L 322 106 Z" fill="none" stroke="var(--gray-4)"/>
  <text x="332" y="128" font-size="12" fill="var(--text-2)" text-anchor="middle">detour via PCB</text>
  <text x="332" y="144" font-size="12" fill="var(--text-2)" text-anchor="middle">long path</text>
  <text x="200" y="178" font-size="12" fill="var(--text-2)" text-anchor="middle">one order shorter interconnect → faster · lower power</text>
  <text x="200" y="200" font-size="12" fill="var(--text-2)" text-anchor="middle">the price: KGD yield management + hidden micro-joints</text>
</svg>
```

### 一句话
Advanced packaging assembles multiple chiplets into one package over an interposer, shortening interconnects an order of magnitude — and doubling the yield and inspection burden.

### 使用场景
**什么时候用**
- Heterogeneous integration of ADAS and cockpit compute (advanced + mature node mix)
- AI workloads needing stacked memory against bandwidth bottlenecks
- Splitting a large die into chiplets to cut advanced-node area cost
- Multi-die modules that must qualify the safety island separately from the AI accelerator

**什么时候不用**
- Single-function small chips — conventional packaging suffices
- Early architectures whose partition boundaries are unsettled
- Cost-sensitive designs with modest interconnect needs
- Teams lacking multi-die test and failure-analysis capability

### 主线位置
当前: 2
标题: Chips from requirement to vehicle
说明: Advanced packaging sits in design and manufacturing — how the dies are assembled and where the cost lands

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **Conventional single-die packaging**：conventional packaging solves "how one die reaches the board"; advanced packaging solves "how many dies become one unit".
- vs **Monolithic SoC**：monolithic integration draws everything on one piece of silicon; chiplets manufacture separately and assemble — the monolith integrates most but its process is hostage to the most demanding function, chiplets save money with mature nodes.
- vs **2.5D vs 3D**：2.5D lays dies side by side on an interposer — easier thermal and assembly; 3D stacks through silicon vias — shortest interconnect but harder cooling and yield.

### 选择题
An ADAS SoC needs the latest node for its compute cores, while its interface circuits are huge and run fine on an old node. The most economical integration?
- A. Build the entire die on the latest node
- B. Compute chiplet on the advanced node, interface chiplet on the mature node, assembled via 2.5D
- C. Move all interface circuits onto the PCB
- D. Reduce compute requirements to avoid advanced nodes
答案: B
解析: Chiplet economics mean paying advanced-node prices only for the part that needs them. A makes interface circuits pay for nothing, C loses interconnect performance and integration, D is self-mutilation.

### 接下来学什么
- [[ic-packaging]] —— the conventional packaging foundation
- [[automotive-ai-accelerator]] —— stacked memory versus the bandwidth bottleneck
- [[chip-process-nodes]] —— why different functions suit different nodes

### 来源
- Heterogeneous integration and advanced packaging report (as of 2026, name reference)
- Semiconductor packaging industry analysis (name reference)
