## 334. PMSM Loss Overview

- id: `pmsm-loss-overview`
- 主题: `t3`

### 你可能会说

> The electrical power going in and the mechanical power coming out never match. Where does the difference go — and why is the machine especially thirsty at low speed and high torque, yet still not frugal at high speed and light load?

### 是什么
Start with a bench measurement: run the machine at a steady load and read input electrical power and output shaft power together. The difference does not vanish; it all becomes heat — the winding is hottest, the core next, and the bearings and air carry some away. Split that heat by where it is born into four families — copper, iron, mechanical and stray — and you have the loss overview. The shares are not constants; they move with speed and load, which is exactly why the efficiency map has a shape.

Loss power is written P_loss (input minus output, in watts, W). It is not temperature: the same loss gives a smaller rise when cooling is better.

### 别名
Loss composition、The four loss families、Loss allocation、Loss breakdown

### 正文分点

#### First, see where the heat comes from
Run at load for half an hour, then read three temperatures: the winding is hottest, the stator core next, the frame and bearing seats after that. Heat does not appear from nothing: input electrical power minus shaft mechanical power is the loss. It is generated in each place first, then carried away by conduction, convection and the cooling medium.

First build a ledger that closes: for a machine rated 21.6 kW at 6800 r/min, if the input electrical power is 22.96 kW and the shaft output 21.60 kW, then P_loss = 1.36 kW and η = 21.60/22.96 ≈ 94.1%. That 1.36 kW is not a margin — it is the heat flow the thermal design must remove entirely: one share for winding copper, one for the core, one for bearings and air, one for stray loss.

#### Where each family is born
Copper loss is in the stator winding, where current crosses resistance, and follows 3I²R (I is the phase current RMS, R the per-phase resistance). Iron loss is in the stator core, where the rotating field flips the domains (hysteresis, growing with frequency to the first power) and eddy currents circulate in the laminations (growing with frequency squared); engineering writes it as P_fe = k_h·f·B^α + k_e·f²·B². Mechanical loss is in the bearings and the air path, from friction and windage, growing roughly with speed squared. Stray loss is the remainder that will not fit the first three — leakage, slot harmonics, magnet eddies. A PMSM rotor has no winding, so there is no "rotor copper loss" in the four — that is the first structural difference from an induction machine's efficiency ledger.

#### Worked example: the loss budget of a 21.6 kW machine
Take the same machine (R=0.02 Ω per phase, rated phase current 100 A, 4 pole pairs). The table below is an estimate for the rated point at 6800 r/min; the iron-loss figure per unit mass and the mechanical share are typical values and vary with the steel grade, the cooling method and the manufacturer:

| Loss item | Born in | Estimate (kW) | Share of loss | How it moves with duty |
|---|---|---|---|---|
| Copper | stator winding | 0.60 | 44% | 3I²R, with current squared |
| Iron | stator core | 0.50 | 37% | with frequency and flux density, between f^1 and f^2 |
| Mechanical | bearings + air path | 0.15 | 11% | roughly with speed squared |
| Stray | leakage, slot harmonics, magnet eddies | 0.11 | 8% | with load and frequency, least certain to measure |

Copper check: 3×100²×0.02 = 0.6 kW. The stray row uses 0.5% of input power as a rough engineering estimate (a common approximation; the exact convention is as stated in the test standard used): 22.96×0.5% ≈ 0.11 kW. The four rows add to 1.36 kW, matching input minus output — the ledger closes, so no item is double-counted or missing.

Change the duty and the same ledger answers differently:

| Duty | Output (kW) | Copper (kW) | Iron (kW) | Mechanical (kW) | Stray (kW) | Efficiency |
|---|---|---|---|---|---|---|
| 3000 r/min, 30.3 N·m | 9.5 | 0.60 | 0.30 | 0.08 | 0.05 | 90.2% |
| 6800 r/min, 30.3 N·m | 21.6 | 0.60 | 0.50 | 0.15 | 0.11 | 94.1% |
| 10000 r/min, 20.6 N·m | 21.6 | 0.48 | 0.80 | 0.30 | 0.11 | 92.7% |

At 10000 r/min the copper loss is actually smaller: that point is already in the weakening region, the quadrature current is only about 68 A, but the weakening component keeps the total current near 90 A, so 3I²R ≈ 0.48 kW. Iron loss grows to 0.80 kW with frequency and mechanical loss to 0.30 kW, pulling efficiency back from 94.1% to 92.7%. The numbers are estimates, but the trend is real: high speed and light load is not frugal — copper is saved, iron and windage are paid.

#### Duty decides who leads
At low speed and high torque the current is large and copper loss, rising with current squared, leads. At high speed and light load the electrical frequency is high and iron loss, rising with frequency, overtakes copper. Near rated duty the two weigh in together. Read the crossover from the table: at 3000 r/min copper 0.60 kW against iron 0.30 kW, a factor of two; at 6800 r/min 0.60 against 0.50; at 10000 r/min 0.48 against 0.80, iron has overtaken. The shares therefore move with the operating point — that is why the efficiency map is not a flat line. The full power-flow route is in [[power-flow-in-motor|Power Flow in a Motor]].

#### From loss to temperature rise
Loss is power (W), temperature rise is temperature (K), and the two are separated by thermal resistance: ΔT ≈ P_loss × R_th, where R_th is the equivalent thermal resistance in K/W — how many kelvin of rise per watt of loss — set by cooling area, medium and flow rate. If the machine above has an overall R_th near 0.06 K/W, 1.36 kW gives about 82 K rise; switch the cooling from air to liquid and lower R_th to 0.03 K/W, and the same loss yields about 41 K. That is why a datasheet's continuous torque line always names its cooling condition — change the cooling and the sustainable loss budget changes.

Temperature-rise limits and insulation classes belong to t8 (see [[thermal-check-design|Thermal Check]]); this card hands over only the "loss → heat flow" half-step.

#### Where this account stops
This card splits the body's four families only. Switching and conduction loss in the drive belong to part 4; loss becoming temperature rise and then insulation life is t8; measured efficiency is t9. How the loss budget enters design is [[loss-efficiency-design|Loss and Efficiency Design]].

#### Common variants (typology)
Different machine types structure the loss ledger differently, and the same four families must be redistributed per type (typical values are engineering experience and shift with the design):

| Machine type | Rotor-side loss | Iron-loss character | Mechanical | Typical leader |
|---|---|---|---|---|
| SPM (surface-mounted) | no rotor copper, small magnet eddies | mostly stator iron | normal | copper at low speed, iron at high speed |
| IPM (interior) | no rotor copper; harmonics reach the rotor, slightly more magnet eddy | rotor iron and eddy more visible in the weakening region | normal | iron + eddy at high weakening speed |
| Induction machine | rotor copper (set by slip) | stator + rotor iron | normal | slip loss grows with load |
| High-speed / direct drive | no rotor copper | high-speed: iron share high; direct drive: many poles, low frequency | windage significant at high speed | high speed: iron + windage; direct drive: copper |

Why the comparison matters: when a datasheet says "97% efficiency", first ask which type it is and at which duty point. A direct-drive machine can be very efficient at the low-speed end, while a high-speed machine is efficient at its rated point but dragged down by windage and iron loss at light load — comparing peak efficiencies across types compares different ledgers.

#### Failure modes and field criteria
The loss ledger is the baseline; when the field disagrees, localize by family:

1. Copper anomaly (inter-turn short, contact resistance at terminals). Symptom: more current at the same torque, local overheating, lower efficiency. Criterion: phase-current imbalance above 5%, or per-phase resistance deviation above 5% measured at standstill; a current 10% above baseline at the same duty opens the investigation.
2. Iron anomaly (damaged lamination insulation, loose stacking, magnet eddies). Symptom: higher no-load loss, higher temperature rise at the same speed. Criterion: no-load loss more than 10% above baseline; at high speed, abnormal magnet temperature and local distortion of the back-EMF waveform point to magnet eddy currents.
3. Mechanical anomaly (bearing wear, lubrication failure). Symptom: rising vibration and noise, abnormal bearing-seat temperature. Criterion: vibration severity above the limits — GB/T 10068-2020 *Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity* gives class-based limits by frame size, with the exact values as stated in the standard text; also watch the bearing-temperature trend rather than a single reading.
4. The ledger will not reconcile (efficiency more than 2 percentage points below the datasheet). Check two things first: whether the cooling matches the datasheet (air flow, water temperature, flow rate) and whether the test convention matches (inverter-fed machines follow the specific method of GB/T 32877-2022, not the line-frequency method). Only then suspect the machine itself.

#### Standards and test cross-check
- GB/T 22669-2008 *Test methods for three-phase permanent magnet synchronous motors*: the basis for PMSM efficiency and loss tests, including the loss-summation method; it applies to line-start PM synchronous motors and may be referenced for inverter-fed machines, with the exact test items and scope as stated in the standard text.
- GB/T 32877-2022 *Specific test methods for determining losses and efficiency of converter-fed AC motors*: when the machine is inverter-fed, losses and efficiency follow this method, not the line-frequency convention.
- GB/T 755-2025 *Rotating electrical machines — Rating and performance*: the performance baseline for rating, efficiency and temperature rise; datasheet efficiency must be aligned with its duty and cooling definitions.
- GB/T 1029-2021 *Test methods for three-phase synchronous machines*: it applies to synchronous machines with DC field windings; a PMSM has no field winding, so do not use it as the type-test basis — check the scope before choosing a standard.
- IEC 60034-2-1:2014 *Rotating electrical machines — Part 2-1: Standard methods for determining losses and efficiency from tests*: the international convention, used when reconciling against Chinese-standard figures.
- GB/T 10068-2020 *Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity*: the vibration criterion for mechanical-loss anomalies.

#### Where the "four ledgers" picture fails
Four ledgers look like a household budget, each entry kept on its own; loss does not work that way. Temperature changes resistance (copper loss rises with temperature), saturation changes iron loss, magnet eddies shift with temperature, and stray loss is by definition "the remainder that will not fit the first three" — change the standard's convention and its boundary moves. The four families are a bookkeeping convention, not four independent physical channels.

Boundary: this card splits only the body's four loss families and how they move with duty; single-family detail is in [[copper-loss|Copper Loss]] and [[iron-loss-in-pmsm|Iron Loss in PMSM]], switching and conduction loss in the drive belongs to part 4, loss turning into temperature rise and insulation life to t8, and measured efficiency and the efficiency map to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Power-flow diagram: input electrical power P1 runs along the main line to the right, the four loss families (copper, iron, mechanical, stray) branch downward from it, and the remainder leaves as shaft output power P2">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <line x1="24" y1="70" x2="366" y2="70" stroke="var(--brand)" stroke-width="3"/>
  <polygon points="366,70 354,64 354,76" fill="var(--brand)"/>
  <text x="24" y="52" font-size="13" fill="var(--text-2)">input P1 22.96 kW</text>
  <text x="376" y="52" text-anchor="end" font-size="13" fill="var(--text-2)">output P2 21.60 kW</text>
  <line x1="90" y1="72" x2="90" y2="104" stroke="var(--gray-4)" stroke-width="1.2"/>
  <polygon points="90,108 84,98 96,98" fill="var(--gray-4)"/>
  <line x1="165" y1="72" x2="165" y2="104" stroke="var(--gray-4)" stroke-width="1.2"/>
  <polygon points="165,108 159,98 171,98" fill="var(--gray-4)"/>
  <line x1="240" y1="72" x2="240" y2="104" stroke="var(--gray-4)" stroke-width="1.2"/>
  <polygon points="240,108 234,98 246,98" fill="var(--gray-4)"/>
  <line x1="315" y1="72" x2="315" y2="104" stroke="var(--gray-4)" stroke-width="1.2"/>
  <polygon points="315,108 309,98 321,98" fill="var(--gray-4)"/>
  <text x="90" y="134" text-anchor="middle" fill="var(--brand)">copper 0.60</text>
  <text x="165" y="134" text-anchor="middle" fill="var(--orange)">iron 0.50</text>
  <text x="240" y="134" text-anchor="middle" fill="var(--green)">mech 0.15</text>
  <text x="315" y="134" text-anchor="middle" fill="var(--purple)">stray 0.11</text>
  <text x="200" y="194" text-anchor="middle" fill="var(--text-2)">kW: four families 1.36 total, 6.1% of input</text>
  </g>
</svg>
```

### 一句话
The main arrow runs from input to output; four loss families branch off downward; the numbers are rated-point estimates.

### 使用场景
**什么时候用**
- Splitting an efficiency problem into four families before digging
- Estimating thermal load for a cooling check
- Explaining where the PMSM-versus-induction efficiency gap comes from

**什么时候不用**
- Concrete efficiency numbers — t9 tests and datasheets
- Deep single-loss calculation — copper and iron have their own cards
- Drive losses — part 4

### 主线位置
当前: 2
标题: Grasp the principles
说明: The loss ledger opens: four families take their seats, and the next two cards audit each

1. Subtract —— input minus output, the difference is all heat
2. Split four ways —— copper, iron, mechanical, stray
3. Read the duty —— copper with load, iron with speed
4. Know the boundary —— body only, the drive is a separate account

### 容易混淆
- vs **Drive losses**：switching and conduction losses live in the inverter; this card counts only the body's four families.
- vs **Stray loss**：it is "the remainder that will not fit the first three", and standards scope it differently — align the convention before comparing numbers.
- vs **Rotor iron loss**：a PM rotor's field is near-static, so its iron loss is tiny; an induction machine has rotor copper loss — keep the two accounts apart.

### 选择题
A PMSM runs inefficiently at low speed and high torque. Which loss most likely dominates?
- A. Iron loss
- B. Copper loss
- C. Mechanical loss
- D. Stray loss
答案: B
解析: Low speed and high torque mean large current, so copper loss rises with current squared; at low speed the electrical frequency is low and iron loss is small. The efficiency map's dent at that corner comes from exactly this.

### 接下来学什么
- [[copper-loss]] —— the first family's itemized account
- [[iron-loss-in-pmsm]] —— the second family's speed behavior
- [[thermal-check-design]] —— turning the loss ledger into a temperature one, in t8

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 basic structure and operating principle: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed PM Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 22669-2008 *Test methods for three-phase permanent magnet synchronous motors*: efficiency and loss test items
- GB/T 32877-2022 *Specific test methods for determining losses and efficiency of converter-fed AC motors*: loss and efficiency convention for inverter-fed machines
- GB/T 755-2025 *Rotating electrical machines — Rating and performance*: performance baseline for rating, efficiency and temperature rise
- GB/T 1029-2021 *Test methods for three-phase synchronous machines*: scope comparison (a PMSM has no DC field winding)
- IEC 60034-2-1:2014 *Rotating electrical machines — Part 2-1: Standard methods for determining losses and efficiency from tests*: international loss-and-efficiency convention
- GB/T 10068-2020 *Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity*: vibration criterion for mechanical-loss anomalies
