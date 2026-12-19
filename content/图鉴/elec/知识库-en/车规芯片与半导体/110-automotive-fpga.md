## 110. Automotive FPGA

- id: `automotive-fpga`
- 主题: `t1`

### 你可能会说

> Some interface silicon is not available yet — how do we get the board running anyway?

### 是什么
An FPGA (field-programmable gate array — a chip of configurable logic blocks and programmable interconnect whose circuit function is set by configuration rather than fixed at manufacture) plays the flexible glue-and-bridge role in vehicles. It exists because interface standards multiply faster than silicon vendors ship parts, and some functions need mid-life changes: configuration can "invent" circuits that do not exist yet, and re-wiring them means re-configuring, not re-spinning. Put plainly, it does not sell compute — it sells the ability to hold interfaces and timing in your own hands; that flexibility matters most while requirements are still moving, and once the function is stable and volume is up, the logic should be solidified (see [[custom-asic]]).

### 别名
Programmable logic device、Gate array、FPGA fabric、Field-programmable gate array

### 正文分点
#### Principle
Inside an FPGA live vast lookup tables (LUTs — tiny units implementing any combinational logic as a truth table), flip-flops and programmable routing. Designers describe circuits in a hardware description language (e.g. Verilog), synthesis tools compile the description into a configuration bitstream, and loading it shapes the hardware. The essential contrast with a CPU: a CPU executes instructions one clock beat at a time; an FPGA is genuinely parallel hardware — many signal paths progress simultaneously, with delays controllable to nanoseconds.

Zoom in on the structure: a k-input lookup table is literally 2^k bits of small memory — inputs as address, output as data — so any k-input combinational function can be implemented by table lookup; synthesis is essentially chopping your logic into blocks that fit lookup tables. The bitstream is the "content" of the whole chip: each configuration bit decides which truth table a lookup table evaluates and which two wires a routing switch connects; load a different bitstream and the chip becomes a different circuit — hardware function thus turns into loadable data, which is exactly why an FPGA can serve as the fire brigade.

The other side is a shift of cost: no tape-out is needed, but you must write timing constraints, run static timing analysis (STA), handle clock-domain crossings, and re-verify every revision — the barrier is tools and experience, which is why people call it "software written in hardware."

A modern FPGA is not a bare logic array either: it usually integrates block RAM, multiply-accumulate units (DSP slices), clock management and high-speed serial transceivers, and some parts add a processor core and Ethernet MAC as hard blocks; these hard blocks often decide what it can do more than the LUT count does.

#### Key parameters and typical magnitudes
Selection starts with four groups of hardware numbers: logic resources (lookup tables and flip-flops) range from a few thousand LUTs to millions, with mid-range automotive applications commonly in the tens to hundreds of thousands (typical magnitude; the device datasheet governs); block RAM and DSP slices determine how many frames can be buffered and how much filtering and matrix math fits; IO covers 1.8/2.5/3.3 V levels and standards such as LVDS, and transceiver line rates run from a few Gbps to tens of Gbps (typical magnitude) — that layer decides whether camera links or automotive Ethernet can be connected directly.

The configuration bitstream and load time are easy to overlook: bitstreams run from a few Mbit to hundreds of Mbit (typical magnitude), and power-up loading from the configuration device usually takes milliseconds to hundreds of milliseconds (typical magnitude). That sets "how soon it can start working" in the vehicle's power-up sequence, and whether a fault can be recovered by a fast reload.

Three softer metrics matter too: clock frequency (the logic fabric typically runs in the hundreds of MHz), power (a mid-range automotive part often sits at the watt level, rising with utilization and junction temperature, so thermal design and [[power-budget]] must be counted together), and temperature/lifetime (qualified to the AEC-Q family, with the ambient limit set by the grade in the device datasheet — see [[aec-q100]]). These are magnitudes: devices of the same generation can differ several-fold and generations cannot be compared directly; before writing a number into a design input, go back to the datasheet.

#### What it does
Typical on-vehicle posts: sensor-interface bridging (turning proprietary high-speed links into standard buses), multi-stream video aggregation and distribution, prototype validation (prove a new algorithm on FPGA before committing to silicon), and safety monitoring (an independent hardware channel performing redundant checks). It also serves as the fire brigade during silicon shortages — substituting a scarce ASIC's function with an FPGA.

The heaviest block is interface bridging: the serial image links of camera modules, raw-data interfaces of radars, LiDAR point clouds, and assorted differential and parallel buses — the main SoC does not necessarily carry them all, and an FPGA can translate each into an interface the SoC understands (see [[lvds-serdes]], [[camera-module]]).

The second block is data aggregation and preprocessing: aggregate multiple video streams first, then de-warp, stitch and crop, handing clean data to the AI accelerator to save SoC compute and bandwidth (see [[automotive-ai-accelerator]]). The third is prototype validation: prove a new algorithm or interface on FPGA first, then decide whether to solidify it once the function freezes (see [[custom-asic]]).

The fourth is safety monitoring: outside the SoC, use an independent hardware channel for redundant checks — compare key outputs, watch heartbeats and the watchdog, compute CRC and ECC, and switch to a safe state on anomaly (see [[chip-level-safety]], [[safety-mechanisms]]); an independent channel is "different source, different implementation," so failures rarely share a cause. The fifth is supply-chain firefighting: stand in for a scarce ASIC's function with an FPGA (see [[chip-supply-chain]]). Protocol conversion, timestamping and network bridging in domain controllers are also often carried by FPGAs (see [[automotive-ethernet]], [[tsn]]).

#### Key metrics or failure modes
Three anchors: configuration memory type (SRAM-based parts reload configuration at every power-up and lose it on power loss; Flash-based parts hold configuration and resist single-event upsets better), timing margin (clocking near the limit invites intermittent timing violations as temperature drifts), and resource utilization (over-packing causes routing congestion and unpredictable delays). Typical failure scene: a strong disturbance flips a configuration bit of an SRAM FPGA — the circuit "changes shape" inexplicably; countermeasures are configuration readback checks and triple modular redundancy.

The first major class is configuration-bit upset (single-event upset, SEU): in an SRAM FPGA the configuration bits are memory cells, and energetic particles or supply glitches can flip a 0 to a 1 without any error flag — the circuit simply behaves differently. The signature is "same board, same bitstream, occasionally one bit or one frame wrong," correlated with temperature, altitude and radiation environment; countermeasures work in two layers — readback and CRC detect, periodic scrubbing (rewriting the configuration in the background) heals, key logic adds triple modular redundancy (TMR), and block RAM uses ECC.

The second class is timing violation: path delay varies with process corner, voltage and temperature, and aging (NBTI, HCI) adds on top, so a design that once closed timing may sample wrong occasionally at the temperature limit or at low voltage; the tell is "reproduces only when hot or at low voltage, goes away when clocking down or raising voltage." The third is resource and routing runaway: passing synthesis does not mean passing place-and-route; above roughly 70-80% utilization, routing congests, timing gets hard to close and power climbs (industry rule of thumb).

The fourth is the power-up configuration chain: a damaged configuration flash, wrong load sequence or insufficient supply ramp shows up as "board powered but not working," or as IO misbehaving before configuration completes; countermeasures are dual or golden images, configuration CRC, and strict power sequencing and reset (see [[pmic]]). The fifth is interface signal integrity: closed eye diagrams, excessive jitter and link-training failures are common on high-speed differential links (see [[signal-integrity]]). Debug order is the reverse of failure order: read the configuration-done and CRC registers first to confirm "the circuit itself is still there," then correlate failures with temperature and voltage, and finally measure the eye.

#### Design and integration windows
The design side hinges on timing constraints and clock-domain crossing (CDC): there are usually several clock domains — interface-recovered clock, system clock, transceiver clock — and cross-domain signals must go through asynchronous FIFOs or two-stage synchronizers, or metastability appears as "one bit wrong now and then"; place-and-route results must be signed off by static timing analysis, not merely by passing simulation.

On the integration side, the first gate is supply and power sequencing: an FPGA usually needs core, auxiliary and IO rails, with required order and ramp rates; before configuration completes, IO is high-impedance or weakly pulled, and must not drive external circuits; the routing and clocking of the configuration device (usually external flash) must follow the manual (see [[pmic]]). The second gate is board-level signal and EMC: impedance, return paths and reference planes of high-speed interfaces, plus filtering and shielding of switching noise, directly determine eye diagrams and emissions (see [[pcb-layout-emc]], [[emi-emissions]]).

The third gate is verification: at prototype stage, put the FPGA into a real closed loop with [[hil-testing|hardware-in-the-loop]], which exposes timing and interface problems better than pure simulation; automotive projects must also prepare device- and board-level tests per [[aec-q100|automotive reliability qualification]], and safety-related parts must keep design evidence of safety mechanisms and diagnostic coverage (see [[chip-level-safety]]). Supply and lifecycle count too: automotive parts have long lead times and high re-qualification costs, so ask about long-term supply commitments when selecting (see [[chip-supply-chain]]).

#### When not to use it
In volume production, per-unit-of-compute cost and power both exceed ASIC/MCU alternatives; once logic is stable and volume is high, it should solidify into dedicated silicon. FPGA suits small batches, mutable interfaces and prototyping — not a permanent universal chip.

A few common misuse cases: pure glue logic — a few gates and wires — is cheaper on a CPLD or inside an MCU; scenarios needing an OS and complex software stacks belong to the SoC (see [[automotive-soc]]); always-on nodes with very tight power budgets belong to the MCU (see [[automotive-mcu]]); and an FPGA is not a "programmable safety chip" — it can implement safety mechanisms, but diagnostic evidence and the certification process still have to be built separately.

Boundary: this card covers only the FPGA's role, principles, selection metrics and typical failure modes on the vehicle; RTL-to-tape-out belongs to [[chip-design-flow]], automotive qualification to [[aec-q100]], the general framework of chip failure mechanisms to [[chip-failure-mechanisms]], safety mechanisms to [[chip-level-safety]], supply-chain variables to [[chip-supply-chain]]; high-speed serial links belong to [[lvds-serdes]] and automotive Ethernet to [[automotive-ethernet]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="FPGA structure: IO pins on both sides, an array of LUT logic blocks with programmable routing inside, and a caption contrasting CPU instruction-by-instruction execution with true parallel hardware">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">FPGA: build circuits out of configuration</text>
  <rect x="80" y="36" width="240" height="140" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="200" y="56" font-size="12" fill="var(--text-2)" text-anchor="middle">configurable logic block array</text>
  <g fill="var(--brand)" opacity="0.5">
    <rect x="100" y="70" width="34" height="26" rx="4"/>
    <rect x="146" y="70" width="34" height="26" rx="4"/>
    <rect x="192" y="70" width="34" height="26" rx="4"/>
    <rect x="238" y="70" width="34" height="26" rx="4"/>
    <rect x="284" y="70" width="20" height="26" rx="4"/>
    <rect x="100" y="112" width="34" height="26" rx="4"/>
    <rect x="146" y="112" width="34" height="26" rx="4"/>
    <rect x="192" y="112" width="34" height="26" rx="4"/>
    <rect x="238" y="112" width="34" height="26" rx="4"/>
    <rect x="284" y="112" width="20" height="26" rx="4"/>
  </g>
  <text x="200" y="160" font-size="12" fill="var(--text-2)" text-anchor="middle">LUTs + flip-flops · programmable routing between</text>
  <rect x="18" y="70" width="44" height="30" rx="5" fill="var(--surface)" stroke="var(--border)"/>
  <text x="40" y="89" font-size="12" fill="var(--text-2)" text-anchor="middle">IO</text>
  <rect x="338" y="70" width="44" height="30" rx="5" fill="var(--surface)" stroke="var(--border)"/>
  <text x="360" y="89" font-size="12" fill="var(--text-2)" text-anchor="middle">IO</text>
  <line x1="62" y1="85" x2="80" y2="85" stroke="var(--gray-4)"/>
  <line x1="320" y1="85" x2="338" y2="85" stroke="var(--gray-4)"/>
  <rect x="18" y="188" width="176" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
  <text x="106" y="205" font-size="12" fill="var(--text-2)" text-anchor="middle">CPU: instructions one by one</text>
  <rect x="206" y="188" width="176" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
  <text x="294" y="205" font-size="12" fill="var(--text-2)" text-anchor="middle">FPGA: truly parallel hardware</text>
</svg>
```

### 一句话
An FPGA shapes any circuit out of a configuration file — trading that freedom for higher per-compute cost and power than dedicated silicon.

### 使用场景
**什么时候用**
- Interface bridging: proprietary high-speed links into standard buses
- Multi-stream video/data aggregation and distribution
- Prototype validation of new algorithms; interim substitution during silicon shortages
- Pipelined processing that needs deterministic latency: pixels, samples, serial protocols
- Protocol conversion, timestamping and network bridging in domain controllers
- Safety monitoring: an independent hardware redundancy channel outside the SoC

**什么时候不用**
- Stable functions at high volume — consolidate into ASIC/MCU
- Scenarios needing an OS and complex software stacks
- Always-on nodes with very tight power budgets
- Logic simple enough for a CPLD or an MCU's on-chip peripherals
- Cost-sensitive nodes at huge annual volume with frozen functions

### 主线位置
当前: 4
标题: Chips from requirement to vehicle
说明: The FPGA often fills in during integration, then hands over to dedicated silicon at volume

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **ASIC**：the FPGA is re-configurable, fast to market, expensive per unit; the ASIC is fixed, expensive to spin, cheap at volume — the crossover point of the volume curve decides who takes over.
- vs **MCU**：the MCU executes software instructions, the FPGA implements hardware circuits; "writing a software flow on an FPGA" is usually worse value than just using an MCU.
- vs **SRAM vs Flash FPGA**：SRAM-based offers capacity and speed but loses configuration at power loss and needs upset protection; Flash-based holds configuration and tolerates radiation better, with lower capacity ceilings.
- vs **CPLD**：a CPLD is "small, non-volatile, alive at power-up" programmable logic with limited capacity and routing, fit for a few wires of glue logic; an FPGA has far more capacity and can run pipelines and high-speed interfaces, but SRAM-based parts must load a bitstream first.

### 选择题
A production controller bridges a proprietary sensor interface with an FPGA; annual volume climbs to the million-unit range. The soundest next move?
- A. Keep the FPGA indefinitely for its convenience
- B. Evaluate solidifying the stable logic into an ASIC to dilute unit cost and power
- C. Switch to a larger FPGA
- D. Replace it with a general CPU emulating the interface in software
答案: B
解析: The FPGA's value is flexibility and speed; unit cost and power are uneconomical at volume. When logic is stable and demand is large, solidifying into an ASIC is the standard path. C amplifies cost, and software emulation of a proprietary high-speed interface usually fails timing.

### 接下来学什么
- [[custom-asic]] —— the successor at volume: the custom silicon route
- [[automotive-mcu]] —— re-check where conventional control chips sit
- [[advanced-packaging]] —— new integration styles for FPGAs and accelerators
- [[chip-design-flow]] —— from RTL to tape-out: the hardening path after FPGA prototyping
- [[chip-level-safety]] —— how an independent hardware channel supports functional safety

### 来源
- Programmable logic design textbook (name reference)
- Automotive FPGA application white paper (name reference)
