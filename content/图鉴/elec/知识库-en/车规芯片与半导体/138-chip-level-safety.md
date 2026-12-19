## 138. Chip-Level Safety Mechanisms

- id: `chip-level-safety`
- 主题: `t1`

### 你可能会说

> Can a chip compute wrongly on its own? Who is watching it?

### 是什么
Chip-level safety mechanisms are the self-audit built into the device hardware: lockstep cores (two cores executing the same instructions in sync and comparing results), storage ECC (error-correcting code that automatically detects and corrects bit flips), safety islands (independent monitoring units outside the main compute domain), and built-in self-test (BIST, periodic self-checking of the circuits). They exist because software monitoring is always one step behind the fault and shares its resources — only an independent hardware path can catch the fault on the very clock beat it happens.

They add no compute throughput and stop no external attack; they only guarantee that the chip's own failures are seen in time.

### 别名
Hardware safety mechanisms、Lockstep architecture、Safety island、Hardware monitoring unit、On-chip diagnostic mechanisms、Hardware diagnostic unit

### 正文分点
#### Principle
Lockstep is the most direct: two identical cores run the same program and a comparator checks their outputs every clock beat — any bit flip or wrong path forks the results immediately and the fault is caught within the next clock cycle. ECC attaches check bits to every stored word, so a single-bit flip is corrected in real time and a double-bit flip is detected and flagged. The safety island is a small independent monitoring core that runs a simplified model and continuously checks whether the main core's output is physically plausible — "a second brain watching the first".

The key is that the comparison happens after execution but before the result takes effect: once a fork is latched by the comparator, the chip can block the exception before the wrong result lands — this is why the hardware path is an order of magnitude faster than software. The price is area and power: two cores do one job, core area nearly doubles, and high-safety MCUs usually run at modest clock rates (typical magnitude).

#### What it does
It forms the hardware foundation of functional safety: under the hardware metrics of ISO 26262 (the road-vehicle functional-safety standard, name reference), the combination of lockstep, ECC, watchdogs and BIST covers most single-point faults. Software-layer mechanisms (monitoring, degradation) are treated in the [[safety-mechanisms]] card — the two layers work together: hardware catches "fast", software catches "broad".

Mechanisms are assigned by fault source: logic errors in CPU cores and the internal bus go to lockstep comparison, SRAM and Flash bit flips to ECC and scrubbing, runaway programs or endless loops to the watchdog, clock loss and supply under/over-voltage to clock and voltage monitors, and circuit integrity at power-up to BIST — a mechanism list is essentially assigning each failure class to a detector with independent evidence.

The safety island adds the "who aggregates and decides" layer: it collects alarms, applies the failure-reaction table to decide on alarming, entering the safe state, resetting, or pulling the error pin to tell the supply or driver to shut down. It must also self-check — monitors fail too, and "who watches the watchers" is the classic question.

#### Key metrics or failure modes
Three anchors: diagnostic coverage (the probability each fault class is detected — the core figure of hardware safety metrics), fault reaction time (clock-cycle level for lockstep, task-period level for software), and common-cause failure (a fault in the supply, clock or memory controller shared by both cores takes lockstep down with it — countered by independence and redundant design). Typical failure scene: rising multi-bit ECC alarms push the system into safe-state restarts — "occasional reboots" in the field; the ECC statistics in the log are the golden data for locating memory quality problems.

Quantifying these anchors is the job of failure mode and effects analysis (FMEDA) and hardware metrics: single-point fault metric (SPFM), latent fault metric (LFM) and probabilistic metric for random hardware failures (PMHF) answer "will single-point faults be missed", "are latent faults hidden" and "how likely are random failures" respectively; PMHF is measured in FIT (1 FIT is about one failure per billion hours). Commonly cited thresholds for the highest safety class are SPFM 99%, LFM 90% and PMHF on the order of 10 FIT (per the standard text and the safety analysis report). Time adds fault tolerant time interval (FTTI) — the window from fault occurrence to the mandatory safe state; when it is only tens of microseconds, task-period software monitoring has no chance to step in.

There is also "false safety": the comparator itself fails and the fork is never seen; the watchdog shares the main clock, so both stop when the clock dies; a latent fault does nothing in normal operation and only fails when needed. The counter is self-test, independent clocks and periodic testing — a mechanism is not safe because it is fitted, but because it has been verified.

#### When not to use it
Loading the full mechanism set onto QM (quality-managed, low-safety-class) parts is cost waste — mechanism density should match the safety class (see [[asil-functional-safety]]); non-safety MCUs need no lockstep, and a plain watchdog suffices.

The price must be counted: lockstep costs area, power and clock headroom; a safety island needs independent supply and clock; BIST eats into start-up and run-time windows. Overloading mechanisms has its own side effects — false alarms and certification burden: every alarm needs a matching reaction and diagnostic record, and a poorly designed reaction turns the mechanism itself into a new failure source.

#### Lockstep variants and their costs
Three common forms. Beat-by-beat lockstep: both cores run in lockstep and compare outputs every beat — lowest latency, largest area. Delayed lockstep: the second core compares one or two beats later, avoiding a supply glitch or clock jitter hitting both cores and the comparator at once — same area, a few beats slower to react. Switchable lockstep (split-lock): the two cores run separately for performance and switch back to lockstep for safety tasks — at the cost that the switching logic itself must be verified; failing to switch back is the loophole.

Two implementation details decide success: a cached core is hard to compare beat by beat (cache contents and access timing are hard to align), so lockstep MCUs are usually cache-less or small-cache, with the cache covered separately by ECC and parity self-check; the comparator and the fork latch must also self-check, otherwise "the comparator is silent" gets read as "the two cores agree".

#### Layers of memory protection: ECC, scrubbing and end-to-end
ECC commonly uses SECDED (single-error correction, double-error detection): 32 data bits with 7 check bits is a common combination (illustrative; depends on word width and implementation), an overhead of roughly 20%; single-bit errors are corrected in real time, double-bit errors are flagged, and wider errors can only be covered by a system-level response. Bit interleaving spreads the neighbouring bits of one word across different physical locations or dies, so a single defect cannot damage several bits at once.

ECC checks whether the read value is right, not whether the address is right: if an address line fails, the codeword read back can be perfectly self-consistent. A complete scheme is layered — ECC in the array, parity on address and control signals, CRC or end-to-end protection on on-chip buses and chip-to-chip links; plus periodic scrubbing (read, correct and write back) so single-bit errors do not accumulate into uncorrectable multi-bit errors. Flash fails differently from SRAM: data retention and erase/write cycles also matter (see [[automotive-memory]]).

#### Safety island and the failure reaction chain
The safety island is a small, independent domain: its own supply, clock and reset, running a simplified model or rule checker and exchanging state with the main core over a channel such as SPI. Its job is not computing but monitoring, aggregating and deciding — is the main core's output physically plausible, are all fault signals in, which tier comes next.

A typical reaction chain: detect the fault → latch the fault flag → raise an interrupt or reset directly → shut down power outputs and pull the error pin → tell the external supply manager or driver to enter the safe state → write the fault code to non-volatile memory for later diagnosis (see [[uds-diagnostics]]). If any link in the chain fails the whole chain breaks — hence the safety island must itself be lockstep or self-checking, and the error-pin path must be testable for failure.

#### How diagnostic coverage is computed and how to use the safety manual
Diagnostic coverage is not a catalogue parameter; it is computed per circuit block and per failure mode: the same fault covered by different mechanisms gives different numbers, and another set of use assumptions changes them again. That is what a safety manual is for — it states which mechanisms software must enable, how fast the error response must be, how long the self-test interval is, and whether an external watchdog must exist.

The classic trap is reading "the chip is ASIL D" as "the system is ASIL D": the chip only supplies capability; the system level comes from the vehicle or ECU safety analysis. Once an assumption in the safety manual is violated (software does not install the ECC error handler, periodic self-test is skipped), the claimed coverage is void. At selection time ask for the safety manual, the FMEDA and per-block coverage, and check the self-test interval against your own FTTI.

#### Boundaries
This card covers only the principles, implementation forms, metrics and board-integration points of safety mechanisms inside the chip. Safety-class determination belongs to [[asil-functional-safety]], software monitoring and degradation to [[safety-mechanisms]], system-level redundancy to [[redundancy-architecture]], automotive reliability qualification to [[aec-q100]], failure physics to [[chip-failure-mechanisms]], the memory family to [[automotive-memory]], the MCU itself to [[automotive-mcu]], and ESD protection to [[esd-protection-chip]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Lockstep cores and safety island: two CPU cores execute the same instruction stream, a comparator checks outputs every beat and flags divergence; the safety island runs an independent simplified model continuously validating main outputs">
  <text x="207.9" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Hardware self-audit: an independent path watching the main path</text>
  <rect x="30" y="42" width="80" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="70" y="64" font-size="12" fill="var(--text-2)" text-anchor="middle">CPU core A</text>
  <rect x="30" y="100" width="80" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="70" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">CPU core B</text>
  <text x="82.5" y="152" font-size="12" fill="var(--text-2)" text-anchor="middle">same instructions in sync</text>
  <circle cx="150" cy="89" r="14" fill="var(--brand)" opacity="0.35" stroke="var(--brand)"/>
  <text x="150" y="93" font-size="12" fill="var(--text-2)" text-anchor="middle">compare</text>
  <line x1="110" y1="60" x2="139" y2="80" stroke="var(--gray-4)"/>
  <line x1="110" y1="118" x2="139" y2="98" stroke="var(--gray-4)"/>
  <rect x="176" y="74" width="70" height="30" rx="5" fill="var(--surface)" stroke="var(--border)"/>
  <text x="223" y="93" font-size="12" fill="var(--text-2)" text-anchor="middle">diverge → alarm</text>
  <rect x="256" y="42" width="120" height="52" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="316" y="62" font-size="12" fill="var(--text-2)" text-anchor="middle">Safety island</text>
  <text x="307.6" y="78" font-size="12" fill="var(--text-2)" text-anchor="middle">independent simplified model</text>
  <rect x="256" y="106" width="120" height="44" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="316" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">Memory ECC</text>
  <text x="316" y="140" font-size="12" fill="var(--text-2)" text-anchor="middle">fix 1-bit · alarm 2-bit</text>
  <line x1="211" y1="89" x2="256" y2="80" stroke="var(--gray-4)"/>
  <text x="200" y="184" font-size="12" fill="var(--text-2)" text-anchor="middle">hardware catches "fast", software catches "broad"</text>
  <text x="224.4" y="204" font-size="12" fill="var(--text-2)" text-anchor="middle">shared-resource faults kill both cores → need independent redundancy</text>
</svg>
```

### 一句话
Lockstep cores and safety islands use independent hardware to watch independent hardware, compressing fault discovery to a clock cycle — software monitoring can never be that fast.

### 使用场景
**什么时候用**
- MCU selection for braking, steering and powertrain nodes (lockstep mandatory)
- Memory quality assessment — ECC statistics are the golden data for bit-flip problems
- Functional-safety architecture reviews: hardware mechanism lists and coverage accounting
- Chip-selection negotiation: ask for the safety manual, FMEDA and per-block coverage
- Board-integration reviews: external watchdog, error pin and safe-state path

**什么时候不用**
- QM-class ordinary control nodes — a watchdog suffices
- Treating hardware mechanisms as the only line — software-layer mechanisms still need pairing
- Using on-chip redundancy to patch a system-level redundancy gap — board- and vehicle-level failures are beyond it (see [[redundancy-architecture]])

### 主线位置
当前: 3
标题: Chips from requirement to vehicle
说明: Safety mechanisms take shape during qualification — the self-audit is built into the silicon before it ships

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **Software safety mechanisms**：software checks (range checks, sequence monitors) cover broadly but react slowly and share fate with the monitored code; hardware mechanisms are fast and independent — complements, not substitutes.
- vs **Watchdog**：a watchdog verifies only "the program is alive"; lockstep verifies "computed correctly", ECC verifies "stored correctly" — different granularity entirely.
- vs **Common-cause failure**：lockstep cannot stop faults in the supply or clock shared by both cores — independence and redundancy architecture (see [[redundancy-architecture]]) are the system-level counter.
- vs **Automotive qualification**：AEC-Q tests reliability under temperature, humidity and lifetime stress (see [[aec-q100]]); functional safety wants the evidence chain that a failure will not hurt anyone — passing qualification does not mean reaching a safety class.

### 选择题
A safety node's MCU log shows multi-bit ECC errors rising, followed by occasional safe-state reboots. The soundest handling?
- A. Ignore it — ECC corrects anyway
- B. Analyze the ECC statistics to locate memory quality issues; evaluate a different device batch or lower environmental stress
- C. Disable the ECC function
- D. Add another software watchdog
答案: B
解析: Rising multi-bit errors signal degrading memory quality — locate the batch or stress factor from the statistics. A forgets correction has a limit, C removes the line of defense letting errors flow into computation, D is unrelated to memory quality.

### 接下来学什么
- [[asil-functional-safety]] —— how the safety class sets hardware mechanism density
- [[safety-mechanisms]] —— how software-layer mechanisms fill the coverage gaps
- [[automotive-mcu]] —— the MCU body that hosts the lockstep cores

### 来源
- Functional-safety hardware design textbook (name reference)
- ISO 26262 road vehicles functional safety standard (name reference)
