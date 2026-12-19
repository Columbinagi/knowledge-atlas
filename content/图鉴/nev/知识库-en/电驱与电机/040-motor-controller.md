## 040. Motor Control Unit (MCU)

- id: `motor-controller`
- 分类: `c3`

### 你可能会说

> What exactly is that box in front of the motor, and why can one motor deliver completely different performance once you swap the controller?

### 是什么

The motor control unit is the box that commands the motor inside the e-drive: it turns the battery's DC into three-phase AC to feed the motor — the higher the frequency it sets, the faster the motor spins; the more current it gives, the more torque the motor delivers. It sits between the battery and the motor, and it is the last stop on the chain from "pressing the pedal" to "the motor producing torque".

### 详解

- Think of the controller as an interpreter: the pedal speaks human ("faster, more force"), while the motor only understands the "rhythm and amplitude" of three-phase AC — the controller translates one into the other in real time. And the translation runs both ways: when driving it converts DC to three-phase AC; when coasting or braking it converts AC back to DC and stores it in the battery — that is regenerative braking.
- In hardware it is a bidirectional converter: when driving, DC becomes three-phase AC (inversion), and when coasting or braking, three-phase AC goes back to DC (rectification, kinetic-energy recovery). Bidirectional energy flow is the most fundamental difference between it and an industrial inverter.
- In the end it decides two things: the output frequency sets the motor's synchronous speed (n = 60f/p), and the output current sets the torque. So where the accelerator pedal lands ultimately comes down to the switching sequence of the six switches on the three-phase bridge.
- Control runs on low-voltage signals while conversion handles high power, both inside one housing: a control board handles the algorithms and protection, a set of power modules handles the switching of large currents, and gate-drive circuits sit in between — which is also why it is called both a "controller" and an "inverter".

### 先知道

- Electric drive system（见 [[edrive-system]]）
- PMSM（见 [[pmsm]]）
- Fundamentals of three-phase AC motors
- Difference between DC and AC

### 别名

MCU、inverter、motor inverter、variable-frequency drive

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the battery feeds the three-phase inverter bridge through the bus capacitor, and the bridge drives the motor with three-phase AC; above, the vehicle controller sends a torque request to the control board, which drives the six bridge switches with gate signals."><defs><marker id="mk-040-mcu-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-040-mcu-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-040-mcu-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-040-mcu-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-040-mcu-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-040-mcu-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="18" y="12" width="86" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/><text x="61" y="31.55" text-anchor="middle" fill="var(--text-2)">VCU</text><line x1="106" y1="27" x2="176" y2="27" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-040-mcu-b)"/><rect x="178" y="12" width="112" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="234" y="31.55" text-anchor="middle" fill="var(--text-2)">Control board</text><line x1="230" y1="44" x2="230" y2="84" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mk-040-mcu-b)"/><rect x="14" y="100" width="60" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="44" y="126.55" text-anchor="middle" fill="var(--text-2)">Battery</text><line x1="76" y1="122" x2="96" y2="122" stroke="var(--orange)" stroke-width="2.6" marker-end="url(#mk-040-mcu-o)"/><rect x="98" y="100" width="60" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="128" y="126.55" text-anchor="middle" fill="var(--text-2)">Bus cap</text><line x1="160" y1="122" x2="178" y2="122" stroke="var(--orange)" stroke-width="2.6" marker-end="url(#mk-040-mcu-o)"/><rect x="180" y="86" width="100" height="72" rx="6" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.6"/><rect x="192" y="96" width="18" height="12" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1.1"/><rect x="220" y="96" width="18" height="12" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1.1"/><rect x="248" y="96" width="18" height="12" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1.1"/><rect x="192" y="136" width="18" height="12" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1.1"/><rect x="220" y="136" width="18" height="12" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1.1"/><rect x="248" y="136" width="18" height="12" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1.1"/><text x="230" y="126.55" text-anchor="middle" fill="var(--text-2)">Inverter</text><line x1="282" y1="122" x2="300" y2="122" stroke="var(--orange)" stroke-width="2.6" marker-end="url(#mk-040-mcu-o)"/><rect x="302" y="100" width="84" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="344" y="126.55" text-anchor="middle" fill="var(--text-2)">Motor</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the six switches have only on and off states; PWM varies the duty cycle along a sine law, and after the winding inductance filters out the switching components the motor sees three-phase sinusoidal currents; the higher the switching frequency the better the waveform, but the greater the device loss."><defs><marker id="t4-motor-controller-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="8" y="82" width="72" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><line x1="28" y1="94" x2="60" y2="94" stroke="var(--brand)" stroke-width="2.4"/><line x1="36" y1="101" x2="52" y2="101" stroke="var(--brand)" stroke-width="1.4"/><text x="44" y="126" text-anchor="middle" fill="var(--text)">DC bus</text><line x1="82" y1="110" x2="94" y2="110" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-motor-controller-b)"/><rect x="96" y="82" width="88" height="56" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><rect x="113" y="90" width="14" height="9" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1"/><rect x="133" y="90" width="14" height="9" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1"/><rect x="153" y="90" width="14" height="9" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1"/><rect x="113" y="103" width="14" height="9" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1"/><rect x="133" y="103" width="14" height="9" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1"/><rect x="153" y="103" width="14" height="9" rx="2" fill="var(--brand)" fill-opacity="0.18" stroke="var(--brand)" stroke-width="1"/><text x="140" y="126" text-anchor="middle" fill="var(--text)">6 switches</text><line x1="186" y1="110" x2="198" y2="110" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-motor-controller-b)"/><rect x="200" y="82" width="76" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><path d="M217 104 a7 7 0 0 1 14 0 a7 7 0 0 1 14 0 a7 7 0 0 1 14 0" fill="none" stroke="var(--brand)" stroke-width="1.8"/><text x="238" y="126" text-anchor="middle" fill="var(--text)">Inductor</text><line x1="278" y1="110" x2="294" y2="110" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-motor-controller-b)"/><rect x="296" y="82" width="96" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><path d="M316 94 q7 -5 14 0 t14 0 t14 0 t14 0" fill="none" stroke="var(--brand)" stroke-width="1.6"/><path d="M316 102 q7 -5 14 0 t14 0 t14 0 t14 0" fill="none" stroke="var(--orange)" stroke-width="1.6"/><path d="M316 110 q7 -5 14 0 t14 0 t14 0 t14 0" fill="none" stroke="var(--green)" stroke-width="1.6"/><text x="344" y="126" text-anchor="middle" fill="var(--text)">3-phase sine</text><text x="200" y="180" font-size="12" text-anchor="middle" fill="var(--text-2)">Duty cycle follows sine · frequency↑ loss↑</text></g></svg>
```

### 一句话

Its job is two things: turning DC into three-phase AC whose frequency and amplitude are both adjustable (the power stage), and shaping it into the speed and torque the vehicle asks for (the control stage) — so it is both a power converter and a motion controller.

### 演示注解


Figure note: Flow view — battery feeds the bus capacitor and the inverter bridge; the control board signals the switches, and AC drives the motor.

Diagram: the power circuit is simplified — the six switches of the three-phase bridge are drawn as two rows of three, without showing the leg wiring; the bus capacitor is in reality connected across the DC bus and is drawn here in series along the energy-flow order; the drive channels from the control board to each switch, and the routing of current and temperature sensing, are not shown.

Labels dropped from the old figure are recorded here. (1) Two footnotes at the bottom of the old figure — "Drive: DC → three-phase AC (frequency sets speed, current sets torque)" and "Regen: three-phase AC → DC (braking energy recovery)" — are covered in the article body; this figure now answers only where the power goes and who controls it. (2) The old arrow captions "torque command" and "gate-drive signal" are gone: the new figure keeps the arrows without text, meaning the vehicle controller (VCU) sends the torque request and the control board sends the switching signals. (3) The old "film capacitor" label now reads "bus cap", following the article wording. (4) The old motor symbol "M" and the small "DC" and "three-phase AC" notes are dropped; the motor keeps its name only.

How to read it: thick orange arrows are the power flow (battery → bus capacitor → bridge → motor, reversed during regen); the thin dashed arrow is the control flow (VCU → control board → bridge switches). High current and low-level signals share one housing but travel on two separate paths.

Figure note: Flow view — DC bus through six switches and an inductor, shaping three-phase sine.

Schematic: the four boxes show conversion order, not circuit topology; the six switches are drawn as two rows of on/off cells, the inductor as a coil symbol, and the three-phase sine in U/V/W colors (U=brand, V=orange, W=green); PWM duty cycle following a sine, and the trade-off between switching frequency and loss, are in the body section "How DC becomes "three-phase AC with adjustable frequency""; n = 60f/p is in the body text and is not labeled in the figure.

### 主线位置

当前: 5

标题: Where this term sits in the "E-Drive & Motors" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. E-Drive Assembly —— a whole assembly, not just a motor
2. Motor Hardware —— why PMSM dominates
3. Windings & Cooling —— hairpin and oil cooling: pushing power density up
4. Other Tech Routes —— induction motors and axial flux
5. Controller & Power Devices —— how DC becomes three-phase AC
6. Transmission —— reducing speed, raising torque, down to the wheels
7. Evaluation —— efficiency maps and metrics

### 正文分点

#### Its place on the command chain: the stage that turns "how much" into "how"

The whole chain runs like this: accelerator-pedal position → the vehicle control unit (VCU) resolves it into a vehicle torque demand → sent over the CAN bus to the MCU → the MCU breaks it down into target values for torque current and excitation current → the current loop computes three-phase voltage commands → PWM turns them into the duty cycles of six switches.

On this chain the VCU only decides "how much" and the MCU decides "how". So it is not just a power device; it is the only translation layer between the motor and the vehicle: every demand the vehicle places on power response ultimately lands on its sampling accuracy, current-loop bandwidth and the smoothness of torque transitions. To judge whether a car's throttle feels responsive, looking at motor specs matters less than looking at the controller's response metrics first.

#### How DC becomes "three-phase AC with adjustable frequency"

The six switches have only on and off states and cannot produce a sine wave by themselves: PWM varies the duty cycle along a sine, and after the winding inductance filters out the high-frequency components, the motor sees three-phase sinusoidal currents — see the PWM flow figure above.

Output frequency sets the synchronous speed (n = 60f/p), and output current sets torque; the higher the switching frequency, the closer the waveform is to a sine, but switching loss grows too — the maximum switching frequency is capped by the device and its heat removal.

#### Three things that are changing at once these years

Devices are changing generation. Main-drive power modules are moving from silicon-based IGBTs to silicon carbide (SiC) — SiC has both lower switching loss and lower conduction loss, and under the same cooling conditions allows a higher switching frequency, giving smoother output current and less filtering and cooling burden; the cost is that the devices themselves are more expensive. According to third-party figures, among the main-drive power modules of NEV passenger cars registered for insurance in China from January to May 2026, SiC MOSFETs accounted for about 30.9% (NE Times scope).

Voltage is going up. Bus voltage is rising from 400V to 800V: doubling the voltage at the same power halves the current, and conductor cross-section, copper loss and heating come down with it. 800V and SiC are essentially tied together — silicon carbide's voltage withstand and low loss suit high-voltage scenarios exactly. In 2026 the penetration of 800V models domestically was about 33%, and within those models the penetration of silicon carbide in the main drive was about 77% (Guosen Securities monthly report, 2026-07-17, with the statistical scope from NE Times).

Integration is deepening. The controller is less and less a separate box, and instead shares its housing and cooling circuit with the motor and reducer — exactly what [[multi-in-one-drive]] is doing. The changes in devices and voltage in turn open up room for integration.

On the safety side there is another requirement that does not change: the main-drive controller sits at the end of the torque command chain, and a failure can directly cause unintended acceleration or loss of power, so under ISO 26262 it is usually classified as ASIL C or ASIL D — the exact level is derived step by step from the vehicle's safety goals, not a tier the device picks for itself.

### 使用场景

**什么时候用**

- When looking at efficiency figures, first ask which level's basis it is: device level, controller level, or assembly end-to-end

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Device / module level</span><span class="mk-tag blue">largest number</span></div><div class="mk-row between"><span>Controller level</span><span class="mk-tag orange">about 98% (peak · illustrative)</span></div><div class="mk-row between"><span>Assembly end-to-end</span><span class="mk-tag gray">about 89% (illustrative)</span></div></div>
```

- When diagnosing "the throttle does not feel responsive", put the MCU-side response metrics on the checklist

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>Current-loop bandwidth</span><span class="mk-line" style="width:52%"></span></div><div class="mk-row"><span>Rotor position estimation</span><span class="mk-line" style="width:38%"></span></div><div class="mk-row"><span>Torque-transition smoothness</span><span class="mk-line" style="width:44%"></span></div></div>
```

**什么时候不用**

- Taking peak efficiency for commonly used region efficiency: peak efficiency often holds at only one operating point

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Peak point</span><span>single operating point</span></div><div class="mk-row between"><span class="mk-tag gray">Commonly used region</span><span class="mk-tag gray">result after operating-condition weighting</span></div></div>
```

- Treating the controller's efficiency directly as the whole vehicle's e-drive efficiency: it is only one link in the chain of multiplied efficiencies

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Controller</span><span class="mk-tag orange">about 98% at peak</span></div><div class="mk-row between"><span>"so the whole e-drive is 98%"</span><span class="mk-tag red">does not hold</span></div></div>
```

### 容易混淆

- vs **Inverter**：strictly speaking, the inverter refers only to the segment of the MCU that converts DC into AC (the power module and its drive), whereas the MCU also contains the control board, sensors and a full set of protection strategies. The industry often uses the two interchangeably, but when it comes to figures like "98% efficiency", be clear which segment is meant.
- vs **Industrial Inverter**：both turn DC into AC, but they are positioned differently. An industrial inverter rates efficiency and temperature rise at the rated point and is designed for a cabinet environment, and regenerative energy is usually dissipated as heat through a braking unit and braking resistor — real recovery needs a dedicated four-quadrant model or energy-feedback unit, limited by grid conditions and cost; a vehicle treats regeneration as a basic function, because every kilowatt-hour directly affects range. In addition, automotive use has to pass vehicle-grade vibration, wide-temperature, EMC and functional-safety requirements. So efficiency and lifetime figures from the two sides cannot be carried over to each other.
- vs **Vehicle Control Unit (VCU)**：the VCU decides "how much torque is wanted" and the MCU decides "how to make the motor produce that torque". On the command chain the VCU is upstream, governing the vehicle's energy and safety strategy; the MCU is downstream and answers only to the motor.

### 选择题

A controller is rated "peak efficiency 99%". Can you conclude from that it is more energy-efficient than another product rated "controller level 98%"?

- A. Yes — 99% is higher than 98%, so it is more efficient
- B. No — you must first confirm whether the two are on the same basis (device level / controller level / assembly level), and whether it is a peak point or an all-condition weighted value
- C. Yes, but you must first convert by bus voltage

答案: B

解析: An efficiency figure does not carry its own basis. For the same controller, the device-level value, the controller-level value and the assembly end-to-end product can differ by several percentage points; a peak point is a single operating point, while the commonly used region is weighted across operating conditions. Without aligning the three there is no comparability — first ask about the denominator, the operating condition and the product stage, then talk about which is higher.

### 告诉 AI

When explaining the motor control unit (MCU), distinguish three levels: device level, controller level and assembly level, and state which losses each level's efficiency figure includes. Whenever "A is X more efficient than B" comes up, also label the denominator basis, whether it is peak or continuous, and whether it is a prototype or a volume-production part; if the basis is not stated, write "basis not stated" rather than converting it for them.

### 接下来学什么

- [[pmsm]] —— back to the motor itself: how the frequency and current the MCU outputs become speed and torque
- [[sic-mosfet]] —— next stop: the six switches on the three-phase bridge are being switched to silicon carbide

### 来源

- The hardware and functional nature of the motor control unit (MCU)（industry explainer compilation, not an official figure）：http://www.cnscience.com/news/html?107955.html
- Overview of the structure, efficiency and parameter ranges of automotive inverters（Baidu Aicaigou encyclopedia, industry compilation）：https://b2bwiki.baidu.com/encyclopedic/ev-inverter
- Division of labour between the vehicle control unit, the MCU and the BMS（Baidu Baike "vehicle control system"）：https://baike.baidu.com/item/%E6%95%B4%E8%BD%A6%E6%8E%A7%E5%88%B6%E7%B3%BB%E7%BB%9F/67481038
- Functional safety level of traction inverters (usually classified ASIL C or ASIL D) and safety mechanisms（Avnet Silica technical article）：https://my.avnet.com/silica/solutions/technologies/power/safety-regulations/iso26262/
- Power-device boom, SiC main-drive penetration and 800V model penetration（Guosen Securities "Energy Electronics Monthly", 2026-07-17; statistical scope from NE Times and CAAM）：https://www.eet-china.com/mp/a511941.html