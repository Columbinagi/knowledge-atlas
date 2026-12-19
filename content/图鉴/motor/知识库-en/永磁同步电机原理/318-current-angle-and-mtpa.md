## 318. Current Angle and MTPA

- id: `current-angle-and-mtpa`
- 主题: `t3`

### 你可能会说

> On the test bench, the same 100 A gives very different torque once you move the current vector's angle. How is that "best-value angle" found?

### 是什么

Spin the motor to some speed, hold the current amplitude fixed, start with the vector fully on the quadrature axis, then turn it step by step toward the negative direct axis, recording torque every few degrees. The plot rises, peaks, then falls: at the start magnet torque is largest, at the peak the two terms sum best, and beyond it magnet torque drops faster than reluctance torque can add. The angle at that peak is the maximum-torque-per-ampere operating point. It is fixed by just three parameters, ψf, Ld and Lq, so it is both a design result and a control parameter that must be calibrated per machine and per operating point.

### 别名
MTPA、Optimal current angle、Current-angle strategy、Torque-angle optimization

### 正文分点

#### First, sweep the angle
The experiment is simple: fix the current amplitude, have the controller inject current at a set angle, wait for torque to settle, read it. Sweeping from one end to the other gives a "torque versus current angle" curve. On a real bench, wait for temperature to settle too — once the magnets heat and ψf drops, the whole curve slides down.

ψf is the permanent-magnet flux linkage, in webers (Wb); Ld and Lq are the d- and q-axis inductances, in henries (H); all three are defined in [[torque-equation-psi-f-times-iq|Torque Equation]].

#### How the angle is defined
The current angle β, in degrees (°), in plain words "the angle at which current pushes sideways", is the electrical angle by which the current vector departs from the quadrature axis toward the negative direct axis. β=0 means all current lies on q; a larger β means more negative-d component. All angles here are electrical: electrical angle = mechanical angle × p; for a 4-pole-pair machine, one mechanical revolution is four electrical revolutions.

#### Two terms trading places
At β=0 all current is iq: magnet torque is maximum and reluctance torque is zero. Increase β and negative id appears: some current moves from "making force" to "demagnetizing", so magnet torque falls, while reluctance torque begins to rise. One falls, one rises; their sum first climbs, then drops. Stronger salience makes reluctance torque climb faster, so the optimal angle β* grows.

#### Finding MTPA and sizing the gain
Two routes: the analytic one differentiates the torque expression with respect to β for a closed form in ψf, Ld and Lq; the lookup one precomputes a β table by current amplitude offline and stores it in the controller. Both need accurate ψf, Ld, Lq from the body — wrong parameters point the optimum at the wrong angle. The gain grows with salience ratio: an interior machine with a ratio of 2 to 4 typically gains a few to a dozen-plus percent of torque from MTPA over β=0 (depending on saturation and duty); a surface machine has near-zero salience and gains nothing.

#### Worked example: β* and the gain
Split the current into the two axis components: iq = Is·cosβ and id = −Is·sinβ (β measured from q toward negative d, as above). Substituting into the [[torque-equation-psi-f-times-iq|torque equation]]:

T = 1.5·p·[ψf·Is·cosβ + (Ld − Lq)·(−Is·sinβ)·(Is·cosβ)]
  = 1.5·p·[ψf·Is·cosβ + ΔL·Is²·sinβ·cosβ], with ΔL = Lq − Ld

Differentiate with respect to β, set the derivative to zero, and solve for the closed-form optimum:

sinβ* = [√(ψf² + 8·ΔL²·Is²) − ψf] / (4·ΔL·Is)

Back-substitution gives id* = −Is·sinβ* = [ψf − √(ψf² + 8·ΔL²·Is²)] / (4·ΔL).

Example machine (typical values): p = 4 pole pairs, ψf = 0.08 Wb, Ld = 0.10 mH, Lq = 0.25 mH, Is = 200 A. Term by term:
- 8ΔL²Is² = 8×(0.15×10⁻³)²×200² ≈ 7.2×10⁻³ Wb²; ψf² = 6.4×10⁻³ Wb²; the square root of their sum is √(1.36×10⁻²) ≈ 0.1166 Wb.
- id* = (0.08 − 0.1166)/(4×0.15×10⁻³) ≈ −61 A; iq = √(200² − 61²) ≈ 190.5 A; β* = arctan(61/190.5) ≈ 17.8°.
- T = 1.5×4×[0.08×190.5 + 0.15×10⁻³×61×190.5] = 6×[15.24 + 1.74] ≈ 101.9 N·m.
- Against β = 0: T = 6×0.08×200 = 96 N·m. At the same 200 A, MTPA adds about 5.9 N·m, i.e. 6.1% (calculated).

The gain is not a constant: raise Is to 400 A with the other parameters unchanged (ignoring saturation for now), 8ΔL²Is² ≈ 0.0288 Wb², sinβ* ≈ 0.538, β* ≈ 26.6°, T ≈ 229 N·m against 192 N·m at β=0, a gain of about 19% (calculated). On a real machine at 400 A, Lq has already been squeezed by saturation, so the actual gain is below this ideal figure — which is exactly why one β table cannot cover the whole current range.

#### Standards and bench conventions: where the numbers come from
MTPA is a control strategy; no national standard prescribes the "optimal angle" directly. But the ψf, Ld, Lq used for calibration and the torque readings on the bench must follow the test standards, or systematic error will shift the apparent peak:
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors (issued 2008-12-31, effective 2009-11-01): defines the test items and methods for PM synchronous motors, including measurement of pull-out torque, pull-in torque and minimum torque; Annex A gives the correction of dynamometer torque readings and Annex C the separation of iron and friction losses. The torque readings of a swept torque-angle curve must be corrected this way before the peak lands on the true angle.
- GB/T 1029-2021 Test methods for three-phase synchronous machines (issued 2021-05-21, effective 2021-12-01): gives the methods for parameter measurement, efficiency and temperature-rise tests on synchronous machines. Measured ψf, Ld and Lq must be recorded together with their test conditions (temperature, current level): the parameters drift with saturation and temperature, so a set of numbers divorced from its conditions cannot go straight into a lookup table. Specific test items and criteria are per the standard text.
- GB/T 755-2025 Rotating electrical machines — Rating and performance (issued 2025-08-01, effective 2026-02-01): covers ratings, performance and temperature rise, with temperature rise assessed by insulation class; the specific limits are per the standard text. Calibrate at thermal steady state — an angle calibrated cold shifts once the magnets heat up.

#### Common variants (typology)
How strong the salience is decides whether this card has any content; how the control is implemented decides how it lands in the controller:

| Machine type | Salience Lq/Ld (typical) | β* order (typical) | Torque gain over β=0 |
|---|---|---|---|
| Surface-mounted SPM | ≈1 | 0° | none (MTPA is just id=0) |
| Interior IPM | 1.5–3 | 10–30°, growing with current | about 5–20% |
| PM-assisted SynRM | 3–8 | 30–50° | about 20–40%, large unit-to-unit spread |

Control implementation branches too: id=0 is the simplest, at the cost of all reluctance torque; an offline lookup stores β by current amplitude, fast but calibration-dependent; the online analytic form computes β in real time from ψf, Ld, Lq, and depends on online identification of those parameters; a minimum-current search iterates directly toward "least current" without parameter dependence, at the cost of slow convergence and steady-state dither. The four occupy different corners of the parameter-robustness / response-speed / implementation-cost triangle.
One more convention trap: the current angle can be measured from the q axis (this card) or from the d axis (some papers and controllers), a 90° difference; before using someone else's β table, check which axis it starts from.

#### Parameter mismatch, failure symptoms and field criteria
The MTPA curve is flat-topped near the peak, so a small angle error costs little: on the example machine, moving β from 17.8° to 27.8° (10° off) gives id ≈ −93 A, iq ≈ 177 A and T ≈ 99.8 N·m, only about 2.1% below the peak (calculated). A lookup angle within ±5° therefore costs under 1% of torque — a second-order effect. What really hurts is a systematic error:
- Running at id=0: gives up all reluctance torque, 6.1% on the example machine and more at high current.
- ψf or ΔL calibrated 20% off: β* shifts only 2–3° and the loss near the peak stays small, but the torque constant is wrong too, showing up as low torque at the same current.
- β sign reversed (id positive): the field is strengthened instead of weakened, back-EMF rises, voltage headroom runs out early, the high-speed region saturates first, and iron loss and temperature rise together.
- Angle overshoot (β too large): id too negative, field weakening arrives early, torque drops, and at high speed the magnet operating point can be pushed below the knee.

Field criteria must separate "wrong angle table" from "the magnetic circuit changed":
- Wrong angle table: at the same speed and torque, measured current amplitude is more than 5% above the calibrated table, or torque at the same current is more than 5% low; open-circuit back-EMF matches the factory value, only current utilization is poor.
- Magnet demagnetization: open-circuit back-EMF is more than 5% below the factory value, the current needed for the same torque rises in step, and it is worse hot; this is a magnetic-circuit problem that recalibrating the angle cannot fix, see [[magnet-temperature-risk|Magnet Temperature Risk]] and [[short-circuit-demag-protection|Short-circuit Demagnetization]].
- When both are suspected, measure open-circuit back-EMF first: only if it matches does the angle table become the suspect.

#### Handing over to weakening
At low speed, follow MTPA and spend every ampere on torque; as speed rises and back-EMF nears the voltage ceiling, switch to field weakening: add negative id deliberately to thin the field and keep voltage headroom. The two curves hand over near base speed — one maximizes torque, the other keeps voltage inside limits, see [[field-weakening-concept]] and [[voltage-equation-and-emf-limit]].

Where the analogy breaks: calling MTPA the "best-value angle" fits well, but it is not a fixed price list: saturation makes Ld and Lq move with current, temperature moves ψf, so the same β is not the same bargain at every operating point. The MTPA table in a controller must be calibrated to the actual parameters; one set of numbers cannot cover all duty.

Boundary: this card covers only how the low-speed optimum angle is found; the high-speed weakening strategy is in [[field-weakening-concept]], how the voltage ceiling caps speed in [[voltage-equation-and-emf-limit]], and current loops and table calibration in part 4.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Torque versus current angle (single curve view): current angle β from 0 to 90 degrees horizontally and torque vertically; the magnet-torque component falls as a cosine of β, the reluctance-torque component peaks near 45 degrees, and their total peaks at β*≈18° then falls, with a dashed drop line marking the MTPA point">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <line x1="40" y1="160" x2="344" y2="160" stroke="var(--gray-4)" stroke-width="1.2"/>
  <line x1="40" y1="160" x2="40" y2="54" stroke="var(--gray-4)" stroke-width="1.2"/>
  <path d="M40.0 64.0 L46.7 64.1 L53.3 64.2 L60.0 64.5 L66.7 64.9 L73.3 65.5 L80.0 66.1 L86.7 66.9 L93.3 67.7 L100.0 68.7 L106.7 69.8 L113.3 71.0 L120.0 72.3 L126.7 73.7 L133.3 75.2 L140.0 76.9 L146.7 78.6 L153.3 80.4 L160.0 82.3 L166.7 84.4 L173.3 86.5 L180.0 88.7 L186.7 90.9 L193.3 93.3 L200.0 95.8 L206.7 98.3 L213.3 100.9 L220.0 103.6 L226.7 106.3 L233.3 109.1 L240.0 112.0 L246.7 114.9 L253.3 117.9 L260.0 121.0 L266.7 124.0 L273.3 127.2 L280.0 130.3 L286.7 133.5 L293.3 136.8 L300.0 140.0 L306.7 143.3 L313.3 146.6 L320.0 150.0 L326.7 153.3 L333.3 156.6 L340.0 160.0" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M40.0 160.0 L46.7 158.7 L53.3 157.5 L60.0 156.3 L66.7 155.0 L73.3 153.8 L80.0 152.7 L86.7 151.5 L93.3 150.5 L100.0 149.4 L106.7 148.4 L113.3 147.5 L120.0 146.6 L126.7 145.8 L133.3 145.1 L140.0 144.4 L146.7 143.8 L153.3 143.3 L160.0 142.9 L166.7 142.5 L173.3 142.3 L180.0 142.1 L186.7 142.0 L193.3 142.0 L200.0 142.1 L206.7 142.3 L213.3 142.5 L220.0 142.9 L226.7 143.3 L233.3 143.8 L240.0 144.4 L246.7 145.1 L253.3 145.8 L260.0 146.6 L266.7 147.5 L273.3 148.4 L280.0 149.4 L286.7 150.5 L293.3 151.5 L300.0 152.7 L306.7 153.8 L313.3 155.0 L320.0 156.3 L326.7 157.5 L333.3 158.7 L340.0 160.0" fill="none" stroke="var(--green)" stroke-width="2"/>
  <path d="M40.0 64.0 L46.7 62.8 L53.3 61.7 L60.0 60.8 L66.7 60.0 L73.3 59.3 L80.0 58.8 L86.7 58.4 L93.3 58.2 L100.0 58.1 L106.7 58.2 L113.3 58.5 L120.0 58.9 L126.7 59.5 L133.3 60.3 L140.0 61.3 L146.7 62.4 L153.3 63.7 L160.0 65.2 L166.7 66.9 L173.3 68.7 L180.0 70.8 L186.7 73.0 L193.3 75.3 L200.0 77.9 L206.7 80.6 L213.3 83.4 L220.0 86.5 L226.7 89.6 L233.3 92.9 L240.0 96.4 L246.7 100.0 L253.3 103.7 L260.0 107.6 L266.7 111.5 L273.3 115.6 L280.0 119.8 L286.7 124.0 L293.3 128.3 L300.0 132.7 L306.7 137.2 L313.3 141.7 L320.0 146.2 L326.7 150.8 L333.3 155.4 L340.0 160.0" fill="none" stroke="var(--orange)" stroke-width="2.4"/>
  <line x1="99.2" y1="58.1" x2="99.2" y2="160" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="5 4"/>
  <circle cx="99.2" cy="58.1" r="4" fill="none" stroke="var(--red)" stroke-width="2"/>
  <text x="40" y="100" font-size="12" fill="var(--text-2)">Magnet torque</text>
  <line x1="92" y1="97" x2="82" y2="68" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="188" y="126" font-size="12" fill="var(--text-2)">Reluctance torque</text>
  <line x1="196" y1="129" x2="198" y2="140" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="250" y="102" font-size="12" fill="var(--text-2)">Total torque</text>
  <line x1="252" y1="99" x2="240" y2="95" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="46" y="78" font-size="12" fill="var(--text-3)">β=0</text>
  <line x1="50" y1="74" x2="42" y2="66" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="62" y="46" font-size="12" fill="var(--red)">β*≈18°</text>
  <line x1="96" y1="49" x2="99" y2="53.5" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">β (°) horizontal, T (N·m) vertical; example peaks at β*≈18°</text>
  </g>
</svg>
```

### 一句话
As the current angle β grows, torque peaks at the MTPA point then falls.

### 使用场景
**什么时候用**
- Understanding the physics behind efficiency maps and angle strategies
- Estimating a salient machine's torque-gain headroom
- Explaining the use of ψf, Ld, Lq when handing them to control

**什么时候不用**
- Surface-machine angle optimization — β*=0 leaves nothing to optimize
- Engineering implementation and calibration — part 4
- High-speed weakening angles — the handover logic lives in the voltage-equation card

### 主线位置
当前: 2
标题: Grasp the principles
说明: Ninth card: finding the optimum on the dq plane; MTPA is the salient machine's golden route

1. Sweep the angle —— fix current amplitude, measure the torque-angle curve
2. Watch the trade —— bigger β, less magnet torque, more reluctance torque
3. Find the peak —— the β* maximizing their sum is MTPA
4. Meet weakening —— past base speed, the strategy protects voltage

### 容易混淆
- vs **The weakening angle**：MTPA maximizes low-speed torque at a given current; the weakening angle keeps high-speed voltage inside limits — the two relay near base speed.
- vs **The power-factor angle**：the current angle is a control variable between current vector and q-axis; the power-factor angle is the phase difference between voltage and current, a circuit result.
- vs **A fixed optimum**：saturation drifts Ld and Lq with current, temperature drifts ψf, so the MTPA angle moves too; "one angle for all duty" is only shorthand.

### 选择题
What is the optimal current angle β* for a surface-mounted PMSM (Ld=Lq)?
- A. 0 (all current as iq)
- B. 30°
- C. 45°
- D. 90°
答案: A
解析: No salience means no reluctance term; any tilt only moves current away from iq and cuts output — β*=0, all current spent on torque.

### 接下来学什么
- [[field-weakening-concept]] —— the second angle strategy past base speed
- [[torque-equation-psi-f-times-iq]] —— the equation behind the two-term trade
- [[interior-pm-rotor-salience]] —— how salience sets the size of β*

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed PM Synchronous Motors" §3 dq-axis model of the sine-wave PMSM: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 basic structure and operating principle: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors: Standardization Administration of China, 2008 (pull-out / pull-in / minimum torque measurement, dynamometer torque-reading correction, iron and friction loss separation)
- GB/T 1029-2021 Test methods for three-phase synchronous machines: State Administration for Market Regulation / Standardization Administration, 2021 (parameter measurement, efficiency and temperature-rise tests; specific items per the standard text)
- GB/T 755-2025 Rotating electrical machines — Rating and performance: State Administration for Market Regulation / Standardization Administration, 2025 (ratings, performance and temperature-rise classes; specific limits per the standard text)
