## 320. Camera Module

- id: `camera-module`
- 主题: `t3`

### 你可能会说

> The ADAS "understands" the world through cameras? The module itself only "sees".

### 是什么
A vehicle camera module (CIS image sensor plus lens, substrate and interface, outputting image data for ISP and algorithms) is the only sensor providing "semantic-level" visual information. It exists because lanes, traffic lights, pedestrians and signs — everything requiring understanding — only images can carry; radar can tell "something is there" but not "what it is".

It is not a single chip but a small system: the lens controls light intake and sharpness, the CIS does photoelectric conversion, the substrate and sealing control lifetime, and the interface controls transmission distance. Consumer modules compete on pixel count; automotive modules compete on how these four stages hold up under −40 to +85 °C, vibration and damp heat (typical operating range, subject to the datasheet).

### 别名
Vehicle camera、CIS module、Vision sensor、Surround/front-view module

### 正文分点
#### Principle
The imaging chain: light focuses through the lens onto the CIS (CMOS image sensor — each pixel's photodiode converts light to charge) → readout circuits scan row by row → ISP (image signal processing — demosaic, denoise, HDR merge) → algorithms consume. Two automotive CIS specialties: HDR (high dynamic range — tunnel-mouth brightness swings without information loss) and LED flicker suppression (traffic-light LED flicker otherwise makes lights "disappear"). Module-level contamination handling (heating/de-frost, hydrophobic coatings) marks the automotive-versus-consumer watershed.

Exposure is the first link: photodiodes turn photons into electrons, with charge proportional to light intake and exposure time; aperture, exposure time and gain set brightness and noise, and when light is scarce the signal approaches read noise and the picture turns grainy — the physical starting point of low-light performance.

The shutter decides how motion is recorded: a rolling shutter exposes row by row, so fast motion and vibration tilt the target (jello effect) and pulsed sources leave light/dark bands; a global shutter exposes the whole frame at once, with no tilt or bands, but pays in fill factor, low light and cost. In-cabin DMS usually pairs a global shutter with infrared fill light; front view mostly uses rolling shutter.

Color comes from the filter array: each pixel passes only one color, and full color is rebuilt by interpolating neighbors; front ADAS often uses a "red plus clear" pattern, trading color for light intake.

HDR handles brightness coexistence: a single exposure's dynamic range is limited (typically 60–70 dB order, subject to the datasheet), so automotive CIS either combines a long exposure for shadows and a short one for highlights, or splits pixels to capture two exposures in the same frame; the merged result reaches typically 120 dB order (about 10 to the sixth brightness ratio), and higher grades 140 dB order (indicative, subject to the datasheet). The cost: multi-exposure merging produces ghosting on moving edges, while split pixels sacrifice resolution.

LED flicker mitigation (LFM) and HDR are a trade-off pair: traffic-light LEDs dim by pulse-width modulation, switching on and off at tens to hundreds of hertz (typical order); if a row's exposure is shorter than the dark period, the LED appears to flicker or even "disappear" frame by frame. LFM guarantees at least one exposure per row lands in the LED on-period, at the cost of motion blur and highlight saturation.

The ISP is the back half of the imaging chain: black-level correction, defect-pixel correction, demosaic, white balance and color correction, gamma/tone mapping, denoise, sharpening, vignetting and distortion correction; automotive ISP adds LFM and HDR merging on top. Whether the ISP stays in the SoC or becomes a discrete part decides whether the module outputs RAW or usable images (see [[automotive-soc]]).

#### Key parameters and typical magnitudes
Resolution and pixel size: front view mainstream is 8 megapixels (about 3840×2160, typical grade), surround 2–3 megapixels, in-cabin 2–5 megapixels (typical order, subject to the datasheet). Recognition distance depends on how many pixels the target occupies — a pedestrian needs a few dozen pixels of height for stable detection (typical order); more pixels and a longer focal length see farther, which is why front view moved from 2 to 8 megapixels. Pixel size is typically 2.5–3.0 µm, larger than consumer parts, for light intake.

Field of view and aperture: front view 30°–60° for distance, surround fisheye 180°–200° to stitch 360°, in-cabin 90°–140° to cover the cabin (typical order, set by packaging and field-of-view requirements); aperture commonly F1.6–F2.0 (typical order), larger meaning more light and shallower depth of field.

Low light and temperature: low light is often measured as the illuminance at which signal-to-noise ratio equals 1; automotive front view must still recognize at the 0.1–0.5 lux order (typical order, subject to the datasheet). CIS dark current doubles for every 6–8 °C rise (empirical value), so the noise budget for hot-night vision must be planned in advance; module operating temperature is typically −40 to +85 °C (typical order).

Frame rate, interface and data volume: ADAS mainstream is 30 fps, DMS can reach 60 fps (typical order); exposure-to-recognition output is end-to-end on the order of a hundred milliseconds (typical order), the perception share of the AEB time budget. Transmission mostly runs over SerDes coax (see [[lvds-serdes]]), 3–6 Gbps per link (typical order); an 8-megapixel RAW12@30fps stream is about 3 Gbps (calculated: 3840×2160×12 bit×30) — which is why link integrity matters.

#### What it does
Front view (lanes and object recognition — the semantic source of AEB and lane keeping), surround view (parking bird's-eye stitching), in-cabin (DMS driver monitoring — gaze and fatigue), rear (streaming mirrors). Usually a system, not one sensor: a front main camera plus four surround plus one interior is the common intelligent-vehicle configuration (as of 2026).

Once cameras form a system, they also carry electronic mirrors, parking-driving reuse, traffic-sign and traffic-light recognition, and memory-parking route learning; 8–12 cameras per L2+ vehicle is a common order (as of 2026 industry convention). Fusion presupposes synchronized exposure and unified calibration.

#### Key metrics or failure modes
Four anchors: dynamic range (tunnel-mouth swings — the survival metric), low-light performance (night sensitivity), LED flicker suppression, and contamination (a dirty lens is vision's number-one field failure — droplets, mud, glare). Typical failure scene: backlight glare causing missed detections — "AEB sluggish at sunset"; HDR capability and algorithm glare robustness are the remedies; lens contamination is caught by cleanliness detection (image statistics).

Metrics fall into three layers: image quality — dynamic range, low-light SNR, color fidelity, MTF/sharpness, distortion, vignetting and flare; geometry — intrinsics (focal length, principal point, distortion coefficients) and extrinsics (relative to the vehicle body and neighboring cameras) plus their stability under temperature and vibration; reliability — thermal cycling, damp heat, vibration, water and fog resistance and lifetime (see [[reliability-testing]]).

Failures are attributed by chain: optical — dirt, scratches, fogging, defocus and flare; sensor — dead pixels, dark-current noise, HDR ghosting, LFM failure; link — SerDes loss of lock, connector contact problems, EMI and supply anomalies; assembly — seal failure, AA shift and calibration drift. Direct sun focused by the lens onto the CIS can burn a permanent spot.

#### How to choose and use it (installation and calibration)
Selection starts with four questions: how far (resolution and focal length), how wide (field of view), how dark (low light and pixel size), and what environment (temperature, water resistance, EMC). Lens resolution must match the CIS pixel size; for in-cabin infrared fill light the filter must switch to an infrared bandpass, or the fill light does nothing.

Assembly relies on AA (active alignment): six-axis adjustment of the lens relative to the CIS to find the MTF peak, then UV-cure the adhesive; AA is the key to module consistency, yield and long-term focus, and adhesive thermal expansion and creep are exactly where thermal defocus comes from. Intrinsics are calibrated at end of line, extrinsics after installation — surround stitching and front-view localization both depend on extrinsics.

Front view sits behind the windshield, so the glass wedge angle and optical distortion must be accounted for first; after a windshield replacement, bracket removal or minor impact the extrinsics change and must be recalibrated (implementation see [[xcp-calibration]]). Cleaning is the other half: front view gets a wash nozzle and lens heating, surround relies on hydrophobic coating; coax runs power over coax (PoC), and routing and connector sealing decide field reliability (see [[wiring-harness]], [[connector-technology]]).

#### When not to use it
Precise ranging and speeding belong to radar and lidar (visual ranging is inaccurate); adverse weather degrades vision drastically — vision is "king of semantics" but not "king of all-weather", and the mixed-perception architecture's value is precisely the complementarity.

Three more boundaries: high-precision geometry (mapping, absolute ranging) belongs to lidar point clouds (see [[lidar-sensor]]), since monocular ranging depends on target-size priors and its error grows quickly with distance (indicative); vision cannot help in fully dark exterior scenes without lighting; AEB and similar safety functions need redundancy, and a single camera does not constitute fail-operational (see [[fail-operational]]).

#### Failure criteria and field troubleshooting
Criteria are layered: functional failure looks at whether an image exists at all (black, frozen, corrupted); performance degradation looks at sharpness, dynamic range and low light dropping a grade; diagnostics look at blockage, link and temperature fault codes. Thresholds follow OEM technical specifications, technical agreements and supplier datasheets — this card gives no universal numbers.

Troubleshooting proceeds in order: read fault codes and view the image, then inspect appearance and cleanliness (dirt, scratches, fogging, water ingress), then connectors and harness, then re-test extrinsics, and finally swap parts to separate module from controller. Recurring fogging is the fingerprint of a seal failure, not a weather problem; a blockage warning cannot tell a mud spot from a totally dark tunnel, so it must self-recover after cleaning.

#### Technology evolution
Pixels and dynamic range keep climbing: front view from megapixel-class to 8 megapixels, HDR from 120 dB to 140 dB order, LFM from long-exposure avoidance toward split-pixel same-frame capture; in-cabin 940 nm infrared plus global shutter is becoming mainstream (typical convention). Architecturally the ISP moves forward and raw data concentrates in the domain controller, with links moving to high-speed SerDes or automotive Ethernet (see [[automotive-ethernet]]).

#### Boundaries and adjacent content
This card covers only the camera module itself: the imaging chain, parameter orders, installation calibration and field failure scenes. For the overview see [[sensor-overview]]; ISP ownership see [[automotive-soc]]; transmission see [[lvds-serdes]]; complementarity with radar and lidar see [[radar-sensor]] and [[lidar-sensor]]; packaging and qualification see [[ic-packaging]] and [[aec-q100]]; end-of-line testing see [[functional-eol-test]]; vehicle-level perception architecture belongs to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Camera imaging chain: light through the lens onto the CIS sensor, readout into the ISP (demosaic, HDR, LED flicker suppression) and out to recognition algorithms, with HDR and contamination detection as the automotive anchors">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Camera: the sole source of semantic information</text>
  <path d="M 30 110 q 10 -30 30 -30 q 20 0 30 30 q -10 30 -30 30 q -20 0 -30 -30 Z" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/>
  <text x="58" y="158" font-size="12" fill="var(--text-2)" text-anchor="middle">lens</text>
  <path d="M 90 110 L 130 110" stroke="var(--gray-4)"/>
  <rect x="130" y="84" width="76" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="168" y="106" font-size="12" fill="var(--text-2)" text-anchor="middle">CIS</text>
  <text x="168" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">photodiode array</text>
  <path d="M 206 110 L 232 110" stroke="var(--gray-4)"/>
  <rect x="232" y="84" width="66" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="265" y="106" font-size="12" fill="var(--text-2)" text-anchor="middle">ISP</text>
  <text x="265" y="138" font-size="12" fill="var(--text-2)" text-anchor="middle">HDR · anti-flicker · denoise</text>
  <path d="M 298 110 L 320 110" stroke="var(--gray-4)"/>
  <rect x="320" y="84" width="62" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="351" y="106" font-size="12" fill="var(--text-2)" text-anchor="middle">algorithms</text>
  <text x="350.5" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">semantic output</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="176" width="150" height="28" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="138.6" y="194" text-anchor="middle">automotive anchors: HDR · LED anti-flicker</text>
    <rect x="200" y="176" width="166" height="28" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="271.3" y="180" text-anchor="middle">field failure one: dirty lens and glare</text>
  </g>
</svg>
```

### 一句话
The camera module is the hardware of "seeing" and the start of "understanding" — HDR and LED anti-flicker mark the automotive bar, and a dirty lens is its most honest weakness.

### 使用场景
**什么时候用**
- Front-view object and lane recognition (AEB/LKA semantic source)
- Surround parking and DMS driver monitoring
- Streaming rear view
- Traffic-sign and traffic-light recognition, electronic mirrors
- Parking and parking-driving combined visual input
- Multi-camera fusion semantic perception (8–12 cameras common on L2+)

**什么时候不用**
- Precise ranging/speeding — radar/lidar
- Sole perception in rain, fog, night — mixed architecture mandatory
- Fully dark exterior scenes without lighting
- Sole reliance for AEB and similar safety functions

### 主线位置
当前: 1
标题: Sensing and actuation: physics to action
说明: The camera covers the measured quantity of images — the semantic dimension

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **ISP vs CIS**：the CIS senses (inside the module); the ISP processes (a subsystem inside the SoC, see [[automotive-soc]]) — the module ships with only the former.
- vs **Vehicle vs phone cameras**：vehicles demand HDR, LED anti-flicker, thermal packaging and cleanliness detection; phones chase pixel counts — entirely different exam sheets.
- vs **Camera vs lidar**：camera gives semantics, lidar gives precise geometry (see [[lidar-sensor]]) — fusion and complement, not substitution.
- vs **Front, surround and in-cabin modules**：front view is telephoto for distance, surround fisheye stitches 360°, in-cabin infrared watches people — same word "camera", entirely different fields of view and exam sheets.

### 选择题
A vehicle shows "AEB sluggish at sunset" and behaves normally otherwise. The likeliest root direction?
- A. Insufficient pixel count
- B. Backlight glare causing missed detections — HDR capability and algorithm glare robustness short
- C. Braking system lag
- D. Radar range insufficient
答案: B
解析: "Only at backlight time" points at the vision chain's glare weakness — targets drowned in overexposed regions; HDR hardware and algorithm robustness are the remedies, pixel count (A) is unrelated.

### 接下来学什么
- [[automotive-soc]] —— the compute carrier of ISP and recognition
- [[lvds-serdes]] —— how image data reaches the controller
- [[radar-sensor]] —— the semantic-versus-geometry partner
- [[lidar-sensor]] —— the other pole of geometric precision
- [[sensor-overview]] —— the selection panorama of automotive sensors

### 来源
- Vehicle camera module white paper (as of 2026, name reference)
- Automotive CIS application report (name reference)