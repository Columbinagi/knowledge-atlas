## 648. Geometric Tolerances and Datums

- id: `geometric-tolerance-datums`
- 主题: `t6`

### 你可能会说

> Coaxiality, runout, perpendicularity all govern "how crooked" — which one belongs on the drawing? And does the A-B datum order matter?

### 是什么
Geometric tolerances constrain form and position errors: coaxiality governs axis coincidence, runout governs the rotating reading, perpendicularity the face, cylindricity the roundness — the datum system (A/B order) decides the basis of measurement and machining, and both over-tight and over-loose carry a price. A wrong datum does not make a part out of tolerance; it makes good parts build bad machines: uneven air gap, rising vibration and early bearing failure all start here.

### 别名
GD&T (Geometric Dimensioning and Tolerancing), tolerance frames, datum system

### 正文分点
#### Fourteen characteristics, four used in motors
GB/T 1182-2018 (mirroring ISO 1101:2017) splits geometric characteristics into five classes and 14 types: form (straightness, flatness, roundness, cylindricity), profile (line, surface), orientation (parallelism, perpendicularity, angularity), location (position, coaxiality/concentricity, symmetry) and run-out (circular, total). Motor parts actually use four of them at high frequency: cylindricity of the bearing chamber (is the bore round), coaxiality of the chamber to the spigot (is the axis true), perpendicularity of the spigot face to the axis (is the face square), and circular run-out of the spigot/extension (how big is the reading when it turns). The selection rule is "what does this error finally affect": chamber roundness drives clearance and noise, spigot squareness drives axis tilt after assembly, air-gap unevenness eats both.

#### Same family: runout, coaxiality and cylindricity
The three get mixed up, but their readings are built differently:
- Cylindricity judges only "is this one cylindrical surface round and straight", independent of axis position; it costs the most (roundness instrument).
- Coaxiality judges only "do the two axes coincide", a pure location quantity with no form; it needs a test bar, CMM or dedicated fixture — expensive but the sharpest definition.
- Circular runout is a composite reading: coaxiality error plus roundness/cylindricity error enter the dial reading together — with 0.02 mm coaxiality and 0.01 mm roundness the runout reading can reach about 0.03 mm (superposed, estimate). It is cheap and one minute on the shop floor, but "runout passes" does not mean "axis passes".
So callouts follow function: chamber-to-spigot coaxiality directly sets air-gap evenness and should be called as coaxiality; the spigot face takes perpendicularity or face runout; the chamber bore takes cylindricity. Using runout instead of coaxiality is the common "cheap but vague" callout that causes disputes at acceptance.

#### Where datums A/B/C go: who is constrained first
Datums are not "pick any face" — they follow assembly: on an end bell, A goes on the bearing chamber (bore surface, standing for the axis), B on the spigot face (the face that meets the frame end face), C usually on one mounting hole for angular clocking (parts without clocking needs may use only A and B). The three together constrain six degrees of freedom: A (cylinder) takes four (two translations and two tilts), B (face) takes one (axial translation), C (hole) takes the last (rotation about the axis). Datum symbols (triangles) must sit on the datum feature and align with the dimension line or centre line: A on the chamber's dimension line or axis, B on the spigot face outline, C on the mounting hole — a floating triangle or one placed on a chamfer or fillet is an invalid callout.
The order matters: the primary datum locates first, later datums are evaluated relative to it — "spigot face runout | 0.03 | A" means "relative to the bearing-chamber axis A"; change it to "| 0.03 | B | A" and the basis changes.

#### Datum order is assembly order
Keep the datum chain short and consistent with assembly: the machine mounts the bearing (located by the chamber), then brings the end-bell spigot to the frame spigot, then bolts down. A drawing whose datums follow that order (A chamber → B spigot face) lets machining and measuring reproduce the real assembly relation; reversed ("face first, chamber second"), the spigot is good to the face but crooked to the chamber, and the assembled air gap is wide on one side and narrow on the other. A crude but effective audit: read the datum order aloud against the locating sequence in the assembly process sheet — a mismatch is a design disease. The next link, how axial dimensions accumulate, is in [[tolerance-chain-axial-clearance|Tolerance Chain and Assembly Clearance]]; the design workflow for the whole chain is in [[tolerance-chain-design|Tolerance Chain Design]].

#### Grades, measurement and acceptance: smaller is not better
Unspecified geometric tolerances follow GB/T 1184-1996 grades H/K/L (H tightest, L loosest); specified values follow function. The usual pairing is geometric tolerance about 1/3–1/2 of the matching size tolerance — the φ80 H7 chamber has a 0.030 mm size tolerance, so chamber cylindricity lands around 0.008–0.010 mm; a geometric tolerance of the same order as the size tolerance would make the size tolerance meaningless (under the envelope requirement, see the principles of GB/T 4249-2018). On the measurement side, plan per the acceptance principles of GB/T 1958-2017: the measurement uncertainty should generally not exceed one tenth of the tolerance — a 0.02 mm coaxiality needs a means with uncertainty ≤0.002 mm (CMM or a dedicated test bar); calipers "measuring coaxiality" measure nothing. The method must also match the characteristic: runout on a V-block or mandrel with a dial gauge, coaxiality with a test bar (bar-to-bore clearance is the coaxiality equivalent), perpendicularity on a surface plate, cylindricity on a roundness instrument.

#### Working backward from function: splitting air-gap evenness onto the end bell
Geometric tolerance values come from function, not from a habit tier: fix the allowed air-gap unevenness, then split it over stator, rotor and end bell. For a motor with a 0.8 mm gap, practice says unevenness beyond 10% (about 0.08 mm) clearly worsens vibration and noise, and 12.5% (0.1 mm) is already excessive; that 0.1 mm is shared by stator-bore-to-frame coaxiality, end-bell chamber-to-spigot coaxiality, bearing clearance and shaft bow, and the end bell usually takes 0.02–0.03 mm. Split again within the end bell: chamber-to-spigot coaxiality 0.02 mm, spigot face perpendicularity 0.02 mm, chamber cylindricity 0.008 mm — call all three, or the assembled gap stays uncontrolled. Calling only "coaxiality 0.05" and ignoring the face lets a tilted spigot ruin the gap anyway.

#### Failure symptoms and field criteria
Geometric errors leave fixed fingerprints: uneven gap shows as a strong 2× running-speed component in the vibration spectrum, a periodic "hum-hum" noise and higher bearing temperature; the criterion is measured gap deviation above 10%, or vibration velocity above the GB/T 10068-2020 limits or double the factory value. Poor spigot squareness shows as a visible gap after the end bell seats (a 0.05 mm feeler enters) and a rubbing sound at the spigot when barring over. Poor chamber cylindricity shows as outer-ring creep, teardown revealing an oval wear pattern on the chamber (roundness above 0.01 mm: scrap). Poor coaxiality shows as rotor rubbing (scratches on the stator bore) and unbalanced magnetic pull flaking one side of the bearing. Every criterion is judged against the drawing datum: first confirm "relative to what", then pass or fail — otherwise measuring is wasted.

#### Standard clauses in plain words
ISO 1101:2017 and GB/T 1182-2018 define the types of geometric tolerance, the frame notation, datum symbols and the datum system (the order and constraint meaning of primary, secondary and tertiary datums). GB/T 1184-1996 gives unspecified geometric tolerance values in grades H/K/L for "not called out but not allowed to be wild" cases. GB/T 1958-2017 defines the verification of geometric errors, including measurement uncertainty versus acceptance limits. GB/T 4249-2018 defines the principles relating size and geometry (independence, envelope requirement), deciding whether "size passes but form fails" is acceptable. GB/T 1800.2-2020 supplies the actual size deviations that pair with geometric callouts. GB/T 10068-2020 gives vibration acceptance limits, one criterion for whether a geometric error is finally acceptable.

Boundary: this card covers only the classification of geometric tolerances, the four common characteristics, the datum system and callout/measurement; dimensional tolerances and fits belong to [[fit-tolerance-basics]], axial stack-up to [[tolerance-chain-axial-clearance]], surface texture to [[surface-roughness-machining]], the end bell itself to [[end-bell]], and the vibration consequences to [[motor-vibration]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Half section of an end bell (longitudinal section view): the axis runs horizontally, the bell wall stands above it with the spigot protruding at lower left; datum A sits on the bearing-chamber bore surface (standing for the axis), datum B on the spigot face, datum C on the spigot outer diameter; the whole part is one piece so the hatching direction is uniform">
  <defs>
    <clipPath id="cBell"><path d="M245,110 L260,110 L260,40 L320,40 L320,130 L245,130 Z"/></clipPath>
  </defs>
  <line x1="40" y1="170" x2="370" y2="170" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="14 3 3 3"/>
  <path d="M245,110 L260,110 L260,40 L320,40 L320,130 L245,130 Z" fill="var(--surface)" stroke="none"/>
  <g clip-path="url(#cBell)" stroke="var(--gray-4)" stroke-width="0.8">
    <line x1="160" y1="130" x2="250" y2="40"/><line x1="168" y1="130" x2="258" y2="40"/>
    <line x1="176" y1="130" x2="266" y2="40"/><line x1="184" y1="130" x2="274" y2="40"/>
    <line x1="192" y1="130" x2="282" y2="40"/><line x1="200" y1="130" x2="290" y2="40"/>
    <line x1="208" y1="130" x2="298" y2="40"/><line x1="216" y1="130" x2="306" y2="40"/>
    <line x1="224" y1="130" x2="314" y2="40"/><line x1="232" y1="130" x2="322" y2="40"/>
    <line x1="240" y1="130" x2="330" y2="40"/><line x1="248" y1="130" x2="338" y2="40"/>
    <line x1="256" y1="130" x2="346" y2="40"/><line x1="264" y1="130" x2="354" y2="40"/>
    <line x1="272" y1="130" x2="362" y2="40"/><line x1="280" y1="130" x2="370" y2="40"/>
    <line x1="288" y1="130" x2="378" y2="40"/><line x1="296" y1="130" x2="386" y2="40"/>
    <line x1="304" y1="130" x2="394" y2="40"/><line x1="312" y1="130" x2="402" y2="40"/>
    <line x1="320" y1="130" x2="410" y2="40"/><line x1="328" y1="130" x2="418" y2="40"/>
    <line x1="336" y1="130" x2="426" y2="40"/><line x1="344" y1="130" x2="434" y2="40"/>
    <line x1="352" y1="130" x2="442" y2="40"/><line x1="360" y1="130" x2="450" y2="40"/>
    <line x1="368" y1="130" x2="458" y2="40"/><line x1="376" y1="130" x2="466" y2="40"/>
  </g>
  <path d="M245,110 L260,110 L260,40 L320,40 L320,130 L245,130 Z" fill="none" stroke="var(--text-2)" stroke-width="2"/>
  <path d="M300,130 L294,136 L306,136 Z" fill="var(--text-2)"/>
  <path d="M260,58 L252,62 L252,54 Z" fill="var(--text-2)"/>
  <path d="M252,110 L248,102 L256,102 Z" fill="var(--text-2)"/>
  <g font-size="13" fill="var(--text-2)">
    <text x="40" y="58">B Spigot face</text>
    <line x1="150" y1="58" x2="258" y2="58" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="40" y="100">C Spigot OD</text>
    <line x1="140" y1="99" x2="250" y2="110" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="40" y="152">A Bearing axis</text>
    <line x1="150" y1="152" x2="298" y2="130" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="330" y="92">End bell</text>
    <line x1="332" y1="94" x2="320" y2="84" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
  <text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--text-3)">A, then B, then C: later datums follow earlier</text>
</svg>
```

### 一句话
Bearing-bore axis is A, spigot face is B; keep that order.

### 演示注解

Figure note: longitudinal section view — datums A, B and C on the half-sectioned end bell.

### 使用场景
**什么时候用**
- GD&T review of end-bell, frame and shaft drawings
- Tolerance-chain tracing for vibration and uneven-gap cases
- Planning measurement (gauges, test bars, CMM)

**什么时候不用**
- Dimensional fits — the fit-basics card
- Roughness — the roughness card
- Axial chain math — the tolerance-chain card

### 主线位置
当前: 4
标题: 学会设计
说明: Fit card four: the geometric language and datum system

1. Name the four —— coaxiality, runout, perpendicularity, cylindricity
2. Grasp datums —— A/B order redefines meaning
3. Land it —— callouts planned together with measurement
4. Keep the measure —— derive from function, drawings rule

### 容易混淆
- vs **Dimensional tolerances**：dimensions govern size, geometry governs form and position — frames never replace dimensions.
- vs **Runout vs coaxiality**：runout is a composite reading (form included) and cheap; coaxiality is pure position and precise — pick by measurement capability.
- vs **Drawing datums vs assembly datums**：drawing datums should coincide with assembly datums (whoever mounts first is A) — mismatch is a classic design disease.

### 选择题
An end-bell drawing bases face runout "face first, bearing chamber second", while assembly uses the bearing chamber as the mounting basis. The likely problem?
- A. Datum order misaligned with assembly, so machining and measuring judge against the wrong relation
- B. Tolerance values too small
- C. Material too soft
- D. Unmachinable
答案: A
解析: Datum order defines "relative to what it is good"; a chain inconsistent with assembly lets good parts build bad machines — datums derive backward from assembly.

### 接下来学什么
- [[tolerance-chain-axial-clearance]] —— the datum chain landing in axial math
- [[end-bell]] —— the part being called out

### 来源
- ISO 1101:2017 Geometrical Product Specifications (GPS) — Geometrical Tolerancing — Tolerances of Form, Orientation, Location and Run-out: ISO, Geneva, 2017 (international definitions of coaxiality, runout and the datum system)
- GB/T 1182-2018 Geometrical Product Specifications (GPS) — Geometrical Tolerancing — Tolerances of Form, Orientation, Location and Run-out: SAC/TC 240, Standards Press of China, 2018 (14 geometric characteristics, frame and datum symbol notation)
- GB/T 1184-1996 Geometrical Tolerances — Unspecified Tolerance Values: Standardization Administration of China, 1996 (H/K/L unspecified tolerance values)
- GB/T 1958-2017 Geometrical Product Specifications (GPS) — Geometrical Tolerancing — Verification: Standardization Administration of China, 2017 (verification of geometric errors, measurement uncertainty and acceptance)
- GB/T 4249-2018 Geometrical Product Specifications (GPS) — Fundamentals — Concepts, Principles and Rules: Standardization Administration of China, 2018 (independence principle and envelope requirement)
- GB/T 1800.2-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 2: Tables of Standard Tolerance Classes and Limit Deviations for Holes and Shafts: State Administration for Market Regulation, Standardization Administration of China, 2020 (actual size deviation values)
- GB/T 10068-2020 Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits of Vibration: State Administration for Market Regulation, Standardization Administration of China, 2020 (vibration acceptance limits)
