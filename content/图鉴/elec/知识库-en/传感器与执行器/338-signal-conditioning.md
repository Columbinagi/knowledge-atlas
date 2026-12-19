## 338. Signal Conditioning

- id: `signal-conditioning`
- 主题: `t3`

### 你可能会说

> The sensitive element's raw output is small and dirty — who washes it clean?

### 是什么
Signal conditioning front ends (the circuit stages amplifying, filtering, linearizing and isolating the sensitive element's raw output — the general methodology of analog front ends, AFE) are the bridge between "sensitive element" and "digitization" in the sensing chain. They exist because bridge outputs are millivolts, thermocouples microvolts, and raw signals are small and buried in interference — feeding them straight into an ADC lets noise drown the signal. It is a signal chain with a fixed order, not an optional add-on.

### 别名
Analog front end (AFE)、Conditioning circuit、Amplify-filter stage、Sensor interface、Front-end conditioning stage

### 正文分点
#### Principle
Four moves form the general playbook: (1) amplify — lifting millivolt signals near the ADC's full scale (instrumentation amplifiers' high common-mode rejection is the anti-interference key, see [[analog-ic]]); (2) filter — anti-aliasing low-pass before the ADC (band-limiting so high-frequency noise cannot fold into the band); (3) linearize — NTC's exponential curve and thermocouple nonlinearity corrected by tables or polynomials (software or hardware); (4) isolate and protect — isolation amplifiers for high-side measurement (see [[isolated-supply]]), port clamping (see [[esd-protection-chip]]).

The order carries cause and effect: gain goes first because later-stage noise, referred back to the input, is divided by the preceding gain; filtering must precede the ADC because once sampling has happened, out-of-band content has already folded in and digital filtering can do nothing about aliases; linearization goes last because the correction model's object is an already-clean voltage.

Roles in one line: amplification fixes "too small", filtering "too dirty", linearization "too bent", isolation and protection "too dangerous to connect".

#### The amplification stage: gain, common mode and noise
The hard part of amplification is not the ratio but the accuracy: an instrumentation amplifier's closed-loop gain is set by the ratio of external resistors, so resistor tolerance and drift turn straight into gain error — precision designs use low-drift matched resistors or trim the gain inside the chip. Common-mode rejection (CMRR) sets the quality of long-line anti-interference: when both signal wires are lifted in potential together by a strong electrical environment, the differential input subtracts the common mode, but CMRR falls with frequency, and high-frequency common mode becomes differential-mode error.

Bias current times source impedance is extra zero offset; noise is viewed referred to the input — the whole chain's noise is set mainly by the first stage and the source impedance — so the amplifier stage should be early, low-noise and high-gain.

#### Filtering and anti-aliasing: why it must precede the ADC
A sampling rate fs can represent unambiguously only frequencies below fs/2; content above fs/2 does not vanish — it folds into the band at the sampling instant and looks like a plausible low-frequency false signal. The folding happens inside the ADC, and no downstream digital filter can undo it — so anti-aliasing must be analog low-pass, with the cutoff below fs/2 plus a transition band; practice often lands at fs/2.5 to fs/5 (illustrative).

Order sets the roll-off: about -20 dB/decade for first order, -40 for second, -80 for fourth; suppressing switching-supply and inverter harmonics generally needs at least second order. The price is delay and settling time: in multi-channel polling, switching before the previous channel's residual has settled bleeds into the next channel — about 8 to 9 time constants for 12 bits and about 11 for 16 bits (calculated).

#### Linearization and calibration
Linearization has two layers: first, the sensor's own nonlinearity — an NTC's resistance-temperature curve is exponential (sensitivity on the order of -3% to -5% per °C, typical magnitude), a thermocouple's millivolt-to-temperature relation is polynomial, and a piezoresistive bridge is a few percent nonlinear near full scale; second, the chain's systematic error — offset, gain error, reference deviation. The former is handled by tables or polynomials, the latter by production-line calibration.

Calibration order matters: offset is additive and dominates the small-signal region, gain is multiplicative and shows up only at large signals — so zero calibration first (short the input, store the reading in non-volatile memory), then gain calibration (apply a known signal); reversing the order folds offset into gain. Temperature compensation is the third layer: record deviations at temperature points and build a compensation table.

#### Isolation and protection
Isolation solves "different potentials": high-side measurement, ground-potential differences across line ends, and common-mode jumps in the motor's power environment all need an isolation barrier to move the signal to the low-voltage side (see [[isolated-supply]]). Protection solves "transient shocks": series input resistance for current limiting, clamping to the rails, RC absorption — keeping ESD and automotive transients away from the input stage (see [[esd-protection-chip]], [[automotive-transients]]).

The two must be designed together: clamp without isolation and the common-mode jump still pours into the low-voltage ground; isolate without clamping and the isolator's input side is still punched through. Isolation withstand voltage and lifetime come from the datasheet and the safety requirements.

#### Noise and error budget
Budget the chain's error referred to the input: offset and offset drift, gain and gain drift, nonlinearity, common-to-differential conversion, ripple feedthrough, noise density times bandwidth, ADC quantization and reference drift. Each term is small; together they eat several effective bits — that is how "a 16-bit ADC with only 12 effective bits" happens.

Feel for the magnitudes (typical magnitudes, illustrative, per the device datasheet): precision amplifiers have input offset of tens to hundreds of microvolts and drift of a fraction of a microvolt to a few microvolts per °C; noise density of a few to tens of nanovolts per root hertz; a 1 kΩ resistor's thermal noise at room temperature is about 4 nV/√Hz (calculated); with a 5 V reference, one LSB is about 1.22 mV at 12 bits and about 76 µV at 16 bits (calculated). A bridge's full-scale output is often on the order of 10 mV, leaving only about a hundred codes at a 16-bit ADC.

#### Typical parameters and magnitudes
Read the datasheet for these first (typical magnitudes or illustrative, per the datasheet and the system spec): gain and small-signal bandwidth, CMRR (commonly on the order of 80–120 dB, falling at high frequency), PSRR, offset voltage and drift, noise density, input impedance and bias current, settling time and slew rate, output swing, isolation withstand voltage.

Three system-level accounts: resolution — bits times reference is only the nominal code count; effective number of bits (ENOB) must discount noise and distortion; bandwidth — must cover the highest signal frequency and leave a transition band for the anti-aliasing filter; update rate and latency — in multi-channel polling, each channel's real sample rate is the total sample rate divided by the channel count.

#### Design and hookup
Fix three topology choices first: single-ended or differential (differential rejects common mode, single-ended saves wires); ratiometric or absolute (ratiometric lets the excitation source double as the reference so excitation drift cancels in the ratio, common for bridges; absolute needs a precision reference); discrete or integrated (an integrated front end packages amplification, filtering, ADC and calibration, saving area and debug time at the cost of flexibility).

Layout and grounding are the invisible conditioning stage: join analog and digital grounds at one point, keep return paths short, route sensor ground and ADC reference ground separately and join them once, preventing large ground-return currents from developing a difference across the analog ground (see [[grounding-design]], [[pcb-layout-emc]]); input traces short, paired and equal length, high-impedance nodes guarded.

#### What it does
The universal front end for analog sensors: bridge (pressure), NTC (temperature), Hall (current), piezo (vibration) all exit through it. Integration trend: conditioning inside the chip — smart sensors integrate "conditioning + digitization" monolithically (see [[sent-interface]]), and discrete conditioning survives in custom sensors and precision niches.

In vehicle electronics it also translates different sensors' outputs into one voltage language, so downstream sampling and diagnostics can share one software stack; safety-relevant parts rely on it to report "saturated", "open circuit" and "overtemperature" (see [[safety-mechanisms]]).

#### Key metrics or failure modes
Four anchors: gain accuracy and drift (the amplifier stage's offset and drift — the common true culprit behind "the sensor drifted"), common-mode rejection (long-line common-mode interference), noise (sets the smallest resolvable signal), anti-aliasing cutoff (a wrongly placed cutoff folds high-frequency noise into in-band fakes). Typical failure scene: missing or over-high anti-aliasing cutoff — "mysterious low-frequency false peaks in the FFT", actually high-frequency noise folded by sampling into the band — digital sampling's classic trap.

Check by symptom against stage: overall offset drifting with temperature — offset and drift; wrong ratio that only shows at large signals — gain error; regular small jitter — sampling not synchronized or switching interference; fixed-frequency false peak — aliasing; channel crosstalk — insufficient settling; jumps or saturation — overvoltage, ESD, poor connector contact. Turn the criteria into measurable lines: short the input for zero, apply a known source for gain, watch alias products in the FFT; thresholds per the project's technical agreement.

#### When not to use it
Large clean signals (logic levels, near ADC range) sample directly — conditioning is mandatory only for "small and dirty"; digitized sensors (SENT output) deliver digital values, conditioning already done inside the chip.

Several cases need no discrete conditioning: smart sensors already integrate amplification, calibration and diagnostics, leaving only the digital interface; a large signal over a short on-board distance (say a divided bus voltage monitor) needs just an RC and a clamp; for qualitative waveform viewing without accuracy demands, an oscilloscope or DAQ front end suffices.

#### Boundary and neighbouring content
Boundary: this card covers only the conditioning stage's methodology — the four-way division of labour, noise and error budget, parameters, hookup and failure criteria. Device principles belong to [[analog-ic]], the digital exit to [[sent-interface]], the capacitive-detection special case to [[mems-sensor]], battery-specific conditioning to [[battery-afe]], supply filtering to [[emi-filtering]], isolated supplies to [[isolated-supply]], transient protection to [[automotive-transients]], layout and grounding to [[pcb-layout-emc]] and [[grounding-design]], current-sensing trade-offs to [[current-sensing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Conditioning four moves: the weak raw signal passes amplification (instrumentation amplifier), anti-aliasing filter, linearization, and isolation/protection into the ADC, with gain drift and aliasing folding as the two traps">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Four moves: washing small dirty signals clean</text>
  <rect x="18" y="86" width="60" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="48" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">element</text>
  <text x="48" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">mV output</text>
  <rect x="94" y="86" width="58" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="123" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">amplify</text>
  <text x="123" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">instr. amp</text>
  <rect x="168" y="86" width="58" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="197" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">anti-alias</text>
  <text x="197" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">low-pass</text>
  <rect x="242" y="86" width="58" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="271" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">linearize</text>
  <text x="271" y="132" font-size="12" fill="var(--text-2)" text-anchor="middle">table/polynomial</text>
  <rect x="316" y="86" width="64" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="348" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">ADC</text>
  <text x="348" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">digitize</text>
  <line x1="78" y1="108" x2="94" y2="108" stroke="var(--gray-4)"/>
  <line x1="152" y1="108" x2="168" y2="108" stroke="var(--gray-4)"/>
  <line x1="226" y1="108" x2="242" y2="108" stroke="var(--gray-4)"/>
  <line x1="300" y1="108" x2="316" y2="108" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="40" y="156" width="152" height="28" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="145.2" y="174" text-anchor="middle">trap one: amplifier drift → systematic error</text>
    <rect x="208" y="156" width="152" height="28" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="268" y="160" text-anchor="middle">trap two: aliasing folds → in-band fakes</text>
  </g>
  <text x="221.1" y="206" font-size="12" fill="var(--text-2)" text-anchor="middle">"the sensor drifted" check: amplifier offset first, transducer last</text>
</svg>
```

### 一句话
Conditioning washes raw signals clean in four moves — amplify, filter, linearize, isolate; amplifier drift and aliasing folding are its two classic traps.

### 使用场景
**什么时候用**
- The universal front end of weak-signal sensors (bridge, NTC, thermocouple, piezo)
- High-CMRR amplification in long-line common-mode environments
- Anti-aliasing design of sampling systems
- Full-scale lift for bridge and piezoresistive sensors (millivolts into an ADC)
- Isolated measurement at the high side or across ground-potential differences

**什么时候不用**
- Large clean signals sample directly
- Digitized sensors (SENT) — conditioning is already inside
- Smart sensors with built-in amplification, calibration and diagnostics
- Large-signal monitoring over short on-board distances (a divider and clamp suffice)

### 主线位置
当前: 3
标题: Sensing and actuation: physics to action
说明: Conditioning is the methodology of the signal-conditioning stage — the chain's middle bridge

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **Battery AFE**：the AFE is the battery-specific conditioning-plus-digitization chip (see [[battery-afe]]); this card is the general methodology — special scenes get special chips, general scenes get the playbook.
- vs **Signal filter vs supply filter**：conditioning filters band-limit signals (anti-aliasing); supply filtering cleans rails (see [[emi-filtering]]) — different objects, different goals.
- vs **Isolation and protection**：isolation solves "different potentials" (see [[isolated-supply]]); protection solves "transient shocks" (see [[automotive-transients]]) — the front end takes both in.
- vs **Digital filtering**：digital filtering runs after sampling and can only touch content already inside the band; anti-aliasing must happen in analog before the ADC — the order cannot be swapped, and it cannot be fixed afterwards.

### 选择题
A vibration acquisition system shows "a fixed low-frequency false peak in the FFT" with no physical vibration source at that frequency. The most likely cause?
- A. Sensor sensitivity drift
- B. Missing or over-high anti-aliasing filtering — high-frequency noise folded by sampling into in-band fakes
- C. FFT algorithm bug
- D. Supply ripple
答案: B
解析: "Frequency components that physically do not exist" is the textbook aliasing signature — noise above half the sampling rate folds into in-band fakes; add a proper anti-aliasing low-pass (cutoff ≤ half the sampling rate) and it is solved.

### 接下来学什么
- [[analog-ic]] —— the analog family inside conditioning circuits
- [[sent-interface]] —— the digital exit after conditioning
- [[mems-sensor]] —— the capacitive-detection special case
- [[current-sensing]] —— where the conditioning playbook meets power current measurement
- [[pcb-layout-emc]] —— layout and grounding constraints for the conditioning stage

### 来源
- Signal conditioning design textbook (name reference)
- Analog front end application notes (name reference)
