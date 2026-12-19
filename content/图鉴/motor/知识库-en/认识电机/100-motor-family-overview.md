## 100. Motor Family Overview

- id: `motor-family-overview`
- 主题: `t1`

### 你可能会说

> Datasheets keep saying induction, synchronous, brushed, brushless — how are these types grouped?

### 是什么
This card sorts motors along two axes — supply (DC or AC) and how the rotor follows the field — building a family tree that gives every following type card a fixed place. Without this map, readers compare terms that sit on different axes — "brushed vs brushless" and "induction vs synchronous" — and no single scale ranks them.

### 别名
Motor family tree、Motor classification、Motor type map、Motor overview

### 正文分点
#### First cut: DC or AC
Split by supply first. The DC family's core question is "how to commutate": brushed machines use a commutator and brushes, brushless machines use power electronics. The AC family's core question is "how does the rotor keep up with the rotating field" — and that field is made by stator windings spaced around the bore and fed with polyphase current.
The quickest visual test is a commutator and brushes (brushed DC) or slip rings (wound-rotor induction, electrically excited synchronous). With neither, and no leads on the rotor, only the squirrel-cage induction and the permanent-magnet synchronous machine remain. Family names follow GB/T 2900.25-2008 *Electrotechnical terminology — Rotating electrical machines*, clauses 3.1–3.4 (general terms, generators, motors, special machines); trade aliases do not define the taxonomy.
#### Second cut: induction or synchronous
Inside the AC family, split by speed relation: an induction rotor runs slightly slower than the field and harvests force from slip-induced currents; a synchronous rotor turns exactly with the field, held by attraction of two magnetic fields.
The figure of merit is the synchronous speed n₁ = 60f/p (f = supply frequency, p = pole pairs): at 50 Hz, 2 poles 3000 r/min, 4 poles 1500 r/min, 6 poles 1000 r/min. In steady state the induction machine has slip s = (n₁ − n)/n₁, typically 1%–5% at full load on small and medium frames (design-dependent, typical values), while the synchronous machine runs at s = 0. That formula is the field ruler: put a tachometer on the shaft and compare with n₁ — a few percent low means induction, a dead match means synchronous.
#### Third cut: who provides the field
Within the synchronous family, rotor magnets give the permanent magnet synchronous motor (PMSM); salient reluctance paths without magnets give the synchronous reluctance motor (SynRM); a mix of both is the PM-assisted SynRM (PMaSynRM). The switched reluctance motor (SRM) stands apart: pulsed supply, pure reluctance torque.
The induction family has no third cut: its rotor generates no field of its own — rotor current is induced by the stator field, which is exactly where the name comes from and the deepest difference from the synchronous family. The cost of each field source: magnets save excitation loss and raise efficiency, paid for in magnet cost and high-temperature demagnetisation risk; electrical excitation (excitation winding with slip rings or a brushless exciter) is adjustable and immune to demagnetisation, paid for in excitation loss and slip-ring maintenance; pure reluctance is cheapest with no demagnetisation risk but has lower power factor and torque density; the hybrid sits in between.
#### Fourth question: where does torque come from
Underneath the taxonomy sit only three physical sources of torque: (1) force on a current-carrying conductor in a field (the armature of a brushed DC machine, the induced rotor current of an induction machine); (2) two magnetic fields pulling each other into step (synchronous machines); (3) the magnetic circuit seeking its minimum-reluctance position (reluctance machines). SRM is the extreme form of (3): salient stator and rotor, no excitation and no magnets, the rotor dragged into alignment by pulses applied phase by phase. This card uses the question only as a triage rule; the derivations belong to t2 (electromagnetic basics) and t3 (principles).
#### How to use this tree
For any motor name, ask three questions: DC or AC supply? Rotor in step with the field? Who provides the field? The answers point to the right type card. PMSM is this atlas's main line; its principles live in t3, and this card only draws the map.
#### A second coordinate system: five code sets
The family tree answers "which principle"; drawings and catalogues describe the same machine with five parallel code sets that answer "to which interface". The model code follows GB/T 4831-2016 (model designation for rotating machines), built from a product code plus a specification code; Y2-132M-4 reads as Y2 series, frame 132 (shaft centre height 132 mm), core length code M, 4 poles. Frame and flange numbers follow GB/T 4772.1-2025 (dimensions and output power ratings, part 1: frame numbers and flange numbers): frames 56–400 and flanges 55–1080, the number itself being the shaft centre height in mm. Ingress protection follows GB/T 4942-2021 (degrees of protection by enclosure, IP code): first digit 0–6 for solids, second digit 0–8 for water, with IP55 the usual industrial grade.
Cooling follows the IC code of GB/T 1993-1993 (methods of cooling), totally enclosed fan-cooled being written IC411; mounting follows the IM code of GB/T 997-2022 (construction, mounting arrangement and terminal box position): foot-mounted horizontal IM B3, flange-mounted vertical IM B5. Energy efficiency follows GB/T 18613-2020 (minimum allowable values and grades of energy efficiency for motors): grades 1/2/3, grade 3 being the minimum allowable value (IE3 maps to grade 3, IE4 to grade 2; the class system is IEC 60034-30-1:2014), and since 2021-06-01 three-phase induction motors below grade 3 may not be produced or sold.
#### Selection: cross candidates off on the tree
Four tests, in order: (1) what supply — a DC bus or battery only means choosing inside the DC family, brushed for low cost at small ratings, brushless DC (BLDC) for long life and high protection; (2) does the speed have to lock — strict synchronism or precise speed control goes to the synchronous family (PMSM with an inverter), a load-dependent droop that must run straight off the mains goes to the squirrel-cage induction machine; (3) efficiency and size — at equal volume PMSM and SynRM beat the cage on torque and efficiency, paid for in magnets and drive electronics; (4) does the environment tolerate sparks — flammable gas or dust makes brush sparking and brush dust a fatal objection.
When not to choose: a PMSM cannot run on the mains without a controller; brushed machines are the wrong answer for long continuous duty, high protection or low maintenance; a plain cage is the wrong answer when speed must be locked or efficiency is the deciding figure.
#### Common variants (typology)
The same word, seven family members that differ in structure, cost and fit — compare them side by side. Brushed DC: mechanical commutation, armature fed through brushes — cheap, high starting torque (series wound especially), but brush wear, sparking and short life. Brushless DC (BLDC): magnet rotor, electronic commutation — long life, high efficiency, needs a controller and a position signal. Squirrel-cage induction: no rotor winding, no magnets, must slip — cheapest and toughest, but speed droops with load and the power factor is lower. Wound-rotor induction: rotor winding brought out through slip rings for external resistance — high starting torque and speed control, paid for in slip-ring and brush maintenance. PMSM: magnet rotor, exact synchronism — highest efficiency and power density, at the cost of magnets and demagnetisation risk. Synchronous reluctance (SynRM/PMaSynRM): little or no magnet, reluctance torque — no demagnetisation risk, low cost, lower power factor and torque density. Switched reluctance (SRM): doubly salient, pulsed supply, pure reluctance — simplest and most robust, high-temperature capable, paid for in torque ripple, noise and a dedicated controller. Names by application — "traction motor", "servo motor", "linear motor" — are not new principles; they are one of these seven in another package or another mode of operation (application naming: cards 118–122).
#### Field triage in three steps, and what misjudging costs
Three forward steps: (1) brushes and a commutator at the shaft end or endshield mean brushed DC; (2) slip rings mean wound-rotor induction or electrically excited synchronous; (3) no rotor leads and stator leads only mean cage or permanent magnet — then compare measured speed with n₁: clearly lower is the cage, essentially equal is PMSM or SynRM.
Three misjudgements seen in the field.
A synchronous machine closed onto the mains as if it were an induction machine: without a starting winding (damper cage) or a variable-frequency drive it has no self-starting torque, so the rotor stands still and the stator current sits at locked-rotor magnitude — typically 5–7 times rated on small and medium machines (typical values) — tripping protection or overheating the winding. The criterion: terminal voltage normal, speed zero, three phase currents balanced but far above rated — disconnect at once, never reclose repeatedly.
A brushed DC machine connected straight to an AC supply: mechanical commutation cannot commutate at the AC zero crossings, so heavy sparking and rapid burning of the commutator follow, and in most cases the machine only heats without producing torque. The criterion: no-load current far above normal, blue sparking and scorch marks on the trailing side of the brushes.
A plain cage run for long periods at low frequency (insulation and bearings not chosen for inverter duty): turn insulation fails early and shaft currents etch the bearings. The criterion: insulation resistance falling year by year, and a corrugated washboard pattern on the bearing races (electrical erosion).
#### How to use the clauses
Each clause quoted here covers one layer; do not mix them: GB/T 2900.25-2008 governs terms and family names (do not invent translations); GB/T 4831-2016 governs how a model code is read; GB/T 4772.1-2025 governs the frame and flange mounting interface; GB/T 4942-2021 covers IP, GB/T 1993-1993 covers IC, GB/T 997-2022 covers IM; GB/T 18613-2020 and IEC 60034-30-1:2014 cover efficiency classes. Two common misuses: treating an IP rating as explosion protection (IP covers solids and water only, not explosive atmospheres); treating the frame number as a power rating (the same frame with a different core length and pole count can differ by more than one power step).
#### Boundary
This card answers only "which family", and how the tree lines up with the code sets; electromagnetic principles belong to t2 and t3, while structure, process and selection — dimension chains, materials, assembly, failure — belong to t4–t9. Cards 118–122 ("traction motor", "servo motor", "linear motor") are application names, not new families; 124 (exploded views) covers assembly order, 136 (nameplate and ratings) covers how to read rated values, and 800 (requirements and specs) covers the selection process — this card supplies only the first-step triage.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Motor family tree drawn as a classification diagram (flow view, not a section): split by supply into DC and AC, AC split by rotor synchronism into induction and synchronous; the permanent magnet synchronous motor is highlighted under the synchronous branch">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="154" y="10" width="92" height="30" rx="8" fill="var(--brand)"/>
    <text x="200" y="30" text-anchor="middle" fill="var(--on-brand)">Motor</text>
    <line x1="200" y1="40" x2="94" y2="62" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="200" y1="40" x2="306" y2="62" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="48" y="62" width="92" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="94" y="82" text-anchor="middle" fill="var(--text-2)">DC</text>
    <rect x="260" y="62" width="92" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="306" y="82" text-anchor="middle" fill="var(--text-2)">AC</text>
    <line x1="306" y1="92" x2="212" y2="118" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="306" y1="92" x2="330" y2="118" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="170" y="118" width="84" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="212" y="138" text-anchor="middle" fill="var(--text-2)">Induction</text>
    <rect x="278" y="118" width="104" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="330" y="138" text-anchor="middle" fill="var(--text-2)">Synchronous</text>
    <line x1="330" y1="148" x2="330" y2="166" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="264" y="166" width="132" height="30" rx="6" fill="var(--brand)"/>
    <text x="330" y="186" text-anchor="middle" fill="var(--on-brand)">PMSM</text>
    <text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">Two axes: supply · rotor speed match</text>
  </g>
</svg>
```

### 一句话
Two cuts — supply, then rotor synchronism; PMSM sits in the synchronous branch.

### 使用场景
**什么时候用**
- An unfamiliar motor name appears — locate its family first
- Explaining "induction vs synchronous" with a framework
- Building the global picture before the type cards

**什么时候不用**
- PMSM principles in depth — go straight to t3
- Comparing two products — no parameter talk here
- Classifying controllers or inverters — part 4's territory

### 主线位置
当前: 1
标题: Know the machine
说明: First type card: the family map that every following type card hangs on

1. Take the name —— decide DC or AC first
2. Ask synchronism —— same speed as the field, or slip
3. Ask the field —— magnets, excitation, or pure reluctance
4. Land on a card —— follow "What to learn next" into the type

### 容易混淆
- vs **Motor textbook chapters**：a textbook digs principles chapter by chapter; this card only draws the two-axis map, details to the type cards and t2.
- vs **Drive-system classification**：a drive-system view includes controllers and inverters; this card classifies the motor body only.
- vs **Product model naming**：model codes follow manufacturers' rules; this tree splits by supply and principle and maps to no model.

### 选择题
A nameplate only reads "380 V, 50 Hz", and the rotor turns slightly slower than the rotating field. Which family is it?
- A. Brushed DC
- B. AC induction
- C. AC synchronous
- D. Switched reluctance
答案: B
解析: AC supply rules out the DC family; a rotor slower than the field, working through slip, is the induction signature; a synchronous rotor turns exactly with the field.

### 接下来学什么
- [[permanent-magnet-synchronous-motor]] —— the main-line type; enter its overview after the map
- [[brushed-dc-motor]] —— start from the oldest, most visible commutation
- [[magnetic-field-basics]] —— to ground "rotating field", start at electromagnetic basics

### 来源
- 《电机学》Electric Machinery, 5th ed., Introduction "Basic types of electrical machines": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008 Electrotechnical terminology — Rotating electrical machines: Standardization Administration of China (terms and classification, clauses 3.1–3.4)
- GB/T 4831-2016 Product model designation for rotating electrical machines: product code plus specification code (frame, core length, pole count)
- GB/T 4772.1-2025 Rotating electrical machines — Dimensions and output power ratings — Part 1: frame numbers and flange numbers: frames 56–400, flanges 55–1080
- GB/T 4942-2021 Degrees of protection provided by enclosures for rotating electrical machines (IP code): first digit 0–6 for solids, second digit 0–8 for water
- GB/T 1993-1993 Methods of cooling for rotating electrical machines: IC code (e.g. IC411, totally enclosed fan-cooled)
- GB/T 997-2022 Classification of types of construction, mounting arrangements and terminal box position for rotating electrical machines (IM code): foot-mounted IM B3, flange-mounted IM B5
- GB/T 18613-2020 Minimum allowable values of energy efficiency and energy efficiency grades for motors: grades 1/2/3, grade 3 the minimum allowable value (IE3 ↔ grade 3, IE4 ↔ grade 2)
- IEC 60034-30-1:2014 Efficiency classes of line operated AC motors: IE1–IE4, power range 0.12–1000 kW
