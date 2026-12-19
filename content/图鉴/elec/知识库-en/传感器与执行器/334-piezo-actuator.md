## 334. Piezo Actuator

- id: `piezo-actuator`
- 主题: `t3`

### 你可能会说

> Millisecond response, micron precision — who delivers the injector's "fast and precise"?

### 是什么
Piezo actuators (solid-state devices exploiting the inverse piezoelectric effect — applied voltage deforms the material, yielding micron displacement with millisecond or microsecond response) are the king of "fast and precise" small motion. They exist because electromagnetic actuators carry armature inertia (a millisecond response ceiling), while injection and optics need microsecond-to-millisecond micro-motions — piezo's solid-state deformation has no inertia burden. Unlike electromagnetic schemes, their force comes not from windings and magnetic circuits but from lattice displacement itself: no wearing moving parts and no magnetic field.

### 别名
Piezoelectric ceramic actuator、PZT actuator、PZT stack、piezo stack、inverse-piezoelectric device

### 正文分点
#### Principle
The inverse piezoelectric effect: piezo ceramics (PZT family) deform proportionally to applied voltage (strain tiny — one part in a thousand per layer), so stacks (thin ceramic layers laminated in parallel) accumulate that tiny strain into usable travel (tens of microns). Displacement tracks voltage near-linearly with hysteresis (up and down curves do not coincide — closed-loop compensation is the key to precision); force output is large (high stiffness), response fast (solid-state, no inertia).

Physically it happens in two steps: PZT is a ferroelectric ceramic with a perovskite lattice; after sintering its domains point randomly, so a DC field must first "pole" it — align and lock the domains — before the material shows net piezoelectricity. Once poled, strain is roughly proportional to field, characterised by the d33 coefficient (typically 300–600 pC/N, varying with formulation and temperature; indicative). The strain ceiling is on the order of one part in a thousand, so a ceramic layer tens of microns thick moves only nanometres — a 10 mm stack has about 10 µm of free stroke (calculated value), which is why displacement must be accumulated over many layers.

Stack electrical and mechanical behaviour must be read separately: internal electrodes are sandwiched between layers and the whole stack is co-fired into one body — electrically the layers are in parallel (same voltage across all), mechanically in series (displacements add). That is why a few hundred volts can drive it, while displacement grows with layer count and force with cross-section. A stack must also be preloaded: ceramics tolerate compression but not tension, so it must stay compressed throughout operation (spring, diaphragm or housing preload); any tensile stress initiates cracks — the most common structural mistake in piezo design.

#### What it does
The fast actuation of diesel and gasoline high-pressure injectors (multiple injections — several shots per cycle within milliseconds), camera autofocus (alternative to voice-coil motors), precision valves and optics. The division of labour with solenoids: piezo wins on "fast and precise", solenoids on "travel and cheap".

The injector is its most valuable automotive post: the stack drives a needle (or a servo valve) over tens of microns, opening and closing in the hundred-microsecond range (typical magnitude), so one combustion cycle can host pilot, main and post injections with single-shot quantities down to the 1–2 mm³ magnitude (indicative) — the finer and more precise the splitting, the more room for combustion-noise, emissions and fuel-consumption optimisation; solenoids, limited by armature inertia, need longer intervals and have a larger minimum quantity. Beyond the vehicle the same principle appears in precision valves, optics, semiconductor and medical micro-positioning — all sharing small travel with high precision and response demands; run in reverse, the same ceramic is a sensor (see [[ultrasonic-sensor]]), which this card does not cover.

#### Key metrics or failure modes
Four anchors: travel-versus-voltage (tens of microns demand hundreds of volts — drive electronics are a barrier), hysteresis (up/down curves mismatch — closed-loop position feedback compensates), drift with temperature and aging, brittleness (ceramics are shock-sensitive). Typical failure scene: drive-supply ripple translating into displacement jitter — "injection quantity fluctuating"; power quality writes directly into actuation quality. Long-term high-field aging shrinks travel — "injecting less over years".

Four more quantities matter when reading a datasheet: free stroke, blocking force, stiffness and capacitance. Free stroke is an unloaded figure and shrinks once a load is attached — actual stroke ≈ free stroke × k/(k + load stiffness) (calculated expression), so needle and diaphragm stiffness decide how much of the "nominal travel" survives; stiffness is typically tens to hundreds of N/µm and blocking force can reach the kilonewton magnitude (indicative). Capacitance sits in the microfarad range (indicative) and sets how hard the drive must push: I = C·dV/dt — charging to a hundred volts in a hundred microseconds means ampere-level pulse current.

Failures fall into five mechanisms: brittle cracking (shock, tension, off-centre assembly), delamination and electrode fatigue (high-field cycling), insulation degradation (moisture, silver electromigration), depolarisation (over-temperature) and displacement drift (aging and creep). Field symptoms are usually injection-quantity drift, rising misfire counts or drive fault codes — not necessarily a shattered ceramic; the drive or thermal path may be the culprit.

#### Key parameters and typical magnitudes
Reference-style: remember magnitudes first, exact values per datasheet and vehicle specification. Travel and force: free stroke 10–100 µm (estimated from 10–30 mm stack length at the one-part-in-a-thousand strain magnitude); drive voltage in the hundred-volt range (about 100–200 V, typical magnitude); blocking force from hundreds of newtons to the kilonewton range (indicative). Dynamics and electrical: injector opening/closing in the hundred-microsecond range, capacitance in microfarads, first resonance from kilohertz to tens of kilohertz, open-loop hysteresis 10–15% of full stroke (indicative). Temperature and life: automotive ambient −40 to +125 °C magnitude, with the stack body further bounded by Curie temperature and its thermal path; life is defined by stroke decay (10% magnitude as end-of-life is a common convention), and cycle life can reach the 10⁹ magnitude at rated field and cooling (indicative). These numbers are not comparable across parts — change preload, load stiffness or drive waveform and travel, response and life all move.

#### Drive electronics and closed loop
Piezo is a capacitive load; driving it is essentially "moving charge quickly". Voltage drive is the direct route: a boost converter lifts 12 V to the hundred-volt range and power switches charge and discharge the stack along the waveform — mature circuitry, but displacement follows voltage, so hysteresis and temperature drift enter the output; charge drive makes displacement roughly proportional to injected charge and can cut hysteresis to the few-percent magnitude (industry practice), at the cost of more complex circuitry and sensitivity to leakage. Energy must be recovered: stack energy ½CV² is in the millijoule range, and burning every discharge at high repetition rates makes the drive hot and inefficient. The harness inductance between drive and stack resonates with the capacitance, so wiring must be short and loops small, and high dV/dt must be handled for EMC (see [[emi-emissions]]). Closed loop is the key to precision: precision stages fit displacement feedback and squeeze out hysteresis; injectors have no room for feedback, so they rely on open-loop drive plus factory calibration, temperature compensation and consistency screening — the precision ceilings of the two forms differ by orders of magnitude.

#### Temperature, aging and life
Aging is the chronic disease: stroke decays logarithmically with time, faster at higher field and higher temperature; factory pre-aging simply moves that early decay inside the plant. Thermal mismatch is the structural disease: PZT thermal expansion is in the 10⁻⁶/°C magnitude (indicative), an order below aluminium, so under temperature cycling the ceramic, internal electrodes, encapsulant and preload hardware expand differently, interface shear eventually delaminates or cracks — hence the mount must not be rigidly clamped; leave a compliant transition or elastic preload. Moisture is the third path: insulation resistance drops, silver electrodes electromigrate, and finally breakdown or abnormal displacement follows; sealing integrity and insulation integrity must be verified separately.

#### Failure criteria and field troubleshooting
Device-level criteria follow the datasheet, commonly three: capacitance (microfarad range; a deviation beyond a percentage threshold is abnormal and the industry uses it for health screening), insulation resistance (megohm range), and displacement/hysteresis (laser or capacitive metrology; cracking shifts stiffness and resonance together). System level returns to function: injection-quantity deviation, misfire counts, rail-pressure ripple, drive fault codes (see [[uds-diagnostics]]). Troubleshoot "electrical first, mechanical second, thermal last": check drive waveform, capacitance and insulation — many "piezo does not move" cases are actually a drive that never boosted; then check preload and gaps — off-centre assembly or insufficient preload cuts stroke and can crack the stack; then check temperature. Life validation belongs to [[reliability-testing]].

#### When not to use it
Large travel (millimeters) and low cost belong to electromagnetic/motor schemes — piezo's "fast and precise" premium only pays off in micro-displacement; teams without HV drive capability should hesitate (high-voltage drive is a real bar).

Three more situations to avoid: strong shock or mounting without preload protection (ceramics fear tension more than compression); mechanisms that must hold position with power off (piezo returns to zero without power unless a mechanical lock is added); and spots with poor cooling close to heat sources (depolarisation is irreversible). Amplifying mechanisms can trade for millimetre travel, but stiffness, precision and bandwidth all suffer — amplification is never free.

#### Boundary
Boundary: this card covers only the piezo actuator — principle, stack structure, parameter system, drive and closed loop, temperature and aging, failure criteria and selection limits. The electromagnetic family is in [[solenoid-actuator]], the motor family in [[dc-motor-actuator]], the family overview in [[actuator-overview]], integrated drive and diagnostics in [[smart-actuator]]; high-voltage drive belongs to power electronics (see [[power-electronics-overview]]), and the same material's acoustic application belongs to [[ultrasonic-sensor]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Piezo stack principle: thin ceramic layers laminated in parallel, voltage deforming each layer with the strains accumulating into tens-of-micron displacement, hysteresis curves and aging drift annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Piezo: voltage → strain → accumulated displacement</text>
  <g>
    <rect x="60" y="128" width="24" height="8" rx="2" fill="var(--brand)" opacity="0.5"/>
    <rect x="60" y="118" width="24" height="8" rx="2" fill="var(--brand)" opacity="0.5"/>
    <rect x="60" y="108" width="24" height="8" rx="2" fill="var(--brand)" opacity="0.5"/>
    <rect x="60" y="98" width="24" height="8" rx="2" fill="var(--brand)" opacity="0.5"/>
    <rect x="60" y="88" width="24" height="8" rx="2" fill="var(--brand)" opacity="0.5"/>
  </g>
  <text x="72" y="150" font-size="12" fill="var(--text-2)" text-anchor="middle">stack</text>
  <text x="72" y="164" font-size="12" fill="var(--text-2)" text-anchor="middle">layers in parallel</text>
  <path d="M 84 108 h 30" stroke="var(--orange)" stroke-width="3"/>
  <path d="M 114 108 l -8 -4 v 8 Z" fill="var(--orange)"/>
  <text x="122" y="118" font-size="12" fill="var(--text-2)">travel (tens of μm)</text>
  <rect x="170" y="80" width="70" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M 182 128 q 20 -8 46 -40" fill="none" stroke="var(--brand)" stroke-width="1.5"/>
  <path d="M 228 128 q -20 -6 -46 -40" fill="none" stroke="var(--gray-4)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="205" y="148" font-size="12" fill="var(--text-2)" text-anchor="middle">hysteresis curve</text>
  <text x="205" y="76" font-size="12" fill="var(--text-2)" text-anchor="middle">up ≠ down</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="260" y="86" width="120" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="287.8" y="103" text-anchor="middle">strengths: fast · precise · strong</text>
    <rect x="260" y="120" width="120" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="314.2" y="133" text-anchor="middle">barrier: hundreds of volts</text>
  </g>
  <text x="201.3" y="180" font-size="12" fill="var(--text-2)" text-anchor="middle">posts: high-pressure injection · autofocus · precision valves</text>
  <text x="200" y="206" font-size="12" fill="var(--text-2)" text-anchor="middle">failures: supply ripple → jitter; aging → travel decay</text>
</svg>
```

### 一句话
The piezo actuator stacks "applying voltage means deformation" into usable travel — the industry ceiling of fast-and-precise, paid for with HV drive and hysteresis compensation.

### 使用场景
**什么时候用**
- Fast micro-displacement in the micron range, completed within milliseconds (injectors, precision valves, autofocus)
- Small travel with high force demand (blocking force up to the kilonewton magnitude, travel tens of microns; indicative)
- Combustion optimisation requiring several small shots per cycle (pilot, main, post)
- Precision positioning without magnetics, wear or contamination (industrial extension)
- Nanometre-level positioning stages with displacement feedback (closed loop against hysteresis)
- Fault diagnosis and health screening of piezo injectors (capacitance, drive waveform, injection-quantity consistency)

**什么时候不用**
- Millimetre-plus travel — motor with transmission, or electromagnetic schemes
- Cost-sensitive, high-volume on/off action — solenoids and relays
- Systems without HV drive or thermal management capability
- Shock-heavy installations without preload protection
- Mechanisms that must hold position unpowered, or need large-travel force output

### 主线位置
当前: 5
标题: Sensing and actuation: physics to action
说明: The piezo actuator belongs to the actuation-output stage — solid-state transduction

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **Solenoid**：piezo is solid-state and inertia-free (microseconds) versus armature inertia (milliseconds); piezo travels microns versus millimeters — "fast and micro" versus "slow and large".
- vs **Ultrasonic transducer**：the same piezo material, one side making sound waves (vibration), this side static displacement — frequency-domain applications differ.
- vs **Hysteresis versus linearity**：the displacement-voltage relation hystereses (up ≠ down) — open-loop precision is limited, closed-loop feedback is the key.
- vs **Piezo motor (ultrasonic motor)**：same piezo ceramic, but an ultrasonic motor drives a rotor through friction from stator vibration (continuous rotation, large travel), while an actuator uses the stack's static deformation for micro-displacement — "vibration-friction drive" and "static deformation" are two different paths.

### 选择题
A piezo injector shows "injection quantity varying between batches"; trace reveals drive-supply ripple. The explanation and remedy?
- A. Replace the ceramic stack
- B. Piezo displacement tracks voltage — supply ripple becomes displacement jitter directly; clean up the drive supply and add closed-loop position compensation
- C. Raise injection frequency
- D. Replace the fuel filter
答案: B
解析: "Voltage means displacement" cuts both ways — the supply's ripple is faithfully translated into displacement jitter; power quality and closed-loop compensation are the remedies. Swapping parts (A) does not touch the supply, C/D have no causal path.

### 接下来学什么
- [[solenoid-actuator]] —— the slower larger electromagnetic sibling
- [[smart-actuator]] —— the integrated-drive form
- [[ultrasonic-sensor]] —— the same material's acoustic application
- [[actuator-overview]] —— the actuator family overview

### 来源
- Piezo actuator textbook (name reference)
- Precision injection application report (name reference)
