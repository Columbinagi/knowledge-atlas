## 828. Matching with the Inverter

- id: `inverter-matching`
- 主题: `t8`

### 你可能会说

> Who yields between the motor and the inverter? When voltage runs short, do we change the inverter or the motor?

### 是什么
Motor and inverter are partners: the bus voltage frames the back-EMF ceiling, the inverter current frames the winding current, and inductance matches ripple against control bandwidth; the motor side's job is to write the "voltage-current demand" into the spec and keep turns as the matching handle. Why it exists: a best-in-class motor and a best-in-class inverter still do not bolt together — the two budgets must first be aligned into one shared voltage-current window.

### 别名
Motor-controller matching、Voltage-current window、Inverter adaptation、Drive matching

### 正文分点
#### Voltage matching: the available voltage is a window
Unify the basis first: a three-phase two-level inverter in the SVPWM linear region delivers a phase-voltage peak of about V_bus/√3 ≈ 0.577×V_bus; overmodulation adds a little (roughly 0.6–0.63, set by control strategy and bus fluctuation), but the motor side checks matching against the conservative value — overmodulation headroom is not design margin (see [[voltage-equation-and-emf-limit|Voltage Equation and the EMF Limit]]).
On the demand side, work with the resultant voltage at high speed: |V| ≈ √[(E + R·I_q)² + (ω_e·L·I_q)²], with E = Ke×n. Keep the Ke basis consistent: this card uses phase-voltage peak per r/min; never mix it with line-voltage RMS when cross-checking a controller or a test report.
Worked example (350 V platform): V_avail = 350×0.577 = 202 V; n_max = 12000 r/min, pole pairs p = 4 → f = p·n/60 = 800 Hz, ω_e = 2πf = 5027 rad/s; Ke = 0.011 V/(r/min) → E = 132 V; high-speed continuous current 150 A, R = 0.02 Ω, L = 0.15 mH → IR = 3.0 V, ω_e·L·I = 5027×1.5×10⁻⁴×150 = 113.1 V; resultant |V| = √(135² + 113.1²) = 176.1 V; margin 202 − 176.1 = 25.9 V, i.e. 12.8%, inside the usual 10–20% design margin (typical, per company practice) → pass.
Raise the same motor to Ke = 0.016 (more turns, less current per torque): E = 192 V, everything else unchanged → |V| = √(195² + 113.1²) = 225.4 V > 202 V; voltage hits the wall first at high speed — the direct price of "more turns saves current, fewer turns saves voltage".
Base speed follows: n_b ≈ V_avail/Ke = 202/0.011 = 18364 r/min ≈ 1.53×n_max, so no field weakening is needed below 12000 r/min; with Ke = 0.016, n_b ≈ 12625 r/min ≈ 1.05×n_max and field weakening starts early. Keeping base speed at 1.15–1.25× top speed (typical, per platform and duty) is the first criterion for the turns choice.

#### Current matching: check peak and duration together
Peak current is only half the condition; the other half is overload duration. An inverter rated 300 A/60 s against a motor peak of 250 A for 30 s gives an amplitude margin of 300/250 = 1.2 (20%) and a duration margin of 2× → pass; if that 300 A is allowed for only 10 s, duration hits the wall first and 30 s of peak torque is simply unavailable — the matching table must pair current with duration, never compare amplitude alone.
Which budget hits the wall first switches with speed: at low speed voltage is loose and current binds; at high speed the inductive drop squeezes the usable current and voltage binds. Invert the voltage equation: on the 350 V platform with Ke = 0.011, 12000 r/min, R = 0.02 Ω, L = 0.15 mH, the current that still satisfies |V| = 202 V is about 198 A — even with a 300 A inverter, the motor draws only about 198 A at top speed.
Turns are the motor side's only matching handle: KT and KE both scale with turns, so fewer turns → more current per torque and a higher voltage window; more turns → less current and a narrower voltage window (see [[kt-and-ke-constants|Torque Constant and EMF Constant]], [[turns-and-wire-sizing|Turns and Wire Sizing]]). Keep a 10–20% peak-current margin (typical) and set peak duration by whichever is shorter, inverter or motor.

#### Inductance and ripple: the third coordinate, and part of the voltage budget
Engineering approximation: for a three-phase two-level inverter in the SVPWM linear region, phase-current ripple peak-to-peak ΔI_pp ≈ V_dc/(6·L·f_sw) (an approximation; the exact value varies with modulation index and operating point).
Worked example: V_dc = 350 V, L = 0.15 mH, f_sw = 10 kHz → ΔI_pp = 350/(6×1.5×10⁻⁴×10⁴) = 38.9 A; rated phase current 160 A rms (peak about 226 A) → ripple is 17.2% of rated peak, above the usual 10–15% criterion (typical, per company and controller practice) → fail.
Raise f_sw to 20 kHz on the same motor (SiC devices or a higher switching frequency): ΔI_pp = 19.4 A, 8.6% → pass; the price is switching loss, controller cost, and cooling (inverter side, part 4).
Conversely, raise the inductance: L = 0.3 mH cuts 10 kHz ripple to 19.4 A (8.6%), but ω_e·L·I rises from 113.1 V to 226.2 V and the high-speed voltage budget no longer fits — inductance is a seesaw between ripple and voltage budget, not "the more the better" (see [[reactance-and-impedance|Reactance and Impedance]]).

#### Field weakening and the high-speed region: the price of a software remedy
When E plus the impedance drop already exceeds V_avail, the only fix without new hardware is field weakening: inject negative d-axis current to suppress the back-EMF and pull the resultant voltage back into the window. Field-weakening current produces no torque, copper loss grows as R(I_d² + I_q²), and high-speed efficiency drops; deep weakening is also clamped by two ceilings — the characteristic current ψ/L (beyond which the voltage becomes genuinely controllable) and the inverter current capability — while high temperature plus the demagnetizing field raises the risk of permanent-magnet demagnetization.
So the order is: turns first (free handle), then bus voltage (system level), and field weakening last (paid handle). Weakening capability belongs in the spec as "continuous current in the high-speed region"; it must not be discovered on the test bench.

#### Interface and boundary
Position-feedback type (encoder / resolver / sensorless) and parameter-identification needs are written into the spec stage (see [[position-sensing-and-synchronism|Position Sensing and Synchronism]]); the controller needs at least these parameters from the motor side: Ke/KT, Ld/Lq, phase resistance R, pole pairs, back-EMF waveform, insulation class, cooling method, and position-sensor interface.
Check the voltage window against the maximum bus voltage, not the nominal one: braking regeneration and light load raise the bus, so match against "maximum bus voltage × conservative modulation utilization", otherwise regeneration overvoltage comes first. Control algorithms, inverter topology and software belong to part 4 — this atlas stops at "what interface the motor side provides and how the two budgets are checked".

Boundary: this card covers only motor-inverter matching; the EMF ceiling belongs to [[voltage-equation-and-emf-limit]], inverter topology and control to t4.

#### Common variants (typology)
There are four ways out when "voltage is short", with very different prices:
- Raise the bus voltage (400 V → 800 V platform, or a boost DCDC): the most complete window, improving both high speed and regeneration; the price is system-level — device ratings, insulation distances, safety requirements, and cost all move up a tier.
- Cut turns (lower KE): the free motor-side handle, a winding change; the price is more current per torque, chaining into wire gauge, inverter current capability, copper loss, and temperature rise.
- Use a higher-current inverter: current capability goes up, but the voltage window is unchanged, so high speed still hits the voltage wall — this only fixes the low-speed region.
- Field weakening: software, no hardware change; the price is copper loss, efficiency, demagnetization risk, and high-speed control difficulty.
Two platform dimensions of comparison: low-voltage high-current (e.g. 48 V/400 V) versus high-voltage low-current (800 V) — the former has a tight current budget, the latter more voltage headroom but higher insulation cost; SiC versus IGBT — a higher switching frequency means less ripple and lower loss, at higher device and driver cost. Real schemes are usually "platform fixed + turns trimmed + field weakening as the backstop".

#### Failure modes and field criteria
- Back-EMF above available voltage: torque falls off at high speed and speed is capped; during braking or regeneration the back-EMF exceeds the bus → DC-bus overvoltage (voltage hits the protection threshold, overvoltage protection trips, bus-capacitor life drops). Criterion: measured back-EMF and maximum bus voltage against V_avail.
- Current capability short: peak torque is not reached (weak acceleration or hill climb), overcurrent protection trips first, the inverter derates; criterion: peak current versus duration against the inverter capability table, not amplitude alone.
- Ripple too large: current harmonics, extra copper loss, higher temperature rise, higher dB(A) noise, larger current-sampling error; criterion: ΔI_pp above 10–15% of rated peak (typical), or temperature rise above the GB/T 755-2025 limits.
- Deep weakening or demagnetization: low high-speed efficiency, high temperature, a drop in the re-measured back-EMF (KE falls), and in the worst case loss of synchronism; criterion: high-speed efficiency and temperature rise, plus back-EMF re-measurement after demagnetization.
- The inductance/voltage seesaw left uncalculated: ripple is fine at low speed but voltage is short at high speed (or the reverse), and it only shows on the test bench — this is exactly what the matching table should catch, so do not leave it to the prototype.

#### How to use the standard clauses
- GB/T 18488-2024 Electric propulsion motor systems for electric vehicles: system-level technical requirements and test methods — voltage, current, efficiency, and temperature-rise matching metrics are accepted within its framework (specific items and limits per the standard text).
- GB/T 755-2025 Rotating electrical machines — Rating and performance: rating, performance, and temperature-rise criteria; continuous and peak temperature-rise ceilings depend on the insulation class (graded by GB/T 11021-2014), with specific limits per the standard text.
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors: the measurement basis for Ke, KT, efficiency, and temperature rise; applicable by reference to inverter-fed synchronous motors, specific clauses per the standard text.
- GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft centre heights 56 mm and above — measurement, evaluation and limits: vibration caused by ripple and harmonics is measured and evaluated by its methods (specific clauses for inverter-fed machines per the standard text).
- Common misuse: treating overmodulation as design margin, mixing phase-voltage peak with line-voltage RMS, checking only current amplitude and not overload duration, and taking "more inductance is better" as a conclusion.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve chart (one view type: curve): voltage versus speed, back-EMF rises linearly with speed, and at top speed the resultant voltage of 176 V stays below the available 202 V, leaving about 12.8% margin (schematic)">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="60" y1="180" x2="370" y2="180" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="60" y1="180" x2="60" y2="40" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="60" y1="66.9" x2="370" y2="66.9" stroke="var(--green)" stroke-width="1.6" stroke-dasharray="6 4"/>
    <line x1="60" y1="180" x2="370" y2="93.8" stroke="var(--brand)" stroke-width="2.2"/>
    <line x1="326" y1="106.1" x2="326" y2="81.4" stroke="var(--orange)" stroke-width="2.4"/>
    <line x1="326" y1="81.4" x2="326" y2="180" stroke="var(--gray-4)" stroke-width="0.9" stroke-dasharray="3 3"/>
    <circle cx="326" cy="81.4" r="3" fill="var(--orange)"/>
    <text x="368" y="58" text-anchor="end" fill="var(--green)">Available 202 V</text>
    <line x1="155" y1="116" x2="200" y2="141" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="150" y="112" text-anchor="end" fill="var(--text)">Back-EMF E</text>
    <line x1="334" y1="96" x2="327.5" y2="81.8" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="334" y="100" fill="var(--text)">176 V</text>
    <text x="368" y="196" text-anchor="end" font-size="12" fill="var(--text-2)">Speed r/min</text>
    <text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">176 V vs 202 V: 12.8% margin (schem.)</text>
  </g>
</svg>
```

### 一句话
Two budgets to match: enough voltage, enough current.

### 使用场景
**什么时候用**
- Linking the voltage platform with the turns scheme
- Reviewing high-speed proposals for "does the voltage window survive"
- Tracing "weak at high speed / overcurrent alarms" back to the matching layer

**什么时候不用**
- EMF mechanics — see [[voltage-equation-and-emf-limit|Voltage Equation and the EMF Limit]]
- Inverter topology and control — part 4's domain
- Reducer-side matching — see [[reducer-matching|Matching with the Reducer]]

### 主线位置
当前: 4
标题: Learn the design
说明: The first system interface: motor and inverter share the voltage and current budgets

1. Check the voltage window —— EMF + drop ≤ available voltage
2. Check current capability —— peak current ≤ inverter limit
3. Check inductance ripple —— linked with slots and winding style
4. Fix the feedback interface —— sensor scheme into the spec

### 容易混淆
- vs **Field weakening**：weakening is the software remedy when voltage is short (paying copper loss for speed); when matching is short, try turns (free handle) before weakening (paid handle).
- vs **Modulation utilization**：available voltage = bus voltage × utilization — utilization is the control strategy's choice; the motor side checks against a conservative value.
- vs **Control algorithms**：FOC, MTPA and friends belong to part 4; here only the parameter interface (KT, inductance, EMF) matters.

### 选择题
Bus voltage unchanged; the same motor should reach higher speed. The most direct motor-side lever?
- A. Add turns
- B. Cut turns (lower KE) and accept larger current
- C. Thicken wire without changing turns
- D. Use a bigger frame
答案: B
解析: Top speed is capped by the EMF limit: fewer turns lower KE and raise the speed window, at the cost of more current for the same torque — current then chains into gauge and inverter capability. A is backwards, C does not touch voltage, D is irrelevant.

### 接下来学什么
- [[reducer-matching]] —— the other system interface: the reducer
- [[turns-and-wire-sizing]] —— how the turns handle turns

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed Permanent Magnet Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 18488.1-2015 Electric Propulsion Motor Systems for Electric Vehicles — Part 1: Technical Specifications: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015
- GB/T 18488-2024 Electric Propulsion Motor Systems for Electric Vehicles: State Administration for Market Regulation / Standardization Administration of China, 2024 (published and implemented 2024-05-28)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: State Administration for Market Regulation / Standardization Administration of China, 2025 (published 2025-08-01, implemented 2026-02-01; identical to IEC 60034-1:2022, superseding GB/T 755-2019)
- GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2008 (published 2008-12-31, implemented 2009-11-01)
- GB/T 10068-2020 Mechanical Vibration of Rotating Electrical Machines with Shaft Centre Heights 56 mm and Above — Measurement, Evaluation and Limits: State Administration for Market Regulation / Standardization Administration of China, 2020
- GB/T 11021-2014 Electrical Insulation — Thermal Evaluation and Designation: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2014
