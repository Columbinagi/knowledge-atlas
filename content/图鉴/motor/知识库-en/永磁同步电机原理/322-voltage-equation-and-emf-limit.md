## 322. Voltage Equation and the EMF Limit

- id: `voltage-equation-and-emf-limit`
- 主题: `t3`

### 你可能会说

> Where does "top speed is decided by voltage" come from, and where does the voltage budget actually go?

### 是什么

On a bench, drag a permanent-magnet motor through different speeds and measure the winding terminal voltage: it is small at low speed and grows with speed; at some point the drive can no longer push current even with the current command maxed out — not thermal protection, but too little voltage. The reason is that the terminal voltage must pay three expenses at once while the inverter's deliverable voltage has a fixed ceiling. Writing those three expenses down gives the steady-state per-phase voltage equation; with speed, it decides base speed, top speed, and why weakening becomes mandatory above base speed. The voltage relation has three forms, and picking the wrong one overestimates the base speed of a salient machine — see "Common variants".

### 别名

Voltage budget、Steady-state voltage equation、Back-EMF ceiling (EMF)、Voltage constraint

### 正文分点

#### Three expenses
The terminal voltage u, in volts (V), goes three places. First, the drop R·i across the winding resistance R, in ohms (Ω), where i is the phase current in amperes (A). Second, the reactance drop across the inductance L, in henries (H), roughly ω·L·i in steady state, where ω is the electrical angular speed in radians per second (rad/s); the higher the speed and current, the dearer this item. Third, the back-EMF E, in volts (V), induced by the magnet flux linkage ψf, in webers (Wb), as the rotor turns, and proportional to ω·ψf.

#### How base speed is defined
Add the three and set the sum exactly equal to the maximum voltage the inverter can output; the corresponding speed is base speed. At that point the voltage margin is zero: there is no room in the equation for more current. Below base speed the current is usually limited by heat (copper loss, temperature rise); above it, by voltage. This division explains why the constant-torque region sits at low speed and the constant-power region at high speed.

#### Writing the equation
In steady state, ignoring switching detail, the per-phase terminal voltage is:

u = R·i + ω·L·i + E, with E = ω·ψf

All three terms share the same dimension, volts. The equation is no new law; it just says "the voltage the supply provides is divided among resistance, inductance and back-EMF." This card adds two symbols, the terminal voltage u and the electrical angular speed ω; R, L, i, E and ψf each come with a unit and a plain-language sentence at first appearance.

#### The dq form of the phase terminal voltage
The scalar form is a quick estimate; a salient machine has to be split along the direct and quadrature axes. In steady state (ωe is the electrical angular speed, Ld and Lq the direct- and quadrature-axis inductances):

ud = R·id − ωe·Lq·iq
uq = R·iq + ωe·(ψf + Ld·id)
|u| = √(ud² + uq²) ≤ Umax

Here ud and uq are the direct- and quadrature-axis voltage components (V); id and iq the axis currents (A); Ld and Lq (H); ψf (Wb). Note the cross terms: the direct-axis voltage contains Lq·iq and the quadrature-axis voltage contains Ld·id — that is a result of the dq transformation, not a typo. A surface-mounted machine has Ld ≈ Lq, so the equation degenerates to the scalar form; an interior machine must use this set. The "EMF ceiling" is just the line ωe·ψf ≤ Umax: at no load that is the speed limit; under load the resistive and reactance drops are subtracted too, so the real base speed is always lower.

#### A worked example: the voltage budget of one machine
Example machine (all typical or calculated values): p = 4 pole pairs, ψf = 0.08 Wb, Ld = 0.10 mH, Lq = 0.25 mH, R = 0.02 Ω, iq = 200 A, id = 0, 400 V bus, Umax = 400/√3 ≈ 231 V in the SVPWM linear range.

3000 r/min: mechanical angular speed 314.2 rad/s, ωe = 4 × 314.2 = 1256.6 rad/s. ud = 0 − 1256.6 × 0.00025 × 200 ≈ −62.8 V; uq = 0.02 × 200 + 1256.6 × 0.08 = 4 + 100.5 ≈ 104.5 V; |u| = √(62.8² + 104.5²) ≈ 122 V, leaving about 109 V of margin to 231 V (calculated).
6000 r/min: ωe = 2513.3 rad/s. ud ≈ −125.7 V; uq = 4 + 201.1 ≈ 205.1 V; |u| ≈ 240.5 V, already past 231 V — at this speed, without weakening, the voltage equation has no solution and no current can be forced in.
Base speed: set |u| = 231 V with id = 0 and solve for ωe. Ignoring R, √(ψf² + (Lq·iq)²) = √(0.08² + 0.05²) = 0.0943 Wb, so ωe = 231/0.0943 ≈ 2449 rad/s and n ≈ 5847 r/min; including R·i (R·iq = 4 V) it is about 5760 r/min (calculated). Base speed is not a fixed nameplate number: it drifts with bus voltage, current magnitude and temperature (R changes with temperature).
What if the bus drops to 300 V: Umax = 300/√3 ≈ 173 V, so at the same current ωe ≈ 173/0.0943 ≈ 1836 rad/s and n ≈ 4385 r/min (calculated) — base speed falls to about 75%, in proportion to voltage. That is the quantitative version of "bus voltage sets base speed".
Turns +30%: ψf and the inductances rise with turns, back-EMF at the same speed rises proportionally, and base speed falls by roughly 1/1.3 to 77% — matching answer B.

#### What the standards assess: voltage and speed
- GB/T 755-2025《旋转电机 定额与性能》, issued 2025-08-01, effective 2026-02-01: covers ratings and performance, including tolerances on voltage and frequency deviation; the exact tolerance values are given in the standard text.
- GB/T 1029-2021《三相同步电机试验方法》, issued 2021-05-21, effective 2021-12-01: gives test methods for three-phase synchronous machines, including no-load characteristic, parameter measurement and efficiency; the EMF constant and reactances are measured to its convention, not taken straight from a calculation.
- GB/T 18488-2024《电动汽车用驱动电机系统》, issued and effective 2024-05-28: specifies technical requirements and test methods for drive motor systems, including the operating voltage range and maximum speed; the exact limits and test conditions are given in the standard text.
- The voltage budget itself is a general engineering method and has no separate national-standard clause; the three standards above govern "which voltage, which points to test, against which limits".

#### Common variants (typology)
The same voltage relation has three forms, with different accuracy and use:
| Form | Expression | What it can compute | Where it fits | Limitation |
|---|---|---|---|---|
| Scalar budget | u = R·i + ω·L·i + E | Base-speed magnitude, whether voltage suffices | Conceptual estimates, quick checks | One current only; no phase or saliency |
| αβ phasor | u = R·i + jω·L·i + E | Phase, power factor, sinusoidal steady state | Grid or sinusoidal-supply analysis | Does not split dq; large error on salient machines |
| dq form | ud = R·id − ωe·Lq·iq; uq = R·iq + ωe·(ψf + Ld·id) | Saliency, control, weakening operating point | Variable-frequency control and design accounting | Needs dq parameters and rotor angle |

The machine type sets how far you may simplify: a surface-mounted machine has Ld ≈ Lq, so the dq form collapses to the scalar one with little error; an interior machine has a saliency ratio (Lq/Ld) typically 1.5–3, so the cross terms cannot be dropped; a PM-assisted synchronous-reluctance machine has Ld ≪ Lq, the Lq·iq term dominates, and the scalar form markedly overestimates base speed. Two equivalent statements also need converting: no-load back-EMF E0 = ωe·ψf, and the common KE (in V/krpm), with E0 ≈ KE × n/1000; the conversion details belong to [[kt-ke-conversion]].

#### Failure phenomena: judging voltage saturation and loss of synchronism
Insufficient voltage is not a gentle degradation; it is a chain: speed climbs past base speed → terminal-voltage demand exceeds Umax → the current loop saturates → current commands can no longer be met → torque collapses and speed falls, and in severe cases the machine loses synchronism (the rotor falls behind the rotating field, the position error jumps, and it feels like a stall). Bench criteria:
- On a scope the phase-voltage fundamental reaches Udc/√3 (about 231 V at a 400 V bus) and begins to clip, with the modulation index near 1.
- At the same speed the output torque is below design, and raising the current command does not raise torque; when the bus voltage sags, base speed moves down with it.
- Design-side prediction: check the no-load limit with KE and bus voltage, n_max ≈ Umax/(KE/1000). Example: KE = 20 V/krpm, Umax = 231 V, ignoring R·i, gives n ≈ 11,550 r/min (typical values, varies by supplier); under load the q-axis reactance drop eats the margin, so the real base speed is much lower.
- Keep this apart from failure in [[field-weakening-concept]]: that card is "runaway after deliberately thinning the linkage"; this card is "the voltage ceiling when no weakening is applied at all". Both look at modulation index and torque collapse, but the order of work is bus voltage, turns and KE matching first, weakening second.

#### Where top speed comes from
Weakening can press the magnet's effective linkage down, but not to zero; ω·L·i still grows with speed, and R·i remains. There is always a speed at which the sum exceeds the ceiling no matter what, and torque falls to zero — that is top speed. The extension ratio (top speed ÷ base speed) follows from the direct-axis inductance and current capacity, developed in [[speed-range-design]].

An analogy: the voltage budget is a monthly living budget — rent (back-EMF) rises with housing prices, utilities (reactance drop) rises with usage, pocket money (resistive drop) is nearly fixed; overspend and you must cut back. Where it fails: a living budget can be earned back next month, but the voltage ceiling is a hard wall — exceed it slightly and the inverter simply cannot output that waveform, not "pay it back slowly."

Boundary: this card covers only the three steady-state voltage expenses and where base and top speed come from; modulation and bus utilization belong to part 4 and t8 [[inverter-matching]]; how the linkage is thinned above base speed belongs to [[field-weakening-concept]], the envelope drawn by the voltage and current ceilings to [[power-torque-speed-relation]]; transient overvoltage and dv/dt to electromagnetic compatibility (EMC) and insulation (t4/t9).

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Voltage budget curves (single curve view): speed on the horizontal axis, voltage on the vertical; resistive drop nearly flat, reactance drop and back-EMF rising linearly with speed, and the total terminal voltage |u| crossing the 231 V ceiling at about 5800 r/min — the crossing point is base speed">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <line x1="56" y1="180" x2="302" y2="180" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="56" y1="180" x2="56" y2="24" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="56" y1="71.7" x2="302" y2="71.7" stroke="var(--red)" stroke-width="1.4" stroke-dasharray="6 4"/>
  <line x1="56" y1="178.1" x2="300" y2="178.1" stroke="var(--purple)" stroke-width="1.6"/>
  <line x1="56" y1="180" x2="300" y2="54.3" stroke="var(--orange)" stroke-width="2"/>
  <line x1="56" y1="180" x2="300" y2="101.4" stroke="var(--green)" stroke-width="2"/>
  <polyline points="56,178.1 86.5,159.9 117,141.3 147.5,122.8 178,104.3 208.5,85.8 239,67.3 269.5,48.7 300,30.2" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <circle cx="233" cy="71.7" r="3" fill="var(--red)"/>
  <line x1="233" y1="76" x2="233" y2="180" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="306" y="34" fill="var(--brand)">total |u|</text>
  <line x1="304" y1="34" x2="300" y2="31" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="306" y="58" fill="var(--orange)">E=ωψf</text>
  <line x1="304" y1="58" x2="300" y2="55" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="306" y="105" fill="var(--green)">ωL·i</text>
  <line x1="304" y1="105" x2="300" y2="101.6" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="100" y="64" fill="var(--red)">ceiling 231 V</text>
  <line x1="190" y1="64" x2="208" y2="71" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="243" y="196" fill="var(--red)">base ≈5800</text>
  <text x="20" y="28" fill="var(--text-3)">U (V)</text>
  <text x="56" y="198" fill="var(--text-3)">n (r/min)</text>
  <text x="200" y="214" text-anchor="middle" fill="var(--text-3)">|u| vs speed: the ceiling crossing is base speed</text>
  </g>
</svg>
```

### 一句话
Three voltage parts stacked; the high-speed bar crosses the ceiling, leaving no margin.

### 使用场景
**什么时候用**
- Explaining where base speed, top speed and the extension ratio come from
- Checking bus voltage against winding turns (more turns hit the EMF ceiling earlier)
- Justifying the R, L, ψf parameters handed to control

**什么时候不用**
- Modulation strategy and bus utilization — part 4
- Switching noise, dv/dt and other transient voltages — EMC and insulation
- Precise DC resistance measurement — t9

### 主线位置
当前: 2
标题: Grasp the principles
说明: The mathematical origin of top speed: three voltage expenses against one hard ceiling

1. Keep the three —— R·i, ω·L·i, ω·ψf
2. Define base speed —— the point the budget is exactly spent
3. Write the equation —— u = R·i + ω·L·i + E
4. Find the ceiling —— top speed remains even after weakening bottoms out

### 容易混淆
- vs **The power ceiling**：voltage limits speed and linkage, current limits torque; below base speed the current limit is often thermal, not electrical.
- vs **Bus voltage versus terminal voltage**：the bus is DC-side, the terminal the AC-side fundamental; modulation sets the conversion (part 4).
- vs **The EMF constant KE**：KE packs "back-EMF ÷ speed" into one number; this card puts back-EMF back into the budget to see how much allowance remains.

### 选择题
All else unchanged, raise the winding turns by 30%. What happens to base speed?
- A. It rises by about 30%
- B. It falls, to roughly 77% of the original (ψf and back-EMF rise together, the budget is spent earlier)
- C. It is unchanged
- D. It is independent of turns and set only by bus voltage
答案: B
解析: See "How base speed is defined": more turns raise ψf, back-EMF grows proportionally at the same speed, and the budget is spent earlier; base speed scales roughly as 1/1.3, about 77%. A, C and D all ignore that ψf follows the turns.

### 接下来学什么
- [[field-weakening-concept]] —— how back-EMF is pressed back above base speed
- [[power-torque-speed-relation]] —— the envelope drawn by the voltage and current ceilings
- [[inverter-matching]] —— the voltage budget in system matching (t8)

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed PM Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 basic structure and operating principle: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 755-2025《旋转电机 定额与性能》Rotating electrical machines — ratings and performance: SAMR / SAC, 2025 (voltage and frequency deviation tolerances; values per the standard text)
- GB/T 1029-2021《三相同步电机试验方法》Test methods for three-phase synchronous machines: SAMR / SAC, 2021 (no-load characteristic, parameter measurement, efficiency)
- GB/T 18488-2024《电动汽车用驱动电机系统》Electric drive motor systems for electric vehicles: SAMR / SAC, 2024 (operating voltage range, maximum speed; limits per the standard text)
