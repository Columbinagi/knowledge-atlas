## 642. Spigot Fit: Frame and End Bell

- id: `spigot-fit-frame-end-bell`
- 主题: `t6`

### 你可能会说

> What fit should the frame-to-end-bell spigot use? Why do some shops run js6 while others run k6?

### 是什么
The spigot is the radial locating rim fit between frame and end bell: g6/h6/js6/k6 are the common tiers — traded by disassembly frequency, load direction and material; it must also satisfy coaxiality and face-runout requirements, the pivot of whole-machine alignment.

### 别名
Locating rim fit、Frame-bell fit、Spigot tolerance、Rabbet fit

### 正文分点
#### Job and failure chain
The spigot is the radial locating fit between frame and end bell: the coaxial relation between the bell's bearing chamber and the frame's core bore travels entirely through it (bell features in [[end-bell|End Bell]]), and the face contact that carries axial bearing and seal loads rides on it. A lost spigot chains into: bearings preloaded sideways, air gap uneven, vibration climbing — this is assembly-chain link one.

#### Common tiers and the trade (L3)
Common practice (drawings and agreements rule): g6 — clearance throughout, easy assembly, the face located by bolts; h6 — minimum clearance, still hand-assembled, common on aluminium small frames; js6 — symmetric transition, a trace of interference, better centering, needs pressing or a puller; k6 — interference-leaning transition, heaviest centering, for machines rarely opened up. Three judging questions: how often will it be torn down? (frequent favors clearance-leaning, sparing the aluminium bore from scoring); which way do loads act? (vertical or cantilever duty wants tighter centering, favors transition); what material? (aluminium spigots fear interference scoring). No universal tier exists.
With a φ100 H7 bore (+0.035/0), the same nominal clearance plays out as: h6 shaft 0/−0.022 → 0–0.057 mm; g6 −0.012/−0.034 → 0.012–0.069 mm; js6 ±0.011 → up to 0.014 mm clearance and interference; k6 +0.025/+0.003 → max 0.032 mm clearance, max 0.025 mm interference (computed from the GB/T 1800.2-2020 tables). Twelve micrometres of choice is often the whole gap between hand assembly and a press.

#### Depth, steps and geometry (L3)
The spigot is short — a few millimetres to about ten — because its job is centering, not carrying; the face carries the pressure. An over-long spigot fights assembly and traps dirt; an over-short one wanders. Spigot and face are usually stepped apart to avoid two datums fighting, the step size following frame stiffness and sealing needs.
Coaxiality and face runout are called out alongside size (system in [[geometric-tolerance-datums|Geometric Tolerances and Datums]]): the general tolerances of GB/T 1184-1996 cover only straightness, flatness, perpendicularity, symmetry and circular runout — coaxiality is not among them, so it must be called out per GB/T 1182-2018 and verified per GB/T 1958-2017. A drawing without it leaves the alignment to the assembly floor.

#### Material and thermal growth (L3)
The frame and bell often differ in material: cast iron 11×10⁻⁶/°C against aluminium 23×10⁻⁶/°C. At φ100 a 50 K temperature rise stretches the aluminium part about 0.06 mm more than the iron one (calculated value) — the same order as an h6/g6 clearance, so a fit that centers cold can go loose or tight hot; precision spigots get a post-assembly coaxiality recheck. Aluminium also scores more easily: interference plus repeated assembly reams the bore, and centering dies within a few rebuilds.

#### Assembly and recheck (L3)
Tighten diagonally and progressively in 2–3 passes; a thin-wall bell tightened in one pass gets pulled crooked and destroys the centering the spigot just built. Clean the spigot and face, remove nicks with a fine stone, never force with a hammer. After assembly check spigot radial runout and face runout with a dial gauge; run the machine and judge by vibration acceptance per GB/T 10068-2020.

#### Failure criteria
Scored or galled spigot: contact print uneven or metal smeared — demount, dress and recheck the fit; repeated scoring means the tier is too tight for the service.
Eccentric assembly: air gap or seal rub uneven, vibration above limit — take apart and recheck spigot runout and face contact rather than chasing bearings.
Loose fit in service: spigot clearance worn past the drawing limit (e.g. 0.057 mm for h6 at φ100) — centering is gone; a sleeve or replacement bell is the fix, and the cause (overload, heat, repeated teardown) must be found first.

Boundary: this card covers only the frame-to-end-bell spigot — tier trade, depth split, material effects and assembly; the tolerance-zone system and fit classes belong to [[fit-tolerance-basics]], geometric tolerances and datums to [[geometric-tolerance-datums]], bearing-chamber fits to [[bearing-fits-inner-outer]], and the end bell itself to [[end-bell]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Spigot fit axial section (cut along the axis): the frame end face at left and the end bell at right whose spigot rim enters the frame bore; green strips are exaggerated radial clearance, orange lines are face contact carrying axial load, hatched areas are solid material, the dash-dot line is the axis">
  <defs>
    <pattern id="hatch-642a" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-642b" width="5" height="5" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <line x1="120" y1="112" x2="200" y2="112" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="6 3 2 3"/>
  <g stroke="var(--text-2)" stroke-width="2.2" fill="url(#hatch-642a)">
    <rect x="80" y="40" width="70" height="12"/>
    <rect x="80" y="172" width="70" height="12"/>
  </g>
  <g stroke="var(--text-2)" stroke-width="2.2" fill="url(#hatch-642b)">
    <rect x="150" y="40" width="18" height="42"/>
    <rect x="150" y="142" width="18" height="42"/>
    <rect x="132" y="53.5" width="18" height="28.5"/>
    <rect x="132" y="142" width="18" height="28.5"/>
  </g>
  <rect x="132" y="52" width="18" height="1.5" fill="var(--green)" opacity="0.7"/>
  <rect x="132" y="170.5" width="18" height="1.5" fill="var(--green)" opacity="0.7"/>
  <line x1="150" y1="40" x2="150" y2="52" stroke="var(--orange)" stroke-width="2.2"/>
  <line x1="150" y1="172" x2="150" y2="184" stroke="var(--orange)" stroke-width="2.2"/>
  <g font-size="13" fill="var(--text-2)">
    <text x="24" y="30">Frame</text>
    <line x1="62" y1="32" x2="100" y2="46" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="300" y="30">End bell</text>
    <line x1="300" y1="32" x2="162" y2="60" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="24" y="150">Spigot</text>
    <line x1="69" y1="148" x2="140" y2="80" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="286" y="200">Face contact</text>
    <line x1="286" y1="196" x2="150" y2="180" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
  <text x="20" y="221" font-size="12" fill="var(--text-3)">Section: spigot centers, face bears; green = clearance</text>
</svg>
```

### 一句话
Boss into spigot: side clearance centers, the face carries load.

### 使用场景
**什么时候用**
- Setting the spigot tier for a new structure (how much H7/h6 and H7/g6 differ at φ100)
- Calculating thermal centering drift of an aluminium bell (~0.06 mm at φ100/50 K)
- Root-causing assembly eccentricity and scored spigots
- Reviewing frame and bell drawings' fits and geometry (coaxiality must be called out)

**什么时候不用**
- Bearing chamber fits — the bearing-fits card
- The geometry callouts themselves — the GD&T card
- Flange spigots — same system, see the flange card

### 主线位置
当前: 4
标题: 学会设计
说明: Fit card one: the machine's first alignment handshake

1. Keep the role —— radial centering, face bearing, seal contact
2. Pick the tier —— three questions choose g6 to k6; know the φ100 numbers
3. Keep the division —— spigot centers, face bears, steps avoid fights
4. Allow for heat and material —— 0.06 mm at φ100/50 K
5. Guard assembly —— diagonal progressive, no warping, recheck and criteria

### 容易混淆
- vs **Bearing chamber fits**：the spigot mates frame to bell (both static); the chamber mates the bearing outer ring (with rolling parts) — utterly different logic.
- vs **Flange spigot**：the flange spigot faces the load machine; the frame spigot faces its own bell — one language, two objects.
- vs **Interference torque transfer**：the spigot carries no torque (torque goes through the core press fit and feet); it only locates — never assign it torque duty.

### 选择题
A small aluminum-frame motor needs periodic open-up service. The soundest spigot-fit leaning?
- A. Interference-leaning k6
- B. Clearance-leaning g6/h6, sparing the aluminum bore from assembly scoring
- C. As tight as possible
- D. No tolerance callout
答案: B
解析: Aluminum spigots score under interference and frequent service compounds it; a clearance-leaning tier keeps repeatable centering and a healthy bore — exact values still follow drawings and agreements.

### 接下来学什么
- [[end-bell]] —— the spigot's partner part
- [[geometric-tolerance-datums]] —— how the spigot's coaxiality is called out

### 来源
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits, Standardization Administration of China, 2020 (definitions of g6/h6/js6/k6 and the fit classes)
- ISO 286-2:2010 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 2: Tables of Standard Tolerance Classes and Limit Deviations for Holes and Shafts, ISO, 2010 (tables of limit deviations)
- GB/T 1800.2-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 2: Standard Tolerance Classes and Limit Deviations for Holes and Shafts, Standardization Administration of China, 2020
- GB/T 1182-2018 Geometrical Product Specifications (GPS) — Geometrical Tolerancing — Tolerances of Form, Orientation, Location and Run-out, State Administration for Market Regulation, 2018
- GB/T 1958-2017 Geometrical Product Specifications (GPS) — Geometrical Tolerancing — Verification, Standardization Administration of China, 2017
- GB/T 1184-1996 Geometrical Tolerancing — Unindicated Tolerance Values, State Bureau of Technical Supervision, 1996
- GB/T 10068-2020 Mechanical Vibration of Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits, State Administration for Market Regulation, 2020
