## 906. Back-EMF Test

- id: `back-emf-test`
- 主题: `t9`

### 你可能会说

> Spin the motor unpowered and measure voltage — what does that actually tell? Does a slight phase difference matter?

### 是什么
The back-EMF (EMF: the voltage induced in the stator windings by the turning rotor magnets) test drives the unpowered motor with another machine and captures each phase's EMF: judging magnitude (KE), waveform (sinusoidality/harmonics) and three-phase balance — the test most able to expose magnetic-circuit problems in both routine and type testing of PM machines (see [[test-overview|Test Overview]]).

### 别名
EMF test、No-load back-EMF、Drive-test EMF、Generator-method test

### 正文分点

#### What it measures — and why it must be driven
The open-circuit back-EMF test answers exactly three questions: is the magnitude high enough (KE, the back-EMF constant), is the waveform sinusoidal enough (harmonic content), and are the three phases balanced? An unpowered PM motor produces no electromagnetic torque and cannot spin itself, so a second machine has to drag it to a defined speed before the windings show a readable induced voltage — that is why the drive method exists. Skip this test and magnetic-circuit defects only surface later as "low torque, high temperature rise, controller derating" on a loaded machine, at which point localization means tearing into the rotor. Every reading must also be normalized: open-circuit EMF is approximately proportional to speed (E ≈ KE·ω), so one motor reads very different volts at 500 r/min and 3000 r/min; reports are normalized to V/(1000 r/min), otherwise batches and test benches are not comparable (see [[back-emf-basics|What Back-EMF Is]]).

#### How it runs: wiring, conditions, sampling
- **Conditions**: tested motor open on all three phases, no controller and no load; drive motor held at the agreed points, commonly 1000 r/min and 3000 r/min (low speed reads the magnetic circuit, high speed reads the waveform), with speed ripple preferably within ±1%.
- **Wiring**: three voltage channels of a scope or transient recorder on the phase leads. If the star point is not brought out, only line EMF is measurable — state clearly whether "line" or "phase": line voltage is √3 times phase voltage, and mixing the two puts a 73% error into the magnitude, the most common report accident.
- **Sampling**: fundamental frequency f = p·n/60 (p pole pairs, n speed). At 4 pole pairs and 3000 r/min, f = 200 Hz; to see the 50th harmonic (10 kHz) the sampling rate should be at least 10× the highest harmonic of interest, i.e. ≥100 kHz, with the anti-alias filter on.
- **Coupling**: rigid coupling or direct shaft-to-shaft connection; a flexible coupling's torsional ripple modulates speed into the waveform. GB/T 18488-2024, *Drive motor systems for electric vehicles*, 6.3.1.5 makes the same point for comparable measurements: torque and speed should be measured directly at the shaft extension, rigidly connected to the measuring device.
- **Records**: speed, three-phase RMS/peak voltages and winding temperature together. Magnet Br has a negative temperature coefficient (NdFeB typically −0.11% to −0.12% per °C, grade-dependent), so cold and hot EMF are different numbers and the report must state the condition.

#### Criteria: a threshold for each reading
- **Magnitude**: KE inside the design window; against the first article, a typical criterion is a back-EMF-constant deviation ≤±5% (typical value; varies with supplier and product technical file, likewise below). On a miss, check magnet grade and magnetizing first, then turns per phase.
- **Balance**: phase-to-phase spread of the three EMFs (or three line voltages), typically ≤5%. A single low phase points to magnet sorting or under-magnetizing at that position; all three low points to overall magnetizing or demagnetization (see [[magnet-measurement-sorting|Magnet Measurement and Sorting]]).
- **Waveform**: judge sinusoidality by THD or the 5th, 7th, 11th, 13th harmonic content; a typical design target is line back-EMF THD ≤3%–5% (design-dependent). The key is whether the harmonic spectrum moves with speed: harmonics that stay put come from pole arc, bridge saturation or magnetizing direction; components that move with speed usually come from sampling, filtering or drive-side interference.
- **Worked example**: a motor reading 210 V RMS line voltage at 3000 r/min has KE ≈ 70 V/(1000 r/min); the same machine should read ≈70 V at 1000 r/min, and a >±5% deviation should send you to the test bench before blaming the motor.

#### How to read the standards
GB/T 22669-2008, *Test procedures for three-phase permanent magnet synchronous machines*, 6.3 lists "no-load back-EMF measurement" as a test item specific to PM synchronous machines, gives the drive (back-driving) method and the minimum-current method, and recommends the former; its 4.2.3 requires general test torque meters (dynamometer plus transducer) to be accuracy class 0.5 or better, which bounds how trustworthy the magnitude reading is. The standard applies to line-start three-phase PM synchronous machines, not to synchronous machines with DC field windings; a vehicle PMSM fed by an inverter may refer to its methods but is not mandatorily covered. IEC 60034-1:2017, *Rotating electrical machines – Part 1: Rating and performance*, states tolerances for quantities such as voltage and frequency by grade — consult the standard text and the product technical file for actual values, and do not transplant them into batch EMF criteria. GB/T 22669-2008 sets no unified limit for three-phase unbalance; "≤5%" is a supplier technical-file figure and the report should say so.

#### Common variants (typology)
| Method | Hook-up | Strength | Cost / limitation | Typical use |
|---|---|---|---|---|
| Back-driving (standard-recommended) | Drive motor, rigid coupling, tested motor open | Controllable speed, clean waveform, multiple points | Needs a bench and alignment; coupling ripple pollutes the trace | Type testing, end-of-line sampling |
| Minimum-current method | Tested motor fed via controller/supply, current trimmed to near zero | No drive bench; workable in the field | Non-zero current; controller dead time and carrier harmonics pollute the waveform; poor speed accuracy | Field re-check without a bench |
| Loaded generator method | Tested machine as generator into an adjustable load | Measures voltage regulation under load | Armature reaction alters the air-gap field; not open-circuit EMF | Generator-condition verification |
| Routine quick check vs full type test | Magnitude and balance only vs full waveform and harmonic spectrum | Cycle time vs depth | Quick check misses structural harmonics; full test consumes bench hours | 100% end-of-line vs new-design qualification |

#### Failure and field criteria: symptom → mechanism → evidence → re-test → correction
1. **One phase clearly low, the other two normal**: the magnets at that phase's positions have low Br, are under-magnetized or mis-sorted; evidence is the single low phase with the rest normal and a surface-flux reading below the batch mean on those poles; re-test with qualified magnets from the same batch makes it disappear; fix by re-sorting on surface flux and re-magnetizing. This differs from a wrong turn count, which usually shifts all three phases off design and also shows a resistance anomaly, whereas a magnet problem moves only one phase.
2. **All three low, worse when hot**: irreversible demagnetization (high temperature plus demagnetizing field); evidence is a cold reading already >5% below the first article, a further drop when hot, flat-topped waveform peaks, and a KE that never returns to the cold value; re-test at operating temperature against the historical curve; fix by raising the magnet temperature grade or revising the magnetic design — re-magnetizing will not repair it.
3. **THD above the design value with a fixed harmonic spectrum**: pole-arc factor, bridge saturation or magnetizing-direction deviation; evidence is high 5th/7th harmonics that do not move with speed; re-test at the same speed to exclude interference; the fix belongs to the electromagnetic design and magnet assembly, not to the test.
4. **High-frequency spikes on the waveform**: usually the drive inverter's carrier, scope common-mode or a ground loop; evidence is spike frequency equal to the drive-side carrier and disappearance on a line-frequency drive; fix shielding and single-point grounding — do not fail the motor.
5. **Normal EMF but low torque on the machine**: open-circuit EMF only proves the magnetic circuit is healthy at no load; load capability also depends on current, saturation and the controller, so move on to [[torque-speed-curve-test|Torque–Speed Curve Test]].

Boundary: this card covers only the drive-method open-circuit EMF test and its reading; what back-EMF is belongs to [[back-emf-basics]], the constants to [[kt-and-ke-constants]], and the waveform criteria to [[back-emf-waveform-sine-vs-trapezoid]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Back-EMF test by the drive method (orthographic view): a drive motor spins the unpowered tested motor, whose leads feed a scope showing three phase-shifted sine waves">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="78" cy="104" r="30" fill="var(--bg-soft)" stroke="var(--gray-5)" stroke-width="2.2"/>
    <text x="78" y="99" text-anchor="middle" fill="var(--text)">Drive<tspan x="78" y="114">motor</tspan></text>
    <line x1="108" y1="104" x2="166" y2="104" stroke="var(--gray-4)" stroke-width="2.2"/>
    <circle cx="196" cy="104" r="30" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2.2"/>
    <text x="196" y="99" text-anchor="middle" fill="var(--text)">Tested<tspan x="196" y="114">motor</tspan></text>
    <line x1="226" y1="104" x2="240" y2="104" stroke="var(--brand)" stroke-width="1.6"/>
    <rect x="240" y="40" width="136" height="100" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <path d="M250 88 q8 -16 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="var(--brand)" stroke-width="2"/>
    <path d="M250 100 q8 -16 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="var(--orange)" stroke-width="1.6"/>
    <path d="M250 112 q8 -16 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="var(--purple)" stroke-width="1.6"/>
    <text x="308" y="168" text-anchor="middle" fill="var(--text-2)">Three-phase waves</text>
    <line x1="308" y1="156" x2="308" y2="140" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="192" text-anchor="middle" font-size="12" fill="var(--text-2)">Three verdicts: magnitude · waveform · balance</text>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Record and normalize speed · magnetic faults surface here</text>
  </g>
</svg>
```

### 一句话
Spin it unpowered: magnitude, waveform and phase balance each expose one magnetic fault.

### 演示注解

Figure note: orthographic view — test-rig layout of drive motor and tested motor.

### 使用场景
**什么时候用**
- Consistency verdicts after magnet assembly and magnetizing
- Waveform and harmonic verification in type testing
- Localizing "low torque / phase imbalance" to the magnetic side

**什么时候不用**
- Winding-side issues (resistance, insulation) — their own cards
- Control-side issues — part 4's domain
- Mechanical side — the vibration and noise test

### 主线位置
当前: 5
标题: Verify on the ground
说明: The magnetic circuit's physical: three readings, three criteria

1. Steady drive —— record and normalize
2. Judge magnitude —— the KE window
3. Judge waveform —— harmonics and sinusoidality
4. Judge balance —— phase spread

### 容易混淆
- vs **No-load loss test**：EMF measures "voltage", not "losses"; no-load loss needs input power — same spin state, different measured objects.
- vs **Loaded generator test**：the EMF test is open-circuit (no load); loaded generation is another test class — this card covers open-circuit EMF only.
- vs **Measured KT**：KT comes from the torque-current relation (loaded); KE from spinning EMF — theoretically related, experimentally different footings.

### 选择题
One phase of the back-EMF reads clearly lower. The most likely cause?
- A. Poor winding insulation
- B. Weak or under-magnetized magnets at that phase's magnet positions
- C. Bearing wear
- D. A loose fan cowl
答案: B
解析: Phase EMF follows the flux that phase links: a single low phase points straight to that position's magnets (sorting drift / under-magnetizing) or that phase's turn count; insulation, bearings and the cowl do not change EMF magnitude.

### 接下来学什么
- [[magnet-inspection-after-magnetizing]] —— the assembly-side confirmation when EMF misses
- [[back-emf-waveform-sine-vs-trapezoid]] —— where the waveform criteria come from

### 来源
- 《三相永磁同步电动机试验方法》Test procedures for three-phase permanent magnet synchronous machines, GB/T 22669-2008, Cl. 6.3 No-load back-EMF measurement and Cl. 4.2.3 torque-meter accuracy class: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2008
- 《电动汽车用驱动电机系统》Drive motor systems for electric vehicles, GB/T 18488-2024, Cl. 6.3.1.5 shaft-end torque/speed measurement and rigid connection: State Administration for Market Regulation, Standardization Administration of China, 2024
- IEC 60034-1:2017 Rotating electrical machines – Part 1: Rating and performance: International Electrotechnical Commission, 2017
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. (1997; 2016 reprint), Ch. 6 “Basic theory of PM synchronous machines”, 6.3 “Steady-state performance”: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
