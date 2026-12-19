## 240. Power Factor

- id: `power-factor-basics`
- 主题: `t2`

### 你可能会说

> The motor does only 9 kW of work, yet the cable is sized for 12 kVA — what is that extra slice?

### 是什么
When a motor draws power from the grid, voltage and current do not peak together: the current always arrives a little late. The consequence is that part of the current does not carry energy to the shaft but shuttles back and forth between supply and motor. Cables, breakers and inverters see only the current magnitude, not whether it works — so they are sized for the total current, not the working share. The ratio of the two is the power factor.

### 别名
Power-factor angle、cos φ、Active-power share、PF

### 正文分点

#### Start with the cable and the phase
At the same 9 kW output, a motor with power factor 0.75 draws about 12 kVA from the grid, one with 0.95 only about 9.5 kVA. Cable cross-section, breaker rating and inverter capacity all follow current, so the first machine needs thicker and larger hardware. The extra is not energy stolen by anyone; it is the part of the current that shuttles back and forth instead of reaching the shaft.

A winding is inductive: when current changes it must build a field, and building takes time, so current lags voltage by an angle. Within a cycle, energy flows from supply into the field for part of the time and back out for the rest. The shuttling part produces no net work, yet the current really flows through the copper and heats it just the same.

#### Two symbols: S and cos φ
Apparent power S: the "total capacity" of voltage and current, in volt-amperes (VA); in plain words "the total you size wiring by", the hypotenuse of the triangle in the figure.
Power factor cos φ: the active share of apparent power, dimensionless; in plain words "the share of total current that stays in step with voltage and reaches the shaft", the ratio of base to hypotenuse. φ is the phase difference between voltage and current, in radians (rad, degrees in practice), the lower-left corner of the triangle.
This card adds only S and cos φ; active power P (W, see [[power-flow-in-motor]]), reactive power Q (var) and φ are borrowed — same watt-order dimension, but named W, VA and var by meaning.

#### Three powers form a right triangle
Active P is the base, reactive Q the vertical side, apparent S the hypotenuse: P = S × cos φ, Q = S × sin φ. The smaller φ, the closer the hypotenuse lies to the base, and the more P a given S delivers. A "low power factor" means the vertical side has pushed the hypotenuse up, and cables and inverters carry the extra current for it.

#### Reactive comes from magnetizing; the bill lands on capacity
A field needs magnetizing current. An induction machine has no magnets and must draw that current from the grid, so it absorbs reactive power by nature; a PMSM gets its field from magnets and can be tuned near cos φ = 1, even adjusted through current phase. Grids assess power factor, and plants often compensate locally with shunt capacitors; in a variable-frequency drive, a low factor raises bus current and loss.

#### The four three-phase power formulas (sinusoidal steady state, symmetrical)
Engineering calculations use line voltage U (V) and line current I (A): apparent power S = √3 × U × I in VA (kVA); active power P = √3 × U × I × cos φ in W; reactive power Q = √3 × U × I × sin φ in var; and S = √(P² + Q²), cos φ = P ÷ S. The three formulas hold only under sinusoidal steady state, symmetrical three-phase supply and a linear load: voltages and currents are pure sine waves, the three phases are equal in magnitude and 120° apart, and the current carries no harmonics. Once any condition fails, the √3 and cos φ forms must be corrected — with non-sinusoidal waveforms fundamental and total rms values are handled separately (see Common variants).
The inverse also holds: from P, U and I one gets cos φ = P ÷ (√3 U I), the very path a test bench uses to obtain the power factor from three meter readings, with no phase meter needed.

#### Worked example: 9 kW, 380 V at two power factors
Take a motor drawing P1 = 9 kW of active power (worked example; at 90% efficiency the shaft output is about 8.1 kW, the same order as the opening "9 kW of work"), at a rated line voltage of 380 V:
- At cos φ = 0.75: S = P1 ÷ cos φ = 9 ÷ 0.75 = 12 kVA; I = P1 ÷ (√3 U cos φ) = 9000 ÷ (1.732 × 380 × 0.75) ≈ 18.2 A; Q = S × sin φ ≈ 12 × 0.661 ≈ 7.9 kvar.
- At cos φ = 0.95: S = 9 ÷ 0.95 ≈ 9.47 kVA; I ≈ 14.4 A; Q ≈ 9.47 × 0.312 ≈ 3.0 kvar.
The current ratio is about 18.2 ÷ 14.4 ≈ 1.26 (rounded to 1.27, option B in the quiz); loss in line and winding resistance follows I², a ratio of about 1.26² ≈ 1.59, i.e. roughly 60% more (calculated value, ignoring resistance change with temperature) — the quantitative reason a low power factor demands thicker cable.
To correct 0.75 to 0.95 the local compensation needs Qc = P1 × (tan φ1 − tan φ2) ≈ 9 × (0.882 − 0.329) ≈ 5.0 kvar (worked example; tan φ from cos φ). Inverting Qc = 3 × ωC × U_ph², at 380 V and 50 Hz, 5.0 kvar corresponds to the 30–40 μF per phase order; capacitors must be switched in groups, because leaving them all in at light load over-compensates and raises the bus voltage.

#### What sets the power factor: the magnetizing bill
The power factor is essentially how much current it takes to build the field, as a share of rated current. An induction machine draws all of its magnetizing current from the stator (most of the no-load current I0 is reactive), so at no load cos φ is very low (typically 0.1–0.2) and rises with load as the active component grows, reaching the rated value (typically 0.85–0.92, varying with rating and pole count — vendor data are typical values); beyond rated load leakage reactance and rotor parameter changes pull it back down. A PMSM gets its field from magnets, needs no magnetizing current from the grid, and can be tuned to cos φ near 1 through id/iq current allocation, running even leading (capacitive) at light load. An excited synchronous machine is the most flexible: over-excited it delivers reactive power to the grid (that is how a synchronous condenser works), under-excited it absorbs it.
This also explains a common observation: on the same induction machine, a low supply voltage saturates the magnetic circuit, the magnetizing current rises instead of falling, the power factor worsens and the current climbs — the nonlinearity of the magnetization curve showing up (saturation and magnetizing current in [[magnetic-field-basics]]).

#### How to use the standards
GB/T 755-2025 "Rotating electrical machines — Rating and performance" (identical to IEC 60034-1:2022) treats rated power factor as part of the rating: the nameplate and agreement carry the rated-point value, and the tolerances and test conditions for guaranteed values are as given in the standard text; temperature-rise limits are graded by insulation class, with resistance-method limits for class B/F/H of the order of 80/105/125 K (exact values and measurement methods as given in the standard text). A power factor shortfall usually shows up first as "higher current at the same power and a temperature-rise violation".
GB/T 1032-2023 "Test methods for three-phase asynchronous motors" gives the route from load-test U, I and P1 to the power factor (cos φ = P1 ÷ (√3 U I)), and the no-load test that measures no-load current and separates iron from mechanical loss; any reported cos φ must state the test method and the voltage and frequency conditions.
GB/T 1029-2021 "Test methods for three-phase synchronous machines" covers synchronous machines (including permanent-magnet types) of 1 kW(kVA) and above; determination of power factor and excitation-related quantities follows that standard, and because a PM machine has no field winding the test and data-reduction conventions differ from an excited machine — reports must say which was used.
GB/T 2900.25-2008 "Electrotechnical terminology — Rotating electrical machines" defines power factor, apparent power and related terms; cite it when terms appear in reports and contracts.
Note: GB 18613-2020 "Minimum allowable values of energy efficiency and energy efficiency grades for motors" grades efficiency (output over input), not power factor; two motors of the same efficiency grade can differ widely in power factor, so sizing considers them separately (their relationship is in [[power-flow-in-motor]]).

#### Failure modes and field criteria
- Power factor clearly below the nameplate: at the same active power the phase current runs more than 10% above design, or measured cos φ is more than 0.05 below the nameplate. Criterion: measure line voltage U, line current I and input active power P1 together, back out cos φ = P1 ÷ (√3 U I), rule out instrument and harmonic effects, then compare with the nameplate. Common causes: long-term light load (large magnetizing share), low grid voltage saturating the magnetic circuit, compensation capacitors switched out or blown fuses, rewound winding with too few turns.
- PM machine current angle off the efficient region: at the same speed and torque the phase current is more than 10% above the calibrated MAP value, copper loss about 20% higher, and temperature rise exceeds the GB/T 755-2025 limits. Criterion: hold speed and torque on the bench, read id, iq and phase current rms, and compare with the vendor MAP; the deviation usually appears in the field-weakening region or near the MTPA curve (control details belong to t3).
- Harmonics turning "normal cos φ" into an illusion: the fundamental displacement factor reads 0.95, apparently fine, yet the incoming current rms is high, the neutral overheats and the drive DC bus ripple grows. Criterion: read fundamental power factor and total rms separately on a power analyser; true power factor ≈ cos φ ÷ √(1 + THD²) (approximation), and at high THD the two can differ by more than 0.05.
- Over-compensation: at light load all capacitors stay in, bus voltage rises, current leads, and the drive trips on over-voltage or over-current. Criterion: watch the sign of reactive power (Q turning from positive to negative) and the bus voltage; switch in groups or fit an automatic compensation controller.
- Unbalanced three-phase supply: one phase current clearly above the other two, and negative-sequence current produces extra loss and temperature rise in the rotor (or the inverter). Criterion: measure the three phase currents and the unbalance, and compare with the GB/T 755-2025 limit for voltage unbalance in rated continuous operation (exact values as given in the standard text).

#### Common variants (typology)
- Displacement factor cos φ versus distortion factor: the first covers only the phase difference between fundamental voltage and fundamental current; the second covers how much is harmonic, distortion factor = 1 ÷ √(1 + THD²); true power factor = displacement factor × distortion factor. They are equal for sine waves, and on drive/rectifier loads the first is often mistaken for the second.
- Single-phase versus three-phase: single-phase P = U I cos φ and S = U I; three-phase adds the √3 and the line/phase conversion (star: U_L = √3 U_ph, I_L = I_ph; delta the reverse). All formulas here are written for symmetrical three-phase, line quantities.
- Induction machine / excited synchronous machine / PMSM: the induction machine can only lag (absorb reactive); the excited synchronous machine can lag or lead and can generate reactive; the PMSM is adjusted through current angle, typically reaching 0.95–1.0 at rated and capacitive at light load. Same name, completely different adjustment range and cost.
- DC systems: no phase difference between voltage and current, so cos φ does not apply (PF is simply recorded as 1); a square-wave-driven brushless DC machine has non-sinusoidal current, so cos φ must be defined on the fundamental and then combined with a distortion factor.
- Sinusoidal steady state versus transients: every formula here holds only in steady state; during starting, short circuit, or within a drive switching period the power factor changes instantaneously and steady-state cos φ does not explain it (starting current and torque belong to t3).

#### Where the "idle current" picture breaks
Calling reactive power "idle current" is vivid but easily misread as free: the shuttling current still heats winding and line resistance, it just produces no net torque. Nor is it always useless — building the field depends on it. With strong harmonics, cos φ covers only the phase shift; the true power factor must also multiply in a distortion factor.

Boundary: this card covers only the power triangle and the definition, calculation and capacity cost of cos φ; reactance and other circuit quantities belong to [[reactance-and-impedance]], control-side power-factor adjustment (current angle, field weakening) belongs to t3, and harmonic distortion and true power factor belong to t4; loss stations and efficiency from input to output belong to [[power-flow-in-motor]] — do not confuse cos φ with efficiency.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Vector diagram (power triangle, chart view): apparent power S as the hypotenuse, active power P as the base, reactive power Q as the vertical side, with phase angle φ at the lower-left corner; example 9 kW at cos φ 0.75 gives about 12 kVA">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <path d="M60 170 L320 170 L320 70 Z" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <line x1="60" y1="170" x2="320" y2="170" stroke="var(--brand)" stroke-width="3" stroke-linecap="round"/>
  <line x1="320" y1="170" x2="320" y2="70" stroke="var(--orange)" stroke-width="3" stroke-linecap="round"/>
  <line x1="60" y1="170" x2="320" y2="70" stroke="var(--purple)" stroke-width="3" stroke-linecap="round"/>
  <path d="M110 170 A50 50 0 0 0 106 152" fill="none" stroke="var(--gray-4)" stroke-width="1.6"/>
  <text x="190" y="192" text-anchor="middle" fill="var(--brand)">Active P (W)</text>
  <line x1="190" y1="178" x2="190" y2="171" stroke="var(--brand)" stroke-width="1"/>
  <text x="256" y="58" fill="var(--orange)">Reactive Q (var)</text>
  <line x1="330" y1="64" x2="321" y2="72" stroke="var(--orange)" stroke-width="1"/>
  <text x="96" y="112" fill="var(--purple)">Apparent S (VA)</text>
  <line x1="120" y1="118" x2="176" y2="125" stroke="var(--purple)" stroke-width="1"/>
  <text x="112" y="158" fill="var(--text-2)">φ</text>
  <line x1="127" y1="160" x2="108" y2="166" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="48" text-anchor="middle" fill="var(--text-2)">cos φ = P ÷ S</text>
  <text x="200" y="210" text-anchor="middle" fill="var(--text-3)">Power triangle (vector): 9 kW ÷ 0.75 ≈ 12 kVA</text>
  </g>
</svg>
```

### 一句话
S hypotenuse, P base, Q vertical side: cos φ = P ÷ S.

### 演示注解

Figure note: chart view — right triangle of active, reactive and apparent power.

### 使用场景
**什么时候用**
- Sizing cables, breakers and inverter capacity by apparent power
- Explaining "why induction machines need capacitor banks" and "why PMSMs need less"
- Assessing grid power-factor rules and their effect on bills

**什么时候不用**
- DC systems — no phase difference, power factor is 1
- Pure resistive loads (heaters) — φ is zero, cos φ is 1, nothing to discuss
- Heavily distorted waveforms — a distortion factor adds on; cos φ covers only the phase shift

### 主线位置
当前: 2
标题: Grasp the principles
说明: Twenty-first card: turning phase difference into utilization — reactive power's magnetizing origin and the PMSM's structural edge

1. See the cable —— why 9 kW of work needs 12 kVA
2. Find the phase —— why current lags voltage
3. Meet the triangle —— S, P, Q and φ
4. Price it —— apparent sizing and grid assessment
5. Know the limits —— reactive still heats; harmonics keep their own account

### 容易混淆
- vs **Efficiency**：efficiency tracks loss from input to output (P2 ÷ P1), power factor tracks the useful share of the input — independent; both must be high.
- vs **Distortion factor**：with non-sinusoidal current, true power factor = displacement × distortion; cos φ covers only the displacement, harmonics are separate.
- vs **Reactive power**：reactive is not "lost energy" but energy shuttled each cycle — no net work, yet the current still heats and still occupies capacity.

### 选择题
An induction machine outputs 9 kW at power factor 0.75 while a PMSM outputs 9 kW at 0.95. The ratio of their apparent powers is about?
- A. 1.0
- B. About 1.27
- C. About 0.79
- D. 2.0
答案: B
解析: See "Start with the cable and the phase": S = P ÷ cos φ, about 12 kVA at 0.75 and 9.5 kVA at 0.95, a ratio near 1.27 — the power-factor gap turns directly into cable and inverter capacity.

### 接下来学什么
- [[reactance-and-impedance]] —— the circuit player behind reactive power: reactance
- [[current-angle-and-mtpa]] —— how control arranges the power factor, in t3
- [[rms-and-peak-values]] —— back to the reading basis of voltage and current

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" (power factor and excitation): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《电磁学》Electromagnetics, 4th ed., Ch. 7 "Alternating Current" (AC power, phase difference and power factor): Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- GB/T 755-2025 "Rotating electrical machines — Rating and performance": State Administration for Market Regulation; Standardization Administration of China, 2025 (identical to IEC 60034-1:2022; rated power factor, temperature-rise limits and test conditions)
- GB/T 1032-2023 "Test methods for three-phase asynchronous motors": State Administration for Market Regulation; Standardization Administration of China, 2023 (load-test U, I, P1 to compute power factor; no-load loss separation)
- GB/T 1029-2021 "Test methods for three-phase synchronous machines": State Administration for Market Regulation; Standardization Administration of China, 2021 (power factor and parameter determination for synchronous machines including PM machines, 1 kW(kVA) and above)
- GB/T 2900.25-2008 "Electrotechnical terminology — Rotating electrical machines": National Technical Committee for Electrotechnical Terminology, 2008 (definitions of power factor, apparent power and related terms)
- GB 18613-2020 "Minimum allowable values of energy efficiency and energy efficiency grades for motors": State Administration for Market Regulation; Standardization Administration of China, 2020 (grades efficiency, not power factor — do not mix the two)
