## 218. EMF Induced in a Coil

- id: `induced-emf-in-coil`
- 主题: `t2`

### 你可能会说

> Push a bar magnet into a coil and the voltmeter across it kicks once; hold the magnet still and the needle falls back to zero. Where does this voltage, which appears only while something moves, come from?

### 是什么
Wind a length of wire into many turns and you have a winding. As the magnet approaches or leaves, the flux through the coil changes, and each turn is pushed like a tiny cell; the cells add up along the winding, and an EMF appears across the terminals, able to drive current through an outside circuit. When a motor spins, the rotor magnets sweep past the stator winding and produce exactly this EMF — it opposes the supply, hence the name back-EMF. The formula comes later; first see how one turn builds up and how many turns add.

### 别名
Winding EMF、Linkage EMF、Coil voltage、Induced terminal voltage

### 正文分点

#### First, an experiment: only motion makes voltage
Push a bar magnet slowly into a coil: the needle swings one way. Stop: it returns to zero. Pull the magnet out: the needle swings the other way. The size of the swing depends only on how fast you move, not on where the magnet rests inside the coil. This is the easiest point to miss: induced EMF tracks the rate of flux change, not the amount of flux.

#### Which flux counts: linkage
A coil encloses an area, and only flux that truly threads that area counts. Each turn encloses its own area, and when the same flux passes through every turn we call it linkage. Add up the flux linked by all turns and you get the flux linkage ψ, in webers (Wb). In plain words, ψ is "how much flux all these turns have gathered", drawn as the region inside the dashed orange outline; it is not the thickness of a magnet.

#### Many turns in series: stacking the per-turn EMF
One turn's induced EMF is the rate of change of its own linked flux; N turns in series along the winding path add their EMFs, and the terminal value is written e, in volts (V). In plain words, e is "the push on charge across the terminals", drawn as the two leads on the right. Replacing the turn-by-turn sum with flux linkage gives e = dψ/dt = N·dΦ/dt: faster change means higher voltage, and more turns amplify the same change. Here ψ and e are the two new symbols of this card; Φ is the flux through one turn (Wb) and N is the turn count (turns, dimensionless), already introduced in [[faraday-law|Faraday's Law]].

#### Formula, units and when it applies
Write one turn's EMF by definition as e = −dΦ/dt (the minus sign carries direction, and the direction rule belongs to [[lenz-law|Lenz's Law]]); N turns in series along one path add up, and this card takes magnitude first: e = N·dΦ/dt = dψ/dt. Symbols and units: Φ is the flux through one turn (webers, Wb), ψ = N·Φ is the flux linkage (Wb), t is time (s), e is EMF (volts, V); Wb/s and V agree dimensionally, so check dimensions first. The form assumes two things: every turn links the same flux in the same phase, and winding resistance and leakage are ignored for now — a real terminal-voltage reading must subtract the resistive and leakage-reactive drops, which belong to t4 and the circuit equations.
In sinusoidal steady state the RMS form is handier: E = 4.44·f·N·Φ_m, where Φ_m is peak flux per pole (Wb), f is electrical frequency (Hz), and 4.44 = 2π/√2 converts sine peak to RMS; the expression assumes a full-pitch concentrated winding (winding factor k_w = 1). Electrical frequency and speed are linked by f = p·n/60: p is pole pairs and n is speed (r/min). Together the two equations translate "speed" into "how fast the flux changes", which is why back-EMF is proportional to speed.

#### Order of magnitude: back-EMF of a drive motor
Work an integer example that closes (calculated values, assuming sinusoidal flux and uniform air-gap density): pole pairs p = 4 and speed n = 6000 r/min give f = p·n/60 = 400 Hz; with peak flux per pole Φ_m = 10 mWb, 20 turns in series per phase and k_w = 1, each turn gives 4.44 × 400 × 0.01 ≈ 17.8 V RMS, so 20 turns give about 355 V phase (about 615 V line). In practice the EMF constant packs this up: KE = line back-EMF RMS at maximum speed ÷ speed; a 400 V class traction motor typically sits at 0.05–0.08 V/(r/min) (typical values, varying with magnet grade, pole count and winding layout), which at 6000 r/min means 300–480 V line. That number pushes in two directions: upward on DC-bus voltage and device rating, downward on the current needed for low-speed torque.

#### Back-EMF: the same voltage opposing the supply
When the motor runs, the rotor magnets sweep past the stator teeth, the linked flux varies at electrical frequency, and e appears at the terminals. Its direction is set by [[lenz-law|Lenz's Law]] and is opposite to the applied voltage — the supply tries to push current in, and e pushes back. The faster the speed, the faster the flux change, the larger e, the smaller the net voltage, and the smaller the current. This is why current falls at high speed, and why current can flow back into the supply during energy recovery.

#### Where this analogy breaks
The "many cells in series" picture works well, with one failure: a cell's EMF is maintained by chemistry whether or not a circuit is connected, while the winding's e exists only while the flux changes and drops to zero when the magnet stops. Another failure: cells in series do not affect each other, but the turns share the same flux and must be summed with their directions and phases together, not one by one.

#### Design trade-off: more turns or fewer turns
For the same output power a winding can be "many turns, little current" or "few turns, much current". More turns: at the same flux change rate the voltage is higher and the current lower, so copper loss I²R falls with the square of current; the price is more copper, larger inductance and leakage, higher back-EMF at speed, a narrower field-weakening range, and — if the controller ever enters active short circuit — a back-EMF that pushes the DC bus up directly. Fewer turns is the mirror image: lower voltage, easy field weakening, but more current for the same torque, so copper loss, device current stress and temperature rise all go up. The flux side has its own price: stronger magnets and a smaller gap raise Φ_m and therefore KE at a given turn count, but the core saturates earlier and fault currents grow. The trade-off lands where neither end crosses its limit: enough DC-bus headroom for back-EMF at top speed, enough temperature headroom for current at low speed and high torque. That is why KE is not "the higher the better".

#### Failure and field criteria
- Turn-to-turn short: a few turns are shorted into a closed loop by an insulation fault, the effective turn count drops, and back-EMF falls in proportion (shorting 1 of 20 turns means about 5% less in theory), while the shorted turns carry a circulating current and overheat locally. What to measure: no-load test line voltages for one low phase and a distorted waveform; DC resistance at standstill for a low reading; infrared for a local hot spot. Confirm with a surge/impulse test; stator winding and turn insulation detail belongs to t9, and this card only gives the electromagnetic criterion "back-EMF drops".
- Magnet demagnetization: heat or an opposing field demagnetizes the magnets, KE falls, line back-EMF at a given speed drops below design, and the controller pushes more current to hold torque. The criterion is measured KE against design/factory values; how much deviation condemns the machine is a maker's rule, and no unified public clause was found. A falling back-EMF also raises the maximum speed, which is one source of overspeed ("runaway") risk.
- Open phase: one phase open has no back-EMF, so the no-load three-phase voltages miss a phase. Criteria: one phase near zero, missing current, increased torque ripple.
- Excessive back-EMF: at top speed the line back-EMF exceeds the maximum voltage the inverter can output, current runs away and the DC bus over-voltages. Criterion: measure line voltage in a top-speed no-load test and compare with the DC bus; engineering practice leaves 5%–15% headroom (typical design practice, varying with control strategy).

#### Common variants (typology)
The same induced EMF has three equivalent write-ups, and which one you use depends on what you already know:
- Flux-linkage rate: e = N·dΦ/dt = dψ/dt. Valid for any waveform and any turn count as long as ψ(t) is known; dimension Wb/s = V. Use it for the general definition, transients and waveform analysis.
- Cutting EMF: e = B·l·v for one conductor. Valid for a conductor cutting field lines at speed v in a constant field; dimension T·m·(m/s) = V. Use it for the intuitive speed-to-voltage derivation; every conductor in the air gap follows it, then turns add in series.
- Sinusoidal RMS: E = 4.44·f·N·Φ_m. Valid for sinusoidal steady state and a full-pitch concentrated winding; dimension Hz·Wb = V. Use it to size turns and match KE.
They are not three laws but three ways to compute one thing; the classic mistake is putting a peak value into the RMS formula or treating a line value as a phase value. Distributed and short-pitched windings multiply by k_w < 1, and that discount belongs to t4's [[winding-factor|Winding Factor]]. Another family contrast is transformer EMF versus motional EMF: the first comes from flux changing in a stationary loop (transformers, mutual induction), the second from a conductor cutting field lines (generators, the motor air gap); in a motor both are often present at once, and the flux-linkage form folds them into one equation.

#### How to use the standard clauses
- GB/T 2900.25-2008 Electrical Terminology — Rotating Machines governs words: read "induced EMF", "flux linkage" and "back-EMF" in drawings and test reports by its definitions, and do not confuse terminal voltage with EMF.
- GB/T 3102.5-1993 Quantities and Units — Electricity and Magnetism governs units: write Wb, T, V and A by it, and check dimensions before discussing numbers.
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance governs ratings: rated voltage and rated frequency are nominal values fixed there; the EMF constant is a design parameter the standard does not give, so do not look up KE in it.
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines governs measurement: no-load back-EMF and three-phase voltage balance of a PM synchronous machine fall under synchronous-machine testing; the exact test items and criteria are as the standard text says.

Boundary: this card covers only how the terminal EMF arises; field distribution and gap flux belong to [[magnetic-field-basics|Magnetic Field Basics]] and [[air-gap-flux-and-psi-f|Air-Gap Flux and ψf]]; the winding-factor discount belongs to t4's [[winding-factor|Winding Factor]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Coil EMF, axonometric schematic: an N-turn series coil is threaded along its axis by one flux Φ, forming the linkage ψ = N·Φ, and the terminals deliver e = N·dΦ/dt">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <ellipse cx="112" cy="110" rx="30" ry="44" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <ellipse cx="126" cy="110" rx="30" ry="44" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <ellipse cx="140" cy="110" rx="30" ry="44" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <ellipse cx="154" cy="110" rx="30" ry="44" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <line x1="76" y1="110" x2="198" y2="110" stroke="var(--orange)" stroke-width="1.8" stroke-dasharray="6 3"/>
  <path d="M208 110 l-9 -4.5 v9 Z" fill="var(--orange)"/>
  <line x1="166" y1="84" x2="238" y2="66" stroke="var(--brand)" stroke-width="1.6"/>
  <line x1="166" y1="136" x2="238" y2="154" stroke="var(--brand)" stroke-width="1.6"/>
  <circle cx="238" cy="66" r="3.2" fill="var(--brand)"/>
  <circle cx="238" cy="154" r="3.2" fill="var(--brand)"/>
  <text x="8" y="36" fill="var(--orange)">Linked flux Φ (Wb)</text>
  <line x1="100" y1="40" x2="76" y2="110" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="20" y="196" fill="var(--brand)">Coil: N turns in series</text>
  <line x1="100" y1="188" x2="114" y2="154" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="248" y="56" fill="var(--brand)">Terminal EMF e (V)</text>
  <line x1="248" y1="60" x2="240" y2="65" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="248" y="86" fill="var(--orange)">ψ = N·Φ (Wb)</text>
  <line x1="246" y1="90" x2="154" y2="110" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="248" y="112" fill="var(--text-2)">e = N·dΦ/dt</text>
  <text x="248" y="134" fill="var(--text-3)">Unit: V</text>
  <text x="200" y="216" text-anchor="middle" fill="var(--text-2)">Axonometric: one flux threads all N turns</text>
  </g>
</svg>
```

### 一句话
Each turn's EMF adds up at the terminals: e = N·dΦ/dt.

### 使用场景
**什么时候用**
- Seeing where back-EMF comes from and why it tracks speed
- Estimating or checking the match among turns, flux and terminal voltage
- Framing the EMF constant and winding factor before studying them

**什么时候不用**
- Pure resistive drops — Ohm's law territory
- Direction of induction — [[lenz-law|Lenz's Law]] is more direct
- Exact slot and end-turn leakage reactance — t4 and field analysis

### 主线位置
当前: 2
标题: Grasp the principles
说明: Tenth card: Faraday's law arrives at the winding terminals, and back-EMF tells its origin story here

1. Run the experiment —— motion makes voltage, rest returns to zero
2. Meet linkage —— only flux through the coil counts
3. Stack the turns —— N turns become the terminal EMF
4. Meet back-EMF —— the voltage that opposes the supply

### 容易混淆
- vs **Faraday's law**：Faraday speaks of any loop; this card turns the loop into an N-turn winding, adding "which flux links" and "how turns add".
- vs **The EMF constant KE**：this card gives the physical origin; KE is a design constant packing "volts per rpm", see t3's [[kt-and-ke-constants|Torque Constant and EMF Constant]].
- vs **Self-induction voltage**：a coil's own changing current also produces a voltage, but that is a separate account from external-flux linkage; do not mix them at the terminals.

### 选择题
A machine's speed doubles with everything else unchanged. How does the winding's back-EMF change?
- A. Almost unchanged
- B. Roughly doubles
- C. Roughly quadruples
- D. Halves
答案: B
解析: Doubling speed doubles the flux change rate, and back-EMF is proportional to speed (the physical meaning of KE); quadrupling is eddy loss's law — do not mix them.

### 接下来学什么
- [[lenz-law]] —— why back-EMF always pushes against the change: the direction rule
- [[back-emf-basics]] —— t3 retells back-EMF from the machine view
- [[winding-factor]] —— why the turn sum is discounted, in t4

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 5 "Electromagnetic Induction and Transient Processes": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 4 "AC Windings: Their EMF and MMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008 Electrical Terminology — Rotating Machines: Standardization Administration of China, 2008 (definitions of induced EMF and flux linkage)
- GB/T 3102.5-1993 Quantities and Units — Electricity and Magnetism: Standardization Administration of China, 1993 (units Wb, T, V, A)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: Standardization Administration of China, 2025 (rated voltage and rated frequency)
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines: Standardization Administration of China, 2021 (no-load EMF and three-phase voltage balance tests)
