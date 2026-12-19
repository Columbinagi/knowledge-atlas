## 222. PFC Circuit

- id: `pfc-circuit`
- 主题: `t2`

### 你可能会说

> The grid only supplies AC — how does the battery "eat" both fully and politely?

### 是什么
The PFC (power factor correction circuit — reshaping the distorted post-rectifier pulse current into a sinusoid in phase with voltage) is the standard input stage of everything that plugs into the grid. It exists because capacitor-input rectification draws current only near voltage peaks — narrow, spiky pulses that pollute the grid with harmonics, waste line capacity, and risk violating input-characteristic requirements. Inside a vehicle charger it is the first treatment of incoming AC: shape the input current, hold the bus steady, then hand the bus to the downstream isolated conversion (see [[onboard-charger]]).

### 别名
Power factor corrector、PFC stage、Input current shaping、Boost PFC、Active power factor correction (APFC)、Active PFC

### 正文分点
#### Principle
The PFC's "correction" target is the power factor: the ratio of active power to apparent power — how much of the electricity delivered to the device actually does work. When voltage is sinusoidal but current is not, two things drag the power factor down together — the phase difference between current and voltage, and the distortion of the current waveform (measured by total harmonic distortion); the textbook composition is power factor ≈ displacement factor × 1/√(1 + distortion²). So "correction" must manage both phase and waveform, and the waveform is the main battle.

Where does the distortion come from? Capacitor-input rectification is the simplest approach: a bridge rectifier feeding a large capacitor directly. The capacitor charges to near the AC peak, after which the diodes conduct only while the instantaneous rectified voltage exceeds the capacitor voltage — current is squeezed into a narrow window near the peak, forming narrow spiky pulses. In typical magnitudes such a circuit reaches a power factor of only 0.5–0.6 (indicative, varying with load and filter capacitance), and its input current harmonics are high. The device works fine, but the grid sees a harmonic source: line and transformer losses rise, sensitive equipment on the same network is disturbed, and input-characteristic requirements fail.

The mainstream is boost-type (Boost) PFC: after bridge rectification, an inductor, switch, diode and bus capacitor form a boost channel; the switch duty is controlled so inductor current tracks the rectified sinusoidal voltage — current becomes a sinusoid in phase with voltage, power factor approaching 1. The output is a stable DC bus (around 400V for the next stage), so PFC doubles as "boost and regulate": whatever the grid voltage does, the bus stays put.

Why boost rather than buck? The boost topology has an inductor on the input side — input current is continuous and directly controllable, and filtering and EMI are relatively easy to handle; the bus must also sit above the input peak (a 220V AC peak is about 311V, and a 400V bus is exactly that headroom), and the downstream wants precisely this high-voltage bus. The bus cannot fall below the input peak — a hard constraint when selecting a topology.

#### What it does
On-vehicle post: the OBC's input stage (the first treatment of incoming AC, see [[onboard-charger]]), chargers, and boost-charge paths on high-voltage platforms. Two-tier benefits: grid-friendly (low harmonics, near-unity power factor) and bus stability (the downstream DC-DC/LLC gets clean input). GaN and SiC devices push PFC switching frequencies up, shrinking the inductor (see [[gan-device]]).

What these posts share is "AC in, bus out": the compliance layer passes input-characteristic requirements, the performance layer hands the downstream a clean bus; in bidirectional designs it gains a second identity — when power flows backwards, the PFC is a grid-tied inverter.

#### Control loop and bus voltage setting
Control is a dual-loop structure. The voltage outer loop watches the bus: when the bus drops below its setpoint, raise the input-current command and pull in more energy; at setpoint, lower it again. The current inner loop watches the input current: it takes the rectified half-wave sinusoid as a template and makes the inductor current hug that template — so the current ends up in phase with voltage. The outer loop has low bandwidth (typically tens of hertz, indicative) so it does not amplify bus ripple into input-current distortion; the inner loop needs high bandwidth to follow waveform changes within a half line cycle.

Setting the bus voltage is a whole-machine trade-off: 400V-class platforms sit near 400V, 800V platforms raise the bus to the 800V class — a higher bus increases voltage and gain stress on downstream devices; a lower one tightens headroom above the input peak and makes hold-up through grid dips harder. The bus capacitor's stored energy must carry the downstream until it switches or restarts; typical magnitudes are tens of milliseconds (indicative, per the whole-machine spec).

#### Topology families and operating modes
Boost PFC splits into three modes by whether inductor current is continuous. Continuous conduction mode (CCM) has low current ripple and suits high power, but diode reverse recovery brings loss and noise; discontinuous and critical-conduction modes (DCM/CRM) return the current to zero every cycle, so the diode turns off at zero current and reverse recovery nearly vanishes — the price is high peak current and load-dependent frequency, suited to the kilowatt class and below.

By how the input bridge is handled, designs split into bridge and bridgeless: a classic bridge PFC still has a rectifier bridge up front, so current always crosses two diodes whose drop is pure heat (typically about 1.5–2V per ampere, indicative); bridgeless topologies do rectification and boosting with two switch legs, and the totem-pole arrangement draws the most attention — its high-frequency leg must deal with body-diode reverse recovery, impossible in the silicon era, which only entered OBCs once wide-bandgap devices spread.

At higher power, interleaving is common: two or three phases offset in phase cancel current ripple, shrink inductors and capacitors, and spread heat across devices. Three-phase-input OBCs (the 11kW, 22kW class) mostly use three-phase PFC such as Vienna-type three-level rectifiers — each switch sees roughly half the bus voltage as stress, a good fit for a three-phase grid input.

#### Key parameters and typical magnitudes
Read a PFC by four quantities first (typical magnitudes, actual measurement governs): full-load power factor is usually around 0.99 and sags at light load; input current harmonics (THD) are usually below the 5% class at full load and worsen at light load; bus voltage accuracy and dynamic sag decide whether the downstream stays stable; efficiency turns directly into heat.

Device voltage rating follows the bus: a 400V-class bus commonly uses 650V-class switches, an 800V-class bus needs the 1200V class (typical magnitudes). Switching frequency ranges from tens of kHz with silicon devices to hundreds of kHz with SiC/GaN — higher frequency shrinks the inductor, but switching loss, drive difficulty and EMI all rise together. Bus capacitors are chosen by ripple current and lifetime: electrolytics bring large capacitance but lifetime suffers with temperature, film capacitors endure ripple but take more volume.

#### How to use it: selection order and design points
Fix the order: input first (single- or three-phase, voltage range, power level), then bus voltage and whether the design is bidirectional, then topology and operating mode, then devices, drive and control. The power class serves as a quick guide: the kilowatt class and below uses DCM/CRM to save cost; a few kW to a dozen kW uses CCM, interleaved when needed; power density and efficiency goals use bridgeless totem-pole with wide-bandgap devices; three-phase high power uses three-level-type topologies.

A few commonly missed companions: the input needs inrush suppression and startup inrush limiting, or the capacitor's charging current at power-on will stress the fuse and rectifier bridge; the current-sense location decides what waveform the loop sees (see [[current-sensing]]); the gate drive must be designed for the device's gate window (see [[gate-driver-ic]]); the PFC is itself a noise source, so input filtering and layout must be done together (see [[emi-filtering]]). Bus setting must also align with the downstream — the LLC's gain range decides whether and how far the bus can be lowered (see [[llc-resonant-converter]]).

#### Key metrics or failure modes
Four anchors: power factor (target near 1), current harmonics (grid quality and compliance), bus stability (the downstream's foundation), and efficiency. Typical failure scene: PFC switch failure collapses or destabilizes the bus — the OBC reports "charging interrupted, bus fault", because the downstream entirely depends on the PFC-built bus; when diagnosing charging faults, check whether the bus voltage established first.

Read failures as chains. Switch breakdown (voltage spikes, over-temperature, weak gate drive are common causes) → bus collapse or shoot-through → downstream undervoltage protection, machine shutdown. Bus capacitor aging is a chronic failure: ripple-current heating and electrolyte dry-out drop capacitance and raise ESR → bus ripple grows → the downstream browns out or the loop destabilizes at heavy load; the rule of thumb is "lifetime halves per temperature step" (typical magnitude, indicative).

Inductor saturation is another path: at startup, inrush or extreme operating points the inductor saturates, current climbs steeply → overcurrent protection trips or devices are damaged. On the control side, light-load oscillation and audible noise are common: at light load the PFC may enter burst mode, worsening power factor and harmonics while the inductor hums audibly — usually a design trade-off, not a fault. Diagnosis order: confirm the bus is established and how big its ripple is, then check whether the input-current waveform follows voltage, and finally measure power factor, harmonics and device temperature rise; if the bus never comes up, the fault is almost certainly upstream.

#### When not to use it
Battery-to-battery internal conversion needs no PFC — it exists only for AC input; and low-power, grid-politeness-insensitive applications may use passive PFC (simple inductor filtering — cheap but weak).

Passive PFC deserves a clear position: an LC network passively widens the conduction angle — cheap and simple, but power factor only reaches the 0.7–0.8 class (typical magnitude), bulk is large and it drifts with load; it only pays off at tens to a hundred watts where harmonics are not strictly regulated.

#### Boundaries
This card covers the PFC stage itself: why shaping is needed, how control and bus work together, how to choose a topology, how to read parameters, how to read failures. Isolated downstream conversion belongs to [[llc-resonant-converter]], whole-machine structure to [[onboard-charger]], device physics to [[sic-mosfet]], [[gan-device]], [[power-diode]], drive to [[gate-driver-ic]], EMC and filtering to [[emc-overview]], [[emi-filtering]], protection to [[power-fault-protection]], thermal design to [[power-thermal-design]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Boost PFC structure and current shaping: rectifier bridge into inductor-switch-diode boost channel with bus capacitor output; below, spiky pre-shaping current versus the shaped sinusoid in phase with voltage">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Boost PFC: taming current into a sinusoid</text>
  <rect x="20" y="46" width="62" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="51" y="70" font-size="12" fill="var(--text-2)" text-anchor="middle">AC grid</text>
  <rect x="96" y="46" width="52" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="122" y="70" font-size="12" fill="var(--text-2)" text-anchor="middle">rectifier</text>
  <rect x="160" y="52" width="14" height="28" rx="3" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="167" y="44" font-size="12" fill="var(--text-2)" text-anchor="middle">inductor</text>
  <rect x="200" y="46" width="30" height="20" rx="4" fill="var(--brand)" opacity="0.5"/>
  <text x="215" y="40" font-size="12" fill="var(--text-2)" text-anchor="middle">switch</text>
  <path d="M 244 46 v -10 h 6 v 20" fill="none" stroke="var(--gray-4)" stroke-width="2"/>
  <text x="252" y="40" font-size="12" fill="var(--text-2)">diode</text>
  <rect x="288" y="50" width="36" height="32" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="306" y="70" font-size="12" fill="var(--text-2)" text-anchor="middle">bus cap</text>
  <rect x="338" y="46" width="48" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="362" y="70" font-size="12" fill="var(--text-2)" text-anchor="middle">next stage</text>
  <line x1="82" y1="66" x2="96" y2="66" stroke="var(--gray-4)"/>
  <line x1="148" y1="66" x2="160" y2="66" stroke="var(--gray-4)"/>
  <line x1="174" y1="66" x2="200" y2="56" stroke="var(--gray-4)"/>
  <line x1="230" y1="56" x2="244" y2="56" stroke="var(--gray-4)"/>
  <line x1="250" y1="56" x2="288" y2="66" stroke="var(--gray-4)"/>
  <line x1="324" y1="66" x2="338" y2="66" stroke="var(--gray-4)"/>
  <text x="30" y="132" font-size="12" fill="var(--text-2)">before</text>
  <path d="M 44 160 q 6 -40 10 0 q 8 -44 12 0 q 8 -40 12 0 q 8 -44 12 0" fill="none" stroke="var(--gray-4)" stroke-width="1.5"/>
  <text x="130" y="150" font-size="12" fill="var(--text-2)">spiky pulses</text>
  <text x="235" y="132" font-size="12" fill="var(--text-2)">after</text>
  <path d="M 250 160 q 30 -36 60 0 q 30 36 60 0" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="287.8" y="150" font-size="12" fill="var(--text-2)">sinusoid in phase</text>
  <text x="200" y="204" font-size="12" fill="var(--text-2)" text-anchor="middle">power factor → 1 · doubles as boost regulation</text>
</svg>
```

### 一句话
PFC retrains how a charging device draws current into a voltage-synchronized sinusoid — grid-friendly and bus-stable in one stroke.

### 使用场景
**什么时候用**
- The first stage of every AC-input device: OBC, chargers
- Boost-charge paths on high-voltage platforms
- Where grid harmonics and power factor requirements apply
- The three-phase PFC stage of three-phase-input high-power OBCs (11kW, 22kW class)

**什么时候不用**
- Battery-to-battery internal conversion — no AC input, no PFC
- Tiny low-power applications where passive PFC suffices
- DC-input devices such as traction inverters and DC-DC converters — no AC line, nothing to shape
- Auxiliary supplies at tens of watts where harmonics are not regulated — passive rectification plus filtering is enough

### 主线位置
当前: 2
标题: Power chain: battery to wheels
说明: PFC is the entry stage of the charging path's conversion link

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **Rectifier bridge**：rectification only changes form (current stays pulsed); PFC then disciplines the current into a sinusoid — "change form" then "behave".
- vs **LLC downstream**：PFC builds the bus, the LLC converts it with isolation (see [[llc-resonant-converter]]) — the classic OBC two-stage pair.
- vs **Reactive compensation**：that is grid-side governance; PFC is device-side discipline — never creating reactive power in the first place.
- vs **Active power filter (APF)**：the APF is a "cleanup device" on the grid or load side, actively injecting anti-phase harmonics; the PFC is the input stage's self-discipline — not making harmonics in the first place.

### 选择题
A car's AC charging interrupts frequently reporting "bus voltage abnormal". Per the OBC two-stage structure, which stage to check first?
- A. The LLC's output rectifier
- B. Whether the front PFC established a stable bus
- C. The charge-gun interface
- D. The 12V auxiliary supply
答案: B
解析: "Bus voltage abnormal" points directly at the PFC's output role — the downstream wholly depends on it; without a stable bus, charging must abort. A only works after the bus is up; C/D have no causal path to the bus.

### 接下来学什么
- [[llc-resonant-converter]] —— the downstream partner
- [[onboard-charger]] —— PFC's place in the whole machine
- [[gan-device]] —— the device behind PFC's high-frequency push
- [[sic-mosfet]] —— 800V buses push PFC devices toward SiC
- [[emi-filtering]] —— PFC is a noise source; how to pair it with filters

### 来源
- Power factor correction textbook (name reference)
- OBC PFC stage application notes (name reference)
