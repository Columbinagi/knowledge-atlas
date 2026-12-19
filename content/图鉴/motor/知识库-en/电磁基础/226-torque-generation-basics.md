## 226. How Torque Is Produced

- id: `torque-generation-basics`
- 主题: `t2`

### 你可能会说

> F = BIL computes one wire's force — from a few newtons on one wire to tens of newton-meters on the shaft, which steps are still missing?

### 是什么
Torque is not another kind of force; it is the effect of a force turning about an axis. The same force produces more turning effect the farther its point of application is from the axis. A motor arranges hundreds of conductors around a circle, gives each one a tangential force in the same direction and the same moment arm — the rotor radius — and adds them up into a sustained torque on the shaft.

### 别名
Torque origin、Moment synthesis、The torque chain、Electromagnetic torque's birth

### 正文分点

#### First, turn a wrench
Put a wrench on a nut: press at the end of the handle and it turns easily; grip close to the nut and the same effort barely moves it. A door is the same — push at the handle and it swings; push near the hinge and it resists. The turning effect depends not only on how large the force is, but also on how far it acts from the axis.

#### From one conductor to a ring of them
The rotor is a ring of slots, and every conductor in a slot carries current in the air-gap field. One conductor feels F = B·I·L — B is the gap flux density, I the conductor current, L the conductor length in the field — and the force points along the tangent of the circle (see [[force-on-current-conductor|Force on a Current-Carrying Conductor]]). Every conductor shares the same moment arm, the rotor radius r, so one conductor contributes F×r. One conductor may give only a few newtons; times a 0.05 m radius that is 0.2 N·m. But a ring holds a hundred or more, all pushing the same way, and together they reach tens of newton-meters.

#### Two symbols: T and r
Torque T, in newton-meters (N·m). In plain words, "how much turning effort the shaft sees" — drawn as the purple rotation arrow. Moment arm r (the perpendicular distance from the axis to the force's line of action; for a tangential force it equals the rotor radius), in meters (m) — drawn as the dashed line.

Written out: T = F × r. Check the units: N × m = N·m, exactly torque. It is not a new law, only the lever formula. This card adds only T and r; F was already computed in [[force-on-current-conductor|Force on a Current-Carrying Conductor]].

When many conductors share one direction and one radius, add the forces first and multiply the radius once: T = (sum of forces) × r. That is all "summing" means here.

#### Why the forces must agree in direction
If half the conductors push clockwise and half counter-clockwise, the torques cancel and the motor only heats. The winding layout (phase belts, commutation) must keep every conductor's force pointing the same rotational way at every instant. A DC machine switches current direction with a commutator; an AC machine arranges the phases of its three currents — two ways to enforce "same direction".

#### Where the analogy breaks
The wrench picture is intuitive, but three things fail. A wrench is rigid and its arm is fixed; in a motor the conductors move and the field moves, so the force changes with current and flux density from instant to instant. A wrench stops once the nut is tight, while a motor must keep turning, so the force has to reverse with rotor position instead of staying one way. A wrench has one hand pushing; a motor has a hundred conductors pushing at once, and any one pointing the wrong way drags the rest down.

#### From a few newtons on one wire to tens of newton-meters on the shaft
The chain has four steps, and each can be checked on its own:
- Single force: F = B·I·L (B gap flux density in T, I conductor current in A, L effective conductor length in m), directed along the tangent (→ [[force-on-current-conductor|Force on a Current-Carrying Conductor]]).
- Single moment: T₁ = F·r, where r is the moment arm in m; for a tangential force the arm equals the rotor radius.
- Summing: N conductors pushing the same way add up as T = ΣF·r = (ΣF)·r — only a common r can be factored out.
- Engineering form: T = 9550·P(kW)/n(r/min) = P/Ω, with Ω = 2πn/60 in rad/s and 9550 = 60×1000/2π.
Worked: B = 0.8 T, I = 100 A, L = 0.15 m → F = 12 N per conductor; r = 0.07 m → 0.84 N·m each; 120 conductors in step (ΣF = 1440 N) → T = 100.8 N·m (calculated, uniform field, end effects and skew ignored).

#### Units and orders of magnitude: why tens of newton-meters
A few newtons times a few centimetres is only tenths of a newton-meter per conductor; but there are hundreds of conductors, and B, I and r are all design knobs at once:
- T = N·B·I·L·r, with N the number of series conductors (conductors per slot × slots ÷ parallel paths).
- Geometrically T scales roughly as D²·L (D armature diameter): doubling the diameter gives about 4× the torque at the same flux density and electric loading, but about 16× the inertia — this is exactly the physical origin of the choice between "large-diameter low-speed direct drive" and "small-diameter high-speed, low inertia".
- Thermal limits: current density J typically 5–8 A/mm² (self-cooled; depends on cooling method and insulation class, typical values, varying by manufacturer), stator tooth flux density typically 1.5–1.8 T and gap flux density 0.6–0.9 T; push B further and iron loss grows as B², while saturation makes the exciting current rise non-linearly.
Engineering conversion: 15 kW at 1500 r/min → T = 9550×15/1500 = 95.5 N·m (rated basis); 100 kW at 3000 r/min → 318 N·m. Raising speed in the same frame raises power; torque is what really sets size and cost.

#### Why every force must point the same way
Torque is a vector sum, and misaligned directions cancel: the machine only heats. Two implementations: a DC machine uses a commutator to reverse the current as a conductor moves from one pole to the next; an AC machine uses phase belts and current phases so that the gap field itself rotates and each conductor always sits in a field of the same polarity (→ [[rotating-magnetic-field|Rotating Magnetic Field]]).
Agreement is not automatic: one phase wired backwards, heavy commutator sparking, or a wrong phase sequence from the drive all make part of the conductors push the other way. The symptom is not "slightly less torque" but torque ripple, vibration and current unbalance.

#### Common variants (typology)
Torque splits into families by origin and by time domain; do not mix them:
- By origin: electromagnetic torque = force on current-carrying conductors (this card); reluctance torque = a salient rotor's iron seeking the minimum-reluctance path, no current-carrying conductor needed (→ [[reluctance-torque|Reluctance Torque]]); cogging torque = the detent force between magnets and slots, independent of current, a noise and low-speed smoothness issue.
- By operating point: starting torque, locked-rotor torque (torque at zero speed, one of the rating and performance items), maximum torque (the limit it can still drive when voltage drops), rated torque, peak torque (short-time overload). The ratios are design choices: small and medium induction machines typically show a locked-rotor torque ratio of 1.8–2.5 and a maximum torque ratio of 2.0–3.0 (typical values, varying by frame and manufacturer).
- By time domain: DC machines give nearly constant torque; inverter-fed AC machines add 6× (PWM switching) and 2× (three-phase asymmetry) ripple.
- Torque versus power: T = P/Ω, so the same P means large torque at low speed; specify by torque, label by power.

#### Failure modes and field diagnostics
- Single-phasing: three phases become two, the gap field degrades from circular rotation to elliptical/pulsating, and the torque gains a twice-line-frequency component (100 Hz on a 50 Hz supply). Symptoms: rising current, fast temperature rise, louder vibration and hum, reduced load capability. Check: current unbalance, the 2× frequency vibration component, and winding temperature against the thermal class limits (GB/T 11021-2014). Single-phasing is one of the most common causes of induction motor burnout.
- Locked rotor or overload: the load torque exceeds the maximum torque, speed collapses into locked rotor. Symptoms: current rises to 5–7× rated (typical values, varying by manufacturer) and the winding overheats quickly. Check: overcurrent/thermal protection trips, or a measured torque-speed curve per GB/T 1032-2023.
- Magnetic saturation: gap or tooth flux density pushed too high makes the exciting current rise non-linearly and iron loss grow as B². Symptoms: high no-load current, lower efficiency, high core temperature rise. Check: compare no-load current with the design value and check the magnetic circuit on the B-H curve; do not look only at whether rated-point torque is met.
- Magnet demagnetization: overload or high temperature pushes the magnet operating point below the knee. Symptoms: less torque at the same current, lower back-EMF, higher current. Check: compare the back-EMF constant (V·s/rad or V/(r/min)) with the factory value; a drop in open-circuit back-EMF is the evidence.
- Direction faults: see [[left-right-hand-rules|Left- and Right-Hand Rules]]. Keep the diagnostic paths apart: insufficient torque points to B, I, N, r and thermal limits; torque ripple or reversed rotation points to phase sequence and winding start/finish.

#### How to use the standards
- GB/T 755-2025 (Rotating Electrical Machines — Rating and Performance): defines the rating and performance items and test conditions for rated, locked-rotor and maximum torque; the "tens of newton-meters" here is labelled on that basis, and the exact limits and conditions follow the standard text.
- GB/T 1032-2023 (Test Methods for Three-Phase Induction Motors): how to measure the torque-speed characteristic, locked-rotor and no-load tests; use it as the basis when checking torque capability on site.
- GB/T 1029-2021 (Test Methods for Three-Phase Synchronous Machines): torque and characteristic tests for synchronous machines, including permanent-magnet synchronous machines.
- GB/T 3102.5-1993 (Quantities and Units — Electricity and Magnetism): units and dimensions of torque (N·m), angular velocity (rad/s) and power (W); the origin of the 9550 coefficient is checked with them.
- GB/T 2900.25-2008 (Electrotechnical Terminology — Rotating Electrical Machines): torque, locked rotor and rating terms follow that standard.

Boundary: this card covers only "how force becomes shaft torque"; reluctance torque needs no current-carrying conductor and belongs to [[reluctance-torque|Reluctance Torque]]; compressing the chain into a design formula belongs to [[torque-equation-psi-f-times-iq|Torque Equation]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section perpendicular to the shaft axis: the hatched ring is the rotor core, the centre circle is the shaft with opposite hatching, eight slot cavities hold copper conductors in brand colour, orange arrows are the tangential forces, the purple arc is the summed torque and the dashed line is the moment arm (equal to the rotor radius); schematic scale">
  <defs>
    <pattern id="t226-rotor" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1.2"/>
    </pattern>
    <pattern id="t226-shaft" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(-45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1.2"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="140" cy="120" r="74" fill="url(#t226-rotor)" stroke="var(--gray-4)" stroke-width="2"/>
    <circle cx="140" cy="120" r="20" fill="url(#t226-shaft)" stroke="var(--gray-4)" stroke-width="1.8"/>
    <circle cx="196.0" cy="120.0" r="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="196.0" cy="120.0" r="6" fill="var(--brand)"/>
    <circle cx="179.6" cy="80.4" r="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="179.6" cy="80.4" r="6" fill="var(--brand)"/>
    <circle cx="140.0" cy="64.0" r="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="140.0" cy="64.0" r="6" fill="var(--brand)"/>
    <circle cx="100.4" cy="80.4" r="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="100.4" cy="80.4" r="6" fill="var(--brand)"/>
    <circle cx="84.0" cy="120.0" r="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="84.0" cy="120.0" r="6" fill="var(--brand)"/>
    <circle cx="100.4" cy="159.6" r="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="100.4" cy="159.6" r="6" fill="var(--brand)"/>
    <circle cx="140.0" cy="176.0" r="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="140.0" cy="176.0" r="6" fill="var(--brand)"/>
    <circle cx="179.6" cy="159.6" r="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <circle cx="179.6" cy="159.6" r="6" fill="var(--brand)"/>
    <line x1="196.0" y1="112.0" x2="196.0" y2="94.0" stroke="var(--orange)" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="196.0,90.0 200.5,97.0 191.5,97.0" fill="var(--orange)"/>
    <line x1="148.0" y1="64.0" x2="166.0" y2="64.0" stroke="var(--orange)" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="170.0,64.0 163.0,68.5 163.0,59.5" fill="var(--orange)"/>
    <line x1="84.0" y1="128.0" x2="84.0" y2="146.0" stroke="var(--orange)" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="84.0,150.0 79.5,143.0 88.5,143.0" fill="var(--orange)"/>
    <line x1="132.0" y1="176.0" x2="114.0" y2="176.0" stroke="var(--orange)" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="110.0,176.0 117.0,171.5 117.0,180.5" fill="var(--orange)"/>
    <path d="M120.5 92.1 A 34 34 0 0 1 159.5 92.1" fill="none" stroke="var(--purple)" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="165,96 155,95 159,87" fill="var(--purple)"/>
    <line x1="140" y1="120" x2="184" y2="120" stroke="var(--text-3)" stroke-width="1.4" stroke-dasharray="5 4"/>
    <line x1="238" y1="82" x2="198" y2="98" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="238" y1="114" x2="203" y2="119" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="238" y1="154" x2="208" y2="142" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="238" y1="186" x2="184" y2="121" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="140" y1="34" x2="140" y2="86" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="140" y="30" text-anchor="middle" fill="var(--purple)">Torque T</text>
    <text x="238" y="78" fill="var(--orange)">Tangential F</text>
    <text x="238" y="118" fill="var(--text-2)">Conductors</text>
    <text x="238" y="158" fill="var(--text-2)">Rotor core</text>
    <text x="238" y="190" fill="var(--text-2)">Arm r</text>
    <text x="140" y="136" text-anchor="middle" fill="var(--text-2)">Shaft</text>
    <text x="140" y="212" text-anchor="middle" fill="var(--text-3)">Schematic section: hatched rotor core</text>
  </g>
</svg>
```

### 一句话
Each force times its radius, all adding the same way: torque appears on the shaft.

### 使用场景
**什么时候用**
- Upgrading a single F = BIL into a machine-level torque estimate
- Seeing why winding layouts insist on aligned directions and phase belts
- Completing the physical chain before entering t3's torque equation

**什么时候不用**
- Looking up a rated torque — the nameplate and t8 are faster
- Reluctance or cogging torque — neither rides on current-carrying conductors; they have their own cards
- Instantaneous torque waveforms — that needs t3's dq model

### 主线位置
当前: 2
标题: Grasp the principles
说明: Fourteenth card: the electromagnetic basics' closing card — the previous thirteen concepts twist into one quantity, torque

1. Convert one —— F times radius r gives a single moment
2. Sum the many —— hundreds aligned assemble T
3. Guard direction —— the layout keeps forces on one side
4. Reach design —— the chain condenses into T ∝ flux linkage × q-axis current (expanded in t3)

### 容易混淆
- vs **Single Ampere force**：F = BIL is a force; multiplying by the arm and summing is torque — stopping at the force is the classic beginner's half-way point.
- vs **Reluctance torque**：reluctance torque needs no current-carrying conductor (iron seeks the easy path); it has another source and can coexist additively.
- vs **Rated torque**：this card is "how torque arises"; the rating is the engineered label afterward — physics versus spec.

### 选择题
Rotor radius 0.05 m, per-conductor force 4 N, 120 conductors pushing the same way. The total torque is about?
- A. 0.2 N·m
- B. 24 N·m
- C. 240 N·m
- D. 4.8 N·m
答案: B
解析: Per conductor 4 × 0.05 = 0.2 N·m; 120 in step give T = 120 × 0.2 = 24 N·m — skipping "times radius" or "the sum" both miss.

### 接下来学什么
- [[rotating-magnetic-field]] —— the rotating field is the torque stage of AC machines
- [[torque-equation-psi-f-times-iq]] —— t3 compresses the chain into a design formula
- [[force-on-current-conductor]] —— back to the chain's start: a single conductor's force

### 来源
- 《电机学》Electric Machinery, 5th ed., Appendix B "Electromagnetic Torque" §B.1 (forces on current-carrying conductors and ferromagnetic bodies in a magnetic field): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《电磁学》Electromagnetics, 4th ed., Ch. 4 "Steady Magnetic Field" §4.2 (Ampere's law): Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: Standardization Administration of China, 2025 (rating and performance items, test conditions for rated, locked-rotor and maximum torque)
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors: Standardization Administration of China, 2023 (torque-speed characteristic, locked-rotor and no-load tests)
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines: Standardization Administration of China, 2021 (torque and characteristic tests for synchronous machines)
- GB/T 3102.5-1993 Quantities and Units — Electricity and Magnetism: Standardization Administration of China, 1993 (units of torque, angular velocity and power)
- GB/T 2900.25-2008 Electrotechnical Terminology — Rotating Electrical Machines: Standardization Administration of China, 2008 (torque, locked rotor, rating terms)
