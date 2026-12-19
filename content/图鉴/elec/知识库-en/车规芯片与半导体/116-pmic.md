## 116. Power Management IC (PMIC)

- id: `pmic`
- 主题: `t1`

### 你可能会说

> The board only receives 12V, yet the chips want 5V, 3.3V and 1.8V each — who is doing the dividing?

### 是什么
A PMIC (power management IC — converting one input voltage into multiple controlled output rails) is a control board's power steward: it decides which chip gets how many volts, when each rail comes up, and what happens when a voltage misbehaves. It exists because multi-chip systems must power up in a specific sequence and at specific accuracies — building that whole arrangement by hand is bulky and unreliable.

Inside one package sit four functions: the regulator array, the power-up sequencing state machine, voltage monitoring and reset logic. In a discrete design these are several DC-DC or LDO parts, an enable delay built from resistors and capacitors, a few comparators and a reset line; integrated, they are orchestrated uniformly by configuration registers and factory-fixed parameters, and board area, part count and fault combinations all shrink at once.

### 别名
Power management IC、PMIC chip、Multi-rail regulator、Supply management chip、Board-level power management device

### 正文分点
#### Principle
Inside sit several to a dozen regulators (step-down Buck, step-up Boost, linear LDO) plus a control core: the regulators convert and regulate, the control core sequences power-up (who first, how long between), monitors voltage windows and drives the reset output (any rail out of window holds the CPU in reset). Digital silicon is sequence-sensitive — memories and processors must power up in datasheet order; the wrong order risks latch-up or failed startup.

The division of labour among the three regulator types follows physics: a Buck chops with switching transistors and filters with inductor and capacitor, its duty cycle approximately sets the output — high efficiency and large currents, paid for in switching noise; an LDO keeps its pass element in the linear region, giving a clean output with only capacitors outside, but the power of dropout voltage times current all turns into heat. Which rail uses which type is decided by dropout, current and noise sensitivity.

The control core is a stateful automatic sequence: soft-start limits inrush, each next rail is released after its delay, and reset is only released once every rail is in window. A wrong order is not merely slow startup — when the IO rail comes up before the core, current injected into the substrate can trigger parasitic structures into latch-up, or leave one end of a bus live while the other is unpowered, producing contention.

#### What it does
A typical domain-controller power tree: 12V input → 5V (peripherals) → 3.3V (IO and Flash) → 1.8V/1.1V (CPU core), each rail's accuracy, current and sequence orchestrated by one chip. It also performs watchdog-style voltage monitoring — any rail out of window triggers a system reset, making the PMIC the first suspect for "occasionally fails to start after vehicle power cycles".

Beyond supplying rails, it is the whole board's power state machine: switching between run, sleep and standby, cutting rails not needed for now and keeping a microamp-class always-on rail to hold the wake logic (the sleep book is in [[low-power-design]]); during a cold crank the battery sags to around 6V (indicative), critical rails are held up by buck-boost topologies, and non-critical rails drop out in order and come back afterwards. Monitoring results do not only drive resets — they also report upward through a fault pin or a diagnostic interface.

#### Key metrics or failure modes
Four anchors: output accuracy (core-voltage accuracy is commonly specified to a few percent either way, and out-of-tolerance directly disturbs frequency stability), sequencing configurability, quiescent current (in sleep the vehicle's draw is not decided by the PMIC's own quiescent current alone), and transient response (how deep the voltage dips on a load step). Typical failure scene: broken soft-start or misconfigured sequencing causes "the system comes up, then immediately resets" — the log is a string of reset-source records.

Look closer and each anchor splits: accuracy into set-point versus full-temperature full-load values; sequencing into whether each delay is independently configurable and whether ramps are monotonic; transient response into dip depth and recovery time after a load step; quiescent current into a standing dark-current account during sleep. A failure list ranked by frequency: soft-start or current-limit anomalies (fails to start, repeated restarts), sequencing and configuration-content errors (same batch, same phase failures), feedback-divider drift or cracked solder joints (one rail slowly low), input transients falsely tripping monitoring (cold-crank false resets), and insufficient thermal design triggering thermal shutdown (dropout after hot idling).

#### When not to use it
A single-supply simple board (one sensor plus one MCU) needs only one LDO — the PMIC's multi-rail and programmability go unused; ultra-low-power button-cell devices may also run directly from the cell. The PMIC's value grows with chip count and sequencing complexity.

When only two or three rails are needed, with no sequencing or monitoring requirements, discrete DC-DC or LDO parts are more transparent: one rail failing means replacing one part instead of the whole chip, and cost-squeezed mass-production BOMs are often lower too. Conversely, whenever two of the three — order, window monitoring, sleep retention — are present, the hidden costs of the discrete path (tuning sequencing, verifying combinations, locating failures) exceed the price difference.

#### Key parameters and typical magnitudes
The written specification splits into five groups; magnitudes give direction only, and the datasheet governs. Input: the 12V system's normal range is roughly 9–16V (indicative, varying with model and operating condition), a cold crank can sag to around 6V, and large transients such as load dump are carried by external protection — the chip guarantees only its own withstand voltage and undervoltage behaviour. Output: per-rail current from tens of milliamps to a few amps (indicative), accuracy commonly between ±1% and ±3% (typical magnitude), with ripple and noise also counted on analog rails. Efficiency: a Buck at full load commonly 85%–95% (typical magnitude); light-load efficiency depends on whether it switches into PFM mode. Quiescent current: the always-on rail and the whole chip's sleep current range from microamps to tens of microamps (indicative), one of the main sources of parked dark current. Switching frequency: hundreds of kilohertz to a few megahertz (typical magnitude); staying out of the AM band reduces interference at the cost of switching loss and inductor size.

#### Power-up sequencing, monitoring and fault response
Sequencing cannot be guessed: copy each load chip's datasheet rules first — who comes up first, how long the gap, whether a monotonic ramp is required — then take the strictest as the global constraint; when two requirements clash, take the intersection, or split into two enable chains released separately. Monitoring windows are set as a percentage of nominal voltage (commonly ±5% to ±10%, typical magnitude), and reset is released only after a delay once every rail is stable, so the CPU does not start mid-ramp. Fault response has three tiers: latch off immediately and report diagnostics (the safety-related first choice), automatic retry (recoverable transient disturbance), or degraded operation (cut non-critical rails, keep the core); which tier to pick is decided by the consequence of failure, not by debugging convenience.

#### How to use it in a domain controller
Half of board success is layout: input capacitors hug the input pins; inductors and switch nodes stay clear of the feedback trace and sensitive analog areas; the feedback divider taps from the output capacitor at a single point; the thermal pad gets a via array to the ground plane per the datasheet. The switch node is the board's strongest voltage-transition source — keep its copper small and, if necessary, use spread spectrum or synchronise to the system clock to shift interference out of band (for layout and filtering see [[pcb-layout-emc]]). On the system side, draw three diagrams clearly: the power tree (who feeds whom, how much current), the timing diagram (each rail's delay relative to which rail), and the fault tree (which rail's anomaly triggers which response). When several PMICs coexist, chain them with enables — the master's power-good releases the slave — rather than each running its own show.

#### Diagnostics, safety and failure criteria
The difference between an automotive PMIC and an ordinary one is mostly diagnosability: voltage windows, overcurrent, overtemperature, configuration checks, the watchdog and reference self-test must all be readable, with faults reported through a dedicated pin, a reset-cause register or a diagnostic interface, so the layer above can tell "the power broke" from "the program ran away"; functional-safety nodes must also show that diagnostic coverage and fault reaction time hold up to the target level (for the framework see [[chip-level-safety]]、[[asil-functional-safety]]). The criteria reduce to three measurable lines: during repeated power cycles, are each rail's ramp time and steady-state value inside the window; does the reset-cause register point at a power event; and does a cold crank at each temperature extreme falsely trip monitoring?

#### Boundaries and adjacent content
This card covers only the board-level low-voltage multi-rail supply management chip: topology choices, sequencing and monitoring, parameters and failure criteria. Adjacent topics have their own homes: single-rail linear regulation and signal-chain analog parts belong to [[analog-ic]]; high-voltage high-power conversion from hundreds of volts down to 12V belongs to [[dc-dc-converter]]; vehicle-level power distribution and energy budget belong to [[power-distribution]]、[[power-budget]]; sleep strategy and low-power software belong to [[low-power-design]]; failure physics belongs to [[chip-failure-mechanisms]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="PMIC power tree: 12V input enters the PMIC, which distributes 5V, 3.3V, 1.8V and 1.1V rails to peripherals, IO, memory and CPU, plus a reset output and window monitoring">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">PMIC: the board's power steward</text>
  <rect x="18" y="92" width="58" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="47" y="110" font-size="12" fill="var(--text-2)" text-anchor="middle">12V in</text>
  <text x="47" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">vehicle rail</text>
  <rect x="104" y="82" width="86" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="147" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">PMIC</text>
  <text x="147" y="138" font-size="12" fill="var(--text-2)" text-anchor="middle">sequence · monitor · reset</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="226" y="36" width="70" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="261" y="53" text-anchor="middle">5V periph</text>
    <rect x="306" y="36" width="70" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="341" y="53" text-anchor="middle">3.3V IO</text>
    <rect x="226" y="76" width="70" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="261" y="93" text-anchor="middle">1.8V memory</text>
    <rect x="306" y="76" width="70" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="341" y="93" text-anchor="middle">1.1V core</text>
  </g>
  <rect x="226" y="116" width="150" height="26" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-dasharray="4 3"/>
  <text x="301" y="133" font-size="12" fill="var(--text-2)" text-anchor="middle">reset output → CPU</text>
  <line x1="76" y1="112" x2="104" y2="112" stroke="var(--gray-4)"/>
  <line x1="190" y1="98" x2="226" y2="50" stroke="var(--gray-4)"/>
  <line x1="190" y1="104" x2="306" y2="50" stroke="var(--gray-4)"/>
  <line x1="190" y1="112" x2="226" y2="90" stroke="var(--gray-4)"/>
  <line x1="190" y1="118" x2="306" y2="90" stroke="var(--gray-4)"/>
  <line x1="190" y1="130" x2="226" y2="129" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="200" y="170" font-size="12" fill="var(--text-2)" text-anchor="middle">wrong sequence → latch-up or failed startup</text>
  <text x="200" y="192" font-size="12" fill="var(--text-2)" text-anchor="middle">any rail out of window → reset holds the system</text>
</svg>
```

### 一句话
The PMIC choreographs "how many volts, when to come up, what on failure" into one automatic routine — the hub of supply reliability on a control board; it turns power delivery from a pile of discrete parts into a configurable, monitorable, resettable subsystem.

### 使用场景
**什么时候用**
- Multi-chip, multi-voltage control boards (domain controllers, cockpit, ADAS)
- Safety nodes needing strict power-up sequencing and voltage monitoring
- Nodes requiring sleep/wake power-state transitions
- A 12V input where one input must feed multiple outputs — a centralized power architecture
- ECUs whose power state must be diagnosable and whose reset cause must be traceable

**什么时候不用**
- Single-voltage simple circuits — one LDO suffices
- Minimal sensor nodes with one power domain
- Scenarios squeezing BOM cost to the limit with no sequencing requirements
- Low-complexity boards with only one or two rails and no monitoring needs

### 主线位置
当前: 4
标题: Chips from requirement to vehicle
说明: The PMIC is the first cornerstone of integration — every chip waits for its rails

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **LDO (linear regulator)**：an LDO does one linear step-down only — simple circuitry but large dropout loss; a PMIC is an integrated multi-rail body, costly but in charge of the whole. Single-rail small-current scenarios favour the LDO.
- vs **Vehicle DC-DC converter**：high-power high-voltage conversion (hundreds of volts down to 12V) is the power-electronics converter (see [[dc-dc-converter]]); the PMIC manages board-level low-voltage distribution — the two are separated by a power scale.
- vs **Watchdog**：the PMIC's voltage monitoring and the MCU watchdog are two independent lines of defence — one checks "are the rails right", the other "is the program alive"; neither can replace the other.
- vs **Power distribution unit (PDU / fuse box)**：the PDU handles vehicle-level "which wire feeds whom, how much current, how protected" — the E/E architecture's power distribution (see [[power-distribution]]); the PMIC handles each chip's voltage and sequence inside the board — one delivers power to the door, the other divides the dishes once inside.

### 选择题
A domain controller "occasionally fails to start after vehicle power-down and power-up"; the log shows the reset source as PMIC monitoring. What to check first?
- A. Vehicle harness ground points
- B. PMIC power-up sequencing and voltage-window configuration, including the sleep-wake path
- C. A larger alternator
- D. A newer MCU firmware version
答案: B
解析: The reset source points straight at PMIC monitoring — wrong sequencing or an out-of-window rail triggers it; "occasional" suggests timing races or cold-start transients. A is a vehicle-level issue unrelated to this reset source; C and D do not touch power sequencing.

### 接下来学什么
- [[low-power-design]] —— how sleep current relates to the PMIC's quiescent draw
- [[automotive-memory]] —— the fussiest link in the sequence: memory
- [[dc-dc-converter]] —— the bigger end: high-voltage to low-voltage conversion
- [[chip-level-safety]] —— how supply monitoring joins chip-level safety mechanisms
- [[pcb-layout-emc]] —— layout and interference control for switching supplies

### 来源
- Power management IC design and application textbook (name reference)
- Automotive PMIC application notes (name reference)
