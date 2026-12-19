## 102. Automotive MCU

- id: `automotive-mcu`
- 主题: `t1`

### 你可能会说

> Every controller in the car — isn't the part actually doing the work always an MCU?

### 是什么
An automotive MCU (microcontroller — a CPU core, memory and common peripherals integrated on one chip) is the most numerous chip category in a vehicle, dedicated to real-time control tasks that must respond within milliseconds. It exists because actuating motors, valves, lamps and pumps tolerates neither waiting nor jitter — the computation must run on a deterministic chip placed right next to the actuator. What it sells is not compute but a proof: "when the event arrives, by when the answer is guaranteed".

### 别名
Microcontroller unit、Single-chip computer、Automotive microcontroller

### 正文分点
#### Principle
An MCU is a deliberately small computer: a 32-bit core on a bus with Flash (program), RAM (variables) and peripherals (timers, ADC, CAN controller, PWM outputs). Its dividing line from SoCs is determinism — interrupts answered within a fixed worst-case latency, task periods that never drift. The real-time loop is "peripheral samples → interrupt → core computes → PWM output"; a watchdog timer (WDT — resets the chip when the program stops feeding it) catches runaway code.

Determinism is designed in, not scored on a benchmark. An MCU has no OS scheduler, no virtual-memory address translation and no cache-hit randomness: instruction fetch and interrupt paths are fixed, and when the hot code runs from tightly coupled memory or RAM the worst-case execution time can be accounted for statically. What it sells is not speed but a known upper bound.

Concurrency is organised through interrupts: a finished conversion, an arriving frame or a timer overflow raises an interrupt, the controller queues requests by priority, and a higher priority can preempt a lower one; context save and vector jump take a fixed number of cycles, so the latency is calculable. A window watchdog even flags feeding too early — the last mechanical guard before runaway code.

#### What it does
From window lifters and lighting to fuel injection and motor current loops, MCUs cover most control points. Magnitudes: cores run from tens to hundreds of MHz, Flash from hundreds of KB to a few MB (mainstream figures as of 2026). High-safety nodes (braking, steering) use dual-core lockstep — two cores execute the same code in sync and flag any mismatch (see [[chip-level-safety]]).

The control points sort into tiers: body-domain tasks run on the loosest cadence, where a plain core with common peripherals suffices; chassis and powertrain run on the tightest, mostly with lockstep cores and a full set of safety mechanisms; battery management sits in between, its difficulty being the number and accuracy of analog sampling channels (see [[battery-afe]]). Fix real-time and safety requirements first, then work back to the chip tier — steadier than starting from clock speed.

#### Key metrics or failure modes
Three field metrics: interrupt latency (determines worst-case response — more critical than clock frequency), peripheral integration (every external chip removed cuts BOM and failure rate), and qualification grade. Typical failure scene: Flash bit flips under radiation and aging make the program "mysteriously jump the tracks"; the countermeasure is ECC on program memory plus watchdog reset. When diagnosing "occasional resets", read the reset-source register first.

Each metric has its own reading. Read interrupt latency from the datasheet's worst case, not the typical value; judge peripheral integration by whether the signal chain is complete — miss one stage of sample, condition, compare or output and an external chip is needed; qualification grade maps to the temperature at the mounting position and the safety requirements of the node (see [[aec-q100]]). One more easily missed item: Flash fetch wait states and prefetch hits stretch the run time of the same code by a noticeable fraction (typical magnitude, indicative), so timing-critical routines are often copied into RAM.

#### When not to use it
When the task needs an operating system, image processing or AI models, MCU compute and memory fall short — that is SoC territory (see [[automotive-soc]]). Conversely, moving MCU tasks onto a SoC sacrifices determinism and costs more. The single test: does the task demand hard real-time and hard determinism?

A finer test: if the task tolerates "tens to hundreds of milliseconds, with queuing", the MCU is home ground; if it needs frame-level throughput and concurrent applications, go SoC; if it is only switching and sequencing, discrete logic or a chip embedded in a smart actuator is cheaper (see [[smart-actuator]]). The line is not price — it is the time structure of the task.

#### Measuring real-time behaviour: interrupt latency, period and jitter
Real-time does not mean "fast", it means "bounded". A control cycle runs from event to output in four legs: sample and convert, interrupt response, core computation, output update; each has a physical ceiling — ADC conversion time is set by resolution and channel count, interrupt response is a fixed number of core cycles, and a PWM update must wait for the next period boundary.

Typical magnitudes (indicative, varying with chip and configuration): an interrupt request reaches its service routine in on the order of a dozen core clock cycles; a current loop often runs at tens to hundreds of microseconds, while body frames and slow tasks run at tens to hundreds of milliseconds. Engineering practice sums the worst case, compares it with the period and keeps margin; a beautiful average still loses control the one cycle it overruns. Jitter comes mainly from fetch hits, interrupt preemption and DMA contention on the bus.

#### Peripherals and memory: why integration is a hard metric
Half the competitiveness of an MCU is in its peripherals: timers for PWM and input capture, ADC to turn analog into numbers, comparators and op-amps to judge thresholds locally, CAN and LIN to send and receive frames directly, SPI and I2C to reach sensors and memory, DMA to move data without the CPU, and an HSM for secure boot and cryptography (see [[secoc]]).

The payoff of integration multiplies: each external chip removed saves BOM, board area, solder joints, incoming inspection and one failure point; every part on an automotive board must pass its own qualification, so fewer parts mean a cleaner reliability budget and easier EMC. But integration has limits: on-chip analog front ends trail discrete parts in accuracy and immunity, and high-voltage or isolated cases still need external chips (see [[isolated-supply]]).

#### Selection: four criteria beyond clock speed
Selection usually goes: safety level, peripheral and memory sufficiency, temperature and package, software ecosystem and supply — clock speed comes last. Control tasks rarely need much compute; qualification, peripheral fit and long-term supply decide the project. High-safety nodes need lockstep cores, ECC, a safety island and enough diagnostic coverage (see [[asil-functional-safety]]); a plain node is thriftier with a single core plus a watchdog.

Memory and boot go together: program in embedded Flash, variables in SRAM, from hundreds of KB to a few MB (mainstream figures as of 2026); Flash erase-write endurance is finite (commonly in the ten-thousand to hundred-thousand cycle range, indicative), so frequently rewritten calibration data goes to EEPROM or external memory (see [[eeprom-nvram]]). The boot chain is "on-chip boot ROM → bootloader → application"; upgrades and rollback are covered in [[bootloader]].

#### Board integration: power, clock and reset
What fails first on a board is usually power, clock and reset. Supply is split into core, IO and analog rails with narrow tolerances, held by a power management IC and the decoupling network (see [[pmic]]); on cold crank the battery voltage dips briefly (typically to single-digit volts in that condition, subject to the vehicle power specification), and the brown-out reset (BOR) must clamp the chip before the rails leave their working range — otherwise the reset may be incomplete and, in the extreme, Flash can be corrupted.

The clock is the heartbeat: an external crystal is accurate but slow to start, an internal RC oscillator starts fast but is inaccurate, so the common pattern is to boot on the internal clock and switch to a PLL-multiplied external clock once stable; a stalled or unlocked clock needs a monitor circuit, or the core stays "alive" with its timing scrambled. Reset sources include power-on, brown-out, watchdog, external and clock failure; the first step when diagnosing occasional resets is to read the reset-source register.

Board-level protection is the supporting act: reverse-polarity and transient suppression at the input (see [[automotive-transients]]), series resistors and clamps on IO, ESD protection (see [[esd-protection-chip]]), and analog/digital ground split with a single-point tie (see [[pcb-layout-emc]]). None of it belongs to the MCU itself, yet it decides how long the part survives in the vehicle.

#### Failure criteria and troubleshooting order
Field failures fall into four groups: reset-related (watchdog, brown-out, clock, interference), memory-related (bit flips, multi-bit ECC errors, worn-out Flash), communication-related (repeated bus-off, see [[busoff-handling]]) and hardware-related (thermal fatigue of solder joints and bond wires, moisture, latch-up). The evidence differs, so one troubleshooting flow cannot cover all.

The usual order: read the reset-source register and fault log first, then look at the power and clock waveforms, then check ECC counters and the program CRC, and only then suspect software logic — power and clock anomalies can fake any software symptom. On criteria (qualitative; concrete thresholds follow the OEM's failure-judgement document and technical agreement): occasional watchdog resets may first be attributed to interference, but a rising rate demands a root cause; growing single-bit ECC corrections indicate memory degradation, and a double-bit error is a direct fault.

Software and hardware together make the full defence: window watchdog, program-flow monitoring (flag in sequence, alarm on a skipped step), duplicated critical variables, periodic RAM and Flash scrubbing, and a safe state after a fault (outputs off, power limited, diagnostic code stored). Hardware handles "fast", software handles "complete" (see [[safety-mechanisms]]).

#### Boundaries
This card covers the MCU itself: principle, real-time behaviour, peripherals and memory, selection, board integration and failure criteria.

Qualification and AEC-Q testing belong to [[aec-q100]]; lockstep, ECC and safety-island details to [[chip-level-safety]]; safety levels to [[asil-functional-safety]]; high-compute processors to [[automotive-soc]]; the memory family to [[automotive-memory]]; supply to [[pmic]]; EMC to [[emc-overview]]; packaging to [[ic-packaging]]; chip-level failure physics to [[chip-failure-mechanisms]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="MCU block diagram: central CPU core connected to Flash and RAM, with CAN controller, ADC, PWM timer and watchdog on the bus, annotated sample-compute-drive loop">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">MCU: one chip, one real-time control system</text>
  <rect x="20" y="90" width="66" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="53" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">CPU core</text>
  <text x="53" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">32-bit</text>
  <rect x="112" y="34" width="72" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="148" y="58" font-size="12" fill="var(--text-2)" text-anchor="middle">Flash</text>
  <rect x="112" y="150" width="72" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="148" y="174" font-size="12" fill="var(--text-2)" text-anchor="middle">RAM</text>
  <rect x="212" y="34" width="72" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="248" y="52" font-size="12" fill="var(--text-2)" text-anchor="middle">CAN ctrl</text>
  <text x="248" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">messages</text>
  <rect x="212" y="90" width="72" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="248" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">ADC</text>
  <text x="248" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">sampling</text>
  <rect x="212" y="150" width="72" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="248" y="168" font-size="12" fill="var(--text-2)" text-anchor="middle">PWM / timer</text>
  <text x="248" y="182" font-size="12" fill="var(--text-2)" text-anchor="middle">drive output</text>
  <rect x="312" y="90" width="72" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-dasharray="4 3"/>
  <text x="348" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">Watchdog</text>
  <text x="348" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">timeout reset</text>
  <line x1="86" y1="112" x2="112" y2="54" stroke="var(--gray-4)"/>
  <line x1="86" y1="112" x2="112" y2="170" stroke="var(--gray-4)"/>
  <line x1="184" y1="112" x2="212" y2="54" stroke="var(--gray-4)"/>
  <line x1="184" y1="112" x2="212" y2="112" stroke="var(--gray-4)"/>
  <line x1="184" y1="112" x2="212" y2="170" stroke="var(--gray-4)"/>
  <line x1="284" y1="112" x2="312" y2="112" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="20" y="210" font-size="12" fill="var(--text-2)">sample → interrupt → compute → PWM: the closed loop</text>
</svg>
```

### 一句话
The MCU is the most numerous chip in the car: one integrated single-chip computer trading peak performance for millisecond-level deterministic response.

### 使用场景
**什么时候用**
- Point control tasks in body, powertrain and chassis domains
- Hard-determinism loops: current control, valve actuation
- High-safety nodes with lockstep dual cores
- Multiple analog sampling channels and multiple PWM outputs cooperating on one chip (battery sampling and balancing, pump and valve loops)
- Nodes that must meet a functional-safety level, be diagnosable and reach a safe state after a fault

**什么时候不用**
- Image processing, AI inference, multi-application OS — use a SoC
- Tasks simple enough for discrete logic or smart actuators
- Large graphics or high-frame-rate multi-camera input — on-chip RAM and display paths fall short
- Frequent large OTA packages or multi-application isolation — storage and memory management fall short

### 主线位置
当前: 4
标题: Chips from requirement to vehicle
说明: The MCU is the star of board integration — power, peripherals and protection all orbit it

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **Automotive SoC**：the MCU sells determinism, the SoC sells compute; low clock but controlled latency versus high clock but scheduler-dependent response — the difference is the real-time-versus-compute trade.
- vs **DSP**：a DSP is optimized for multiply-accumulate; historically it ran motor control, but modern MCUs integrate DSP-class instructions and the boundary is narrowing (see [[dsp]]).
- vs **Real-time core inside a SoC**：some automotive SoCs embed real-time cores for control; an independent MCU differs in having its own power, clock and failure domain, so one dead chip does not drag the other down and cross-domain isolation and diagnostics are stronger.
- vs **Consumer MCU**：same instruction sets maybe, but automotive parts add lockstep cores, ECC memory, wider temperature and AEC-Q qualification — the same IP core does not mean the same reliability.

### 选择题
A window-lift controller shows "mysterious resets"; the reset-source register reads watchdog. What is the most likely mechanism?
- A. Battery voltage fluctuation physically damaged the MCU
- B. Program-memory bit flip or software runaway stopped the feeding of the dog
- C. PWM output overload burned a peripheral
- D. Too many CAN messages jammed the bus
答案: B
解析: A watchdog reset means "the program failed to feed within the window" — root causes are usually memory bit flips (aged Flash cells or interference) or software dead loops. A is permanent damage, not "occasional"; C burns the board instead of resetting; D affects communication, not local feeding.

### 接下来学什么
- [[chip-level-safety]] —— why safety MCUs run the same code on two cores
- [[can-bus]] —— the MCU's outward language: the CAN controller and the bus
- [[automotive-soc]] —— the other pole when tasks outgrow MCU compute

### 来源
- Microcontroller architecture and real-time systems textbook (name reference)
- Automotive MCU technical white paper (name reference)
