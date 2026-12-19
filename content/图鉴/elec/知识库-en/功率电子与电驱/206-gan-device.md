## 206. GaN Power Device

- id: `gan-device`
- 主题: `t2`

### 你可能会说

> GaN and SiC are both wide-bandgap — why does one do fast chargers and the other e-drives?

### 是什么
GaN (gallium nitride) power devices, with a lateral structure (current flows laterally near the material surface) and extremely high electron mobility, own the mid-voltage ultra-high-frequency niche. They exist because below several hundred volts some applications want faster switching and lower switching loss than even SiC — shrinking inductors and capacitors to the extreme (the fast-charger and high-frequency DC-DC volume race). They share the wide-bandgap family with SiC but split the work differently: SiC goes high-voltage high-current, GaN goes high-frequency small-volume.

### 别名
Gallium nitride transistor、GaN HEMT、lateral power device、enhancement-mode GaN (e-mode GaN)、normally-off GaN

### 正文分点
#### Principle
The mainstream structure is the HEMT (high-electron-mobility transistor — a two-dimensional electron gas forms at the heterojunction interface and conducts laterally): mobility far exceeds silicon and SiC, switching transitions complete in nanoseconds with tiny loss. The lateral structure brings two traits: conduction runs in the surface layer (thin and fast, with heat exiting through the bottom package), and there is no body diode (reverse conduction uses the device's own behavior, so reverse-recovery loss is small). Automotive GaN is enhancement-mode (normally off) — safer than early depletion-mode parts.

The material-level chain goes one step further: GaN's bandgap is about 3.4 eV (silicon about 1.1 eV, SiC about 3.2 eV — common textbook values), and its critical breakdown field is roughly ten times silicon's order of magnitude. For the same withstand voltage the drift region can be thinner, so on-resistance and parasitic capacitance fall together — a smaller device means smaller gate charge and output capacitance, hence faster switching. That is the physical starting point of "high frequency + low loss".

The 2DEG is the key: when AlGaN and GaN are stacked, spontaneous and piezoelectric polarization at the interface pull out a high-density electron sheet even without doping (sheet density typically on the order of 10¹³ cm⁻², indicative). Its mobility is high (typically about 1500–2000 cm²/(V·s), indicative), and with no doping scattering it delivers low on-resistance and fast switching. The price: electrons travel only along the interface, so current capability grows by widening the chip rather than deepening the channel — the lateral structure is why GaN struggles with high current, and the root reason for its division of labor with SiC.

How to achieve normally-off is the key engineering fork. Early GaN was depletion-mode (normally on — it needed a negative gate bias to turn off, so a lost drive supply meant conduction, a shoot-through risk); two routes followed — p-GaN gate enhancement mode (a p-type layer under the gate depletes the 2DEG, so positive gate voltage turns it on) and cascode (a depletion-mode GaN in series with a low-voltage silicon MOSFET). Automotive mainstream is the former, with drives close to a conventional MOSFET; cascode is more forgiving on drive but adds a silicon die. Check the route in the datasheet first — drive parameters and failure modes differ.

#### What it does
On-vehicle posts: OBC PFC and DC-DC stages (high frequency shrinks transformers severalfold), 12V/48V small-power conversion, lidar drivers. Power range sits at hundreds of watts to a kilowatt-class — the 800V traction main switch remains SiC land (current-capability gap, industry figures as of 2026), and GaN is pushing upward but is not yet the mainstream choice.

The common thread is clear: below several hundred volts, below a kilowatt or so, but extremely sensitive to volume or switching speed. The OBC PFC stage is typical — a totem-pole bridgeless PFC (a topology that replaces the rectifier bridge with two high-frequency legs) demands that the legs endure high dv/dt at high frequency; silicon MOSFET body diodes cannot recover fast enough and SiC is expensive, which is exactly GaN's slot; the downstream LLC pushes frequency up, shrinking the transformer and resonant inductor (see [[pfc-circuit]], [[llc-resonant-converter]]).

Get the voltage classes straight: automotive GaN's mainstream rating is the 650V class, covering the PFC bus of 400V-platform OBCs; 80–150V low-voltage GaN serves 48V-bus small-power conversion at MHz-class frequencies. 12V/48V conversion, on-board USB-C fast charging and lidar's nanosecond pulse drives are all extensions of the "small power + high frequency" line (lidar belongs to [[lidar-sensor]]). Higher ratings are advancing, but automotive mass production is still mid/low voltage (typical magnitudes).

#### Key metrics or failure modes
Three anchors: switching-frequency ceiling (nanosecond transitions, hundreds of kHz to MHz), gate-drive requirements (narrow voltage window — overshoot kills, tiny design margins), and dynamic on-resistance (resistance briefly rises after high-voltage switching; high-frequency high-current designs must account for it). Typical failure scene: drive overshoot punctures the gate — GaN gate tolerance is far below Si/SiC MOSFETs, and "driving GaN with MOSFET habits" almost guarantees failure.

Dynamic on-resistance deserves its own note: after a high-voltage switching event, GaN's on-resistance briefly rises above the static value and then recovers — current collapse in the trade, rooted in surface and buffer traps capturing electrons. It does not kill the device immediately, but it makes conduction loss underestimated — sizing heat from the static resistance can leave junction temperature higher than expected; calculations should use measured dynamic-resistance curves (indicative, measurement governs).

Reverse conduction is easy to miss too: GaN has no body diode, so during dead time current can only flow backward through the channel (third quadrant); the drop is higher than a silicon MOSFET body diode, and the longer the dead time, the larger that loss. This differs from the silicon intuition of "freewheeling through the body diode", so dead-time design and synchronous-rectification timing must be recalculated (see [[pwm-modulation]]).

#### Key parameters and typical magnitudes
Parameters usually checked at selection, by magnitude (typical magnitudes; the datasheet governs):
- Voltage rating: automotive mainstream 650V class; 80–150V class for 48V conversion; higher ratings advancing.
- On-resistance: 650V parts commonly tens of milliohms to just over a hundred milliohms, varying with current rating and chip area — larger area means larger capacitance, so smaller is not always better.
- Gate window: threshold about 1–2V, recommended turn-on about 5–6V, absolute maximum gate voltage usually only around 7V — not the ±20V of silicon MOSFETs.
- Switching time: nanosecond class; switching frequency hundreds of kHz to MHz, with the ceiling often set by drive, magnetics and EMI together (see [[emi-emissions]]).
- Junction-temperature limit: typically 150°C class; long-term operation needs derating (see [[derating-design]]).

#### Drive and protection
GaN drive discipline boils down to three rules:
- Guard the voltage window: turn-on voltage per the datasheet (typically 5–6V), absolute maximum gate voltage only around 7V, overshoot must be suppressed on the PCB — add a clamp die, shorten the gate loop.
- Use a dedicated driver: GaN-specific drivers offer faster edges, configurable drive strength and Miller clamps to match nanosecond switching; moving a silicon MOSFET driver over tends to "switch, but not well" (see [[gate-driver-ic]]).
- Keep loop inductance low: the faster the switching, the more the di/dt drop on the source trace "pushes back" on the gate, slowing switching and causing ringing.
Two hard constraints on the protection side: short-circuit withstand is shorter than an IGBT's (indicative), so over-current protection must be hardware-fast in the driver rather than waiting for software sampling (see [[power-fault-protection]]); and with no avalanche capability, turn-off spikes and surge energy must be absorbed by clamps and snubbers.

#### Division of labor with SiC
The opening question: both are wide-bandgap, so why does one do fast chargers and the other e-drives? Structure decides the division (industry figures as of 2026).
- Voltage: GaN mainstream is the 650V class, covering 400V-platform OBC and low-voltage conversion; SiC spans 650V up to 1200V/1700V and beyond, and the 800V e-drive is its home turf (see [[sic-mosfet]]).
- Current: GaN grows current by widening and paralleling chips, making heat hard to spread evenly; SiC's vertical structure naturally suits high-current modules.
- Frequency: GaN reaches MHz, SiC mainstream is tens to a hundred-plus kHz — GaN is an order faster.
- Cost: GaN can be grown on silicon substrates and amortized over large silicon fabs; SiC needs single-crystal silicon-carbide substrates, whose cost and defect density have long been the bottleneck.
In one line: GaN wins on frequency and mid/low voltage, SiC wins on voltage and current.

#### Quality and reliability
Automotive qualification follows the same logic as other semiconductors: device-level reliability qualification first (high-temperature reverse bias, high-humidity high-temperature reverse bias, temperature cycling, power cycling and so on — see [[aec-q100]]), then life calculation against the vehicle mission profile (see [[mission-profile]]). GaN's special items cluster in three places: gate bias and over-voltage tolerance, long-term stability of dynamic on-resistance (trap effects vary with switching history), and long-term degradation under high dv/dt.

Field triage looks at drive waveforms first (gate overshoot, ringing, abnormal plateau voltage — drive problems account for most GaN failures), then heat and resistance (separating device degradation from cooling failure), and finally the bus (turn-off spikes exceeding voltage margin will puncture the device). Criteria come from the device specification and vehicle qualification documents.

#### When not to use it
High-current high-voltage main switches (traction inverters) take SiC; line-frequency rectification and slow switching stay on silicon; and for teams without drive-design depth, GaN's narrow margins are risk, not performance.

Two more boundaries: first, applications needing strong over-voltage or avalanche tolerance — GaN has no avalanche rating, so inductive-load turn-off and long-cable surge energy must be absorbed externally; second, cost-sensitive mass platforms with modest switching frequency — GaN's value comes from pushing frequency up to buy volume, and when frequency is not needed silicon is more direct. Mid/low voltage, high frequency and volume sensitivity must hold at the same time for GaN to be the right call.

#### Boundaries
This card covers the GaN device itself: material and structure, parameters and drive discipline, the division of labor with SiC, and reliability points.

Material physics belongs to [[semiconductor-materials]]; device comparisons to [[sic-mosfet]], [[igbt]] and [[power-diode]]; drive to [[gate-driver-ic]] and isolated supply to [[isolated-supply]]; packaging to [[power-module-packaging]] and thermal design to [[power-thermal-design]]; topologies to [[onboard-charger]], [[pfc-circuit]], [[llc-resonant-converter]] and [[dc-dc-converter]]; protection to [[power-fault-protection]]; EMC to [[emi-emissions]] and [[pcb-layout-emc]]; automotive qualification to [[aec-q100]]. Vehicle-level models and market content belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="GaN lateral structure: source, gate and drain on the surface with a two-dimensional electron gas conducting laterally, annotated nanosecond switching, high frequency, and the narrow gate window">
  <text x="200" y="16" font-size="12" fill="var(--text-2)" text-anchor="middle">GaN: lateral conduction · nanosecond switching</text>
  <rect x="40" y="50" width="200" height="20" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="140" y="64" font-size="12" fill="var(--text-2)" text-anchor="middle">GaN layer (surface)</text>
  <rect x="40" y="70" width="200" height="20" rx="3" fill="var(--brand)" opacity="0.3" stroke="var(--brand)"/>
  <text x="140" y="84" font-size="12" fill="var(--text-2)" text-anchor="middle">2DEG · lateral conduction</text>
  <rect x="40" y="90" width="200" height="24" rx="3" fill="var(--surface)" stroke="var(--gray-4)"/>
  <text x="140" y="106" font-size="12" fill="var(--text-2)" text-anchor="middle">substrate</text>
  <rect x="60" y="34" width="24" height="18" rx="3" fill="var(--surface)" stroke="var(--border)"/>
  <text x="72" y="30" font-size="12" fill="var(--text-2)" text-anchor="middle">source</text>
  <rect x="128" y="34" width="24" height="18" rx="3" fill="var(--brand)" stroke="var(--brand)"/>
  <text x="140" y="30" font-size="12" fill="var(--text-2)" text-anchor="middle">gate</text>
  <rect x="196" y="34" width="24" height="18" rx="3" fill="var(--surface)" stroke="var(--border)"/>
  <text x="208" y="30" font-size="12" fill="var(--text-2)" text-anchor="middle">drain</text>
  <path d="M 84 60 H 128 M 152 60 H 208" stroke="var(--orange)" stroke-width="3"/>
  <path d="M 260 50 v 90" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="280" y="46" width="104" height="40" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="332" y="64" text-anchor="middle">switching: ns class</text>
    <text font-size="12" x="327.4" y="78" text-anchor="middle">frequency: 100 kHz–MHz</text>
    <rect x="280" y="96" width="104" height="44" rx="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-dasharray="4 3"/>
    <text font-size="12" x="332" y="114" text-anchor="middle">narrow gate window</text>
    <text font-size="12" x="332" y="130" text-anchor="middle">overshoot kills</text>
  </g>
  <text x="200" y="150" font-size="12" fill="var(--text-2)" text-anchor="middle">no body diode · tiny reverse-recovery loss</text>
  <text x="200" y="200" font-size="12" fill="var(--text-2)" text-anchor="middle">territory: OBC · fast charge · small HF conversion</text>
</svg>
```

### 一句话
GaN's lateral structure and electron gas push switching to nanoseconds — champion of the mid-voltage high-frequency volume race, still chasing the high-current high-voltage lane.

### 使用场景
**什么时候用**
- High-frequency OBC and DC-DC stages for extreme power density
- Fast chargers and 12V/48V small-power conversion
- Nanosecond drives such as lidar
- High-frequency leg topologies such as totem-pole bridgeless PFC

**什么时候不用**
- Traction main switches — SiC fits better
- Line-frequency slow switching — silicon is cheaper
- Teams without drive-design depth — narrow margins are risk
- High-current high-voltage main switches and places demanding short-circuit withstand
- Applications needing avalanche capability or strong over-voltage tolerance — GaN has no avalanche rating
- Cost-sensitive mass platforms whose switching frequency is not high

### 主线位置
当前: 2
标题: Power chain: battery to wheels
说明: GaN is the high-frequency newcomer in the power-conversion link

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **SiC MOSFET**：both are wide-bandgap, but GaN is lateral + mid/low-voltage high-frequency while SiC is vertical + high-voltage high-current (see [[sic-mosfet]]) — "both wide bandgap" does not mean interchangeable.
- vs **Silicon MOSFET**：silicon is vertical with a body diode and reverse recovery; GaN is lateral with no body diode — different high-frequency losses and different drive margins.
- vs **Normally-on vs enhancement mode**：early GaN conducted at zero gate volts (normally on — complex drive, shoot-through risk); automotive mainstream is enhancement (normally off) — the safety precondition.
- vs **Cascode**：cascode is a "low-voltage silicon MOSFET + depletion-mode GaN" series normally-off approach; p-GaN enhancement is the native normally-off route — both are normally off, but drive behavior and failure modes differ.
- vs **GaN RF devices**：also GaN HEMTs, RF devices mostly use silicon-carbide substrates for heat and frequency while power devices mostly use silicon substrates for cost — same material name, different substrate and application.

### 选择题
An 800V e-drive program proposes GaN for the main switch. The most accurate technical judgment?
- A. GaN and SiC are directly interchangeable
- B. GaN excels at mid/low-voltage high frequency; the 800V high-current main switch remains SiC's mainstream choice while GaN pushes upward
- C. GaN cannot be used in e-drives at all
- D. GaN must be cheaper than SiC
答案: B
解析: GaN's lateral structure and current capability place it at mid/low-voltage high frequency; per 2026 industry practice the 800V inverter main switch is SiC. A ignores structure, C overstates, D contradicts the cost reality.

### 接下来学什么
- [[sic-mosfet]] —— the wide-bandgap representative at high voltage
- [[onboard-charger]] —— GaN's home on the vehicle
- [[semiconductor-materials]] —— the physics of wide bandgaps
- [[gate-driver-ic]] —— driving a narrow gate window
- [[power-module-packaging]] —— packaging for high-frequency high current

### 来源
- GaN power device white paper (name reference)
- On-vehicle high-frequency conversion application report (as of 2026, name reference)
