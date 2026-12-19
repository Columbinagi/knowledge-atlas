## 230. Three-Phase AC

- id: `three-phase-ac`
- 主题: `t2`

### 你可能会说

> Home wiring has one live and one neutral, but a factory has three lives. Why does the grid settle on three phases rather than two or four?

### 是什么
Three-phase AC is three sinusoidal voltages of equal amplitude and frequency, phased 120° apart. They can be sent independently, or connected in star or delta and used together. Combined, they build a rotating field of constant amplitude in a motor and keep the instantaneous total power flat; for the same power, three phases also save conductors over multi-phase systems. From generation and transmission to industrial motors, three phases became the de facto standard.

### 别名
Three-phase supply、Three-phase system、Three-phase power、Phase trio

### 正文分点

#### What three phases look like
Draw three sine curves with time along the horizontal axis: phase A rises from zero, B rises 120° later, C another 120° later. Same amplitude, same frequency, each one third of a cycle behind the last. Connect the three windings in star or delta and you have a three-phase system. When balanced, the instantaneous currents sum to exactly zero at every moment — the mathematical reason the neutral can be dropped.

#### Why exactly three
A rotating field needs spatial stagger plus temporal stagger. Two phases can rotate too, but the resultant amplitude ripples; four or more work, yet wiring and converters get more complex. Three phases use the fewest phases to obtain a constant-amplitude rotating field, and three wires carry the power with fewer conductors than multi-phase. Field quality, power smoothness and economy all meet at three.

#### Why instantaneous power stays flat
A single-phase system's instantaneous power pulsates at twice the frequency: zero when current crosses zero, double at the peak, so a motor would lurch. In a three-phase system the three pulsations are 120° apart: when one phase is at a trough, the other two are near their peaks, and the total is constant. Shaft force is smooth, vibration and noise are low, and generators and the grid share the load evenly.

#### Three phases inside the motor
The stator carries three winding groups 120° apart in space; three currents 120° apart in time are fed in, producing the rotating field described in [[rotating-magnetic-field|Rotating Magnetic Field]]. A drive (inverter) chops DC into three sine outputs to feed that same field. A single-phase motor is the fallback when three phases are unavailable: it must create a phase shift with a capacitor or shaded pole just to start.

#### Where this analogy breaks
People compare three-phase power to "three strands twisted into one rope". One failure: a rope is three solid bodies lying together, while the three phases are waveforms cooperating at each instant — any single phase can work alone, and only together do they give a smooth rotating field. Another failure: a rope gets tighter as you twist, but three phases demand strict equality of amplitude, frequency and 120° spacing; if one amplitude or phase drifts, the field is no longer round and the motor vibrates and heats.

#### Quantities and dimensions: three numbers describe one phase
A sinusoid is fully described by three quantities: amplitude (peak U_m or RMS U_rms, in V), frequency f (in Hz) and initial phase (in rad or °). A three-phase system adds one constraint: equal amplitudes, equal frequencies, and a phase step of 120° (2π/3 rad). China's low-voltage distribution follows GB/T 156-2017 "Standard voltages" at 50 Hz: 220 V single-phase and 380 V three-phase line voltage; line and phase voltage satisfy U_L = √3 U_ph, and 380 V ÷ √3 ≈ 219.4 V, rounded to 220 V. The 380 V is an RMS value; the peak is √2 times it, about 537 V — converting between the two bases belongs to [[rms-and-peak-values|RMS and Peak Values]], and this card uses RMS only.

#### Why three phases give a constant-amplitude rotating field (the arithmetic)
Three winding groups sit 120° apart in space (electrical degrees) and carry currents 120° apart in time. Each phase produces a pulsating MMF of amplitude F_φm; the three vectors are staggered in both space and time, and their vector sum is a rotating vector of constant magnitude equal to 3/2 of the single-phase pulsation, F_res = 1.5 F_φm (standard machine-theory result, calculated). That is the quantitative answer to "why exactly three": with two phases the resultant ripples; with four or more it stays constant but windings and converters grow proportionally; three is the minimum phase count that buys a constant amplitude. The synthesis process and speed belong to [[rotating-magnetic-field|Rotating Magnetic Field]]; this card gives only the result and the ratio.

#### Why instantaneous power is constant (with numbers)
For a balanced three-phase system the instantaneous power is p(t) = 3 U_ph I_ph cosφ = √3 U_L I_L cosφ, independent of time. Take U_L = 380 V, I = 10 A and cosφ = 0.85: P = √3 × 380 V × 10 A × 0.85 ≈ 5.6 kW at every instant (calculated, harmonics and unbalance ignored). Single phase is different: p(t) = U I cosφ (1 + cos 2ωt), which at 50 Hz pulsates at 100 Hz, from zero at the trough to twice the average at the peak; a 5.6 kW single-phase load swings between 0 and 11.2 kW. The three pulsations, 120° apart, cancel exactly — that is why shaft torque, DC-link voltage and generator stator forces do not swing.

#### Conductors and copper loss: where three phases save
Compare single-phase two-wire with three-phase three-wire at the same power, same line voltage and same line loss. Single phase: I = P/(U cosφ), total loss 2I²R. Three phase: I_L = P/(√3 U cosφ), total loss 3I_L²R. With I_L = I/√3 the three-phase loss is half; for equal loss each three-phase conductor needs only half the cross-section, so three conductors total 1.5 times the single-phase cross-section versus 2 for two-wire — 25 percent less copper (calculated, neutral and skin effect ignored). Two-phase four-wire can also reach the same loss, but needs four conductors and more switchgear and terminals — the economic reason industrial distribution chose three phases.

#### How to use the standard clauses
Match each clause to its job. GB/T 156-2017 "Standard voltages" gives nominal values: 220 V/380 V at 50 Hz are distribution-side conventions, not any-instant measurements, so do not use the nominal value as a limit. GB/T 755-2025 "Rotating electrical machines — Rating and performance" (identical to IEC 60034-1:2022, in force 2026-02-01) defines the supply conditions under which a machine promises rated output; it treats a supply negative-sequence component not exceeding 1 percent of the positive-sequence component as the condition for continuous rated operation, with temperature-rise and derating assessment beyond that — the exact clause and limits follow the standard text. GB/T 1032-2023 "Test methods for three-phase asynchronous motors" governs how three-phase voltages, currents, input power and frequency are measured; judging whether the phases are balanced must follow its procedure, not a casual clamp-meter reading.

#### Failure and field criteria
- Loss of phase (one fuse blown, one contactor pole burned, a terminal loose): the motor hums louder, speed drops and load capability collapses; the three line currents are severely unbalanced — one near zero, the other two clearly higher. Criterion: clamp all three lines together; the unbalance is far beyond normal and the negative-sequence component far beyond the 1 percent condition of GB/T 755-2025. Even a short run can overheat the winding, and the insulation is already damaged before the thermal trip operates. Switch off and check fuses, contacts and terminals; never "let it run for now".
- Reversed phase sequence: amplitudes and frequency are right, only the order is reversed, so the rotating field reverses — fans blow backwards, pumps deliver no water, conveyors run the wrong way. Criterion: a phase-sequence meter, or a jog test watching the direction; current can be perfectly normal with a wrong sequence, so current is not the test.
- Voltage unbalance (uneven single-phase loading, broken neutral): unequal phase voltages produce negative-sequence current and extra loss in rotor and windings; one phase runs hotter, with 100 Hz electromagnetic noise and torque ripple. Criterion: measure the three voltages and currents and compute the negative-sequence component; compare with the 1 percent condition of GB/T 755-2025 to decide derating or shutdown.

#### Common variants (typology)
| Type | Phases and wires | Rotating field | Instantaneous power | Typical use and price |
|---|---|---|---|---|
| Single phase | 1 phase, 2/3 wires | Needs a capacitor or shaded pole to shift phase; low starting torque | 2f pulsation, trough at zero | Household and small power; saves wires but the field is not round |
| Two phase (quadrature) | 2 phases, 4 wires (or 3) | Rotates, with amplitude ripple | Flat on four wires | Historic schemes and servos; more wires and devices |
| Three phase | 3 phases, 3/4 wires | Constant-amplitude rotation | Constant | Industrial motors and the grid; fewest wires |
| Multi-phase (6/12) | More | Closer to an ideal circle | Constant | High-power rectifiers, low ripple; complex converters |
| Three-phase four-wire | 3 phases + neutral | Same as three-phase | Neutral current zero when balanced | Also feeds single-phase loads; neutral carries current when unbalanced |

One more variant is frequency: 50 Hz and 60 Hz are two standard frequencies; with the voltage-to-frequency ratio held constant, the same motor on a 60 Hz grid runs 20 percent faster synchronously and the flux and iron-loss split changes — it is not simply "spinning faster". Whatever the variant, three hard constraints remain: equal amplitude, equal frequency, 120° apart.

Boundary: this card covers what three phases are, why, and the supply-side quantities; star/delta connection and voltage relations belong to [[star-delta-connection|Star and Delta Connection]]; the field synthesis process and speed belong to [[rotating-magnetic-field|Rotating Magnetic Field]]; phase difference itself belongs to [[phase-and-phasing|Phase and Phase Difference]]; the RMS/peak bases belong to [[rms-and-peak-values|RMS and Peak Values]]; power factor and the power triangle belong to [[power-factor-basics|Power Factor Basics]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve chart (voltage versus time): three sine waves of the three-phase AC voltage, A/B/C of equal amplitude and 120 degrees apart in phase, a double-ended arrow marking the 120-degree offset from A to B, vertical axis voltage, horizontal axis time">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <line x1="30" y1="110" x2="385" y2="110" stroke="var(--gray-4)" stroke-width="1.6"/>
  <line x1="30" y1="20" x2="30" y2="200" stroke="var(--gray-4)" stroke-width="1.6"/>
  <path d="M30.0 110.0 L35.0 101.3 L40.0 92.9 L45.0 85.0 L50.0 77.9 L55.0 71.7 L60.0 66.7 L65.0 63.0 L70.0 60.8 L75.0 60.0 L80.0 60.8 L85.0 63.0 L90.0 66.7 L95.0 71.7 L100.0 77.9 L105.0 85.0 L110.0 92.9 L115.0 101.3 L120.0 110.0 L125.0 118.7 L130.0 127.1 L135.0 135.0 L140.0 142.1 L145.0 148.3 L150.0 153.3 L155.0 157.0 L160.0 159.2 L165.0 160.0 L170.0 159.2 L175.0 157.0 L180.0 153.3 L185.0 148.3 L190.0 142.1 L195.0 135.0 L200.0 127.1 L205.0 118.7 L210.0 110.0 L215.0 101.3 L220.0 92.9 L225.0 85.0 L230.0 77.9 L235.0 71.7 L240.0 66.7 L245.0 63.0 L250.0 60.8 L255.0 60.0 L260.0 60.8 L265.0 63.0 L270.0 66.7 L275.0 71.7 L280.0 77.9 L285.0 85.0 L290.0 92.9 L295.0 101.3 L300.0 110.0 L305.0 118.7 L310.0 127.1 L315.0 135.0 L320.0 142.1 L325.0 148.3 L330.0 153.3 L335.0 157.0 L340.0 159.2 L345.0 160.0 L350.0 159.2 L355.0 157.0 L360.0 153.3 L365.0 148.3 L370.0 142.1 L375.0 135.0 L380.0 127.1 L385.0 118.7 L390.0 110.0" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <path d="M30.0 153.3 L35.0 157.0 L40.0 159.2 L45.0 160.0 L50.0 159.2 L55.0 157.0 L60.0 153.3 L65.0 148.3 L70.0 142.1 L75.0 135.0 L80.0 127.1 L85.0 118.7 L90.0 110.0 L95.0 101.3 L100.0 92.9 L105.0 85.0 L110.0 77.9 L115.0 71.7 L120.0 66.7 L125.0 63.0 L130.0 60.8 L135.0 60.0 L140.0 60.8 L145.0 63.0 L150.0 66.7 L155.0 71.7 L160.0 77.9 L165.0 85.0 L170.0 92.9 L175.0 101.3 L180.0 110.0 L185.0 118.7 L190.0 127.1 L195.0 135.0 L200.0 142.1 L205.0 148.3 L210.0 153.3 L215.0 157.0 L220.0 159.2 L225.0 160.0 L230.0 159.2 L235.0 157.0 L240.0 153.3 L245.0 148.3 L250.0 142.1 L255.0 135.0 L260.0 127.1 L265.0 118.7 L270.0 110.0 L275.0 101.3 L280.0 92.9 L285.0 85.0 L290.0 77.9 L295.0 71.7 L300.0 66.7 L305.0 63.0 L310.0 60.8 L315.0 60.0 L320.0 60.8 L325.0 63.0 L330.0 66.7 L335.0 71.7 L340.0 77.9 L345.0 85.0 L350.0 92.9 L355.0 101.3 L360.0 110.0 L365.0 118.7 L370.0 127.1 L375.0 135.0 L380.0 142.1 L385.0 148.3 L390.0 153.3" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
  <path d="M30.0 66.7 L35.0 71.7 L40.0 77.9 L45.0 85.0 L50.0 92.9 L55.0 101.3 L60.0 110.0 L65.0 118.7 L70.0 127.1 L75.0 135.0 L80.0 142.1 L85.0 148.3 L90.0 153.3 L95.0 157.0 L100.0 159.2 L105.0 160.0 L110.0 159.2 L115.0 157.0 L120.0 153.3 L125.0 148.3 L130.0 142.1 L135.0 135.0 L140.0 127.1 L145.0 118.7 L150.0 110.0 L155.0 101.3 L160.0 92.9 L165.0 85.0 L170.0 77.9 L175.0 71.7 L180.0 66.7 L185.0 63.0 L190.0 60.8 L195.0 60.0 L200.0 60.8 L205.0 63.0 L210.0 66.7 L215.0 71.7 L220.0 77.9 L225.0 85.0 L230.0 92.9 L235.0 101.3 L240.0 110.0 L245.0 118.7 L250.0 127.1 L255.0 135.0 L260.0 142.1 L265.0 148.3 L270.0 153.3 L275.0 157.0 L280.0 159.2 L285.0 160.0 L290.0 159.2 L295.0 157.0 L300.0 153.3 L305.0 148.3 L310.0 142.1 L315.0 135.0 L320.0 127.1 L325.0 118.7 L330.0 110.0 L335.0 101.3 L340.0 92.9 L345.0 85.0 L350.0 77.9 L355.0 71.7 L360.0 66.7 L365.0 63.0 L370.0 60.8 L375.0 60.0 L380.0 60.8 L385.0 63.0 L390.0 66.7" fill="none" stroke="var(--green)" stroke-width="2.2"/>
  <text x="52" y="52" fill="var(--brand)">A</text>
  <line x1="62" y1="56" x2="66" y2="63" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="145" y="48" fill="var(--orange)">B</text>
  <line x1="147" y1="52" x2="138" y2="58" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="96" y="176" fill="var(--green)">C</text>
  <line x1="98" y1="170" x2="103" y2="162" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="14" y="30" fill="var(--text-2)">u</text>
  <text x="388" y="128" fill="var(--text-2)">t</text>
  <line x1="75" y1="42" x2="75" y2="58" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="135" y1="42" x2="135" y2="58" stroke="var(--gray-4)" stroke-width="1"/>
  <path d="M75 42 H135 l-7 -4 v8 Z" fill="var(--gray-4)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <text x="105" y="34" text-anchor="middle" fill="var(--text-2)">120° offset</text>
  <text x="200" y="216" text-anchor="middle" fill="var(--text-2)">Curve chart: three equal sine waves, 120° apart</text>
  </g>
</svg>
```

### 一句话
Three sine waves 120° apart: one rotating field, steady total power.

### 使用场景
**什么时候用**
- Understanding why the grid and industrial motors settled on three phases
- Reading the star/delta choice in a terminal box (see [[star-delta-connection|Star and Delta Connection]])
- Groundwork before rotating fields and inverter outputs

**什么时候不用**
- Household small appliances (single-phase) — three phases do not pay at low power
- DC systems and battery supply — three phases is an AC concept
- Phase-sequence protection and wiring codes — consult the code; this card gives the principle

### 主线位置
当前: 2
标题: Grasp the principles
说明: Sixteenth card: the origin of temporal stagger — three-phase AC is the rotating field's fuel

1. Meet the trio —— equal amplitude and frequency, 120° apart
2. Ask why —— the least-cost way to a constant rotating field
3. Watch the smoothness —— instantaneous total power never pulses
4. Feed the field —— three-phase currents synthesize the rotating field

### 容易混淆
- vs **Phase versus line voltage**：phase voltage spans one winding, line voltage spans two supply lines; in star connection line voltage = phase voltage × √3, see [[star-delta-connection|Star and Delta Connection]].
- vs **Two-phase systems**：two quadrature phases can rotate a field, but with amplitude ripple and no wire savings; three is the engineering balance point.
- vs **The neutral line**：the neutral is droppable only when the three phases balance; an unbalanced system must keep it — never say "three-phase has no neutral" as a blanket rule.

### 选择题
In a balanced three-phase system, what is the instantaneous sum of the three phase currents at any moment?
- A. The single-phase peak
- B. Zero
- C. The line voltage
- D. A sinusoid of time
答案: B
解析: Three equal-amplitude sines at 120° sum to zero at every instant — the mathematical basis for dropping the neutral line.

### 接下来学什么
- [[phase-and-phasing]] —— the concept of phase difference itself, in detail
- [[rotating-magnetic-field]] —— how the three-phase currents' resultant rotates
- [[star-delta-connection]] —— how windings connect into a three-phase system, in t4

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 7 "Alternating Current": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 4 "AC Windings: Their EMF and MMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 156-2017 Standard Voltages, Standardization Administration of China, 2017 (220 V/380 V, 50 Hz nominal voltages)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (identical to IEC 60034-1:2022; supply negative-sequence condition for continuous rated operation)
- GB/T 1032-2023 Test Methods for Three-Phase Asynchronous Motors, State Administration for Market Regulation and Standardization Administration of China, 2023 (measurement of three-phase voltage, current, power and frequency)
- GB/T 2900.25-2008 Electrotechnical Terminology — Rotating Electrical Machines, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008 (identical to IEC 60050-411:1996)
