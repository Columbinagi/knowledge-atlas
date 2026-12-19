## 138. Assembly Relationships

- id: `assembly-relationships`
- 主题: `t1`

### 你可能会说

> In drawing reviews the question keeps coming: "between the spigot, the bearing chamber and the axial location — which chain decides which?" The parts are familiar; the network needs one pass.

### 是什么
Assembly relationships tie the machine's inter-part fits into one network: radially the spigot chain and bearing chain set concentricity, axially the shaft shoulder, bearings and end bells form the location chain, and with interference fits and bolt preload they decide "whether the assembled machine has an even gap and healthy bearings" — get the network wrong and a machine built from perfect parts still shakes.

### 别名
Fit network、Assembly fit chains、Concentricity chains、Locating relationships

### 正文分点
#### The radial chain: spigots and bearing chambers
Frame spigot ↔ bell spigot sets the bell centerline; bell bearing chamber ↔ bearing outer ring sets the bearing centerline; bearing inner ring ↔ shaft sets the rotor centerline — three coaxial relations handed down one after another, and any single overrun de-centers the air gap. Put numbers on the outermost link: for a φ100 spigot fitted H7/h6, per GB/T 1800.1-2020 (GPS — ISO code system for linear size tolerances, Part 1: basis of tolerances, deviations and fits) IT7 in the 80–120 mm band is 35 μm and IT6 is 22 μm; with H's lower deviation at zero and h's upper deviation at zero the assembly clearance is 0–0.057 mm (calculated). Shift the whole bell by 0.05 mm and the 0.4–0.5 mm single-side air gap of a 132-frame 4-pole motor (typical, varying by manufacturer) becomes more than 10% uneven. An uneven gap creates unbalanced magnetic pull that drags the rotor toward the tight side: vibration and noise appear first, then the bearings are worked over by alternating load — the arithmetic behind "the radial chain is a hair off, the machine is a notch off".
The spigot's job is to centre, not to carry load: the bell is aligned by the spigot and clamped by bolts. A looser spigot fit (g6/h6) assembles easily but centres slightly worse; a tighter one (k6/js6) centres well but needs pressing to strip — the grade trade-off belongs to [[spigot-fit-frame-end-bell|Spigot Fit]]. The bearing chamber's job is to hold the outer ring: an H7 bore (φ80 = +0.030/0) for a 6208 deep-groove ball bearing (d40/D80/B18, boundary dimensions per GB/T 276-2013) must neither let the ring creep nor crush it; the fit direction belongs to [[bearing-fits-inner-outer|Bearing Fits]].

#### The axial chain: shoulder and bells
The shaft shoulder pushes one face of the bearing inner ring, the bell (or bearing cover) presses the opposite face of the outer ring, and the accumulated size between those locating faces sets the bearing's axial play. Take the 6208 at 18 mm wide (GB/T 276-2013): give a little on the shoulder-to-inner-ring-face size and a little on the outer-ring-face-to-bell-shoulder size, and the stack may eat the whole play (seized hot, bearing temperature climbing) or leave too much (rotor drifts axially, rubbing marks inside the bell). The axial direction is where the tolerance chain is most tangible: each size sits inside its own band, yet the assembly face can still be out. Worst-case arithmetic, thermal growth and shim control belong to [[tolerance-chain-axial-clearance|Axial Tolerance Chain]]; this card only gives its role in the whole-machine network — the radial chain is the nesting of "what sleeves what", the axial chain the order of "what pushes what", and the two are orthogonal, not substitutes.

#### Interference and bolts
Three interference joints each do one job: the stator core pressed into the frame bore carries the torque reaction — too little interference and the core creeps, too much and a thin frame bore yields plastically, making the gap worse; rotor cage bars self-lock through aluminium die-casting and magnets are held by interference or adhesive, with centrifugal force and thermal expansion the main loads (magnet retention belongs to [[magnet-retention-methods|Magnet Retention Methods]]); the shaft extension and coupling are centred by interference or a shrink disc and driven by a key — a φ38 extension takes a 10×8 parallel key (keyway section per GB/T 1095-2003, key per GB/T 1096-2003), and at that size the shaft groove is 5.0 mm deep, 13% of the 38 mm diameter, so the keyway is the shaft's weak section and must be checked on its own.
The bolt chain carries only contact and preload: the bell is guided by the spigot and clamped by 4–8 bolts. An M8 grade 8.8 bolt takes a preload torque of typically 20–25 N·m (typical assembly value estimated at friction coefficient 0.2; follow the process document); too little torque leaves the joint soft and the bell "breathes", too much warps a thin bell and tilts the bearing chamber axis. Thread tolerances follow GB/T 197-2018 General Purpose Metric Screw Threads — Tolerances, and untoleranced linear and angular sizes default to GB/T 1804-2000.

#### The dimension chain at a glance: how many links, which is most sensitive
The radial chain has three links (spigot fit, bearing-chamber fit, inner-ring fit); the axial chain has four (shoulder, inner-ring width, outer-ring width, bell shoulder or shim). In each the closing link is the quantity to guarantee: gap eccentricity for the radial chain, axial play for the axial chain. GB/T 1184-1996 Geometrical Tolerances for Features without Individual Tolerance Indications covers only straightness, flatness, perpendicularity, symmetry and circular run-out — coaxiality and position are not in it. So the coaxiality of the two frame spigots and of bell spigot to bearing chamber must be called out explicitly; "unindicated tolerance" cannot cover them, and this is the item drawing reviews most often miss.
On sensitivity, the radial chain's most sensitive link is the coaxiality of spigot and bearing chamber (it hands the bell's offset to the air gap almost 1:1); the axial chain's is the clearance from bell shoulder to outer-ring face (it sets play directly). How tolerances are allocated across these links belongs to [[tolerance-chain-design|Tolerance Chain Design]]; this card only provides the map of how many links exist and which one is most sensitive.

#### Why the network matters
Assembly relationships are the causal bridge from "design tolerances → assembly quality → running behavior", with three exits: gap eccentricity (radial stack, showing as vibration, noise, unbalanced magnetic pull and alternating bearing load, with vibration finally assessed per GB/T 10068-2020); axial seizure or drift (axial stack, showing as bearing temperature rise or bell rubbing); looseness (weak interference or preload, showing as core creep, poor bell contact, key and keyway impact). Conversely it explains why "every part passes, the machine fails": each part sits inside its own band, and the stack at the assembly face goes over — so the machine needs "assembly-level" requirements such as coaxiality, face run-out and gap unevenness, not just individual part sizes. The tolerance and fit deep dive (the three elements, ISO 286/GB/T 1800 reading) lives entirely in the t6 fit series.

#### Common variants (typology)
Machines solve "this network" in four layers, each with alternatives and therefore costs:
- Location method: spigot location (mainstream for small and medium horizontal motors, simple to machine, easy to strip); flange-spigot location (flange-mounted motors, spigot and flange face centre together, see [[mounting-flange|Mounting Flange]]); conical seat or adapter sleeve (large shafts, frequent stripping or zero-clearance needs — excellent centring but demanding machining and assembly); bolt-hole location only (low power, low precision, centred by bolt clearance, at the cost of poor coaxiality and a gap that drifts).
- Torque transmission: interference (core-to-frame, coupling-to-shaft; friction carries the torque, no keyway weakening, but hard to strip); key (shaft extension to coupling; reliable and removable, at the cost of a weakened shaft and added clearance); pin or set screw (small torque, location plus anti-rotation); die-cast self-locking (cast-aluminium rotor cage, formed in one piece).
- Axial arrangement: fixed at one end, floating at the other (the default — one end locates axially, the other lets thermal growth out, see [[bearing-and-shaft-system|Bearing and Shaft System]]); cross-located at both ends (vertical, thrust or axially stiff duties; the cost is precise control of preload and temperature rise, or the bearings seize).
- Mounting attitude: horizontal (weight through the feet, the axial chain mainly handles thermal growth); vertical (rotor weight bears on the thrust face and the axial chain carries self-weight plus axial load, see [[horizontal-vs-vertical-mounting|Horizontal vs Vertical Mounting]]).
Whatever the variant, the network is still two chains: radial decides "how concentric", axial decides "how much drift".

#### Key assembly steps and field criteria
The full assembly sequence and part-level breakdown belong to [[motor-exploded-view|Exploded View]]; here are only the steps that decide this network: clean spigots and bearing chambers → after pressing the stator, re-check bore and spigot run-out → fit one bell → insert the rotor → fit the other bell → tighten diagonally in stages → turn the shaft by hand → measure the air gap. Then judge:
- Uneven gap: measure 4 or 8 points around the circumference with an air-gap feeler gauge; a max-min difference above 10% of the mean gap is eccentricity (typical field criterion; a 132-frame 4-pole motor at 0.4–0.5 mm mean gap corresponds to a 0.04–0.05 mm spread). Check for spigot bruises and chamber wear first; do not add shims first.
- Axial drift: put a dial indicator on the shaft-extension face and push-pull by hand; drift beyond the design play limit means the axial chain is not clamped or the shim is wrong.
- Outer-ring creep: once chamber bore wear passes the upper deviation (φ80 H7 = +0.030 mm) the fit is lost; strip and look for sliding marks on the ring OD and the bore — scrap the bell.
- Loose core: insufficient press interference gives load-dependent noise and slipping torque transmission; stripping shows sliding marks on the press faces — more bolt torque cannot fix it.
- Poor bell contact: a 0.05 mm feeler entering between bell and frame spigot face means re-fitting is needed (typical assembly requirement).
- Vibration over limit: assembly-level error finally shows as vibration, assessed per GB/T 10068-2020; bearing faults surface first in the high-frequency band.

#### How to use the standard clauses
GB/T 1800.1-2020 supplies the language of tolerances, deviations and fits (H7/h6 come from it); GB/T 1184-1996 covers unindicated geometrical tolerances but not coaxiality — the most misused clause here; GB/T 1804-2000 covers unindicated linear and angular sizes; GB/T 1095-2003 and GB/T 1096-2003 cover keyways and keys (the shaft-extension torque link); GB/T 197-2018 covers thread tolerances (the bolted link); GB/T 276-2013 covers bearing boundary dimensions (6208's d40/D80/B18). In drawing review, match standards to the four links — radial, axial, interference, bolt — one at a time; never let one standard pay another link's bill.

Boundary: this card covers only how the radial and axial chains hand down through the whole-machine fit network, plus typology and field criteria; tolerance grades and ISO 286 / GB/T 1800 reading belong to [[fit-tolerance-basics|Fit and Tolerance Basics]] and t6, assembly steps and bolt torques to t7, reading gap eccentricity or bearing failure to t9, spigot grades to [[spigot-fit-frame-end-bell|Spigot Fit]], bearing-chamber fits to [[bearing-fits-inner-outer|Bearing Fits]], worst-case axial arithmetic to [[tolerance-chain-axial-clearance|Axial Tolerance Chain]], and the exploded view with part-level breakdown to [[motor-exploded-view|Exploded View]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Radial section (perpendicular to the shaft axis): five concentric layers from outside inward — frame, end bell, bearing outer ring with rolling elements, bearing inner ring, shaft; adjacent parts use opposing hatch directions or different spacing and the r72 and r40 boundaries are bold; five leaders each land on their own part, with centre lines through the middle.">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <defs>
    <pattern id="hFrame" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--gray-4)" stroke-width="0.9"/>
    </pattern>
    <pattern id="hBell" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(135)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="0.9"/>
    </pattern>
    <pattern id="hOuter" width="4" height="4" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="4" y2="0" stroke="var(--gray-4)" stroke-width="0.9"/>
    </pattern>
    <pattern id="hInner" width="4" height="4" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--gray-4)" stroke-width="0.9"/>
    </pattern>
    <pattern id="hShaft" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--gray-4)" stroke-width="0.9"/>
    </pattern>
  </defs>
  <circle cx="150" cy="108" r="88" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
  <circle cx="150" cy="108" r="88" fill="url(#hFrame)"/>
  <circle cx="150" cy="108" r="72" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/>
  <circle cx="150" cy="108" r="72" fill="url(#hBell)"/>
  <circle cx="150" cy="108" r="72" fill="none" stroke="var(--brand)" stroke-width="2.4"/>
  <circle cx="150" cy="108" r="40" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/>
  <circle cx="150" cy="108" r="40" fill="url(#hOuter)"/>
  <circle cx="150" cy="108" r="35" fill="var(--surface)" stroke="var(--border)" stroke-width="0.8"/>
  <circle cx="150" cy="108" r="40" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <circle cx="180" cy="108" r="4.5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="0.8"/>
  <circle cx="171.2" cy="129.2" r="4.5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="0.8"/>
  <circle cx="150" cy="138" r="4.5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="0.8"/>
  <circle cx="128.8" cy="129.2" r="4.5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="0.8"/>
  <circle cx="120" cy="108" r="4.5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="0.8"/>
  <circle cx="128.8" cy="86.8" r="4.5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="0.8"/>
  <circle cx="150" cy="78" r="4.5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="0.8"/>
  <circle cx="171.2" cy="86.8" r="4.5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="0.8"/>
  <circle cx="150" cy="108" r="25" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/>
  <circle cx="150" cy="108" r="25" fill="url(#hInner)"/>
  <circle cx="150" cy="108" r="20" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
  <circle cx="150" cy="108" r="20" fill="url(#hShaft)"/>
  <line x1="55" y1="108" x2="245" y2="108" stroke="var(--gray-5)" stroke-width="0.9" stroke-dasharray="10 3 3 3"/>
  <line x1="150" y1="14" x2="150" y2="202" stroke="var(--gray-5)" stroke-width="0.9" stroke-dasharray="10 3 3 3"/>
  <line x1="236" y1="34" x2="180" y2="34" stroke="var(--gray-5)" stroke-width="1"/>
  <line x1="236" y1="66" x2="194" y2="66" stroke="var(--gray-5)" stroke-width="1"/>
  <line x1="236" y1="102" x2="187" y2="102" stroke="var(--gray-5)" stroke-width="1"/>
  <line x1="236" y1="132" x2="173" y2="117" stroke="var(--gray-5)" stroke-width="1"/>
  <line x1="236" y1="164" x2="160" y2="120" stroke="var(--gray-5)" stroke-width="1"/>
  <text x="240" y="34" font-size="13" fill="var(--brand)">Frame spigot</text>
  <text x="240" y="66" font-size="13" fill="var(--text-2)">End bell</text>
  <text x="240" y="102" font-size="13" fill="var(--text-2)">Outer ring</text>
  <text x="240" y="132" font-size="13" fill="var(--text-2)">Inner ring</text>
  <text x="240" y="164" font-size="13" fill="var(--text-2)">Shaft</text>
  <text x="52" y="216" font-size="12" fill="var(--text-3)">Radial section: spigot → bell → rings → shaft</text>
  </g>
</svg>
```

### 一句话
Radial fits center the stack; axial clamps fix it in place.

### 使用场景
**什么时候用**
- Drawing reviews or assembly-process reviews, tracing how tolerance chains hand down
- Hunting assembly root causes: off-center gaps, axial drift, loose cores
- Building the whole-machine fit picture before entering the t6 fit series

**什么时候不用**
- Looking up specific grades and callout rules — start at [[fit-tolerance-basics|Fit and Tolerance Basics]]
- Computing assembly forces or preload torques — t6 and process documents carry those
- Single-part strength only — that is t8's mechanical check

### 主线位置
当前: 1
标题: Know the machine
说明: Closing machine card: the previous seven parts tie into a fit network, planting the master hook for t6

1. Thread the radial —— spigot, chamber, inner ring: three coaxial layers
2. Thread the axial —— shoulder, bearing, bell: location and play
3. Watch fixation —— interference for torque, bolts for stiffness
4. Hand to t6 —— how grades are chosen and called out, next topic

### 容易混淆
- vs **Fit tolerances (the numbers)**：this card covers "who fits whom and what it decides"; grades like H7/g6 and their selection criteria belong to the t6 fit cards.
- vs **Assembly process**：process sheets carry steps, tools and torques; assembly relationships are the design-and-inspection logic layer — understand the relations first.
- vs **Coupling alignment**：coupling alignment sets the axis between motor and load; this card covers coaxiality inside the machine — different scopes.

### 选择题
After assembly the rotor shows slight axial drift with occasional rubbing marks inside the end bell. Which chain should be checked first on the fit network?
- A. The radial spigot chain
- B. The axial location chain: accumulated clearance among shoulder, bearing and bell press plate
- C. The terminal box seal
- D. Cooling-fin spacing
答案: B
解析: Axial drift plus rubbing marks point straight at the axial location chain's clearance stack: the outer ring not pressed firmly or play left too large; the radial chain corresponds to gap eccentricity, a different symptom.

### 接下来学什么
- [[fit-tolerance-basics]] —— the first t6 fit card, starting from tolerance grades
- [[tolerance-chain-axial-clearance]] —— the axial chain's fight with bearing play in detail
- [[magnetic-field-basics]] —— structure side done; enter t2 electromagnetic basics for theory

### 来源
- GB/T 1800.1-2020《产品几何技术规范(GPS) 线性尺寸公差ISO代号体系 第1部分：公差、偏差和配合的基础》Geometrical Product Specifications (GPS) - ISO Code System for Tolerances on Linear Sizes - Part 1: Basis of Tolerances, Deviations and Fits: State Administration for Market Regulation and Standardization Administration of China, 2020
- IEC 60072-1:2022 Dimensions and output series for rotating electrical machines - Part 1: Frame numbers 56 to 400 and flange numbers 55 to 1080: International Electrotechnical Commission, 2022
- GB/T 1184-1996《形状和位置公差 未注公差值》Geometrical Tolerances for Features without Individual Tolerance Indications: State Bureau of Technical Supervision, 1996
- GB/T 1804-2000《一般公差 未注公差的线性和角度尺寸的公差》General Tolerances - Tolerances for Linear and Angular Dimensions without Individual Tolerance Indications: State Bureau of Quality and Technical Supervision, 2000
- GB/T 1095-2003《平键 键槽的剖面尺寸》Parallel Keys - Keyway Cross-Sections: General Administration of Quality Supervision, Inspection and Quarantine of the PRC, 2003
- GB/T 1096-2003《普通型 平键》Parallel Keys - Ordinary Type: General Administration of Quality Supervision, Inspection and Quarantine of the PRC, 2003
- GB/T 197-2018《普通螺纹 公差》General Purpose Metric Screw Threads - Tolerances: State Administration for Market Regulation and Standardization Administration of China, 2018
- GB/T 276-2013《滚动轴承 深沟球轴承 外形尺寸》Rolling Bearings - Deep Groove Ball Bearings - Boundary Dimensions: General Administration of Quality Supervision, Inspection and Quarantine of the PRC, 2013
- GB/T 10068-2020《轴中心高为 56 mm 及以上电机的机械振动 振动的测量、评定及限值》Mechanical Vibration of Rotating Electrical Machines with Shaft Heights 56 mm and Above - Measurement, Evaluation and Limits of Vibration: State Administration for Market Regulation and Standardization Administration of China, 2020
