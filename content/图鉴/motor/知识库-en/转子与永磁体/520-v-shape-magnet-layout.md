## 520. V-Shape Magnet Layout

- id: `v-shape-magnet-layout`
- 主题: `t5`

### 你可能会说

> Automotive rotors mostly show V-shaped magnet slots — why not just lay magnets in straight bars? What does the V actually earn?

### 是什么
A V-shaped layout angles two magnet blocks per pole into a V, funneling flux toward the pole center before it fires at the gap — versus straight bars it concentrates flux, raises gap density, and pairs with multi-layer arrangements to further cut harmonics; the price is leakage and complexity.

### 别名
V-shaped flux path、V arrangement、Chevron magnet layout、Two-layer magnet placement

### 正文分点
#### Bars versus V: what each looks like
Both are drawn on a cross-section cut perpendicular to the shaft axis. Straight bars: one parallel block per pole, a flat rectangular slot, the magnet's north face aimed straight at the gap; flux leaves that face perpendicular, half heading for the pole center and half toward the inter-pole region, so the gap density runs flat along the pole arc and decays slowly at the edges — the density is spread over a wide arc. V-form: two blocks per pole in two angled rectangular slots, their north faces meeting at a V whose apex points toward the rotor center; flux slides along the slot walls to the pole center, then fires concentrated at the gap. The "funnel effect" jams flux that was spread over the pole arc into one central band, so peak density rises and the waveform fills out, but density falls steeply on either side of the pole center.
Start from two numbers: pole pitch τ = πD/2p and pole arc ≈ pole-arc factor × τ. For a 160 mm rotor, 8 poles and a pole-arc factor of 0.75, τ = π×160/8 ≈ 62.8 mm and the pole arc is about 47 mm (calculated). A single bar has to cover nearly 47 mm of arc; the V splits that between two blocks and squeezes the flux into the center, so each block can be narrower and the slot area smaller for the same pole — that is how the V uses less magnet slot for one pole.

#### What the V earns
Three gains: for the same magnet mass, higher pole-center density (the leakage path is longer and the funneling adds on; typical design comparisons show 10%–20% higher peak density, varying with magnet thickness, angle and bridge width — design experience, not a standard figure); the opening angle is tunable, so the magnetic circuit has more freedom; and it naturally extends to two layers per pole (double-layer further shapes the gap field and lowers harmonics). Automotive cares about power density and NVH (noise, vibration and harshness — how loud and how shaky it runs) at once, so all three hit.
The angle is the knob behind all three: narrow the V and the blocks stand more upright, flux funnels harder and peak density rises, but the angled magnet faces grow longer, the slot area grows and the iron at the V apex thins; open the V toward straight bars and the gains fall back. Practice commonly lands at 90°–120° (typical design values, varying with pole count, layer count and the magnet width-to-thickness ratio); narrow Vs lean dense, wide Vs lean smooth and manufacturable.

#### Where the V loses
Leakage concentrates near the V's inner angle: the two magnets' facing sides carry N against S, so flux can close through the iron at the apex without ever crossing the gap, and that iron is easily driven into saturation by flux from both sides — raising reluctance and leakage further. Barriers must cut that shortcut and bridges must tie the punching back together (see [[flux-barriers-and-bridges|Flux Barriers and Bridges]]).
Put a magnitude on the leakage: a flux bridge 1.0 mm wide with a 60 mm stack gives a section of 60 mm²; taking silicon steel saturation at 1.8 T, one bridge can carry about 1.8×60×10⁻⁶ ≈ 0.11 mWb (estimate). With one bridge on each side of a pole that is about 0.2 mWb; if the gap flux per pole is in the 2–3 mWb range, bridge leakage alone is 7%–10% — which is why every extra 0.1 mm of bridge width forces the magnetics to be re-checked.
Other costs: the slot shape is complex and the die expensive (a V slot needs extra angled walls and fillets over a bar slot, adding stations and rework difficulty); magnets must be cut into angled blocks, so cutting and grinding time and scrap rise; multi-layer pushes complexity further — layer count is a double-edged sword of performance versus cost.

#### Key dimensions and angles (L3)
- V angle: commonly 90°–120° (typical design values); a narrower V funnels harder but enlarges leakage and slot area and thins the iron at the apex.
- Magnet thickness: 3–5 mm is common on automotive drives (typical values, set by grade and circuit); one step thicker buys demagnetization margin and costs magnet material and slot depth.
- Air gap: 0.6–0.9 mm is common on passenger-car drives (typical values); a smaller gap raises density but tightens the tolerance budget for machining, bearing play and one-sided pull.
- Bridge width: commonly 1–2 mm (typical values, squeezed between the minimum blanking web and centrifugal strength).
- Slot-to-magnet clearance: commonly 0.05–0.15 mm per side (typical assembly values); the fit code follows GB/T 1800.1-2020 "Geometrical product specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits". Too much clearance and the magnet rattles in the slot and wears its coating; too little and it will not go in or cracks under pressing.
- Lamination material: per GB/T 2521.1-2016 "Cold-rolled electrical steel delivered in the fully-processed state — Part 1: Grain non-oriented steel strip (sheet)", the 0.35 mm and 0.50 mm nominal thicknesses are the most used; thin sheet cuts core loss and raises stack factor but is more sensitive to burr and stack stiffness.
- Magnet grade and temperature: chosen per GB/T 13560-2017 "Sintered neodymium iron boron permanent magnets" (seven intrinsic-coercivity classes N/M/H/SH/UH/EH/TH, then graded by maximum energy product); rotor-side working temperature eats directly into the magnet's operating point, and temperature-rise limits follow GB/T 755-2025 "Rotating electrical machines — Rating and performance" (limits per the standard text).
- Geometrical tolerances: symmetry of the magnet slot about the axis may rely on the unspecified tolerances of GB/T 1184-1996 "Geometrical tolerances — Unspecified tolerances of form and position" (that standard does cover symmetry), but **slot-centre position is not in its list** and must be toleranced explicitly — leaving magnet-slot position to "unspecified tolerances" hands magnetic asymmetry straight to vibration.

#### Two layers or more: when to add a layer
A single-layer V has one pair of magnets per pole and one flux path; the gap waveform is shaped by the pole shoe and the bridges, which is enough and cheap. A double-layer V has two pairs per pole (an outer and an inner row), which adds a tunable bypass to the circuit: the outer row leans on gap density, the inner row on flux regulation and field weakening, and a barrier layer between them shapes the gap waveform closer to a sine, cutting harmonics and torque ripple. The price is doubled slot count, twice the bridges and barriers, two rows that must each be centred, and a longer tolerance chain through stacking and assembly.
More is not automatically better: each extra layer cuts away iron section, raising saturation risk, and beyond a third layer the marginal gain usually no longer pays for cost and saturation loss (a design judgement; confirm with FEA and prototypes). The harmonic argument can be computed: for 8 poles, 48 slots and a 50 Hz synchronous speed of 750 r/min, the fundamental cogging order is the least common multiple of slots and poles, LCM(48,8) = 48, i.e. 48×750/60 = 600 Hz (calculated) — the band that double layers and skewing mainly suppress.

#### Assembly sequence and dimension chains
Sequence: blank the laminations → deburr → stack (rivets, cleats or welding) → insert magnets (before stacking or as a full stack afterwards) → press or shrink-fit the shaft → turn the rim and shaft extension → balance → magnetize (before or after assembly, see [[magnetization-methods|Magnetization Methods]]).
Three dimension chains: (1) slot width versus magnet thickness (per-side clearance, which sets rattle and glue thickness); (2) V angle and the two slot centre angles (which decide whether flux really meets at the pole center — a small error turns into one-sided magnetic pull); (3) stack length and slot depth (which set the magnet's active area and the bridges' section). Miss any one and the symptom is never "that dimension is wrong" but vibration, noise or three-phase back-EMF imbalance.
Two assembly steps are easily skipped: fit magnets in 180° symmetric pairs (half first, then the opposite side) so a half-built rotor's magnetic pull does not distort the punching; and centre the angled block at the V apex before pressing — a 0.2 mm offset pushes it into the bridge root and cracks the bridge.

#### Common variants (typology)
- Single-layer V: one pair per pole, the most common and cheapest form for automotive auxiliaries and industrial servos.
- Double-layer V: two pairs per pole, best waveform and strongest field weakening, the main-drive mainstream; also the most expensive punching and assembly.
- Three or more layers: the most circuit freedom, with the worst saturation and cost pressure; seen in special high-speed, wide-speed-range designs.
- Wide V / narrow V: the two extremes of angle at the same layer count — narrow leans dense, wide leans smooth and manufacturable.
- Straight bars (the baseline): one parallel block per pole, simple, low leakage, cheap dies, flat density and waveform.
- U-shape and arc magnets: a U or arced slot with an arc-block magnet gives a smoother circuit and a thinner pole shoe, at the price of expensive magnet machining and difficult blanking.
- Tangential spoke: magnets stand radially and are magnetized tangentially, two magnets combining into one pole so gap density can exceed the magnet's own Br — a different technical route, not part of the V family.

#### Failure and field criteria
- Uneven gap and one-sided pull: V angle or slot-centre error, or poor shaft-press coaxiality, shows as low-frequency vibration rising with speed and one bearing running hot; vibration is assessed per GB/T 10068-2020 "Mechanical vibration of certain machines with shaft heights 56 mm and higher — measurement, evaluation and limits", noise per GB/T 10069.1-2006 "Measurement and limits of noise of rotating machines — Part 1: Measurement of noise of rotating machines" (limits per the standard text). Criterion: vibration velocity exceeds the standard or customer limit with peaks at once and twice running speed.
- Local overheating at the V apex: the iron there saturates and leakage concentrates, so temperature rises noticeably above the pole center and the magnet corners nearest the apex discolour and demagnetize first; the criterion is temperature rise beyond the GB/T 755-2025 limit, or blue-black magnet corners at teardown.
- Irreversible corner demagnetization: back EMF falls noticeably from the as-built value (say more than 5%; the actual criterion is set by the technical specification) while current rises at the same torque; the magnet surface looks normal, but Br and Hcj re-measured per GB/T 3217-2013 "Permanent magnet (hard magnetic) materials — Methods of measurement of magnetic properties" are below the grade minimum — the V apex and magnet corners fail first (mechanism in [[temperature-effects-on-magnets|Temperature Effects on Magnets]]).
- Cracking at the V apex: insufficient blanking fillets leave very little iron at the apex, so cracks start there under stacking or shaft pressing and grow in service; the criterion is a magnetic-particle or dye-penetrant indication at the apex fillet — the rotor is condemned, no weld repair.
- Double-layer magnet misalignment: the two rows sit off their relative position, showing as three-phase back-EMF imbalance and higher torque ripple, with the two rows' angled edges visibly not on one line at teardown.

#### How to use the standard clauses
GB/T 2521.1-2016 governs lamination material and nominal thickness; GB/T 13560-2017 governs magnet grades, magnetic properties and maximum service temperature; GB/T 3217-2013 governs how those properties are measured; GB/T 1800.1-2020 governs fit codes for slot-to-magnet and rotor bore-to-shaft; GB/T 1184-1996 governs unspecified geometrical tolerances (symmetry included, position not); GB/T 755-2025 governs temperature rise and rating; GB/T 10068-2020 and GB/T 10069.1-2006 govern vibration and noise measurement and evaluation. Match each to its own question when reviewing a drawing — judging bridge width against a temperature-rise standard, or expecting unspecified tolerances to cover magnet-slot position, is using the wrong clause.

Boundary: this card covers only the flux paths of the V versus bars, the angle and layer trade-offs, and the dimensions and failures they cause; barrier and bridge coordination belongs to [[flux-barriers-and-bridges]], the interior topology overall to [[interior-pm-rotor-structure]], and saturation and skew to [[rotor-saturation]] and [[rotor-skew-and-segmentation|Skew and Segmentation]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section comparison (cut perpendicular to the shaft axis, one pole shown on each of two rotors): left, straight bars — one parallel magnet spreads flux evenly, so gap density runs flat; right, V-form — two angled magnets funnel flux to the pole center before it fires at the gap; iron hatched, magnets orange, dashed circles for the air gap">
  <defs>
    <pattern id="h520" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" fill="var(--text-2)">
    <circle cx="110" cy="96" r="64" fill="none" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
    <circle cx="290" cy="96" r="64" fill="none" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
    <circle cx="110" cy="96" r="58" fill="url(#h520)" stroke="var(--text-2)" stroke-width="2.2"/>
    <circle cx="290" cy="96" r="58" fill="url(#h520)" stroke="var(--text-2)" stroke-width="2.2"/>
    <circle cx="110" cy="96" r="12" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <circle cx="290" cy="96" r="12" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="83" y="42" width="54" height="16" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="86" y="44.5" width="48" height="11" fill="var(--orange)"/>
    <g transform="rotate(-16 290 63)"><rect x="285" y="41" width="10" height="24" rx="2.5" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.5"/><rect x="286.4" y="43.5" width="7.2" height="19" rx="1.6" fill="var(--orange)"/></g>
    <g transform="rotate(16 290 63)"><rect x="285" y="41" width="10" height="24" rx="2.5" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.5"/><rect x="286.4" y="43.5" width="7.2" height="19" rx="1.6" fill="var(--orange)"/></g>
    <path d="M95 40 V34 M110 40 V34 M125 40 V34" fill="none" stroke="var(--brand)" stroke-width="1.6"/>
    <path d="M95 31.5 L92.4 37 L97.6 37 Z M110 31.5 L107.4 37 L112.6 37 Z M125 31.5 L122.4 37 L127.6 37 Z" fill="var(--brand)"/>
    <path d="M283 51 L288 38 M297 51 L292 38" fill="none" stroke="var(--brand)" stroke-width="1.6"/>
    <path d="M288 36 L285.2 41.4 L290.6 41.8 Z M292 36 L289.4 41.8 L294.8 41.4 Z" fill="var(--brand)"/>
    <path d="M290 44 V33" fill="none" stroke="var(--brand)" stroke-width="1.8"/>
    <path d="M290 31 L287.2 36.4 L292.8 36.4 Z" fill="var(--brand)"/>
    <text x="6" y="56">Magnet</text>
    <line x1="52" y1="58" x2="86" y2="50" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="4" y="152">Iron core</text>
    <line x1="70" y1="156" x2="78" y2="136" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="168" y="40">Air gap</text>
    <line x1="168" y1="43" x2="154" y2="52" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="64" y="176" fill="var(--text)">Straight bars</text>
    <text x="272" y="176" fill="var(--text)">V-form</text>
    <text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Cross-section: hatched iron, orange magnets, dashed gap</text>
  </g>
</svg>
```

### 一句话
Same magnet mass; the V funnels flux to the pole center.

### 使用场景
**什么时候用**
- Choosing a magnet layout form for a drive proposal
- Combining double-layer placement with harmonic suppression
- Comparing bars and V on leakage and tooling cost

**什么时候不用**
- Low-cost small-power schemes — bars are cheaper
- Barrier and bridge design — that card
- Surface-mounted servo proposals — layout is not their axis

### 主线位置
当前: 3
标题: 拆解部件
说明: The interior family's form choice: flux funnels traded against complexity

1. Name the forms —— bars run flat, V funnels
2. Keep the gains —— higher density, more freedom, two-layer ready
3. Keep the costs —— leakage, dies, machining
4. Learn the choice —— density, NVH and cost rule together

### 容易混淆
- vs **Straight bars**：bars are simple with less leakage; the V is denser but dearer — two forms of one family.
- vs **Two-layer placement**：layers count rows per pole; V shapes them — combinable (double-layer V is common).
- vs **Skewing**：skew twists along the axis against cogging; the V angles within the plane — axial versus radial-plane moves.

### 选择题
With identical magnet mass, the most direct electromagnetic gain of the V layout over bars is?
- A. More pole pairs
- B. Flux funnels to the pole center, raising and filling gap density
- C. A lighter rotor
- D. No more flux bridges needed
答案: B
解析: The V's angle slides flux to the pole center before it fires at the gap, lifting density and waveform fill; pole count and weight are unchanged and bridges are still required.

### 接下来学什么
- [[flux-barriers-and-bridges]] —— how barriers leash the V's leakage
- [[interior-pm-rotor-structure]] —— the interior framework overall

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets, State Administration for Market Regulation and Standardization Administration of China, 2017 (seven coercivity classes N/M/H/SH/UH/EH/TH, grades by maximum energy product, magnetic properties and maximum service temperature)
- GB/T 3217-2013 Permanent Magnet (Hard Magnetic) Materials — Methods of Measurement of Magnetic Properties, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2013 (measurement of Br, Hcb, Hcj, (BH)max)
- GB/T 2521.1-2016 Cold-rolled Electrical Steel Delivered in the Fully-processed State — Part 1: Grain Non-oriented Steel Strip (Sheet), General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2016 (nominal thickness series 0.35 mm, 0.50 mm, 0.65 mm)
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits, State Administration for Market Regulation and Standardization Administration of China, 2020
- GB/T 1184-1996 Geometrical Tolerances — Unspecified Tolerances of Form and Position, State Bureau of Technical Supervision, 1996
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025
- GB/T 10068-2020 Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits, State Administration for Market Regulation and Standardization Administration of China, 2020
- GB/T 10069.1-2006 Measurement and Limits of Noise of Rotating Machines — Part 1: Measurement of Noise of Rotating Machines, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2006
