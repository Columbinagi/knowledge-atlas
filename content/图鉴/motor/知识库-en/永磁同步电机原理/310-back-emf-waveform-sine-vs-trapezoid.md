## 310. Back-EMF Waveform

- id: `back-emf-waveform-sine-vs-trapezoid`
- 主题: `t3`

### 你可能会说

> Spin the prototype and measure back-EMF: the scope trace is “neither quite sine nor quite square”. What decides the waveform, and what does an impure sine cost?

### 是什么

Disconnect the prototype, spin it at constant speed, and scope one phase: a voltage curve rises and falls with electrical angle. Ideally it takes one of two classic shapes — a smooth sine, or a trapezoid with a flat top. Real machines often sit between them. The controller does not shape this curve; magnets, air gap and winding “carve” it together. It deserves a card of its own because the shape is not cosmetic: it decides which drive the machine wants, and at what frequency the harmonics turn into torque ripple.

### 别名
EMF waveform、Sinusoidality、Trapezoidal EMF、Waveform distortion ratio

### 正文分点

#### First, two measured curves
Change only the magnet shape or the winding connection on the same prototype and the spun waveform changes. A sine has rounded peaks and no flat section; a trapezoid has a nearly horizontal flat top around each peak, covering about 120 electrical degrees. Plot the waveform against electrical angle and the class — or the in-between state — is visible at a glance.

Three things must be fixed before measuring. First, drive with a companion motor, leave the three phases open, and scope the line voltage (phase to phase) or phase voltage with a differential probe; industry usually measures the line voltage because the third and multiple-of-third harmonics cancel between phases in a symmetrical three-phase winding, leaving the 5th and 7th as the dominant terms — a cleaner reading. Second, convert the horizontal axis to electrical angle from a position signal: an encoder or resolver gives mechanical angle, multiply by pole pairs p for electrical angle, otherwise the trace has no comparable abscissa. Third, hold the speed steady — back-EMF amplitude is proportional to speed, so a 1% speed drift becomes a 1% amplitude drift (directly calculable) and muddies the harmonic readings.

#### Three things decide the shape
First, magnet shape and magnetization: rectangular magnets with parallel magnetization tend to give trapezoids, while tile magnets, chamfered pole shoes or sinusoidal magnetization (gap flux distributed sinusoidally) tend to give sines; a larger pole-arc coefficient (effective pole arc over pole pitch, typically 0.7–0.85 depending on the design) widens the flat top and pushes the waveform toward a trapezoid.

Second, the gap flux distribution: an uneven gap, slotting modulation from the stator slots, and leakage through magnetic bridges all add harmonics. Slotting repeats with the slot count and superimposes small notches on the trace — the “slot ripple”.

Third, the stator winding: more slots per pole per phase q, with sensible short pitching and distribution, makes the summed coil EMFs closer to a sine. This can be calculated: take q = 2 with the pitch shortened to 5/6 of the pole pitch; the fundamental winding factor is kd1·kp1 ≈ 0.966×0.966 = 0.933, while the 5th and 7th winding factors are about 0.259×0.259 ≈ 0.067 — roughly 7% of the fundamental (calculated value). In other words, on the same magnet set, short pitching plus distribution alone can knock the 5th and 7th back-EMF down by an order of magnitude; it is the cheapest filter in the design.

#### Fourier: fundamental plus harmonics
Any periodic waveform decomposes into a fundamental plus harmonics: e(θ) = E1·sin θ + E5·sin 5θ + E7·sin 7θ + …, where θ is electrical angle (degrees or radians), E1 the fundamental amplitude (V), En the n-th harmonic amplitude (V). The fundamental is the once-per-rev term synchronised with speed; the 5th and 7th mean five and seven extra undulations per revolution.

The distance from a pure sine is measured by total harmonic distortion THD (dimensionless, quoted in percent): THD = √(E5²+E7²+…) / E1, the RMS sum of all harmonics divided by the fundamental RMS. Note the denominator is the fundamental and the numerator counts harmonics only, so a pure sine has THD = 0. In a three-phase system the 5th harmonic is negative-sequence (counter-rotating) and the 7th positive-sequence (co-rotating); both beat with the fundamental current at six times the electrical frequency — the root of the torque ripple discussed below.

#### A worked example: 5th and 7th harmonics to THD and 6× ripple
Still the sample machine from 306 and 308: ψf = 0.080 Wb, p = 3. At 3000 r/min the fundamental line-to-line RMS is E1 = 92.3 V and the electrical frequency is f_e = p·n/60 = 150 Hz. Take measured 5th and 7th harmonics at 3.5% and 2.5% of the fundamental (typical values for surface-mounted concentrated windings; distributed windings can sit below 1%). Then E5 = 3.23 V, E7 = 2.31 V and THD = √(3.23²+2.31²)/92.3 = 3.94/92.3 ≈ 4.3% (calculated value).

On the torque the harmonics land at six times the electrical frequency: 6×150 = 900 Hz; as a mechanical vibration order that is 6p = 18th (calculated value). The ripple amplitude relative to average torque can be bounded above by (E5+E7)/E1 and below by |E7−E5|/E1: for this example 1.0%–6.0% (engineering estimate, assuming sinusoidal current and ignoring phase differences). So even at 4% THD the torque may already carry several percent of 6×-frequency ripple — the most direct price of an impure waveform. The strict definition of ripple rate and its peak-to-peak calculation belong to [[torque-ripple]]; this card only explains where it comes from.

#### The ideal trapezoid: 120° flat top, yet THD about 78%
Fourier-expand an ideal trapezoid with a 120° flat top (120 electrical degrees flat, 60° rise and 60° fall): the fundamental peak is about 1.05 times the flat-top height, while the THD is about 78% (calculated values). Two conclusions follow. First, a trapezoid is inherently harmonic-rich, so demanding low THD from it chases the wrong target. Second, on the same trapezoidal machine the back-EMF constant reported by flat-top peak versus fundamental peak differs by about 5% — leave the convention unstated and supplier and customer will argue over that 5%. The acceptance focus for a trapezoidal machine is not THD but whether the flat top is near 120°, whether it is actually flat, and whether the three phases are symmetrical.

#### Sine with sine, trapezoid with square
A sine back-EMF suits sine-current drive (the usual PMSM route with field-oriented control, FOC): the controller makes the three-phase currents sinusoidal and in phase with the fundamental back-EMF, giving smooth torque and few harmonics, at the cost of a complex controller and a position sensor. A trapezoidal back-EMF suits six-step square-wave drive (the usual BLDC route): one commutation every 60 electrical degrees, six per electrical cycle, simple control and fewer devices; the cost is that at each commutation the current must transfer from one phase to another, the winding inductance prevents it from being instantaneous, commutation overlap appears, and a torque dip is left behind — six-times-frequency ripple.

With ideal pairing the average torques are close; the difference is mainly smoothness versus controller cost. The real trap is mismatching: a sine machine driven by square waves has the 5th, 7th and 11th harmonics of the square current multiplying the sine back-EMF, still producing 6× ripple; a trapezoidal machine driven by sine currents wastes the flat top's torque capability and pays for a fancier controller.

#### The cost of an impure sine
Real waveforms carry 5th and 7th harmonics, and there are four bills. First, torque ripple: as computed, 4% THD corresponds to up to about 6% 6×-frequency ripple, showing up as vibration, noise and speed wobble. Second, iron loss: harmonic frequencies are 5× and 7× the fundamental, eddy-current loss rises roughly with frequency squared (engineering experience; Steinmetz-type models usually take an iron-loss exponent of 1.6–2.0), so high-order harmonics contribute far more to iron loss than their amplitude share suggests. Third, current harmonics and extra copper loss: with a voltage-source supply, harmonic voltages push harmonic currents through the winding. Fourth, position-estimation error: sensorless control estimates position from the fundamental back-EMF, so harmonics turn directly into angle error, worst at low speed.

Three remedies: shape the poles more sinusoidally (chamfering, eccentric gap, sinusoidal magnetization); use short-pitch distributed windings and skewing to filter part of the harmonics (t4 winding design); or simply choose a drive that matches the waveform instead of forcing it.

#### How to measure and judge
Measure: leave the phases open, back-drive at constant speed with a companion motor, record the line voltage over one full electrical cycle, and run an FFT for the fundamental and harmonics. Measure at least three speeds (say 1000, 3000 and 6000 r/min) and check whether the harmonic shares stay stable — a stable pattern is the machine's own fingerprint, while a speed-dependent one usually comes from the measurement or from saturation. Measure all three phases and compare peak symmetry and phase symmetry.

Judge: the criterion must match the application. The directly citable public clause is GB/T 755-2025《旋转电机 定额与性能》Rating and performance of rotating electrical machines for generators: at open circuit, rated speed and rated voltage the line-voltage total harmonic distortion must not exceed 5% — but this is a generator clause, so a drive motor borrowing it must state the object and defer to the standard text. For drive motors, GB/T 18488-2024 does specify input/output characteristics and test methods, but no unified mandatory back-EMF THD limit was found there (no public clause located — a bonus point). Engineering acceptance lines are commonly THD below 3%–5% (typical values, varying by maker and application); servo-class machines are stricter, while tool-class machines accept trapezoids and set no low-THD target.

Failure phenomena and field criteria: (1) a sine machine driven by square waves typically howls and ripples at 900 Hz (18th order) near 3000 r/min; the criterion is a prominent peak at that order in the vibration spectrum and a ripple rate above the acceptance line (algorithm in [[torque-ripple]]). (2) Local magnet demagnetization or an inter-turn short shows as more than 2% difference between the three open-circuit line-voltage peaks (an empirical line, compared against the factory baseline), a locally collapsed flat top, and a higher current for the same torque. (3) A flat top clearly off 120° leaves too small a commutation window in six-step drive, producing current spikes and torque dips, and in severe cases an overcurrent trip. (4) An abnormal harmonic increase (THD rising from 4% to above 8%) usually points to a magnet batch difference, a misconnected winding or a local short, and should be judged against the baseline rather than an absolute standard.

#### How to use the standards and handbooks
- GB/T 22669-2008《三相永磁同步电动机试验方法》Test procedures for three-phase permanent magnet synchronous machines: Clause 6 (no-load test) gives the no-load and back-EMF test conditions; the back-EMF (open-circuit voltage) measurement falls under Clause 15 “other tests”, exact clauses per the standard text. Annex C gives the determination and separation of iron loss and windage/friction loss — harmonic iron loss is only visible through that separation.
- GB/T 1029-2021《三相同步电机试验方法》Test procedures for three-phase synchronous machines: Clause 6 (general tests) and Clause 14 (tests to determine parameters) are the method source for back-EMF and parameter measurement (exact clauses per the standard text).
- GB/T 755-2025《旋转电机 定额与性能》Rating and performance of rotating electrical machines: the clause limiting generator line-voltage THD to 5% at open circuit, rated speed and rated voltage; the object is a generator, so a drive motor cannot simply borrow it.
- GB/T 18488-2024《电动汽车用驱动电机系统》Drive motor system for electric vehicles: Clause 5.2 input/output characteristics and Clause 6.3 the corresponding test methods; no separate clause on back-EMF waveform or THD was found.
- GB/T 32877-2022《变频器供电交流电动机确定损耗和效率的特定试验方法》Specific test methods for determining losses and efficiency of converter-fed AC motors: the loss and efficiency test methods under converter supply; harmonic additional loss shows up through the efficiency difference, exact clauses per the standard text.
- GB/T 13560-2017《烧结钕铁硼永磁材料》Sintered neodymium iron boron permanent magnet materials: the grade and magnetic-property system; batch scatter in remanence and coercivity shows up directly as scatter in waveform and back-EMF constant (specific grade values per the standard text).

#### Common variants (typology)

| Type | Typical magnets and winding | Waveform | Matching drive | Main cost |
|---|---|---|---|---|
| Sine (SPM/IPM with distributed winding) | Tile magnets, sinusoidal magnetization, q≥2, short pitch | Rounded peaks, low THD (distributed windings commonly below 3%–5%, typical values) | FOC sinusoidal current | Complex controller, needs a position sensor |
| Trapezoid (concentrated winding) | Rectangular magnets, parallel magnetization, full-pitch concentrated winding | 120° flat top, THD about 78% (ideal calculated value) | Six-step commutation | 6× ripple, commutation torque dip |
| Non-ideal sine (surface-mounted concentrated winding, etc.) | Concentrated winding with ordinary magnetization | 5th/7th harmonics of a few percent, THD 4%–10% (typical values) | FOC, sometimes six-step | Needs harmonic compensation or accepts NVH |

One more pair of variants sits at the drive level: FOC versus six-step. FOC uses continuous sinusoidal current and gives smooth torque but needs accurate position and current loops; six-step commutates once every 60°, is simple in hardware, but the current transfer at each commutation is inductance-limited, so 6× ripple is built in. The same sine-wave machine has similar average torque under both drives yet clearly different ripple and efficiency.

Reporting convention is itself a family of variants: phase peak, phase RMS, line-to-line RMS, flat-top peak, fundamental peak. The same ψf = 0.080 Wb, p = 3 sample at 1000 r/min can be reported as 25.1 V (phase peak), 17.8 V (phase RMS) or 30.8 V (line-to-line RMS); a trapezoidal machine reporting the flat top multiplies by another 1.05. An unqualified “back-EMF” number can differ by 41% (√2) or even 73% (√3).

#### Where the analogy breaks
Calling the waveform the design's “report card” is catchy, but a report card is fixed once written, while the waveform moves with speed, temperature and load: change speed and the harmonic share changes; change magnet temperature and the amplitude changes (temperature coefficient in [[magnet-temperature-risk]]); more importantly, armature reaction from load current redistributes the gap flux, so the open-circuit trace is only the body's fingerprint, not the true loaded back-EMF waveform. It is not one fixed report card but a family of curves shifting with duty.


Boundary: this card covers only where the waveform comes from and which drive it wants; how harmonics become torque ripple belongs to [[torque-ripple]], the PMSM/BLDC naming split to [[pmsm-vs-bldc-boundary]], and the structure and winding that set the shape to t4.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Back-EMF waveform comparison curves: a green sine and an orange 120-degree-flat-top trapezoid plotted over the same electrical-angle axes">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <line x1="40" y1="112" x2="380" y2="112" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="40" y1="28" x2="40" y2="196" stroke="var(--gray-4)" stroke-width="1"/>
  <path d="M381 112 L374 108 L374 116 Z" fill="var(--gray-4)"/>
  <path d="M40 26 L36 33 L44 33 Z" fill="var(--gray-4)"/>
  <path d="M 60 112 L 62.0 109.8 L 64.0 107.5 L 66.0 105.3 L 68.0 103.1 L 70.0 100.9 L 72.0 98.7 L 74.0 96.5 L 76.0 94.4 L 78.0 92.3 L 80.0 90.3 L 82.0 88.3 L 84.0 86.4 L 86.0 84.5 L 88.0 82.6 L 90.0 80.8 L 92.0 79.1 L 94.0 77.4 L 96.0 75.9 L 98.0 74.3 L 100.0 72.9 L 102.0 71.5 L 104.0 70.3 L 106.0 69.1 L 108.0 68.0 L 110.0 67.0 L 112.0 66.0 L 114.0 65.2 L 116.0 64.4 L 118.0 63.8 L 120.0 63.3 L 122.0 62.8 L 124.0 62.5 L 126.0 62.2 L 128.0 62.1 L 130.0 62.0 L 132.0 62.1 L 134.0 62.2 L 136.0 62.5 L 138.0 62.8 L 140.0 63.3 L 142.0 63.8 L 144.0 64.4 L 146.0 65.2 L 148.0 66.0 L 150.0 67.0 L 152.0 68.0 L 154.0 69.1 L 156.0 70.3 L 158.0 71.5 L 160.0 72.9 L 162.0 74.3 L 164.0 75.9 L 166.0 77.4 L 168.0 79.1 L 170.0 80.8 L 172.0 82.6 L 174.0 84.5 L 176.0 86.4 L 178.0 88.3 L 180.0 90.3 L 182.0 92.3 L 184.0 94.4 L 186.0 96.5 L 188.0 98.7 L 190.0 100.9 L 192.0 103.1 L 194.0 105.3 L 196.0 107.5 L 198.0 109.8 L 200.0 112.0 L 202.0 114.2 L 204.0 116.5 L 206.0 118.7 L 208.0 120.9 L 210.0 123.1 L 212.0 125.3 L 214.0 127.5 L 216.0 129.6 L 218.0 131.7 L 220.0 133.7 L 222.0 135.7 L 224.0 137.6 L 226.0 139.5 L 228.0 141.4 L 230.0 143.2 L 232.0 144.9 L 234.0 146.6 L 236.0 148.1 L 238.0 149.7 L 240.0 151.1 L 242.0 152.5 L 244.0 153.7 L 246.0 154.9 L 248.0 156.0 L 250.0 157.0 L 252.0 158.0 L 254.0 158.8 L 256.0 159.6 L 258.0 160.2 L 260.0 160.7 L 262.0 161.2 L 264.0 161.5 L 266.0 161.8 L 268.0 161.9 L 270.0 162.0 L 272.0 161.9 L 274.0 161.8 L 276.0 161.5 L 278.0 161.2 L 280.0 160.7 L 282.0 160.2 L 284.0 159.6 L 286.0 158.8 L 288.0 158.0 L 290.0 157.0 L 292.0 156.0 L 294.0 154.9 L 296.0 153.7 L 298.0 152.5 L 300.0 151.1 L 302.0 149.7 L 304.0 148.1 L 306.0 146.6 L 308.0 144.9 L 310.0 143.2 L 312.0 141.4 L 314.0 139.5 L 316.0 137.6 L 318.0 135.7 L 320.0 133.7 L 322.0 131.7 L 324.0 129.6 L 326.0 127.5 L 328.0 125.3 L 330.0 123.1 L 332.0 120.9 L 334.0 118.7 L 336.0 116.5 L 338.0 114.2 L 340.0 112.0 L 342.0 109.8 L 344.0 107.5 L 346.0 105.3 L 348.0 103.1 L 350.0 100.9 L 352.0 98.7 L 354.0 96.5 L 356.0 94.4 L 358.0 92.3 L 360.0 90.3 L 362.0 88.3 L 364.0 86.4 L 366.0 84.5 L 368.0 82.6 L 370.0 80.8 L 372.0 79.1 L 374.0 77.4 L 376.0 75.9 L 378.0 74.3 L 380.0 72.9" fill="none" stroke="var(--green)" stroke-width="2.2"/>
  <path d="M 60 112 L 83.3 62 L 176.7 62 L 223.3 162 L 316.7 162 L 363.3 62 L 380 62" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
  <text x="46" y="44" fill="var(--green)">Sine</text>
  <line x1="82" y1="50" x2="88" y2="83" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="235" y="32" fill="var(--orange)">trapezoid (120° top)</text>
  <line x1="233" y1="36" x2="176.7" y2="62" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="83.3" y1="48" x2="176.7" y2="48" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="83.3" y1="45" x2="83.3" y2="51" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="176.7" y1="45" x2="176.7" y2="51" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="130" y="42" text-anchor="middle" fill="var(--text-3)">120°</text>
  <text x="362" y="186" text-anchor="end" fill="var(--text-3)">θ (electrical)</text>
  <line x1="368" y1="180" x2="374" y2="113" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="28" y="44" fill="var(--text-3)">e</text>
  <text x="200" y="204" text-anchor="middle" fill="var(--text-2)">Shape: magnets, gap flux, winding</text>
  <text x="200" y="220" text-anchor="middle" fill="var(--text-3)">Mismatch: harmonics × current → 6× ripple</text>
  </g>
</svg>
```

### 一句话
Sine versus trapezoid back-EMF: the trapezoid has a 120° flat top.

### 使用场景
**什么时候用**
- After measuring a prototype, deciding which drive the machine wants
- Tracing torque ripple and NVH to waveform harmonics
- Setting acceptance targets for pole shaping and winding schemes

**什么时候不用**
- Calculating average torque — the average is insensitive to shape
- Cogging torque — a currentless positioning torque with its own card
- Controller implementation — part 4

### 主线位置
当前: 2
标题: Grasp the principles
说明: Sixth card: where the waveform comes from and what it costs — the physical ground of the PMSM/BLDC split

1. Name the causes —— magnet shape, flux distribution and winding stack up
2. Pair the drive —— sine with vector, trapezoid with square wave
3. Price the consequence —— harmonics times current give six-times-frequency ripple
4. Accept the machine —— spin, measure, read THD from the spectrum

### 容易混淆
- vs **Cogging waveform**：cogging exists without current and repeats with pole and slot counts; the back-EMF waveform is the open-circuit voltage, sourced from flux-linkage change.
- vs **Current waveform**：the current waveform can be shaped by control; the back-EMF waveform is fixed by the body's magnetic path and winding.
- vs **The THD metric**：lower THD means more sinusoidal, but a trapezoidal machine does not chase low THD — the metric must match the drive.

### 选择题
A near-sinusoidal PMSM is driven by six-step square waves. The most likely consequence?
- A. Efficiency improves sharply
- B. Obvious six-times-frequency torque ripple, more vibration and noise
- C. It cannot run at all
- D. The back-EMF waveform changes
答案: B
解析: Sine back-EMF times the harmonics of square-wave current produces six-times-frequency torque ripple; the machine runs but with worse smoothness — the classic price of a waveform-drive mismatch.

### 接下来学什么
- [[torque-ripple]] —— waveform mismatch as one source of torque ripple
- [[pmsm-vs-bldc-boundary]] —— the full boundary table of waveform and drive
- [[slots-per-pole-per-phase]] —— how t4 windings filter the waveform closer to a sine

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 “Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors”: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 4 “AC Windings, Their EMF and MMF”: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 22669-2008《三相永磁同步电动机试验方法》Test procedures for three-phase permanent magnet synchronous machines: General Administration of Quality Supervision, Inspection and Quarantine; Standardization Administration of China, 2008
- GB/T 1029-2021《三相同步电机试验方法》Test procedures for three-phase synchronous machines: State Administration for Market Regulation; Standardization Administration of China, 2021
- GB/T 755-2025《旋转电机 定额与性能》Rating and performance of rotating electrical machines: State Administration for Market Regulation; Standardization Administration of China, 2025 (effective 2026-02-01)
- GB/T 18488-2024《电动汽车用驱动电机系统》Drive motor system for electric vehicles: State Administration for Market Regulation; Standardization Administration of China, 2024
- GB/T 32877-2022《变频器供电交流电动机确定损耗和效率的特定试验方法》Specific test methods for determining losses and efficiency of converter-fed AC motors: State Administration for Market Regulation; Standardization Administration of China, 2022
- GB/T 13560-2017《烧结钕铁硼永磁材料》Sintered neodymium iron boron permanent magnet materials: General Administration of Quality Supervision, Inspection and Quarantine; Standardization Administration of China, 2017
