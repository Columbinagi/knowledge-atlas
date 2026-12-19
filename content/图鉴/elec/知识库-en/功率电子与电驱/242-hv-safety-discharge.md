## 242. HV Safety & Discharge

- id: `hv-safety-discharge`
- 主题: `t2`

### 你可能会说

> After the HV system shuts down, where does the residual charge on the bus go?

### 是什么
HV safety and discharge circuits are the last line of defense "after power-down": active/passive discharge resistors (bleeding the bus capacitors' residual energy) and insulation-monitoring interfaces (continuously measuring the HV system's insulation to the chassis). They exist because after disconnection the bus capacitors may still hold lethal energy — touching them is a safety incident; and insulation degradation (chafed harnesses, water ingress) can energize the car body, which must be caught early.

### 别名
Active discharge circuit、Bleed resistor、Insulation monitoring、HV safety loop、Passive discharge resistor、Insulation resistance monitoring、IMD (Insulation Monitoring Device)、Bleed circuit

### 正文分点
#### Principle
Two discharge paths: passive (a resistor permanently across the bus — wastes power while running but guarantees bleed at power-down: the simple reliable backstop) and active (a power resistor switched in on the discharge command — fast and controlled; collision-triggered active discharge is a vehicle safety requirement). Insulation monitoring measures the resistance of both HV rails to the chassis: injection or bridge methods run continuously, and a falling resistance triggers alarms or shutdown — insulation failure means "the body may be live".

First, why insulation is "prevention" rather than "protection". HV systems float: neither the positive nor the negative rail is tied to the body, and high resistance to the chassis is all that keeps the safety. With a single insulation fault there is no return path, so touching that one fault point need not electrocute a person; but that safety is borrowed — once a second fault point appears, the body becomes a current path. Monitoring must therefore catch the first fault before any loop exists.

Second, why discharge is an energy problem. Bus capacitor energy is ½CU², and bleeding is first-order RC decay: τ=RC — a smaller resistor bleeds faster and dissipates more instantaneous power. Design must answer three questions: where the energy goes (a dedicated resistor, or the inverter dumping it into the motor windings), when it bleeds (power-down, collision, service), and how far is "done" (a voltage criterion, not a time criterion).

#### Where the residual energy comes from
The bus is not one capacitor but a bank in parallel: inverter DC-link capacitors, the input capacitors of the on-board charger and DC-DC converter, and the filter capacitors of the PTC heater and electric compressor all hang on the same bus (see [[traction-inverter]], [[onboard-charger]], [[dc-dc-converter]]). By ½CU², a 400V-class bus with hundreds of microfarads holds tens of joules of residual energy (calculated value, indicative). Another source is a still-spinning motor: back-EMF keeps feeding the bus, so after a collision the contactors open first and separate the motor from the bus (see [[power-fault-protection]]).

#### Active vs passive discharge: why both are needed
Passive discharge is a resistor permanently across the bus: around 100kΩ at 400V draws about 1.6W continuously (calculated value, indicative); after power-down the RC decay of a 500µF bus has τ≈50s, taking near a hundred seconds to fall from 400V to 60V (calculated value, indicative) — too slow, so it is only the always-on backstop. Active discharge closes a switch on command to put a power resistor across the bus, sized backwards from the target time: for the same 500µF to reach 60V in 2s, roughly 2kΩ, about 80W of initial instantaneous power and about 40J total (all calculated, indicative), so the part must be chosen for pulse energy, not rated power. But it depends on the control chain and the switch itself: a stuck switch, a failed driver, or a control power loss silences active discharge. The division is therefore: passive guarantees "it always bleeds", active guarantees "it bleeds fast".

#### How insulation monitoring measures
Two mainstream methods. The bridge method puts a known HV resistor from each rail to the chassis and switches to read the divider: with symmetric insulation the reading balances, and a low side shifts the divider so the offset back-calculates that side's insulation resistance. The injection method injects a known DC or low-frequency square-wave signal into the chassis and computes resistance from the loop response: it can measure before the bus is live and is little affected by bus voltage, but the signal is weak and must be separated from inverter switching noise and the capacitive current of Y capacitors — Y capacitors are a legitimate HV-to-chassis path, so the injection frequency must avoid them. Three criteria: absolute value (ohms-per-volt, with a 400V system threshold in the hundreds-of-kilo-ohms range, calculated value, indicative, subject to the vehicle safety requirements), symmetry (which side is lower, pointing to the fault location), and trend (a slow fall suggests moisture and ageing, a step drop suggests chafed harness or water ingress). Alarms are tiered accordingly: warning first, then power limiting, then HV shutdown.

#### What it does
Three safety tasks: fast bus bleed after a collision (crash signal → active discharge plus contactor break, double insurance), pre-service HV confirmation (discharge complete, voltage verified), and continuous insulation surveillance (early detection of chafed harnesses and water ingress). Together with [[precharge-circuit]]'s power-up sequence they form the HV system's complete "vital-signs management".

The trigger chain is the half that is easily missed: the crash signal usually travels on a path independent of normal communication (a hard wire or a dedicated airbag-controller output, indicative, per the vehicle safety concept); when the high-voltage interlock (HVIL, a low-voltage loop threaded through all HV connectors) opens, the controller must break the contactors first and only then start discharge — reversing "isolate first, bleed second" channels the energy toward people (see [[connector-technology]], [[wiring-harness]]).

#### Key parameters and typical magnitudes
Four parameters interlock: bus voltage (400V class mainstream, 800V class in high-end platforms, industry convention; doubling voltage roughly quadruples energy), bus total capacitance (hundreds of microfarads to a few millifarads, indicative, setting τ and passive bleed time), discharge time (collision scenes sized backwards from falling to a safe voltage within seconds, indicative; the exact limit and timing start are subject to regulation and the vehicle safety requirements), and insulation threshold (ohms-per-volt, hundreds of kilo-ohms for a 400V system, calculated value, indicative).

#### Design and service practice
A fixed design order is advisable: inventory the bus capacitance (including all high-power loads hanging on it, see [[edrive-integration]]) → size the resistor from target time and maximum voltage, pulse energy from ½CU², instantaneous power from U²/R → choose the switch and driver, confirming it still acts on power loss, collision, and control failure → add voltage sampling and bleed-path self-check → write the active/passive relationship into the safety concept (see [[asil-functional-safety]]). On the service side the steps are rigid: isolate, wait the specified time, measure the bus voltage with a meter on a suitable range, and work only after it is below the threshold; "wait five minutes" is margin, not a criterion. Also confirm which segment was isolated — after the contactors open, the bus may still be energized through the charging inlet or an external load.

#### Key metrics or failure modes
Three anchors: discharge time (power-down to safe voltage; collision scenes demand sub-second — specific thresholds follow regulation and design), insulation accuracy and alarm thresholds (usually tiered), and monitor self-diagnostics (a safety loop must be able to detect its own failure). Typical failure scene: an open-circuit passive bleed resistor with no self-check — "bus voltage stays high after shutdown", exposing service staff to live-work risk; "discharge complete" must close on measured voltage, never on command alone.

Breaking "no self-check" down: with the passive resistor open, bus voltage still falls slowly through other paths, so the log only says "slower than usual" and is easily read as normal; with the active switch shorted, the resistor stays across the bus, showing up as high quiescent current and an overheating resistor; monitor failure is the most hidden — readings look fine until a real leak appears. What the three share is that the system looks like it still works, so the monitoring path must be verifiable by injected test signals (see [[safety-mechanisms]]).

#### When not to use it
Low-voltage systems (12V/48V) carry no lethal storage and need no insulation monitoring — this regime belongs to high voltage (above 60V DC per industry safety conventions); LV safety relies on fuses and low-voltage protection (see [[power-distribution]]).

Two common misuses: treating "has a discharge circuit" as "safe for live work" — discharge only brings energy below the criterion, not to zero potential; and treating insulation monitoring as an insulation withstand test — the former is online, low-voltage-signal, continuous, the latter offline, high-voltage, one-shot, and neither substitutes for the other (see [[reliability-testing]]).

#### Boundary
Boundary: this card covers only the two things "after power-down" — residual-energy bleeding and insulation monitoring, plus their interfaces to collision and service. Power-up sequencing and contactors belong to [[precharge-circuit]]; fault detection and layered protection to [[power-fault-protection]]; pack-internal relays, BMS sensing, and insulation-detection circuitry to [[battery-afe]] and the nev atlas; chassis equipotential and return paths to [[grounding-design]]; isolated supplies and isolated communication to [[isolated-supply]]; functional safety and safety mechanisms to [[asil-functional-safety]] and [[safety-mechanisms]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="HV safety and discharge: bus capacitors bleed through passive and active discharge paths into a resistor, an insulation monitor continuously measures HV-to-chassis resistance, and the crash signal triggers active discharge plus contactor break">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">After shutdown: where does the charge go, is the body live?</text>
  <rect x="40" y="46" width="70" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="75" y="64" font-size="12" fill="var(--text-2)" text-anchor="middle">bus capacitors</text>
  <text x="75" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">residual energy</text>
  <rect x="130" y="30" width="44" height="20" rx="4" fill="var(--surface)" stroke="var(--border)"/>
  <text x="152" y="44" font-size="12" fill="var(--text-2)" text-anchor="middle">active discharge</text>
  <rect x="130" y="76" width="44" height="20" rx="3" fill="var(--surface)" stroke="var(--border)"/>
  <text x="152" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">bleed resistor</text>
  <line x1="110" y1="66" x2="130" y2="40" stroke="var(--gray-4)"/>
  <line x1="110" y1="66" x2="130" y2="86" stroke="var(--gray-4)"/>
  <path d="M 174 40 h 40" stroke="var(--orange)" stroke-width="2"/>
  <text x="220" y="44" font-size="12" fill="var(--text-2)">second-class bleed</text>
  <rect x="250" y="46" width="110" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="305" y="64" font-size="12" fill="var(--text-2)" text-anchor="middle">insulation monitor</text>
  <text x="305" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">HV ↔ chassis</text>
  <rect x="40" y="120" width="320" height="34" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="224.4" y="141" font-size="12" fill="var(--text-2)" text-anchor="middle">crash signal → active discharge + contactor break (double insurance)</text>
  <text x="227.7" y="180" font-size="12" fill="var(--text-2)" text-anchor="middle">"discharge complete" must close on measured voltage, never on command</text>
  <text x="200" y="206" font-size="12" fill="var(--text-2)" text-anchor="middle">insulation decay = possibly live body → catch it early</text>
</svg>
```

### 一句话
HV safety and discharge govern the world "after power-down" — residual energy must bleed, insulation must be watched, collisions get double insurance; all life-saving details.

### 使用场景
**什么时候用**
- Collision-safety design of HV systems (active discharge plus break)
- Pre-service HV confirmation procedures
- Continuous insulation surveillance with tiered alarms
- Selection and parameter sizing of discharge resistors, switches, and insulation-monitoring circuits
- Root-cause work on "voltage won't drop" and insulation alarms after a collision

**什么时候不用**
- 12V/48V LV systems — no lethal storage, no insulation need
- HV operating procedures and personnel safety management — vehicle safety systems belong to regulation and the nev atlas
- Power-up inrush and contactor sequencing — see the precharge circuit card
- Device-level short-circuit protection — see the power fault protection card

### 主线位置
当前: 5
标题: Power chain: battery to wheels
说明: HV safety closes the protection link — the final stage of the power-up-to-down lifecycle

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **Precharge circuit**：precharge manages "power coming in" (limited feeding, see [[precharge-circuit]]); discharge manages "power going out" — the same capacitors' entrance and exit.
- vs **Insulation monitoring vs leakage protection**：insulation monitoring measures HV-to-chassis resistance (continuous prevention); leakage protection is a household LV concept (instantaneous current action) — different objects and mechanisms.
- vs **Active vs passive discharge**：passive resistors stay connected (guaranteed bleed, constant drain); active switches engage on command (fast, no standby drain, but relies on the control chain) — designs usually carry both.
- vs **Insulation monitoring vs insulation withstand test**：monitoring is online, low-voltage-signal, continuous (this card); the withstand test is offline, high-voltage, one-shot (see [[reliability-testing]]).
- vs **Active discharge vs active short circuit**：active discharge dumps bus energy into a resistor (this card); active short circuit ties the motor's three phases together to burn energy in the windings (see [[power-fault-protection]]) — the object is the motor, not the bus capacitor.

### 选择题
Before service, the HV system's safe discharge must be confirmed. The correct confirmation?
- A. Seeing the discharge command issued suffices to begin work
- B. Measure the bus voltage below the safe threshold with a meter and wait the design-specified discharge time before working
- C. Waiting five minutes counts as safe
- D. Touching to feel whether it is live
答案: B
解析: "Discharge complete" must close on measured voltage — a command does not guarantee success (the resistor may be open); fixed waits are unreliable; measured voltage is the only standard. D is an absolute human-safety red line.

### 接下来学什么
- [[precharge-circuit]] —— the other half of the sequence
- [[power-fault-protection]] —— the layered chain when faults strike
- [[grounding-design]] —— chassis equipotential and return paths (architecture topic)
- [[battery-afe]] —— where pack-side insulation detection and sensing come from
- [[asil-functional-safety]] —— how safety goals constrain discharge time and alarm tiers

### 来源
- HV electrical safety design textbook (name reference)
- Vehicle HV safety system white paper (name reference)
