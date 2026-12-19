## 308. What Back-EMF Is

- id: `back-emf-basics`
- 主题: `t3`

### 你可能会说

> Once the motor spins, a voltage “pushing back” appears at the winding terminals. Who generates it, and why does it grow with speed?

### 是什么

Run the simplest experiment: disconnect the three-phase windings, spin the prototype at constant speed with another motor, and put a scope across any two phases. A near-sinusoidal voltage appears, and doubling the speed roughly doubles its amplitude. No supply is connected, yet a voltage comes out of the winding — that is back-EMF: the rotor magnets' field sweeps the stator winding, the linked flux keeps changing, and a voltage is induced.

### 别名
Back EMF、Counter-EMF、Induced back voltage、Rotation EMF

### 正文分点

#### First, a spin test
Disconnect the winding, drive the rotor to some speed by an external source, and measure the open-circuit phase voltage. Double the speed and the amplitude roughly doubles; reverse the rotation and the phase flips. This “amplitude follows speed” relation is back-EMF's most catchable feature. Note that the measurement is open-circuit: no current flows, so what you read is neither a resistive drop nor an inductive drop.

Three precautions make this test usable. First, measure at several speeds and fit amplitude against speed — the slope is the back-EMF constant. Second, record the magnet temperature, because the cold and hot slopes differ (see the temperature effect below). Third, look at the waveform on the scope: amplitude answers “how big”, but the shape carries harmonics and three-phase balance. If the machine has a resolver or encoder, note the electrical frequency too: f_e = p·n/60, with p pole pairs and n in r/min — for p = 3 at 3000 r/min that is 150 Hz. The electrical frequency is p times the mechanical one, and that factor is the source of every convention later in this card.

#### Flux linkage varies periodically
Every time the rotor moves one pole pitch, the flux linked by the winding swings from positive maximum to negative maximum and back. Because the linkage varies periodically, Faraday's law of induction puts a voltage across the winding. It is not charge “stored” in the winding; it is the flux change cashed in at the terminals.

Write it as a computable expression: the linkage of one phase varies approximately as λ = ψf·cos θe, so e = −dλ/dt = ωe·ψf·sin θe, where ωe = dθe/dt is the electrical angular speed in rad/s, equal to mechanical speed times pole pairs p. Taking the amplitude gives e_pk = ωe·ψf = p·ωm·ψf. The electrical angle travels p full turns per mechanical revolution, so the back-EMF frequency is p times the mechanical frequency — which is also why more pole pairs mean more voltage and higher frequency at the same speed.

#### The formula and its convention
The per-phase amplitude is e = ωe·ψf. Here e is the back-EMF, in volts (V), in plain words “the voltage the winding itself generates, opposing the supply”; ωe is the electrical angular speed, in radians per second (rad/s), in plain words “how many electrical degrees the field sweeps per second”; ψf is the PM flux linkage, in webers (Wb) (defined in [[air-gap-flux-and-psi-f]]). Check the units first: rad/s × Wb = 1/s × V·s = V, exactly. This is the amplitude convention; if you have mechanical angular speed, multiply by pole pairs p (dimensionless) first to get electrical speed, then by ψf.

Engineering practice prefers line-to-line RMS: e_LL,rms = √(3/2)·e_pk = √(3/2)·p·ψf·ωm. The three conventions (phase amplitude, phase RMS, line-to-line RMS) differ by √2 and √3; leave the convention unstated and the same machine can be reported with a “back-EMF” 41% or even 73% apart — the most common mismatch in the industry. The back-EMF constant KE packs this ratio: per thousand rpm of line-to-line RMS in V/krpm, or per mechanical angular speed in V·s/rad; converting between them is only a factor of 2π/60×1000.

#### Why “back”: a voltage budget
By Lenz's law the induced voltage always opposes the change of linkage. For a motor driven by a supply, that direction lands opposite the applied voltage and pushes current back into the supply — the faster the spin, the harder it pushes and the less current can enter. In per-phase phasor form: U = e + R·i + j·ωe·L·i, with R the phase resistance (Ω) and L the phase inductance (H). At low speed e is small and the voltage mostly drops across R and L; at high speed e becomes the largest term, and only what remains after subtracting it from the bus voltage decides how much current can still be pushed in. That is half the reason current cannot rise at high speed; the other half is reactance, see [[reactance-and-impedance]].

#### A worked example: the voltage budget of 0.08 Wb, 3 pole pairs
Still the sample machine from 306: ψf = 0.080 Wb, p = 3. At 1000 r/min, ωm = 104.72 rad/s and ωe = 314.16 rad/s, so the per-phase amplitude is e_pk = 314.16×0.080 = 25.1 V and the line-to-line RMS is e_LL = √1.5×25.1 = 30.8 V — that is where KE ≈ 30.8 V/krpm comes from. At 3000 r/min, e_pk = 75.4 V and e_LL = 92.3 V; at 12000 r/min, e_pk = 301.6 V and e_LL = 369 V.

Carry the budget to the bus: on a 400 V DC bus in the linear SVPWM region, the line-to-line RMS ceiling is about Udc/√2 = 283 V. Using KE = 30.8 V/krpm, back-EMF fills that 283 V at roughly 9200 r/min (calculated value, resistance and inductance drops ignored) — the order of magnitude of base speed, matching the 9200 r/min obtained another way in 306. Beyond that the drive must field-weaken or the design must use a smaller ψf; it is also why passenger-car motors with a 3000–6000 r/min base speed usually sit in the 0.05–0.15 Wb band (typical values).

Do not ignore the inductive drop either: with L = 0.3 mH (Ld/Lq typically 0.1–0.5 mH) and 200 A peak current, at 3000 r/min ωe·L·i = 314.16×0.0003×200 ≈ 18.9 V (amplitude), already a quarter of e_pk = 75.4 V. Estimating current from e alone is optimistic; what actually fills the voltage budget is the phasor sum of e and ωe·L·i (see [[voltage-equation-and-emf-limit]]).

#### It is both a load and a generator
In motoring it is a current gate; during coast-down or braking the supply is removed and it becomes a generator voltage, driving current back into the battery and recovering kinetic energy. One quantity, two uses — only the external circuit differs: in motoring the current opposes e and absorbs electrical energy; in generating it flows with e and delivers energy. The recovered power is easy to size: at 6000 r/min with e_LL = 185 V and 100 A RMS braking current, three-phase power is about √3×185×100×power factor ≈ tens of kilowatts (rough estimate, efficiency and power factor ignored). Whether the waveform is sine or trapezoid is in [[back-emf-waveform-sine-vs-trapezoid]]; the amplitude-to-speed ratio is packed into the back-EMF constant KE, see [[kt-and-ke-constants]].

#### What else back-EMF tells you: three field criteria
Back-EMF is the product of speed and linkage, so anything wrong with either leaves a trace in the open-circuit voltage — which makes it the cheapest diagnostic signal:
- Demagnetization: at the same speed and magnet temperature, the line voltage from back-driving is more than 5% below the factory baseline while the current for the same torque has risen noticeably (a common engineering recheck line is 10%) — the signature of permanent magnet demagnetization, mechanism in [[magnet-temperature-risk]].
- Inter-turn short: a locally shorted winding generates less voltage, showing up as three-phase open-circuit line voltages unbalanced by more than 2% (an empirical threshold; public standards give no unified figure), unbalanced no-load current and abnormal local temperature rise; in severe cases the overall back-EMF drops.
- Uncontrolled overvoltage at high speed: if the controller fails or active short-circuiting fails while the rotor is back-driven to maximum speed, the line-voltage peak = √2·e_LL (about 522 V at 12000 r/min in this example) can exceed the 400 V bus rating, and diode rectification pumps the bus into overvoltage. The design check must use the maximum speed; engineering practice often requires at least 10% margin on the back-EMF peak (an engineering convention, not a standard clause).

#### How standards measure and judge it
- Measurement: GB/T 22669-2008《三相永磁同步电动机试验方法》 Test procedures for three-phase permanent magnet synchronous machines, Clause 6 (no-load test) gives the no-load procedure; the back-EMF (open-circuit voltage) measurement falls under its “other tests” category, exact clauses per the standard text. GB/T 1029-2021《三相同步电机试验方法》 Test procedures for three-phase synchronous machines, Clause 6 (general tests) and Clause 14 (tests to determine parameters) support back-calculating ψf and KE.
- Automotive: GB/T 18488-2024《电动汽车用驱动电机系统》 Drive motor system for electric vehicles, Clause 5.2 specifies how input/output characteristics are declared and Clause 6.3 how they are measured; Clause 5.3 covers safety, and Clause 5.4.6.5 sets the peak torque/power duration at 10 s for M1 and N1 vehicles and 30 s for others. It constrains how much force the system delivers at which voltage and speed; back-EMF is the hidden variable inside.
- Judgement: no public standard gives a universal “back-EMF drop threshold for demagnetization”, so 5% and 2% are engineering experience lines. Put them in the technical agreement together with the measuring speed, magnet temperature and instrument accuracy, or the two sides will not agree on the numbers.

#### Common variants (typology)
Same-family motors differ in two places: waveform, and how the constant is reported.
By waveform there are three classes: sinusoidal back-EMF (distributed winding, SPM or IPM, driven by FOC, low harmonics, smooth torque); trapezoidal back-EMF (concentrated winding, square-wave drive, wide flat top, simple six-step commutation but large commutation torque ripple); and in-between non-ideal sine (surface magnets with concentrated winding, high harmonic content, a cogging feel at low speed). On the flat top e = ωe·ψf still holds, but “amplitude” means the flat-top height, the waveform factor differs, and the KE number changes with it (detail in [[back-emf-waveform-sine-vs-trapezoid]] and [[pmsm-vs-bldc-boundary]]).
By reporting convention there are four: phase amplitude V (peak), phase RMS V, line-to-line RMS V, and V·s/rad against mechanical angular speed. Drawings and technical agreements must state which one; the same 0.08 Wb, p = 3 sample can be reported as 25.1 V, 17.8 V, 30.8 V (per 1000 r/min) and 0.238 V·s/rad.

Where the analogy breaks: calling back-EMF “the motor generating its own electricity” is vivid, but it is not an independent generator: it has no separate field source — the field is the rotor magnets — and it cannot exist apart from the winding. The voltage survives a broken circuit, but as soon as a load is connected, current and terminal voltage constrain each other immediately. Another break: e = ωe·ψf describes the fundamental amplitude only; a real waveform carries 5th, 7th and other harmonics that leave the fundamental alone but change the relation between RMS and peak — so “amplitude” and “RMS” cannot be converted casually.


Boundary: this card covers only what back-EMF is, why it points backward and how its amplitude is calculated; the waveform shape belongs to [[back-emf-waveform-sine-vs-trapezoid]], its share of the voltage budget to [[voltage-equation-and-emf-limit]], measurement methods to t9's test cards, and position estimation and sensorless control to [[position-sensing-and-synchronism]].
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section schematic: rotor magnets spin with the shaft, a stator winding sits on the right with two terminals; electrical speed ω, induced voltage e, and its opposition to the applied voltage are labeled">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="120" cy="112" r="56" fill="none" stroke="var(--red)" stroke-width="4" stroke-opacity=".18"/>
  <circle cx="120" cy="112" r="68" fill="none" stroke="var(--gray-4)" stroke-width="10"/>
  <circle cx="120" cy="112" r="52" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.2"/>
  <path d="M100.6 70.3 A 46 46 0 0 1 139.4 70.3" fill="none" stroke="var(--orange)" stroke-width="11"/>
  <path d="M139.4 153.7 A 46 46 0 0 1 100.6 153.7" fill="none" stroke="var(--orange)" stroke-width="11"/>
  <path d="M161.7 92.6 A 46 46 0 0 1 161.7 131.4" fill="none" stroke="var(--purple)" stroke-width="11"/>
  <path d="M78.3 131.4 A 46 46 0 0 1 78.3 92.6" fill="none" stroke="var(--purple)" stroke-width="11"/>
  <circle cx="120" cy="112" r="13" fill="var(--text-3)" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="120" y="116" text-anchor="middle" fill="var(--bg)">shaft</text>
  <path d="M159 56.3 A 68 68 0 0 1 159 167.7" fill="none" stroke="var(--green)" stroke-width="10"/>
  <path d="M120 84 A 28 28 0 0 1 148 112" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(148 112) rotate(90)"/>
  <line x1="159" y1="56.3" x2="250" y2="50" stroke="var(--brand)" stroke-width="1.5"/>
  <line x1="159" y1="167.7" x2="250" y2="174" stroke="var(--brand)" stroke-width="1.5"/>
  <circle cx="250" cy="50" r="4" fill="var(--bg)" stroke="var(--brand)" stroke-width="1.5"/>
  <circle cx="250" cy="174" r="4" fill="var(--bg)" stroke="var(--brand)" stroke-width="1.5"/>
  <text x="8" y="40" fill="var(--orange)">Rotor magnets</text>
  <line x1="64" y1="36" x2="100" y2="70" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="8" y="100" fill="var(--brand)">ω (electrical)</text>
  <line x1="96" y1="96" x2="146" y2="102" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="250" y="40" fill="var(--brand)">Terminal e (V)</text>
  <line x1="248" y1="44" x2="254" y2="47" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="250" y="110" fill="var(--green)">Stator winding</text>
  <line x1="246" y1="106" x2="188" y2="112" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="250" y="84" fill="var(--red)">Air gap</text>
  <line x1="246" y1="80" x2="163" y2="76" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="214" text-anchor="middle" fill="var(--text-2)">e = ω·ψf: double speed, double voltage</text>
  </g>
</svg>
```

### 一句话
Spin the rotor and the stator terminals output an e that opposes the supply.

### 使用场景
**什么时候用**
- Explaining limited high-speed current and the constant-power region's origin
- Understanding why current reverses during coast-down regeneration
- Grounding KE constants and withstand-test metrics

**什么时候不用**
- Judging torque direction — the Ampere-force and dq-axis cards are more direct
- Waveform detail and measurement — the next card and t9's test card
- Induction rotors — slip induction is a different mechanism

### 主线位置
当前: 2
标题: Grasp the principles
说明: Fifth card: Faraday's law cashed in a machine; back-EMF becomes a constant you can calculate

1. Spin it once —— open the winding, drive at constant speed, measure the open-circuit voltage
2. Watch it change —— linkage varies periodically with angle
3. Read the formula —— e = ω·ψf, amplitude follows speed
4. Fix the direction —— Lenz's law opposes the supply
5. See the two uses —— gate and generator are one coin

### 容易混淆
- vs **Self-induction voltage**：self-induction comes from the winding's own current change (L·di/dt, where L is the winding inductance in H); back-EMF comes from the magnet linkage changing with angle — both can add on the same terminals.
- vs **Rotor induction in induction machines**：an induction rotor works by slip; a PMSM's back-EMF sits in the stator winding and is proportional to speed.
- vs **Terminal voltage**：terminal voltage results from the applied voltage, back-EMF and impedance drop acting together; back-EMF is only one term, so a terminal reading is not it directly.
- vs **KE constant**：KE packs the ratio of e to speed; the same machine reported in V/krpm line-to-line RMS and in V·s/rad amplitude gives two different numbers under one name.

### 选择题
A PMSM's speed doubles — how does its per-phase back-EMF amplitude change?
- A. Unchanged
- B. Roughly doubles
- C. Roughly quadruples
- D. Halves
答案: B
解析: e = ω·ψf with ψf fixed by magnets and turns, so doubling speed doubles the amplitude — the physical premise behind the KE constant.

### 接下来学什么
- [[back-emf-waveform-sine-vs-trapezoid]] —— the waveform shape behind the PMSM/BLDC split
- [[voltage-equation-and-emf-limit]] —— how back-EMF eats the voltage budget
- [[kt-and-ke-constants]] —— packing e = ω·ψf into an engineering constant

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 4 "AC Windings, Their EMF and MMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《电磁学》Electromagnetism, 4th ed., Ch. 5 "Electromagnetic Induction and Transient Processes": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- GB/T 22669-2008《三相永磁同步电动机试验方法》Test procedures for three-phase permanent magnet synchronous machines: General Administration of Quality Supervision, Inspection and Quarantine; Standardization Administration of China, 2008
- GB/T 1029-2021《三相同步电机试验方法》Test procedures for three-phase synchronous machines: State Administration for Market Regulation; Standardization Administration of China, 2021
- GB/T 18488-2024《电动汽车用驱动电机系统》Drive motor system for electric vehicles: State Administration for Market Regulation; Standardization Administration of China, 2024
- GB/T 755-2025《旋转电机 定额与性能》Rating and performance of rotating electrical machines: State Administration for Market Regulation; Standardization Administration of China, 2025 (effective 2026-02-01)