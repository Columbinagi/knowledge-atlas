## 714. Automotive Transients

- id: `automotive-transients`
- 主题: `t7`

### 你可能会说

> At cranking, at headlamp switching — why do electronics get "shocked"?

### 是什么
Automotive transients (millisecond-to-microsecond voltage excursions on the power network — load dump, cranking dropout, switching transients, fast transient bursts) are the power port's "brutal exam". They exist because under a nominal 12V, real transients can reach tens or hundreds of volts; modules must survive between "nominal voltage" and "violent transients". These transients span several orders of magnitude in timescale and energy, and no single device covers them all; a power port has to give each transient class its own defense line, chosen by mounting position and vehicle conditions.

### 别名
Power transients、Load dump、Cranking dropout、Transient immunity (power port)、Voltage transients

### 正文分点
#### Principle
Classic transient classes: load dump (the alternator's voltage surging when a big load suddenly drops — high energy, hundreds of milliseconds, see the vehicle context in [[grounding-design]]), cranking dropout (voltage sagging to a few volts as the starter draws), switching transients (inductive kick when a relay/solenoid opens, see [[solenoid-actuator]]), and fast transient bursts (contact-bounce trains). The protection trio: clamping devices (TVS/suppressors absorbing energy), series impedance (current limiting), and input filtering (shaping). Energy class is the selection core — load dump's energy dwarfs ordinary transients.

Their common source is "the current through an energy-storing element forced to change": the alternator stores energy in its field winding, and when a load sheds the field current cannot change instantly while the regulator is too slow to pull the voltage back, so the output surges; when the starter engages, battery internal resistance and harness drop spike, pulling the terminal voltage down; when a coil switches off, L·di/dt raises a spike.

Why a 12V system can reach hundreds of volts depends on where the energy escapes: with the battery online it acts as a low-impedance large capacitor, absorbing the surge current and clamping the terminal voltage; with the battery disconnected (service, poor contact, aging) the energy can only go into harness capacitance and loads, so the voltage rises fast; the closer a branch sits to the battery the "softer" it is, the closer to inductive loads the "harder".

#### What it does
Survival design of module power ports (unharmed and undisturbed under transients), transient-immunity compliance (vehicle transient tests, name reference), and the distinction from [[esd-immunity]] (ESD is nanosecond static; transients are millisecond energy). In design actions that is three things: define the worst waveform and energy for each transient class, give the port a "clamp-limit-filter" protection chain, and give each function a graded criterion for what is allowed during and after.

#### Load dump: energy and clamping
Load dump is the heaviest class at the power port: while the alternator is feeding a big load, the load suddenly sheds (poor battery contact or a battery lead pulled during service being the classic case), the field winding's magnetic energy has nowhere to go, and the regulator's response lags by milliseconds to hundreds of milliseconds (indicative) — the output surges to tens or even hundreds of volts (indicative) and lasts hundreds of milliseconds; the energy scales with voltage × current × time and can reach the tens-of-joules class (indicative).

The answer comes in two tiers: on the vehicle side, central suppression between alternator and battery digests the bulk energy at the source; on the module side, a TVS at the power port clamps finely, holding the residual below the downstream withstand. TVS selection looks at four numbers at once: reverse standoff above the highest operating voltage (including charging rise), clamping voltage below the weakest downstream device's withstand, peak pulse power and energy covering the worst waveform with temperature derating, and breakdown margin. Reading only the nominal voltage is a classic mis-pick — the same part's survivable power differs by an order of magnitude across pulse widths (indicative); when energy is short, parallel parts or a series limiting resistor share it out.

#### Cranking dropout and hold-up
When the starter engages, current can reach hundreds of amps (indicative); battery internal resistance plus harness drop stack up and the terminal voltage falls to a few volts (indicative, lower on a cold crank) for tens to hundreds of milliseconds — opposite to load dump, the problem here is not "too much voltage" but "too little", and the defense shifts from clamping and bleeding energy to storage and undervoltage management.

Three routes: input storage (a large capacitor holds the downstream up, capacity proportional to hold-up time), boost hold-up (boosting the input to keep key rails stable when it sags), and functional grading (safety-related outputs, communication and storage must hold; infotainment and displays may restart). The controller needs undervoltage detection and a reset strategy, and non-volatile writes need power-fail detection. Typical failures are not burnt parts but "the cluster goes black at crank" or "parameters lost"; the criterion is a functional grade, and the first measurement is the battery-to-module voltage difference.

#### Switching transients: inductive spikes and contact bounce
With inductive loads — relays, solenoids, motors — the coil current cannot change instantly when the driver switches off, and L·di/dt raises a reverse voltage across the terminals, reaching hundreds of volts (indicative) for microseconds; bigger coil, faster turn-off, higher spike. Such spikes are everywhere in a vehicle — headlamps, wipers, door locks: every actuation is a small transient emission.

Source suppression is cheapest: a freewheeling diode across the coil circulates the energy locally, at the price of slower release; actuators sensitive to release time use TVS or Zener clamping instead, plus an RC snubber at the contacts. Residual voltage still couples through the power line, the harness and the ground loop into sensitive circuits, so the module port still needs filtering and clamping as backstop. The classic scene is "MCU resets when the headlamp switch opens": the spike enters through the power port and punches the reset supervisor's undervoltage threshold through — reproduce the switching, watch the port and reset-pin waveforms, and separate the coupling path (see [[grounding-design]]).

#### Fast transient bursts
Fast transient bursts are "a train of dense small spikes": contact bounce and relay chatter produce them, with a high repetition rate (tens of kHz class, indicative), a millisecond-scale envelope, and little energy per pulse. Their threat is not burning parts but "fooling logic" — coupled into digital signals or reset lines, they cause bit errors, false resets, dropped communication frames; filtering and layout (common-mode chokes flattening the burst, sensitive lines away from the source, a solid ground plane) beat brute-force clamping. They are adjacent to EMI immunity (see [[immunity-ems]]): the former is a time-domain pulse train, the latter continuous sine.

#### Protection design and energy budget
The trio's division of labor: the clamp holds the voltage below the safety line but does not absorb all the energy; the series impedance limits current and divides voltage so the downstream sees less, at the cost of operating drop and heat; the filter rounds off the residual edge. The usual order is "port clamp → series impedance → filter → downstream".

Design needs an energy budget: define the worst waveform by mounting position and vehicle conditions (indicative), work out how much energy lands on the clamp, how much the series impedance diverts, and how much reaches the downstream capacitor, then leave margin after temperature derating — without a budget the classic outcome is "the prototype survives, the production batch burns TVS parts". Layout decides the effect too: the clamp sits right at the connector entrance, traces pass the clamp before branching, and clamp and filter-capacitor ground returns stay short and wide.

#### How to select and how to use
A fixed selection order: first define the test items and severity by mounting position (battery-direct, switch-controlled, protected branch — different exposure), then choose the device family by timescale and energy (fast low-energy TVS, high-energy varistor, high-withstand gas discharge tube), then check the clamp residual against downstream withstand margin, and finally check quiescent-current constraints.

In use, watch three things: state (operating, sleep and start have different transient paths — in sleep some rails are off and the clamp point may lose its return), temperature (TVS power derates with temperature, so engine-bay heat needs extra margin), and life (device aging under repeated transients). Triage follows "reproduce the action → measure the port waveform → judge the coupling path → find the weak link".

#### Key metrics or failure modes
Four anchors: transient class and level (each class's voltage/energy/duration — chosen per mounting position), clamp energy capability (TVS power rating and response), recovery behavior (time to restore function after the transient), and protection lifetime (clamp aging under repeated transients). Typical failure scene: "MCU resets when the headlamp relay opens" — the inductive switching spike couples through the power port with insufficient input filtering and clamping; reproduce the switching and watch the port waveform.

Failures layer by "what breaks first": clamp layer (over-energy burnout — a short drags the supply down, an open silently removes protection; aging shows as rising leakage), filter layer (capacitor overvoltage breakdown, inductor saturation), downstream layer (supply-chip input breakdown, reset supervisor nuisance trips, MCU lock-up or data corruption), system layer (degradation never detected). The clamp layer is judged by leakage and temperature, the system layer by reset counters and fault codes; the module-level criterion is "function meets its grade", not "nothing smoked".

#### When not to use it
Nanosecond ESD — completely different mechanism and protection (see [[esd-immunity]]); steady-state over/under-voltage is power management, not transients. EMI emissions likewise stay outside this card — transients are occasional time-domain events, emissions sustained frequency-domain disturbance (see [[emi-emissions]]); surge and insulation coordination on the high-voltage side (battery, inverter, charging inlet) belong to HV safety and power electronics (see [[hv-safety-discharge]]); filter implementation to [[emi-filtering]], grounding and return to [[grounding-design]].

#### Boundaries
Boundaries: this card covers transients on the 12V/24V low-voltage power network only — where they come from, how much energy they carry, how to protect against them, how to judge failures. ESD belongs to [[esd-immunity]]; EMI emissions to [[emi-emissions]]; immunity test methods and criteria to [[immunity-ems]]; filter design to [[emi-filtering]]; grounding and return to [[grounding-design]]; power distribution and harness to [[power-distribution]]; actuator hardware to [[solenoid-actuator]]; source-side treatment of power switching transients to [[gate-driver-ic]]; HV safety to [[hv-safety-discharge]]; test execution to [[emc-test-execution]]; reliability test methods to [[reliability-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Transient classes: load dump (large surge, hundreds of ms), cranking dropout (deep sag to volts), inductive spike (microseconds), fast transient bursts; protection trio of clamp, limit, filter">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Transients: the power line's brutal exam</text>
  <line x1="30" y1="70" x2="180" y2="70" stroke="var(--gray-4)"/>
  <path d="M 30 70 h 30 l 6 -36 h 60 l 6 36 h 20" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="36" y="52" font-size="12" fill="var(--text-2)">load dump: high energy · 100ms</text>
  <line x1="210" y1="70" x2="370" y2="70" stroke="var(--gray-4)"/>
  <path d="M 210 70 h 20 v 30 h 40 v -30 h 30" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="216" y="38" font-size="12" fill="var(--text-2)">cranking: deep sag</text>
  <path d="M 40 160 h 60 l 4 -30 l 4 30 l 30 0" fill="none" stroke="var(--orange)" stroke-width="2"/>
  <text x="44" y="186" font-size="12" fill="var(--text-2)">inductive spike: μs</text>
  <path d="M 210 160 h 20 l 3 -14 l 3 14 l 3 -14 l 3 14 l 3 -14 l 3 14 h 40" fill="none" stroke="var(--orange)" stroke-width="2"/>
  <text x="240" y="186" font-size="12" fill="var(--text-2)">fast transient burst</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="196" width="170" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="128.7" y="222" text-anchor="middle">protection trio: clamp · limit · filter</text>
    <rect x="214" y="196" width="160" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="287.8" y="208" text-anchor="middle">energy class is the selection core</text>
  </g>
</svg>
```

### 一句话
Automotive transients are the power port's brutal exam — load dump, cranking dropout, inductive spikes each with their own character; the clamp-limit-filter trio handles them, with energy class as the selection core.

### 使用场景
**什么时候用**
- Power-port protection design (TVS/filter selection)
- Tracing and reproducing "reset on switching" faults
- Selecting transient-immunity test levels
- Energy budget and derating checks for protective parts

**什么时候不用**
- Electrostatic discharge (ESD) — different mechanism and devices
- Steady-state over/under-voltage — power management
- EMI emissions — sustained frequency-domain disturbance, not a time-domain event
- HV-side surge and insulation coordination — HV safety

### 主线位置
当前: 1
标题: EMC and reliability chain: disturbance to quality loop
说明: Transients are the disturbance-source stage's power-port representative

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **Transients versus ESD**：transients are millisecond energy (TVS absorbs); ESD is nanosecond charge (discharge structures bleed, see [[esd-immunity]]) — both devices and tests differ.
- vs **Load dump versus cranking**：the former "voltage surges" (clamp bleeds), the latter "voltage sags" (power-fail-hold design) — opposite-direction exams.
- vs **Inductive spikes versus EMI**：spikes are "the switch's own transient" (time-domain events); EMI is "sustained disturbance" (frequency-domain) — time versus frequency.
- vs **TVS versus varistor**：both clamp, but a TVS responds fast, carries less single-shot energy and leaks little; a varistor has higher energy density, responds slowly and ages — choose by transient energy and actuation frequency.

### 选择题
A module "occasionally resets when the headlamp relay opens"; the scope shows an ~80V microsecond spike at the power port. The soundest remedy set?
- A. Replace the main chip
- B. TVS clamping at the port plus input filtering — digesting the spike before it reaches internal logic
- C. Disable the headlamp relay
- D. Raise the module's supply voltage
答案: B
解析: Inductive switching transients are treated by "port clamping plus filtering" — digesting the spike at the entrance; chip swaps (A) do not touch port energy and disabling the relay (C) dodges the product function.

### 接下来学什么
- [[esd-immunity]] —— the boundary contrast with ESD
- [[emi-filtering]] —— the input filter's implementation
- [[gate-driver-ic]] —— source-side treatment of power switching transients
- [[grounding-design]] —— the vehicle context of coupling and return

### 来源
- Automotive transient-immunity standards (name reference)
- Power-port protection application notes (name reference)
