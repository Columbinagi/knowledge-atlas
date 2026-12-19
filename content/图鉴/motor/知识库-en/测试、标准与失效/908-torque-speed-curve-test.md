## 908. Torque-Speed Curve Test

- id: `torque-speed-curve-test`
- 主题: `t9`

### 你可能会说

> What does "pulling a curve" involve? What equipment sits on the dynamometer bench?

### 是什么
The torque-speed curve test samples torque, speed, current, voltage and power point by point on a dynamometer bench and joins them into characteristic curves: verifying the rated point (definition and criteria in [[rated-point-and-overload|Rated Point and Overload]]), peak capability and the constant-power region — the measured arbitration bench for nameplate values and agreement targets.

### 别名
Dynamometer test、T-n curve、Characteristic curve test、Bench test

### 正文分点

#### What it measures — and why it needs a bench
The T-n curve test pins down four quantities at the same instant: speed n, shaft torque T, electrical input (bus voltage U, current I, power P) and temperature. Only on a dynamometer bench, where the load is adjustable and readable, can "rated point, peak capability, constant-power width" become measured points. The reason is simple: once the motor is in a vehicle, the load is set by the road — torque is neither controllable nor readable; the bench makes load the independent variable so the motor's characteristic becomes the dependent one. Without this curve, the nameplate's rated and peak torque are design numbers only and agreement acceptance has nothing to arbitrate against (see [[requirements-and-specs|Requirements and Specifications]] and [[power-torque-speed-relation|Power, Torque and Speed]]).

#### Bench layout and measurement points
The tested motor couples through a torque-speed transducer to the dynamometer; the controller and DC supply feed it; the power analyzer sits on the controller's DC bus side, with temperature channels on the windings and coolant inlet/outlet. Three measurement points define the data footing:
- **Torque/speed**: measure directly at the shaft extension with a rigid connection to the transducer (the footing in GB/T 18488-2024, *Drive motor systems for electric vehicles*, 6.3.1.5); torque computed inside the dynamometer includes coupling losses and is not the shaft value.
- **Electrical power**: in motoring mode take the controller's DC-bus input power, in generating mode the bus output power. Do not substitute motor terminal voltage times current — that omits controller losses and inflates efficiency by several points.
- **Accuracy**: GB/T 22669-2008, *Test procedures for three-phase permanent magnet synchronous machines*, 4.2.3 requires general test torque meters (dynamometer plus transducer) to be accuracy class 0.5 or better; induction machines follow the load-test method of GB/T 1032-2023, *Test procedures for three-phase induction motors*. The same bench can serve both families, but the criteria must not be mixed.
Bench self-checks are alignment and mounting stiffness: misalignment adds a once-per-revolution ripple to torque readings and overheats bearings early (see [[alignment-and-coupling|Alignment and Coupling]]).

#### Pulling the curve: duty points, steady state, sampling
- **Choose the points**: rated point, peak point, at least 3–5 points across the constant-power region (both sides of the corner), plus any agreement-specific points; hold each speed point at least 5 s after it settles before recording (the pick-and-hold footing of GB/T 18488-2024 6.3.2.2 for the operating-voltage-range test).
- **Choose the order**: cold rated and efficiency points first, then peak and continuous duty as it warms; continuous torque starts after the cooling system has run 5 min (6.3.3), otherwise the temperature is not settled and readings look optimistic.
- **Peak torque**: set the bus to rated voltage, run cooling 5 min, have the dynamometer work at the highest speed where peak torque can be delivered, and hold the motor's maximum torque there for the specified duration (6.3.5). M1/N1 vehicles are assessed for 10 s and other vehicles for 30 s (5.2.4). Before repeating a peak measurement, return the motor to its initial state (6.3.5.3) — otherwise the magnets are hotter on every run.
- **Conversion**: shaft power P(kW) = T(N·m) × n(r/min) / 9550. For example 200 N·m at 3000 r/min is 62.8 kW; both rated and peak power should be back-calculated this way rather than passing bus power off as shaft power.
- **Records**: torque, speed, bus voltage/current, controller temperature and winding temperature at every point; sampling at 1 Hz or faster, averaged over the settled window.

#### Criteria: how the three lines are arbitrated
- **Rated line**: rated torque at rated speed in continuous operation, temperature rise within the insulation class (see [[thermal-check-design|Thermal Check]]), efficiency against the agreement — all three must hold at once.
- **Peak line**: peak torque and peak power no lower than the product technical file requires, sustained for the specified duration with no alarm or protection trip (5.2.4/5.2.5). Peak capability varies with bus voltage and temperature, so voltage and starting temperature must be stated.
- **Constant-power line**: above the corner (base) speed torque should fall as 1/n; a measured region narrower than design usually means insufficient field weakening or bus voltage, not a "weak motor".
- **Control accuracy**: if the agreement covers it, GB/T 18488-2024 5.2.8 states that with peak torque not above 500 N·m, shaft torque below 100 N·m is limited to −5 to +5 N·m deviation and 100 N·m or more to −5% to +5%; above 500 N·m peak the split is at one fifth of peak. This is the criterion that separates a motor problem from a controller-calibration problem.

#### Common variants (typology)
| Type | How load is applied | Strength | Cost / limitation | Typical use |
|---|---|---|---|---|
| Hysteresis dynamometer | Hysteresis brake, field adjusted | Simple, works at low speed | All energy becomes heat, needs cooling; hard at high power | Small motors, line sampling |
| Powder dynamometer | Magnetic-particle clutch, field adjusted | High torque at low speed, low cost | Slip heat, water cooling for long runs; speed-limited | Low-speed high-torque prototypes |
| Electrical dynamometer | Four-quadrant inverter machine, regenerative | Regenerates to grid, can do dynamic duty | Expensive bench, grid-side infrastructure | Type testing of vehicle drive motors |
| Steady-state points vs sweep | Point-by-point vs continuous speed sweep | Clean data, directly comparable to limits | Sweep is fast but carries dynamic effects and cannot be compared to steady-state limits | Type test vs control calibration |

#### Failure and field criteria: symptom → mechanism → evidence → re-test → correction
1. **Peak torque below the agreement**: hot magnets delivering less torque, insufficient bus voltage limiting field-weakening current, or controller current limiting/derating; evidence is bus voltage below rated, winding temperature over limit, a derating flag while current already sits at its ceiling; re-test after cooling and restoring rated bus voltage — recovery means the motor itself is not at fault; fix in thermal management, voltage platform or calibration respectively.
2. **Constant-power region narrower than design**: not enough field-weakening current or voltage headroom to hold power at high speed; evidence is a corner speed below design and bus current near its limit in the high-speed range; re-test with higher bus voltage or a relaxed current limit — if the width recovers, it is a supply/control issue; fix the voltage platform or field-weakening strategy (control side, part 4).
3. **Steps, dropouts or torque that does not match current**: usually transducer zero drift, too small a range, coupling preload or misalignment; evidence is non-zero no-load torque, poor repeatability at one duty point, and a once-per-rev component in the torque trace; re-test by zeroing unloaded, calibrating with dead weights or a reference torque, and re-checking alignment; fix the bench before judging the motor.
4. **Rated-point efficiency low while peak is normal**: peak magnetic capability is intact, so the problem leans to winding resistance, iron loss or controller loss; evidence is copper loss not following the current-squared law and high winding temperature rise; re-test input power per the GB/T 22669-2008 load method and separate the losses; then localize with [[winding-resistance-measurement|Winding Resistance Measurement]] and the [[efficiency-map-test|Efficiency Map]].
5. **Torque forced down after the temperature limit**: this is protection, not failure — continuous-torque duty is defined to start after 5 min of cooling, so the report must state cooling conditions, or a falling curve will be misread as a motor defect.

Boundary: this card covers only the steady-state T-n bench and its reading; the conversion among power, torque and speed belongs to [[power-torque-speed-relation]], and full-duty efficiency to [[efficiency-map-test|Efficiency Map Test]].

Boundary: this card covers only the steady-state T-n bench and its reading; the conversion among power, torque and speed belongs to [[power-torque-speed-relation]], and full-duty efficiency to [[efficiency-map-test]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Dynamometer bench: the dyno drives the tested motor through a torque sensor, a power meter reads the electrical input, and below the point-by-point T-n curve runs constant torque then constant power">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="16" y="34" width="120" height="42" fill="var(--bg-soft)" stroke="var(--gray-5)" stroke-width="2.2"/>
    <text x="76" y="60" text-anchor="middle" fill="var(--text)">Dyno</text>
    <line x1="136" y1="55" x2="176" y2="55" stroke="var(--gray-5)" stroke-width="2.2"/>
    <text x="156" y="26" text-anchor="middle" fill="var(--text-2)">Torque sensor</text>
    <line x1="156" y1="30" x2="156" y2="55" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="176" y="34" width="160" height="42" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2.2"/>
    <text x="256" y="60" text-anchor="middle" fill="var(--text)">Tested motor</text>
    <rect x="156" y="104" width="200" height="36" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="256" y="127" text-anchor="middle" fill="var(--text)">Power meter</text>
    <line x1="241" y1="76" x2="241" y2="104" stroke="var(--purple)" stroke-width="1.6" stroke-dasharray="5 3"/>
    <rect x="20" y="148" width="360" height="68" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <line x1="36" y1="204" x2="364" y2="204" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="36" y1="204" x2="36" y2="158" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M364 204 l-8 -4 v8 Z" fill="var(--gray-4)"/>
    <path d="M36 158 l-4 8 h8 Z" fill="var(--gray-4)"/>
    <path d="M36 172 H140 C 200 178 290 192 350 198" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <text x="110" y="164" text-anchor="middle" fill="var(--brand)">Const. torque</text>
    <text x="290" y="182" text-anchor="middle" fill="var(--brand)">Const. power</text>
  </g>
</svg>
```

### 一句话
Point-by-point on the bench: constant torque first, then constant power.

### 使用场景
**什么时候用**
- Type-test verification of rated point and peak capability
- Supplier acceptance tests and agreement interpretation
- Prototype iteration comparisons (before/after curves)

**什么时候不用**
- Only the full-duty efficiency distribution — the efficiency map fits better (see [[efficiency-map-test|Efficiency Map Test]])
- Only vibration/noise — the dedicated tests
- Dynamometer internals — equipment domain, vendor materials

### 主线位置
当前: 5
标题: Verify on the ground
说明: The main bench of characteristic verification: rated point, peaks, constant-power region arbitrated item by item

1. Build the bench —— dyno + sensing + analysis
2. Fix the duty points —— agreement density
3. Sample point by point —— with temperature
4. Judge against specs —— three lines

### 容易混淆
- vs **Efficiency map**：the map is a 2-D grid over torque×speed; the T-n curve is a 1-D corridor along the duty line — the map is fuller, the curve faster.
- vs **Stall test**：stall is the s=1 special point (induction machines), brief and single; curve tests generally avoid sustained stall.
- vs **Dynamic response tests**：this card is steady-state sampling; acceleration dynamics are another class (control side, part 4).

### 选择题
The bench peak torque reads below the agreement. What must the report also carry to chase the cause?
- A. Only the curve itself
- B. Temperature, supply voltage and control-parameter footing
- C. Shop noise level
- D. Bench paint
答案: B
解析: Peak capability depends on temperature (magnets/windings), the voltage window and control strategy — a curve without footing cannot tell "weak motor" from "different conditions"; reports must carry temperature and control footing.

### 接下来学什么
- [[efficiency-map-test]] —— the same bench upgraded to a full-duty grid
- [[torque-generation-basics]] —— where the curve's torque comes from

### 来源
- 《三相永磁同步电动机试验方法》Test procedures for three-phase permanent magnet synchronous machines, GB/T 22669-2008, Ch. 8 Load test, Cl. 4.2.3 torque-meter accuracy class, Cl. 13.1.3 torque-speed meter method: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2008
- 《电动汽车用驱动电机系统》Drive motor systems for electric vehicles, GB/T 18488-2024, Cl. 5.2.4/5.2.5 peak torque and peak power, 5.2.8 control accuracy, 6.3.1.5 shaft-end rigid connection, 6.3.2.2 pick-and-hold, 6.3.3 30-minute continuous torque, 6.3.4 power conversion, 6.3.5 peak torque: State Administration for Market Regulation, Standardization Administration of China, 2024
- 《三相异步电动机试验方法》Test procedures for three-phase induction motors, GB/T 1032-2023, load test: State Administration for Market Regulation, Standardization Administration of China, 2023
- 《旋转电机 第1部分：额定值和性能》Rotating electrical machines – Part 1: Rating and performance, IEC 60034-1:2017: International Electrotechnical Commission, 2017
