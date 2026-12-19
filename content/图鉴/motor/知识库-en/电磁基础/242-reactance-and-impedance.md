## 242. Reactance and Impedance

- id: `reactance-and-impedance`
- 主题: `t2`

### 你可能会说

> The same motor draws less current at high speed — besides back-EMF, what part does reactance play?

### 是什么
Think of the winding as a channel with a temper: it barely blocks DC, but the faster the current tries to change, the harder it pushes back. The reason is that changing current forces the winding to rebuild its field, and building takes time and voltage. The higher the frequency, the faster the same current is asked to change and the more voltage the winding demands; with a fixed voltage ceiling, less current gets through. That opposition to change is reactance. It exists because a magnetic field cannot be established instantly: voltage must be paid in advance for the field, and at higher frequency that payment is demanded more often, so the equivalent opposition grows.

### 别名
Inductive reactance、ωL、AC impedance、X and Z

### 正文分点

#### Start with the ammeter: why it falls at high speed
As a motor accelerates, voltage already at its ceiling, the current quietly narrows. Back-EMF explains part of it, but not all. The winding inductance also demands voltage: rising speed raises electrical frequency, the opposition to current grows with it, and less margin is left for current. What the ammeter shows is both effects together, not a motor that suddenly became "lazy".

#### An inductor blocks only change
The voltage across an inductor is proportional to the rate of change of current: e_L = L·di/dt. Steady current (DC, di/dt = 0) sees no opposition; faster change demands more voltage. The unit H has the dimension V·s/A — "how many volts are needed per ampere per second of change". So an inductor nearly passes DC and acts like a wall at high frequency. For a sinusoidal current i = I_m·sin(ωt), the amplitude of e_L is ωL·I_m — folding ωL into one equivalent resistance gives the reactance of the next section.

#### Two symbols: X and Z
Reactance X: an inductance's opposition to alternating current, in ohms (Ω); in plain words "how hard this inductor is to pass at a given frequency", the rising line in the figure. Definition: X = ωL = 2πfL, strictly proportional to frequency.
Impedance Z: the combined opposition of resistance and reactance, in ohms (Ω); in plain words "the winding's total obstruction to current", the hypotenuse of the triangle. In complex form Z = R + jX, with magnitude |Z| = √(R² + X²) and impedance angle φ = arctan(X/R); on a pure R–L branch it equals the power-factor angle (see [[power-factor-basics]]).
Separate the non-dissipative part: resistance turns energy into heat (active power), reactance stores it in the field and returns it (reactive, Q = X·I², in var). This card adds only these two symbols; inductance L (H), resistance R (Ω), angular frequency ω (rad/s) and frequency f (Hz) are borrowed with the units above.

#### Worked example: a 10 mH winding at two frequencies
Take a winding: L = 10 mH, R = 1 Ω (a worked example, not a measurement of one particular motor).
- 50 Hz: ω = 2π×50 = 314 rad/s, X = 3.14 Ω; Z = √(1² + 3.14²) = 3.29 Ω; φ = arctan(3.14) = 72.3°, cos φ = 0.30.
- 400 Hz: ω = 2513 rad/s, X = 25.1 Ω; Z = √(1 + 25.1²) ≈ 25.1 Ω; φ = 87.7°, cos φ = 0.04.
Apply the same 200 V rms: current I = U/Z is 60.8 A at 50 Hz and 7.97 A at 400 Hz — identical voltage, currents differing by 7.6 times.
Read the two limits: the floor of Z is R (as f→0, Z = R) and the ceiling is X (at high f, Z is almost exactly X). The point where R = X is the corner frequency, f = R/(2πL) = 1/(2π×0.01) ≈ 15.9 Hz; below it resistance speaks, above it reactance speaks. That is the quantitative version of "resistance at low frequency, reactance at high frequency".
Premise: the example assumes L does not change with frequency or current (unsaturated, skin effect neglected). In a real motor L drops with saturation and R rises with skin effect and temperature (see [[skin-effect-in-wires]]).

#### Inside the motor: speed up, reactance up
Winding inductance is the sum of slot leakage, end-turn leakage and harmonic leakage (main inductance counted separately); geometry fixes it, and it cannot be designed away. Rising speed brings two consequences: back-EMF grows with speed, and the reactance drop grows with frequency. Together they eat the voltage margin and choke the current.
Rough arithmetic: from 50 Hz to 200 Hz, back-EMF rises about 4 times with flux unchanged, and reactance also rises 4 times; at the same phase current the reactance drop X·I also rises 4 times. With the DC bus unchanged, the only way to keep the same current is to push flux down to about 1/4 — the arithmetic origin of field weakening (weaker excitation, negative d-axis current). Field weakening is necessary precisely because the voltage ceiling is reached first, while reactance prevents current from growing as needed.
The voltage equation is written U = E + I(R + jX); the speed dependence of E and the full use of that equation belong to t3. This card only makes sure the magnitude and direction of the X term match.

#### Large or small leakage reactance: the cost of either design
Leakage reactance comes from slot shape, slot opening, end-winding length and winding layout; changing one design choice moves several of the others:
- Larger leakage reactance (deep slots, narrow slot openings, long end turns, many conductors per slot): the benefit is a small locked-rotor (starting) current, less shock to the grid and the converter, a smaller short-circuit current, and suppressed harmonic current and torque ripple; the cost is smaller starting torque and breakdown torque, harder starting under load, worse voltage regulation (terminal voltage sags more on load) and lower power factor.
- Smaller leakage reactance (shallow slots, wide slot openings, short end turns): starting torque, breakdown torque and overload capability all rise, and voltage regulation and power factor look better; the cost is a large starting current (a larger converter and stricter protection settings), a large short-circuit current, larger harmonic currents, and harder-to-suppress torque ripple and noise.
- These choices also compete with temperature rise, slot fill factor and insulation thickness: a wider slot opening saves copper and is easier to wind, but reduces leakage reactance and raises tooth flux density. The design question is not "large or small"; it is how to split between starting performance and running performance.
- The air gap touches both ends: a larger gap lowers magnetizing inductance, raises magnetizing current and worsens power factor (the quantitative treatment of reluctance and gap belongs to [[magnetic-circuit-concept]]); a smaller gap performs better but is sensitive to machining and assembly tolerances (gap energy storage and the mechanical side belong to [[magnetic-energy-and-air-gap]]).
- Magnitude: in small and medium induction machines the magnetizing reactance is typically more than an order of magnitude larger than the leakage reactance; the actual per-unit values and split vary with power rating, slot shape and design intent (typical values; follow the design sheet and type-test report).

#### Failure modes and field criteria: when reactance does not match
An electromagnetic "failure" is not a broken part; it is a departure from the normal electromagnetic state that can be measured. Four symptoms and criteria:
1. Current will not rise at high speed and speed cannot be held. Symptom: the speed command keeps increasing, phase current is already at the converter limit, DC-bus utilisation is near 1, yet torque falls as 1/n. Criterion: watch three quantities together — DC bus fully used, d-axis current already negative (field weakening), phase current at its limit; when all three hold and speed still falls short, the back-EMF or reactance is too large and the weakening depth insufficient — not "a weak motor".
2. Locked-rotor impedance off design. Criterion: from the locked-rotor test (GB/T 1032-2023) measure locked-rotor voltage U_k and current I_k, compute Z_k = U_k/I_k; compared with the design or the batch reference, a deviation beyond about ±10% (field rule of thumb, varying by manufacturer and frame) calls for checking turns, connection (a star/delta mix-up changes impedance by 3 times), air gap, end-turn length and slot opening.
3. Three-phase imbalance. Criterion: during locked-rotor or no-load tests the current imbalance clearly exceeds the limit (commonly a 5%–10% field rule; use the manufacturer's criterion), and the first suspects are turn-to-turn shorts, wrong connections or wrong turns in one phase — such faults also lower that phase's impedance and raise its current.
4. Saturation makes inductance "drop". Symptom: current ripple suddenly grows, the current loop oscillates easily, locked-rotor current exceeds the value predicted from the linear inductance. Criterion: for the same voltage pulse the ripple ΔI = U·Δt/L grows (L fell), or no-load current stops being linear with voltage — the magnetic circuit is saturating and L is no longer a constant.
What to measure, what number to see, how to judge, in one line: three terminal quantities (voltage, current, power factor) plus two tests (locked-rotor and no-load); miss one and the judgement is unreliable.

#### How to read reactance and impedance out of the standards
- GB/T 1032-2023, Test methods for three-phase induction motors (issued 2023-09-07, effective 2024-04-01): the no-load and locked-rotor tests are the route to no-load current, locked-rotor current and short-circuit impedance Z_k. The standard provides measurable voltage/current/power combinations; it does not hand out "reactance" as a nameplate parameter — design values must be back-calculated from those measurements.
- GB/T 1029-2021, Test methods for three-phase synchronous machines: its chapter "tests for determining the parameters" specifies how synchronous-machine parameters (including reactance-type parameters) are measured; the exact test items and formulas are in the standard text, which this card does not quote numerically.
- GB/T 755-2025, Rotating electrical machines — Rating and performance (issued 2025-08-01, effective 2026-02-01, identical to IEC 60034-1): rated voltage, current and power factor are judged against it. Reactance is not a quantity it directly specifies, but "whether those rated values can be met" is the final check on the size of X.
- Terminology and quantity names: GB/T 2900.25-2008, Electrotechnical terminology — Rotating electrical machines, governs rotating-machine-specific terms; reactance and impedance as electrical quantities take their names and units from GB/T 3102.5-1993, Quantities and units — Electricity and magnetism.
- No public clause was found that directly fixes the per-unit range of leakage reactance for a machine class; such values are design choices, found only in design sheets, type-test reports or manufacturer catalogues (typical values, varying by manufacturer).

#### Common variants (typology)
Four kinds of "opposition" side by side:

| Type | Expression | vs frequency | Energy | Unit | Where it sits in a motor |
| --- | --- | --- | --- | --- | --- |
| Resistance R | R = ρl/A (skin effect neglected) | essentially constant | dissipated as heat, active | Ω | winding copper loss, iron-loss equivalent |
| Inductive reactance X_L | X_L = ωL | proportional to f | stored in the field, reactive | Ω | leakage reactance, main (magnetizing) reactance |
| Capacitive reactance X_C | X_C = 1/(ωC) | inversely proportional to f | stored in the electric field, reactive | Ω | compensation capacitors, long cables |
| Impedance Z | Z = R + jX | varies with f | active and reactive combined | Ω | total obstruction at the winding terminals |

Main reactance versus leakage reactance:

| Item | Main (magnetizing) reactance X_m | Leakage reactance X_σ |
| --- | --- | --- |
| Flux path | crosses the air gap, links the other winding | links only its own winding (slots, end turns, harmonics) |
| Decided by | air gap, effective turns, core reluctance | slot shape, slot opening, end-turn length, winding layout |
| Magnitude | large (typically more than an order of magnitude above leakage in normal designs) | small |
| Role | sets magnetizing current, power factor, breakdown torque | sets starting current, harmonics, torque ripple |
| Saturation sensitivity | strong (falls clearly when the core saturates) | weak (mostly air paths at slot openings and end turns) |

#### Where the "narrower pipe" picture breaks
Comparing reactance to a narrower pipe is intuitive, but a narrow pipe permanently adds resistance and turns energy into heat; reactance stores energy in the field and returns it, only making the current "late". A pipe also does not change its bore with flow speed, while reactance changes with frequency — its most important property.

Boundary: this card covers only the definition, frequency dependence and design trade-offs of reactance X and impedance Z; back-EMF and the voltage equation belong to t3, skin effect to [[skin-effect-in-wires]], capacitive compensation to [[power-factor-basics|Power Factor]], and air-gap reluctance to [[magnetic-circuit-concept]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve view (impedance versus frequency): horizontal axis frequency f, vertical axis Z and X in ohms, orange straight line X = ωL rising linearly with frequency, purple curve Z = √(R² + X²); at low frequency Z approaches the 2 ohm resistance, at high frequency Z hugs X">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <line x1="78" y1="182" x2="340" y2="182" stroke="var(--gray-4)" stroke-width="1.4"/>
  <path d="M340 182 L331 178 M340 182 L331 186" fill="none" stroke="var(--gray-4)" stroke-width="1.4"/>
  <line x1="78" y1="182" x2="78" y2="48" stroke="var(--gray-4)" stroke-width="1.4"/>
  <path d="M78 48 L74 57 M78 48 L82 57" fill="none" stroke="var(--gray-4)" stroke-width="1.4"/>
  <polyline points="78,182 110.5,168.2 143,154.4 208,126.7 273,99.1 338,71.4" fill="none" stroke="var(--orange)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <polyline points="78,160 110.5,155.9 143,146.8 208,122.5 273,96.2 338,69.3" fill="none" stroke="var(--purple)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="78" cy="160" r="3" fill="var(--purple)"/>
  <circle cx="338" cy="71.4" r="3" fill="var(--orange)"/>
  <circle cx="338" cy="69.3" r="3" fill="var(--purple)"/>
  <text x="82" y="38" fill="var(--text-2)">Z / X (Ω)</text>
  <text x="338" y="196" text-anchor="end" fill="var(--text-2)">Frequency f (Hz)</text>
  <text x="238" y="70" fill="var(--orange)">X = ωL</text>
  <line x1="265" y1="76" x2="265" y2="101" stroke="var(--orange)" stroke-width="1"/>
  <text x="96" y="138" fill="var(--purple)">Z (Ω)</text>
  <line x1="140" y1="139" x2="120" y2="154" stroke="var(--purple)" stroke-width="1"/>
  <text x="200" y="216" text-anchor="middle" fill="var(--text-3)">As f→0, Z→R = 2 Ω; at high f Z hugs X</text>
  </g>
</svg>
```

### 一句话
An inductor blocks fast change: X = ωL rises with frequency; Z is R–X hypotenuse.

### 使用场景
**什么时候用**
- Explaining the circuit-side reason current is limited at high speed and weakening is needed
- Estimating winding inductance's effect on current ripple and dynamics
- Understanding "what the motor side offers" when matching an inverter

**什么时候不用**
- DC steady-state calculations — ω is zero, reactance vanishes, only resistance remains
- Speed-ceiling estimates dominated by back-EMF — that is t3's voltage equation
- Capacitive circuits (compensation banks) — XC = 1/(ωC) falls with frequency, opposite in direction

### 主线位置
当前: 2
标题: Grasp the principles
说明: Twenty-second card: adding the circuit half to "why current cannot rise", where field weakening becomes necessary

1. Watch the current —— why it narrows at high speed
2. Meet the inductor —— blocks change, not DC
3. Compose impedance —— R and X add as vectors into Z
4. Enter the motor —— speed up, reactance up, current capped
5. Know the limits —— reactance stores rather than burns; the pipe picture fails

### 容易混淆
- vs **Resistance**：resistance burns active power and ignores frequency; reactance holds reactive and grows linearly — vector-sum them into impedance.
- vs **Back-EMF**：back-EMF is a voltage induced by the field, reactance the voltage needed to change current — both rise with speed and jointly limit high-speed current.
- vs **Capacitive reactance**：XC = 1/(ωC) falls with frequency, opposite to inductive; power-factor correction uses capacitance to cancel inductance.

### 选择题
A machine's electrical frequency rises from 50 Hz to 200 Hz (core unsaturated). Its winding reactance becomes about?
- A. Unchanged
- B. 2 times
- C. 4 times
- D. Half
答案: C
解析: See "Two symbols": X = ωL, and ω is proportional to frequency, so 4 times the frequency gives 4 times the reactance — the direct reason high-speed zones need voltage margin or field weakening.

### 接下来学什么
- [[skin-effect-in-wires]] —— high frequency's other side effect: current crowding the conductor surface
- [[voltage-equation-and-emf-limit]] —— t3 folds the reactance drop and back-EMF into one equation
- [[inverter-matching]] —— inductance as the matching parameter, in t8

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 7 "Alternating Current" (reactance, impedance and AC circuits): Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" (synchronous reactance): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 1032-2023, Test methods for three-phase induction motors, issued 2023-09-07, effective 2024-04-01, issued by SAMR and SAC (no-load and locked-rotor tests: the route to no-load current, locked-rotor current and short-circuit impedance)
- GB/T 1029-2021, Test methods for three-phase synchronous machines, issued by SAMR and SAC (chapter "tests for determining the parameters": measurement of synchronous-machine parameters, including reactance-type parameters)
- GB/T 755-2025, Rotating electrical machines — Rating and performance, issued 2025-08-01, effective 2026-02-01, identical to IEC 60034-1 (rated voltage, current, power factor and temperature-rise requirements)
- GB/T 2900.25-2008, Electrotechnical terminology — Rotating electrical machines, issued 2008-05-28, effective 2009-01-01, identical to IEC 60050-411:1996
- GB/T 3102.5-1993, Quantities and units — Electricity and magnetism, equivalent to ISO 31-5:1992 (names and units of reactance and impedance)
