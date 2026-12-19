## 136. Low-Power Design

- id: `low-power-design`
- 主题: `t1`

### 你可能会说

> The car is parked overnight and the battery is flat by morning — who was secretly draining it?

### 是什么
Low-power design is the whole methodology of making electronic modules consume almost nothing when idle: sleep domains, wake-source management, power-tree shutdown, quiescent-current budgeting. It exists because after the vehicle powers down, dozens of modules still hang on constant power (anti-theft, gateway, key sensing, diagnostic wake) — any single runaway quiescent current, accumulated over weeks of parking, drags the battery down.

This happens on three levels: the silicon's sleep mode sets the floor, the module's surrounding circuitry (divider resistors, pull-ups, regulator quiescent current) sets the actual number, and the vehicle-level budget decides how much each module is allowed.

### 别名
Power management、Sleep design、Quiescent-current control、Low-power circuit design、Sleep-wake design、Dark-current management

### 正文分点
#### Principle
Power decomposes into three tiers: active power (computing, scaling with frequency and voltage squared), standby power (clocks stopped, rails alive), sleep power (only the wake-monitoring circuit alive). Three levers: (1) divide voltage and power domains — dead domains get cut off entirely; (2) clock gating — idle modules lose their clocks; (3) trimming wake sources — keep only the necessary monitors (a specific bus message or a physical button), everything else asleep. Quiescent current is a hard item in the vehicle electrical budget, graded in milliamps or microamps.

The tiers differ by orders of magnitude: active power comes from charging and discharging switched capacitance, roughly proportional to voltage squared and clock frequency; standby power is leakage with clocks stopped; sleep power is only the wake logic and the real-time clock. That fixes the ordering: cut rails off first, then gate clocks, and only then talk about code.

#### Sleep hardware: power domains, isolation and retention
Making a chip able to "partially power down" means splitting its supply into domains: a always-on domain (wake logic, real-time clock, retention registers, monitor comparators) that keeps power in sleep, and switchable domains (CPU core, peripherals, analog front end) cut by on-die power switches. Signals crossing the boundary must be clamped to a defined level by isolation cells, otherwise a floating input dumps current into the next stage; state that must survive uses retention registers held by a small always-on supply — area and leakage are charged separately.

The finer the domains, the more can be switched off — but power switches, isolation cells and level shifters all cost area and leak, and the reset sequence gets more complex. In practice domains are cut by "function block + wake relationship": blocks woken by the same source share a domain, and domains with tight wake-latency targets keep fewer cut levels.

#### What it does
The typical sleep sequence: vehicle powers down → gateway broadcasts network sleep (see [[network-management]]) → each module saves state into non-volatile storage (see [[eeprom-nvram]]) → switches to the sleep power domain, leaving only the wake listener → a wake event (key, charge port, bus message) triggers staged power-up. Whether two weeks of parking ends in a flat battery is decided by every link's quiescent current on this chain.

At a single node the same picture is a state machine: run → prepare to sleep (stop traffic, shut peripherals, save state, switch load rails) → sleep → wake (power-up, initialization, restore) → run. Transitions need timeouts and fallbacks: a peripheral that will not shut down (mid-ADC conversion, mid-Flash write) cannot be forced asleep; on wake, an unstable supply must lead back to a safe state first.

#### Wake sources and the wake path
The wake sources are a table: ignition and key signals, RF listening for passive entry, charge-port insertion (control pilot or charge wake), CAN/LIN traffic, the diagnostic tool, timer wake (real-time clock), safety events such as crash. Each source maps to a circuit that "must stay alive", and that circuit's quiescent current is the price of the source.

Event wake must react fast (key press, door-handle pull is felt by the user), at the cost of keeping the listening front end powered; timer wake can run at long intervals, at the cost of the wake energy amortized over the period. Ask first "must this be answered in real time?" — anything that can be timed should not be an event wake.

False wakes are the sneakier problem: bus noise, contact bounce or a badly set threshold wakes a module, which then runs a full power-up initialization — seconds of active current can outweigh hours of sleep. Filter and debounce the front end, confirm on wake, and go straight back to sleep if it was not a real event.

#### Software: ordering and traps around sleep entry
The first rule is "switch off, then sleep": stop the ADC, shut the reference and internal clocks, stop the PLL, close the debug interface (production units), drive unused pins to defined levels and disable their pull-ups. The order is data path first, then clocks, then power domains; reversed, it leaves an intermediate state of "clock gone, bus still hanging out there".

The classic trap is the check-to-sleep race: the software checks that no event is pending and then executes the sleep instruction, and an event arrives between the two steps — the interrupt is pending, the chip is asleep, and the system looks dead until the next wake source. The fix is to put "set sleep bit" and "enable interrupts" in the same critical section.

Watchdogs also fight sleep: a window watchdog gets no service while asleep, so before sleeping it must be handed over to a low-power timer or an external watchdog, or the module resets the moment it goes down; if it really runs away, the wake-up is identified afterwards via the reset-reason register.

#### Where dark current comes from
Sleep current is not just "the chip's sleep-mode current": everything on the board is on the ledger — regulator quiescent current (microamps to milliamps, typical order), divider sampling resistors (12 V across two 10 kΩ resistors is 0.6 mA, a calculated value — often orders of magnitude above the sleep current of a whole MCU), pull-ups and pull-downs, level shifters, capacitor leakage, ESD-diode reverse leakage, MOS off-state leakage, transceiver standby current. Every milliamp needs an owner at review.

Temperature is the amplifier for dark current: leakage rises roughly exponentially with junction temperature, and capacitor and dielectric leakage worsens with heat too; sleep current must therefore be measured hot — passing at room temperature does not mean passing in the vehicle (the two ends may differ by several-fold to tens of times, indicative).

Locating it: on the vehicle, watch total current with a clamp and pull fuses or disconnect connectors module by module; on the board, insert jumpers or a milliammeter in series with each rail and bisect. Do not forget "how long until it settles" — a module only reaches its lowest sleep current after network silence plus timeout; confirm steady state first (minutes to tens of minutes, indicative).

#### Splitting and accepting the budget
Work backwards from the vehicle target: battery capacity and "must survive N days" set the whole-vehicle current ceiling (e.g. a 60 Ah battery, half its capacity usable, 30 days of parking gives about 42 mA average, a calculated value — with margin left for self-discharge, aging and low temperature), then split that by module count and criticality. Leave margin: new features, aftermarket fits and batch variation all push the number up.

Every allocation must become an acceptance item: measurement conditions (voltage, temperature, settling time, network state), limits (typical and maximum), method and uncertainty. Accept by item — "watch the car for one night" proves only that this night did not drain, not that the margin is sufficient.

#### Key metrics or failure modes
Four anchors: quiescent-current budget (a few milliamps per module × dozens of modules = the whole-vehicle sleep draw), wake latency (directly user-perceived), state-save integrity (losing state in sleep = abnormal behavior on waking), and wake-source reliability (false wakes burn power for nothing). Typical failure scene: a module's sleep software path is defective (a peripheral never properly shut down), its quiescent current an order of magnitude over budget, and the battery dies after one week parked — diagnosis uses a current clamp with modules disconnected one by one; "whichever removal makes the vehicle current drop is the suspect".

The four anchors become measurable: quiescent current splits into the steady value and the time to reach it; wake latency splits into hard-wired and bus paths; state save checks whether the state can be fully written inside the power-down window and the verify pass rate; wake sources check that what should wake does, and how many false wakes occur (per day, indicative).

There is also "sleeps but cannot wake": the sleep policy switches off the wake source itself (transceiver unpowered yet the design expects a bus wake), or the post-wake initialization order is wrong. The field symptom is a remote control that does nothing and needs a power cycle; only wake logs and the reset-reason register explain it.

#### When not to use it
Safety-related modules must not sleep so deep they cannot recover quickly — wake latency trades against functional safety (an emergency-call unit must stay reachable); continuously working sensor nodes cannot sleep either — power management is "by need", not "the lower the better".

Several more classes need care: continuous monitoring required by regulation or safety duty (crash detection, battery-pack monitoring, emergency-call standby) can be low-power but not cut off; an RF receive chain can listen at low duty cycle but must not truly switch off, or it cannot be called; insulation and contactor monitoring on the HV side belong to HV safety and power distribution (see [[hv-safety-discharge]], [[power-distribution]]). The test is: ask first "must something still happen while the rail is off?".

#### Boundary and adjacent topics
This card covers node-level (module and board) low-power design only: power decomposition, sleep mechanisms, the wake chain, software ordering, dark current and budget splitting. Bus-level sleep coordination belongs to [[network-management]], sleep-rail hardware to [[pmic]], state storage to [[eeprom-nvram]], the vehicle-level ledger to [[power-budget]], distribution to [[power-distribution]], MCU low-power modes to [[automotive-mcu]]; failure physics to [[chip-failure-mechanisms]], thermal cycling to [[aec-q100]] and [[mission-profile]], and the wake-latency constraints of functional safety to [[asil-functional-safety]].
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Sleep sequence and power ladder: power-down broadcast, state saved to non-volatile storage, sleep domain switch, wake listener; the ladder on the right shows current falling from milliamp-level running to microamp-level sleep">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Sleep: a staged power-down sequence</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="24" y="40" width="78" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="63" y="56" text-anchor="middle">power-down</text>
    <text font-size="12" x="63" y="70" text-anchor="middle">broadcast</text>
    <rect x="112" y="40" width="78" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="151" y="56" text-anchor="middle">save state</text>
    <text font-size="12" x="151" y="70" text-anchor="middle">to NVM</text>
    <rect x="200" y="40" width="78" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="239" y="56" text-anchor="middle">sleep domain</text>
    <text font-size="12" x="233" y="70" text-anchor="middle">cut idle rails</text>
    <rect x="288" y="40" width="78" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="327" y="54" text-anchor="middle">wake listener</text>
    <text font-size="12" x="327" y="68" text-anchor="middle">monitors only</text>
  </g>
  <path d="M 102 57 L 112 57 M 190 57 L 200 57 M 278 57 L 288 57" stroke="var(--gray-4)"/>
  <line x1="40" y1="190" x2="370" y2="190" stroke="var(--gray-4)"/>
  <rect x="60" y="110" width="80" height="80" rx="5" fill="var(--brand)" opacity="0.5"/>
  <text x="100" y="150" font-size="12" fill="var(--text-2)" text-anchor="middle">running</text>
  <rect x="160" y="140" width="80" height="50" rx="5" fill="var(--brand)" opacity="0.35"/>
  <text x="200" y="170" font-size="12" fill="var(--text-2)" text-anchor="middle">standby</text>
  <rect x="260" y="180" width="80" height="10" rx="5" fill="var(--brand)" opacity="0.25"/>
  <text x="300" y="176" font-size="12" fill="var(--text-2)" text-anchor="middle">sleep μA</text>
  <text x="100" y="204" font-size="12" fill="var(--text-2)" text-anchor="middle">mA level</text>
  <text x="200" y="204" font-size="12" fill="var(--text-2)" text-anchor="middle">small</text>
  <text x="63" y="104" font-size="12" fill="var(--text-2)">power ladder</text>
</svg>
```

### 一句话
Low-power design switches the parked car's electricity down tier by tier from milliamps to microamps — a battery that survives weeks of parking is the sum of every module's quiescent-current discipline.

### 使用场景
**什么时候用**
- Setting the whole-vehicle sleep-current budget and allocating per module
- Tracing parking-drain faults — locating by current clamp with module disconnections
- Designing the wake chain: sources, power-up order, state restore
- Reviewing the board-level dark-current list (regulator quiescent current, dividers, pull-ups)
- Defining the MCU low-power modes and peripheral-shutdown checklist

**什么时候不用**
- Safety modules needing fast reachability — deep sleep trades wake latency for safety
- Sensor and monitor nodes that must run continuously
- Continuous monitoring required by regulation or safety duty — low power, not power-off
- RF receive chains that must stay wakeable — low-duty listening, not deep shutdown

### 主线位置
当前: 4
标题: Chips from requirement to vehicle
说明: Power discipline lands at integration — power tree, clocks and wake sources in three coordinated lines

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **PMIC**：the PMIC is the supply hardware (see [[pmic]]); low-power design is the strategy of how that hardware is used — one PMIC yields different power under different sleep strategies.
- vs **Active power optimization**：that is "saving while working" (frequency-voltage scaling); this card is "approaching zero when idle" — different levers entirely.
- vs **Network management**：the NM protocol broadcasts "time to sleep" (see [[network-management]]); low-power design handles "how each module saves after sleeping" — the division is announce versus execute.
- vs **Static current vs leakage current**：static current is the total draw a module takes from the battery in sleep (a system metric, budgeted); leakage is the physical loss of devices and insulation (worsening with temperature) — one is the ledger, the other a loss item in it.

### 选择题
A vehicle occasionally shows a drained battery after two weeks parked; a module's sleep behavior is suspected. The most effective localization method?
- A. Fully charge and watch for two weeks
- B. Monitor vehicle sleep current with a clamp, disconnect modules one by one to find the step change
- C. Upgrade all vehicle software
- D. Replace the battery
答案: B
解析: "Whichever disconnection drops the current is the suspect" is the standard localization for sleep-current overrun — clamp plus sequential disconnection converges to one module. A/C/D wait or treat wholesale, with no localization power.

### 接下来学什么
- [[network-management]] —— where the sleep broadcast comes from
- [[pmic]] —— the hardware basis of sleep domains
- [[eeprom-nvram]] —— where saved state lands
- [[power-budget]] —— how the sleep-current budget is split
- [[automotive-mcu]] —— MCU low-power modes and the clock tree

### 来源
- Embedded low-power design textbook (name reference)
- Vehicle static-current management white paper (name reference)
