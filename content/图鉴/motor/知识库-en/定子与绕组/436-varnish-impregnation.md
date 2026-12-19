## 436. Varnish Impregnation

- id: `varnish-impregnation`
- 主题: `t4`

### 你可能会说

> After winding, the whole stator gets soaked in resin? What does impregnation actually solve, and what happens if it does not penetrate?

### 是什么
Impregnation soaks resin into the winding's internal voids and cures it, turning "a rattling bundle of loose wire" into "one heat-conducting solid" — fixing, cooling, sealing and electrically reinforcing in a single step.

### 别名
Vacuum impregnation、VPI treatment、Trickle impregnation、Insulation varnish processing

### 正文分点
#### Four jobs in one
Fixing: once cured the winding is a rigid body and the ends stop vibrating against the enamel (end forces in [[end-turns-and-forming|End Turns and Forming]]). Heat path: still air conducts in the 0.02–0.03 W/(m·K) range while epoxy impregnating resin sits around 0.2 W/(m·K) (typical material values, formulation dependent) — without filling, every void adds a resistance in series and the heat in the copper cannot reach the core. Sealing: resin seals the capillary pores and surfaces of enamel, slot liner and phase paper, so moisture, conductive dust and coolant mist stay out. Electrical reinforcement: gas in a bubble ionizes before the solid does under field, and that is where partial discharge starts; fill the void and the starting point is gone.

#### Three mainstream processes and their parameters
Simple dip-and-bake: soak at ambient pressure, drain, oven-cure. Cheap and simple, but air in the pores is never fully removed, so deep slots, the inner side of end turns and slot-bottom corners keep bubbles — fine for low-voltage small machines and rework.
Vacuum pressure impregnation (VPI): pull a vacuum to empty the winding's pores first, then flood, pressurize and hold to drive resin into the micropores, then drain and cure. The four knobs are vacuum level (residual pressure), pressure, hold time and resin temperature — lower residual pressure vents more thoroughly, higher pressure fills more completely, but pressure is limited by what the slot insulation, end bindings and core stack can bear. No public standard fixes a "VPI must be X Pa" number; practice follows equipment capability and the resin supplier's technical data: typical residual pressure 0.1–0.5 kPa, pressure 0.3–0.6 MPa, resin temperature 40–60 ℃ (typical values, varying with equipment and resin; not acceptance values).
Trickle impregnation: the stator spins while a nozzle meters resin onto the end turns; capillarity and centrifugal force spread it into the slots, then heat gels and cures it. Fast, resin-thrifty and easy to automate — the mainstream for automotive hairpin stators; the price is lower fill deep in the slot and resin build-up on the ends.

#### What under-filling costs
Residual bubbles are the root of the trouble: at operating voltage the gas ionizes first (partial discharge) and the energetic particles and ozone slowly bore through the enamel; the void also raises local thermal resistance so the hot spot climbs above the average; unglued ends keep fretting the enamel. All three paths end the same way — premature insulation failure (the escalation chain in [[winding-failure-modes|Winding Failure Modes]]). Note that "impregnated" is not "penetrated": a part with a fully varnished surface and voids inside looks identical to a good one; only sectioning, weighing or electrical tests tell them apart.

#### How to judge quality: process and result metrics
Process metrics follow the resin and its curves: viscosity, solids content, gel time and cure temperature profile, controlled per the supplier's technical data (definitions and general requirements for electrical insulating varnishes in GB/T 1981.1-2007). Result metrics fall into five groups:
- Fill ratio / penetration: sectioned slices, X-ray or CT to read the void fraction in the slot;
- Resin pickup: weight gain before and after, controlling film thickness and end coverage;
- Cure: hardness, glass transition temperature, acetone-insoluble fraction;
- Adhesion: resin to enamel, liner and core, by cross-cut or pull-off;
- Electrical: insulation resistance and absorption ratio, inter-turn impulse withstand (methods, parameters and limits for low-voltage form-wound windings per GB/T 22714-2008, which applies up to 1140 V), impulse voltage withstand levels of form-wound coils per GB/T 22715-2016.
Acceptance criteria, sectioning frequency and sampling ratios usually live in company technical agreements or process documents — the standards give methods and levels, not "how many cuts a given plant should make".

#### Resin takes up space: the dimensional chain
Impregnation is not "adding a layer on the outside": resin occupies volume inside the slot. If slot fill has been pushed to its limit on bare copper area, the cured slot must still house resin and residual voids, so the real copper fraction is lower — slot fill and impregnation penetration pull against each other (fill conventions in [[slot-fill-factor|Slot Fill Factor]]). After cure the end-turn OD and axial length both grow, so clearance must be reserved against the end-bell bore, frame wall, fan cover and terminal box; the side with heavy trickle build-up touches first. During bake and cooling, copper (expansion about 17×10⁻⁶/K), electrical steel (about 11–13×10⁻⁶/K) and epoxy resin (about 30–60×10⁻⁶/K) move differently (typical material values), so the interface sees repeated shear and poor adhesion cracks from there — a common origin of "insulation resistance drops after thermal cycling".

#### Common variants (typology)
By resin: solventless epoxy (mainstream for VPI; low shrinkage, good heat resistance, strong gap filling), unsaturated polyester and alkyd (cheap, common for simple dip), waterborne (low VOC, requires dewatering first), silicone (high temperature, for special hot zones). By process: dip, trickle, VPI, roller impregnation (local repair on large parts). By passes: single versus double dip (penetrate first, then refresh the surface and ends). By cure: oven cure versus induction or UV rapid cure. By object: random-wound stators mostly trickle or dip, form-wound windings and large machines use VPI, hairpin stators often "trickle plus end coating". However many variants, the criteria remain fill, cure and adhesion.

#### Failure modes and field criteria
- Insufficient fill: insulation resistance falls year by year, inter-turn withstand fails, white powder and carbon tracking appear at the ends or slot mouth. Criterion: voids on sectioning; failing the inter-turn impulse test per GB/T 22714-2008 is a reject — a fresh coat of surface varnish cannot fix it.
- Under-cure: sticky resin, resin thrown off in service, smell, tracking. Judge by hardness and cure curve (and glass transition temperature), not by "feels dry".
- Over-bake: brittle resin, chunks breaking off the ends, which then act as abrasives under vibration.
- Trickle build-up: end OD out of tolerance, rubbing the end bell, blocked cooling paths — showing up as a local temperature rise. Criterion: re-measure end dimensions and check temperature rise against GB/T 755-2025.
- Poor adhesion: interfacial cracks, moisture creeping along the interface, falling insulation resistance and absorption ratio, worst after thermal cycling.

#### How to use the standards
GB/T 1981.1-2007 defines what an insulating varnish is and its general requirements; GB/T 11021-2014 governs the thermal class of the varnish and the insulation system — the impregnant's class must match the winding's class, and a class B varnish cannot deliver a class F system (see [[insulation-class|Insulation Class and Thermal Margin]]); GB/T 22714-2008 gives the inter-turn insulation test methods and limits for low-voltage form-wound windings; GB/T 22715-2016 covers impulse voltage withstand levels of form-wound coils; GB/T 755-2025 sets temperature-rise limits; GB/T 1032-2023 covers test methods for three-phase induction motors (including insulation resistance measurement); GB/T 14711-2025 covers general safety requirements for small and medium rotating machines, including insulation resistance and dielectric tests, with the exact voltages and criteria in the standard text. Judging fill ratio with a temperature-rise standard, or inter-turn withstand with a varnish product standard, is a mismatch every time.

Boundary: this card covers only what impregnation solves, the three main processes, the key metrics, the dimensional account and the failure criteria. Thermal class and temperature-rise limits belong to [[insulation-class]], the three insulation layers in the slot to [[slot-and-phase-insulation]], end binding and forming to [[end-turns-and-forming]], the failure escalation chain to [[winding-failure-modes]], and varnish or resin grades to the materials and processes volume.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section view (perpendicular to the axis, schematic) of one stator slot enlarged: the slot opens upward, iron core bodies with 45-degree hatching sit on both sides and below, an orange slot liner lines the slot; the left half is unimpregnated with grey bubbles trapped between conductors, the right half is impregnated and green resin fills every gap between conductors">
  <defs>
    <pattern id="hatch-436" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g stroke="var(--gray-4)" stroke-width="2" fill="url(#hatch-436)">
    <rect x="28" y="60" width="92" height="145"/>
    <rect x="280" y="60" width="90" height="145"/>
    <rect x="120" y="172" width="160" height="33"/>
  </g>
  <rect x="120" y="60" width="160" height="112" fill="var(--surface)"/>
  <rect x="200" y="61" width="73" height="110" fill="var(--green)" fill-opacity="0.32"/>
  <path d="M126 60 V168 H274 V60" fill="none" stroke="var(--orange)" stroke-width="3"/>
  <g fill="var(--brand)" stroke="var(--gray-5)" stroke-width="1.2">
    <circle cx="148" cy="82" r="12"/><circle cx="184" cy="82" r="12"/><circle cx="220" cy="82" r="12"/><circle cx="256" cy="82" r="12"/>
    <circle cx="148" cy="118" r="12"/><circle cx="184" cy="118" r="12"/><circle cx="220" cy="118" r="12"/><circle cx="256" cy="118" r="12"/>
    <circle cx="148" cy="154" r="12"/><circle cx="184" cy="154" r="12"/><circle cx="220" cy="154" r="12"/><circle cx="256" cy="154" r="12"/>
  </g>
  <ellipse cx="148" cy="100" rx="6" ry="4" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1"/>
  <ellipse cx="167" cy="100" rx="6" ry="4" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1"/>
  <ellipse cx="166" cy="136" rx="6" ry="4" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="200" y1="56" x2="200" y2="178" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="5 4"/>
  <g font-size="13" fill="var(--text-2)">
    <text x="6" y="26">Core</text>
    <line x1="40" y1="30" x2="54" y2="66" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="96" y="26">Liner</text>
    <line x1="110" y1="34" x2="126" y2="68" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="176" y="26">Coils</text>
    <line x1="188" y1="34" x2="189" y2="71" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="246" y="26">Resin</text>
    <line x1="258" y1="34" x2="240" y2="66" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="10" y="220" font-size="12" fill="var(--text-3)">Schematic: left grey = voids; right resin-filled</text>
  </g>
</svg>
```

### 一句话
Resin fills the voids, loose wires become one rigid block

### 使用场景
**什么时候用**
- Reviewing insulation process choices among dip, VPI and trickle
- Debugging temperature rise or premature insulation failure via impregnation quality
- Aligning with the line on parameters: vacuum, pressure, viscosity, gel time, bake curve
- Checking drawing clearances for the ends after cure

**什么时候不用**
- Selecting wire enamel and slot liner — the materials topic
- Setting thermal class and rise limits — the insulation-class card
- Designing end binding structure — the end-turns card

### 主线位置
当前: 3
标题: 拆解部件
说明: The winding's final insulation step: cast the hazards solid before they wake

1. Keep the four jobs —— fixing, heat path, sealing, void elimination
2. Sort three processes —— dip is simple, VPI is thorough, trickle is fast
3. Remember bubbles —— partial-discharge seeds and thermal resistance
4. Learn acceptance —— fill, cure, adhesion: three gates

### 容易混淆
- vs **Insulation class**：class is a heat-tolerance category (F/H), impregnation is a process — the class picks how heat-proof the resin must be, the process decides how much gets in.
- vs **End binding**：binding is mechanical fixing; impregnation is the curing supplement — binding happens before, and together they fix the ends.
- vs **Surface coating**：coating only paints the outside against moisture and dirt, never entering the voids; impregnation is precisely about "getting in".

### 选择题
After one year in service, insulation resistance drops and partial discharge grows; teardown shows low resin fill and visible bubbles in the slots. The soundest root-cause judgment?
- A. Insufficient impregnation fill; bubbles became discharge seeds
- B. Magnet demagnetization
- C. Bearing wear
- D. Over-high slot fill
答案: A
解析: Bubbles ionize first under the field, seed partial discharge and steadily erode insulation, while voids raise thermal resistance — low fill is the direct cause; B, C and D have no direct causal link.

### 接下来学什么
- [[insulation-class]] —— how the thermal class constrains resin choice
- [[winding-failure-modes]] —— how failure escalates when fill is poor

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 10 "Heating and cooling of electrical machines", on winding heat paths and insulation temperature: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- IEC 60034-1 Rotating Electrical Machines, Part 1: Rating and Performance, on insulation systems and temperature-rise limits: International Electrotechnical Commission, 2017
- GB/T 1981.1-2007 Varnishes used for electrical insulation — Part 1: Definitions and general requirements, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2007
- GB/T 11021-2014 Electrical insulation — Thermal evaluation and designation, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014 (equivalent to IEC 60085:2007)
- GB/T 22714-2008 Test specification for inter-turn insulation of form-wound windings of low-voltage AC machines, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008 (applies up to 1140 V)
- GB/T 22715-2016 Impulse voltage withstand levels of form-wound stator coils for rotating AC machines, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2016
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors, State Administration for Market Regulation and Standardization Administration of China, 2023
- GB/T 14711-2025 General Safety Requirements for Small and Medium Rotating Electrical Machines, State Administration for Market Regulation and Standardization Administration of China, 2025
