## 322. LiDAR

- id: `lidar-sensor`
- 主题: `t3`

### 你可能会说

> Lidar is absurdly expensive — why do some cars insist on it?

### 是什么
LiDAR (an active sensor emitting near-infrared laser and rebuilding a three-dimensional point cloud of the surroundings by measuring echo time-of-flight or phase) is the representative of high-precision 3D perception. It exists because cameras have 2D images without exact depth, radar has velocity without contour — and lidar outputs "where every point is" in 3D geometry; semantically-ambiguous but geometrically-obvious static obstacles (overturned trucks, fallen rocks) are its exclusive territory. It does not read the scene; it measures it — turning the surroundings into points with 3D coordinates and leaving semantic judgment to downstream fusion and recognition.

### 别名
Laser radar、Point-cloud sensor、Laser scanner、LiDAR

### 正文分点
#### Principle
Ranging splits into ToF (time-of-flight — short pulses, echo return timed to picosecond precision since light is fast, distance = c × t ÷ 2) and FMCW variants (simultaneous velocity). Scanning defines the cloud shape: mechanical rotation (mirrors/prisms — the classic reliability problem), MEMS micro-mirrors, solid-state electronic scanning (Flash/OPA). Point density and angular resolution follow scan rate and beam count.

The time budget is intuitive: light travels about 30 cm in 1 nanosecond, so a round trip halves to about 15 cm one-way; separating 1 cm of range demands timing resolution near 67 picoseconds (calculated). The difficulty is timing, not emitting. FMCW takes the other path: a continuous wave whose frequency ramps linearly, mixed with the returning light to give a beat frequency — beat maps to range, Doppler shift to radial velocity, structurally identical to mmWave FMCW but with light as the carrier; coherent reception lets a narrow filter suppress the solar background, at the cost of a complex laser and optical path (industry figures).

The scanner decides how the points are laid out: mechanical rotation turns the whole unit through 360° for the most complete cloud, but motor and bearings cap lifetime and size; semi-solid designs steer the beam over a small angle with MEMS micro-mirrors or rotating mirrors — smaller and cheaper, today's mainstream; solid-state Flash floods the whole field of view at once, and OPA steers with an optical phased array — no macroscopic moving parts and better lifetime, but constrained by power density and yield (industry figures).

#### From photon to point cloud
The chain of a lidar: a laser diode fires nanosecond pulses, the scanner points the beam at the target; the echo is collected by the receive lens, passes a narrow-band filter, lands on an APD or SPAD detector and becomes an electrical signal; amplification, timing discrimination, range conversion and angle encoding finally produce the 3D point cloud. Every link shapes quality: pulse width and detector bandwidth set range precision, filter bandwidth sets sunlight immunity, scanner stability decides whether the cloud is smeared.

A point cloud is not an image — each point carries 3D coordinates, and some designs add intensity and multi-echo information; intensity depends on reflectivity, range and incidence angle, so it cannot be treated as brightness. Data rates are high, so production mostly runs over automotive Ethernet (see [[automotive-ethernet]], [[lvds-serdes]]); inside the domain controller the cloud must be time- and extrinsically aligned with cameras and radar, and calibration error turns into ghosting in fusion.

#### Key parameters and typical magnitudes
Selection starts with five quantities. Detection range is usually quoted as the farthest range on a 10% reflectivity target; production forward lidar sits at the hundred-metre level (typically 150–250 m, refer to the datasheet); on one unit the range on a highly reflective sign and on a dark car body can differ more than twofold. Angular resolution decides how far apart two poles can still be separated: 0.1° class corresponds to about 17 cm of point spacing at 100 m (calculated). Point rate runs from the hundred-thousand to million points per second class, frame rate commonly 10 Hz class — the three trade against one another and cannot all be maxed (typical magnitudes, refer to the datasheet). Field of view matters too: forward semi-solid units commonly reach 120° horizontal and 25°–40° vertical (typical magnitudes); the wider the field, the fewer points per degree, "seeing wide" and "seeing fine" trade off — hence the main-lidar-plus-blind-spot-lidar combination.

#### What it does
High-precision 3D perception for automated driving (static odd obstacles, precise contours), near-field blind-spot lidar, mapping and localization aid. Cost has fallen steeply (from tens-of-thousands to thousands of currency units, industry figures as of 2026), moving from "premium exclusive" to "optional mid-high trim" — but "whether to fit it" remains a core route dispute (pure-vision versus mixed-perception camps).

Concretely: lane-level localization and cone recognition for highway pilot; static odd obstacles on urban roads (overturned trucks, debris); redundancy for automatic emergency braking; side near-field and low obstacles (kerbs, bollards) covered by blind-spot lidar. In fusion it supplies geometric ground truth: depth for images, contour for radar; but a point cloud carries no semantics, so the pipeline usually asks it whether, where and how big, and asks the camera what it is.

#### Key metrics or failure modes
Four anchors: range and point density (the carrier of angular resolution), angular resolution (contour discrimination), scanner lifetime (mechanical reliability — solid-state's core selling point), ambient-light immunity (direct sunlight drowns echoes — the 905nm versus 1550nm trade). Typical failure scene: sparse point clouds under direct sun — "perception degrades at high noon", the ambient-light signature; worn rotating mechanisms were the early mechanical designs' reliability shortcoming.

Ambient-light immunity is a physics balance sheet: sunlight gives a strong near-infrared background, echo photon count falls with range squared, and even a narrow-band filter cannot stop direct strong light. 905 nm uses silicon detectors and is cheap, but the solar spectrum is energetic there and the eye-safe emission power is limited; 1550 nm uses fiber lasers and InGaAs detectors, with a higher eye-safe threshold that allows more power, but costs more and suffers stronger glass and water-vapour absorption (industry figures) — the trade is a triangle of cost, range and all-weather capability.

Other failures fall into three root causes: blockage and contamination (dirt, ice, insects, showing as fixed-direction holes in the cloud), environmental scattering (rain, fog and dust erase distant points and spawn floating noise nearby), and interference plus retro-reflection (same-band lidar interference, signs and reflective film causing false points or detector saturation, mitigated by pulse coding and gain control, industry figures). Health is judged on three signs: large fixed holes, near-field noise above limit, extrinsic calibration residual above limit; thresholds per OEM specifications and supplier datasheets.

#### Installation and calibration (how to use)
Placement sets the ceiling: the forward main lidar goes on the front bumper or above the windshield — high and far-seeing, at the cost of drag, styling and cleaning design; side blind-spot units sit on fenders, mirrors or roof sides to cover the near-field blind zone. The window must be cleanable — blockage from dirt is one of the most frequent "faults" of production lidar (industry practice).

Calibration has two steps: static calibration on the line aligns the lidar frame to the vehicle frame; after replacement, collision or suspension work it must be redone. Extrinsic error is amplified into metre-level lateral deviation at 100 m (see [[xcp-calibration]]); joint calibration with cameras must also align timestamps. At vehicle level, vibration, temperature, water/dust ingress plus eye safety and EMC must pass the test specifications (see [[reliability-testing]], [[emc-overview]]).

#### When not to use it
Pure-vision routes (image plus algorithm 3D reconstruction) already cover most scenes — lidar is insurance, not necessity; "fit or not" is a perception-architecture decision (cost, safety redundancy, weather coverage), never a simple technology judgment. Concretely: for cost-tight models focused on highway assist without extreme-scenario fallback, pure vision plus mmWave radar is the better deal; traffic lights, text and colour recognition are beyond it; near-field parking and low obstacles are cheaper with ultrasonic and surround cameras (see [[ultrasonic-sensor]], [[camera-module]]). Conversely, for urban pilot, static odd-obstacle fallback and high-level redundancy, the point cloud is today's most direct geometric evidence.

#### Technology evolution
Scanning has moved from mechanical rotation to semi-solid and solid-state: mechanical gives the fullest cloud but loses on size, lifetime and cost; MEMS mirrors and rotating mirrors shrink the moving part to chip scale and are today's mainstream; Flash and OPA have no macroscopic moving parts but are constrained by power density, field of view and yield (industry figures). Ranging is splitting too: ToF is mature and cheap, FMCW adds simultaneous velocity and interference immunity; 905 nm and 1550 nm coexist, with the cost-versus-safe-power trade deciding the trim level. The cost curve is the real driver from premium to mid-high trim (as of 2026, industry figures) — but cheaper does not mean mandatory; the route debate is really about how much redundancy buys how much safety margin.

#### Boundaries and adjacent topics
This card covers the lidar itself: ranging and scanning principles, parameter magnitudes, installation and calibration, field failures and technology evolution. For the sensor overview see [[sensor-overview]]; all-weather velocity see [[radar-sensor]]; image semantics see [[camera-module]]; near-field detection see [[ultrasonic-sensor]]; high-rate transport see [[lvds-serdes]], [[automotive-ethernet]]; calibration see [[xcp-calibration]]; EMC see [[emc-overview]]; environmental reliability see [[reliability-testing]]; MEMS device principles see [[mems-sensor]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="LiDAR ToF principle: near-infrared pulses hit a target and return, distance computed as light speed × time ÷ 2, scanning sweeps the field into a 3D point cloud, with ambient light and scanner lifetime annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">LiDAR: measuring the world with light speed</text>
  <rect x="30" y="80" width="60" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="60" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">LiDAR</text>
  <text x="60" y="116" font-size="12" fill="var(--text-2)" text-anchor="middle">TX/RX</text>
  <path d="M 90 92 L 210 62" stroke="var(--orange)" stroke-width="2"/>
  <path d="M 210 122 L 90 118" stroke="var(--gray-4)" stroke-width="2" stroke-dasharray="5 3"/>
  <rect x="210" y="50" width="60" height="80" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="240" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">target</text>
  <text x="240" y="110" font-size="12" fill="var(--text-2)" text-anchor="middle">(overturned truck)</text>
  <text x="104" y="60" font-size="12" fill="var(--text-2)">outgoing pulse</text>
  <text x="110" y="140" font-size="12" fill="var(--text-2)">echo → range = c × t ÷ 2</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="30" y="170" width="110" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="85" y="187" text-anchor="middle">output: 3D point cloud</text>
    <rect x="150" y="170" width="110" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="205" y="173" text-anchor="middle">exclusivity: obvious geometry</text>
    <rect x="270" y="170" width="110" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="320.8" y="187" text-anchor="middle">weakness: harsh sunlight</text>
  </g>
</svg>
```

### 一句话
LiDAR measures 3D space directly at light speed — semantically-hard but geometrically-obvious static obstacles are its exclusive ground, with cost and weather robustness as its continuous homework.

### 使用场景
**什么时候用**
- High-precision 3D perception and static odd-obstacle recognition
- Near-field blind-spot lidar
- Redundancy insurance in perception architecture
- Geometric fallback for urban pilot and high-level assisted driving
- Mapping, localization and parking-memory slot recognition
- Detection of irregular obstacles in work zones, cones, debris

**什么时候不用**
- Scenes pure vision already covers (cost trade)
- Semantics themselves — point clouds carry none
- Traffic-light state, text and colour recognition
- Near-field low obstacles and parking — ultrasonic and surround cameras are cheaper
- Cost-tight models with only basic assisted driving

### 主线位置
当前: 1
标题: Sensing and actuation: physics to action
说明: LiDAR covers the measured quantity of 3D geometry

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **mmWave radar**：lidar outputs point clouds, mmWave outputs "range-speed pairs"; lidar fears the sun, mmWave is all-weather — geometry precision versus environment robustness (see [[radar-sensor]]).
- vs **ToF vs FMCW**：ToF measures pure range (mainstream); FMCW adds velocity and interference immunity (the rising direction) — two technical routes.
- vs **Mechanical vs solid-state**：mechanical rotation struggles with lifetime and size; solid-state (MEMS/Flash) has no moving parts — the industry's direction.
- vs **Stereo vision**：stereo computes depth passively from disparity at low cost, but fails in low light and on textureless surfaces; lidar emits actively and measures directly — an active-versus-passive division.

### 选择题
An ADAS system shows "noticeably sparse point clouds only under direct noon sun", normal otherwise. The soundest explanation?
- A. Scanner mechanism failure
- B. Strong ambient light drowning part of the echoes — a known LiDAR weakness
- C. Outdated point-cloud algorithm
- D. Dirty windshield
答案: B
解析: "Sparse only at direct noon" points at ambient light — the solar spectrum covers laser wavelengths and strong daylight drowns weak echoes; a physical limitation managed by wavelength choice and filtering. A would be permanent, not time-of-day-correlated.

### 接下来学什么
- [[radar-sensor]] —— the all-weather velocity partner
- [[camera-module]] —— the other semantic input
- [[lvds-serdes]] —— the transport lane for big data sensors
- [[sensor-overview]] —— the selection landscape of automotive sensors
- [[xcp-calibration]] —— the engineering of calibration and frame alignment

### 来源
- Vehicle lidar white paper (as of 2026, name reference)
- ADAS perception architecture analysis (name reference)
