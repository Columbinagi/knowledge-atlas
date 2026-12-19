## 216. Faraday's Law of Induction

- id: `faraday-law`
- 主题: `t2`

### 你可能会说

> Generators spin and produce electricity, motors spin and produce back-EMF — what law actually stands behind the word "induction"?

### 是什么
Take a bar magnet and push it into a coil connected to a galvanometer: the needle kicks. Leave the magnet resting inside the coil: the needle returns to zero. Pull it out: the needle kicks the other way. Motion makes electricity, stillness does not — that is exactly what Faraday's law states: when the flux threading a loop changes, an induced EMF appears in the loop, and the faster the change, the larger the EMF.

Analogy: think of induction as flux "passing through" the coil. Where the analogy fails: flux is not a stream of particles but a state of the field; "passing through" is only a way of counting how much is linked, and what really produces the EMF is the rate of change.

### 别名
Law of electromagnetic induction、Induction law、Faraday's rule、Flux-to-voltage law

### 正文分点

#### Do the insertion experiment
Coil to galvanometer, magnet in, hold, out — the needle deflects, returns, deflects the opposite way. The experiment says one thing: electricity appears not when there is flux, but when the flux changes. The direction of change sets the EMF direction; the speed sets its size.

#### Only the change rate matters
Flux Φ, in webers (Wb), means "how many field lines in total thread this loop". Induced EMF is written e, in volts (V), meaning "the voltage pushed out at the loop terminals". e is proportional to the flux change rate, that is, how fast Φ changes; with the magnet at rest the rate is zero and e is zero, however large the flux itself is.

#### Turns are the multiplier
Each turn's induced EMF adds in series: an N-turn coil gives N times the per-turn value, where N is the turn count, dimensionless. Written out: e = N × dΦ/dt, with dΦ/dt the flux change rate (webers per second). This is why windings stack turns — to build a usable voltage from tiny per-turn inductions.

#### Two ways to make the change
Flux can change by "the flux varying": in a transformer the core is static and the flux alternates with the current. It can also change by "the area varying": conductors sweep the field and the effective area changes with rotation. A motor's back-EMF is the latter — rotor motion makes the flux linked by the windings vary periodically.

#### The back-EMF preview
Once spinning, the stator windings keep linking a changing rotor field, and an EMF proportional to speed appears. It pushes against the supply and limits the current — the key to "why current shrinks at high speed"; t3 unfolds it from [[back-emf-basics|Back-EMF]].

#### Orders of magnitude: how many volts per turn?
For sinusoidal flux the rms formula is E = 4.44·f·N·Φm. E is the rms induced EMF (V), f the frequency (Hz), N the turn count (dimensionless), Φm the flux amplitude per turn (Wb); 4.44 = √2·π ≈ 4.4429 comes from integrating e = N·dΦ/dt for sinusoidal flux. With N = 100, Φm = 0.005 Wb and f = 50 Hz: E = 4.44×50×100×0.005 = 111 V (calculated value); the same flux at 400 Hz gives 888 V. Frequency and turns are the two voltage knobs.
A single change event is easier as an average rate: ΔΦ = 2 mWb changing linearly in 5 ms gives |e| = ΔΦ/Δt = 2×10⁻³/5×10⁻³ = 0.4 V per turn (average), and 10 turns in series give 4 V.
A conductor cutting a field uses another form: e = B·l·v (B in T, l the effective conductor length in m, v the speed perpendicular to B in m/s; valid when the three are mutually perpendicular). With B = 0.8 T, l = 0.3 m and v = 15 m/s, e = 3.6 V (calculated value). Motor back-EMF is this branch: l is the active conductor length and v the tangential conductor speed.
State the conditions: E = 4.44fNΦm holds only for sinusoidal flux; square-wave or PWM supply carries flux harmonics, so you must return to e = N·dΦ/dt segment by segment, and peak-to-rms ratios also differ from the sine case.

#### What the standards fix: quantities, terms, tests
Names and units of quantities are unified by GB/T 3102.5-1993 "Quantities and units — Electricity and magnetism": flux (Wb), flux density (T), EMF (V) and permeability (H/m) all have prescribed names, symbols and definitions, with the exact entries in the standard text. Terminology is unified by GB/T 2900.25-2008 "Electrotechnical terminology — Rotating electrical machines" (definitions of induced EMF, excitation, armature reaction and so on, exact entries in the standard text), so the same phenomenon is not called different names in different documents.
On the machine side, GB/T 755-2025 "Rotating electrical machines — Rating and performance" specifies service requirements under rated voltage, frequency and their permissible deviations, with the exact deviation ranges and assessment rules in the standard text; GB/T 1029-2021 "Test methods for three-phase synchronous machines" covers tests such as the open-circuit characteristic of synchronous machines (exact test items per the standard text). One point must be clear: the back-EMF constant Ke is not a quantity any standard directly assesses. In engineering it is obtained by driving the machine externally and measuring the open-circuit line voltage at several speeds, taking the slope Ke = E/n (in V·min/r or V/(r/min)) — that is a practice, not a standard clause; insulation resistance, DC resistance and no-load current tests follow the relevant test-method standards.

#### Common variants (typology): four kinds of induced EMF
One law e = −dΦ/dt splits by "why the flux changes", and the branches must be kept apart in engineering:

| Type | Expression | Why the flux changes | Typical case | Watch out |
|---|---|---|---|---|
| Transformer (induced) EMF | e = N·dΦ/dt | flux in the magnetic circuit alternates with current; coil and field are relatively static | transformers, induction-motor stators, excitation windings | proportional to f for sine, E = 4.44fNΦm |
| Motional (cutting) EMF | e = B·l·v (vector form e = ∫(v×B)·dl) | conductor and field move relatively; the linked effective area changes | generator rotors, DC armatures, motor back-EMF | proportional to speed, the source of Ke; direction from v×B |
| Self-induced EMF | e_L = −L·di/dt | the coil's own current change alters its own flux | switching off inductive loads, PWM chopping, relay coils | depends only on its own current change rate; the minus sign opposes the change |
| Mutually induced EMF | e_2 = −M·di_1/dt | current change in another coil | transformer primary/secondary, wireless charging | set by mutual inductance M, coupling factor and relative position |

Key point: induced and motional are not two laws but two ways of bookkeeping the same flux change rate (B changing vs area changing); both exist in one machine — stator windings see the transformer EMF from the rotating field, rotor bars see the motional EMF from cutting the field.

#### Failure modes and field criteria
Induced EMF departing from its normal value shows up in four observable ways:
- Turn-to-turn short circuit: some turns are shorted, the effective turn count N falls, and back-EMF drops at the same speed; circulating current in the shorted turns causes local overheating. Symptoms: no-load current rises, three-phase no-load currents become unbalanced, back-EMF waveform distorts, local hot spots (thermal camera), insulation resistance falls. Criteria: back-EMF constant Ke = E/n below the design value or same-model reference (the percentage threshold is set by the maker; 5% warning is a common engineering practice), unbalanced three-phase open-circuit voltages, plus surge/impulse turn testing and thermal localisation; note that a turn-to-turn short barely changes DC resistance, so a multimeter alone will not find it.
- Magnetic saturation: the flux waveform is clipped into a flat top, where dΦ/dt is small while the edges are steep, so the induced EMF waveform flattens and grows spikes and harmonics. Symptoms: no-load voltage THD rises, Ke becomes less linear with excitation or speed, excitation current climbs nonlinearly. Criteria: oscilloscope line-voltage waveform, FFT of 3rd/5th/7th harmonics (THD clearly above the factory or same-model reference), and a check whether flux density exceeds the material's knee point.
- Permanent-magnet demagnetisation: irreversible demagnetisation lowers Φm and hence Ke. Symptoms: open-circuit voltage below the factory value at the same speed, load current rises, efficiency falls. Criteria: ratio of back-EMF to the factory value (threshold per grade and maker), three-phase unbalance, teardown inspection of the magnets when needed.
- Winding connection error: one phase reversed or the phase order wrong, so the three-phase back-EMFs are out of phase. Symptoms: severe no-load three-phase voltage unbalance, circulating current in parallel paths, abnormal starting current. Criteria: three-phase symmetry check, phase-sequence meter, back-EMF phasor comparison.
Quick field order: first measure the three-phase open-circuit voltage at the same speed and temperature and compute Ke against the design or same-model reference; then an oscilloscope for waveform and FFT; then insulation resistance, DC resistance and no-load current; finally surge/impulse turn testing or teardown.

Boundary: this card only covers the magnitude of induced EMF set by the flux change rate; why the direction always opposes the change belongs to [[lenz-law]], and coil linkage and back-EMF belong to [[induced-emf-in-coil]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Faraday-law diagram (orthographic schematic, not to scale): pushing a bar magnet into the coil makes the galvanometer needle deflect, while a still magnet leaves it at zero; the right panel notes induced emf proportional to the rate of flux change">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="40" y="150" width="60" height="44" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="2.2"/>
    <line x1="70" y1="194" x2="70" y2="166" stroke="var(--text-2)" stroke-width="1.6"/>
    <text x="70" y="140" text-anchor="middle" fill="var(--text-2)">Galvanometer</text>
    <line x1="70" y1="144" x2="70" y2="150" stroke="var(--gray-4)" stroke-width="1"/>
    <ellipse cx="150" cy="108" rx="20" ry="52" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <ellipse cx="166" cy="108" rx="20" ry="52" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <ellipse cx="182" cy="108" rx="20" ry="52" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <text x="150" y="40" text-anchor="middle" fill="var(--text-2)">Coil (N turns)</text>
    <line x1="150" y1="44" x2="150" y2="56" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="158" y="74" width="24" height="22" fill="var(--orange)"/>
    <text x="170" y="90" text-anchor="middle" fill="var(--on-brand)">N</text>
    <rect x="158" y="120" width="24" height="22" fill="var(--purple)"/>
    <text x="170" y="136" text-anchor="middle" fill="var(--on-brand)">S</text>
    <text x="100" y="88" text-anchor="end" fill="var(--text-2)">Magnet</text>
    <line x1="104" y1="88" x2="157" y2="88" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="250" y1="108" x2="210" y2="108" stroke="var(--green)" stroke-width="2.2"/>
    <path d="M210 103 L200 108 L210 113 Z" fill="var(--green)"/>
    <text x="230" y="84" text-anchor="middle" fill="var(--green)">Insertion</text>
    <line x1="230" y1="88" x2="246" y2="106" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="270" y="44" width="118" height="120" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2.2"/>
    <text x="282" y="72" fill="var(--text-2)">Flux change</text>
    <text x="282" y="96" fill="var(--text-2)">→ induced e</text>
    <text x="282" y="120" fill="var(--text)">e = N·dΦ/dt</text>
    <text x="282" y="146" fill="var(--brand)">Rate sets size</text>
    <text x="200" y="220" text-anchor="middle" fill="var(--text-3)">No EMF when still; EMF only when moving</text>
  </g>
</svg>
```

### 一句话
Only changing flux induces: the needle deflects on insertion, back to zero when still.

### 使用场景
**什么时候用**
- Understanding the one mechanism behind generators, transformers and back-EMF
- Explaining "why a still magnet makes no power" and "why faster means higher voltage"
- Grounding before eddy loss and Lenz's law

**什么时候不用**
- Problems Ohm's law already solves — conduction, not induction
- Force direction in static fields — Ampere force's territory
- Concrete back-EMF waveforms and values of a machine — the t3 back-EMF cards are more specific

### 主线位置
当前: 2
标题: Grasp the principles
说明: Ninth card: the flux-to-voltage law, welding "change" to "EMF" — the root of back-EMF and generators

1. Keep the condition —— changing flux only, rate sets size
2. Multiply turns —— N turns stack into usable voltage
3. Split the routes —— transformers change flux, motors change by rotation
4. See back-EMF —— a spinning motor carries a voltage that pushes back

### 容易混淆
- vs **Ampere's law**：Ampere's law runs electricity to magnetism, Faraday's law runs changing magnetism to electricity — mirror images of each other.
- vs **Lenz's law**：Faraday sets the size, Lenz sets the direction; Lenz is the "direction patch" of Faraday, next card.
- vs **Self-induced EMF**：a coil's own current change also induces EMF (self-induction); this card covers external flux, self-induction belongs to inductance topics.

### 选择题
A bar magnet sits fully inside the coil, motionless. What does the galvanometer read?
- A. Large steady deflection
- B. Zero — the flux no longer changes, induced EMF is zero
- C. Reverse deflection
- D. It depends on insertion speed
答案: B
解析: Induced EMF reads only the change rate; once static, dΦ/dt = 0 and no EMF appears however large the flux itself is — the core statement of Faraday's law.

### 接下来学什么
- [[induced-emf-in-coil]] —— land the law on a coil: flux linkage and where back-EMF comes from
- [[lenz-law]] —— why induction always "opposes the change"
- [[eddy-current-loss]] —— the law's byproduct inside the core: eddy currents

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 5 "Electromagnetic Induction and Transients": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 4 "AC Windings: Their EMF and MMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 3102.5-1993 Quantities and units — Electricity and magnetism: Standards Press of China, 1993 (names and symbols of flux, flux density, EMF and other quantities)
- GB/T 2900.25-2008 Electrotechnical terminology — Rotating electrical machines: Standards Press of China, 2008 (definitions of rotating-machine terms)
- GB/T 755-2025 Rotating electrical machines — Rating and performance: Standards Press of China, 2025 (service requirements under rated voltage, frequency and permissible deviations)
- GB/T 1029-2021 Test methods for three-phase synchronous machines: Standards Press of China, 2021 (open-circuit characteristic and other tests)
