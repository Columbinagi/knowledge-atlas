## 220. DC-DC Converter

- id: `dc-dc-converter`
- 主题: `t2`

### 你可能会说

> The battery carries 400V, but all the low-voltage equipment wants 12V — what does this "step-down station" look like?

### 是什么
The vehicle high-voltage DC-DC converter (converting the several-hundred-volt battery into the 12V/48V low-voltage network, replacing the alternator of combustion cars) is the bridge between high- and low-voltage worlds. It exists because the high-voltage battery and low-voltage distribution are two insulated voltage domains — power steering, pumps and low-voltage ECUs all run on 12V, and a continuous, reliable, isolated, efficient converter must supply them. It is also the vehicle's safety boundary: every LV power-up and every ECU feed passes through this barrier, and barrier failure exposes the occupants and LV devices directly to high voltage.

### 别名
DC/DC converter、HV-LV converter、Auxiliary power converter

### 正文分点
#### Principle
The mainstream topology is isolated (a high-frequency transformer separating the domains, secondary rectified output): the primary switches chop DC into high-frequency AC, the transformer steps it down across the isolation barrier, and the secondary rectifies and filters the output. Isolation is a hard requirement — the low-voltage network must be galvanically separated from the high-voltage system (safety regulation and fault containment). High switching frequency (tens to hundreds of kHz) keeps the transformer compact. Power runs 1–3 kW class (covering the vehicle's LV load, common configuration as of 2026).

Why isolation is a hard requirement comes down to grounding: the HV system is floating — not tied to the chassis, with insulation monitored against ground — while the LV network is chassis-grounded. Without galvanic separation between the two, any HV-to-chassis insulation fault would put high voltage onto the 12V network. Isolation is not a bonus for reliability; it is the safety floor that keeps the two grounding worlds apart — a transformer transfers energy, not potential. Voltage feedback crossing the barrier also needs optocouplers, digital isolators or an auxiliary transformer winding (see [[isolated-supply]]).

Switching frequency is a trade between size and loss: transformer and filter inductor shrink as frequency rises, while switching loss rises with it. To stay efficient at high frequency, switching must happen near voltage or current zero crossings (soft switching) — the reason LLC-resonant topologies became mainstream on board (see [[llc-resonant-converter]]). Output is regulated in a closed loop: the LV voltage is sensed and fed back across the barrier to the primary, where duty cycle, phase shift or frequency is adjusted; synchronous rectification (MOSFETs instead of diodes) keeps secondary conduction loss down at high current.

#### Topology spectrum
The HV-to-12V stage cannot use a non-isolated buck — because of the isolation hard requirement above. The isolated family, roughly by power: flyback (tens of watts to a hundred watts — module-internal auxiliary supplies), forward and push-pull, half-bridge and full-bridge, phase-shifted full bridge (phase shift gives zero-voltage turn-on; good at high current and heavy load), LLC resonant (variable-frequency soft switching; efficient over a wide input range). The 1–3 kW mainstream on board is "LLC plus synchronous rectification", with phase-shifted full bridges as an alternative; bidirectional designs use CLLC or dual-active-bridge (DAB) variants that can transfer energy both ways.

No topology wins everywhere: LLC is efficient at its nominal point with small magnetics, but over a wide input range the gain curves steepen at both ends and holding soft switching at light load needs dedicated design; the phase-shifted full bridge dominates at heavy load, while light-load efficiency and circulating loss take extra effort.

#### What it does
Continuously powers the LV network (the alternator's successor); some designs run reverse (LV pre-charging or emergency feeding of the HV battery); in 48V mild-hybrid systems it converts bidirectionally between 48V and 12V. It is the vehicle's least-interruptible power device outside the heart — when it stops, the LV network collapses within seconds.

The load profile on the LV side sets its rating: steering assist, brakes, suspension, pumps and fans are pulsed loads — small most of the time, huge when they actuate — while cabin, lighting and ADAS domain controllers are continuous loads; the DC-DC is sized on the average, and peak gaps are covered by the battery and output capacitance (see [[power-budget]]). Once it stops, the LV network can usually hold only minutes on the battery (indicative), and critical loads need a backup path (see [[fail-operational]]).

#### Key parameters and typical magnitudes
The input side follows the battery platform: a 400V platform works across roughly 240–430V, an 800V platform roughly 550–850V (typical magnitude, indicative, defer to the datasheet), covering the battery from low SOC to full charge. The output is nominally 12V; the actual regulation point usually sits at 13.5–14.4V, adjusted with battery chemistry, temperature and charging strategy (typical magnitude) — not because a lower output saves energy, but to keep the battery at a chargeable float level. Power is 1–3 kW class, efficiency typically 94%–97% (industry convention, varying with load point), switching frequency typically 100–300 kHz (indicative).

Two conventions are easy to miss. Output current: 2kW at 13.5V is about 150A (calculated) — secondary rectifiers, output terminals and bus capacitors are all high-current parts, and loss scales with current squared. Dynamic response: the allowed sag depth and recovery time on a load step are set by the OEM LV spec; public sources give no unified figure (not public), and designs rely on output capacitance, loop bandwidth and the battery to hold. Isolation withstand voltage and insulation resistance are qualified by corporate standards and type tests; specific levels are not public.

#### How it is used: working behaviour in the vehicle
Once installed it is not an isolated box but a "dual supply" in parallel with the 12V battery: the DC-DC holds the rail and replenishes energy, the battery absorbs transient high current. When steering, suspension or brake valves actuate, the load far exceeds the average output and the gap is covered by the battery; with its output slightly above the battery's open-circuit voltage, the DC-DC supplies loads and charges the battery at the same time. This parallel arrangement also explains "the battery is aged, yet the DC-DC is supplying and the voltage still dips" — a battery with raised internal resistance cannot hold the transient.

Operating timing is scheduled by the vehicle controller: after power-up the 12V battery first completes LV self-checks, and the DC-DC is enabled only after HV power-up and precharge complete (see [[precharge-circuit]]); it runs throughout driving and charging, and is shut down at sleep, where its own quiescent current must fit the vehicle quiescent budget (milliamp class, indicative).

Historical reference: the alternator on a combustion car is driven by the engine, its output fluctuating with speed and weakest at idle; the DC-DC is fed by the HV battery and holds regulation from standstill to highway speed.

#### Loss, efficiency and heat
The efficiency account decomposes loss: primary switch conduction and switching loss, copper and core loss in the transformer and resonant inductor, conduction loss in secondary synchronous rectifiers, gate-drive loss, plus corner terms such as dead time and parasitic-capacitance charge and discharge. High-current 12V output makes the secondary the loss leader — at the same power, a lower voltage means a higher current, and the current-squared-times-resistance term dominates.

Judge efficiency on a weighted duty cycle rather than the peak: the nominal point and a light urban-load point can differ by several percentage points (efficiency map, indicative). All loss becomes heat, removed through the power modules, substrate and cold plate (see [[power-thermal-design]] and [[power-module-packaging]]); when junction temperature at the hottest operating point crosses the limit the unit derates — visible as the rail sagging under heavy LV load while the battery discharges instead.

#### Key metrics or failure modes
Four anchors: output stability (the supply reference for every LV device), efficiency (a heavy consumer among always-on equipment), isolation reliability (barrier failure means HV into LV — a top-tier safety event), and dynamic response (voltage dip depth when loads step, e.g. steering assist engaging). Typical failure scene: output sag triggering LV undervoltage resets — "all electronics reboot while driving"; correlate DC-DC output with load steps.

Unpacking failure as a chain makes diagnosis easier. Output side: a failed feedback loop drives overvoltage and burns LV equipment; the bus capacitor's equivalent series resistance (ESR) rises with age, ripple grows and load capability drops, so end-of-life first shows as "sag under heavy load". Input side: bus over- or undervoltage protection trips and the unit stops delivering. Thermal side: blocked cooling, a failed pump or fan, a dried-out thermal interface trigger over-temperature derating. Isolation side: Y-capacitors, transformer insulation or isolated feedback devices failing show up as insulation-monitoring alarms or abnormal leakage current — these require stopping for inspection.

Field criteria are layered by "recoverable or not": recovering once temperature falls or load drops means thermal protection is working; dips that persist through repeated restarts point to the output stage and feedback; dips that appear only on specific load actuation call for measuring the load step and the output capacitance. Read DTCs and voltage, current and temperature samples, then compare input-output voltage difference and efficiency — usually enough to locate device ageing, heat or an over-budget load.

#### Quality and defects
Production quality watches four spots: power-stage solder joints and bond wires (power- and thermal-cycle fatigue), bus capacitors (the life bottleneck — one step hotter cuts life noticeably), magnetics and potting (vibration, humid heat and partial discharge), terminals and connectors (contact resistance and fretting at high current). Conformal coating guards against humid heat and salt mist; EMC consistency guards against switching noise — dv/dt at the switching nodes couples to the LV side through transformer parasitic capacitance and is one of the main sources of conducted emissions in the vehicle (see [[emc-overview]]).

#### When not to use it
Board-level LV regulation (a few watts) uses LDOs or small on-board DC-DCs; the HV-to-LV high-power stage itself is irreplaceable — there is no alternative, only topology and device choices. Three further cases look similar but should not be assigned to it: AC-to-DC charging belongs to the on-board charger (see [[onboard-charger]]); signal and gate-drive isolation that transfers no kilowatts uses isolated supply modules (see [[isolated-supply]]); an 800V-to-400V high-voltage step-down feeding HV loads (e.g. an electric compressor) has both ends in the HV domain and does not carry the HV-to-LV isolation duty.

#### Boundary
This card covers only the isolated conversion chain from the HV battery to the 12V/48V LV network: why isolation is required, how to choose a topology, how to read the parameters, how it works with the rest of the vehicle, and how failures present. Soft switching and resonant networks belong to [[llc-resonant-converter]]; switching devices to [[igbt]] and [[sic-mosfet]]; gate drive and isolated supply to [[gate-driver-ic]] and [[isolated-supply]]; packaging and heat to [[power-module-packaging]] and [[power-thermal-design]]; protection to [[power-fault-protection]]; precharge to [[precharge-circuit]]; LV distribution to [[power-distribution]]; HV safety and discharge to [[hv-safety-discharge]]; vehicle transients to [[automotive-transients]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Isolated DC-DC structure: the battery's HV DC is chopped into AC, stepped down through the isolation transformer, rectified and filtered into 12V, with the isolation barrier and dynamic-response requirement annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">DC-DC: the bridge between HV and LV worlds</text>
  <rect x="18" y="60" width="70" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="53" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">HV battery</text>
  <text x="53" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">hundreds of V</text>
  <rect x="104" y="60" width="62" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="131" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">HF inverter</text>
  <text x="135" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">chop to AC</text>
  <circle cx="200" cy="85" r="24" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>
  <text x="204" y="89" font-size="12" fill="var(--text-2)" text-anchor="middle">transformer</text>
  <rect x="238" y="60" width="62" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="269" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">secondary</text>
  <text x="269" y="112" font-size="12" fill="var(--text-2)" text-anchor="middle">rectify + filter</text>
  <rect x="314" y="60" width="70" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="349" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">12V network</text>
  <text x="349" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">LV distribution</text>
  <line x1="88" y1="85" x2="104" y2="85" stroke="var(--gray-4)"/>
  <line x1="166" y1="85" x2="176" y2="85" stroke="var(--gray-4)"/>
  <line x1="224" y1="85" x2="238" y2="85" stroke="var(--gray-4)"/>
  <line x1="300" y1="85" x2="314" y2="85" stroke="var(--gray-4)"/>
  <path d="M 200 40 L 200 61" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="200" y="34" font-size="12" fill="var(--text-2)" text-anchor="middle">isolation barrier</text>
  <text x="200" y="160" font-size="12" fill="var(--text-2)" text-anchor="middle">1–3 kW · isolation mandatory</text>
  <text x="200" y="186" font-size="12" fill="var(--text-2)" text-anchor="middle">if it stops → the LV network collapses in seconds</text>
  <text x="200" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">metrics: stability · efficiency · isolation · dynamics</text>
</svg>
```

### 一句话
The high-voltage DC-DC is the LV world's lifeline — continuously and efficiently turning battery hundreds-of-volts into 12V, with the isolation barrier as its safety floor.

### 使用场景
**什么时候用**
- LV supply on high-voltage platforms (the alternator's successor)
- Energy path between the 12V network and the HV battery (holding the rail after precharge, emergency feeding)
- Bidirectional 48V-to-12V conversion in 48V mild-hybrid systems
- Combined OBC-plus-DC-DC powertrain units (shared housing, magnetics and cooling, see [[edrive-integration]])

**什么时候不用**
- Board-level few-watt regulation — LDO or small DC-DC
- Non-HV platforms' LV supply (combustion cars use alternators)
- AC charging — that is the on-board charger's job (see [[onboard-charger]])
- Signal and gate-drive isolation only — isolated supply modules at the watt level (see [[isolated-supply]])

### 主线位置
当前: 2
标题: Power chain: battery to wheels
说明: The DC-DC is the LV-side pillar of the conversion link

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **Board-level DC-DC**：a few-watt converter feeding chips on a board versus the kilowatt-class vehicle unit — three orders of magnitude apart.
- vs **OBC**：the OBC faces the grid (AC in) and works only while charging (see [[onboard-charger]]); the DC-DC faces battery and LV network, working all the time.
- vs **LLC topology**：LLC is a common soft-switched implementation (see [[llc-resonant-converter]]); DC-DC is the function, LLC one way to build it.

### 选择题
"While driving, LV electronics reboot collectively"; the 12V rail sags visibly when steering assist engages. The most likely cause?
- A. 12V battery completely failed
- B. DC-DC dynamic response insufficient — deep sag on load steps
- C. HV battery degradation
- D. On-board charger fault
答案: B
解析: Steering assist's load step tests dynamic response — insufficient response means deep sags triggering undervoltage resets. A would prevent the car from powering up at all; C and D are off the 12V path.

### 接下来学什么
- [[llc-resonant-converter]] —— the mainstream soft-switched implementation
- [[power-distribution]] —— what happens after the 12V leaves
- [[isolated-supply]] —— the signal-side sibling of the isolation barrier

### 来源
- Vehicle DC-DC converter textbook (name reference)
- HV-LV conversion system white paper (as of 2026, name reference)
