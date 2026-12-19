## 112. Custom ASIC

- id: `custom-asic`
- 主题: `t1`

### 你可能会说

> Some car makers have started taping out their own chips — what makes that route workable?

### 是什么
A custom ASIC (application-specific integrated circuit — silicon designed for one specific function) strips out everything a general chip carries and keeps only the target function. The trade it makes: when the function is stable and volume is large enough, dedicated design beats general-purpose silicon on power, cost and performance simultaneously — at the price of permanently surrendering the ability to change the function. Two tests decide whether a chip is on the ASIC route: the circuitry serves a single purpose, and the design cannot be changed after tape-out — both must hold.

### 别名
Application-specific IC、In-house silicon、Custom SoC、Dedicated chip

### 正文分点
#### Principle
The economics are "one-time investment for unit cost": design, verification and tape-out (masks plus engineering lots) are one-time NRE costs; once in volume, each unit carries only fabrication and assembly-test cost, and because the circuitry serves the target function alone — no redundant logic — power and area can be pressed to the minimum. The volume threshold shifts with the process node: advanced-node NRE reaches tens of millions of US dollars (industry-wide figure as of 2026), and annual demand below a few hundred thousand units usually cannot amortize it.

Why dedicated design wins on performance, power and area at once (the industry calls this PPA): a general-purpose processor spends a sizeable share of its area and power on generality — instruction fetch and decode, branch prediction, cache coherency, programmable interconnect, all there to run "any program". An ASIC deletes those overheads and lays the datapath out around the target algorithm, so the same operation takes fewer gates; hardwiring also removes unnecessary switching, cutting dynamic power and leakage. The price is logic frozen into silicon: when the algorithm changes, the chip cannot follow — only a software workaround or a new tape-out.

A second distinction is how the silicon is built: full-custom (transistor-level hand design, the best PPA but the longest schedule and highest engineering cost, reserved for extreme performance or analog circuits) versus semicustom (standard-cell libraries plus ready-made IP, the route most digital ASICs take). Most car-maker "in-house chips" are semicustom ASICs: buy CPU cores, accelerator cores, interface PHYs and other IP, then do your own architecture, interconnect and hardware-software co-design — "in-house" does not mean starting from transistors.

#### Cost structure and volume threshold
NRE is not just the tape-out bill; it contains at least five blocks: the mask set (rising with process node and layer count), IP licensing (processor cores, interface PHYs, memory compilers — one-time per project or plus royalty), design and verification staffing with EDA tool licences (running through the whole project), engineering-lot wafers together with packaging and test, and the test campaigns for qualification and functional-safety assessment. Between mature and advanced nodes these items can differ several-fold (typical magnitude; actual figures follow foundry and IP-supplier quotes).

Unit cost can be approximated as wafer price divided by good die per wafer, plus packaging and test. Good die per wafer is set by die area, and yield falls as die area and defect density rise — a large chip not only consumes more wafer area, it also yields worse; this is the manufacturing-side reason large compute chips are expensive. The larger the volume, the thinner the mask and IP amortization per unit, and yield climbs as the process matures, so unit cost follows a learning curve down; at a few tens of thousands of units, NRE spread over each part can push the unit price far above an off-the-shelf alternative. That is where the volume threshold comes from.

Put the two curves on one chart and you get the crossover in the diagram: the purchased chip's price erodes slowly with volume, while the ASIC unit cost is the amortized NRE plus manufacturing cost — high at low volume, with a gentler slope later; the crossing point is the volume threshold (illustrative; actual numbers vary with process and product).

#### What it does
Typical on-vehicle uses: large-compute ADAS platforms (in-house SoCs replacing purchased parts), hardening mature algorithms such as cockpit audio amplification and echo cancellation, and dedicated lamp or actuator drivers. The motive is rarely BOM savings alone — owning the compute lifeline for supply security, and the freedom to co-optimize software and hardware, often matter more.

Concretely the uses fall into three layers. The first is the large-compute platform: turning the matrix math of perception, fusion and planning into dedicated accelerators tuned together with the in-house algorithm and compiler, chasing performance per watt. The second is hardening mature algorithms: where audio processing, motor control or sensor signal conditioning has not changed for years, an ASIC can push cost and power below a general DSP/MCU. The third is interfaces and drivers: small chips for lamps, actuators and isolated communication — single-function, high-reliability parts often customized or co-developed by car makers and Tier 1s. The dividing line: if the algorithm is still iterating fast, or the function must run a complex operating system and protocol stack, hardwiring does not pay.

#### Key parameters in design and manufacturing
Whether and how to build comes down to a set of discussable parameters. Functional stability must cover the vehicle platform's lifecycle and software maintenance horizon — the later the spec freezes, the higher the chance the first design is scrapped. Volume should be counted across the platform, not one model: cross-model reuse raises cumulative output and spreads NRE, but it also brings the complexity of "one chip serving several functions". Process and package involve a trade among compute efficiency, cost, reliability and long-term supply: compute-first programmes choose advanced nodes, cost and supply-first programmes choose mature nodes — and the package choice in turn caps die size and IO count (see [[ic-packaging]], [[advanced-packaging]]). The functional-safety level decides whether a safety island, lockstep cores and ECC are needed, a major line in the design budget (see [[chip-level-safety]], [[asil-functional-safety]]); the AEC-Q test items and campaign duration are hard cost (see [[aec-q100]]). Finally the ecosystem: an in-house chip needs its own compiler, drivers, BSP and toolchain; "in-house" without a software team usually produces a hard-to-use peripheral.

#### Key metrics or failure modes
Three decision anchors: functional stability (freezing a fast-moving spec is throwing money away), volume (does demand amortize the NRE), and ecosystem lock-in (a custom chip means committing to one software stack). The largest failure mode is not a broken chip but the lead time — roughly two to three years from kickoff to production vehicles (as of 2026); if the vehicle platform changes mid-flight, the design can be wasted.

Break failure down into four classes. The first is design defect: a functional bug found after tape-out — mild cases need an errata and a software workaround that sacrifices performance or function, severe cases need a new mask set (a respin costs millions of US dollars, see [[chip-design-flow]]). The second is yield and test: die defects and parameter drift are screened out at wafer sort and final test; automotive DPPM (defective parts per million) targets are far tighter than consumer-grade, and test coverage and test time turn directly into cost. The third is reliability: temperature cycling, damp heat and high-temperature operating life expose package and junction-temperature margin problems, with failure mechanisms shared with general chips (see [[chip-failure-mechanisms]]). The fourth is timing and voltage margin that only shows up after the vehicle launch — high-temperature throttling or occasional compute errors; an in-house chip has no vendor to fall back on, so the team must localize the cause itself.

On acceptance criteria an in-house chip gets no exemption: qualification items, functional-safety metrics and production DPPM targets are measured with the same ruler as purchased silicon — "in-house" lowers no test or acceptance requirement.

#### When not to use it
Small batches or fast-iterating functions should ride general chips or FPGAs; commercial off-the-shelf silicon offers mature ecosystems and low programme risk. Full custom development is justified only when the investment is demonstrably worth it — including being certain the team can sustain chip-design staff and the long qualification cycle.

Three alternative paths are worth taking first: FPGAs suit small volume, changing interfaces and the prototype stage, with hardening later once the logic is stable (see [[automotive-fpga]]); general-purpose or automotive SoCs suit functions defined by the chip vendor and satisfiable in software (see [[automotive-soc]]); platform-level semicustom — joint definition with a foundry or design-service house, reusing mature IP — is lighter than full in-house development and fits car makers with differentiation needs but no complete design team. The common thread: prove the requirement on a changeable solution first, then decide whether to freeze it once the requirement is stable and the volume holds.

#### Boundary
This card covers only whether the custom-chip route is worth taking: cost structure, decision parameters, failure risk and comparison with neighbouring routes. The RTL-to-tape-out flow belongs to [[chip-design-flow]]; qualification belongs to [[aec-q100]]; packaging and process belong to [[ic-packaging]] and [[chip-process-nodes]]; supply and multi-source strategy belong to [[chip-supply-chain]]; the baton-pass with FPGA belongs to [[automotive-fpga]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Unit cost versus cumulative volume curves: the ASIC line starts high (NRE) with a gentle slope, the general chip line starts lower with a steeper slope, crossing at the volume threshold">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Unit cost vs cumulative volume</text>
  <line x1="46" y1="30" x2="46" y2="186" stroke="var(--gray-4)"/>
  <line x1="46" y1="186" x2="380" y2="186" stroke="var(--gray-4)"/>
  <text x="30" y="40" font-size="12" fill="var(--text-2)" text-anchor="middle">cost</text>
  <text x="366" y="202" font-size="12" fill="var(--text-2)" text-anchor="middle">volume</text>
  <path d="M 46 96 L 370 60" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="96" y="76" font-size="12" fill="var(--text-2)">ASIC (pays NRE first, gentle slope)</text>
  <path d="M 46 104 L 370 172" fill="none" stroke="var(--gray-4)" stroke-width="2" stroke-dasharray="6 3"/>
  <text x="228.4" y="164" font-size="12" fill="var(--text-2)">General chip (steep slope)</text>
  <circle cx="210" cy="120" r="5" fill="var(--brand)"/>
  <text x="210" y="142" font-size="12" fill="var(--text-2)" text-anchor="middle">crossover = volume threshold</text>
  <path d="M 210 96 L 210 40" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="222" y="36" font-size="12" fill="var(--text-2)">one-time NRE</text>
</svg>
```

### 一句话
An ASIC trades a one-time investment for extreme unit cost and power — the deal only closes when the function is stable, the volume is real, and the schedule can wait; what is usually self-developed is the architecture and product definition, rarely the transistor-level design.

### 使用场景
**什么时候用**
- Long-term in-house platforms for ADAS and cockpit compute
- Hardening mature, stable, high-volume algorithms
- Core compute nodes with strict supply-security requirements
- Functions needing deep hardware-software co-design (in-house accelerator plus in-house compiler)
- Chips whose NRE can be spread across a long platform lifecycle and multiple models

**什么时候不用**
- Fast-changing specs and short vehicle cycles
- Volumes that cannot amortize the tape-out
- Teams without hardware-software co-design capability
- One chip expected to cover several very different functions
- Expecting self-development to bring automotive qualification and an ecosystem for free

### 主线位置
当前: 2
标题: Chips from requirement to vehicle
说明: The ASIC decision belongs to design and manufacturing — it defines how the chip will be built

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **General-purpose chips**：off-the-shelf silicon brings mature ecosystems, immediate availability and price erosion; an ASIC fits the need perfectly but carries all design risk and lifetime maintenance itself.
- vs **FPGA**：the FPGA is an erasable design, the ASIC is design etched into silicon; the first wins flexibility, the second wins cost and power, and the handover point is volume plus stability.
- vs **Automotive qualification**：an ASIC is not automotive-grade because it is in-house — after tape-out it must pass the AEC-Q family like any other device (see [[aec-q100]]); self-development exempts nothing.
- vs **Automotive SoC**：an SoC names the form — which subsystems one chip integrates — while an ASIC names the design route — custom silicon for a specific function; an in-house cockpit SoC is an SoC built on the ASIC route, and the two are not mutually exclusive (see [[automotive-soc]]).

### 选择题
A team considers a custom ASIC for a function whose specification will keep changing for two more years, with annual demand around fifty thousand units. The soundest advice?
- A. Launch the ASIC program immediately to grab the lead
- B. Land the function on FPGA or general chips first; move to ASIC once the spec is stable and volume justifies it
- C. Copy a competitor's chip design outright
- D. Never self-develop hardware; stay in software forever
答案: B
解析: Both ASIC preconditions — stable function and amortizing volume — fail in this case, and two years of churn can scrap a first tape-out. The FPGA carries iteration, production converts to ASIC — the standard sequence. D absolutizes "never", ignoring the legitimate window that arrives with stability and volume.

### 接下来学什么
- [[chip-design-flow]] —— how long the road from RTL to tape-out really is
- [[automotive-fpga]] —— the other pole for small volume and fast change
- [[chip-supply-chain]] —— the supply-chain motive behind in-house silicon

### 来源
- Public report on integrated-circuit design economics (as of 2026, name reference)
- Case analyses of car-maker in-house chip programs (name reference)
