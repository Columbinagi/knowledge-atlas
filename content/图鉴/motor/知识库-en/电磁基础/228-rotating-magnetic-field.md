## 228. Rotating Magnetic Field

- id: `rotating-magnetic-field`
- 主题: `t2`

### 你可能会说

> The stator windings are fixed in the iron and never move, so why does a motor have a "rotating field"? And do induction and synchronous machines chase the very same field?

### 是什么
Place three identical coil groups 120° apart in space around the stator, then feed them three currents staggered 120° in time. Each group alone only swings in strength where it sits; the three together sum into a field of nearly constant amplitude that turns uniformly about the axis. That turning field is the rotating magnetic field. An induction rotor chases it but always lags a little; a synchronous rotor is held by it and runs at the same speed — two AC machine families sharing one root.

### 别名
Rotating MMF、Resultant field、Rotating field、Rotating magnetization wave

### 正文分点

#### First, an experiment: a compass needle turns by itself
Put a light compass needle inside the stator bore and feed the three-phase winding with balanced currents. The needle turns steadily in one direction, at a speed in fixed proportion to the current frequency; swap any two supply lines and it reverses at once. Nothing in the stator moves mechanically — the field is what turns. This is the most direct evidence that the rotating field is made by the three currents, not carried in by the rotor.

#### How three pulsating fields add into rotation
Each coil group makes a field of fixed direction whose strength swings with its current — a pulsating field. The groups are 120° apart in space and their currents 120° apart in time: when phase A peaks, the B and C contributions push the resultant vector between them; when B peaks, the resultant has turned another 120°. Spatial stagger × temporal stagger gives constant amplitude and uniform rotation. No mechanical motion is involved, only the pairing of two staggers.

#### How fast: synchronous speed
The field's revolutions per minute are called the synchronous speed n, in revolutions per minute (r/min). It depends on only two things: supply frequency and pole-pair count p (dimensionless — "how many N-pole pairs"). Higher frequency means faster; more pole pairs means slower, in inverse proportion. The conversion belongs to [[speed-frequency-pole-pairs|Speed, Frequency and Pole Pairs]]. This card adds only n and p; in plain words, n is "how many turns the field makes per minute", and p is "how many times N and S appear around the circle".

#### Both machine families chase it
In an induction machine, the rotor winding (or cage) moves relative to the field, induced currents appear, and the Ampere force drags the rotor along; the rotor always runs a little slower, and that difference is slip. In a synchronous machine, the rotor is a magnet or a DC field, and the rotating field grips it directly, giving exactly the same speed in steady state. The whole difference is "caught up or not"; the common premise is the rotating field. Hence this card is the fork between induction and synchronous.

Reversal also lands on the same sentence: swap any two supply lines and the phase order reverses, so the resultant field turns backward at once. Field "reversal by phase swap" on a three-phase machine is exactly this step. A single-phase machine has no natural rotating field and must manufacture a time phase shift (split-phase capacitor or shaded pole), which is why starting is its built-in challenge.

#### Where this analogy breaks
People picture the rotating field as "three people taking turns pushing a millstone". One failure: the three pushers hand over in turn, so the resultant direction jumps; the three-phase field is continuous, with a definite amplitude and direction at every instant. Another failure: the millstone is a solid body, while the rotating field is a distribution in space — nothing physically travels around a circle.

#### How to compute the resultant field: MMF, flux density, flux
Write the three pulsating MMF waves with their space and time arguments, add them, and the sum collapses into a single traveling term:
- f_A = F_φ·cos(ωt)·cos(θ)
- f_B = F_φ·cos(ωt−120°)·cos(θ−120°)
- f_C = F_φ·cos(ωt−240°)·cos(θ−240°)
- sum = (3/2)·F_φ·cos(ωt−θ)
Only the combination (ωt−θ) survives: the amplitude is constant and the phase advances along θ at a constant rate as t grows — the mathematical shape of a rotating wave. The per-phase fundamental amplitude is F_φ = 0.9·N·k_w·I/p (A per pole; N series turns per phase, k_w fundamental winding factor, p pole pairs), so the three-phase resultant is F₁ = 1.5×0.9 = 1.35·N·k_w·I/p.
Worked (calculated): N = 120 turns per phase, k_w = 0.92, magnetizing current component I_μ = 5 A, p = 2 → F₁ = 1.35×120×0.92×5/2 ≈ 373 A/pole.
One step further, the gap flux density fundamental amplitude Bδ = μ0·F₁/(k_c·δ): μ0 = 4π×10⁻⁷ H/m is the vacuum permeability and k_c the Carter factor (slot openings make the effective gap larger; typically 1.05–1.4 depending on slot opening to gap ratio). With δ = 0.5 mm and k_c = 1.15 → Bδ ≈ 0.815 T (calculated), which sits in the 0.6–0.9 T band common for small and medium induction machines (typical values, varying by manufacturer).
Then flux per pole Φ = (2/π)·Bδ·τ·L, with pole pitch τ = πD/(2p). D = 0.15 m, p = 2 → τ ≈ 0.118 m; core length L = 0.12 m → Φ ≈ 7.3 mWb (calculated).
Finally back to voltage: E = 4.44·f·N·k_w·Φ, f = 50 Hz → E ≈ 180 V (estimate). The phase voltage behind a 400 V line-to-line supply is 230 V — same order, the gap being saturation, leakage and design margin. This chain "MMF → flux density → flux → EMF" is a closed dimensional chain: change one link and every other link moves, which is exactly why electromagnetic design cannot tune one parameter alone.

#### Pole count and speed: n₁ = 60f/p, electrical versus mechanical angle
The synchronous speed is n₁ = 60f/p (r/min), with f the supply frequency in Hz and p the number of pole pairs. At 50 Hz: p=1 (2 poles) 3000, p=2 (4 poles) 1500, p=3 (6 poles) 1000, p=4 (8 poles) 750 r/min. Pole count is not a model designation; it is the knob that trades the same frequency for a different speed.
Electrical angle = p × mechanical angle: one mechanical revolution is p electrical cycles. Pole pitch τ = πD/(2p) is the arc length between neighbouring N and S poles — the very τ used above to compute flux per pole.
An induction rotor always runs below n₁; the slip is s = (n₁−n)/n₁. Slip is a design value, not an error: rated slip of small and medium induction machines is typically 1–5% (larger on small frames, smaller on large ones; typical values, varying by manufacturer), and at 50 Hz the slip frequency f₂ = s·f is about 0.5–2.5 Hz. At s = 0 the rotor turns with the field, no current is induced, hence no torque — an induction machine can never reach synchronous speed; that is physics, not manufacturing tolerance.
A synchronous machine runs exactly at n₁; load changes only swing the load angle, not the speed.

#### Why three phases must be symmetrical
A single phase on its own produces only a pulsating field. Represent it as two counter-rotating fields: F_φ·cos(ωt)·cos(θ) = (F_φ/2)·cos(ωt−θ) + (F_φ/2)·cos(ωt+θ) — forward and backward halves of equal amplitude. At standstill their torques cancel, so the starting torque is zero; that is why a single-phase induction machine must manufacture a time phase shift with a split-phase capacitor or a shaded pole.
Lose one phase: the two remaining phases are 120° apart in space and 120° apart in time, so the resultant is no longer a circle but an ellipse, decomposable into positive-sequence (forward) and negative-sequence (backward) components. The negative component gives reverse torque and a torque ripple at twice the supply frequency (100 Hz on a 50 Hz supply).
Unequal turns per phase, one phase's start and finish swapped, or unbalanced supply voltages all do the same thing: they pull the circular field into an elliptical one. This is why "three-phase current unbalance plus 2× frequency vibration" on site often traces back to field symmetry rather than to mechanics.

#### Common variants (typology)
By how the field moves, the family splits into four types, plus two quantities that are easy to confuse:
- Pulsating field: one phase energized; fixed direction, swinging amplitude, equivalent to half forward plus half backward. Signature: no starting torque at standstill.
- Circular rotating field: symmetric three-phase currents plus 120° space displacement. Constant amplitude, uniform rotation — the normal operating case.
- Elliptical rotating field: lost phase, unbalanced supply, unequal turns. Amplitude breathes, negative-sequence component present; signature is current unbalance plus 2× frequency vibration.
- Traveling field: a polyphase winding shifted in phase along a straight line (linear machine). It is the rotating field unrolled, driving linear motion.
- Two quantities that get mixed up: synchronous speed n₁ versus rotor speed n — two different numbers on an induction machine (they differ by the slip) but equal on a synchronous machine.
- Another pair: electrical angle versus mechanical angle — they differ by the factor p, and MMF calculations and torque calculations do not use the same one.

#### Failure modes and field diagnostics
- Single-phasing: clearly unbalanced three-phase currents, torque ripple at twice the supply frequency, stronger 100 Hz vibration at the feet, fast winding temperature rise. Measure: three-phase currents, the 2f peak in the vibration spectrum, winding temperature. Verdict: current unbalance together with a 2f vibration peak means a lost phase or severe asymmetry, not a mechanical fault.
- Reversed phase order: the field reverses and the rotor turns backward. Pumps and fans running backward often deliver nothing and can damage the impeller. Measure: phase-sequence meter or observed rotation. Verdict: rotation opposite to the pump/fan marking is a phase-order issue, not a winding error.
- Air-gap eccentricity: stator and rotor not concentric, so gap flux density is high on one side and low on the other, producing vibration and noise at twice the supply frequency (rotor eccentricity adds slip-frequency sidebands). Measure: the 2f component of the vibration spectrum, and the gap itself (feeler gauge or inductive method). Verdict: a 2f vibration that hardly changes with load and reproduces with assembly position usually means eccentricity or a soft mounting.
- Inter-turn short: the effective turns of one phase drop, the field turns from circular to elliptical, and the negative-sequence component rises. Measure: unbalance of the three DC resistances, no-load current against the factory value. Verdict: resistance spread beyond normal plus higher no-load current and local overheating.
- MMF harmonics: the winding MMF is not sinusoidal; the 5th harmonic rotates backward and the 7th forward, and together with the fundamental they produce torque ripple at six times the supply frequency. Measure: 6f peak in vibration and noise spectra. Verdict: a pronounced 6f peak that grows with load is an MMF-harmonic effect, not a bearing or alignment problem.
- Voltage deviation: with constant V/f the flux stays roughly constant; low voltage means too little flux and less torque, high voltage means saturation, a non-linear jump in magnetizing current and iron loss rising as B². Measure: no-load current and core temperature. Verdict: no-load current clearly above the design value with a hot core means over-excitation and saturation.
What the criteria share: every symptom above is explained by "is the field circular or elliptical, positive or negative sequence", and the measuring points concentrate on current, vibration spectrum and temperature rise; the actual limits are banded in the standard text rather than replaced by rules of thumb.

#### How to use the standards
- GB/T 2900.25-2008 (Electrotechnical Terminology — Rotating Electrical Machines): the vocabulary for rotating field, synchronous speed, slip and pole pairs; align terms before writing reports or nameplate data.
- GB/T 755-2025 (Rotating Electrical Machines — Rating and Performance): the rating basis for voltage, frequency, speed and temperature rise; which conditions fix n₁ and s, and what the temperature-rise limits are, follow that standard, with the actual figures in its text.
- GB/T 1032-2023 (Test Methods for Three-Phase Induction Motors): the no-load test measures magnetizing current and iron loss and the locked-rotor test measures leakage reactance — the practical way to verify the "MMF → flux density → flux" chain.
- GB/T 10068-2020 (Mechanical Vibration of Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits): whether 2× and 6× frequency vibration is acceptable is judged by its measurement method and banded limits, with the actual values in the standard text.
- GB/T 3102.5-1993 (Quantities and Units — Electricity and Magnetism): n₁ in r/min, angular velocity in rad/s, flux in Wb, flux density in T, field strength in A/m — conversions and dimensions are checked against it.

Boundary: this card covers only how the rotating field is synthesized and how fast it turns; harmonics and MMF waveform belong to t4; induction slip and synchronous load angle belong to t3 and later topics.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Rotating field, schematic cross-section perpendicular to the shaft axis (rotor not drawn): the stator core ring is hatched and the inner circle is the air-gap cavity; six slot conductors are grouped by phases A/B/C spaced 120 degrees apart, the purple arrow is the resultant rotating field vector and the grey dashed arc shows the direction of rotation; schematic scale">
  <defs>
    <pattern id="t228-stator" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1.2"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="190" cy="112" r="70" fill="url(#t228-stator)" stroke="var(--gray-4)" stroke-width="2"/>
    <circle cx="190" cy="112" r="44" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="2"/>
    <circle cx="190.0" cy="56.0" r="9" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="190.0" cy="56.0" r="4.5" fill="var(--brand)"/>
    <circle cx="238.5" cy="84.0" r="9" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="238.5" cy="84.0" r="4.5" fill="var(--orange)"/>
    <circle cx="238.5" cy="140.0" r="9" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="238.5" cy="140.0" r="4.5" fill="var(--green)"/>
    <circle cx="190.0" cy="168.0" r="9" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="190.0" cy="168.0" r="4.5" fill="var(--brand)"/>
    <circle cx="141.5" cy="140.0" r="9" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="141.5" cy="140.0" r="4.5" fill="var(--orange)"/>
    <circle cx="141.5" cy="84.0" r="9" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="141.5" cy="84.0" r="4.5" fill="var(--green)"/>
    <path d="M220 112 A 30 30 0 0 1 160 112" fill="none" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="5 4"/>
    <polygon points="160,104 156,112 164,112" fill="var(--gray-4)"/>
    <line x1="190" y1="112" x2="158" y2="112" stroke="var(--purple)" stroke-width="3" stroke-linecap="round"/>
    <polygon points="152,112 160,107 160,117" fill="var(--purple)"/>
    <line x1="190" y1="24" x2="190" y2="50" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="278" y1="62" x2="242" y2="70" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="278" y1="102" x2="242" y2="86" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="278" y1="138" x2="243" y2="140" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="104" y1="112" x2="153" y2="112" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="190" y="20" text-anchor="middle" fill="var(--brand)">Phase A</text>
    <text x="280" y="58" fill="var(--text-2)">Stator core</text>
    <text x="280" y="100" fill="var(--orange)">Phase B</text>
    <text x="280" y="140" fill="var(--green)">Phase C</text>
    <text x="20" y="112" fill="var(--purple)">Resultant B</text>
    <text x="190" y="128" text-anchor="middle" fill="var(--text-2)">Rotation</text>
    <text x="190" y="212" text-anchor="middle" fill="var(--text-3)">Schematic section: 6 slots, three-phase field</text>
  </g>
</svg>
```

### 一句话
Coils 120° apart, currents 120° apart: together they make a rotating field.

### 使用场景
**什么时候用**
- Understanding why a three-phase motor's field turns while the stator stands still
- Unifying the fork: induction and synchronous share this one field
- Explaining field operations like "swap two lines and it reverses"

**什么时候不用**
- DC and brushed machines — a steady field switched by a commutator
- Single-phase starting — manufacturing a rotating field is its own topic
- Field harmonics and MMF waveform detail — the t4 harmonics card

### 主线位置
当前: 2
标题: Grasp the principles
说明: The hub card of the topic: the common root of induction and synchronous, passed both ways

1. Meet the resultant —— three pulsating fields, staggered, sum into rotation
2. Compute the speed —— synchronous speed from frequency and pole pairs only
3. Fork the road —— slip chase (induction) versus field lock (synchronous)
4. Learn reversal —— swap two phases, the field turns around

### 容易混淆
- vs **Pulsating field**：a single phase's field has fixed direction and swinging amplitude; only the three-phase sum rotates, and single-phase machines must add that step themselves.
- vs **Rotor rotation**：the field rotates while the rotor may lag; "field speed" and "rotor speed" are two different numbers.
- vs **Rotation direction**：direction follows phase order together with winding sense; a field "reversal" is usually a phase-order issue, not a winding fault.

### 选择题
Swap any two supply lines of a three-phase machine — what happens to the field and rotor?
- A. Field speed halves
- B. The field reverses and the rotor follows in reverse
- C. Unchanged, only current grows
- D. The field stands still
答案: B
解析: Swapping two lines reverses the phase order, so the resultant field turns backward; an induction rotor follows in reverse, while a synchronous machine may lose step and re-lock.

### 接下来学什么
- [[three-phase-ac]] —— the temporal stagger starts with three-phase AC itself
- [[speed-frequency-pole-pairs]] —— the synchronous-speed formula n = 60f/p in detail
- [[pmsm-body-overview]] —— the t3 entry: how a synchronous machine is held by this field

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 4 "AC Windings: Their EMF and MMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《电磁学》Electromagnetics, 4th ed., Ch. 7 "Alternating Current": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- GB/T 2900.25-2008 Electrotechnical Terminology — Rotating Electrical Machines: Standardization Administration of China, 2008 (rotating field, synchronous speed, slip terms)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: Standardization Administration of China, 2025 (rating and test conditions for voltage, frequency, speed and temperature rise)
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors: Standardization Administration of China, 2023 (no-load, locked-rotor and torque-speed tests)
- GB/T 10068-2020 Mechanical Vibration of Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits: Standardization Administration of China, 2020 (vibration measurement and banded limits)
- GB/T 3102.5-1993 Quantities and Units — Electricity and Magnetism: Standardization Administration of China, 1993 (flux, flux density, field strength, angular velocity)
