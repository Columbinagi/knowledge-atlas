## 604. End Bell

- id: `end-bell`
- 主题: `t6`

### 你可能会说

> Which features on an end bell matter most? Why are the bearing chamber and spigot held to such tight accuracy?

### 是什么
The end bell caps both frame ends: its bearing chamber holds the bearing, its spigot centers it in the frame, its seat carries the outer ring — it hangs the rotor at the stator's center and is the pivot of coaxial accuracy. The bell also often doubles as the mounting face — when the motor is flange-mounted, the mounting flange grows on the bell, so the flange is one face of the bell, not a separate part.

### 别名
End shield、Bearing end cap、Drive/non-drive end bell、Cover plate

### 正文分点
#### Division of the three features
Bearing chamber: the central bore seating the bearing outer ring — too tight and pressing the ring in bruises the raceway; too loose and the ring creeps, reaming the bore larger and larger. The tier follows the bearing and the load (fit choice in [[bearing-fits-inner-outer|Bearing Fits]]). Spigot: the short raised rim at the outer edge entering the frame bore for radial location; only when spigot and chamber are coaxial does the rotor hang at the stator's center (tiers in [[spigot-fit-frame-end-bell|Spigot Fit]]). Bearing seat and seal groove handle axial location: the step face holds the outer ring in place (excess face runout turns into a change of axial clearance), the groove seats the seal (eccentricity and roughness decide whether oil leaks).

#### Key dimensions and tolerances (L3)
Chamber bore matches the bearing OD. Light-load motors with a stationary outer ring commonly use H7: a 6208 bearing (OD φ80) gets a φ80 H7 chamber with limits +0.030/0 mm (GB/T 1800.2-2020 tables). For heavy loads or a steadier outer ring use J7/js7, chosen by load direction and service frequency per GB/T 275-2015 Rolling Bearings — Fits, not by feel.
The spigot rim is commonly h6 or js6 against a frame bore H7: at φ100 the H7/h6 clearance is 0–0.057 mm (GB/T 1800.2-2020). h6 keeps the minimum clearance and assembles easily; js6 has a trace of interference, centers better and needs pressing (trade-off in [[spigot-fit-frame-end-bell]]).
Coaxiality must be called out separately: the general tolerances of GB/T 1184-1996 cover only straightness, flatness, perpendicularity, symmetry and circular runout — coaxiality is not among them, so a drawing without it leaves the bell's eccentric load on the bearing to the assembly floor. Callouts per GB/T 1182-2018, verification per GB/T 1958-2017.
Material and wall: cast-iron bells commonly use HT200 (minimum tensile strength 200 MPa, GB/T 9439-2010) — stiff and well damped but heavy; aluminium die-cast bells follow GB/T 15114-2023 — light and cool-running, but thin walls distort and interference scores them. Small and medium frames often run 5–8 mm walls (typical values, varying with frame and maker), ribbed or thickened around the chamber.

#### Common variants (typology)
Front vs rear bell: one motor has a bell at each end, and the two need not match — the drive end (front) usually clears the shaft extension and takes coupling-side radial load, while the non-drive end (rear) carries the fan and encoder mounts; spigot sizes are usually the same, but each chamber matches its own bearing.
Split vs one-piece: small and medium frames often make the bell and bearing cap one piece (integral bell); large frames, or where bearing preload must be adjusted, use a split design — the bell only locates, a separate cap presses the outer ring, so a bearing can be changed without dropping the whole bell.
Cast aluminium vs cast iron: die-cast aluminium is light, cools well and suits volume production of small frames; cast iron (HT200 class) gives rigidity and damping for heavy loads and large frames.
Flanged end bells grow the mounting face on the bell (flange motors); vertical bells carry machine weight and axial thrust, so chamber walls and shoulders thicken; protected variants add breathers, drain holes or double-lip seals; brush-holder bells for brushed machines add brush boxes and inspection windows. Whatever the variant, spigot + chamber + seal seat never change.

#### Failure modes and field criteria
Chamber wear and outer-ring creep: the bore reams oversize; past the drawing's upper limit (e.g. +0.030 mm of φ80 H7) the fit is lost — replace the bell; brush plating or a sleeve is a stopgap, but coaxiality rarely recovers.
Spigot nicks and scoring: assembly bumps raise high spots, the mounted bell runs eccentric and the bearing is pushed sideways; on teardown check whether the spigot contact print is circumferentially even, and vibration acceptance per GB/T 10068-2020 exceeds limits first.
Thin-wall distortion: a wrong tightening sequence warps the bell and tilts the chamber axis; recheck chamber radial runout with a dial gauge after assembly.
Cracks: usually start at bolt-hole edges or chamber fillets — cold impact, overload or casting defects; magnetic-particle or dye-penetrant inspection finds them.

Boundary: this card covers only the end bell's feature split, key dimensions and failure criteria; spigot tiers belong to [[spigot-fit-frame-end-bell]], chamber fits to [[bearing-fits-inner-outer]], and callouts and datums to [[geometric-tolerance-datums]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="End-bell axial section (cut along the axis): outer spigot rim, end-bell plate, central bearing chamber with bearing seat, and face seal groove; hatched areas are solid material, blanks are bores and cavities, the dash-dot line is the axis">
  <defs>
    <pattern id="hatch-604" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <line x1="128" y1="112" x2="224" y2="112" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="6 3 2 3"/>
  <g stroke="var(--text-2)" stroke-width="2.2" fill="url(#hatch-604)">
    <rect x="168" y="40" width="18" height="42"/>
    <rect x="168" y="142" width="18" height="42"/>
    <rect x="142" y="40" width="26" height="12"/>
    <rect x="142" y="172" width="26" height="12"/>
    <rect x="186" y="72" width="18" height="10"/>
    <rect x="186" y="142" width="18" height="10"/>
    <rect x="204" y="72" width="8" height="24"/>
    <rect x="204" y="128" width="8" height="24"/>
  </g>
  <rect x="206" y="92" width="5" height="4" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/>
  <rect x="206" y="128" width="5" height="4" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/>
  <g font-size="13" fill="var(--text-2)">
    <text x="24" y="60">Spigot rim</text>
    <line x1="100" y1="62" x2="150" y2="46" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="24" y="120">Bearing bore</text>
    <line x1="112" y1="116" x2="192" y2="82" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="24" y="150">Bearing seat</text>
    <line x1="112" y1="148" x2="204" y2="88" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="286" y="94">Seal groove</text>
    <line x1="286" y1="94" x2="211" y2="94" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="286" y="200">End-bell plate</text>
    <line x1="286" y1="196" x2="178" y2="170" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
  <text x="20" y="221" font-size="12" fill="var(--text-3)">Section (schematic): hatched = solid, blank = bore</text>
</svg>
```

### 一句话
Spigot centers the bell, the chamber hangs the rotor.

### 使用场景
**什么时候用**
- Reviewing end-bell drawings: spigot, chamber, seal features
- Checking chamber and spigot tiers (GB/T 275, GB/T 1800.2)
- Spotting a missing coaxiality callout (GB/T 1184 does not cover it)
- Assembly guidance: bolt sequence and nick prevention
- Vibration or early-bearing hunts: checking end-bell accuracy

**什么时候不用**
- Spigot tolerance choice — the spigot-fit card
- Bearing selection — the bearing-and-shaft card
- Die-casting process — the materials topic

### 主线位置
当前: 3
标题: 学会设计
说明: Second of the structural trio: the pivot of coaxial accuracy

1. Name the trio —— spigot, chamber, seal seat, seal groove
2. Grasp the accuracy —— coaxiality is the machine's root
3. Fix the numbers —— φ80 H7, H7/h6, HT200, 5–8 mm walls
4. Know the variants —— flanged, vertical, protected, brushed
5. Know the failures —— creep, nicks, warp, cracks, with criteria

### 容易混淆
- vs **Frame**：the frame hugs the stator, the end bell hangs the rotor — spigots lock them into one body.
- vs **Bearing outer cap**：the outer cap is a separate small ring pressing the outer race; the end bell is the big part carrying the chamber — do not mix them up.
- vs **Flange**：a flange is a mounting interface; a flanged end bell merely grows the mounting face on the cap — still an end bell at heart.

### 选择题
After a motor overhaul, vibration grows clearly; teardown shows the end-bell spigot nicked during assembly, leaving a local bump. The direct consequence?
- A. Off-center assembly of bell and frame, preloading the bearing and un-evening the gap
- B. Increased bearing clearance
- C. Falling winding insulation
- D. Worse cooling
答案: A
解析: The nick offsets the bell in the frame; destroyed coaxiality presents as bearing preload and uneven gap — impact damage is the classic accuracy killer on the assembly floor.

### 接下来学什么
- [[spigot-fit-frame-end-bell]] —— how to choose the spigot fit
- [[bearing-fits-inner-outer]] —— chamber-to-bearing fit

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 Basic Structure of Synchronous Machines: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 307.1-2017 Rolling Bearings — Radial Bearings — Geometrical Product Specifications (GPS) and Tolerance Values, Standardization Administration of China, 2017
- GB/T 1800.2-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 2: Standard Tolerance Classes and Limit Deviations for Holes and Shafts, Standardization Administration of China, 2020
- GB/T 275-2015 Rolling Bearings — Fits, Standardization Administration of China, 2015
- GB/T 1184-1996 Geometrical Tolerancing — Unindicated Tolerance Values, State Bureau of Technical Supervision, 1996
- GB/T 1182-2018 Geometrical Product Specifications (GPS) — Geometrical Tolerancing — Tolerances of Form, Orientation, Location and Run-out, State Administration for Market Regulation, 2018
- GB/T 1958-2017 Geometrical Product Specifications (GPS) — Geometrical Tolerancing — Verification, Standardization Administration of China, 2017
- GB/T 9439-2010 Grey Iron Castings, General Administration of Quality Supervision, 2010
- GB/T 15114-2023 Aluminium Alloy Die Castings, State Administration for Market Regulation, 2023
- GB/T 10068-2020 Mechanical Vibration of Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits, State Administration for Market Regulation, 2020
