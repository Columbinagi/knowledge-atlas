## 238. Battery AFE

- id: `battery-afe`
- 主题: `t2`

### 你可能会说

> The pack has over a hundred cells; every voltage must be watched — who does the watching?

### 是什么

The battery AFE (analog front end — a large-scale analog IC dedicated to cell voltage/current/temperature acquisition and balancing-channel control) is the sensory core of the battery management system. It solves one problem: the voltages of hundreds of series cells (a few volts each, millivolt accuracy required) must be acquired simultaneously, precisely and continuously — discrete circuits cannot do that economically at this scale.

### 别名

Battery management front end、AFE chip、Cell monitoring IC、BMS front end

### 正文分点

#### Principle

The core is multi-channel high-precision voltage sampling (each chip covers a dozen-plus cells; several chips daisy-chain to cover the whole pack): the sampling chain carries a precision reference and filtering, and its accuracy directly caps the SOC (state of charge) estimation error — a 10mV voltage difference can map to a noticeable SOC bias. Balancing channels (resistor discharge or energy transfer to level the cells) and temperature channels are integrated as well. Communication uses a daisy chain (chip-to-chip serial transport, reducing isolator count) to cross the isolation barrier up to the master.

Why a general-purpose ADC fails: cells are stacked in series, so the common-mode voltage at the sampling point rises the higher up the pack it sits (hundreds of volts at pack level), while ADC inputs handle only a few volts; measuring through resistor dividers makes the ratio position-dependent, and resistor mismatch and leakage turn directly into millivolt-level error. A dedicated AFE integrates level shifting, multiplexing, a precision reference, the ADC, balancing switches and diagnostics into one chip, using on-die matching and factory calibration to squeeze out error — integration is what buys accuracy and cost at once.

Sampling chain: the differential input goes through RC filtering and multiplexing, then an amplifier stage folds it into the ADC range, scaled by the reference and read out by a high-resolution ADC (ΔΣ or SAR) with filtering and calibration. Reference temperature drift, gain/offset error and channel crosstalk are the three main error sources; automotive parts usually specify two accuracy figures — room temperature and full temperature range (the latter wider, typical order) — so do not copy only the room-temperature row.

#### Where the accuracy comes from

The accuracy budget is an error chain, not just a “16-bit resolution” claim: the reference's initial accuracy and drift (ppm/°C order) set the full-temperature error floor; on-die resistor batch and temperature matching errors are removed by factory and system-level calibration; input leakage current times the external filter resistance is a hidden term — RC values trade noise immunity against accuracy; and insufficient common-mode rejection lets hundreds of volts of common-mode leak through as differential error.

Wiring counts as error too: take the cell voltage from the tab or busbar with a separate lead (Kelvin connection), routed apart from the power current, otherwise the IR drop of large currents is read as cell voltage. Balancing current likewise pulls the discharging cell's reading low, so sampling and balancing windows are staggered or line resistance is compensated; under dynamic conditions, synchronized broadcast triggering is needed to avoid fabricating false voltage differences.

#### Balancing path: passive and active

Passive balancing puts a discharge resistor and switch across each cell (integrated in the AFE or external), burning the excess energy of the high cell as heat; currents are typically tens to one or two hundred milliamps (typical order) — cheap and reliable, but it can only trim peaks, not move energy, and the heat sits near the sampling board. Active balancing moves energy from high cells to low ones with flying capacitors, inductors or transformers; efficiency is high and currents can reach the ampere range (typical order), at the cost of cost, switching noise and the risk of moving energy the wrong way; the AFE usually provides only sampling and control interfaces, with the power stage outside.

The prerequisite is trustworthy voltage-difference data: balancing can treat movable charge differences, but capacity fade and self-discharge differences are only masked, not cured.

#### What it does

Three functions: perception (continuous cell voltage/current/temperature acquisition), balancing execution (leveling cell differences to preserve usable capacity), and protection support (first-hand over/under-voltage and over-temperature data for master decisions). It is the BMS's “senses”; the decision logic lives in the master (BMS architecture and strategy belong to the nev battery topic — this card covers only the chip). In detail, perception often includes auxiliary measurement of pack total voltage and current (high-precision current sensing is covered in [[current-sensing]]), multiple NTC temperature channels, and sleep/wake management — when parked, the AFE must pull its own current down to the microamp range (typical order).

#### Key metrics or failure modes

Four anchors: sampling accuracy (millivolt class across the temperature range), channel count and cascade capability (coverage scale), daisy-chain communication reliability (serial links across the isolation barrier — a misread becomes a false alarm), and self-diagnosis (can the sampling chain detect its own failure — safety-critical). Typical failure scenes: a channel's sampling drifts — SOC estimation bias plus false “high/low” cell reports; cross-check redundant channels and manual readings to localize; daisy-chain misreads show as “whole-pack data flickering” — audit the isolated link first.

Read the metrics by how they are measured: is accuracy a room-temperature single point or full-temperature, a channel-absolute error or a pack-system-level one; channel count: are temperature channels multiplexed; communication: frame length, CRC and refresh period; safety: diagnostic coverage — a broken sampling chain that nobody notices is more dangerous than slightly worse readings.

#### Failure criteria and field troubleshooting

- A single channel pinned at full scale, or clearly off from its neighbors: check the sampling lead for opens and connector contact first, then whether the channel was killed by ESD; an open-circuit flag localizes the harness segment directly.
- Multiple channels systematically high or low and varying with temperature: points to reference drift or failed gain calibration; localize with a standard source and manual measurements.
- Intermittent voltage jumps, whole-pack flicker, rising timeout counters: audit the daisy-chain isolated link and connectors first; if swapping a board fixes it, the node device is at fault, otherwise the link is.
- After balancing, the voltage spread does not converge and one cell keeps heating: balancing switch breakdown or open discharge resistor — measure continuity to decide.
- “How many millivolts count as out of tolerance” cannot be copied across projects; follow the project acceptance specification and the device datasheet.

#### Diagnostics, redundancy and safety mechanisms

Half of the AFE's safety value is measuring accurately, the other half is knowing whether it has failed: open/short detection uses a small input current source to turn an abnormal level into a readable signal; redundant sampling uses dual ADCs, dual references, or cross-checks between adjacent channels; the communication layer uses CRC, sequence numbers and timeouts, holding the last valid value and raising an alarm on link loss; plus power-on and periodic self-tests. The pack is a high-voltage energy source, so measurement chains are usually designed to a relatively high safety-integrity target and single-point failures must not stay hidden; the exact level is set by the vehicle and battery-system safety analysis.

#### Communication: how the daisy chain crosses the isolation barrier

Each AFE's ground reference sits at a different potential — the first chip at the bottom of a module, the last possibly hundreds of volts higher — so adjacent chips must be isolated from each other. The daisy chain is really a set of isolated serial segments with node forwarding: the master-side isolator feeds the first chip, which cleans up the data and passes it to the second, and so on, with the return path running back; that is why only one master-side isolator is needed — the reason daisy chains save isolators (the isolation itself and its layout are covered in [[isolated-supply]]).

The protocol layer is a vendor-specific differential serial link; nodes respond by address and frames carry CRC and sequence numbers; rates are typically hundreds of kbps to a few Mbps (typical order), and a full-pack refresh takes a few to tens of milliseconds (typical order). Reliability comes in two styles: a reversible bidirectional link that can still read the whole pack from the other direction after one break, or a unidirectional chain plus a strengthened chain for localization; when data flickers, the master should hold the last valid value, escalate the alarm and limit power.

#### Selection and implementation notes

- Cell count sets channel count and chain length: pack cells divided by channels, leaving headroom for temperature channels and redundancy; check the datasheet's node-count ceiling for chain length.
- Accuracy: look at the full-temperature figure and the calibration method; a part specified only at room temperature may not be enough inside the pack.
- Isolation: evaluate the topology — on-chip isolation saves external parts but demands careful layout; external isolation is flexible but takes area.
- Balancing: look at current and package thermal resistance, not just the headline maximum current; for active balancing, count the cost of the external power stage.
- Diagnostics: check the safety manual and coverage; for safety-related projects prefer parts backed by safety documentation.
- Layout: Kelvin connections plus RC and TVS on sampling lines; decouple the reference locally and join analog and digital grounds at one point; include balancing heat in the module thermal design; keep sampling lines away from power loops (EMC in [[emc-overview]]); creepage across the barrier per safety rules (see [[isolated-supply]]).

#### When not to use it

A low-voltage small pack (tens of volts, a few cells) gets by with a simple ADC plus dividers — the AFE's scale advantage only holds for “multi-cell series HV packs”; putting several AFEs on a handful of cells is a resource mismatch.

Another boundary is measure-only use: when a project only needs total voltage and does not need cell-level protection or balancing (e.g., some low-voltage storage or auxiliary batteries), the AFE's diagnostics and balancing go unused and cost more — a general-purpose ADC with an isolated amplifier fits better (see [[current-sensing]]).

Boundary: this card covers only the chip itself — principles, accuracy chain, balancing and communication interfaces, selection and failure criteria; BMS architecture, SOC estimation and balancing strategy belong to the nev battery topic; barrier layout belongs to [[isolated-supply]]; current sensing to [[current-sensing]]; HV safety and insulation monitoring to [[hv-safety-discharge]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Battery AFE daisy chain: cell groups feed three AFEs (sampling, balancing, temperature), chained in series across the isolation barrier up to the BMS master, annotated millivolt accuracy and self-diagnostics">
  <text x="200" y="16" font-size="12" fill="var(--text-2)" text-anchor="middle">AFE: the senses of a hundred cells</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="24" y="44" width="100" height="66" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="74" y="60" text-anchor="middle">AFE 1</text>
    <text font-size="12" x="75.9" y="76" text-anchor="middle">sample · balance · temp</text>
    <text font-size="12" x="74" y="92" text-anchor="middle">mV accuracy</text>
    <rect x="150" y="44" width="100" height="66" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="200" y="48" text-anchor="middle">AFE 2</text>
    <text font-size="12" x="200" y="62" text-anchor="middle">sample · balance · temp</text>
    <text font-size="12" x="200" y="92" text-anchor="middle">self-diagnostics</text>
    <rect x="276" y="44" width="100" height="66" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="326" y="60" text-anchor="middle">AFE 3</text>
    <text font-size="12" x="324.1" y="76" text-anchor="middle">sample · balance · temp</text>
    <text font-size="12" x="326" y="92" text-anchor="middle">daisy chain up</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1.5">
    <line x1="74" y1="44" x2="74" y2="34"/>
    <line x1="200" y1="44" x2="200" y2="34"/>
    <line x1="326" y1="44" x2="326" y2="34"/>
  </g>
  <text x="74" y="30" font-size="12" fill="var(--text-2)" text-anchor="middle">cell group 1</text>
  <text x="200" y="30" font-size="12" fill="var(--text-2)" text-anchor="middle">cell group 2</text>
  <text x="326" y="30" font-size="12" fill="var(--text-2)" text-anchor="middle">cell group 3</text>
  <path d="M 124 77 L 150 77 M 250 77 L 276 77" stroke="var(--brand)" stroke-width="2"/>
  <text x="137" y="126" font-size="12" fill="var(--text-2)" text-anchor="middle">daisy chain</text>
  <path d="M 326 110 q 0 40 -280 40 L 46 150" fill="none" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <rect x="24" y="150" width="70" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="59" y="169" font-size="12" fill="var(--text-2)" text-anchor="middle">BMS master</text>
  <path d="M 46 110 q 0 -26 0 -40" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="200" y="200" font-size="12" fill="var(--text-2)" text-anchor="middle">10mV error → visible SOC bias · link misread → false alarms</text>
</svg>
```

### 一句话

The battery AFE, with millivolt-accurate sampling daisy-chained across chips, is the senses of a hundred cells — its accuracy directly caps SOC estimation.

### 使用场景

**什么时候用**
- Voltage/temperature acquisition of HV packs (dozens to hundreds of series cells)
- Balancing channel control, active or passive
- BMS perception-layer hardware design
- Safety-related cases needing a cell-level over/under-voltage data chain
- Multi-chip cascades where the pack node count exceeds one chip's channels

**什么时候不用**
- Low-voltage small packs — a simple ADC suffices
- BMS strategy and SOC algorithms — software territory (nev battery topic)
- Total-voltage monitoring only, with no cell-level protection or balancing — a general ADC plus an isolated amplifier is cheaper
- Very few cells and no functional-safety requirement (auxiliary batteries)

### 主线位置
当前: 1
标题: Power chain: battery to wheels
说明: The AFE is the sensing part of the HV DC link — the bus's health data flows from it

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆

- vs **BMS master**：the AFE is the senses (acquisition, balancing execution); the master is the brain (estimation, strategy, decisions) — this card covers only the chip.
- vs **Battery modeling and SOC algorithms**：master software (nev battery topic); the AFE only guarantees “data is true” — accuracy is a necessary, not sufficient, condition for good estimation.
- vs **Insulation monitoring**：insulation monitoring measures HV-to-chassis resistance (see [[hv-safety-discharge]]); the AFE measures cell voltages — two different “monitorings”.
- vs **Isolated amplifier and isolated ADC**：isolated sampling solves one signal crossing a barrier (see [[current-sensing]]); the AFE handles polling, balancing and diagnostics for dozens to hundreds of channels.

### 选择题

A pack's SOC bias grows; re-measurement shows systematic ~20mV deviations between AFE readings and manual cell measurements. The soundest starting point?
- A. Replace the whole pack
- B. Audit the AFE channels' accuracy and reference drift, using redundant channels to localize the drifting one
- C. Update the infotainment system
- D. Adjust a display calibration factor to mask the bias
答案: B
解析: “Systematic millivolt deviation” points at the sampling chain (channel references or front end); redundant-channel and manual comparison is the standard localization. D masks the problem — SOC bias rooted in untrue input data cannot be calibrated away honestly.

### 接下来学什么

- [[hv-safety-discharge]] —— the other half of HV safety
- [[signal-conditioning]] —— the general theory of analog front ends
- [[isolated-supply]] —— the communication basis of cross-barrier daisy chains
- [[current-sensing]] —— pack current and shunt sensing
- [[emc-overview]] —— the electromagnetic environment shared by sampling boards and HV power

### 来源

- Battery management chip white paper (name reference)
- BMS front-end acquisition design material (name reference)
