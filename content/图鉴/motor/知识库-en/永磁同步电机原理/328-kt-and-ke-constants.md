## 328. Torque Constant and EMF Constant

- id: `kt-and-ke-constants`
- 主题: `t3`

### 你可能会说

> Datasheets always quote KT and KE together — what is their relation, and why do the unit conversions keep tripping people?

### 是什么

Run two simple experiments on a motor. First, lock the rotor, feed 1 A into the quadrature axis and measure the shaft torque: that is "newton-metres per ampere," the torque constant KT. Second, leave the drive disconnected and spin the motor with another machine, measuring the open-circuit winding voltage: that is "volts per speed," the EMF constant KE. The two look like separate things, but both come from the flux linkage supplied by the same magnets; in SI units (International System of Units), their values are equal. Datasheets list them side by side because selection uses one for current and the other for voltage.

The formula comes later; first remember: they are the same flux linkage written at two ports.

### 别名

KT/KE、Torque sensitivity、Back-EMF coefficient、The constant pair

### 正文分点

#### What each constant does
KT is in newton-metres per ampere (N·m/A); given the quadrature-axis current iq, in amperes (A), it estimates torque T, in newton-metres (N·m): T = KT·iq. KE is in volt-seconds per radian (V·s/rad); given the mechanical angular speed ω, in radians per second (rad/s), it estimates back-EMF E, in volts (V): E = KE·ω. One reads torque from current, the other voltage from speed — exactly the two questions selection asks most often. This card adds KT and KE; T, iq, ω and E have appeared before, and only their units are restated.

#### The standard definitions and where the two coefficients come from
GB/T 30549-2014 "General specification for permanent magnet AC servo motors" defines the torque constant as the mean electromagnetic torque produced by unit line current under specified conditions, and the back-EMF constant as the line-induced EMF produced by unit angular speed with the armature open-circuited. Two words in those definitions matter: "line" — whether line current and line voltage are used or per-phase quantities — and "mean" — it measures mean torque, without cogging or ripple. Clause 5.18 of the same standard gives the measurement equation Ke = U / ((2π/60)·n), where U is the measured line back-EMF (V) and n the no-load speed (r/min); that is the original formula of the drag-test method.

From flux linkage to the constants there are only two coefficients. For a sine-wave PMSM in the dq model, the permanent-magnet linkage ψf (Wb) and the quadrature-axis current iq (A) produce torque:
T = 1.5 · p · ψf · iq (N·m, surface-mounted, id = 0)
where p is the pole-pair count and 1.5 is the three-phase combination factor. Hence the torque constant defined on peak current:
KT = 1.5 · p · ψf (N·m/A, peak basis)
The phase EMF peak is E_ph,peak = p · ψf · ω_m (ω_m the mechanical angular speed in rad/s), so the back-EMF constant defined on phase peak is:
KE,ph,peak = p · ψf (V·s/rad)
Their ratio is KT / KE,ph,peak = 1.5. If KE is defined on line-to-line RMS voltage instead:
KE,LL,rms = (√3/√2) · p · ψf ≈ 1.2247 · p · ψf
and KT / KE,LL,rms = 1.5 / 1.2247 ≈ 1.2247, exactly √1.5. The coefficients come entirely from the basis, not from some second flux linkage.

#### Why they are equal in SI
Torque comes from "linkage × current," back-EMF from "linkage × angular speed"; for one machine and one linkage, mechanical power T·ω and electrical power (E times current) must agree. Cancelling current and angular speed on both sides leaves KT equal to KE. An apparent "inequality" is usually not physics but ununified units or bases: V/krpm on one side and V·s/rad on the other, or peak current on one side and RMS on the other.

#### When the numerical equality actually holds
Textbooks and datasheets often say "KT equals KE in SI," and that holds when both constants are defined on the same port and the same quantity: both line, both peak (or both RMS), both on mechanical angular speed. The coefficient differs by machine type: for a square-wave (120° two-phase conduction) machine defined on line quantities, KT and KE,LL are numerically equal; for a sine machine on phase peak, KT = 1.5 · KE,ph,peak; on line RMS, KT and KE,LL,rms differ by √1.5. So align the basis before comparing two datasheets.

#### Worked example: p = 4, ψf = 0.08 Wb, the whole chain
Take typical values p = 4 and ψf = 0.08 Wb (varying with magnet grade, air gap and pole arc):
- KT = 1.5 × 4 × 0.08 = 0.48 N·m/A (peak-current basis)
- KE,ph,peak = 4 × 0.08 = 0.32 V·s/rad; in V/krpm: 0.32 × 104.7 ≈ 33.5 V/krpm
- KE,LL,rms = 1.2247 × 4 × 0.08 ≈ 0.392 V·s/rad ≈ 41.0 V/krpm
- At 3000 r/min the line back-EMF RMS is E = 0.392 × (3000 × 2π/60) = 0.392 × 314.2 ≈ 123 V
- With 100 A peak current, torque T = 0.48 × 100 = 48 N·m
- On a 400 V bus, the SVPWM linear-range line-voltage RMS limit is about 0.707 × 400 ≈ 283 V; with 10% margin, 255 V, the base speed is about 255 / 0.392 × 9.549 ≈ 6200 r/min (9.549 converts rad/s to r/min)
This chain closes the selection loop: KT sets current, KE sets voltage, and one ψf sets both, so base speed and peak torque are inherently in tension.

#### The unit-conversion traps
Industrial datasheets often use V/krpm (volts per thousand revolutions per minute). On mechanical angle, 1 krpm ≈ 104.7 rad/s, so 1 V·s/rad ≈ 104.7 V/krpm. Multi-pole machines also require knowing whether the constant is defined on mechanical or electrical angle — a factor of the pole-pair count apart. Write the unit and the basis down before converting. Three common conversions: 1 V·s/rad = 104.7 V/krpm; 1 N·m/A on peak current equals 1/√2 ≈ 0.707 N·m/A on RMS current, so a datasheet quoting "KT = 0.48 N·m/A" without a basis may really mean 0.34 on RMS; a constant on electrical angle is p times the mechanical-angle value, a factor of 4 at p = 4. The third is the classic field error: the controller works in electrical angular speed while the datasheet is on mechanical angle, and one multiplication or division loses the pole-pair count.

#### The designer's meaning
KT and KE are bound by the same flux linkage: raising KT (saving current at the same torque) necessarily raises KE (costing more voltage at the same speed). "Current saved, voltage billed" is settled at the constant level; later changes to turns, magnets and weakening all trade inside this pair.

Concretely, three design handles: turns N scale ψf roughly linearly, so KT and KE rise together and base speed falls proportionally, at the cost of copper loss growing as N² and of slot fill; magnet grade (remanence Br) and air gap set the ceiling of ψf, and a higher grade raises both KT and KE at the cost of price and high-temperature demagnetization risk; pole pairs p scale both KT and KE, so a multi-pole machine has a large constant and good low-speed torque but a higher electrical frequency f_e = p·n/60, loading iron loss and controller bandwidth. None of the three improves torque density and base speed at once — that is the direct consequence of the constants being bound together.

An analogy: KT and KE are two faces of one coin, one printed "torque/current," the other "voltage/speed." Where it fails: a coin's two faces are always equal in value, while KT and KE are equal only in SI and on the same basis — change units and a conversion factor appears.

#### Measurement: drag test, locked-rotor test and three field cautions
GB/T 22669-2008 "Test methods for three-phase permanent magnet synchronous motors", clause 6.3, specifies no-load back-EMF measurement, recommending the drag method (a prime mover drives the machine under test with windings open, measuring line voltage) or the minimum-current method; from line voltage U and speed n, KE = U/ω. Clause 5.18 equation (2) of GB/T 30549-2014 gives the same basis: Ke = U/((2π/60)·n). The torque constant is measured locked-rotor with DC (or d/q current) fed in, reading mean torque on a torque meter; GB/T 22669-2008 requires torque-meter accuracy not lower than class 0.5 for general tests, class 0.2 for efficiency by method B. Three cautions: temperature — the remanence temperature coefficient of NdFeB is about −0.11%/K (typical), so a cold and a hot KE measurement differing by 8%–10% is normal, and the winding temperature must be recorded; speed must be steady and voltage read on a true-RMS meter or power analyser, confirming a near-sine line voltage under PWM; measure all three phases, and over 2% unbalance (typical) points first to uneven magnetization or winding connections. Verification and testing belong to t9's [[back-emf-test]].

#### Failure modes and field criteria
- Wrong KE basis (phase/line, peak/RMS, mechanical/electrical): a datasheet on phase peak fed into a controller expecting line RMS is off by 0.816 or 1.22; the symptom is early voltage saturation at high speed and a field-weakening point well below design, or current that cannot be used fully. Criterion: back-calculate KE from measured line RMS voltage at one speed; over 5% deviation from the datasheet, check the basis before blaming the machine.
- KT low: more current for the same torque, higher temperature rise and copper loss. Criterion: measured mean torque deviating over 5% (typical) from KT × iq, with balanced three-phase current and normal back EMF.
- Demagnetization: back EMF at the same speed down over 5% from the factory value, current up at the same torque, and an asymmetric no-load EMF waveform; check especially after high-temperature operation or a short circuit (mechanism in 342 short-circuit demagnetization).
- Temperature drift: an 8%–10% KE difference between cold and hot states (−0.11%/K over roughly 80 K) is not a fault, but voltage margin must be reserved for the hot state.
- Three-phase unbalance: over 2% (typical) in no-load back EMF, usually uneven magnetization, a turn-count error or a connection error.
- Mistaking cogging or ripple for a KT error: the constant governs mean torque only; peak-to-peak fluctuation belongs to [[torque-ripple]] (326).

#### How to use the standard clauses
GB/T 30549-2014 "General specification for permanent magnet AC servo motors" is the source of the definitions and the measurement equation: the torque and back-EMF constant definitions and clause 5.18 equation (2) (the frame-size range per the standard text). GB/T 22669-2008 "Test methods for three-phase permanent magnet synchronous motors" is the source of "how to test": clause 6.3 no-load back-EMF measurement and torque-meter accuracy classes. GB/T 18488-2024 "Drive motor system for electric vehicles" is the source of "vehicle requirements": peak torque, continuous torque and torque control precision, with specific limits per the standard text. A selection report quoting constants must state three things: the basis (phase/line, peak/RMS, mechanical/electrical angle), the measurement method (drag or locked-rotor) and the measurement temperature (converted to 20 ℃ or stated as measured).

#### Common variants (typology)
By magnetic circuit: an SPM (surface-mounted) machine's ψf barely changes with id, giving good KT linearity; an IPM (interior) machine has reluctance torque, with the full expression T = 1.5·p·[ψf·iq + (Ld − Lq)·id·iq], so KT is constant only at id = 0 or a fixed current angle — the datasheet value is usually an equivalent near the MTPA point.
By EMF waveform: a sine machine defines KE on phasors and must state peak or RMS; a square-wave (BLDC) machine defines it over 120° two-phase conduction, where KT and KE,LL are numerically equal but commutation produces torque ripple.
By control: at id = 0, KT is simply 1.5·p·ψf; under MTPA the equivalent KT rises slightly with load (reluctance contribution); in field weakening id < 0 and the terminal voltage is held down, so KE's apparent value falls with speed — a control effect, not demagnetization.
By unit convention: Chinese industrial datasheets mostly use N·m/A with V/krpm, European and American servo datasheets N·m/A (RMS) with V/krpm (line-to-line), and Japanese sheets sometimes V/rpm; one machine can be described by four or five numbers, so unify the basis before comparing.
Boundary: the constants hold only in the linear region; saturation and weakening dynamics belong to the control model; the link to ψf belongs to [[air-gap-flux-and-psi-f]], the voltage constraint to [[voltage-equation-and-emf-limit]], verification to t9's [[back-emf-test]], and vehicle targets to t8's [[requirements-and-specs]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Relationship flow of KT and KE: one permanent-magnet flux linkage ψf splits into two branches, the left through KT giving T = KT·iq and the right through KE giving E = KE·ω, with the basis conversion noted at the bottom">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <rect x="155" y="24" width="90" height="30" rx="3" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/>
  <text x="200" y="44" text-anchor="middle" font-size="13" fill="var(--text)">ψf (Wb)</text>
  <line x1="200" y1="54" x2="200" y2="74" stroke="var(--gray-5)" stroke-width="1.5"/>
  <line x1="85" y1="74" x2="315" y2="74" stroke="var(--gray-5)" stroke-width="1.5"/>
  <line x1="85" y1="74" x2="85" y2="90" stroke="var(--brand)" stroke-width="1.5"/>
  <path d="M81 85 L89 85 L85 93 Z" fill="var(--brand)"/>
  <line x1="315" y1="74" x2="315" y2="90" stroke="var(--orange)" stroke-width="1.5"/>
  <path d="M311 85 L319 85 L315 93 Z" fill="var(--orange)"/>
  <rect x="30" y="92" width="110" height="32" rx="3" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/>
  <text x="85" y="113" text-anchor="middle" fill="var(--brand)">KT (N·m/A)</text>
  <rect x="260" y="92" width="110" height="32" rx="3" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.5"/>
  <text x="315" y="113" text-anchor="middle" fill="var(--orange)">KE (V·s/rad)</text>
  <line x1="85" y1="124" x2="85" y2="140" stroke="var(--gray-5)" stroke-width="1.5"/>
  <path d="M81 134 L89 134 L85 141 Z" fill="var(--gray-5)"/>
  <line x1="315" y1="124" x2="315" y2="140" stroke="var(--gray-5)" stroke-width="1.5"/>
  <path d="M311 134 L319 134 L315 141 Z" fill="var(--gray-5)"/>
  <text x="85" y="160" text-anchor="middle" font-size="13" fill="var(--text-2)">T = KT·iq</text>
  <text x="315" y="160" text-anchor="middle" font-size="13" fill="var(--text-2)">E = KE·ω</text>
  <text x="200" y="200" text-anchor="middle" fill="var(--text-3)">Same ψf: KT up, KE up; basis factor 1.5 / 1.22</text>
  </g>
</svg>
```

### 一句话
One ψf, two straight lines of equal slope: in SI units KT equals KE

### 演示注解

Figure: relationship flow from ψf to KT and KE (flow/relationship view) — the left branch governs torque, the right branch voltage, the bottom line notes the basis conversion.

### 使用场景
**什么时候用**
- Selection: estimating current from KT, checking voltage from KE
- Auditing datasheet parameters and filling in controller settings
- Diagnosing "not enough torque" or "voltage exceeded" selection errors

**什么时候不用**
- Dynamic calculation in weakening or deep saturation — constants hold only in the linear region
- Cogging and ripple analysis — those are fluctuations; constants govern means
- Induction machines — torque follows slip with no fixed KT

### 主线位置
当前: 2
标题: Grasp the principles
说明: Packing ψf into two engineering constants, the bridge from selection to control parameterization

1. Meet the pair —— KT for torque, KE for voltage
2. Keep the duality —— one ψf, equal in SI
3. Dodge the traps —— unify units and peak/RMS bases first
4. See the trade —— KT up means KE up throughout design

### 容易混淆
- vs **ψf itself**：ψf is the linkage seen by the winding (Wb); KT and KE are port-defined constants with phase and turn factors — same source, different names.
- vs **Peak versus RMS bases**：KT may be defined on peak or RMS current, a factor of √2 apart; datasheets must state which.
- vs **Rated values**：KT and KE are linear-region slopes; ratings are operating-point labels. Past saturation the slope falls and the constants fail.

### 选择题
A datasheet lists KE = 0.06 V·s/rad on mechanical angle. In V/krpm it is about?
- A. 0.06
- B. 6.3
- C. 60
- D. 104.7
答案: B
解析: See "The unit-conversion traps": 1 krpm ≈ 104.7 rad/s, so 0.06 × 104.7 ≈ 6.3 V/krpm. Confirm whether the constant uses mechanical or electrical angle before converting.

### 接下来学什么
- [[back-emf-test]] —— verifying KE by drag testing (t9)
- [[air-gap-flux-and-psi-f]] —— back to the constants' shared source ψf
- [[requirements-and-specs]] —— writing KT/KE into requirement targets (t8)

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed PM Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 30549-2014 General specification for permanent magnet AC servo motors: General Administration of Quality Supervision, Inspection and Quarantine; Standardization Administration of China, 2014 (definitions of the torque and back-EMF constants; clause 5.18 equation (2))
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors: General Administration of Quality Supervision, Inspection and Quarantine; Standardization Administration of China, 2008 (clause 6.3 no-load back EMF; torque-meter accuracy)
- GB/T 18488-2024 Drive motor system for electric vehicles: State Administration for Market Regulation; Standardization Administration of China, 2024 (peak and continuous torque, torque control precision)
