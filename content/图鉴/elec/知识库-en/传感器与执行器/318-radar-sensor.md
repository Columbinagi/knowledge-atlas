## 318. mmWave Radar

- id: `radar-sensor`
- 主题: `t3`

### 你可能会说

> Cameras go blind in fog and rain — why can radar still "see"?

### 是什么
mmWave radar (emitting millimeter-wavelength electromagnetic waves — mainstream bands 76–81GHz, name reference — and measuring target distance via echo delay and speed via Doppler shift) is the mainstay of long-range ranging and speed measurement. It exists because cameras depend on light and image recognition — fog, rain and night all defeat them; mmWave penetrates rain and fog and measures velocity directly (Doppler), delivering distance-speed pairs in all weather. It answers "how far ahead is a target, and how fast is it closing", not "what is it".

### 别名
mmWave radar、77G radar、FMCW radar、Vehicle radar、Front radar、Corner radar

### 正文分点
#### Principle
The mainstream modulation is FMCW (frequency-modulated continuous wave): the transmitted frequency ramps linearly, the echo mixes with the current transmission, and the beat frequency encodes distance (delay) while the Doppler shift encodes relative speed — one measurement, both quantities, its fundamental advantage over ultrasound. Antenna arrays (MIMO multiple-in-multiple-out) add angle information; angular resolution follows array aperture — limited horizontal aperture makes lateral resolution its weakness.

The beat frequency is set by the sweep parameters: the echo is a delayed copy of the transmit signal, and the residual beat after mixing grows in proportion to the round-trip delay — the farther the target, the higher the beat. Written as f_b ≈ 2·B·R/(c·T): B is sweep bandwidth, T is sweep time, R is range, c is the speed of light (a derivation result; notation follows standard texts). Range resolution is ΔR = c/(2B) — the wider the bandwidth, the better two targets separate; the 76–81GHz band offers usable bandwidth on the order of several GHz, which maps to centimeter-class resolution (typical magnitude, see datasheets) and is the physical basis for separating two cars hundreds of meters out.

Speed comes from Doppler: the shift is f_d = 2·v/λ (v is radial relative speed, λ≈3.9mm near 77GHz). A quick order of magnitude: 60km/h is about 16.7m/s, giving a shift of roughly 8.5kHz (calculated value) — speed accuracy can reach the sub-km/h level (typical magnitude, see datasheets), far better than camera frame-differencing. What runs in hardware is not a single chirp but a frame of equally spaced chirps: an FFT over each chirp for the range dimension, an FFT across chirps for the Doppler dimension — a two-dimensional process that yields range and speed in one shot, which is what "distance and speed in one measurement" actually means.

Angle comes from array phase: the phase difference with which a target arrives at each antenna varies with incidence angle, and measuring it yields azimuth; MIMO with M transmit and N receive antennas synthesizes M×N virtual channels, effectively enlarging the aperture. Angular resolution scales with aperture and inversely with wavelength; a car radar's width is pinned by the bumper, so lateral resolution is inherently weak — when two adjacent targets fall into one beam they merge into a wide target, the "a wall of cars" effect.

From beat frequency to target list there is still a processing chain: constant-false-alarm-rate detection finds points, clustering groups them, tracking filters link them into tracks. Strong reflections create false targets, low-reflectivity targets get missed, stationary targets get filtered out — the root cause of on-road "phantom braking" and missed detections usually sits in this chain, not in the antenna.

#### Key parameters and typical magnitudes
Sizing starts with five quantities. Band and bandwidth: the 24GHz band serves short range and early corner radars, 77–81GHz is today's mainstream (Chinese in-vehicle radar planning centers on 76–79GHz; consult the current regulator document), and wider bandwidth means better range resolution. Detection range: front radars reach the hundred-meter class with reliable detection (typically 150–250m), corner radars the tens-of-meters class (typically 50–80m, see datasheets). Field of view: front radars are narrow and far (about ±10°–±20°), corner radars wide and near (about ±60°–±75°, both typical magnitudes) — a narrow field buys focused energy, a wide field buys coverage. Update rate: 20–50ms per frame (typical magnitude), which sets how fast the tracker responds to maneuvering targets. Output: most units report a target list (range, speed, azimuth, track ID) over CAN or CAN FD, while raw-data output goes over automotive Ethernet (see [[automotive-ethernet]]).

#### What it does
Adaptive cruise (front radar, hundred-meter-class detection), blind-spot monitoring (corner radars), speed measurement for AEB, in-cabin vital detection (child presence — breathing micro-motion). In the ADAS perception stack it owns the "distance-velocity" dimension, complementing the camera's "semantics" (see [[camera-module]]). Its output carries radial velocity by nature, which fusion can use for data association and false-positive rejection; in rain, fog, backlight and at night it provides a fallback ranging channel — the physical card that lets lower-tier ADAS work in bad weather.

#### Key metrics or failure modes
Four anchors: detection range and velocity accuracy (Doppler is its signature), angular resolution (weak lateral identification — "a wall of cars" effect), multi-target resolution (array and signal processing), and stationary-target recognition (zero-Doppler objects risk being filtered — static-vehicle misidentification has been a real incident theme; algorithms keep improving). Typical failure scene: strong reflections and multipath from metal guardrails and tunnel walls — "phantom braking before guardrails"; multipath suppression and mounting calibration are the remedies.

Put into checkable terms: detection range means the farthest detection at a given RCS, where RCS is the target's radar cross-section — a car is on the order of ten-odd square meters, a pedestrian on the order of one square meter (typical magnitudes, varying widely with incidence angle, see test reports) — so the same radar can differ by more than 2× across targets; meanwhile speed, range and angle accuracy are set by Doppler, bandwidth and aperture respectively.

#### When not to use it
Semantic recognition (lanes, lights, pedestrian posture) goes to cameras; skin-distance parking goes to ultrasound — radar is the "far and focused" ranging-speeding specialist. Two more cases should yield: high angular resolution and 3D contour work (high-precision mapping, low obstacles) — 4D imaging radar is still maturing, and lidar point clouds are more direct (see [[lidar-sensor]]); cost-sensitive short-range obstacle detection (parking-slot obstacles, door-opening protection) — ultrasound or capacitive sensing is cheaper.

#### Vehicle integration and calibration (how to use it)
Half of a radar's worth is in the installation. Front radar sits behind the front bumper on the vehicle centerline with its main beam along the longitudinal axis; corner radars sit at the rear bumper corners or near the mirrors, covering the rear-side blind spots. Mounting error turns directly into measurement error: an azimuth error θ produces a lateral error of about r·sinθ at range r — 1° at 100m is about 1.7m, enough to read the adjacent lane as your own — so the line does static calibration, and after part replacement or a collision an after-sales calibration follows (implementation in [[xcp-calibration]]).

The radome and bumper are another trap: radar waves reflect and attenuate passing through the cover, so cover thickness and dielectric constant must be matched; metallic-pigment paint, chrome trim and metal brackets in the beam cause attenuation or false echoes. Multiple radars on one car also interfere: operating in the same band they "see" each other's transmissions, and the industry suppresses this with time-division scheduling, randomized sweep parameters and physical separation (see [[immunity-ems]]、[[emc-overview]]).

#### Failure criteria and field troubleshooting
Failures split into three root-cause classes. External conditions: radome contamination or icing, bumper deformation, bracket loosening, mounting angle changed by a knock — showing up as a sudden range drop, more false targets, out-of-tolerance calibration; check appearance and fault codes before replacing parts. Electromagnetic and scene: multipath and strong reflection off guardrails, tunnel walls, bridges and water surfaces; stationary targets filtered out causing missed static vehicles; low-RCS targets missed — these are algorithm boundaries, improved by multipath suppression and fusion cross-checks, not by parts. Device and communication: RF front-end or baseband failure, supply anomaly, CAN timeout — showing up as whole-frame data loss or a fixed fault code, localized by reading codes.

Disposal goes in tiers: read the radar fault codes (blockage, calibration invalid, communication fault) and the domain controller's fusion anomalies, then re-measure mounting angle with calibration equipment, then reproduce the fixed scenario on a road test. Thresholds such as allowed angle deviation, minimum detection distance and false-alarm rate ceiling follow OEM technical specifications and supplier datasheets; this card gives no universal numbers.

#### Evolution: 4D imaging radar and satellite architecture
Traditional automotive radar outputs only a three-dimensional target list of range, speed and azimuth, with no elevation — so height-sensitive scenes such as overpasses, manhole covers and road signs are easy to misjudge. 4D imaging radar adds the elevation dimension: multiple transceiver chips cascade into hundreds of virtual channels and enlarge the two-dimensional aperture, outputting point clouds with height and reaching angular resolution on the order of 1° (typical magnitude, see datasheets), enough to tell a car on the bridge from a car under it; the price is a step up in data rate, compute and cost, though still clearly below lidar.

Architecturally a parallel shift is underway: from "radar computes a target list and reports it" to "radar does RF and sampling only, and raw data or point clouds go to the domain controller for centralized processing" (the industry calls it satellite architecture; indicative framing). The benefit is joint processing across radars; the cost is link bandwidth and real-time requirements (see [[automotive-ethernet]]). Radar is thus moving from a standalone speed sensor toward an all-weather point-cloud source, and its division of labor with lidar will not disappear.

#### Boundary and adjacent content
This card covers the radar itself: FMCW principles, parameter magnitudes, vehicle integration and calibration, field failures and evolution. For the sensor overview see [[sensor-overview]], image semantics [[camera-module]], point-cloud precision [[lidar-sensor]], near-range detection [[ultrasonic-sensor]], calibration implementation [[xcp-calibration]], electromagnetic immunity [[emc-overview]]、[[immunity-ems]], and environmental testing [[reliability-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="FMCW principle: the transmission ramps linearly in frequency, the echo mixes with it to yield a beat frequency for distance and a Doppler shift for speed, antenna arrays add angle, with lateral resolution and stationary-target risks annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">FMCW: distance and speed in one measurement</text>
  <path d="M 40 60 L 120 100 L 200 60 L 280 100 L 360 60" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="46" y="52" font-size="12" fill="var(--text-2)">TX: linear ramp</text>
  <path d="M 60 150 L 140 190 L 220 150 L 300 190 L 380 150" fill="none" stroke="var(--gray-4)" stroke-width="2" stroke-dasharray="6 3"/>
  <text x="66" y="172" font-size="12" fill="var(--text-2)">RX: delayed + shifted</text>
  <path d="M 160 100 h 120" stroke="var(--orange)" stroke-width="2"/>
  <text x="170" y="118" font-size="12" fill="var(--text-2)">mix → beat = range · shift = speed</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="180" width="104" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="105.6" y="197" text-anchor="middle">strength: velocity · all-weather</text>
    <rect x="148" y="180" width="104" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="200" y="211" text-anchor="middle">weakness: lateral resolution</text>
    <rect x="262" y="180" width="104" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="314" y="197" text-anchor="middle">risk: statics filtered</text>
  </g>
</svg>
```

### 一句话
mmWave radar's FMCW grabs distance and speed in one shot — the all-weather ranging specialist, with lateral resolution and static-target recognition as its eternal homework.

### 使用场景
**什么时候用**
- Adaptive cruise and AEB ranging/speeding
- Blind-spot corner radars
- In-cabin vital detection (breathing micro-motion)
- Fallback ranging in rain, fog, backlight and at night
- Target separation in height-sensitive scenes (overpasses, tunnel mouths) via 4D imaging radar

**什么时候不用**
- Semantic recognition — cameras
- Skin-distance parking — ultrasound
- High-precision 3D contours and mapping — lidar
- Cost-sensitive short-range obstacle detection — ultrasound or capacitive sensing
- Colors, text, traffic-light state — beyond radar

### 主线位置
当前: 2
标题: Sensing and actuation: physics to action
说明: mmWave radar belongs to the sensitive-element stage — electromagnetic transduction

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **LiDAR**：lidar gives point clouds and precision but costs more and hates bad weather; mmWave is all-weather with direct velocity but low resolution — a precision-versus-environment complement (see [[lidar-sensor]]).
- vs **Ultrasonic**：sound speed versus light speed, skin versus hundreds of meters, no velocity versus Doppler — orders of magnitude apart.
- vs **Camera**：radar "sees" but does not "understand" — it knows something is 80m away closing at 60km/h, not whether it is a car; semantics belong to the camera.
- vs **24GHz radar**：the 24GHz band has narrower usable bandwidth, so range and angular resolution both suffer; it serves short-range and early corner radars, while 77–81GHz offers wide bandwidth and small antennas and is today's mainstream.

### 选择题
A front radar occasionally "phantom brakes" on long straight stretches with metal guardrails. The likeliest root cause direction?
- A. Radar chip damage
- B. Strong guardrail reflections and multipath creating false targets — multipath suppression and calibration needed
- C. Camera misidentification
- D. Braking system fault
答案: B
解析: "Metal guardrails + long straights + phantom targets" is the multipath/strong-reflection scene; false targets get treated as vehicles ahead. C is a different sensor, D is downstream of perception.

### 接下来学什么
- [[camera-module]] —— the complementary semantic input
- [[lidar-sensor]] —— the precision alternative
- [[xcp-calibration]] —— the engineering of radar calibration
- [[ultrasonic-sensor]] —— the near-range alternative
- [[sensor-overview]] —— the sensor selection landscape

### 来源
- Automotive mmWave radar textbook (name reference)
- FMCW signal processing application material (name reference)
