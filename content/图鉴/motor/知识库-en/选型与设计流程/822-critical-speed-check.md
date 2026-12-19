## 822. Critical Speed Check

- id: `critical-speed-check`
- 主题: `t8`

### 你可能会说

> Does the rotor "suddenly shake" at some speed? How far must the working speed stay from the critical speed?

### 是什么
The critical speed is the rotor-bearing system's natural frequency expressed as a speed; the working speed must avoid it with a safety distance. High-speed and slender rotors must be checked; short, stiff rotors are naturally far away. What it answers is "will this motor shake near its working speed", not "is the rotor strong enough".

### 别名
Critical-speed analysis、First critical、Resonance speed、Rotor-dynamics check

### 正文分点
#### What critical speed is, and why it must be checked
Treat the rotor as an elastic beam supported at both ends by the bearings: it has lateral bending natural frequencies, and once the speed approaches one, even a tiny residual unbalance is amplified into large vibration — that speed is the critical speed n_cr. Mathematically the excitation frequency (= speed) coincides with the natural frequency; physically it is resonance. The first critical is the most dangerous, and high-speed machines also check the second and third.
What happens if it is not checked? At resonance the amplitude can be amplified 5–20 times (typical amplification, varying with damping ratio); sustained even briefly, bearings, seals and winding overhangs all see alternating load — first noise and temperature rise, then seized bearings or a rotor rubbing the stator. Conversely, dodging the critical by making the shaft very thick and short costs weight, inertia and money, and drags the bearings up a size — so this is not a pure safety calculation but a stiffness-versus-weight trade. Boundary: this card covers only how to estimate the critical, how to judge it and where to adjust when it fails; mechanical strength (centrifugal, interference, shaft stress) belongs to [[mechanical-check-design|Mechanical Check]], vibration measurement and noise to [[vibration-noise-test|Vibration and Noise Test]], and shaft detail to [[motor-shaft|Motor Shaft]].

#### A worked example: why the 25 mm shaft fails and the 32 mm passes
Take rotor mass m = 6 kg (shaft self-weight folded in), bearing span L = 0.18 m, steel shaft E = 206 GPa, g = 9.81 m/s², top working speed n_max = 20000 r/min. Estimate with Rayleigh's method for a simply supported beam with a central load:
- Section moment of inertia I = πd⁴/64. At d = 25 mm, I = π×25⁴/64 ≈ 1.92×10⁻⁸ m⁴;
- Mid-span deflection δ = mgL³/(48EI) = 58.9×0.005832/(48×206×10⁹×1.92×10⁻⁸) ≈ 1.81×10⁻⁶ m;
- Critical speed n_cr = (30/π)×√(g/δ) ≈ 9.549×√(9.81/1.81×10⁻⁶) ≈ 22200 r/min.
Criterion one: a rigid shaft needs n_max ≤ 0.7 n_cr ≈ 15500 r/min, and 20000 r/min exceeds it; criterion two: n_cr ≥ 1.25 n_max = 25000 r/min, and 22200 is short too. Both criteria fail — the speed has moved up but the shaft has not kept up.
Recompute at d = 32 mm: I = π×32⁴/64 ≈ 5.15×10⁻⁸ m⁴ (about 2.7 times the original), δ ≈ 6.7×10⁻⁷ m, n_cr ≈ 36400 r/min. Then n_max/n_cr ≈ 0.55 < 0.7 and n_cr/n_max ≈ 1.82 > 1.25 — passing. Note the price: 7 mm more diameter propagates into bearing bore and end bell, and rotor inertia grows. The example shows how strongly the critical follows shaft diameter (n_cr scales roughly as d to d²), so coarse tuning usually lands in one step and fine tuning uses span and bearing stiffness.

#### Criterion: rigid shaft versus flexible shaft
Engineering takes one of two routes. Rigid shaft: the working speed always stays below the first critical, with the common criterion n_max ≤ 0.7 n_cr, equivalent to n_cr ≥ 1.43 n_max; the frequent industry rule "the critical must be at least 1.25 times the top working speed" gives n_cr ≥ 1.25 n_max (seen in main-pump shafting, an industry practice rather than a unified national standard). Flexible shaft: the working speed sits above the first critical by design, allowed to cross, but run-up must pass the resonance region quickly and damping must hold the crossing amplitude down.
The proximity of critical speed to service speed is itself a graded criterion: ISO 10814:1997 Mechanical vibration — Susceptibility and sensitivity of machines to unbalance uses the proximity of critical speeds to the service speed as an evaluation function and groups machines by sensitivity to unbalance, with the actual grade values to be taken from the standard text. In other words the criterion is not a single 1.25 but "how sensitive this machine is × how close the critical sits to the working point".

#### What moves the critical speed
Four handles, in order of influence: shaft diameter (n_cr scales roughly with d to d², the most effective), span (shorter overhang, shorter span, higher critical), bearing stiffness (rolling-bearing preload raises support stiffness and lifts the critical; sleeve bearings must also account for oil-film stiffness), and rotor mass distribution (mass nearer mid-span and heavier lowers the critical). Two corrections are easy to miss: gyroscopic effects (on overhung rotors the modes split into forward and backward precession at speed) and assembly state (end-bell coaxiality, bearing clearance and rotor press-fit interference all change the effective support stiffness).
In engineering terms the computed n_cr usually carries ±10%–20% uncertainty, mostly from the bearing and assembly stiffness values; part of the 1.25 margin exists to cover that uncertainty rather than being pure safety factor.

#### Design order: size the shaft first, then check; if it fails, change this
The order cannot be reversed: size the shaft from torque and bearing bore first (see [[motor-shaft|Motor Shaft]] and [[bearing-life-design|Bearing Life Check]]), then compute the critical; when it fails, adjust from cheapest to most expensive: (1) shorten overhang/span (end-bell or bearing-position change, medium cost); (2) tune bearing preload or switch to a stiffer bearing (cheap but affects life and heating); (3) enlarge the shaft (most expensive — drags bearings, end bells and rotor along). Sizing the shaft from the critical first and then finding the bearing will not fit is the classic rework order.
The prototype must verify the calculation: run-up/coast-down scans find the resonance peak (see [[vibration-noise-test|Vibration and Noise Test]]) and the measured n_cr is compared with the computed one; a deviation above 10%–15% means the bearing or assembly stiffness in the model is wrong, so fix the model and re-judge rather than changing structure directly.

#### Run-up strategy and operating criteria
When crossing the critical is unavoidable (flexible shaft or VFD start), the control strategy is to sprint through the resonance region and never dwell near the critical: the longer the dwell, the more resonance energy accumulates and the larger the amplitude. Practice usually requires enough run-up acceleration and a crossing time of seconds (limits per company rules), plus skip frequencies in the controller to keep steady-state operating points away. Operating criteria: at steady working speed the 1× vibration component should grow smoothly with the square of speed without steps; during run-up/coast-down the peak should appear only near n_cr and fall back immediately after crossing.

#### Failure symptoms and field criteria
- Vibration jumps suddenly while passing a certain speed and recovers after it: the classic critical crossing, and the peak speed is the measured n_cr.
- Persistent shake near the steady working speed with a dominant 1× component and rising bearing temperature: the critical sits inside the working range; criterion is measured n_cr/n_max < 1.25 (or n_max/n_cr > 0.7).
- Maximum vibration at one speed during coast-down: coast-down carries no electromagnetic excitation, so the peak is almost exactly the critical speed — one of the most reliable field criteria.
- Abnormal amplification (above 20×) or a very sharp peak: insufficient damping or non-linear support stiffness; check preload, clearance and assembly.
- Computed versus measured deviation above 15%: the model is off (bearing stiffness, end-bell stiffness, rotor press fit); correct the model against measurement and re-judge.
- Long operation near the critical: false brinelling on the raceways, cage wear and seal-lip wear — accumulated resonance damage.

#### How to use the standard clauses
- GB/T 10068-2020 Mechanical Vibration of Rotating Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits gives measurement and limits for whole-machine vibration and is where acceptance criteria land; it does not say how to compute the critical speed, which is the design check in this card.
- GB/T 6075.1-2012 Mechanical vibration — Evaluation of machine vibration by measurements on non-rotating parts — Part 1: General guidelines gives the general evaluation framework (identical adoption of ISO 10816-1:1995); vibration measurement and evaluation when crossing the critical follow that framework.
- GB/T 9239.11-2025 Mechanical vibration — Rotor balancing — Part 11: Procedures and tolerances for rotors with rigid behaviour specifies permissible residual unbalance and correction planes — the basis for shrinking the excitation; the critical-speed check decides the amplifier and balancing decides the exciter, and both must be managed.
- ISO 10814:1997 provides the graded evaluation of how close critical speeds sit to service speed, with grade values to be taken from the standard text.
- Overspeed and speed range: GB/T 18488-2024 Electric drive motor systems for electric vehicles requires the overspeed test at not less than 1.1 times the top working speed for at least 2 min — the top speed used in the critical check must follow that definition, not just the rated speed.

#### Common variants (typology)
- **Rigid versus flexible shaft**: the rigid shaft is simple and needs no crossing strategy at the cost of a thick, heavy shaft; the flexible shaft is light and suits high speed at the cost of fast crossing, damping and skip-frequency control.
- **Single span versus two spans/overhung**: a simply supported single span is simplest; an overhung rotor (magnet ring or fan at the end) lowers the first critical and needs a separate check of the overhung section.
- **Solid versus hollow shaft**: hollow shafts cut weight and inertia, but lose stiffness at the same outer diameter, lowering the critical.
- **Rolling versus sleeve bearings / magnetic bearings**: rolling bearings give high stiffness and a high critical but little damping; sleeve bearings offer tunable oil-film stiffness and damping; magnetic bearings rely on controller-set stiffness and damping, so the critical moves with the control parameters.
- **Platform-shared rotor versus speed-specific design**: sharing cuts cost, but the critical must be checked against the highest-speed platform, or that platform's shortfall is hidden by the lower-speed one's margin.

#### Stating the footing
Mass, span, diameter and E in the example are teaching figures used to demonstrate the chain I → δ → n_cr → criterion; a real product uses the 3-D rotor model and measured bearing stiffness. The 1.25× and 0.7× rules are common industry practice and company-rule values, not a unique standard; ISO 10814 grade values follow the standard text.

Boundary: this card covers only how to estimate the critical, judge it and adjust when it fails; mechanical strength belongs to [[mechanical-check-design|Mechanical Check]], vibration measurement and noise to [[vibration-noise-test|Vibration and Noise Test]], shaft structure and stress to [[motor-shaft|Motor Shaft]], bearing life to [[bearing-life-design|Bearing Life Check]]; the rotor's parts and failure landscape are mapped in [[rotor-overview|Rotor Overview]].
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Chart (amplitude versus speed): amplitude rises into a resonance peak at n_cr; the horizontal axis marks the 0–0.7 n_cr rigid-shaft working range and the n_cr±20% avoid band">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="232" y="36" width="96" height="140" fill="var(--orange)" opacity="0.1"/>
    <line x1="40" y1="36" x2="40" y2="176" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="40" y1="176" x2="376" y2="176" stroke="var(--gray-4)" stroke-width="1.2"/>
    <polyline points="40.0,156.0 48.4,156.0 56.8,155.9 65.2,155.8 73.6,155.6 82.0,155.4 90.4,155.1 98.8,154.7 107.2,154.3 115.6,153.8 124.0,153.3 132.4,152.6 140.8,151.8 149.2,150.9 157.6,149.8 166.0,148.6 174.4,147.1 182.8,145.4 191.2,143.3 199.6,140.8 208.0,137.7 216.4,133.9 224.8,129.0 233.2,122.6 241.6,114.2 250.0,102.7 258.4,87.2 266.8,68.0 275.2,52.3 283.6,54.9 292.0,74.4 300.4,95.4 308.8,111.7 317.2,123.6 325.6,132.3 334.0,138.8 342.4,143.8 350.8,147.8 359.2,150.9 367.6,153.5 376.0,155.7" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <line x1="280" y1="51" x2="280" y2="176" stroke="var(--orange)" stroke-width="1" stroke-dasharray="5 4"/>
    <circle cx="280" cy="51" r="4" fill="var(--orange)"/>
    <line x1="40" y1="176" x2="208" y2="176" stroke="var(--green)" stroke-width="4"/>
    <text x="40" y="26" font-size="12" fill="var(--text-2)">Amplitude A</text>
    <text x="280" y="30" text-anchor="middle" font-size="12" fill="var(--orange)">Critical speed n_cr</text>
    <text x="278" y="164" text-anchor="end" font-size="12" fill="var(--text-2)">Avoid ±20%</text>
    <text x="124" y="196" text-anchor="middle" font-size="12" fill="var(--green)">Working range 0–0.7 n_cr</text>
    <text x="376" y="196" text-anchor="end" font-size="12" fill="var(--text-2)">Speed n /(r/min)</text>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Rigid shaft: n≤0.7n_cr; flexible shaft: cross quickly</text>
  </g>
</svg>
```
### 一句话
The rotor shakes at its critical speed; the working range must avoid it.

### 使用场景
**什么时候用**
- Before freezing a high-speed design, checking the distance to the critical
- Locating the critical and its handles when a run-up resonance appears
- Predicting critical-speed shifts before changing preload or shaft diameter

**什么时候不用**
- Shaft-train structure — see [[motor-shaft|Motor Shaft]]
- Vibration test methods — see [[vibration-noise-test|Vibration and Noise Test]]
- Preload details — see [[bearing-fits-inner-outer|Bearing Fits]]

### 主线位置
当前: 4
标题: Learn the design
说明: Gate five of the check chain: resonance is judged not by strength but by avoidance

1. Rough-estimate the critical —— mass-stiffness model
2. Keep the safety margin —— per company practice
3. Set the crossing strategy —— fast pass on run-up
4. Verify on the prototype —— run-up/coast-down scan

### 容易混淆
- vs **Strength check**：critical speed is a vibration problem (resonant amplification); strength is static — different gates, different criteria (see [[mechanical-check-design|Mechanical Check]]).
- vs **Unbalance**：unbalance is the exciter, the critical is the amplifier — reducing unbalance lowers amplitude, but avoiding the critical is the cure.
- vs **Static natural frequency**：rotation shifts frequencies through gyroscopic and bearing-stiffness effects — the static modal value and the running critical do not coincide.

### 选择题
A variable-frequency drive must cross a resonance zone briefly during run-up. The correct operating principle?
- A. Ramp up slowly and observe carefully
- B. Cross the critical region quickly without dwelling, per the control strategy
- C. Dwell at the critical to calibrate it
- D. Reduce bearing preload to move the critical away
答案: B
解析: Dwelling accumulates resonance and amplifies vibration; fast crossing during run-up is standard practice. A is dangerous, C is wrong operation, and D is a design handle with side effects rather than a run strategy.

### 接下来学什么
- [[tolerance-chain-design]] —— the chain's last gate: tolerances
- [[vibration-noise-test]] —— how the resonance peak is measured

### 来源
- GB/T 10068-2020 Mechanical Vibration of Rotating Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits: State Administration for Market Regulation / Standardization Administration of China, 2020
- GB/T 18488.1-2015 Electric Propulsion Motor Systems for Electric Vehicles — Part 1: Technical Specifications: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015
- GB/T 6075.1-2012 Mechanical vibration — Evaluation of machine vibration by measurements on non-rotating parts — Part 1: General guidelines: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2012 (identical adoption of ISO 10816-1:1995)
- GB/T 9239.11-2025 Mechanical vibration — Rotor balancing — Part 11: Procedures and tolerances for rotors with rigid behaviour: State Administration for Market Regulation / Standardization Administration of China, 2025
- ISO 10814:1997 Mechanical vibration — Susceptibility and sensitivity of machines to unbalance: International Organization for Standardization, 1997
- GB/T 18488-2024 Electric drive motor systems for electric vehicles: State Administration for Market Regulation / Standardization Administration of China, 2024 (overspeed and speed range)
