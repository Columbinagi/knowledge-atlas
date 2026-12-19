## 916. Vibration and Noise Test

- id: `vibration-noise-test`
- 主题: `t9`

### 你可能会说

> Where do accelerometers actually stick? Can noise be measured accurately in an ordinary shop?

### 是什么
Vibration testing uses accelerometers on the bearing seats or frame to capture velocity or acceleration; noise testing measures sound pressure level and spectrum in an acoustic environment — the "touch" and "hearing" measured halves of the NVH targets (see [[nvh-targets-design|NVH Targets]]).

### 别名
Vibration test、Noise test、Acoustic test、NVH measurement

### 正文分点
#### What is measured: two instruments, three readings
Vibration and noise are two outputs of the same machine in the same run: an accelerometer turns housing motion into voltage, a sound-level meter turns air-pressure fluctuation into voltage. The first yields RMS vibration velocity (mm/s) and a spectrum, the second sound pressure level (dB(A)) and a spectrum. The three readings answer three questions: the overall level "is it over", the spectrum "what excites it", and how the reading moves with speed and time "is it stable".
Limits are judged in RMS velocity rather than displacement or acceleration peak because the evaluation convention grades vibration velocity over a 10–1000 Hz broadband (the general footing of GB/T 6075.1-2012 and ISO 10816-1:1995; the exact band per the standard text); an accelerometer natively outputs acceleration, integrates once for velocity and twice for displacement, and integration amplifies low-frequency noise at the high end — so diagnose with acceleration, judge limits with velocity.
The operating condition must be written down first: rated voltage, rated frequency, rated speed, no-load or loaded, cold or thermally stable, free suspension or rigid mounting. No-load and loaded vibration commonly differ by a grade on the same motor; a reading without its condition is not comparable.

#### How vibration is measured: points, directions, mounting
Points follow GB/T 10068-2020, normally at the two bearing seats or end bells, in two orthogonal radial directions plus one axial direction — three in total; the standard sets point positions and limit grades by shaft centre height and mounting (exact positions and directions per the standard text). Choose stiff housing locations: thin covers and fin tips amplify local response, so the reading may describe the cover rather than the rotor.
Mounting decides the usable frequency range: a stud mount is stiffest with the widest response, cement next, and a magnetic base most convenient — but added mass and the contact face bring extra resonances, making readings above a few kHz unreliable (typical values, varying with sensor and magnet). Clean and degrease the face, align the sensor axis with the measurement direction, and strain-relieve the cable: cable whip injects low-frequency noise into the signal.
Sampling and averaging: sample at least 2.56× the highest analysis frequency (typical setting); for steady state take whole-period samples or window, averaging several per point; use order tracking where speed fluctuates. Record speed and housing temperature before and after the run, and report cold and hot readings separately.

#### How noise is measured: environment, points, background correction
Follow GB/T 10069.1-2006: place the sound-level meter 1 m from the machine reference surface at about half the machine height (typical layout; exact distance and number of points per the standard text), A-weighted, fast or slow, averaged at steady state; record 1/3-octave or narrow-band spectra when frequency attribution is needed.
The acoustic environment decides the reading more than instrument accuracy: reflecting surfaces, shop reverberation and nearby machines all raise or lower the level. Limit verdicts belong in a semi-anechoic or acoustic room laid out per the standard; an ordinary shop suits trend comparison and rough source location only, not a direct pass/fail.
Background correction: measure background first (motor off); it should be at least 10 dB(A) below the running level (typical requirement). With less than 10 dB(A) difference, subtract per the standard's correction table; with less than 3 dB(A) the measurement is essentially invalid. This is the step shop acceptance most often skips — a reading just over the limit should send you to the background, not to the motor.

#### Run-up sweeps and power-cut tests: separating the sources
A steady spectrum only says which frequencies exist; a speed sweep says how they move with speed. Sweep the drive from low speed to rated, recording a waterfall or order slices: lines at a fixed ratio to speed are mechanical and rotor orders (1× unbalance, 2× misalignment, bearing orders), while lines that do not move with speed but follow the supply frequency are electromagnetic force waves (slotting, phase-belt, switching frequency). A sweep also runs into critical speeds: a peak on the amplitude-speed curve that recurs near one speed and changes with support stiffness or foundation state is a critical or structural resonance by rotor dynamics (see [[critical-speed-check|Critical Speed Check]]); keep the working speed away from it with margin.
The power-cut test is the golden discriminator between electromagnetic and mechanical: cut power during a run; electromagnetic excitation vanishes within one electrical period and so does the electromagnetic vibration, while mechanical vibration decays with rotor inertia. A peak that drops instantly belongs to the electromagnetic side; one that decays slowly belongs to the mechanical side. Let speed fall slowly enough after the cut (high-inertia load), or the changing speed itself moves the order lines.

#### Criteria: limits, spectrum margin, repeatability
Vibration criteria use the graded limits of GB/T 10068-2020: look up grade A or B by shaft centre height and mounting (free suspension/rigid), where free suspension at H 56–132 is of the order of 1.6 mm/s for grade A and 0.7 mm/s for grade B (per the standard tables; values differ with shaft height and mounting). Without the tables on site, at least compare same condition, same point, same direction, and treat a 3 dB-order difference as real.
Noise criteria have two layers: the overall SPL against the product specification or purchase agreement (GB/T 10069.1-2006 defines the measurement method; limits are looked up in the product standard, the purchase agreement or the limit part of that series, whose public text was not verified clause by clause); the spectrum against over-limit narrow bands, where engineering targets commonly keep key orders 6 dB or more below the limit line (typical target).
Repeatability: two consecutive measurements at the same point and condition should differ by no more than 2 dB(A) in SPL and 10% in velocity (typical values, varying with instrument and condition); beyond that, check sensor mounting, speed stability and background before touching the motor.

#### Common variants (typology)
The same "vibration and noise test" comes in forms whose readings cannot be compared directly:
- Laboratory vs field: the laboratory follows the standard layout with controlled background and can judge limits; the field has constrained points and uncontrolled background/reflections, so it suits only before/after comparison and trend tracking on the same machine, not a direct limit citation.
- Free suspension vs rigid mounting: free suspension (elastic pads) isolates foundation effects and repeats well, fitting type tests and arbitration; rigid mounting approaches real service and usually reads higher, with limits looked up for that mounting.
- Steady-state vs run-up sweep: steady state gives the overall level and spectrum at rated speed for acceptance; the sweep gives peaks and orders over the whole speed range for resonance hunting and attribution — neither replaces the other.
- Sound pressure vs sound power: SPL depends on distance and room and is convenient on site; sound power normalizes room and distance for product comparison, requiring multiple points or sound-intensity methods per the standard.
- A-weighting vs linear (Z): A-weighting follows the ear's sensitivity at low and mid levels and is used for acceptance; linear or low-band analysis is for diagnosis, where energy rather than loudness is the question.

#### Failure modes and field criteria
- Dominant 1× rotation peak: mechanical unbalance. Criterion: the peak survives a power cut and grows with the square of speed; correct by balancing first (see [[rotor-balancing|Rotor Balancing]]).
- 2× rotation peak: electromagnetic force waves and misalignment both land in this band. Criterion: power-cut test (a peak that vanishes immediately is electromagnetic) plus the axial component (misalignment shows large axial vibration).
- High-frequency impacts and bearing characteristic frequencies in the envelope spectrum: local bearing damage. Criterion: demodulated envelope lines in the BPFO/BPFI families growing with run time — the velocity spectrum often buries them in broadband, so an overall-level-only check misses them.
- Broadband lift with 1× and 2× orders rising together: looseness or rubbing. Criterion: before/after tightening; the harmonic family of looseness is richer than plain unbalance.
- Noise narrow-band peak fixed at the switching frequency or a slotting order: electromagnetic noise. Criterion: change the carrier frequency and the peak follows (switching), or the peak follows speed by order (slotting); mechanical noise is broadband or moves continuously with speed.
- Readings "over limit" but poorly repeatable: check background and reflecting surfaces first — invalid when the background difference is under 10 dB(A); then check the meter calibration with an acoustic calibrator before and after, recalibrating if the deviation exceeds 0.5 dB (typical requirement).

#### How to use the standard clauses
Four standards cover four segments: GB/T 10068-2020 covers vibration points, directions, measured quantities and grade A/B limits (use it for pass/fail); GB/T 10069.1-2006 covers noise measurement methods and acoustic-environment requirements (it gives methods, not a limit table citable here — limits sit in the product standard, the agreement or the limit part of that series); GB/T 6075.1-2012/ISO 10816-1:1995 covers the general evaluation of vibration on non-rotating parts (the 10–1000 Hz RMS velocity footing); GB/T 755-2025 covers rating and operating conditions (the basis for test conditions, cooling medium ≤40 °C, altitude ≤1000 m, etc.). Using a noise method standard to judge vibration, or vibration limits to judge noise, is a footing error.

Boundary: this card covers only how vibration and noise measurement points are laid out, how data is taken, and how spectra and the power-cut test attribute the source; the limits system belongs to [[vibration-limit-standards|Vibration Limit Standards]], noise mechanics to [[motor-noise-nvh|Noise and NVH]], critical-speed criteria to [[critical-speed-check|Critical Speed Check]], and how NVH targets are written to [[nvh-targets-design|NVH Targets]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Vibration and noise test layout (side elevation, orthographic): an accelerometer on top of the motor's end bearing housing, and an SPL meter at a measuring point 1 m from the motor reference surface; 1 m is the sound-pressure measuring distance">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" fill="var(--text-2)">
    <line x1="20" y1="172" x2="380" y2="172" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="40" y="158" width="150" height="14" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="50" y="108" width="128" height="50" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.8"/>
    <rect x="178" y="110" width="16" height="48" fill="var(--bg-soft)" stroke="var(--text-2)" stroke-width="1.6"/>
    <line x1="194" y1="133" x2="238" y2="133" stroke="var(--gray-5)" stroke-width="4"/>
    <line x1="186" y1="104" x2="186" y2="110" stroke="var(--gray-4)" stroke-width="2"/>
    <rect x="181" y="94" width="10" height="10" fill="var(--orange)" stroke="var(--orange)" stroke-width="1.4"/>
    <text x="78" y="92" text-anchor="middle">Motor</text>
    <line x1="88" y1="96" x2="110" y2="108" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="140" y="76" text-anchor="middle">Accelerometer</text>
    <line x1="166" y1="80" x2="186" y2="94" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="268" y="92" text-anchor="middle">Bearing housing</text>
    <line x1="240" y1="96" x2="194" y2="114" stroke="var(--gray-4)" stroke-width="1"/>
    <circle cx="330" cy="68" r="7" fill="var(--surface)" stroke="var(--green)" stroke-width="1.6"/>
    <line x1="330" y1="75" x2="330" y2="172" stroke="var(--gray-4)" stroke-width="2"/>
    <line x1="316" y1="172" x2="344" y2="172" stroke="var(--gray-4)" stroke-width="2"/>
    <text x="352" y="48" text-anchor="middle">SPL meter</text>
    <line x1="348" y1="52" x2="334" y2="63" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="194" y1="204" x2="330" y2="204" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="194" y1="199" x2="194" y2="209" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="330" y1="199" x2="330" y2="209" stroke="var(--gray-4)" stroke-width="1.2"/>
    <text x="262" y="196" text-anchor="middle" font-size="12" fill="var(--text-3)">1 m</text>
  </g>
</svg>
```

### 一句话
Accelerometer on bearing seat, SPL meter at station; EM narrow peak, mechanics broadband.

### 使用场景
**什么时候用**
- NVH verification and acceptance in type testing
- Resonance hunting (sweeps) and source localization
- Before/after comparisons of process fixes (balancing, skew)

**什么时候不用**
- Only temperature rise — see [[temperature-rise-test|Temperature Rise Test]]
- Only EMF — see [[back-emf-test|Back-EMF Test]]
- The limits system — see [[vibration-limit-standards|Vibration Limit Standards]]

### 主线位置
当前: 5
标题: Verify on the ground
说明: The NVH arbitration: touch and hearing readings plus one spectrum for attribution

1. Lay the points —— standard positions
2. Capture vibration —— RMS velocity + spectrum
3. Capture noise —— acoustic environment and correction
4. Sweep and attribute —— run-up finds the peaks

### 容易混淆
- vs **Velocity vs acceleration**：assessment convention uses velocity (mm/s, energy feel); diagnosis uses acceleration (high-frequency sensitive) — different jobs.
- vs **Field vs lab**：shop readings are trend-only; limit verdicts need the acoustic environment — the footing decides credibility.
- vs **Unbalance vs EM excitation**：unbalance excites at 1× rotation; electromagnetic forces at slot-cogging and twice-supply orders — the spectrum splits the sources first (see [[rotor-balancing|Rotor Balancing]]).

### 选择题
The spectrum's main vibration peak sits at twice rotation frequency. The likeliest excitation?
- A. Mechanical unbalance
- B. Electromagnetic force waves (cogging / radial orders)
- C. Fan aero noise
- D. Loose feet
答案: B
解析: Unbalance excites at 1× rotation; electromagnetic force waves appear at cogging frequency and twice-supply-type orders — a 2× peak points to the electromagnetic side, confirmed by a power-cut test (the peak vanishes).

### 接下来学什么
- [[motor-vibration]] —— how mechanism links to limits
- [[critical-speed-check]] —— connecting sweep peaks to criticals

### 来源
- 《轴中心高为56 mm及以上电机的机械振动 振动的测量、评定及限值》Mechanical vibration of machines with shaft heights 56 mm and above: measurement, evaluation and limits of vibration, GB/T 10068-2020: State Administration for Market Regulation & Standardization Administration of China, 2020 (measurement points, directions, and grade A/B limits by shaft centre height and mounting)
- 《旋转电机噪声测定方法及限值 第1部分：旋转电机噪声测定方法》Measurement and limits of noise emitted by rotating electrical machines, Part 1: methods of measurement, GB/T 10069.1-2006: General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2006 (issued 2006-04-30, effective 2006-12-01; defines SPL/sound-power measurement methods and acoustic-environment requirements; limits come from the product standard, the agreement or the limit part of that series)
- 《机械振动 在非旋转部件上测量评价机器的振动 第1部分：总则》Mechanical vibration — Evaluation of machine vibration by measurements on non-rotating parts, Part 1: General guidelines, GB/T 6075.1-2012 (corresponding to ISO 10816-1:1995): General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2012 (RMS velocity evaluation footing, historical broadband 10–1000 Hz)
- 《旋转电机 定额与性能》Rotating electrical machines — Rating and performance, GB/T 755-2025: State Administration for Market Regulation & Standardization Administration of China, 2025 (issued 2025-08-01, effective 2026-02-01, replacing GB/T 755-2019, IDT adoption of IEC 60034-1; rating and operating-condition basis, cooling medium ≤40 °C, altitude ≤1000 m)
