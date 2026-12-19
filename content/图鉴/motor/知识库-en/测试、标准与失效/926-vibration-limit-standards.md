## 926. Vibration Limit Standards

- id: `vibration-limit-standards`
- 主题: `t9`

### 你可能会说

> How are the mm/s limits in the tables tiered? And what does one stricter grade cost?

### 是什么
Vibration limit standards give RMS vibration-velocity limits organized by "frame size × vibration grade" (current limit standards): limits are a grading language, and choosing a grade is an engineering decision — stricter grades cost more in balancing, bearings and assembly control.

### 别名
Vibration severity limits、Vibration grades、N/R/S grades、Vibration assessment

### 正文分点
#### The limit table is a function of three dimensions
A limit is not a single number but a three-dimensional table of "shaft-height group × mounting state × vibration grade": shaft height sets the machine's stiffness and mass, mounting state sets the support boundary, grade sets the width of acceptance. GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher – Measurement, evaluation and limits of vibration (identical to IEC 60034-14:2018) organizes assessment on exactly these three layers — for the same machine, the limits for free suspension and rigid mounting differ, and so do the limits for grade A and grade B. So the sentence "how many mm/s passes" does not hold on its own; all three coordinates must be supplied. Machines with shaft heights below 56 mm fall outside this standard's scope; their vibration requirements come from product standards or agreements — that is a scope boundary, not a licence to ignore vibration on small motors.

#### Why velocity is the main criterion
Vibration assessment uses RMS vibration velocity, because velocity carries both displacement and frequency information (v = ωx) and correlates well with vibration energy, part stress and noise across a broad band; displacement is sensitive at low frequencies and acceleration at high frequencies, each covering only one band, so neither suits a single cross-machine scale. This is also a substantive change from the 2008 edition of GB/T 10068-2020: measurement of vibration acceleration was deleted, leaving only displacement and velocity (clause 4.2 of that standard). In engineering practice the analysis band for RMS velocity is commonly 10–1000 Hz; the exact band and filter settings are per the standard's text — with a different band the same reading is not comparable, which is one of the most common sources of acceptance disputes.

#### Free suspension vs rigid mounting: fix the measurement state first
The limit tables distinguish "free suspension" and "rigid mounting": free suspension means the machine is elastically supported, with the support system's natural frequency low enough not to couple with the machine's rotational frequency (definition in 6.2); rigid mounting means the machine is bolted directly to a rigid foundation. The two states read differently because the foundation reacts back on the frame and changes the vibration transmission path. Rigid mounting has an additional pass criterion: the maximum vibration velocity at the feet must not exceed 30% of the value at the adjacent bearing (6.3.1.2; 25% in the 2008 edition) — exceeding it means the feet are not truly rigid and the mounting state is invalid, so the reading is void rather than evidence that the machine fails. The standard also gives a second rigid-mounting method (6.3.1.3) and states that for shaft heights of 132 mm and below rigid mounting is not considered, assessment being by free suspension. The state is not a free choice — the installed foundation decides it, so it must be pinned down in the agreement.

#### Grades A/B: severity of acceptance, not old vs new labels
The current standard uses two vibration grades: B is stricter, and grade A applies when there is no special requirement; grade B is specified when the user wants lower vibration (precision equipment, low-noise duty). The N, R and S grades of trade usage come from earlier editions or other industries' habits and must not be cited as current grades of this standard — contracts and nameplates should use A/B as written in the standard's text, never mixing two sets of labels in one table. The North American system is comparable but not interchangeable: NEMA MG 1-2016 Part 7 also uses grades A and B, but assigns limits by frame size (≤210 / >210) and by resilient or rigid mounting, in units of displacement mils peak-to-peak and velocity in./s peak, which is not the same basis as the mm/s RMS figures of GB/T 10068-2020; the numbers cannot be converted directly.

#### What the limits look like: the H>132 mm example
For machines with shaft heights above 132 mm: free suspension limits are 2.8 mm/s for grade A and 1.8 mm/s for grade B; the same machine under rigid mounting is 2.3 mm/s for grade A and 1.5 mm/s for grade B. Machines dominated by a twice-line-frequency component (typically two-pole machines) get a table-note relaxation: when a type test proves that component already exceeds 70% of the 2.3 mm/s (A) or 1.5 mm/s (B) limit, the limit may be relaxed from 2.3 to 2.8 mm/s and from 1.5 to 1.8 mm/s (per the standard's table note); judging strictly by the table without that component proof wrongly rejects such machines. Shaft vibration has its own table: relative shaft displacement and total mechanical plus electrical runout in μm — grade A gives 65 μm / 16 μm above 1800 r/min and 90 μm / 23 μm at or below 1800 r/min; grade B gives 50 μm / 12.5 μm and 65 μm / 16 μm. Values for the remaining shaft-height groups are per Tables 1 and 2 of the standard's text; this card does not copy the tables cell by cell.

#### The cost of a stricter grade: balancing, bearings, assembly
Choosing a stricter grade is not editing a number: three processes move up together. Rotor balancing precision moves up via the balancing quality grade (G), with permissible residual unbalance and number of correction planes determined per GB/T 9239.11-2025 Mechanical vibration — Rotor balancing — Part 11: Procedures and tolerances for rotors with rigid behaviour; bearings are selected by clearance and precision class; assembly control tightens coaxiality, end-bell spigot fits and foot flatness. The three differ in cost structure: balancing and bearings are directly priceable purchased parts and operations, while assembly control shows up mainly in cycle time and first-pass yield. Conversely, an over-loose grade is paid on the customer side — a grade-A machine may still be unusable on a precision spindle, optical equipment or low-noise duty. Grade selection follows the driven equipment's sensitivity to vibration and the agreement, not "stricter is better".

#### Measurement points, duty and the order of a verdict
A reproducible vibration verdict gets four things right: measurement points (bearing housing radial, usually horizontal and vertical, axial per agreement), mounting state (free suspension or rigid, including the 30% foot check), duty (speed, voltage, load; no-load or loaded per the standard's text), and instrumentation (analysis band and detection of RMS velocity). The order matters: confirm that the mounting state holds, then read the bearing housings, and only then compare against the limits — if the mounting state does not hold the reading is void, so fix the foundation before blaming the motor. The timing must also be agreed: cold vs hot and just-started vs stabilised readings can differ by a grade, so the agreement must state the state in which the verdict is taken — these are the two variables that cause most field disputes.

#### The acceptance interface: four elements, none optional
A vibration clause in an agreement must be independently reproducible, so it states at least four things: the limit standard's name plus edition, the vibration grade (A or B), the mounting state and measurement-point layout, and the measurement duty plus instrument band. Miss any one and buyer and supplier can reach different conclusions about the same machine: "vibration passes" alone says nothing; "≤2.8 mm/s" without saying free suspension or rigid mounting leaves 2.8 versus 2.3 — a 20% difference. Type tests and routine tests also differ: the twice-line-frequency relaxation needs type-test evidence of the component share, while routine tests can only judge by the already-confirmed basis. Citation discipline follows [[iec-60034-family|The IEC 60034 Family]]: number, year and title must all match; never write "per the national standard".

#### Failures and field criteria
Reading vibration trouble on site means first separating "the machine fails", "the mounting state is invalid" and "the criterion is wrong" — three categories with completely different responses:
- Foot vibration above 30% of the adjacent bearing: the mounting state is invalid (6.3.1.2); check bolt torque, shims and foundation stiffness first instead of failing the motor. After tightening, the reading often drops a grade.
- Velocity passes but acceleration or enveloped values keep rising: velocity is a whole-machine scale, so early bearing pitting may not show above the limit — this is "passing but degrading". Hand it to [[bearing-failure-analysis|Bearing Failure Analysis]] for spectrum and envelope trending; never close the case on a velocity pass.
- Vibration vanishes the moment power is cut and returns with power: the signature of electromagnetic vibration (twice line frequency, tooth harmonics); mechanical unbalance keeps decaying by inertia after power-off, so the two are distinguishable — attribution methods in [[vibration-noise-test|Vibration and Noise Test]].
- A sharp peak as speed sweeps through a particular value, falling away beyond it: resonance. Check support natural frequencies and critical speeds; no stricter grade suppresses resonance — change the support or avoid the speed.
- Contract says grade A but the site judges by grade B (1.8 mm/s): a false failure caused by a wrong criterion; check the agreement's edition and grade letter before remeasuring.
- Two readings on the same machine differ by a factor of two: check the mounting state first (is free suspension really suspended, is rigid really rigid) and the instrument band, not the machine.

#### Common variants (typology)
The same limit language splits into several variants by purpose; they differ in what is judged, how, and where the cost sits:

| Variant | What is judged | Typical occasion | Cost and risk |
|---|---|---|---|
| Free-suspension assessment | Whole-machine RMS velocity, foundation effects isolated | Factory test, type test | Needs elastic support; hard to reproduce on site |
| Rigid-mounting assessment | Whole-machine vibration plus the 30% foot check | Site acceptance, post-installation retest | Reading void when the feet are not truly rigid |
| Grade A | General acceptance | Ordinary orders with no special requirement | May not suffice for precision equipment |
| Grade B | Stricter acceptance | Precision equipment, low-noise duty | Extra cost in balancing, bearings, assembly |
| Shaft vibration (Table 2) | Relative shaft displacement and total runout, μm | High speed, sleeve bearings, direct-coupled equipment | Needs shaft probes; different basis from housing vibration |
| NEMA MG 1 basis | Displacement mils pk-pk, velocity in./s peak | Machines exported to North America | Not directly convertible to the GB basis |

Boundary: this card covers only how limits are tiered and how a grade is chosen; vibration mechanics belong to [[motor-vibration|Motor Vibration]], test methods and power-off attribution to [[vibration-noise-test|Vibration and Noise Test]], balancing processes to GB/T 9239.11-2025 and the rotor-balancing cards, and other specific limit values to the current standard's original text.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Vibration limit bar comparison (chart-class view, schematic): four limits for the same shaft height compared sideways — grade A free suspension 2.8 mm/s, grade A rigid mounting 2.3, grade B free suspension 1.8, grade B rigid mounting 1.5; longer bars mean wider limits, so grade and mounting state each cost one notch; values are the GB/T 10068-2020 example for shaft heights above 132 mm, not measured data">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="120" y1="44" x2="120" y2="180" stroke="var(--gray-4)" stroke-width="1.4"/>
    <line x1="112" y1="180" x2="340" y2="180" stroke="var(--gray-4)" stroke-width="1.4"/>
    <line x1="120" y1="180" x2="120" y2="185" stroke="var(--gray-5)" stroke-width="1"/>
    <line x1="180" y1="180" x2="180" y2="185" stroke="var(--gray-5)" stroke-width="1"/>
    <line x1="240" y1="180" x2="240" y2="185" stroke="var(--gray-5)" stroke-width="1"/>
    <line x1="300" y1="180" x2="300" y2="185" stroke="var(--gray-5)" stroke-width="1"/>
    <text x="120" y="196" text-anchor="middle" fill="var(--text-3)">0</text>
    <text x="180" y="196" text-anchor="middle" fill="var(--text-3)">1</text>
    <text x="240" y="196" text-anchor="middle" fill="var(--text-3)">2</text>
    <text x="300" y="196" text-anchor="middle" fill="var(--text-3)">3</text>
    <text x="120" y="36" fill="var(--text-3)">Limit mm/s (RMS velocity)</text>
    <rect x="120" y="52" width="168" height="20" fill="var(--brand)" fill-opacity="0.35" stroke="var(--brand)" stroke-width="1.2"/>
    <text x="112" y="66" text-anchor="end" fill="var(--text)">A free</text>
    <text x="294" y="66" fill="var(--brand)">2.8</text>
    <rect x="120" y="82" width="138" height="20" fill="var(--brand)" fill-opacity="0.35" stroke="var(--brand)" stroke-width="1.2"/>
    <text x="112" y="96" text-anchor="end" fill="var(--text)">A rigid</text>
    <text x="264" y="96" fill="var(--brand)">2.3</text>
    <rect x="120" y="112" width="108" height="20" fill="var(--purple)" fill-opacity="0.35" stroke="var(--purple)" stroke-width="1.2"/>
    <text x="112" y="126" text-anchor="end" fill="var(--text)">B free</text>
    <text x="234" y="126" fill="var(--purple)">1.8</text>
    <rect x="120" y="142" width="90" height="20" fill="var(--purple)" fill-opacity="0.35" stroke="var(--purple)" stroke-width="1.2"/>
    <text x="112" y="156" text-anchor="end" fill="var(--text)">B rigid</text>
    <text x="216" y="156" fill="var(--purple)">1.5</text>
    <text x="200" y="216" text-anchor="middle" fill="var(--text-3)">A wider than B, free wider than rigid (schematic)</text>
  </g>
</svg>
```

### 一句话
For the same frame, a stricter grade means a lower limit; price it before choosing.

### 演示注解

Figure note: Chart-class view (bar comparison, schematic): four limits for the same shaft height side by side; a longer bar accepts more vibration, and each step down in grade or mounting state tightens the number — values from the GB/T 10068-2020 example for shaft heights above 132 mm.

### 使用场景
**什么时候用**
- Setting vibration-grade clauses in agreements and nameplates
- Reading acceptance results (limit + points + duty)
- Judging "which grade's which clause" when vibration misses

**什么时候不用**
- Vibration mechanics — see [[motor-vibration|Motor Vibration]]
- Test methods — see [[vibration-noise-test|Vibration and Noise Test]]
- Specific limit values — the current standard's original (not carried here)

### 主线位置
当前: 4
标题: Verify on the ground
说明: The ruler for vibration verdicts: a three-term function sets the grade, four elements enter the agreement

1. Know the structure —— size group × grade, two dimensions
2. Know the main criterion —— RMS velocity
3. Choose by sensitivity —— against the cost curve
4. Four elements into the agreement —— standard/edition/grade/points+duty

### 容易混淆
- vs **A single number limit**：a limit is never "one number" — mm/s is meaningless apart from its size group and grade.
- vs **Velocity / acceleration / displacement**：assessment uses velocity; diagnosis uses acceleration and displacement — divided jobs (see [[vibration-noise-test|Vibration and Noise Test]]).
- vs **Noise limits**：vibration and noise are two systems with separate limits — a vibration-passing motor need not pass noise (and vice versa).

### 选择题
A motor drives a precision machine-tool spindle. How should the vibration grade be chosen?
- A. Normal grade suffices
- B. A reduced / special-low grade, checking that the added cost is acceptable
- C. Whichever is cheapest
- D. Grade is irrelevant to the load
答案: B
解析: Downstream sensitivity decides the grade: precision-driven machines take strict grades to protect machining quality, with the incremental cost of balancing, bearings and assembly checked — A and D ignore the load, C sees only money.

### 接下来学什么
- [[motor-vibration]] —— where vibration comes from and how to cut it
- [[nvh-targets-design]] —— the vibration clause inside NVH targets

### 来源
- IEC 60034-14:2018 Rotating electrical machines – Part 14: Mechanical vibration of certain machines with shaft heights 56 mm and higher – Measurement, evaluation and limits of vibration severity, International Electrotechnical Commission, 2018.
- GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher – Measurement, evaluation and limits of vibration, State Administration for Market Regulation and Standardization Administration of China, 2020 (identical to IEC 60034-14:2018; supersedes GB/T 10068-2008; acceleration measurement deleted, free-suspension definition and the rigid-mounting foot criterion changed from 25% to 30%, shaft heights of 132 mm and below exempt from rigid-mounting assessment).
- GB/T 9239.11-2025 Mechanical vibration — Rotor balancing — Part 11: Procedures and tolerances for rotors with rigid behaviour, State Administration for Market Regulation and Standardization Administration of China, 2025 (published 2025-08-01, effective 2026-02-01; permissible residual unbalance, number of correction planes, tolerance allocation).
- NEMA MG 1-2016 Motors and Generators, Part 7: Mechanical vibration, National Electrical Manufacturers Association, 2016 (grades A/B by frame size ≤210/>210 and resilient/rigid mounting; units of displacement mils peak-to-peak and velocity in./s peak).
