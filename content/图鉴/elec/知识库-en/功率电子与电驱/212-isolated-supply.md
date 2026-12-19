## 212. Isolated Supply & Isolation

- id: `isolated-supply`
- 主题: `t2`

### 你可能会说

> The high side's ground keeps swinging across hundreds of volts — how does low-voltage control "talk" to it?

### 是什么
Isolated supply and isolated communication are the two infrastructures of galvanic isolation in power electronics: an isolated supply (a transformer carrying energy across the isolation barrier to the high side) and digital isolators (carrying signals across the same barrier). They solve this problem: the high-side drive reference swings across hundreds of volts with the phase output, and if the control side shared its ground, every swing would inject high voltage into the low-voltage system.

### 别名
Isolated power、Digital isolator、Isolation transformer、Magnetic/optical isolation

### 正文分点
#### Principle
Isolation means "energy and signal travel through fields, not wires": the isolated supply's transformer ferries 12V/5V power to the floating side for rectification, with only magnetic coupling across; digital isolators send PWM signals via magnetic or optical coupling while blocking any DC path between grounds. The barrier must withstand both continuous bus swings and transients — isolation withstand voltage and common-mode transient immunity are the two key metrics (CMTI describes whether the signal survives when the reference ground moves fast).

"Not through wires" is only the surface story: the barrier's real job is to give each side its own reference ground — the control ground stays fixed while the drive ground swings with the phase output between the two buses. Once the two sides share ground, the swinging ground becomes an interference source: hundreds of volts of phase voltage sit directly on the control ground, causing sampling drift at best and breakdown at worst. The difficulty is the barrier itself: it must block DC and low-frequency voltage differences while letting high-frequency signals and energy through — the process is about squeezing that contradiction into a workable compromise.

Crossing the barrier splits into three routes by medium: magnetic coupling (transformer), capacitive coupling (on-chip capacitors), and optical coupling (LED plus photodiode). Magnetic and capacitive isolators have low delay and long life, dominating SiC high-frequency scenes; optocouplers are immune to magnetic fields but suffer LED aging and temperature-dependent delay drift, so they mostly serve low-speed channels. One counter-intuitive limit remains: isolators are poor at transmitting a steady DC level — transformers and capacitors only pass changes, so signals must first be modulated into on-off carriers or edge-coded and refreshed periodically; the cost is minimum pulse width and pulse-width distortion, which folds into dead-time and drive timing.

#### What it does
The typical layout: every high-side driver gets one isolated supply (floating ground following the phase output) plus one digital isolator (carrying PWM); low-side devices may use non-isolated drive to save cost. Isolated supplies often carry multiple outputs (positive and negative drive voltages — see [[gate-driver-ic]]'s negative turn-off). The whole inverter's "control ground — drive ground — power ground" partition is drawn by this infrastructure.

Why only the high side needs it: the low-side reference is the DC bus negative, which the control board also uses as ground; the high-side reference is the phase output, jumping between the two buses with every switching event, so it needs a floating supply that jumps along with it plus a signal channel across the barrier. A three-phase inverter therefore needs three isolated supplies and three isolated channels; isolating the low side doubles that, and a dual-motor or three-in-one drive doubles it again — the count drives board area and cost.

This infrastructure serves more than PWM: fault feedback (desaturation, driver undervoltage) travels back from the floating side to the control side (see [[power-fault-protection]]); isolated op-amps or isolated ADCs carry the shunt's millivolt signal into the controller (see [[current-sensing]]); in OBC and DC-DC, isolated CAN keeps the high-voltage side and the low-voltage network on separate grounds. Power scale: a single isolated supply is usually a fraction of a watt to a few watts (typical magnitude), estimated as P≈Qg×ΔV×fsw — with Qg=1 µC, ΔV=15 V and fsw=10 kHz that is about 0.15 W (calculated); modules typically pick the 0.5–3 W class (typical magnitude), while a high-voltage DC-DC is kilowatt-class.

#### How the isolated supply delivers power
- Topology: low-power isolated supplies are most often flyback (single-switch energy storage, the transformer doing both isolation and voltage conversion); push-pull where symmetric multiple outputs are needed; chip-scale solutions build the transformer into the package. Switching frequency is typically hundreds of kHz to a few MHz (typical magnitude) — higher frequency shrinks the transformer but raises switching loss and radiated emissions.
- The transformer is the barrier itself: triple-insulated wire, creepage walls or split bobbins keep the creepage distance between windings; inter-winding capacitance is the path for common-mode current — make it large and CMTI/EMI suffer, make it small and leakage inductance/efficiency suffer; this is the most typical trade-off.
- Regulation and sequencing: a regulated output needs feedback across the barrier (optocoupler, magnetic feedback or aux-winding sensing); multiple outputs (e.g. +15 V and −5 V) suffer cross-regulation. PWM must not be released before the floating-side voltage is established — undervoltage lockout and enable sequencing guarantee it: build the drive supply first, then release PWM, and reverse the order on shutdown.

#### Bootstrap vs isolated supply
- Bootstrap: a diode charges a capacitor from the low-side drive supply, and that capacitor powers the high side while it is on. Cheap, and saves one isolated supply; the price is that the low side must be switched on periodically to refresh — near 100% duty, a high side that stays on for a long time, or a very low switching frequency lets the capacitor voltage sag.
- Isolated supply: independent of switching state, supports any duty cycle and long on-times, and can deliver positive and negative rails; the price is transformer, module and EMI cost.
- Decision rule: cost-sensitive, with a stable low-side refresh window and no negative rail, bootstrap is enough; SiC high frequency, high modulation index, negative turn-off, or a high side that may stay on indefinitely — use an isolated supply. Hybrids are common too: bootstrap on the low side, isolated supply on the high side, decided per channel's operating conditions.

#### Key metrics or failure modes
Four anchors: isolation withstand (the barrier's voltage capability), common-mode transient immunity (signal fidelity under fast ground swings — the higher the dv/dt, the harder; SiC's fast switching raises the bar), isolated-supply ripple (directly affects drive quality), and propagation delay (dead-time accuracy). Typical failure scene: insufficient CMTI lets SiC's steep switching corrupt PWM signals — "occasional device explosions" with failure rates rising as switching speed climbs.

- Withstand voltage is two things: rated isolation voltage is the type-test withstand value (commonly the 2.5–5 kVrms class, typical magnitude), while working voltage is the long-term voltage difference; fix the insulation class first (basic/reinforced), then match datasheet and creepage distance.
- CMTI needs margin: digital isolators commonly reach tens to over a hundred kV/µs (typical magnitude), while SiC switching edges reach tens of V/ns (numerically equivalent, both typical magnitude); if the margin factor is insufficient, batch spread and temperature will eat it.
- The barrier is not an ideal break: 1–2 pF of coupling capacitance at 100 V/ns injects a 0.1–0.2 A common-mode current pulse (calculated), stressing both CMTI and the return path and EMI.

#### Failure criteria and field troubleshooting
- Occasional device explosions, failure rate rising with switching frequency or bus voltage: check the isolated channel's CMTI and the layout on both sides of the barrier first; scope the high-side PWM for missing narrow pulses or false toggles.
- Driver voltage low, slower turn-on, rising loss: check whether isolated-supply ripple and load-transient droop exceed the driver IC's undervoltage window; output-capacitor aging and transformer saturation may both be root causes.
- Insulation resistance falling, hipot leakage rising, carbonized tracks on the PCB surface on teardown: barrier breakdown or tracking, usually from contamination, condensation or insufficient creepage — prevent with cleanliness, conformal coating and slots.
- Delay growing with service time, duty cycle shifting: optocoupler CTR aging; clearly larger delay than the factory value under the same conditions is the criterion — magnetic and capacitive isolation have no such aging mechanism.

#### Selection and datasheet reading
- Order: fix the insulation class and working voltage from the system voltage and safety requirements, then the channel count and direction (PWM forward, faults backward), and finally check CMTI, delay, output power and package creepage.
- Read the datasheet across columns: is rated isolation voltage a one-minute withstand or a working voltage, is CMTI a static or a dynamic test, is delay given as typical or maximum — different conventions cannot be compared directly.
- Automotive and temperature: select by automotive qualification and temperature grade; output-capacitor capacitance drops at low temperature, so cold-start undervoltage needs dedicated validation.

#### Layout and assembly
- Leave enough creepage and clearance per safety rules; no copper or traces directly under the barrier, and add slots to increase surface distance when needed; keep each side's filter capacitors on its own side — never let one "short" the two grounds across the barrier.
- Keep the common-mode return path short: the placement of Y capacitors, shields and chassis ground decides which way common-mode current flows, and poor layout couples noise into sensing; keep sensitive analog traces away from under the transformer and near the barrier. Conformal coating and cleanliness decide long-term insulation life.

#### When not to use it
Fully common-ground low-power circuits need no isolation — it adds cost, volume and delay. The single test: does an independent floating reference exist?

Nor is isolation a universal anti-interference cure: it only cuts the DC path, and common-mode current already coupled in must be handled by shielding, filtering and return paths; save channels where you can — every extra barrier adds delay, cost and a failure point.

Boundary: this card covers only the mechanism, metrics and failure criteria of the two board-level isolation infrastructures; level shifting and protection of the driver belong to [[gate-driver-ic]], isolated sensing to [[current-sensing]], whole-vehicle power-chain topology to [[traction-inverter]], and system-level HV safety and insulation coordination to [[hv-safety-discharge]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Isolation barrier: the low-voltage control domain (fixed control ground) on the left, the floating high-voltage domain (drive ground swinging with the phase) on the right, crossed by an isolated transformer for energy and digital isolators for PWM, with CMTI and withstand annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Isolation: energy and signals both cross the barrier</text>
  <rect x="20" y="44" width="140" height="130" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="90" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">LV control domain</text>
  <text x="90" y="84" font-size="12" fill="var(--text-2)" text-anchor="middle">controller · PMIC</text>
  <text x="90" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">control ground (fixed)</text>
  <rect x="240" y="44" width="140" height="130" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="310" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">HV floating domain</text>
  <text x="310" y="84" font-size="12" fill="var(--text-2)" text-anchor="middle">driver · gate</text>
  <text x="294.4" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">drive ground (swings with phase)</text>
  <rect x="182" y="60" width="36" height="100" rx="5" fill="var(--brand)" opacity="0.2" stroke="var(--brand)" stroke-dasharray="5 4"/>
  <text x="200" y="52" font-size="12" fill="var(--text-2)" text-anchor="middle">barrier</text>
  <path d="M 160 90 h 44" stroke="var(--orange)" stroke-width="2"/>
  <text x="150" y="114" font-size="12" fill="var(--text-2)" text-anchor="middle">energy</text>
  <path d="M 160 130 h 44" stroke="var(--gray-4)" stroke-width="2"/>
  <text x="150" y="148" font-size="12" fill="var(--text-2)" text-anchor="middle">signal</text>
  <text x="118.8" y="162" font-size="12" fill="var(--text-2)" text-anchor="middle">isolated transformer → HV-side power</text>
  <text x="310" y="158" font-size="12" fill="var(--text-2)" text-anchor="middle">digital isolator → PWM</text>
  <text x="200" y="196" font-size="12" fill="var(--text-2)" text-anchor="middle">two metrics: withstand voltage · CMTI</text>
</svg>
```

### 一句话
Isolated supplies and digital channels jointly draw the line between control ground and drive ground — without that barrier, every high-voltage swing lands in the low-voltage system.

### 使用场景
**什么时候用**
- High-side drives of bridge topologies — floating reference mandatory
- Every signal crossing between high- and low-voltage domains
- High dv/dt scenes (SiC) — CMTI must be verified explicitly
- Cross-domain channels such as isolated sensing, isolated CAN and BMS daisy chains

**什么时候不用**
- Fully common-ground low-power circuits
- Cost- and delay-sensitive channels with no floating potential
- A high side with a stable low-side refresh window and no negative rail — bootstrap is cheaper
- Board-level links inside the same low-voltage domain — isolation only adds delay and cost

### 主线位置
当前: 2
标题: Power chain: battery to wheels
说明: Isolation infrastructure is the foundation of the power-conversion link — drive and protection both stand on it

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **Gate driver**：the driver works inside the floating domain (see [[gate-driver-ic]]); the isolated supply and isolator connect it to the control domain — "the worker" versus "the power and signal lines to him".
- vs **High-voltage DC-DC converter**：that is hundreds of watts to kilowatt-class power conversion (see [[dc-dc-converter]]); the isolated supply is sub-watt drive power — a hundredfold scale gap.
- vs **Optocoupler vs magnetic isolator**：optocouplers send light (slower, aging); magnetic isolators couple through transformers (faster, longer life) — magnetic dominates high-frequency SiC scenes.

### 选择题
A SiC inverter occasionally explodes, failure rates climbing with switching frequency; scopes catch sporadic PWM glitches on the high side. The most likely root cause?
- A. Controller firmware bug
- B. Digital isolator's CMTI insufficient for SiC's steep ground swings
- C. Poor cooling
- D. Battery voltage ripple
答案: B
解析: "Failure rate scales with dv/dt plus signal glitches" is the textbook CMTI symptom; firmware bugs show no such frequency correlation, and C/D do not produce glitches.

### 接下来学什么
- [[gate-driver-ic]] —— the consumer of this infrastructure
- [[foc-control]] —— who generates those PWM signals
- [[power-fault-protection]] —— fault signals also ride the isolated channels

### 来源
- Isolation technology textbook (name reference)
- Digital isolator application notes (name reference)
