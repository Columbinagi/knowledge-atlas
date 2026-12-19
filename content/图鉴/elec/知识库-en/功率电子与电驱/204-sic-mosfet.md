## 204. SiC MOSFET

- id: `sic-mosfet`
- 主题: `t2`

### 你可能会说

> SiC saves power and adds range — what exactly does it cost and what does it save?

### 是什么
The SiC MOSFET extends the resistive conduction model of MOSFETs into the high-voltage domain. It exists because silicon MOSFETs become unacceptable above 600V while silicon IGBTs cannot switch fast — and the wide-bandgap properties of SiC (see [[semiconductor-materials]]) solve both at once: low resistance at high voltage plus fast switching.

Read it in three layers: the material (4H-SiC and its wide bandgap) sets the physical ceiling, the structure (planar or trench gate, body diode) decides how much of it you can actually use, and the package plus drive decide how much is realized — "same SiC, different vendor, different result" comes down to those last two layers.

### 别名
Silicon carbide MOSFET、SiC switch、Wide-bandgap MOSFET、4H-SiC MOSFET、SiC power switch

### 正文分点
#### Principle
Two material advantages translate into device benefits: (1) at equal voltage the device can be made thinner, cutting on-resistance far below silicon — lower conduction loss at the same current; (2) fast switching with no IGBT tail — low switching loss enabling tens to hundreds of kHz, which shrinks inductors and capacitors and with them the whole inverter. An indirect benefit: higher junction temperature tolerance, leaving cooling design more margin.

Pushing the material advantage into device parameters takes one more link in the causal chain: SiC's critical breakdown field is roughly 8–10 times that of silicon (see [[semiconductor-materials]]), so at the same voltage rating the drift region can be an order of magnitude thinner and its resistance falls accordingly; but SiC's MOS channel mobility is itself suppressed by interface traps to well below silicon's (typical magnitude), which makes channel resistance the largest share of the total. Design therefore shifts from "shrinking the drift region" to "winning the channel": higher cell density, trench gates and gate-oxide interface passivation all push that resistance back down.

Fast switching comes from being "unipolar": only majority carriers conduct, so turn-off has no tail — at the cost of no conductivity modulation, with an on-state drop that is pure resistance, which is exactly why SiC is pushed so hard on on-resistance. The gate oxide is the other price: it works under higher fields, so long-term reliability must be assessed against actual gate voltage and temperature (see [[chip-failure-mechanisms]]).

#### Device structure and process window
Commercial devices fall into a few gate-structure routes: planar (DMOS) is mature with a lower oxide field but has low cell density and a large channel share of resistance; a trench gate turns the channel vertical for higher density and lower on-resistance, at the cost of concentrated oxide field at the trench bottom and tighter reliability requirements. The termination structure determines actual withstand voltage.

The process window differs sharply from silicon: SiC dopant diffusion is so slow that junctions are formed almost entirely by high-temperature ion implantation, and implant damage needs activation anneals at the 1600–1700°C level (typical magnitude, indicative); the gate oxide is thermally grown and then nitrided or annealed to suppress interface traps; ohmic contacts also need a high-temperature anneal. These steps are harder to scale than the substrate, which is a deep reason behind SiC cost and supply cadence (see [[chip-process-nodes]], [[chip-supply-chain]]).

#### What it does
The 800V traction inverter is SiC's signature application: efficiency gains convert directly into range or performance, with the largest benefit at sustained highway load (as of 2026, SiC main switches are mainstream on premium e-drives). Other posts: OBC PFC and DC-DC stages, high-power chargers.

400V platforms use it too: 650V/750V SiC MOSFETs can enter the OBC's PFC totem-pole stage and LLC primary side, pushing frequency up and shrinking magnetics; high-power charger modules likewise (see [[onboard-charger]], [[pfc-circuit]]).

At system level you have to do the whole-account math: inverter efficiency converts into range by operating point, while smaller passives and heatsinks bring weight and packaging gains; but the benefit peaks at high speed and high load, while city low-load operation is diluted by light-load efficiency (see [[traction-inverter]]).

#### Key metrics and typical magnitudes
Voltage classes: 650/750V, 1200V and 1700V are the common three; 800V platforms take the 1200V class and 400V platforms the 650/750V class, with long-term working voltage usually held to 60–70% of the rating (industry norm, see [[derating-design]]). On-resistance: 1200V discretes are commonly in the tens of milliohms, with modules binned by parallel die count and current; the device has a positive temperature coefficient, often adding 50–100% from 25°C to 150°C (typical magnitude, per datasheet curves, indicative).

Gate voltage window: typically 15–18V for turn-on and a −3 to −5V negative bias for turn-off (typical practice, indicative); gate charge is on the same order as a silicon device of the same voltage class and much smaller than an IGBT's (typical magnitude). On the switching side, no tail keeps turn-off energy low, but stored output-capacitance energy is a large share and not negligible at light load — higher frequency is not automatically better; count magnetics and Coss in the total. Short-circuit withstand is only a few microseconds, shorter than the roughly ten microseconds of a silicon IGBT (typical magnitude, per datasheet). The body diode has a high forward drop and small reverse-recovery charge; whether it can freewheel long-term depends on bipolar degradation and dead-time loss.

#### Key metrics or failure modes
Four anchors: on-resistance (conduction loss), switching energy (switching loss), gate charge (drive loss and driver sizing), and short-circuit withstand (shorter than IGBT — protection windows tighten to sub-microsecond detection). Typical failure scene: porting silicon-IGBT drive habits (slow switching, wrong gate voltages) onto SiC causes oscillation and abnormal loss — "new device, old drive discipline" is the classic SiC integration stumble; gate overshoot also erodes the oxide over time (see [[gate-driver-ic]]).

The failure chain splits into electrical, thermal and mechanical layers: the gate oxide fears two things — bias temperature instability (BTI) drifting the threshold voltage and time-dependent dielectric breakdown (TDDB) creeping gate leakage up, ending in a gate short that often looks like a failure without warning; on the body-diode side, basal-plane dislocations expand into stacking faults under forward conduction, raising forward drop and on-resistance together — bipolar degradation. It may not fail immediately, but efficiency and temperature rise on the same half-bridge drift out of balance.

Three more: short circuit and overcurrent — high current density and short withstand mean a slow desaturation trip is a blown device (see [[power-fault-protection]]); crosstalk and false turn-on — high dv/dt couples through Miller capacitance and turns on a device that should be off, the classic source of half-bridge shoot-through; package fatigue — sinter layers and ceramic substrates fatigue under power cycling, raising thermal resistance and then junction temperature in a positive feedback loop (see [[power-module-packaging]]).

Field criteria: a desaturation or overcurrent trip, power limiting and derating, three-phase current imbalance, or a slow decline in efficiency and range are all possible degradation signals; checking gate leakage, body-diode drop drift and thermal resistance is the most direct teardown evidence (thresholds per datasheet and failure-analysis norms).

#### Drive and protection discipline
Gate voltage is the first rule: 15–18V on-state to keep on-resistance down; a −3 to −5V negative bias at turn-off to suppress false turn-on; do not push the upper rail to the oxide's withstand limit, or the oxide is damaged over time (see [[gate-driver-ic]]). The second is gate resistance: turn-on resistance sets dv/dt and EMI, turn-off resistance sets turn-off overshoot, hence the common split resistors and even condition-switched active driving.

The third is source inductance: common-source inductance induces voltage in the gate loop, cancelling drive voltage, slowing switching and even causing oscillation — Kelvin-source packages exist for exactly this. The fourth is protection: desaturation thresholds and blanking time must be re-sized to SiC's short-circuit withstand, with soft turn-off to limit overshoot; shoot-through, DC-link short and phase short need separate measures (see [[power-fault-protection]]).

#### Packaging, paralleling and thermal design
SiC's high-temperature capability must be delivered by the package: silver sintering replaces solder for die attach, cutting thermal resistance and raising power-cycle life; substrates use DBC or the more temperature-capable AMB, with silicon nitride or aluminium nitride ceramics; copper clips or ribbon bonds cut parasitic inductance and resistance, with Kelvin source brought out separately; double-sided cooling is an option (see [[power-module-packaging]], [[power-thermal-design]]).

Paralleling is the module norm: the positive temperature coefficient of on-resistance naturally helps static current sharing, but threshold-voltage spread, asymmetric gate loops and layout inductance differences still cause dynamic imbalance. Screening dies of the same batch and gate characteristic, symmetrical drive and busbar are the three rules of parallel design. Junction-temperature limits and derating follow company norms (see [[derating-design]], [[reliability-testing]]).

#### Selection and cost
Sequence: voltage first, then current and thermal, price last: (1) voltage from the maximum bus voltage plus switching overshoot allowance, landing on the 650/750V, 1200V or 1700V class; (2) current and thermal from losses computed with 150°C on-resistance against the target junction temperature, then back out die area and die count — never decide on 25°C numbers; (3) switching frequency from the total account of output capacitance, magnetics and EMI; (4) whether the driver IC, isolated supply, desaturation detection and soft turn-off come together; (5) cost and supply — the premium sits mainly in substrate and epitaxy, and module price per watt is still several times the silicon solution (industry norm, varying with substrate size and yield, stable values undisclosed, see [[chip-supply-chain]]).

Cost-sensitive projects compromise: SiC for the main inverter, silicon for auxiliary drives and low voltage; hybrid modules pairing silicon IGBTs with SiC diodes are another route (industry practice). "SiC will fully replace IGBT" is market narrative; engineering chooses on the total account.

#### When not to use it
Cost-sensitive mainstream platforms gain nothing from the premium; low-frequency rectifier stages need no SiC. SiC is the choice of "efficiency and volume first" — never the default.

Three more cases need caution: topologies that need long body-diode freewheeling (gains get eaten by bipolar degradation and dead-time loss); drop-in upgrades that leave drive and protection unchanged; and selection on room-temperature parameters with no thermal design.

#### Boundary
This card covers only the SiC MOSFET as a device — material mechanism, structure, parameters, drive essentials, failure chain and packaging constraints. Material physics belongs to [[semiconductor-materials]]; IGBT to [[igbt]] and GaN to [[gan-device]]; SiC diodes to [[power-diode]]; driver ICs to [[gate-driver-ic]]; inverter topology and control to [[traction-inverter]] and [[foc-control]]; module packaging to [[power-module-packaging]]; thermal design to [[power-thermal-design]]; short-circuit protection to [[power-fault-protection]]; automotive qualification and derating to [[aec-q100]] and [[derating-design]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="SiC versus silicon IGBT: SiC's steep tail-free turn-off on the left versus the IGBT's tail on the right, with loss and cost trade-offs annotated below">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">SiC: fast and efficient — at a price</text>
  <path d="M 40 60 h 30 l 4 24 h 60" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="42" y="52" font-size="12" fill="var(--text-2)">SiC turn-off: steep, no tail</text>
  <path d="M 220 60 h 30 l 4 16 l 6 14 h 8 l 6 -10 h 8 l 8 -8 h 16" fill="none" stroke="var(--gray-4)" stroke-width="2"/>
  <text x="226" y="52" font-size="12" fill="var(--text-2)">IGBT turn-off: tail</text>
  <line x1="30" y1="90" x2="380" y2="90" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="40" y="104" width="150" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="115" y="123" text-anchor="middle">switching loss: low (tens of kHz)</text>
    <rect x="220" y="104" width="150" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="295" y="109" text-anchor="middle">conduction loss: low (thinner)</text>
    <rect x="40" y="142" width="150" height="30" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="115" y="161" text-anchor="middle">gains: small passives · more range</text>
    <rect x="220" y="142" width="150" height="30" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="295" y="147" text-anchor="middle">costs: price · tight protection</text>
  </g>
  <text x="221.1" y="200" font-size="12" fill="var(--text-2)" text-anchor="middle">drive discipline must be relearned: gate overshoot erodes the oxide</text>
</svg>
```

### 一句话
SiC captures "low resistance at high voltage" and "clean fast switching" together — trading price and tighter protection windows for efficiency and volume.

### 使用场景
**什么时候用**
- 800V traction inverter main switches
- High-frequency, high-efficiency OBC and DC-DC stages
- Premium platforms where efficiency and volume pay the premium back
- Traction inverters pushed to tens of kHz while shrinking passives
- High-power-density e-drives that run hot with tight cooling margin

**什么时候不用**
- Cost-sensitive mainstream platforms
- Low-frequency rectification stages
- Silicon-IGBT drop-in upgrades without re-learning drive discipline
- Topologies needing long body-diode freewheeling with immature dead-time optimization

### 主线位置
当前: 2
标题: Power chain: battery to wheels
说明: SiC is the efficiency race's protagonist in the power-conversion link

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **Silicon IGBT**：IGBT conducts with a voltage drop and tails at turn-off, SiC conducts resistively and switches clean; at high voltage SiC wins efficiency and frequency while cost goes the other way.
- vs **GaN devices**：GaN owns mid/low-voltage high frequency (see [[gan-device]]); the 800V main switch remains SiC territory — different division of labor.
- vs **SiC diode**：SiC's first volume device was the Schottky diode (small reverse recovery); SiC MOSFET switches and SiC diodes usually ship together — do not conflate them.

### 选择题
A team upgrades a silicon-IGBT inverter to SiC without changing the drive board; the switches overheat abnormally. The most likely root cause?
- A. Poor-quality SiC parts
- B. Silicon-era drive parameters — wrong switching speed or gate voltage causing oscillation and abnormal loss
- C. Unstable battery voltage
- D. Shorted motor winding
答案: B
解析: SiC switching behavior differs sharply from silicon IGBTs (faster, more sensitive); drive parameters must be redesigned for SiC, and gate overshoot erodes the oxide over time. "New device, old drive discipline" is the classic SiC incident.

### 接下来学什么
- [[gate-driver-ic]] —— the substance of drive discipline: how to turn on and off properly
- [[igbt]] —— the challenger's home ground
- [[semiconductor-materials]] —— the physics beneath SiC's advantages
- [[power-module-packaging]] —— how packaging cashes in SiC's high-temperature capability
- [[power-fault-protection]] —— protecting a shorter short-circuit window

### 来源
- Wide-bandgap power device application textbook (name reference)
- SiC traction inverter white paper (as of 2026, name reference)
