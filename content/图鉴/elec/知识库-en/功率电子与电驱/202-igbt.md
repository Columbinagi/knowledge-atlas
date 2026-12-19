## 202. IGBT

- id: `igbt`
- 主题: `t2`

### 你可能会说

> SiC is everywhere now — is the IGBT obsolete?

### 是什么
The IGBT (insulated-gate bipolar transistor — a power switch combining MOSFET-like voltage-driven input with bipolar-transistor-like low conduction drop) is the long-standing workhorse of medium and high voltage conversion: switching tens to hundreds of amps at hundreds to thousands of volts. It exists because MOSFETs grow unacceptably resistive at high voltage while thyristors cannot turn off — the IGBT's hybrid structure captures voltage capability and conduction loss in one device.

### 别名
Insulated-gate bipolar transistor、Discrete IGBT、Power switch、IGBT module

### 正文分点

#### Principle
The input behaves like a MOSFET (gate voltage controls conduction); the output behaves like a bipolar transistor (a saturation drop of roughly 1–3V, proportional to current rather than resistive). At high current this drop beats a MOSFET's resistive loss — the reason IGBTs win high-voltage high-current conduction. The price is slow turn-off: stored carriers in the bipolar region need time to leave, forming the tail current that caps switching frequency (mainstream a few kHz to tens of kHz, far below MOSFETs).

Structurally an IGBT is a four-layer stack — P+ collector, N drift region, P body, N+ emitter: the MOS channel under the gate links the N+ emitter to the N drift region, and during conduction the P+ collector injects holes into the drift region, raising carrier concentration by orders of magnitude and collapsing the drop. That step is called conductivity modulation, and it is the root reason the device can still hold a 1–3V saturation drop at hundreds of volts. A MOSFET has no injection: it must hold voltage across a thick, lightly doped drift region, so conduction resistance climbs with blocking voltage — its high-voltage weak spot.

The price comes from the same injection. At turn-off the MOS channel pinches off first, but the holes in the drift region have no gate path out; they can only recombine or be swept out by the field, so current keeps flowing after the voltage has risen — the tail. The tail lengthens with temperature, making high temperature, high current and hard turn-off the worst combination; at the same time the saturation drop has a positive temperature coefficient at high current, so in parallel banks current shifts toward the cooler device — the physical basis that lets IGBTs be built into large parallel power stages.

Loss terms explain the split: a MOSFET loses roughly I²×Rds(on) while an IGBT loses roughly I×VCE(sat) — small currents favour the resistor, large currents the drop; adding switching loss that grows with frequency divides the field into high-voltage/low-frequency and low-voltage/high-frequency lanes. Modern IGBTs use trench gates and field-stop structures to thin the drift region at the same blocking voltage — engineering trade-offs among exactly these loss terms.

#### What it does
On-vehicle strongholds: 400V-platform traction inverters, OBC PFC stages, high-current DC-DC. In these regions IGBT cost-performance still beats SiC — "switch everything to SiC" so far applies to efficiency-focused premium vehicles (industry distribution as of 2026). Most IGBTs ship as modules: multiple chips plus diodes in one heat-spreading substrate package.

Automotive IGBTs come in 650V, 750V, 1200V and 1700V classes (typical magnitudes; consult the datasheet): a 400V platform's DC bus peaks near 400V, and after turn-off spikes and ageing margin the mainstream choice is 650V or 750V; an 800V platform doubles the bus, pushing the choice to 1200V, even 1700V — or to SiC, which is one reason premium 800V vehicles lean SiC. Higher classes mean a thicker drift region and worse loss; "just enough" is the first rule of voltage class.

By package there are two lines: discrete devices serve OBC PFC stages, auxiliary DC-DC, PTC and air-conditioning compressor inverters and other lower-power spots; modules seal several chips and anti-parallel diodes into a case with a heat-spreading substrate for several-hundred-amp duty such as the traction inverter (packaging: [[power-module-packaging]]). A module is not "several discretes glued together": parallel current sharing, substrate heat conduction and terminal current capability are packaging engineering of their own.

#### Key metrics or failure modes
Four anchors: saturation drop (conduction loss), switching energy (loss and frequency ceiling), short-circuit withstand time (microsecond-class, the window for protection), tail current. Typical failure scene: oversized gate resistance slows turn-off, stretching the tail and inflating switching loss — "module overheating despite modest current" points first at switching timing, not the load.

Parameters split into static and dynamic groups. Static: saturation drop VCE(sat) (typical magnitude 1–3V), threshold voltage VGE(th) (order of a few volts, which sets the drive level) and leakage current. Dynamic: turn-on energy Eon, turn-off energy Eoff (where the tail hides), gate charge Qg and the recovery behaviour of the anti-parallel diode. Datasheets usually give only two temperature points, 25°C and 125°C (or 150°C); real loss must be interpolated for actual junction temperature, bus voltage and current — never scale a room-temperature value directly.

Short-circuit withstand time is a metric that separates IGBTs from MOSFETs: a device can hold a short for a typical few microseconds up to low tens of microseconds, and that is the entire budget from desaturation detection to completed turn-off. Too short means a burst module; long enough but protection half a beat late still fails on the next short — short-circuit capability must be designed together with the gate drive and protection.

#### When not to use it
High-frequency operation (tens of kHz and up) cannot afford the tail — choose MOSFET/SiC; below 100V, MOSFET conduction loss is far superior; and fast-switching power stages (LLC resonant, see [[llc-resonant-converter]]) do not suit IGBTs.

Two more boundaries matter. First, reverse conduction: an IGBT cannot conduct in reverse, so an inverter must freewheel through an anti-parallel fast-recovery diode (see [[power-diode]]), and the diode's recovery loss counts in the bridge loss too — sizing only the IGBT undercounts total loss. Second, soft switching and high-frequency resonance: LLC-type topologies make the switch act near zero voltage or zero current, which does not match the IGBT's tail and hard-switching behaviour (see [[llc-resonant-converter]]).

Nor treat "SiC will replace IGBT" as a timetable: replacement happens by segment — SiC penetrates fast above 800V and in high-efficiency, high-frequency designs; in a few-kHz 400V volume platform and cost-sensitive auxiliary and industrial markets, the IGBT's cost-performance is hard to displace near term (industry distribution as of 2026).

#### Gate drive and protection
An IGBT is voltage-driven, but "can be driven" is not "well driven". The industry-typical turn-on level is around +15V with a −5V to −8V negative bias at turn-off (typical magnitudes; follow the datasheet and gate-driver specification): too little positive drive raises the saturation drop, inflates loss and can leave the device half-on and cooking; too little negative bias lets Miller-capacitance displacement current re-open a device that is supposed to be off, creating shoot-through.

Gate resistance Rg is a double-edged sword: larger Rg lowers the voltage slew rate and turn-off spike but lengthens switching, raises switching loss and worsens the tail; smaller Rg does the opposite. Choosing Rg is essentially balancing voltage spike, EMI and loss. The standard protection combination is desaturation detection plus soft turn-off plus active clamping: the driver watches the collector-emitter voltage, judges desaturation when it stays high after turn-on, soft turn-off limits the current slew, and active clamping caps turn-off overvoltage (see [[gate-driver-ic]], [[power-fault-protection]], [[isolated-supply]]).

#### How to select and parallel
Selection follows four questions. (1) Voltage: multiply the maximum bus voltage by an engineering factor and pick the class (industry experience: on the order of 1.5–2× the bus voltage, e.g. a 400V bus against 650V or 750V parts); the factor must cover turn-off spikes, bus transients and ageing margin. (2) Current: from the mission profile's RMS and peak currents, back-calculate junction temperature with case temperature and thermal resistance, then derate. (3) Frequency and modulation: confirm the frequency window against the loss budget. (4) Cooling and cost: better cooling buys current capability, and that changes the module-versus-discrete choice as well.

Paralleling comes down to current sharing. The IGBT's positive temperature coefficient at high current helps, but "helps" is not "shares automatically": parallel devices should be the same part and lot, or at least sorted by parameters; each gate gets its own resistor to suppress oscillation; a symmetric layout keeps branch parasitic inductances close; mounting pressure and thermal contact must match. Otherwise the device that turns on first runs hotter, and at some operating points where the coefficient turns negative, a hotter-device-conducts-more feedback sets in. Parallel designs must measure per-branch current and case temperature.

#### Failure criteria and field troubleshooting
Start by deciding whether the device failed or the system killed it. The usual chain: overcurrent or shoot-through → current surge and desaturation → protection too slow or absent → turn-off releases bus inductance energy as overvoltage → junction avalanche/breakdown → module burst. The subtler chain is thermal fatigue: solder-layer or bond-wire cracking → thermal resistance rises → the same current yields a higher junction temperature → cracks grow faster, showing up early only as "same duty cycle, higher temperature rise than when new".

Measurable criteria come in three layers: device level with saturation drop, anti-parallel diode forward drop, gate-emitter insulation and leakage; module level with insulation withstand voltage and internal NTC reading; system level with driver fault codes (desaturation, undervoltage, overtemperature) and bus voltage waveforms. Thresholds follow the datasheet, bench and vehicle specifications — this card gives no universal numbers; when replacing a device, always also check gate resistance, negative-bias level, dead time and the cooling interface.

#### Boundaries and adjacent content
This card covers the IGBT device itself: principle, structural generations, parameter conventions, gate drive and protection, selection and paralleling, and failure criteria. SiC: [[sic-mosfet]]; GaN: [[gan-device]]; anti-parallel diodes: [[power-diode]]; module packaging: [[power-module-packaging]]; thermal design: [[power-thermal-design]]; gate-driver ICs: [[gate-driver-ic]]; protection: [[power-fault-protection]]; inverters: [[traction-inverter]]; OBC and PFC: [[onboard-charger]], [[pfc-circuit]]; resonant topologies: [[llc-resonant-converter]]; DC-DC: [[dc-dc-converter]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="IGBT hybrid structure: a MOS-input section controlled by gate voltage above a bipolar-output section with low saturation drop; the right side shows the tail current during turn-off">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">IGBT: MOS input + bipolar output</text>
  <rect x="60" y="40" width="120" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="120" y="56" font-size="12" fill="var(--text-2)" text-anchor="middle">MOS input</text>
  <text x="120" y="70" font-size="12" fill="var(--text-2)" text-anchor="middle">gate-driven · easy off</text>
  <rect x="60" y="86" width="120" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="120" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">Bipolar output</text>
  <text x="120" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">low drop · high current</text>
  <path d="M 120 74 L 120 86" stroke="var(--gray-4)"/>
  <line x1="40" y1="120" x2="220" y2="120" stroke="var(--gray-4)"/>
  <path d="M 180 120 L 180 200 L 220 200" fill="none" stroke="var(--gray-4)"/>
  <text x="86" y="140" font-size="12" fill="var(--text-2)">saturation drop 1–3V</text>
  <text x="86" y="158" font-size="12" fill="var(--text-2)">wins at high current</text>
  <line x1="250" y1="70" x2="370" y2="70" stroke="var(--gray-4)"/>
  <path d="M 250 130 h 40 l 6 60 h 10 l 6 -18 h 4 l 4 -12 h 8 l 6 -10 h 10" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="258" y="62" font-size="12" fill="var(--text-2)">turn-off waveform</text>
  <text x="290" y="196" font-size="12" fill="var(--text-2)">tail current</text>
  <text x="60" y="212" font-size="12" fill="var(--text-2)">frequency ceiling: a few kHz to tens of kHz</text>
</svg>
```

### 一句话
The IGBT captures voltage capability and conduction loss in one device — cost king at high voltage and current, yielding the high-frequency lane to SiC.

### 使用场景
**什么时候用**
- 400V traction inverters and high-current conversion
- Switching frequencies from a few kHz to tens of kHz
- Cost-sensitive volume platforms with moderate efficiency targets
- Hard-switching spots: OBC PFC stages, high-current DC-DC, PTC and air-conditioning compressor inverters
- Multi-chip, several-hundred-amp traction module designs

**什么时候不用**
- Tens of kHz and above — the tail is unaffordable
- Low voltage — MOSFET/SiC conduction wins
- Efficiency-critical 800V platforms — SiC fits better
- Soft-switching, high-frequency resonant stages — LLC-type topologies suit MOSFETs better
- Where reverse conduction or high-frequency synchronous rectification is needed — an IGBT requires an anti-parallel diode

### 主线位置
当前: 2
标题: Power chain: battery to wheels
说明: The IGBT is the traditional workhorse of the power-conversion link

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **MOSFET**：MOSFET conducts resistively (wins low voltage), IGBT with a drop (wins high-voltage high-current); MOSFET switches faster, IGBT slower.
- vs **SiC MOSFET**：SiC extends the resistive model to high voltage (see [[sic-mosfet]]) with efficiency and frequency advantages at higher price; IGBT wins cost.
- vs **Thyristor**：thyristors handle more voltage but cannot turn off — rectifier duty only; the IGBT is the switch of converters.
- vs **Bipolar junction transistor (BJT/GTR)**：a BJT is current-driven, switches slowly and risks second breakdown with a narrow safe operating area; the IGBT is voltage-driven, turn-off controllable and has a wide SOA — the IGBT was born to replace it.

### 选择题
For a 400V e-drive program choosing between IGBT and SiC MOSFET, which argument favors the IGBT?
- A. The program demands the highest switching frequency
- B. Cost-sensitive with moderate efficiency targets, switching in the few-to-tens kHz range
- C. Smallest possible passives
- D. Highest possible efficiency
答案: B
解析: The IGBT's sweet spot is exactly "mid-frequency plus cost sensitivity"; A/C/D all describe SiC's advantages — every one argues the opposite way.

### 接下来学什么
- [[sic-mosfet]] —— the challenger at high voltage
- [[gate-driver-ic]] —— whichever switch you pick, switch it well
- [[traction-inverter]] —— the IGBT's biggest stage
- [[power-diode]] —— the freewheeling partner of the IGBT in an inverter bridge
- [[power-module-packaging]] —— what packaging solves when IGBTs become modules
- [[power-thermal-design]] —— after the loss math comes junction temperature and cooling

### 来源
- Power semiconductor devices textbook (name reference)
- Power device application notes (name reference)
