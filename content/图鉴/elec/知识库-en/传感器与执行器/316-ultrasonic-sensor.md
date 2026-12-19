## 316. Ultrasonic Sensor

- id: `ultrasonic-sensor`
- 主题: `t3`

### 你可能会说

> The parking beeps quicken as you approach — how is that distance actually computed?

### 是什么
An ultrasonic sensor (a device that fires ~40kHz ultrasonic pulses, captures the obstacle echo, and computes distance as sound speed × round-trip time ÷ 2) is the cost champion of near-range ranging. It solves this problem: parking and low-speed obstacle avoidance need reliable centimeter-to-few-meter ranging — cameras are unreliable up close and in low light, radar has a large near-field blind zone, and ultrasound fills this "skin-distance" band with the cheapest possible structure. The whole chain is only transmit, receive and time — hence cheap, rugged and blind-proof; the vehicle uses it as a ring of "whiskers" on the front and rear bumpers, alarming step by step against distance thresholds.

### 别名
Ultrasonic radar、Parking radar、AK-class sensor (industry nickname)、Sonar probe、Ultrasonic probe

### 正文分点
#### Principle
The physics is time-of-flight (TOF): a transducer (piezoelectric ceramic) fires a short ultrasonic pulse, the wave reflects off obstacles and returns to the receiver, and distance = sound speed × round-trip time ÷ 2. Sound speed varies with temperature (about 0.6 m/s per degree) — accurate ranging requires temperature compensation. The transducer is both speaker and ear (shared or split), with piezoelectric electromechanical conversion at the core (the reverse role of the piezo actuator, see [[piezo-actuator]]).

Sound speed is not a constant: about 343 m/s in dry air at 20℃, rising about 0.6 m/s per degree (typical magnitude). A probe calibrated at 20℃ without compensation shows about a 3.5% distance bias at a 20℃ temperature difference — 3.5cm at 1 meter, 10cm at 3 meters (calculated values). Nearly every probe board therefore carries a temperature sensor feeding the real-time sound speed into the conversion; complaints of "summer-winter distance bias" mostly trace to failed compensation or a wrong calibration temperature point.

Frequency sets another ruler: the 40kHz class corresponds to a wavelength of about 8.6mm (343 ÷ 40000, calculated), so targets thinner than a wavelength (thin wires, grass stems) return weak echoes and are easily missed; "big and low" targets such as manhole covers and curbs return strong echoes and, at oblique incidence, are easily treated as near obstacles. The beam is a wide-angle horn — strongest on axis, weaker off-axis — so the layout relies on multiple probes' beams overlapping to cover the body perimeter.

Shared-transducer probes have a further constraint: after pulse excitation the piezo plate "rings down", needing hundreds of microseconds to milliseconds to quiet, and faint echoes are inaudible meanwhile — that is the origin of the skin blind zone. A 20cm blind zone corresponds to about 1.2ms of round trip (calculated). The split type (one transmit, one receive) separates the receiver from the vibrating element and shrinks the blind zone, at the cost of size and price. A longer pulse train carries more energy but enlarges the blind zone.

#### Transducer and acoustic structure
Taken apart, the probe is three layers: a piezo ceramic plate (automotive commonly PZT class), a matching layer that couples vibration into air, and a backing that absorbs rearward vibration. Air's acoustic impedance is orders of magnitude lower than piezo ceramic; without a matching layer most of the wave reflects back into the ceramic and never leaves — the matching layer "bridges" that impedance gap and doubles as the protective face.

Further out sit the housing, potting compound and sealing ring: the potting fixes the vibrator and blocks moisture, and a crack is the first step toward water-ingress failure; the probe face is flush with or slightly proud of the bumper, with a trim ring between, and some designs add a silicone face to conform to curved surfaces and damp housing crosstalk. Frequency is set by vibrator geometry and material — low frequencies reach farther with poorer directivity, high frequencies give better directivity, a smaller blind zone and shorter range; the automotive 40kHz class is the trade-off between "reaching far enough" and "hearing clearly".

#### Signal chain and decision logic
One chain is: MCU square wave → driver stage steps up to excite the piezo plate (voltage magnitude per specification) → transmit/receive switching → amplification, band-pass filtering, envelope detection or ADC sampling → comparator fixes the echo moment by threshold → timer reads the round-trip time → conversion to distance by sound speed. Every link eats accuracy: group delay, the threshold moment versus the echo leading edge, near-range saturation recovery — all centimeter-class error sources.

Echo amplitude decays with distance; strong near echoes can saturate, while faint far targets are only millivolt level. Engineering practice uses "time-varying gain" — low first, rising with time — plus an adaptive threshold. Timing resolution is not the bottleneck (1μs ≈ 0.17mm, calculated); sound speed, the threshold moment and the beam actually decide accuracy.

Multiple probes cannot fire at the same time: the direct wave between neighboring probes arrives before the target reflection and would be misread as an "in-your-face obstacle". Vehicles use time-division polling, one round on the order of tens to a hundred-plus milliseconds (typical magnitude); demanding designs further assign codes or frequencies to suppress crosstalk. The quickening "beep-beep" is distance crossing successive thresholds, not the refresh rate changing.

#### Key parameters and typical magnitudes
Lookup-style convention — remember a set of "typical magnitudes"; exact values follow the device datasheet and the vehicle specification. Acoustics and range: operating frequency around 40kHz (some designs above 50kHz); nominal range about 0.2–5m, with the effective parking-warning segment mostly 0.3–2.5m; blind zone 15–25cm (larger for shared transmit/receive); near-range accuracy ±1–3cm (after temperature compensation); beam angle about ±30°–±60° horizontally and narrower vertically.

System and electrical: a single probe refreshes in tens of milliseconds and a full-vehicle poll round in tens to a hundred-plus milliseconds; operating temperature -40–85℃; protection IP67 and above, and IP69K where high-pressure washing is required (industry convention); powered from the vehicle 12V, with an interface mostly LIN bus or a dedicated analog/digital line (see [[lin-bus]]).

#### What it does
Parking assist (8–12 probes in a ring around the front and rear bumpers, mainstream as of 2026), near-field obstacle detection, the "skin" perception layer of automated parking. Division with mmWave radar: ultrasound owns "skin within 5 meters", radar owns "far view at hundreds of meters" (see [[radar-sensor]]).

In the function chain it supplies raw values of the "distance" dimension: warning thresholds (1.5m prompt, continuous tone within 0.5m — indicative values, calibrated per model), parking-space boundaries and obstacle constraints for automated parking, and skin-distance collision avoidance for memory and remote parking. The more automated the function, the higher the demand for "continuous, trustworthy distance" — reverse radar only needs "close, beep"; automated parking must know "how close, and is it a real obstacle", so multi-probe cross-checking and fusion are needed.

#### Key metrics or failure modes
Four anchors: range and blind zone (within ~20cm skin is blind — transmit ring-down not finished), ranging accuracy (centimeter class, better with temperature compensation), detection angle (wide beam, low resolution), and environmental sensitivity (rain, snow and foam create chaotic reflections — most rainy-day false alarms trace here). Typical failure sites: an iced or foam-covered probe face gives a continuous beep or fails — cleaning the probe is the first remedy; uncompensated temperature causing "summer-winter distance bias" is another common complaint.

Trace the failure as a chain: the surface is covered by mud, snow, ice or excess paint → the acoustic load changes, ring-down lengthens, the echo weakens → the blind zone grows, the reported distance shortens, false alarms increase → parking assist degrades. The first half is reversible (cleaning and de-icing restore it); the second half is real hardware damage: potting cracks and water ingress → damp piezo plate, electrode corrosion; post-impact bracket deformation or an off-center opening → beam shift; connector water ingress → contact resistance rises, frames drop intermittently.

Criteria come in three tiers: device level, look at echo amplitude, detection range, transmit current and vibrator impedance; system level, look at self-diagnostic fault codes and function-degradation status (see [[uds-diagnostics]]); vehicle level, check whether false or missed detections reproduce in rain, icing, after washing, and after accident repair. Thresholds follow the device datasheet and the vehicle specification; this card gives no universal number; probe replacement usually requires calibration, or sensitivity differences turn directly into warning-distance bias.

#### Layout and vehicle integration
Layout starts with count and position: 4–6 probes on each of the front and rear bumpers, 8–12 in total, is mainstream (as of 2026); models with large lateral blind zones add more. Installation height is commonly 45–60cm above ground (typical magnitude): too high and low curbs and parking locks fall below the beam's lower edge; too low and ground echoes and mud splash arrive first. The axis usually tilts slightly downward by a few degrees, balancing "seeing low obstacles" against "collecting fewer ground echoes".

Mechanical detail decides the false-alarm rate: the opening coaxial with the probe, the flange not pressing the vibrator face; trim-ring clearance must drain water and mud; whether the probe face is flush, slightly proud or slightly recessed changes whether part of the beam is blocked. Excess repaint thickness changes the acoustic load and lowers sensitivity — a common path to "parking radar got sluggish" after body repair. Route the harness inside the bumper, connector facing down with secondary lock and sealing (see [[wiring-harness]], [[connector-technology]]); after installation run ground learning, and for automated parking fuse and calibrate with camera and radar (see [[sensor-overview]]).

#### When not to use it
Long range (beyond ten meters) and high-speed scenarios belong to radar; scenarios needing precise contour recognition belong to cameras — ultrasound is the "near and coarse" specialist, not a general rangefinder.

Boundary: this card covers only the ultrasonic ranging sensor itself — principle, transducer, signal chain, parameters, failure chain and layout essentials. Long-range ranging and velocity see [[radar-sensor]], 3D imaging see [[lidar-sensor]], semantic recognition see [[camera-module]], the chain overview see [[sensor-overview]], amplification and thresholds see [[signal-conditioning]], LIN communication see [[lin-bus]], diagnostics see [[uds-diagnostics]]. Automotive parking probes output distance only; they do not perform Doppler velocity measurement or 3D imaging.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Ultrasonic ranging: the transducer fires a pulse, the wave reflects off an obstacle and returns, distance computed as sound speed × round-trip time ÷ 2, blind zone and temperature compensation annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Time of flight: the wave runs a round trip</text>
  <circle cx="70" cy="100" r="26" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="70" y="140" font-size="12" fill="var(--text-2)" text-anchor="middle">transducer</text>
  <path d="M 96 100 q 40 -36 90 -36 q 50 0 90 36" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="6 3"/>
  <path d="M 276 100 q -40 36 -90 36 q -50 0 -90 -36" fill="none" stroke="var(--gray-4)" stroke-width="2" stroke-dasharray="6 3"/>
  <rect x="280" y="72" width="70" height="56" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="315" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">obstacle</text>
  <text x="96" y="56" font-size="12" fill="var(--text-2)">outgoing pulse</text>
  <text x="240" y="160" font-size="12" fill="var(--text-2)">returning echo</text>
  <rect x="40" y="176" width="320" height="26" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="200" y="194" font-size="12" fill="var(--text-2)" text-anchor="middle">distance = sound speed × time ÷ 2 (temperature compensated)</text>
  <text x="214.5" y="216" font-size="12" fill="var(--text-2)" text-anchor="middle">blind zone ≈ 20cm (ring-down) · rain/snow/foam cause false echoes</text>
</svg>
```

### 一句话
The ultrasonic sensor computes skin distance by timing a sound wave's round trip — near and coarse, cheap and rugged, the cornerstone of parking perception.

### 使用场景
**什么时候用**
- Near-field perception for parking assist and automated parking
- Low-speed obstacle avoidance (within 5 meters) and parking collision avoidance
- Parking-space detection and narrow-passage assist
- Cost-sensitive multi-point layout (8–12 probes covering the body perimeter)
- Near-field redundancy in parking fusion perception (cross-checking camera and radar)

**什么时候不用**
- Beyond ten meters and high-speed scenarios — mmWave radar
- Contour recognition and classification — camera/radar
- Cases needing target velocity — automotive ultrasound measures distance only; velocity goes to radar
- High-precision 3D reconstruction — lidar

### 主线位置
当前: 1
标题: Sensing and actuation: physics to action
说明: Ultrasound covers distance — the skin-distance band of the measured quantities

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **mmWave radar**：ultrasound's sound speed is slow, range short, no velocity measurement; radar at light speed, long range, Doppler velocity (see [[radar-sensor]]) — "skin" versus "far view".
- vs **Laser ranging**：laser is more precise and costlier, rain-snow sensitive; ultrasound is cheap and rugged — precision versus environment.
- vs **Shared vs split transducer**：shared saves space but rings down (blind zone); split shrinks the blind zone at cost — packaging space decides.
- vs **Reverse radar vs automated parking**：the sensors can be the same probe batch, but reverse radar only alarms on distance thresholds while automated parking needs continuous distance and confidence — different function tiers, not a hardware generation.

### 选择题
On rainy days automated parking intermittently "reports phantom obstacles and aborts", and the probe faces show no obvious damage. Most likely root cause?
- A. Transducer failure
- B. Raindrops and water film create chaotic reflections, so echoes are misread as obstacles
- C. Outdated controller software
- D. Harness contact fault
答案: B
解析: Ultrasound treats "any reflective surface" equally — raindrops, water films and foam all produce echoes, the classic rainy-day false-alarm source; this is an environmental-adaptability matter, not hardware damage.

### 接下来学什么
- [[radar-sensor]] —— the long-range velocity partner
- [[piezo-actuator]] —— piezoelectric transduction's actuation side
- [[camera-module]] —— the other input of parking perception
- [[signal-conditioning]] —— the general front end for echo amplification and threshold decisions
- [[lin-bus]] —— the parking probe communication interface

### 来源
- Ultrasonic ranging textbook (name reference)
- Automated parking white paper (as of 2026, name reference)
