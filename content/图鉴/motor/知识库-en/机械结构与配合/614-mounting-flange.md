## 614. Mounting Flange

- id: `mounting-flange`
- 主题: `t6`

### 你可能会说

> Flange motors hang from their flange face — which dimensions on it are critical, and what extra does vertical mounting load onto it?

### 是什么
A mounting flange is the disc-shaped face grown on the end bell: its spigot rim centers into the mating housing and its bolt circle carries the load — all of a flange motor's mounting accuracy rests on the spigot and the face.

### 别名
Flange plate、Mounting flange face、FF/FT flange、Rabbet mounting face

### 正文分点
#### Division of the two features
Spigot rim: the short cylinder at the flange's outer edge, inserting into the mating housing's recess for centering — radial position answers to it (fit choice in [[spigot-fit-frame-end-bell|Spigot Fit]]). Face: the plane touching the mating housing, carrying overturning moment and weight — its flatness and perpendicularity to the axis decide the tilt after assembly (geometry in [[geometric-tolerance-datums|Geometric Tolerances and Datums]]). The order is fixed: spigot centers, face fixes tilt.

#### Division of labour with the end bell
A flange is not a separate part: it normally grows on the end bell (a flanged end bell). The bell caps the frame end and holds the bearing outer ring; the flange fixes the whole machine to the mating housing or foundation — one faces inward, the other outward. Making them one casting keeps the mounting spigot, the mounting face and the bearing chamber machined in one setup, so the datums are shared and coaxiality is easy to hold. Split it into two parts bolted together and you add a joint face plus a layer of coaxiality and perpendicularity error; small and medium motors do not do this. Only large frames or special interfaces use a separate flange plate. Reading a "flange motor" drawing, first treat the flange as part of the end bell, then check spigot, face and chamber separately.

#### FF/FT and the flange number (L3)
The flange number codes the bolt-hole pitch-circle diameter — not the spigot diameter. Take FF130: pitch circle φ130, centering spigot φ110, flange OD φ160, 4×φ9 through holes; the same-number FT130 replaces the holes with 4×M8 tapped holes. FF takes bolts from the flange's outside with nuts/threads on the housing side; FT taps the flange itself and takes bolts from the housing side. Dimension tables in GB/T 4772.1-1999 (identical to IEC 72-1:1991); catalogs pair "FF/FT + three digits" with the frame number.

#### Key dimensions and fits (L3)
Spigot fits are commonly H8/f7 (drawings and technical agreements rule): at φ130, H8 is +0.063/0 and f7 is −0.043/−0.083, clearance 0.043–0.146 mm (computed from the GB/T 1800.2-2020 tables). The clearance lets the machine go together and grow with heat, but centering rides on the minimum side: too much clearance and the bolts alone fight for alignment, bending the flange in service.
Face flatness and spigot circular runout to the axis: when not called out, use the general tolerances of GB/T 1184-1996; demanding pump flanges call them out, and spigot radial runout is rechecked with a dial gauge after assembly.
Bolt preload: M8 class 8.8, dry friction, about 20–25 N·m (typical values; the maker's assembly spec rules), tightened diagonally in 2–3 passes; thread engagement at least one bolt diameter. Under-preload is the common disease of flanged joints, not under-size.

#### The vertical bill (L3)
In vertical mounting the machine weight, rotor weight and the driven part's axial thrust all pass through the face and bolts. Example: a 100 kg machine (≈1 kN) with its centre of gravity 250 mm from the face gives a static bending moment of about 250 N·m (calculated value) that bolt preload must hold as face contact — once one side separates, the bolts see alternating load and loosening/cracking follows. If the driven part adds axial thrust, select the bearings for it (see [[horizontal-vs-vertical-mounting|Horizontal vs Vertical Mounting]] and [[bearing-and-shaft-system|Bearings and Shaft System]]); large vertical frames size flange thickness and ribs for the duty.

#### Failures and field criteria
Spigot nicks: mounted bell runs tilted, vibration climbs; on teardown check whether the spigot contact print is circumferentially even.
Uneven face: shimming paper is a stopgap; the root is flatness — check the mating face with a 0.05 mm feeler during assembly (limits follow the drawing).
Bolt loosening: vibration and loosening feed each other; a re-torque below spec judges it loose — re-tighten diagonally and recheck face contact.
Flange cracks: mostly start at bolt-hole edges, from alternating load after lost preload or from impact overload. Machine vibration acceptance per GB/T 10068-2020.

Boundary: this card covers only the flange's two critical features, FF/FT codes, key fits and vertical loading; spigot tiers belong to [[spigot-fit-frame-end-bell]], geometric tolerances to [[geometric-tolerance-datums]], and arrangement codes to [[mounting-arrangement-codes]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flange mounting axial section (cut along the axis): the flange plate at left with its spigot rim inserted into the housing recess, the mating housing at right, and a bolt running through both; hatched areas are solid material, blanks are bores and clearances, green strips are exaggerated radial clearance, the orange lines are face contact, the dash-dot line is the axis">
  <defs>
    <pattern id="hatch-614a" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-614b" width="5" height="5" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <line x1="148" y1="112" x2="218" y2="112" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="6 3 2 3"/>
  <g stroke="var(--text-2)" stroke-width="2.2" fill="url(#hatch-614a)">
    <rect x="160" y="32" width="16" height="60"/>
    <rect x="160" y="132" width="16" height="60"/>
    <rect x="176" y="58.5" width="8" height="13.5"/>
    <rect x="176" y="152" width="8" height="13.5"/>
  </g>
  <g stroke="var(--text-2)" stroke-width="2.2" fill="url(#hatch-614b)">
    <rect x="176" y="24" width="8" height="33"/>
    <rect x="176" y="167" width="8" height="33"/>
    <rect x="184" y="24" width="22" height="48"/>
    <rect x="184" y="152" width="22" height="48"/>
  </g>
  <rect x="176" y="57" width="8" height="1.5" fill="var(--green)" opacity="0.7"/>
  <rect x="176" y="165.5" width="8" height="1.5" fill="var(--green)" opacity="0.7"/>
  <line x1="176" y1="32" x2="176" y2="57" stroke="var(--orange)" stroke-width="2.2"/>
  <line x1="176" y1="167" x2="176" y2="192" stroke="var(--orange)" stroke-width="2.2"/>
  <g stroke="var(--text-2)" stroke-width="2" fill="var(--surface)">
    <rect x="150" y="43" width="10" height="8"/>
    <rect x="160" y="45" width="46" height="4"/>
    <rect x="206" y="42" width="9" height="10"/>
    <rect x="150" y="173" width="10" height="8"/>
    <rect x="160" y="175" width="46" height="4"/>
    <rect x="206" y="172" width="9" height="10"/>
  </g>
  <g font-size="13" fill="var(--text-2)">
    <text x="260" y="14">Bolt</text>
    <line x1="260" y1="16" x2="212" y2="46" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="260" y="44">Housing</text>
    <line x1="260" y1="44" x2="196" y2="40" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="260" y="68">Spigot</text>
    <line x1="260" y1="68" x2="180" y2="66" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="260" y="200">Face contact</text>
    <line x1="260" y1="196" x2="176" y2="186" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
  <text x="20" y="221" font-size="12" fill="var(--text-3)">Section: spigot centers, face bears, bolts carry</text>
</svg>
```

### 一句话
Spigot centers, face carries the load — the flange hangs the motor.

### 使用场景
**什么时候用**
- Flange motor selection and FF/FT number checks (the number is the pitch circle)
- Installation planning for vertical pump sets: compute the face bending moment first
- Checking spigot fit tiers (GB/T 1800.2) and face general tolerances (GB/T 1184)
- Hunting tilt and vibration after flange installation

**什么时候不用**
- Spigot tolerances — the spigot-fit card
- Vertical thrust bearing choice — the bearing-and-shaft card
- Arrangement codes — the codes card

### 主线位置
当前: 3
标题: 拆解部件
说明: The second mounting form: the flange's centering and carrying

1. Name the two features —— spigot centers, face carries
2. Learn the codes —— the number is the pitch circle; FF through holes / FT tapped
3. Fix the numbers —— H8/f7 clearance, M8 preload 20–25 N·m
4. Keep the vertical bill —— weight plus thrust on the face
5. Hold the discipline —— inspect spigot and face first, criteria included

### 容易混淆
- vs **Feet mounting**：feet take shear, flanges take bending plus compression — different load paths, different foundation design.
- vs **End bell**：the flange is usually part of the end bell (a flanged end bell); some machines use separate flange bases — on most motors they are one.
- vs **Spigot fit**：the flange spigot and the frame spigot are two applications of one fit system — same principle, different spots.

### 选择题
A vertical flange motor's vibration grows over months; several flange bolts are found loose. The soundest inference?
- A. Initial torque insufficient or wrong tightening order; vibration and loosening amplify each other
- B. Substandard flange material
- C. Wrong spigot diameter
- D. Undersized motor
答案: A
解析: Loosening and vibration feed each other in a flanged joint: low initial torque or bad sequence lets fretting eat the preload, and vibration climbs — re-torque to spec in a cross pattern is the standard fix.

### 接下来学什么
- [[mounting-arrangement-codes]] —— the flange's place in the codes
- [[horizontal-vs-vertical-mounting]] —— vertical's bearing and seal effects

### 来源
- IEC 60072-1:1991 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080, International Electrotechnical Commission, 1991
- GB/T 1800.2-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 2: Standard Tolerance Classes and Limit Deviations for Holes and Shafts, Standardization Administration of China, 2020
- GB/T 1184-1996 Geometrical Tolerancing — Unindicated Tolerance Values, State Bureau of Technical Supervision, 1996
- GB/T 275-2015 Rolling Bearings — Fits, Standardization Administration of China, 2015
- GB/T 10068-2020 Mechanical Vibration of Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits, State Administration for Market Regulation, 2020
- GB/T 4772.1-1999 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080, Standardization Administration of China, 1999
