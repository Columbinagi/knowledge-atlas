## 912. Temperature Rise Test

- id: `temperature-rise-test`
- 主题: `t9`

### 你可能会说

> "Run to thermal equilibrium and measure resistance" gives the temperature rise? How is stability actually judged?

### 是什么
The temperature rise test runs the motor at rated duty to thermal equilibrium and back-derives the mean winding temperature by the resistance method: rise = hot temperature − ambient, judged against the insulation class limit — the measured backing of overload capability and the life account (the design-side counterpart is [[thermal-check-design|Thermal Check]]).

### 别名
Heating test、Thermal equilibrium test、Rise measurement、Heat run

### 正文分点
#### What is measured: three numbers, one record
The output of a rise test is not a single temperature but three mutually explanatory quantities: (1) the winding rise at rated duty (hot mean temperature minus coolant temperature), back-derived by the resistance method; (2) the thermal time constant (time to reach 63.2% of the final rise), estimated from the rise curve; (3) the coolant temperature plus flow/air speed, the boundary conditions for conversion and repeatability. Reporting a rise without the coolant temperature makes the result irreproducible on another rig or in another season — the commonest gap in test reports.

#### How it runs: wiring, duty and sampling
Start cold: soak the motor indoors until the winding-coolant temperature difference is no more than 2 K (GB/T 22669-2008 has a pre-test condition, with the exact value per the standard text), measure the cold resistance R1 by the DC method (the procedure is in [[winding-resistance-measurement|Winding Resistance Measurement]]), and record the winding temperature T1. Couple the motor to a loading machine or dynamometer and run at rated voltage, rated frequency and rated load; supply harmonics and phase unbalance are controlled per the supply requirements of GB/T 1032-2023.
During the run, measure hot resistance at fixed intervals (half-hour level is common practice) while recording input power, output torque/power and coolant temperature. Thermal stability means the rise no longer changes at more than 2 K/h (definition in IEC 60034-1 and the identical GB/T 755-2025) — it is a rate criterion, not "enough hours".
After equilibrium, shut down and take the first hot-resistance reading as soon as possible: winding temperature decays quickly, and a late reading understates the rise. If the first point is missed, the standard allows exponential extrapolation back to the instant of shutdown from several post-shutdown points, but extrapolation carries error and must be stated in the report.

#### The resistance method: 235 and mean temperature
Copper winding resistance is nearly linear with temperature: R2/R1 = (235+T2)/(235+T1), where 235 is the copper reference (the copper-winding formula used by GB/T 755-2025 and IEC 60034-1); solve for T2 from the hot resistance R2, then subtract the coolant temperature to get the rise. Aluminium windings use the other reference the standard specifies — never apply copper's 235 to them.
The resistance method gives the mean temperature of the whole phase winding; hot spots run higher. Insulation life is set by the hot spot, so the standard adopts an engineering footing of "mean-rise limit plus design margin" rather than measuring the hot spot directly. For hot spots use embedded temperature detectors or infrared; the two have different criteria and cannot substitute for each other.

#### What is judged: two rulers and boundary conditions
The first ruler is the insulation class: at a coolant temperature not exceeding 40 °C and altitude not exceeding 1000 m, the resistance-method winding-rise limits are 80 K for class B, 105 K for class F and 125 K for class H (GB/T 755-2025; class grading per GB/T 11021-2014). Above 40 °C coolant or 1000 m altitude the limits are corrected per the standard — do not judge with the 40 °C table directly.
The second ruler is the magnet: NdFeB grades have a working-temperature ceiling, and exceeding it during the rise test causes irreversible demagnetization, seen as lower torque and back-EMF at the same current (the ceiling belongs to [[temperature-effects-on-magnets]]). Both rulers must be measured: a winding within limit while the magnets are demagnetized is the "passing but failed" case most easily missed on drive-motor rise tests.
Drive motors for electric vehicles are tested for temperature rise and cooling per GB/T 18488-2024 Drive motor system for electric vehicles; limits and coolant temperature follow that standard and the product specification, with exact values per the standard text and the agreement.

#### Common variants (typology)
- Direct loading: the motor runs against a real load to equilibrium — closest to reality with the hardest criterion; the price is a dynamometer or loading machine, power consumption and long duration, hard for large machines.
- Back-to-back regenerative loading: two machines coupled on one shaft, one motoring and one generating, with energy fed back to the grid; suits high power and long runs; the price is complex wiring and control, and the loss split between the two machines must be accounted for.
- Equivalent loading (including short-circuit rise): short-circuit, reversed-connection or special wiring simulates the rated losses without a true full load; the price is a loss distribution that differs from the real duty, so conversion per the standard is mandatory — readings cannot be judged directly.
- Type test vs routine test: the type test runs the full thermal equilibrium and curve; the routine test only checks cold resistance and a short energization, without repeating the heat run — treating routine data as a type-test conclusion is the commonest footing mix-up.

#### Failure modes and field criteria
- Rise over limit (plateau above the limit): the equilibrium plateau will not stay under the limit; three mechanism families — excessive copper loss (turns, wire gauge, contact resistance), excessive iron loss (steel grade, burrs on laminations), or insufficient cooling (blocked air path, fan fitted backwards, low water flow). The evidence is input power against rise: high input with high rise points to losses; normal input with high rise points to cooling. Reproduce by running rated duty to the plateau; correct according to the evidence, not by rewinding first.
- Rise never settles: no plateau, still climbing faster than 2 K/h — usually the coolant temperature is drifting (season, heat sources in the bay) or the load is not held, not an unusually large time constant. The criterion is the ambient curve recorded alongside: if ambient is climbing, the rise may not be.
- Hot resistance taken late: the reading is low and the rise looks good, yet it is always a few K below sister units; the criteria are the decay rate between the first and later points and the extrapolation residual; fix by measuring at shutdown or by automatic sampling.
- Phase-to-phase rise imbalance: one phase runs clearly hotter, with a larger cold resistance in that phase (three-phase resistance imbalance is usually required within 2%, a typical criterion that follows the product specification); points to joint contact resistance, turn-to-turn short or uneven ventilation — not a faulty meter.
- Local hot spot: the mean rise passes while embedded detectors or infrared find a local overtemperature; the criterion is a hot-spot-to-mean difference beyond design expectation. The resistance method cannot find this by itself; it must be supplemented.
- Magnet demagnetization: after the test, cool down and re-measure back-EMF; if it is lower than before the test beyond the product specification (5% order is a common criterion, typical value), the demagnetization is irreversible. The symptom is "rise passes but torque is gone"; reproduce by re-measuring back-EMF cold and ruling out measurement error first.

#### How to use the standard clauses
GB/T 755-2025 governs ratings, rise limits and the thermal-stability definition (the ruler for pass/fail); GB/T 1032-2023 governs how asynchronous motors are tested (wiring, supply, heat-test steps); GB/T 22669-2008 governs the heat test and cold conditions of PM synchronous machines; GB/T 18488-2024 governs the rise and cooling tests of vehicle drive-motor systems; GB/T 11021-2014 governs how insulation classes are graded. Judging a PM motor with GB/T 1032, or applying GB/T 755 limits directly to an agreed drive-motor duty, is a footing error.

Boundary: this card covers only the rise-test procedure, the resistance-method reading and the failure criteria; the origin of insulation-class limits belongs to [[insulation-class]], the magnet ceiling to [[temperature-effects-on-magnets]], cooling codes to [[ic-cooling-codes]], and the use of the thermal time constant for overload settings to [[rated-point-and-overload]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Temperature rise curve: winding temperature starts at ambient, climbs and flattens to a plateau; the plateau passes only if it sits below the orange class limit line, and rise equals hot temperature minus ambient">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="50" y1="34" x2="50" y2="172" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="50" y1="172" x2="372" y2="172" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M50 34 l-4 8 h8 Z" fill="var(--gray-4)"/>
    <path d="M372 172 l-8 -4 v8 Z" fill="var(--gray-4)"/>
    <text x="50" y="26" text-anchor="middle" fill="var(--text-2)">Temp.</text>
    <text x="362" y="190" text-anchor="middle" fill="var(--text-2)">Time</text>
    <text x="240" y="28" text-anchor="middle" font-size="12" fill="var(--text-2)">Rise = hot temp − ambient</text>
    <line x1="50" y1="152" x2="360" y2="152" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="5 4"/>
    <text x="300" y="164" text-anchor="middle" fill="var(--text-2)">Ambient</text>
    <line x1="300" y1="158" x2="300" y2="152" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="50" y1="58" x2="372" y2="58" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="6 4"/>
    <text x="140" y="48" text-anchor="middle" fill="var(--orange)">Limit</text>
    <line x1="140" y1="52" x2="140" y2="58" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M50 152 C 100 100 160 76 240 72 C 300 70 340 70 360 70" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <text x="300" y="92" text-anchor="middle" fill="var(--brand)">Plateau</text>
    <line x1="300" y1="88" x2="300" y2="73" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
Temperature settles on a plateau; only a plateau under the limit passes.

### 使用场景
**什么时候用**
- Type-test verification of rated-point thermal capability
- Measuring the time constant before setting overload clauses
- Reproducing "alarms after long running" thermal behavior

**什么时候不用**
- Routine consistency — a quick resistance check suffices
- Magnet spot temperature — IR or contact probes are more direct
- The cooling system — see [[ic-cooling-codes|IC Cooling Codes]]

### 主线位置
当前: 5
标题: Verify on the ground
说明: The measured arbitration of heat: mean temperature against two rulers

1. Run rated —— continuously to equilibrium
2. Derive from resistance —— with the cold baseline
3. Judge on both rulers —— insulation and magnets
4. Record the rise curve —— time constant as a bonus

### 容易混淆
- vs **Rise vs ambient**：the criterion is the rise (relative), and the report carries both — an absolute temperature alone is unreadable.
- vs **Hot spot vs mean**：the resistance method gives the mean; hot spots rely on distribution design — mean within limit ≠ spot within limit, but this is the standard's engineering footing.
- vs **Thermal camera**：IR reads surface distribution (finding hot spots); resistance reads winding mean — complementary, not interchangeable.

### 选择题
In the rise test, "thermal stability" is judged by?
- A. A fixed number of running hours
- B. Consecutive resistance (or temperature) readings changing less than the standard threshold
- C. The frame no longer feeling hot
- D. A steady current reading
答案: B
解析: Thermal stability means "the rate of temperature change is small enough" — defined by a threshold on consecutive measurements; a fixed duration varies with size, and hand feel or current stability are not temperature criteria.

### 接下来学什么
- [[insulation-class]] —— where the judging ruler comes from
- [[temperature-effects-on-magnets]] —— the details of the magnet ruler

### 来源
- 《旋转电机 定额与性能》Rotating electrical machines – Rating and performance, GB/T 755-2025 (replaces GB/T 755-2019): State Administration for Market Regulation, Standardization Administration of China, 2025 (resistance-method rise limits 80 K class B, 105 K class F, 125 K class H; thermal equilibrium defined by a 2 K/h gradient; identical adoption of IEC 60034-1)
- 《旋转电机 第1部分：额定值和性能》Rotating electrical machines – Part 1: Rating and performance, IEC 60034-1:2017: International Electrotechnical Commission, 2017 (copper-winding resistance formula referenced to 235)
- 《三相异步电动机试验方法》Test methods for three-phase asynchronous motors, GB/T 1032-2023: State Administration for Market Regulation, Standardization Administration of China, 2023 (heat test, DC resistance measurement, vibration and noise measurement)
- 《三相永磁同步电动机试验方法》Test procedures for three-phase permanent magnet synchronous machines, GB/T 22669-2008: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2008 (heat test and cold conditions; winding-coolant difference no more than 2 K before the test)
- 《电动汽车用驱动电机系统》Drive motor system for electric vehicles, GB/T 18488-2024: State Administration for Market Regulation, Standardization Administration of China, 2024 (temperature-rise and cooling tests of drive-motor systems; exact limits per the standard text and the product specification)
- 《电气绝缘 耐热性和表示方法》Electrical insulation – Thermal endurance and designation, GB/T 11021-2014: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2014 (basis for grading insulation classes B/F/H)
