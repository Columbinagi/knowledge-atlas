## 814. Eddy Current Testing (ET)

- id: `eddy-current-testing`
- 主题: `t8`

### 你可能会说

> Tube, rod and wire lines' inline check — eddy currents sweep it.

### 是什么
Eddy Current Testing induces eddy currents in a conductor with an alternating magnetic field and extracts signals from the flaws' disturbance — a contactless electronic eye for surface and near-surface flaws, the standard on tube, rod and wire lines. What it measures is not an echo but a change in coil impedance: field in, eddy currents back, impedance change out. The material, the frequency and the probe — these three decide what it can do.

### 别名
ET、Electromagnetic testing、Eddy current inspection、Eddy current detection、Remote-field ET (the tube variant)

### 正文分点
#### Principle: from alternating field to impedance signal
An AC-driven coil makes an alternating field — near a conductor it induces ring-shaped eddy currents in the skin (skin effect: currents concentrate at the surface, depth varying with frequency); the eddies' own reverse field shifts the coil's impedance — flaws (breaking current paths), conductivity changes and coating thicknesses all move the impedance, and the instrument draws it as a signal. "Impedance analysis" is the whole physics: contactless, no couplant, extremely fast (through-type inline) — conductivity is its sensitive quantity, so it "incidentally" sorts alloys, gauges coatings and correlates with hardness.

The causal chain is worth remembering: the alternating field drives eddy currents by Faraday's law, and the eddies push back on the coil by Lenz's law — the two fields oppose, which reads as a change in coil impedance (resistance plus inductance). So the instrument reads neither sound nor light but "how much the workpiece altered the coil"; phase-sensitive detection splits that into amplitude and phase — amplitude mostly following flaw size and conductivity, phase mostly following depth and lift-off.

#### Frequency and penetration depth: the "depth dial"
Eddy penetration follows frequency: high (several MHz) sees only the skin (fine cracks); low (tens of Hz) sees deeper (built-up structure's second layer) — choosing frequency IS choosing depth. Remote-field ET's special coil layout sees the full tube wall (carbon steel in-service's specialty). Read "frequency-depth" and ET's application map unfolds: surface goes high, depth goes low.

Penetration depth varies inversely with the square root of frequency — a quarter of the frequency doubles the depth. Estimated on that basis (indicative): low-conductivity non-magnetic materials such as stainless steel and titanium reach roughly the 1 mm class at 100 kHz, aluminium only a few tenths of a millimetre; carbon steel needs a magnetic saturation coil before the currents get in at all. Frequency choice trades "how deep, how fine, against how much interference": high is sensitive, shallow and lift-off-shy; low is deep, blunt and easily drowned by material variation.

#### Probes and equipment: how the eddies get in
The probe is ET's "antenna", and its form decides what can be found: absolute (single coil, sensitive to conductivity and lift-off), differential (two coils in series opposition, cancelling slow drift, sharp on short flaws), transmit-receive (one driver, one receiver, for internal tube probes), rotating (circumferential scanning for cracks), array (many coils covering a strip at once, image-capable).

Internal (bobbin) probes are standard for heat-exchanger tubes, the signal held by fill factor (probe OD over tube ID, often the 0.8–0.9 class, indicative). The equipment chain is fixed: oscillator drive, preamplifier, phase-sensitive detection into two impedance-plane components, filtering and mixing, alarm gates; lines add centring, tracking and marking/rejection. Lift-off is the top interference source — its direction on the impedance plane is fixed, so phase rotation can cancel it ("lift-off suppression").

#### What it makes: the application map
Tube/rod/wire lines' inline auto-inspection (steel and copper tube mills — encircling probes, flaws auto-flagged and rejected at production speed), aircraft structures' in-service checks (aluminum skin cracks, second-layer flaws of built-up structure — ET's strength), heat-exchanger tubes' inner walls (internal probes — power-station condenser titanium's annual check), surface-crack screens (rotating probes on shafts), coating thickness (paint gauges — appliances' and autos' regular tool), alloy sorting (conductivity separating mixed lots). Non-contact + speed + automation: its three cards.

A few overlooked territories: weld-seam tracking on welded tube lines, cracks at rivet and bolt holes, thread-root and tooth-flank cracks, heat-treatment and hardness sorting, coating thickness on non-ferromagnetic substrates.

#### Scanning and the parameter window: what to tune
Tuning ET is really tuning five knobs: frequency sets depth and sensitivity, gain sets signal size, phase turns the flaw signal to a readable direction and suppresses interference, filtering kills mains and vibration, and the alarm gate (amplitude window plus phase window) defines "what counts as a flaw". The aim is not maximum signal but a reproducible balance among sensitivity, signal-to-noise and false-call rate.

Scanning follows the part: inline through-type runs at line speed (tens to hundreds of m/min, indicative), rotary scans need circumferential coverage; manual scans overlap adjacent passes (often the 10%–20% class, indicative) and cannot outrun the sampling rate. Carbon steel needs a magnetic saturation coil first — permeability moves with structure and stress and scrambles the reading, which is also the precondition for remote-field ET on carbon-steel pipe. Temperature, oxide scale and residual stress shift the impedance baseline too.

#### Reference blocks and calibration: where sensitivity lands
ET sensitivity is not an instrument scale but "how small an artificial flaw can be found repeatably" — and only a reference block (standard tube) can define it: EDM notches (depth often graded as a percentage of wall thickness, e.g. 5% or 10%, indicative), drilled or flat-bottom holes, with size and orientation matching the acceptance requirements.

Calibration is fixed: balance the impedance on a sound section, sweep the artificial flaw, set gain to the specified height, and fix phase and gates in the same step; re-verify with the block before, after and at fixed intervals during the run (e.g. every few hours, indicative). Records keep all parameters — frequency, gain, phase, scan speed, probe and block IDs; results are bound to parameters and not comparable across changes, and personnel must be certified, reading experience included.

#### Reading signals: patterns on the impedance plane
The impedance plane is ET's "oscilloscope": a flaw draws a loop — deeper flaws rotate the loop's phase inward (phase angle gives an approximate depth), longer flaws stretch it wider. Interference has its own looks: lift-off is a near-straight line in a fixed direction, put horizontal by phase rotation; tube ID and OD flaws differ in phase; support plates and tube sheets are periodic strong signals recognised from known positions; insufficient saturation is irregular large noise; a conductivity change (mixed lots, heat-treatment condition) shifts the whole baseline instead of drawing a loop — the "shift versus loop" distinction is the key that separates material problems from flaws.

Reading order: recognise geometry and structure first (tube ends, tube sheets, keyways), then lift-off and noise, and quantify only the remaining loops by amplitude and phase.

#### Typical defects
Misses: frequency-depth mismatch (hunting the second layer at high frequency — the currents never reach), lift-off (probe-to-surface distance swings drowning signals — lift-off suppression is a key spec), edge effects (distortion at part edges). False calls: conductivity drift read as flaws (establish baselines before sorting), geometric signals (keyways and holes' normal returns to recognize). Acceptance: "reference blocks (notched standard tubes) + instrument calibration" — automated lines' sensitivity lives on calibrated tubes.

Two more traps: ET finds flaws that "break the eddy path" — cracks and laps crossing the current direction respond strongly, while laminations parallel to the surface barely interrupt the path and give weak signals; using ET to hunt laminations is the wrong method. Too-fast scanning, too-low sampling or circumferential blind spots mean "never scanned", unrecoverable afterwards. The usual catches are fatigue, grinding and quench cracks, laps, scabs, pits and wall thinning; on through-type tube lines uniform thinning shows as a slow baseline drift.

#### In service, automation and arrays
In-service work is the other half: power-station condenser and petrochemical heat-exchanger tube bundles are checked yearly with internal probes pulled tube by tube, tube sheets and support plates located first; aircraft structures make ET a mainstay (skin cracks, rivet-hole edge cracks). Automation turns "reading loops" into "reading images": array probes with encoders sweep a strip into a C-scan that can be replayed, and production lines write the criteria into gates that mark and reject automatically.

#### Boundary: where this card stops
This card covers only industrial ET: principle, frequency and depth, probes and equipment, tuning, calibration and signal reading, and defects. The five-method overview and selection go to [[ndt-overview]]; internal flaws to [[ultrasonic-testing]] and [[radiographic-testing]]; ferromagnetic surfaces to [[magnetic-particle-testing]]; non-porous surface-breaking flaws to [[penetrant-testing]]; final flaw characterisation to [[metallographic-analysis]]; 3D sectioning to [[industrial-ct]]. ET gauging, conductivity testing and sorting are the same family with no separate card — this card is their principle; hardness itself goes to [[hardness-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="ET: the coil's alternating field induces eddy currents in the conductor, a flaw's disturbance picked up as signal">
  <circle cx="180" cy="96" r="24" fill="none" stroke="var(--brand)" stroke-width="4"/>
  <path d="M180 64 v-14 M173 56 l7 -7 7 7" stroke="var(--brand)" stroke-width="1.8" fill="none"/>
  <rect x="90" y="126" width="220" height="48" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g fill="none" stroke="var(--orange)" stroke-width="2" opacity="0.9">
    <path d="M150 140 q14 10 0 20 M170 140 q14 10 0 20 M232 140 q14 10 0 20"/>
  </g>
  <path d="M198 126 v-12" stroke="var(--red)" stroke-width="2.4"/>
  <path d="M204 140 q6 10 -2 20" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="3 3"/>
  <path d="M150 96 q30 12 60 0" fill="none" stroke="var(--gray-4)" stroke-width="1.4" stroke-dasharray="4 3"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="222" y="30">Coil (alternating field)</text>
    <text font-size="12" x="96" y="196">Eddies induced in the work</text>
    <text font-size="12" x="226" y="112">Flaw disturbs → signal</text>
    <text font-size="12" x="30.4" y="221.4">Frequency is the depth dial: tube lines' inline standard</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="262" y1="26" x2="206" y2="46"/>
    <line x1="256" y1="108" x2="206" y2="116"/>
  </g>
</svg>
```

### 一句话
An alternating field spins eddy currents in the work, and one flaw's disturbance betrays the signal — the contactless electronic eye.

### 使用场景
**什么时候用**
- Tube/rod/wire lines' inline inspection (auto-rejecting flawed stock)
- Aircraft structures' in-service checks (aluminum skins, built-up layers, rivet-hole edges)
- Heat-exchanger tubes' inner walls (internal probes, tube-sheet and support-plate identification)
- Coating thickness and alloy sorting (production's regular tools)

**什么时候不用**
- Non-conductors (plastics, ceramics, glass — PT or UT)
- Deep internal flaws (skin-depth bound — UT, RT)
- Complex varied shapes by hand (lift-off unstable)
- Laminations parallel to the surface (they do not break the eddy path — UT)
- Cases needing visual archived evidence (radiographic film, industrial CT)
- Coarse-grained materials that cannot be saturated (permeability noise wins)

### 主线位置
当前: 1
标题: ET flow
说明: Calibrate — sweep — read impedance

1. Calibrate —— reference blocks set sensitivity and phase
2. Choose frequency —— depth target picks the frequency
3. Sweep —— manual or through-type automatic
4. Read signals —— flaws vs interference on the impedance plane
5. Judge and record —— by standard; report

### 容易混淆
- vs **Magnetic Particle**：electric signals vs particle displays — ET is contactless and automatable (inline lines), and gauges coatings and conductivity (bonus functions); MT is visual and sensitive but manual; "inline goes ET, fine hunting goes MT". The difference is automation and bonus abilities.
- vs **Ultrasonic Testing**：skin vs interior — ET is skin-depth bound (surface, near-surface); UT probes the full thickness inside; "shallow ET, deep UT". The difference is depth domain.
- vs **Magnetic Flux Leakage**：AC field vs DC magnetization — MFL saturates and reads leakage fields (full tube wall, ferromagnets only); ET induces AC (any conductor, surface-led); "ferromagnetic full-thickness goes MFL, conductive surface goes ET". The difference is material domain and depth.
- vs **Ultrasonic Thickness Gauging**：eddy-current gauging measures "the insulating layer on a conductive substrate" (converted from lift-off); UT gauging measures the substrate itself (velocity times time). "Paint film goes ET, wall thickness goes UT" — same word "thickness", different object and physics.

### 选择题
A power station's condenser has thousands of titanium tubes to check yearly for thinning and flaws. Why internal-probe ET rather than UT?
- A. ET machines are cheaper
- B. Only ET can rapidly auto-scan thousands of thin tubes — the internal probe draws through at constant speed, results in seconds; UT's point-by-point coupling is infeasible at "many tubes, small bores"
- C. UT cannot measure titanium
- D. ET needs no training
答案: B
解析: "Volume + thin tubes + yearly" pushes efficiency to first place — through-type ET matches exactly; UT handles titanium fine (C), ET also demands certified training (D), and the machines are not cheap (A).

### 接下来学什么
- [[metallographic-analysis]] —— the micro-world's inspection: metallography
- [[magnetic-particle-testing]] —— surface screening's contrast: MT
- [[ultrasonic-testing]] —— the depth-domain contrast: UT sees inside
- [[ndt-overview]] —— the five-method overview and selection, revisited
