## 910. Efficiency Map Test

- id: `efficiency-map-test`
- 主题: `t9`

### 你可能会说

> How is an "efficiency cloud" actually measured? And why can two maps never be compared directly?

### 是什么
The efficiency map test measures efficiency point by point over a torque×speed grid and draws the "efficiency cloud": the whole-duty characteristic in one picture — the authoritative data for "is the common region good" and the baseline for design-iteration comparison (comparable only at the same process — see [[laser-cutting-prototypes|Laser Cutting and Prototypes]]).

### 别名
Efficiency cloud、Efficiency map measurement、Full-duty efficiency test、MAP test

### 正文分点

#### What it measures — and why a grid
The efficiency map answers a two-dimensional question: how does efficiency distribute over the speed × torque plane? A single-point efficiency only says whether the rated point is good, but a vehicle spends about 90% of its time at part load and low-to-medium speed, and those regions decide energy consumption. The grid exists to turn "common-region weighting" into countable points: every grid point is an independent, auditable efficiency measurement, the denser the grid the closer the cloud comes to the real distribution, and the better it supports differencing before and after a design change (see [[loss-efficiency-design|Loss and Efficiency Design]]). The price is bench hours that grow linearly with point count — which is exactly why the standard fixes "how many points at minimum".

#### Laying out the grid: speed points and torque points
GB/T 18488-2024, *Drive motor systems for electric vehicles*, 6.3.8.1 sets hard footing for point selection:
- **Speed points** (6.3.8.1.1): at least 10; the lowest should be no more than 10% of maximum operating speed, and adjacent points no more than 10% of maximum operating speed apart; must include rated speed, maximum operating speed, the lowest speed at continuous power, and the speed of the highest-efficiency point stated in the technical file.
- **Torque points** (6.3.8.1.2): at least 10 per speed point; at 80% of maximum operating speed and above the number may be reduced but should not fall below 5; must include continuous torque, peak (maximum) torque, points on the continuous-power curve, points on the peak-power curve, and the torque of the highest-efficiency point.
At a 12000 r/min maximum, for example: adjacent speed points no more than 1200 r/min apart, the lowest below 1200 r/min, and 10 speed points × 10 torque points means 100 measurements — the baseline effort of a "full grid". A reduced grid of feature points only is an order of magnitude faster but blurs the high-efficiency boundary and cannot be used for acceptance.

#### Point by point: steady state, duration, averaging, intervals
- **Supply and state**: bus voltage at rated value, auxiliary equipment may be fed externally, motor in motoring or generating state (6.3.8.2.1).
- **Single point**: set the test speed, then vary torque from low to high per 6.3.8.1.2, holding each point at least 1 s after it settles (6.3.8.2.2).
- **Averaging**: record at least 5 readings per torque point and average them (6.3.8.2.4) — no single-shot reads.
- **Anti-overheating**: add no-load running between measurements and split the test into segments where necessary (6.3.8.2.3); after finishing all torque points at one speed, run unloaded for 5 min before moving to the next speed (6.3.8.2.5). Without temperature control the map comes out systematically optimistic (the design-side temperature-rise account is in [[thermal-check-design|Thermal Check]]).
- **Efficiency**: in motoring mode input is controller DC-bus power and output is shaft mechanical power, reversed in generating mode; efficiency = output ÷ input (6.3.8.2.6). Shaft power follows P(kW) = T(N·m) × n(r/min) / 9550. Example: at 200 N·m and 6000 r/min the shaft power is 125.7 kW; if bus input is 136 kW, that point is about 92.4% efficient.

#### Criteria: 85% and the high-efficiency region
- **Peak efficiency**: 6.3.8.3 takes the maximum over all test points as the peak efficiency; GB/T 18488-2024 5.2.7.1 requires it to be no lower than 85% at rated voltage.
- **High-efficiency region**: 5.2.7.2 requires the percentage of the working region with efficiency not below 85% to meet the product technical file; the method in 6.3.8.4 is to count the uniformly distributed test points that meet the condition and divide by the total — note the denominator is test points, not area, so ratios from two different grids are not comparable.
- **Temperature baseline**: IEC 60034-2-1, *Rotating electrical machines – Part 2-1: Standard methods for determining losses and efficiency from tests*, corrects stator copper loss to a reference ambient temperature of 25 °C (consistent with IEC 60034-1); the correction method itself is per the standard text. A map without temperature correction can differ by several points between a cold and a hot run.
- **Industrial efficiency classes do not transfer**: GB 18613-2020, *Minimum allowable values of energy efficiency and energy efficiency grades for motors*, and GB 30253-2024, *Minimum allowable values of energy efficiency and energy efficiency grades for permanent magnet synchronous motors*, cover industrial three-phase induction and PM synchronous motors respectively, with grade splits and limits per the standard text; they target 50 Hz industrial machines and cannot be used as IE-class thresholds for a vehicle drive-motor map — vehicles follow GB/T 18488-2024's 85% and high-efficiency-region ratio.

#### Common variants (typology)
| Variant | Method | Strength | Cost / limitation | Typical use |
|---|---|---|---|---|
| Full-grid map | ≥10 speed × ≥10 torque points, steady state | Clear high-efficiency boundary, ratio computable | 100+ points, bench effort in days | Type test, external acceptance |
| Feature-point grid | Rated/peak/continuous/high-efficiency points only | An order of magnitude faster | Blurred boundary, no area ratio | Prototype iteration, line sampling |
| Motoring vs generating map | Same grid run in both states | Covers recuperation duty | Double the effort; different loss mechanisms, not interchangeable | Full energy-management calibration |
| Measured vs simulated map | Measured is evidence, simulated is prediction | Simulation sweeps parameters cheaply | Needs controller-loss and PWM-harmonic models or it is biased | Design search plus measured calibration |

#### Failure and field criteria: symptom → mechanism → evidence → re-test → correction
1. **Efficiency collapses in the high-speed range, upper-right of the map drops off**: field-weakening current raises copper and iron loss, or low bus voltage forces deep weakening; evidence is bus current at high speed clearly above mid-speed at the same torque and faster winding temperature rise; re-test with higher bus voltage or a lower maximum speed — if the collapse moves accordingly it is a voltage/weakening issue; fix the voltage platform or weakening strategy (control side, part 4), not the motor.
2. **Peak efficiency below 85% with the whole map low**: check the input-power footing first — using motor terminal voltage times current instead of controller bus power omits controller loss and overstates efficiency; conversely counting auxiliary power in input but not in output understates it. Evidence is a whole-map shift after correcting the measuring point; re-test on the bus side per 6.3.8.2.1; fix the measuring point and wiring first.
3. **Jagged contours, blank cells or poor repeatability**: usually points not settled (under 1 s), too few readings (no 5-point average), continuous temperature drift, or transducer range switching; evidence is contour lines clearly displaced between two runs of the same grid and efficiency jumping between neighbours; re-test with more no-load intervals per 6.3.8.2.3 and segmented runs — convergence means the method, not the motor, was at fault; fix settling time and averaging.
4. **Motoring and generating efficiency clearly asymmetric**: switching-device loss, dead time and generating-mode control differ — it does not mean "the motor can pull but not recuperate"; evidence is the bus-power gap at the same speed and torque not matching the controller efficiency curve; re-test by swapping measuring points or controllers; fix the controller and modulation strategy.
5. **Measured and simulated maps far apart**: the simulation omits PWM harmonic loss, controller loss or magnet temperature effects; evidence is a bias that varies systematically with switching frequency, temperature and speed; re-test by fixing switching frequency and cooling and rerunning the simulation — convergence identifies the missing model term; fix the model, not the motor (see [[iron-loss-in-pmsm|Iron Loss in a PMSM]] and [[copper-loss|Copper Loss]]).

Boundary: this card covers only how the efficiency map is measured and read; loss mechanics belong to [[loss-efficiency-design]] ([[iron-loss-in-pmsm]], [[copper-loss]]), the temperature footing to [[temperature-rise-test]], and the standards-system overview to 920/922/924/926.

Boundary: this card covers only how the efficiency map is measured and read; loss mechanics belong to [[loss-efficiency-design]] ([[iron-loss-in-pmsm]], [[copper-loss]]), and the temperature footing to [[temperature-rise-test]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Efficiency map (chart view): torque on the vertical axis, speed on the horizontal, green contours enclosing the high-efficiency zone, with the common-duty dot sitting inside it">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="60" y1="40" x2="60" y2="180" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="60" y1="180" x2="360" y2="180" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M60 40 l-4 8 h8 Z" fill="var(--gray-4)"/>
    <path d="M360 180 l-8 -4 v8 Z" fill="var(--gray-4)"/>
    <text x="60" y="30" text-anchor="middle" fill="var(--text-2)">Torque</text>
    <text x="352" y="196" text-anchor="middle" fill="var(--text-2)">Speed</text>
    <ellipse cx="200" cy="110" rx="120" ry="52" fill="var(--green)" fill-opacity=".2" stroke="var(--green)" stroke-width="1.6"/>
    <ellipse cx="196" cy="108" rx="82" ry="34" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1.6"/>
    <ellipse cx="170" cy="106" rx="48" ry="20" fill="var(--green)" fill-opacity=".45" stroke="var(--green)" stroke-width="2.2"/>
    <text x="205" y="118" text-anchor="middle" fill="var(--text)">High-eff</text>
    <circle cx="150" cy="100" r="6" fill="var(--brand)"/>
    <text x="300" y="60" text-anchor="middle" fill="var(--brand)">Common duty</text>
    <line x1="290" y1="64" x2="156" y2="98" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
A good map: the high-efficiency zone covers the common-duty dot.

### 演示注解

Figure note: chart view — efficiency contours on the torque-speed plane.

### 使用场景
**什么时候用**
- Full-duty efficiency verification in type testing
- Before/after design-change comparisons (map differencing)
- Input data for machine-level energy simulation

**什么时候不用**
- Only rated-point compliance — the T-n curve ([[torque-speed-curve-test|Torque-Speed Curve Test]]) is faster
- Routine screening — simplified items
- Loss mechanics — the loss cards

### 主线位置
当前: 5
标题: Verify on the ground
说明: The whole-duty authoritative evidence: the cloud visualizes common-region weighting

1. Build the grid —— density per agreement
2. Sample point by point —— input/output power
3. Draw the cloud —— three looks at the high region
4. Compare on the same footing —— differencing finds direction

### 容易混淆
- vs **Single-point efficiency**：the nameplate efficiency is one rated-point value; the map is the whole-duty distribution — a single-point champion is not a good common region.
- vs **T-n curve**：the curve is a corridor, the MAP a map; curve for fast screening, map for the close look is the common rhythm.
- vs **Simulated maps**：computed maps are predictions, measured maps are evidence — comparing them is itself part of calibrating simulation.

### 选择题
Two suppliers' measured maps differ hugely in high-efficiency area. What must be checked before judging?
- A. The map color scheme
- B. Whether the test standard, temperature/cooling state and control-parameter footing match
- C. Report page count
- D. Brand
答案: B
解析: Maps are extremely footing-sensitive — standard/instruments/temperature/control differences all mix non-design effects into the comparison; differently footed maps cannot be compared directly (the compare-three-things discipline: denominator, duty, stage).

### 接下来学什么
- [[temperature-rise-test]] —— the temperature-state control behind the map
- [[loss-efficiency-design]] —— how the map points back to design

### 来源
- 《旋转电机 第2-1部分：确定损耗和效率的标准方法》Rotating electrical machines – Part 2-1: Standard methods for determining losses and efficiency from tests, IEC 60034-2-1:2014: International Electrotechnical Commission, 2014
- IEC 60034-2-1:2024 (3rd edition, cancels and replaces the 2014 2nd edition) Rotating electrical machines – Part 2-1: Standard methods for determining losses and efficiency from tests: International Electrotechnical Commission, 2024
- 《三相永磁同步电动机试验方法》Test procedures for three-phase permanent magnet synchronous machines, GB/T 22669-2008, Ch. 8 Load test: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2008
- 《电动汽车用驱动电机系统》Drive motor systems for electric vehicles, GB/T 18488-2024, Cl. 5.2.7 efficiency (peak efficiency not below 85%, high-efficiency-region ratio) and Cl. 6.3.8 drive-motor-system efficiency (6.3.8.1 point selection, 6.3.8.2 efficiency test, 6.3.8.3 peak efficiency, 6.3.8.4 high-efficiency region): State Administration for Market Regulation, Standardization Administration of China, 2024
- 《电动机能效限定值及能效等级》Minimum allowable values of energy efficiency and energy efficiency grades for motors, GB 18613-2020: State Administration for Market Regulation, Standardization Administration of China, 2020
- 《永磁同步电动机能效限定值及能效等级》Minimum allowable values of energy efficiency and energy efficiency grades for permanent magnet synchronous motors, GB 30253-2024: State Administration for Market Regulation, Standardization Administration of China, 2024
