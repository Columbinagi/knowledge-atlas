## 218. PWM Modulation

- id: `pwm-modulation`
- 主题: `t2`

### 你可能会说

> The switches toggle tens of thousands of times a second — who sets that rhythm?

### 是什么
PWM (pulse-width modulation — comparing command values against a fixed-frequency carrier to produce pulse trains whose on-off duty follows the command) is power conversion's execution grammar. It exists because switches have only two states — fully on or fully off; intermediate outputs like "half voltage" and "three-quarters amplitude" can only be synthesized by adjusting the on-off time ratio (duty) so the average equals the command. On the implementation side it translates the voltage command computed by the controller into a set of switching functions: within each switching period the three high-side and three low-side switches rotate through a fixed sequence, and the duty sets that period's average voltage. The same tool also serves DC-DC converters, PFC stages and on-board chargers, only with different command sources (see [[dc-dc-converter]]).

### 别名
Pulse-width modulation, Carrier modulation, PWM control, SPWM/SVPWM (sinusoidal/space-vector PWM)

### 正文分点
#### Principle
The basic form is carrier comparison: the command is compared against a triangle carrier — command above carrier means on, otherwise off — so duty follows the command continuously and the output average tracks it. The justification is volt-second balance: over one switching period the pulse voltage times its on-time equals the command voltage times the period, so the inductor current has zero net change and the average voltage equals the command. The pulses are still square waves; only their width has been modulated by the command.

A three-phase inverter has only eight switching states: the six switches interlock high-to-low, and excluding shoot-through leaves six active vectors plus two zero vectors. The mainstream method, SVPWM, synthesizes the three-phase commands into a rotating voltage vector and builds it each period from two adjacent active vectors plus zero vectors — using a few fixed-direction vectors to assemble any direction and magnitude. Zero vectors and zero-sequence components produce no three-phase current, so that freedom can be exploited: SVPWM is mathematically equivalent to sinusoidal modulation with third-harmonic injection, which is why the linear range is raised.

From the same DC bus it extracts roughly 15% more voltage utilization than plain SPWM, which is its core value: in the linear range the SPWM phase-voltage peak reaches about Udc/2, while SVPWM reaches about Udc/√3 ≈ 0.577 Udc; the ratio 2/√3 ≈ 1.155, that is about 15% (calculated). With the bus voltage unchanged, SVPWM pushes the motor to a higher fundamental voltage.

#### What it does
It decides three things: output amplitude (duty), output frequency (the rhythm at which the command cycle changes), and the distribution of switching loss and harmonics (the carrier-frequency choice). Three frequencies are often confused but each governs something different: the control-loop frequency (how often the current loop computes), the sampling frequency (how often currents and voltages are measured), and the carrier frequency (how often the switches toggle). The usual practice is one or two samples per carrier period (single or double update), with compare values updated at the carrier peak or valley so a command step does not clip a pulse.

Carrier frequency is the central trade — higher gives smaller current harmonics, quieter operation and finer control, but raises switching loss and EMI (see [[emi-emissions]]); lower is the opposite. Ripple peak-to-peak can be roughly estimated as ΔI ≈ Udc·D·(1−D)÷(L·fsw) (indicative), i.e. inversely proportional to carrier frequency and proportional to bus voltage. Traction mainstream sits from a few kHz to around twenty kHz (common range as of 2026), right at the edge of human hearing — motor "whine" is its side effect.

Synchronization is mandatory: carrier and sampling share one time base and all phase legs share one carrier, so switching noise lands where expected and the sampling window can dodge switching instants. Sampling points are usually taken at the carrier valley or peak — near zero vectors, where ripple is smallest; single-shunt sampling reconstructs the three phase currents from a specific switching sequence (see [[current-sensing]]).

#### Dead time: why it is required and why it distorts
The high-side and low-side switches must have dead time between them: the two are connected in series between bus and ground, so simultaneous conduction is a bus shoot-through short and the devices overheat within microseconds. The driver inserts an interval with both devices off after turning one off and before turning the other on. During dead time the leg output is not set by the command but by current direction: with positive current it freewheels through the low-side diode and is pulled low; with negative current it freewheels through the high-side diode and is pulled high.

This produces a structural error: the error voltage approximately equals dead time ÷ switching period × bus voltage, with the direction flipping with current polarity; near current zero the error changes sign abruptly, forming zero-crossing distortion. At low speed and small current the dead-time share is largest, showing as torque ripple, crawl jitter and noise — the typical failure scene: bad dead time, too short and a shoot-through destroys devices, too long and low-speed waveforms distort so the motor crawls and jitters; on the "low-speed jitter" checklist, dead time sits next to position feedback.

Dead time is set from device turn-off time plus driver propagation delay plus margin: silicon IGBT modules commonly need microseconds (typically 1–3 μs, indicative), SiC devices can be pushed to hundreds of nanoseconds (typical order; check device datasheets and driver configuration — it may be fixed in hardware or configured in software, see [[gate-driver-ic]]). Compensation usually combines current-polarity detection with a voltage correction, hardest near zero crossing; current-observer schemes also exist. The rule is to use just enough — "longer dead time is safer" is an illusion, and too long eats minimum pulse width.

#### Key metrics or failure modes
Four anchors: carrier frequency (the loss/noise/harmonic balance), dead time (the both-off safety gap — too short shoots through, too long distorts output and causes low-speed jitter), voltage utilization (SVPWM's edge), and modulation ceiling (over-modulation trades torque for harmonics). Two easily missed constraints: minimum pulse width (the shortest pulse the driver can accept) and modulation margin (reserved for bus-voltage sag) — low-speed small commands and bus sag rely on them as backstops.

Modulation index is the normalized ratio of fundamental command amplitude to carrier amplitude: with the linear range fully used, the line-to-line fundamental peak equals bus voltage; going higher enters over-modulation, where the fundamental rises a little more but the waveform flattens, fifth and seventh harmonics grow and torque ripple increases; pushing on to six-step (square-wave) operation raises the fundamental about 10% above the linear limit (calculated), at the cost of all linear control. A bus sag thrusts the inverter into over-modulation and saturates the current-loop integrator, showing as output collapse and whine — so keep modulation margin and feed forward the bus voltage.

Other field issues: narrow-pulse loss (tiny duties swallowed by the minimum pulse width, so low-speed small commands output in steps); bus-voltage sensing error or feedforward lag (the same duty delivers a voltage off the command and torque drifts); desaturation or over-current protection forcing PWM off (see [[power-fault-protection]]), losing output instantly.

#### Modulation families and trade-offs
SPWM, SVPWM and third-harmonic injection are different implementations of one family: SPWM compares a sinusoidal command directly against the carrier — simplest and linear; SVPWM takes the space-vector view, equivalent to zero-sequence injection, gaining about 15% voltage utilization and a better switching sequence; third-harmonic injection adds a third harmonic to the sinusoid with the same effect. Traction almost always defaults to SVPWM, falling back to SPWM only when compute resources are extremely tight.

DPWM (discontinuous PWM — each period clamps one phase to the bus or ground and leaves it unswitched) rotates the clamped phase, cutting switching events by about one third and hence switching loss; the cost is worse ripple and harmonics, more audible low-speed noise. It appears in the high-speed field-weakening region, where back-EMF approaches the bus and switching loss dominates, then switches back to continuous PWM at lower speed.

Random PWM (frequency dithering) jitters the carrier frequency slightly, spreading switching harmonics over a wider band and lowering narrowband EMI peaks and tonal whine (see [[emi-emissions]]), at the cost of unstable ripple and harder filter design. Beyond that lies the modulation limit, square-wave (six-step) operation: minimum loss and maximum utilization, but the largest ripple and harmonics — used only briefly in the high-speed region.

#### Using it in the traction power chain
In the signal chain PWM sits between command and switch: FOC computes the dq voltage commands, inverse Park gives the stationary voltage vector, SVPWM picks the sector, computes the dwell times of adjacent vectors and zero vectors and converts them to three-phase duties; dead time is inserted and minimum pulse width shaped, then the gate driver drives the three-phase bridge (see [[foc-control]], [[gate-driver-ic]], [[traction-inverter]]).

Two engineering additions are needed: bus-voltage feedforward (normalizing duty by the measured bus voltage, otherwise a sag makes the same duty deliver less voltage and torque drifts) and an over-modulation strategy (limit early or hand over to square wave to avoid integrator windup). Common-mode voltage also originates here: zero-sequence injection makes the three output potentials jump together, and high dv/dt drives shaft currents through parasitic capacitance, so layout and bearing protection must be considered together (see [[emi-emissions]]).

Tune parameters in order: set the carrier ceiling from ripple and switching loss (constrained by junction temperature and cooling, see [[power-thermal-design]]), then set dead time from device and driver delays, then check minimum pulse width and maximum modulation index, and finally verify efficiency, noise and EMC on the bench. The parameters fight each other; there is no universal number — bench calibration and the technical specification decide.

#### When not to use it
Linear amplifiers chasing zero switching noise avoid PWM; very small power circuits are cleaner linear. PWM is the grammar of efficient high-power conversion — not the only grammar.

Resonant converters are the counterexample: an LLC varies gain by switching frequency or phase shift with duty nearly fixed — it needs the "resonant-tank rhythm", not width (see [[llc-resonant-converter]]); a very lightly loaded synchronous buck instead skips pulses to save switching events — a choice about whether to switch every period, beyond fixed-frequency PWM.

#### Boundary
Boundary: this card covers only how duty is generated and how the carrier and dead time are set. Vector control belongs to [[foc-control]]; inverter topology and devices to [[traction-inverter]], [[igbt]], [[sic-mosfet]]; gate driving to [[gate-driver-ic]]; switching loss and junction temperature to [[power-thermal-design]]; current sampling to [[current-sensing]]; EMI to [[emi-emissions]]; fault-induced PWM blocking to [[power-fault-protection]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Carrier comparison: a triangle carrier against a horizontal command line, crossings setting pulse widths; the pulse train below has duty tracking the command, whose average is the output">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Carrier comparison: on when command above carrier</text>
  <path d="M 30 80 L 60 40 L 90 80 L 120 40 L 150 80 L 180 40 L 210 80 L 240 40 L 270 80 L 300 40 L 330 80 L 360 40 L 380 62" fill="none" stroke="var(--gray-4)" stroke-width="2"/>
  <text x="294.4" y="34" font-size="12" fill="var(--text-2)">triangle carrier</text>
  <line x1="30" y1="58" x2="380" y2="58" stroke="var(--brand)" stroke-width="2"/>
  <text x="336" y="52" font-size="12" fill="var(--text-2)">command</text>
  <g fill="var(--brand)" opacity="0.8">
    <rect x="42" y="130" width="36" height="34" rx="2"/>
    <rect x="102" y="130" width="36" height="34" rx="2"/>
    <rect x="162" y="130" width="36" height="34" rx="2"/>
    <rect x="222" y="130" width="36" height="34" rx="2"/>
    <rect x="282" y="130" width="36" height="34" rx="2"/>
    <rect x="342" y="130" width="30" height="34" rx="2"/>
  </g>
  <line x1="30" y1="164" x2="380" y2="164" stroke="var(--gray-4)"/>
  <text x="40" y="124" font-size="12" fill="var(--text-2)">switch pulses (duty follows command)</text>
  <path d="M 30 196 h 350" stroke="var(--orange)" stroke-width="2"/>
  <text x="307.6" y="192" font-size="12" fill="var(--text-2)">average output</text>
  <text x="237.6" y="214" font-size="12" fill="var(--text-2)" text-anchor="middle">dead time: the both-off safety gap — short shoots through, long distorts</text>
</svg>
```

### 一句话
PWM turns a two-state switch into a converter that outputs any intermediate value via duty — and SVPWM squeezes out another 15% of bus utilization.

### 使用场景
**什么时候用**
- Switch orchestration of inverters and DC-DC (nearly all conversion)
- Choosing carrier frequency when balancing noise, loss and harmonics
- Maximizing bus voltage utilization (SVPWM)
- Calibrating dead time and minimum pulse width (the main sources of shoot-through risk and low-speed jitter)
- Designing current-sampling timing (carrier synchronization, single-shunt reconstruction)
- Switching to DPWM or square wave in the high-speed field-weakening region for efficiency

**什么时候不用**
- Linear amplifiers requiring zero switching noise
- Very small power where linear is cleaner
- Resonant converters (an LLC varies frequency or phase, duty nearly fixed)
- Very light load where standby loss matters (pulse skipping, hiccup mode saves more)

### 主线位置
当前: 3
标题: Power chain: battery to wheels
说明: PWM belongs to control and modulation — FOC's commands become switch pulses here

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **FOC**：FOC computes "what voltage to apply" (see [[foc-control]]); PWM works out "how to assemble it from switches" — commander versus executor.
- vs **Carrier vs sampling frequency**：the carrier is the switching rhythm (power side), the sampling frequency is the control-loop rhythm (software side) — often multiples of each other but distinct concepts.
- vs **PFC's PWM**：in PFC the command comes from the current-shaping target (see [[pfc-circuit]]), in traction from the torque target — same tool, different missions.
- vs **DPWM**：DPWM is a loss-saving variant of PWM (one phase is clamped and left unswitched every period) — fewer switching events at the cost of ripple and harmonics; a low-loss gear of the same tool, not a different modulation objective.

### 选择题
A motor jitters visibly at low-speed crawl but runs fine at speed. Which check is most direct?
- A. Whether the dead time is too long, distorting low-speed voltage waveforms
- B. Replace the DC-link capacitor
- C. Push the carrier frequency to the limit
- D. Lower the switching frequency
答案: A
解析: During dead time both switches are off and the output voltage follows current direction — at low speed and small current the dead-time distortion dominates, the classic "low-speed jitter" cause; dead time too long distorts, too short shoots through, a double-edged parameter. B is unrelated, C worsens loss and cannot fix zero-crossing distortion, D magnifies current ripple. Check the dead-time setting and current-polarity detection first, then position feedback.

### 接下来学什么
- [[foc-control]] —— upstream of the commands
- [[traction-inverter]] —— PWM's executor: the three-phase bridge
- [[emi-emissions]] —— switching rhythm and electromagnetic emissions

### 来源
- Converter modulation techniques textbook (name reference)
- SVPWM algorithm application notes (name reference)
