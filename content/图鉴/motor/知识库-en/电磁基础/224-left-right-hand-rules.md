## 224. Left- and Right-Hand Rules

- id: `left-right-hand-rules`
- 主题: `t2`

### 你可能会说

> The winding is wired but you are unsure of rotation; the book says "use the right-hand screw", yet the right-hand rule also uses the right hand, and what does the left-hand rule do? How are the three hand shapes separated?

### 是什么
Three hand shapes answer three questions: use the right-hand screw for the field a current makes, the left-hand rule for the force a current feels in a field, and the right-hand rule for the EMF a moving conductor generates. They do not explain "why"; they fix directions, serving as a quick reference for wiring and reading diagrams. The common premise: directions are cleanest when field, current and motion are mutually perpendicular.

### 别名
Hand rules、Direction rules、Left-hand/right-hand rule、Handiness quick reference

### 正文分点

#### Separate the three questions first
Do not memorize hands first; memorize questions. First: given a current, which way does its field circulate? — right-hand screw. Second: given current and field, which way is the force? — left-hand rule. Third: given conductor motion and field, which way is the induced current? — right-hand rule. Ask the right question and the hand follows. None of the three is a new law; each translates a cross product into a hand posture. This card borrows symbols from earlier cards: B is flux density (T), I current (A), F force (N), e EMF (V); no new symbols are added.

#### Right-hand screw: current makes field
Point the thumb along the current; the curled fingers give the field circulation. A straight wire uses "fingers curl around the wire"; a coil uses "fingers follow the current, thumb gives the field". Winding polarity depends on it: reverse the lead, the thumb reverses, and the pole flips. It shares the right hand with the right-hand rule but answers a different question.

#### Left-hand rule: current feels force
Let field lines enter the palm, point the four fingers along the current, and the thumb gives the Ampere force. It answers "motor questions": given B and I, find F. Winding forces, eddy damping forces and loudspeaker cone thrust all use it. Origin and size are in [[force-on-current-conductor|Force on a Current-Carrying Conductor]].

#### Right-hand rule: motion makes electricity
Let field lines enter the palm, point the thumb along the conductor's motion, and the four fingers give the induced EMF. It answers "generator questions": given motion and field, find the induced current. Generator, back-EMF and eddy directions all come from here; the size-and-rate relation is in [[induced-emf-in-coil|EMF Induced in a Coil]] and [[faraday-law|Faraday's Law]].

#### The mnemonic and the mix-up guard
The mnemonic: "left hand motors, right hand generators, right-hand screw for polarity". To guard against mix-ups ask one thing: do I know current or motion? Known current seeking force — left; known motion seeking electricity — right; known current seeking field — right-hand screw. A wrong hand is not trivial: reverse a winding and you get reverse rotation at best, a burnt machine at worst.

#### Vector forms and worked numbers
Hands fix direction; formulas give size. Check dimensions first: B in T, I in A, L in m, F in N, v in m/s, e in V.
The right-hand screw matches Ampere's circuital law ∮B·dl = μ0·ΣI (steady current, no ferromagnetic medium): for a long straight wire B = μ0·I/(2πr), with μ0 = 4π×10⁻⁷ H/m. Worked: I = 100 A at r = 0.05 m → B = 4×10⁻⁴ T = 0.4 mT (calculated, infinite-wire approximation).
The left-hand rule matches F = I·L×B, magnitude F = B·I·L·sinθ (θ between B and I). Worked: air-gap flux density B = 1.5 T (a high value; 0.6–0.9 T is common in small and medium machines), I = 200 A, effective length L = 0.2 m, θ = 90° → F = 60 N (calculated, uniform field, full length inside the field).
The right-hand rule matches motional EMF e = B·L·v·sinθ (v taken perpendicular to the field lines). Worked: B = 1.5 T, L = 0.2 m, v = 10 m/s → e = 3 V (calculated, open circuit, no resistive drop).
In all three the hand gives direction and the unit gives magnitude; feed mT in as T and the result is off by 1000× even when the direction is right.

#### Validity: perpendicular, uniform, instantaneous
- Perpendicular for a maximum: at θ = 90° both F and e peak; at θ = 0 (conductor parallel to the field) F = 0 and e = 0. That is why conductors in a machine are placed as perpendicular to the field as possible — any skew throws force away.
- Uniform versus local: a hand gives the direction at the short segment where the conductor sits. In a real machine the field turns around the circumference, so every conductor must be judged and summed separately; that step is [[torque-generation-basics|How Torque Is Produced]].
- Instantaneous: AC reverses every half cycle, so a hand gives a direction at one instant. Stable rotation comes from the phase arrangement of the three currents (→ [[rotating-magnetic-field|Rotating Magnetic Field]]), not from one posture.

#### Three design consequences
- Rotation and wiring: in a three-phase machine rotation follows phase sequence, so swapping any two phases reverses it; the correspondence between terminal markings and direction of rotation is specified in GB/T 1971-2021 (Rotating Electrical Machines — Terminal Markings and Direction of Rotation). DC machines differ: reversing only the armature or only the field reverses rotation, reversing both does not — that takes two steps, the screw rule (field sets the poles) plus the left-hand rule (armature feels force).
- Poles and polarity: the screw rule maps current to N/S and underlies winding start and finish, magnet magnetization direction and current-transformer polarity. Reverse one phase's start and finish and that phase's MMF flips by 180°, so the three phases are no longer symmetric.
- Generator and back-EMF: the right-hand rule gives the induced EMF direction, which always opposes the force driving the conductor (→ [[lenz-law|Lenz's Law]]). In a motor the same hand gives a back-EMF that brakes; this card fixes its direction, its magnitude sets the current, see [[induced-emf-in-coil|EMF Induced in a Coil]].

#### Common variants (typology)
Four direction-finding tools, separated by "what is known, what is sought":
- Right-hand screw (Ampere's rule): known current → field circling the current axis; the geometry is axial, so it is drawn in an axial view (→ [[ampere-law-and-mmf|Ampere's Law and MMF]]).
- Left-hand rule (motor rule): known current and field → force; the three are mutually perpendicular.
- Right-hand rule (generator rule): known motion and field → induced EMF; the geometry is the same as the left-hand rule, only the known pair changes.
- Lenz's law: known flux change → induced current direction; the right-hand rule plus energy conservation (→ [[lenz-law|Lenz's Law]]).
Mathematically all four are cross products: F = I·L×B, e = (v×B)·L. Hands are the body-feel version; use cross products in formulas and simulations, and never write the hand into a derivation.

#### Failure modes and field diagnostics
A wrong direction is not a typo; it is a measurable fault.
- Reversed phase sequence: a three-phase motor runs backwards — the pump delivers nothing, fan airflow reverses, a conveyor runs the wrong way, and the load may be damaged. Check: jog the first start and watch rotation, or measure with a phase-sequence meter; fix by swapping any two phases. Verify terminal markings against GB/T 1971-2021, not against "that is how it was wired last time".
- One phase start/finish reversed: that phase's MMF flips 180°, so the three phases become asymmetric. Symptoms: high no-load current, unbalanced phase currents, reduced load capability, more vibration and noise dominated by twice line frequency (100 Hz on a 50 Hz supply). Check: current unbalance plus comparison with factory or historical no-load values; a DC resistance check often cannot see it (the three resistances may be equal), so use an induction or surge method to find polarity.
- Wrong polarity or phase sequence at paralleling: closing the breaker produces an inrush current and the protection trips. Check: phase comparison before closing (sequence meter plus a voltmeter across the break) and the current waveform at the instant of closing.
- Wrong hand in design review: using the generator rule for a motor flips the back-EMF sign, and efficiency and temperature-rise calculations follow it into error. Check: go back to the known quantity — known current seeking force is left, known motion seeking EMF is right, known current seeking field is the screw rule.

#### How to use the standards
- GB/T 1971-2021 (Rotating Electrical Machines — Terminal Markings and Direction of Rotation): specifies terminal markings, direction of rotation and their correspondence, and gives common connection diagrams; the "swap two phases to reverse" field operation must land on it, and the exact markings and diagrams follow the standard text.
- GB/T 3102.5-1993 (Quantities and Units — Electricity and Magnetism): defines the units and dimensions of B (T), Φ (Wb), I (A), F (N) and e (V); hands give direction, units give magnitude, and both jobs must be done.
- GB/T 1032-2023 (Test Methods for Three-Phase Induction Motors): a direction check is one of the test items, and the measured procedure follows the standard text — do not replace a measurement with a hand.
- GB/T 2900.25-2008 (Electrotechnical Terminology — Rotating Electrical Machines): terms such as armature, excitation and rotating field follow that terminology system; individual entries follow the standard text.

Boundary: this card fixes direction only. Size and formulas belong to [[force-on-current-conductor|Force on a Current-Carrying Conductor]] and [[induced-emf-in-coil|EMF Induced in a Coil]]; three-phase current phasing belongs to [[three-phase-ac|Three-Phase AC]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic diagram: two side-by-side panels share one set of perpendicular directions. Left: field lines run left to right, current comes out of the page (dot), Ampere force points up — left-hand rule (motor). Right: the same field runs right, the conductor moves up, induced EMF points into the page (cross) — right-hand rule (generator)">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <rect x="16" y="34" width="172" height="142" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
  <text x="102" y="22" text-anchor="middle" fill="var(--text-2)">Motor: left hand</text>
  <line x1="28" y1="70" x2="164" y2="70" stroke="var(--gray-4)" stroke-width="1.6"/>
  <path d="M176 70 l-11 -5 v10 Z" fill="var(--gray-4)"/>
  <line x1="28" y1="88" x2="164" y2="88" stroke="var(--gray-4)" stroke-width="1.6"/>
  <path d="M176 88 l-11 -5 v10 Z" fill="var(--gray-4)"/>
  <circle cx="92" cy="108" r="13" fill="var(--brand)"/>
  <circle cx="92" cy="108" r="3" fill="var(--on-brand)"/>
  <line x1="92" y1="93" x2="92" y2="62" stroke="var(--orange)" stroke-width="2.4"/>
  <path d="M92 54 l-5 9 h10 Z" fill="var(--orange)"/>
  <text x="30" y="60" fill="var(--text-2)">B (T)</text>
  <line x1="56" y1="62" x2="64" y2="69" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="110" y="60" fill="var(--orange)">F (N)</text>
  <line x1="112" y1="68" x2="94" y2="66" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="120" y="172" text-anchor="middle" fill="var(--brand)">I out of page</text>
  <line x1="120" y1="160" x2="96" y2="121" stroke="var(--gray-4)" stroke-width="1"/>
  <rect x="212" y="34" width="172" height="142" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
  <text x="298" y="22" text-anchor="middle" fill="var(--text-2)">Generator: right hand</text>
  <line x1="224" y1="70" x2="360" y2="70" stroke="var(--gray-4)" stroke-width="1.6"/>
  <path d="M372 70 l-11 -5 v10 Z" fill="var(--gray-4)"/>
  <line x1="224" y1="88" x2="360" y2="88" stroke="var(--gray-4)" stroke-width="1.6"/>
  <path d="M372 88 l-11 -5 v10 Z" fill="var(--gray-4)"/>
  <circle cx="288" cy="108" r="13" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>
  <line x1="283" y1="103" x2="293" y2="113" stroke="var(--brand)" stroke-width="1.8"/>
  <line x1="283" y1="113" x2="293" y2="103" stroke="var(--brand)" stroke-width="1.8"/>
  <line x1="288" y1="152" x2="288" y2="133" stroke="var(--brand)" stroke-width="2.4"/>
  <path d="M288 124 l-5 9 h10 Z" fill="var(--brand)"/>
  <text x="304" y="150" fill="var(--brand)">v (m/s)</text>
  <line x1="304" y1="146" x2="290" y2="150" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="290" y="172" fill="var(--text-2)">e into page</text>
  <line x1="330" y1="158" x2="295" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="200" text-anchor="middle" fill="var(--text-2)">Orthographic: one set of perpendicular axes</text>
  <text x="200" y="217" text-anchor="middle" fill="var(--text-3)">Right-hand screw is not in this plane</text>
  </g>
</svg>
```

### 一句话
Three hands, three questions: screw for field, left for force, right for EMF.

### 使用场景
**什么时候用**
- Every electromagnetic direction: winding force, induced EMF, field polarity
- Checking polarity and rotation before connecting winding leads
- Matching arrows to causes while reading the EM cards

**什么时候不用**
- Magnitudes only — compute directly
- System-level vector analysis — hands govern single conductors, vectors govern systems
- Cross-product notation in English texts — hands and cross products are equivalent; use whichever is handy

### 主线位置
当前: 2
标题: Grasp the principles
说明: Thirteenth card: the scattered direction judgments collected into one quick-reference sheet, because a wrong hand inverts cause and effect

1. Split the jobs —— field, force, induction each get a hand
2. Ask the question —— is the known quantity current or motion
3. Keep the mnemonic —— left motors, right generators
4. Guard the mix —— a wrong hand inverts cause; verify before wiring

### 容易混淆
- vs **Left-hand versus right-hand rule**：left takes known current to force (motor); right takes known motion to current (generator); "pushed" uses left, "produced" uses right.
- vs **Screw rule versus right-hand rule**：both use the right hand; the screw maps current to field, the rule maps motion to current.
- vs **Vector cross product**：F = I·L×B matches the hand conclusions; the hands are the body-feel version, equivalent to the math.

### 选择题
A conductor cuts field lines moving to the right; to find the induced current direction, which rule applies?
- A. Left-hand rule
- B. Right-hand rule (field into palm, thumb along motion, fingers along induced EMF)
- C. Right-hand screw rule
- D. Any of them
答案: B
解析: Known motion, sought induced current — a generator question, answered by the right-hand rule; the left-hand rule answers known current seeking force, and the screw rule maps current to field.

### 接下来学什么
- [[torque-generation-basics]] —— with directions set, watch forces become torque
- [[rotating-magnetic-field]] —— three-phase windings arrange directions into a rotating field
- [[force-on-current-conductor]] —— back to the left-hand rule's home scenario

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 4 "Steady Magnetic Field": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电磁学》Electromagnetics, 4th ed., Ch. 5 "Electromagnetic Induction and Transient Processes": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- GB/T 1971-2021 Rotating Electrical Machines — Terminal Markings and Direction of Rotation: Standardization Administration of China, 2021 (terminal markings, direction of rotation and their correspondence, with common connection diagrams)
- GB/T 3102.5-1993 Quantities and Units — Electricity and Magnetism: 1993 (units and dimensions of B, Φ, I, F and e; equivalent to ISO 31-5)
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors: Standardization Administration of China, 2023 (direction check and electrical test methods)
- GB/T 2900.25-2008 Electrotechnical Terminology — Rotating Electrical Machines: 2008 (armature, excitation, rotating field; identical to IEC 60050-411:1996)
