## 118. Linear Motor

- id: `linear-motor`
- 主题: `t1`

### 你可能会说

> A machine-tool slide pushes directly with no leadscrew, a maglev train glides over the ground — once a motor is "unrolled", how does rotation become straight motion?

### 是什么
A linear motor unrolls a rotating motor along its radius: the stator becomes a primary track, the rotor becomes a mover, and the rotating field becomes a traveling field that pushes the mover directly along a line — every rotary-to-linear intermediate mechanism disappears. That removal is the whole reason it exists: the backlash and compliance of a screw, rack or belt are themselves the ceiling on accuracy and dynamics.

### 别名
Linear machine、Linear actuator motor、Translation motor、Linear drive

### 正文分点
#### The idea: cut the circle open
A linear motor is a rotary motor cut along a radius and unrolled into a strip: the stator windings lie along a track (the primary), the rotor with its magnets or conductor plate becomes the mover (the secondary), and the rotating field turns into a traveling field (a field whose pole positions sweep in one direction) that pulls the mover along a straight line. Three mappings to memorise: pole pairs p become pole pitch τ (the centre distance between adjacent like poles, mm), synchronous speed n₁ = 60f/p becomes synchronous velocity v = 2τf, and output torque becomes thrust. Unrolling changes no electromagnetics, it only straightens the closed rotary path — which is why the linear motor is usually taught as the unrolled PMSM (magnetic-circuit detail stays in t3).
Two numbers give the scale: at a 24 mm pole pitch and 50 Hz, v = 2 × 0.024 × 50 ≈ 2.4 m/s (calculated); rated power relates to thrust as P = F·v, so 500 N at 2 m/s is 1 kW (calculated). Going faster means raising frequency or pole pitch, and both are paid for in thrust density and iron loss.

#### Why unrolling is necessary
Leadscrews, racks and belts — every rotary-to-linear conversion — carry drivetrain compliance, backlash and wear, worse the longer the stroke; a long leadscrew also hits its critical speed and sags under its own weight, so speed has a ceiling. A linear motor cuts transmission length to zero: the mover sits directly on the load, and the stiffness and acceleration ceiling rises by roughly an order of magnitude.
The costs must be stated: the gearbox torque multiplication is gone, so the same thrust has to come from the body's own current and magnets; the load is carried entirely by the guideways; and the track is exposed to the machine or line environment, making dust protection far harsher than on a rotary machine. "Linear motor replaces the screw" is therefore never unconditional: short stroke, light load and a tight budget still favour a screw plus rotary servo.

#### Two ways to produce thrust: synchronous and induction
- Permanent-magnet linear synchronous motor (PMLSM): magnets on the mover, multiphase windings on the primary, thrust from the traveling field pulling the magnets in step. High thrust density, high efficiency and good controllability, but position feedback (a linear scale or magnetic encoder) is mandatory and the normal attraction between magnets and iron is large.
- Linear induction motor (LIM): the mover is an aluminium or copper plate; the field induces currents in it and those currents make thrust. Simplest structure, an air gap of several millimetres is tolerable and mover heating hardly matters — at the cost of low efficiency and power factor, with heat concentrated in the secondary. Maglev trains and some transport lines use it.
- Linear switched reluctance (LSRM): mover and track are both salient and phase pulses drag the mover to the aligned position; no magnets, heat-tolerant, but thrust ripple and noise are high and a dedicated controller is needed (principle family in [[switched-reluctance-motor]]).
Selection order: precision and dynamics first (closed-loop stiffness → PM synchronous), then environment and cost (heavy dust, wide gap tolerance → induction), thrust size last.

#### Key dimensions: gap, pole pitch, thrust ratings
The air gap δ is the distance from the primary iron face to the magnet face, commonly 0.5–1.5 mm (typical values, varying with maker and structure); it is far more delicate than a rotary gap because the mover is located by guideways — guideway straightness, mounting-face flatness and thermal distortion change it directly. As the gap grows, thrust density and normal attraction both fall: a wider gap buys tolerance, not performance.
Thrust must be read in three ratings, never mixed: continuous stall thrust (mover held still, thrust permitted at stable temperature rise), rated thrust (continuous thrust at rated speed) and peak thrust (short-time overload, duration set by the maker, commonly 2–3 times rated, typical values). GB/T 34115-2017 General specification for permanent magnet linear motor defines exactly this through its "continuous working area": bounded by continuous stall thrust, rated thrust and maximum speed, only the enclosed region may be used continuously, and anything outside is short-time only.
Normal attraction is the load this type most often underestimates: in PM types it is commonly several times the thrust (typical values, varying with the magnetic circuit); it presses the mover onto the guideways and turns straight into rail friction, wear and heat. A double-sided (U-shaped) layout places magnets symmetrically so the normal forces cancel, at the cost of a more complex structure and a tighter gap; an ironless mover has no iron to attract, so normal force is small, at the cost of thrust density.

#### Standards: what this machine is measured against
GB/T 34115-2017 governs this product class: terms and definitions, classification, technical requirements, test methods, inspection rules, delivery preparation and user service; its scope names permanent-magnet linear motors, with other linear motors usable for reference. Its continuous-working-area concept is the first checkpoint in selection — a catalogue thrust figure must state whether it is continuous or peak, or the two numbers cannot be compared.
Temperature-rise limits follow the insulation thermal class: classes and designation follow GB/T 11021-2014, where class B is 130 °C, F 155 °C and H 180 °C as class temperatures; the actual rise limit is fixed by the product's dedicated specification, and a class temperature must never be used as the rise limit.
An exposed track must also pass protection: enclosure degrees follow the IP code of GB/T 4942-2021, but a linear motor's track and magnets usually sit outside a closed shell; the practical answer is a bellows cover, wiper or positive-pressure air curtain keeping dust out of the gap — an IP number is not a substitute for that structure.
Terms and family names follow GB/T 2900.25-2008 Electrical terminology — Rotating electrical machines: the linear motor is an unrolled rotary machine and keeps the same vocabulary, so do not invent translations.

#### Design trade-offs: iron, double side, what moves
- Iron-core single-sided: highest thrust density, lowest cost; the price is large normal attraction and cogging-induced thrust ripple, worst at low speed.
- Ironless (air-core coils): no normal force, no cogging, a light mover, good for high precision and acceleration; the price is low thrust density, needing stronger magnets and better cooling.
- Double-sided: normal forces cancel and stiffness is good; the price is two magnetic circuits, tight assembly gaps and higher cost.
- What moves: a long fixed primary with a magnet-only mover (light, good for fast long strokes) versus a short moving primary (which drags power and cooling lines, good for short strokes); the first makes the track expensive, the second makes cable life the weak point.
Rank thrust density, normal force, stroke and cabling for the application and the trade-off follows; no structure wins on all four.

#### Common variants (typology)
Four mechanical families, compared within the family on thrust density, normal force, stroke and cabling:
- Flat single-sided: primary laid along the track, mover on the load side, the commonest form; highest thrust density and the largest normal attraction.
- Flat double-sided (U-shape): magnets and primary sandwich the mover so normal forces cancel, good for high stiffness and acceleration; more complex, with a tighter assembly gap.
- Ironless (air-core coils): no iron in the mover, so no normal force and no cogging, good for ultra-precision stages; low thrust density, with heat removed externally.
- Tubular: the flat layout rolled into a cylinder, magnetic circuit closed and normal force self-balanced, common for short-stroke pushers; the stroke cannot be long.
- Flat induction: the mover is only an aluminium or copper plate, tolerant of a gap of several millimetres and of dirt; low efficiency and power factor.
Rank the four (thrust density, normal force, stroke, cable travel): no family wins all four — that ranking is the judgement order this card is meant to build.

#### Assembly and the dimension chain
Accuracy lives not in the motor but in the chain "guideway — primary — mover": guideway straightness decides whether the gap stays even along the stroke, mounting-face flatness decides whether normal force is one-sided, and primary-to-guideway parallelism decides whether thrust is skewed. Unnoted straightness and flatness fall back on the general tolerances of GB/T 1184-1996, but gap evenness is a key characteristic and must be called out — general tolerances will not cover it.
Typical assembly order: mount the guideways and align straightness → mount the primary and check parallelism to the guideways → mount the mover with gap shims → push through the full stroke by hand, checking thrust ripple and sticking points → mount the linear scale and verify positioning accuracy over the stroke → power up and commission. Re-measure the gap after assembly: the tightening sequence warps the base, and the hot state changes it again.

#### Failures and field criteria
- Magnets picking up chips: with track and magnets exposed, swarf and grinding dust stick and the mover sticks or stutters. Criteria: debris on the magnet faces, uneven feeler-gauge readings along the stroke, periodic ripple in the thrust-versus-position curve; fix by cleaning and adding a bellows cover or positive pressure.
- Local demagnetisation: overcurrent, overheating or a short demagnetises one section of the array; thrust drops at that spot and repeatability degrades. Criteria: unbalanced back-EMF between phases, a clear thrust difference in and out at the same point, a bench curve below the catalogue.
- Uneven gap and collision: out-of-flat mounting faces or worn guideways make normal force one-sided and pull the mover askew until it rubs the primary. Criteria: uneven hand-push resistance, a current spike at one position, a positioning error repeating at that position.
- Scale contamination or lost pulses: position feedback corrupts; at best the axis drifts, at worst it runs away. Criteria: drive position-deviation alarms, non-repeatable bidirectional errors, glitches on the feedback signal at the oscilloscope.

#### Using the standard clauses
Four documents, four jobs, matched to the question: GB/T 34115-2017 covers product-level requirements and the continuous working area (thrust ratings follow it); GB/T 11021-2014 covers thermal classes (rise limits come from the dedicated specification); GB/T 4942-2021 covers IP classification (not the actual dust structure); GB/T 2900.25-2008 covers terminology. Using an IP number in place of a dust design, or a class temperature as a rise limit, are the classic misuses.

Boundary: this card covers only the unrolled form, the thrust and normal-force ratings, structural trade-offs and field criteria; rotary magnetic circuits and torque belong to t3, the PMSM body to [[permanent-magnet-synchronous-motor]], guideways and mounting to t6, and drives and selection to t8; whole-machine assembly order to [[motor-exploded-view]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Linear motor, cross-section across the direction of travel (schematic, not to scale): a mover plate on top carries a row of magnets on its underside, an air gap separates them from the primary core below, in which staggered windings are embedded; green arrows show the normal attraction pulling the mover onto the primary.">
  <defs>
    <pattern id="h118-en-mover" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="h118-en-core" width="7" height="7" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect x="120" y="88" width="250" height="22" fill="url(#h118-en-mover)" stroke="var(--text-2)" stroke-width="2"/>
  <g fill="var(--orange)" stroke="var(--text-2)" stroke-width="1.2">
    <rect x="136" y="110" width="40" height="18"/>
    <rect x="186" y="110" width="40" height="18"/>
    <rect x="236" y="110" width="40" height="18"/>
    <rect x="286" y="110" width="40" height="18"/>
    <rect x="336" y="110" width="28" height="18"/>
  </g>
  <rect x="120" y="148" width="250" height="28" fill="url(#h118-en-core)" stroke="var(--text-2)" stroke-width="2"/>
  <g fill="var(--brand)">
    <rect x="132" y="152" width="24" height="20"/>
    <rect x="184" y="152" width="24" height="20"/>
    <rect x="236" y="152" width="24" height="20"/>
    <rect x="288" y="152" width="24" height="20"/>
    <rect x="340" y="152" width="24" height="20"/>
  </g>
  <g stroke="var(--green)" stroke-width="1.8">
    <line x1="166" y1="146" x2="166" y2="134"/>
    <line x1="266" y1="146" x2="266" y2="134"/>
  </g>
  <path d="M166 130 l-4 8 h8 Z" fill="var(--green)"/>
  <path d="M266 130 l-4 8 h8 Z" fill="var(--green)"/>
  <g font-size="13" fill="var(--text-2)">
    <text x="18" y="100">Mover plate</text>
    <line x1="102" y1="98" x2="150" y2="98" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="18" y="124">Magnets</text>
    <line x1="72" y1="121" x2="146" y2="119" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="18" y="162">Windings</text>
    <line x1="79" y1="158" x2="136" y2="158" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="18" y="186">Primary core</text>
    <line x1="109" y1="181" x2="150" y2="174" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="196" y="143" font-size="12" fill="var(--text-3)">Air gap</text>
  </g>
  <text x="40" y="214" font-size="12" fill="var(--text-3)">Cross-section (schematic): normal pull &#8811; thrust</text>
</svg>
```

### 一句话
Flatten the motor: stator becomes track, rotor becomes mover, field travels in a line.

### 使用场景
**什么时候用**
- Machine-tool feeds needing high acceleration and stiffness with no leadscrew backlash
- Point-to-point high-speed transport where the path is a pure straight line
- Maglev propulsion and rope-less elevators, where rotary-to-linear conversion costs too much

**什么时候不用**
- Short stroke, light load — a ball screw is cheaper and sufficient
- Harsh dust or washdown environments with poor shielding — exposed tracks suffer
- Budget-sensitive, undemanding dynamics — rotary motor plus transmission stays the default

### 主线位置
当前: 1
标题: Know the machine
说明: Tenth type card: "unrolling" tests your grasp of each motor part and opens a second possible shape of a motor

1. Imagine the cut —— stator becomes track, rotor becomes slider
2. Follow the field —— rotating becomes traveling, the relation unchanged
3. Know the forms —— flat, tubular, short-primary long-secondary, each a trade
4. Back to the main line —— same electromagnetics as PMSM; depth stays in t3

### 容易混淆
- vs **Voice-coil actuator**：a voice coil is a single-coil, short-stroke actuator (a loudspeaker's motor), not a continuous-travel machine; a linear motor is a multiphase machine over the full stroke.
- vs **Air bearings**：that is support technology answering "how to float", while the linear motor answers "what pushes"; precision platforms often use both together.
- vs **Linear induction vs linear synchronous**：an induction mover is an aluminum plate working by induced currents, a synchronous mover is a magnet rail; both appear here — choose by speed and precision needs.

### 选择题
What determines the "synchronous speed" of a PM linear motor?
- A. The mover's mass
- B. Supply frequency and pole pitch (the unrolled stand-in for pole pairs)
- C. Track length
- D. The grade of the mover's magnets
答案: B
解析: Unrolling turns pole pairs into pole pitch; the traveling field's speed still follows frequency and pole pitch, with the mover locked in step. Mass only sets acceleration, and track length only sets travel.

### 接下来学什么
- [[permanent-magnet-synchronous-motor]] —— return to the rotating main line and its original form
- [[rotating-magnetic-field]] —— to grasp "traveling field", first grasp the rotating one
- [[torque-generation-basics]] —— thrust and torque share one physical chain; find its root in electromagnetic basics

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 5 "Induction Machines", 5.15 Linear Induction Motors: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008《电工术语 旋转电机》Electrical Terminology - Rotating Electrical Machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008
- GB/T 34115-2017《永磁式直线电动机通用技术条件》General specification for permanent magnet linear motors: State Administration for Market Regulation and Standardization Administration of China, 2017 (terms, classification, technical requirements, test methods, inspection rules, delivery preparation, user service; continuous working area bounded by continuous stall thrust, rated thrust and maximum speed)
- GB/T 11021-2014《电气绝缘 耐热性和表示方法》Electrical insulation - Thermal classification and designation: State Administration for Market Regulation and Standardization Administration of China, 2014 (class temperatures: B 130 °C, F 155 °C, H 180 °C)
- GB/T 4942-2021《旋转电机整体结构的防护等级(IP代码) 分级》Degrees of protection provided by the integral design of rotating electrical machines (IP code) - Classification: State Administration for Market Regulation and Standardization Administration of China, 2021
- GB/T 1184-1996《形状和位置公差 未注公差值》Geometrical tolerances - Unindicated tolerance values: State Bureau of Technical Supervision, 1996
