## 702. EMI Emissions

- id: `emi-emissions`
- 主题: `t7`

### 你可能会说

> Why can a passing car disturb a radio? How does "emission" leak out?

### 是什么
EMI emissions (the phenomenon of equipment leaking electromagnetic energy outward: conducted emissions propagating along power lines and harnesses, radiated emissions traveling through space) is EMC's "outward face". It exists because every switching action is a tiny "transmitter signal"; emissions must be pressed below limits, or they disturb the car's own systems and the outside world (broadcast, communications).

### 别名
Electromagnetic interference emissions、Conducted emissions、Radiated emissions、EMI、Electromagnetic noise emissions

### 正文分点
#### Principle
Two leak paths: conducted emissions (disturbance propagating as current along power lines and harnesses — up to tens of MHz, measured at power and signal ports, see the path classes in [[common-differential-mode]]); radiated emissions (disturbance radiating via harness "antenna effects" and apertures — dominant above tens of MHz, the flip side of [[vehicle-antenna]]). The source is mainly switching devices' high dv/dt and di/dt — the faster the switching, the larger the emission (SiC's price face, see [[sic-mosfet]]).

Seen in the frequency domain: periodic switching gives a discrete spectrum — the fundamental is the switching frequency, harmonics at integer multiples; the corner of the trapezoidal envelope is set roughly by the edge time (about 1/(π·edge time), calculated value) — the steeper the edge, the more high-frequency energy and the wider the spectrum. Ringing from parasitic inductance and capacitance at the switching node also "smears" a single harmonic into a broadband envelope. The other source is common mode: high dv/dt injects displacement current through parasitic capacitance from the switching node to the enclosure and heatsink, which returns along the harness and body, forming an "antenna current" — this is why emission problems always tangle with grounding and shielding.

#### What it does
Three treatment directions for emissions: source suppression (snubbers, switching-speed trade-offs), path blocking (filtering for conducted; shielding for radiated), and frequency planning (switching frequencies avoiding sensitive bands). Emission testing follows standard lab methods (see [[emc-test-execution]]).

#### Key metrics or failure modes
Four anchors when reading emissions: conducted limits (current disturbance spectra at ports), radiated limits (field-strength spectra), margin (headroom — buffer for production spread and device aging), and spectrum shape (offending frequency points pointing to specific sources — the troubleshooting clue). Typical failure scene: "comb-like harmonic peaks in the broadcast band" — the comb spacing directly identifies the switching frequency and its harmonics; locating it is the start of treatment.

#### Spectrum structure
Spectrum shape is the most useful diagnostic. Periodic switching gives equally spaced narrowband comb peaks whose spacing equals the switching frequency; peak height varies with duty cycle and load, and peak position moves with switching frequency and frequency-variation strategy. Non-periodic processes — ringing, poor contact, arcing — give broadband humps. The two shapes have different treatments: narrowband by frequency planning and filtering; broadband by softening edges, killing parasitic oscillation and fixing poor contacts.

In the same band, peak, quasi-peak and average detectors read different numbers — limit curves must be quoted together with detector type, resolution bandwidth and measurement distance (industry convention; the test plan governs). Spread-spectrum dithering spreads narrowband peaks over a band so the peak reading drops, but the total energy does not vanish; whether to use it is a trade-off against control-loop and acoustic-noise effects.

#### Conducted emissions
Conducted emissions are the part that travels along conductors: power lines, signal lines and HV DC lines are all paths, measured at the ports. Automotive conducted emissions are usually examined over roughly 150 kHz–30 MHz; LV power ports, signal/communication ports and HV ports each have their own coupling networks and limits (industry convention; the test plan governs). Vehicle measurements often use a line impedance stabilization network (LISN, also called an artificial network) to present a defined impedance at the port and extract the disturbance, then a current probe on the harness to separate common- and differential-mode components.

Reading conducted data starts with mode separation: same-direction on both lines is common mode, opposite is differential mode; common mode mostly comes from displacement current into ground parasitic capacitance, differential mode from pulsed current in the power loop. Get the mode wrong and the filter is wrong — a differential-mode stage does nothing for common mode and may even amplify certain points through resonance (identification in [[common-differential-mode]], treatment in [[emi-filtering]]). The chain is source → filtering and decoupling → harness → port; harness length, routing and shield termination all change the reading, so "the same module passes with one harness and fails with another" is not rare.

#### Radiated emissions
Radiated emissions are the part that travels through space, and on a vehicle the main antenna is often the harness itself: common-mode current flows along the harness, and radiation efficiency rises noticeably when the length approaches a quarter wavelength — at higher frequencies the same current radiates more. So the first suspect for a radiated failure is usually the common-mode current on the harness, not "some component on the board glowing". Automotive radiated emissions are usually examined over roughly 30 MHz–1 GHz (industry convention; the test plan governs); component-level and vehicle-level setups differ, so results cannot be compared directly.

Localization has two stages: near-field probes scan the board or module for "where it radiates" — fast, but only relative comparison, not a direct conversion to far-field limits; anechoic-chamber far-field measurement is the certification basis. Structural factors matter too — seams, openings, vents and cable penetrations determine leakage through shield continuity (see [[shielding-design]]). HV systems add a layer: if the HV harness shield is poorly terminated, common-mode current "spills" onto LV harnesses and the body, forming cross-system coupling that a bench setup often cannot reveal.

#### Key parameters and typical magnitudes
- Band convention: conducted about 150 kHz–30 MHz, radiated about 30 MHz–1 GHz (industry convention; bands, limits and detectors per the project test plan).
- Switching frequency: automotive power stages commonly range from a few kHz to tens of kHz, a trade-off of efficiency, heat, volume and acoustic noise; higher frequency shrinks passives but raises switching loss and high-frequency emission pressure (typical magnitudes, varying with device and topology).
- Edge rate: silicon IGBT dv/dt is typically in the few kV/μs range, SiC MOSFETs can reach tens of kV/μs (indicative, strongly dependent on gate drive, busbar and test conditions); the trapezoidal envelope corner is about 1/(π·edge time): about 3 MHz for 100 ns, about 16 MHz for 20 ns (calculated value) — it divides the low-order harmonic region from the edge-determined high-frequency region.
- Margin: emissions are judged against limit lines; engineering practice usually keeps several dB of margin for production spread and aging (empirical convention, defined by the project); passing with zero margin is not compliance but risk handed to the next batch.

#### Source treatment and frequency planning
- Order by cost-effectiveness: first layout and loop (smaller power-loop area, shorter switch-node traces, more decoupling, lower parasitic inductance, see [[pcb-layout-emc]]) → then switching behavior (gate resistor, soft switching, RC/RCD snubber) → then port filtering (see [[emi-filtering]]) → shielding last (see [[shielding-design]]). Reversed order is rescue only: paying with filtering and shielding costs more.
- Switching speed is a trade-off: a larger gate resistor and slower edge directly cut high-band emissions, at the cost of switching loss, temperature rise and efficiency; set it with both thermal margin and spectral margin.
- Frequency planning must include harmonics: the switching frequency and its integer multiples are the comb peaks; avoid broadcast, communication and radar bands. Dithering spreads narrowband peaks but must be weighed against control-loop and acoustic-noise effects. The HV side (inverter, OBC, DC-DC) is the main in-vehicle emission source; shielding HV harnesses, terminating shields, and managing Y capacitors and the common-mode path are the system-level main line.

#### Quality and failure criteria
- Think in terms of connections that degrade: filter capacitors lose capacitance or crack, weakening high-frequency bypassing; common-mode chokes saturate under large DC bias, dropping inductance; shield gaskets take compression set, and bonding surfaces oxidize or get isolated by paint, degrading continuity; harness clips loosen and routing changes alter antenna efficiency. These may not fail at the factory, yet they are the mechanism behind "the radio gets worse after a few years".
- Production consistency is covered by surrogate indicators: bonding and grounding resistance, shield continuity, filter insertion-loss sampling, harness-routing gauges — not a substitute for certification testing, but able to catch wrong, reversed or missing parts.
- Criteria: in the specified band, detector and bandwidth, any point above the limit fails; passing without enough margin is a risk item per project rules; when retests disagree, check the measurement system first (ambient noise, grounding, setup, LISN impedance) before judging the product — "it measured over the limit" and "the product emits a lot" are two different things.

#### Troubleshooting method
- Order: read the spectrum shape, then switching experiments, then path experiments, then probes: comb spacing identifies the switching frequency, peak clusters point to the power stage, broadband humps point to ringing or poor contact; switch loads on and off one by one and vary switching frequency and gate resistance to see which the peaks follow; pull harnesses, add ferrites, change grounding to tell conducted from radiated, common from differential; once confirmed, scan the board with a near-field probe and clamp the harness with a current probe to localize hotspots.

#### When not to use it
Immunity problems (others disturbing me) are not emission problems — that is the EMS face (see [[immunity-ems]]); emission treatment targets "disturbing others". This card does not cover test organization and adjudication details (see [[emc-test-execution]]), nor the concrete implementation of filtering and shielding (see [[emi-filtering]] and [[shielding-design]]).

#### Boundary statement
This card covers only the phenomenon, spectral structure, treatment order and troubleshooting criteria of emissions; immunity (EMS) belongs to [[immunity-ems]], common/differential-mode identification to [[common-differential-mode]], board-level layout to [[pcb-layout-emc]], and transients and ESD to [[automotive-transients]] and [[esd-immunity]]. Vehicle-level emissions belong to the nev atlas and are not expanded here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Two leak paths: conducted emissions along power lines and harnesses, radiated via antenna effects and apertures; the source is switching's high dv/dt and di/dt, and comb-like spectral peaks identify the switching frequency">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Emissions: the disturbance's two exits</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="30" y="60" width="104" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="82" y="82" text-anchor="middle">conducted</text>
    <text font-size="12" x="82" y="98" text-anchor="middle">along wires</text>
    <rect x="266" y="60" width="104" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="318" y="82" text-anchor="middle">radiated</text>
    <text font-size="12" x="318" y="98" text-anchor="middle">antenna + apertures</text>
  </g>
  <rect x="160" y="56" width="80" height="60" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="200" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">switching</text>
  <text x="196" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">high dv/dt · di/dt</text>
  <path d="M 160 86 h -26 M 240 86 h 26" stroke="var(--gray-4)"/>
  <path d="M 60 150 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14" fill="none" stroke="var(--brand)" stroke-width="1.5"/>
  <text x="200" y="168" font-size="12" fill="var(--text-2)" text-anchor="middle">spectrum: comb peaks at the switching frequency (the clue)</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="184" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="135.3" y="201" text-anchor="middle">treat: source · path · frequency planning</text>
    <rect x="206" y="184" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="284.5" y="187" text-anchor="middle">faster switching → larger emissions</text>
  </g>
</svg>
```

### 一句话
Emissions are the switching disturbance's "two exits" — conducted along wires, radiated via antenna effects; comb-like spectral peaks directly identify the switching frequency, the best troubleshooting clue.

### 使用场景
**什么时候用**
- "Disturbs the radio/broadcast" outward-emission problems
- Switching-frequency and snubber trade-off design
- Locating offending frequency points in emission tests
- Pre-certification emission pretest and margin review for modules or full vehicles
- Emission budget and shielding/filtering concept review for HV power stages (inverter, OBC, DC-DC)

**什么时候不用**
- Immunity problems — the EMS face
- On-board signal integrity — SI territory
- Conducted transients and ESD energy problems — see [[automotive-transients]] and [[esd-immunity]] respectively
- Intermittent anomalies from non-electromagnetic causes (thermal, vibration, software)

### 主线位置
当前: 1
标题: EMC and reliability chain: disturbance to quality loop
说明: Emissions are the disturbance-source stage's outward face

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **Emissions (EMI) versus immunity (EMS)**：one "disturbs others", the other "withstands disturbance" — different treatments (filtering/shielding versus hardening).
- vs **Conducted versus radiated**：conducted travels conductors (filtering treats it); radiated travels space (shielding treats it) — the path decides the means.
- vs **Switching frequency versus harmonics**：offending points are usually integer multiples of the switching frequency — the comb spacing is the switching frequency.
- vs **Narrowband versus broadband disturbance**：periodic switching gives narrowband comb peaks, ringing and random processes give broadband humps — narrowband leans on frequency planning and filtering, broadband on softening edges and killing parasitic oscillation.

### 选择题
Regular interference peaks appear in a vehicle's broadcast band, spaced about 20kHz apart. The likeliest disturbance source?
- A. Random thermal noise
- B. A power stage switching at about 20kHz and its harmonics — the comb spacing directly identifies the switching frequency
- C. Motor bearing wear
- D. Antenna aging
答案: B
解析: "Regular + equally spaced" comb peaks are the spectral signature of periodic switching — spacing equals the switching frequency; thermal noise (A) has no comb structure, C/D produce no such signature.

### 接下来学什么
- [[common-differential-mode]] —— identifying the conducted path
- [[emi-filtering]] —— conducted emissions' main treatment
- [[shielding-design]] —— radiated emissions' main treatment
- [[emc-test-execution]] —— running and reading emission tests
- [[pcb-layout-emc]] —— layout treatment of emission sources

### 来源
- Emission measurement and suppression textbook (name reference)
- Vehicle emission standards (name reference)
