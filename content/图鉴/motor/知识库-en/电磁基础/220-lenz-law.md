## 220. Lenz's Law

- id: `lenz-law`
- 主题: `t2`

### 你可能会说

> Push a bar magnet's N pole into a coil and the hand feels a push back; let it move out and something seems to hold it. The coil is not powered — where does that force come from?

### 是什么
The moment the magnet moves, the flux through the coil changes and an induced current appears. That current makes its own field, and the field always works to stop the flux from changing: push back when flux grows, pull back when flux shrinks. This rule fixes direction, not size — it is Lenz's law. It explains three things: why back-EMF opposes the supply, why a loaded generator becomes hard to turn, and why eddy-current braking stops a motion.

### 别名
Lenz's rule、Direction law of induction、Opposition rule、Anti-change law

### 正文分点

#### First, an experiment: faster push, heavier feel
Close the coil through a wire and push a bar magnet's N pole toward the coil, slowly. The hand feels resistance; push faster and it grows. Turn the magnet around and push its S pole in — the resistance is still there. Whichever pole enters, the coil refuses the change. Stop the magnet and the resistance vanishes at once, which shows it is not static attraction between magnets but the changing flux itself.

#### Three steps to fix the direction
Step one: see whether the linked flux is growing or shrinking. Step two: assume a direction for the induced current and sketch its field. Step three: check whether that field opposes the change — if flux grows, the induced field points opposite the original; if flux shrinks, it points the same way. If it opposes, the assumed direction is right. In one line: the induced field fights the change of flux, not the flux itself. A large but steady flux induces nothing.

#### Formula, units, and when it applies
Lenz's law fixes direction; to make it quantitative, chain the "opposition" loop. Take a loop of resistance R with self-inductance neglected: e = −dψ/dt and i = e/R; the current sitting in flux density B feels an Ampere force F = B·i·l (l is the effective conductor length in the field; direction in [[force-on-current-conductor|Force on a Current-Carrying Conductor]]). Chaining the three gives F = B²·l²·v/R, where v is the conductor's speed relative to the field and Lenz's law fixes its sign as opposing the motion. Dimension check: T²·m²·(m/s)/Ω = (V·s/m²)²·m²·(m/s)/(V/A) = N, so it closes. Only the component of v perpendicular to B counts; with non-uniform B integrate local values, and once the core saturates B is no longer constant, so the expression is qualitative only.
Collect the coefficients into a damping coefficient c = F/v = B²·l²/R with unit N·s/m (= kg/s). The equation of motion m·dv/dt = −c·v decays as v = v₀·e^(−t/τ) with τ = m/c, down to 5% after about 3τ. Example: B = 0.5 T, l = 0.2 m, R = 0.02 Ω gives c = 0.5²×0.2²/0.02 = 0.5 N·s/m; at v = 1 m/s, F = 0.5 N and dissipated power P = F·v = 0.5 W; with m = 0.2 kg, τ = 0.4 s and about 1.2 s to 5% (calculated values, assuming a uniform field and neglecting inductance and skin effect).
Energy must balance: if the induced current helped the motion, it would deliver both electrical power and mechanical work — energy out of nothing. The "opposition" is therefore not a coincidence but energy conservation projected onto induction, which also makes Lenz's law usable as an energy criterion.

#### Order of magnitude: why eddy brakes are strong at speed, weak at rest
- Force is proportional to v: F = c·v, so halving speed halves force and at v = 0 the braking force is zero. An eddy brake cannot hold a vehicle stopped; it can only extract kinetic energy, with a mechanical brake or parking pawl taking over at the end.
- Power is proportional to v²: P = c·v², so the same brake at 100 km/h dissipates about four times the power it does at 50 km/h, and the heat concentrates in the high-speed phase.
- At high frequency the field cannot penetrate the conductor: skin depth δ = √(2/(ω·μ·σ)). For copper σ ≈ 5.8×10⁷ S/m and μ ≈ μ₀ = 4π×10⁻⁷ H/m, δ ≈ 9.4 mm at 50 Hz and ≈ 3.3 mm at 400 Hz (calculated values). Once the plate is thicker than a few δ, the effective conducting section stops growing with thickness, so braking force saturates as speed rises — the electromagnetic reason a brake fades at high speed; the quantitative account belongs to [[eddy-current-loss|Eddy-Current Loss]].
- Typical magnitudes: a vehicle eddy-current retarder can reach thousands of N and hundreds of kW, varying widely with maker and speed (typical values); a small meter damper's c is only of order 10⁻³–10⁻² N·s/m (estimate).

#### The minus sign in back-EMF
Write the induced EMF as e = −dψ/dt; the minus sign is Lenz's law. ψ is flux linkage (the sum of flux linked by all turns, webers, Wb, defined in [[induced-emf-in-coil|EMF Induced in a Coil]]) and e is the induced EMF (the push on charge across the terminals, volts, V). The minus sign is not "negative voltage"; it fixes direction: when flux grows, the EMF drives current in the sense that reduces the flux. In a running motor this EMF opposes the supply, hence back-EMF; the faster the speed, the larger it is, the smaller the net voltage and the current.

#### Damping and braking: the same sentence in hardware
Swing a copper plate between magnet poles: eddy currents appear in the plate, feel an Ampere force, and that force opposes the motion — the swing dies in a few strokes. Eddy brakes, meter dampers and controlled elevator descent all rely on this. There is no friction and no contact; the drag comes entirely from induction opposing change. Lenz's law is the master switch of all such damping.

#### Where this analogy breaks
People often say "the coil has a temper: change it and it pushes back". One failure: the coil has no will; the work is done by the Ampere force between the induced current and the field, and the drag depends on current, flux density and speed, not on "pushing harder the harder you push". Another failure: the law gives direction only, not size; voltage and current still need Faraday's law and the circuit equations.

#### Design trade-off: braking hard or holding still
- For more braking force: higher B (stronger magnets, smaller gap), lower loop resistance R, larger conductor area, higher conductivity (copper beats iron). The price is concentrated heating (P = F·v), a resistance that rises with temperature and lowers force, and demagnetization risk for the magnets themselves.
- For force at low speed: raise B or change the structure (more poles, larger conductor area), because F ∝ v cannot be engineered away; a pure eddy design is inherently weak at low speed.
- Against friction braking: an eddy brake is contactless, wear-free, strong at high speed and fast to respond, but it fails at low speed, cannot hold the vehicle stopped, and makes heat in the rotating part where it is hard to remove. Friction braking is the mirror image: it holds at low speed and at rest, but wear and fade are normal. Practice often chains them — eddy braking for the high-speed phase, friction for the low-speed phase.
- Against an electromagnetic clutch: a clutch wants a controllable transmitted torque, tuned by field current; an eddy damper wants passive dissipation. Both use induction and the Ampere force, but one pursues engagement and the other dissipation — opposite design goals.

#### Failure and field criteria
- Thermal fade of braking force: the temperature coefficient of copper/aluminium resistance is about 0.00393/K (copper, 20 °C reference). A 100 K rise adds about 39% to R, and F = B²l²v/R falls about 28% (calculated values). Criteria: at the same vehicle speed the deceleration of successive braking events shrinks, braking time/distance grows, the disc or retarder temperature rises while braking current falls; judge against the maker's temperature–force curve.
- Magnet demagnetization: heat or a strong opposing field drops the magnet's operating point below the knee of the demagnetization curve; air-gap flux density falls, induced EMF and braking force fall with it, and in the extreme the back-EMF no longer limits current. Criteria: no-load back-EMF (or KE) at a given speed below design/factory values, no-load current higher under the same conditions, lower output in load tests; condemning the machine follows the maker's rule, and no unified public clause was found.
- Open circuit: with no path for the induced current the braking force disappears. Criteria: zero braking current, terminal voltage equal to the induced EMF, no temperature rise — the classic "looks fine but will not stop".
- Energy that does not add up: for a generator or retarder, mechanical input, electrical output and losses should close (P_in = P_elec + P_loss). If P_elec is clearly below P_in − P_loss, check loop contact resistance, meter wiring and eddy bypass paths; if P_in is far above both, check whether mechanical friction and windage were left out.

#### Common variants (typology)
Lenz's law has three equivalent statements, and which one you use depends on what you already know:
- Field statement: the induced current's field opposes the flux change (reverse when flux grows, same way when it shrinks). Best for qualitative direction, the fastest one in class and on the shop floor.
- Formula statement: the minus sign in e = −dψ/dt. Best for writing equations and for transient and waveform analysis; fix the sign convention (positive direction of EMF) first, or the minus sign reads backwards.
- Energy statement: the induced effect always consumes the energy that caused it. Best for checking whether a scheme violates energy conservation, and as a quick test of whether induction "can help drive".
A related family that is easy to mix up: eddy-current damping versus viscous damping. Both show "more speed, more drag", but eddy damping vanishes at once when the field is removed (power off or demagnetized), while viscous damping (hydraulic, air) does not depend on the electromagnetic state — in the field, switch the supply off and see whether the drag changes.

#### How to use the standard clauses
- GB/T 2900.25-2008 Electrical Terminology — Rotating Machines governs words: read "induced EMF", "flux linkage" and "back-EMF" in reports by its definitions, and do not confuse terminal voltage with EMF.
- GB/T 3102.5-1993 Quantities and Units — Electricity and Magnetism governs units: ψ in Wb, B in T, e in V, c in N·s/m; check dimensions before writing numbers.
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance governs ratings: rated voltage, rated frequency, efficiency and temperature rise are the nominal values in the standard; Lenz's law gives the direction mechanism, and the actual limits are read from the standard text and the maker's rules.
- Note: the standard does not legislate the "direction of induction" — that is a physical law. What it legislates are the derived quantities (back-EMF limits, temperature rise, efficiency); do not conflate the two.

Boundary: this card covers direction; magnitude belongs to [[faraday-law|Faraday's Law]]; quantitative eddy loss belongs to [[eddy-current-loss|Eddy-Current Loss]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Lenz's law in two axonometric panels: left, a magnet's N pole pushed toward the coil induces N at the coil face, repelling it; right, withdrawal reverses induction into attraction; both oppose the flux change">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <rect x="30" y="100" width="40" height="24" fill="var(--orange)" stroke="var(--orange)" stroke-width="2.2"/>
  <text x="38" y="116" text-anchor="middle" fill="var(--on-brand)">S</text>
  <text x="62" y="116" text-anchor="middle" fill="var(--on-brand)">N</text>
  <ellipse cx="112" cy="112" rx="26" ry="38" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <ellipse cx="126" cy="112" rx="26" ry="38" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <line x1="72" y1="112" x2="92" y2="112" stroke="var(--green)" stroke-width="2.2"/>
  <path d="M92 112 l-8 -4 v8 Z" fill="var(--green)"/>
  <text x="58" y="66" fill="var(--green)">Insert</text>
  <text x="154" y="50" fill="var(--purple)">Induced N (facing magnet): repel</text>
  <line x1="152" y1="56" x2="88" y2="96" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="58" y="180" fill="var(--brand)">Coil</text>
  <line x1="92" y1="176" x2="108" y2="150" stroke="var(--gray-4)" stroke-width="1"/>
  <rect x="244" y="100" width="40" height="24" fill="var(--orange)" stroke="var(--orange)" stroke-width="2.2"/>
  <text x="252" y="116" text-anchor="middle" fill="var(--on-brand)">S</text>
  <text x="276" y="116" text-anchor="middle" fill="var(--on-brand)">N</text>
  <ellipse cx="322" cy="112" rx="26" ry="38" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <ellipse cx="336" cy="112" rx="26" ry="38" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <line x1="314" y1="112" x2="284" y2="112" stroke="var(--green)" stroke-width="2.2"/>
  <path d="M284 112 l8 -4 v8 Z" fill="var(--green)"/>
  <text x="270" y="66" fill="var(--green)">Withdraw</text>
  <text x="246" y="180" fill="var(--purple)">Induced S: pull</text>
  <line x1="334" y1="176" x2="304" y2="139" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="204" text-anchor="middle" fill="var(--text-2)">Axonometric: repel growth, hold decay</text>
  </g>
</svg>
```

### 一句话
Growth repelled, decay held: induction always opposes change.

### 使用场景
**什么时候用**
- Judging the direction of induced current, back-EMF and eddy currents
- Explaining the magnet-insertion feel and a generator's load drag
- Understanding eddy brakes and electromagnetic damping

**什么时候不用**
- Size-only calculations — [[faraday-law|Faraday's Law]] alone is enough
- Static magnet-magnet forces (no induction) — plain like-repels, unlike-attracts
- Setting current directions in a pure circuit — follow circuit conventions

### 主线位置
当前: 2
标题: Grasp the principles
说明: Eleventh card: induction gains a direction, and back-EMF's push against the supply gets its rule

1. Keep the rule —— induced effects oppose flux change
2. Walk three steps —— see the change, assume a direction, verify opposition
3. Tie to back-EMF —— the direction-level account of opposing the supply
4. Meet damping —— one principle behind all eddy braking

### 容易混淆
- vs **Faraday's law**：Faraday gives the size (change rate); Lenz gives the direction (opposition); together they complete the law of induction.
- vs **Static attraction and repulsion**：magnet-iron attraction needs no induction; Lenz is an "attitude toward change", not static like-repels-unlike.
- vs **Self-induction**：a coil's own changing current also produces an opposing EMF, but that is "current changing"; this card is about external flux changing.

### 选择题
A bar magnet's S pole points down, entering the top of a vertical coil. What pole does the coil's top become?
- A. S — like poles repel to oppose the growing flux
- B. N
- C. No induction
- D. Depends on the turn count
答案: A
解析: Insertion grows the flux linked at the top, and the induced current must build a field opposing that change — a like pole to repel the newcomer, hence S at the top.

### 接下来学什么
- [[force-on-current-conductor]] —— the induced current itself feels force: Ampere force enters
- [[back-emf-basics]] —— t3 revisits Lenz from the back-EMF view
- [[eddy-current-loss]] —— eddies as Lenz's law embodied in the core

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 5 "Electromagnetic Induction and Transient Processes": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 4 "AC Windings, Their EMF and MMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008 Electrical Terminology — Rotating Machines: Standardization Administration of China, 2008 (terms for induced EMF, flux linkage, back-EMF)
- GB/T 3102.5-1993 Quantities and Units — Electricity and Magnetism: Standardization Administration of China, 1993 (units and dimensions of Wb, T, V, A)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: Standardization Administration of China, 2025 (nominal values of rated voltage, frequency, efficiency and temperature rise)
