## 638. Surface Roughness and Machining

- id: `surface-roughness-machining`
- 主题: `t6`

### 你可能会说

> What do Ra1.6, Ra0.8 on a drawing mean? And what happens when a fit face is a little rougher than specified?

### 是什么
Ra is the arithmetic-mean roughness — the microscopic peak-valley height of a fit face; on interference faces it sets the effective interference, on sliding faces the wear, on seal faces the leakage — every micron counts. Left uncontrolled, a fit works on the roughness peaks alone no matter how tight the dimensional tolerance is drawn, and the joint behaves like its roughest local patch.

### 别名
Surface finish (dated)、Roughness grade、Micro-irregularity、Ra value

### 正文分点
#### Reading Ra and Rz
Ra is the arithmetic mean of the absolute profile deviations from the centerline over the sampling length lr (in μm); Rz is the sum of the largest profile peak height and largest profile valley depth in the same length. GB/T 3505-2009 defines both, and Table 5 of GB/T 1031-2009 gives the sampling-length series 0.08, 0.25, 0.8, 2.5, 8 and 25 mm — the common Ra0.1–2 μm band uses lr=0.8 mm, and the evaluation length ln is normally 5lr=4 mm. On the same surface Rz runs about 3–5 times Ra (typical conversion, varying with the machining texture), so a drawing that calls out Ra only is still asking for peak-to-valley heights several times larger — which is exactly why interference and sealing estimates work from Rz, not Ra.

#### Three pieces of information on the curve: height, spacing, direction
Ra and Rz answer only "how tall", not "how dense" or "which way": the mean width of profile elements RSm describes peak spacing, and the texture direction (turning helix, grinding cross-hatch) sets leak paths and lubricant flow. Seal faces are often limited in RSm and texture direction as well as Ra; a shaft journal with a passing Ra but a turning helix will still pump oil past a brand-new lip seal. That is why roughness reports usually carry Ra, Rz and RSm together.

#### Pairing with dimensional tolerance
Roughness is not an isolated number: pair it with the fit precision (empirical values, varying with handbook and process) — IT6–IT7 fit faces commonly Ra0.8–1.6 μm, IT8–IT9 1.6–3.2 μm, IT10–IT11 3.2–6.3 μm, and non-fit faces 6.3–12.5 μm. The reason: dimensional tolerance sets the nominal clearance or interference, while roughness sets the value after the peaks touch. An IT7 band of 25 μm filled with a dozen microns of peaks and valleys has its real fit character rewritten by the surface. Fit classification itself is in [[fit-tolerance-basics|Dimensional Tolerance and Fit Basics]].

#### Effective interference on a press fit (worked example)
For φ50 H7/k6, GB/T 1800.2-2020 gives a maximum interference of 0.018 mm (18 μm). If shaft and bore are both machined to Ra1.6, i.e. Rz about 6.3 μm, pressing flattens the peak tips and removes roughly the sum of the two Rz values, 12.6 μm (engineering estimate; the coefficient varies by handbook) — the 18 μm nominal interference leaves only about 5 μm effective, and joint strength drops sharply. Grind both faces to Ra0.4 (Rz about 1.6 μm) and only about 3.2 μm is lost, restoring roughly 15 μm effective. This is why interference faces commonly demand Ra0.8–1.6 and critical joints Ra0.4: roughness takes part in the interference budget.

#### Seal faces and sliding faces
The seal journal is the most roughness-sensitive spot on a motor: seal-maker catalogues typically ask Ra0.2–0.8 μm (Rz1.0–5.0), with a grinding or roller-burnished cross-hatch and never a turning helix; journal hardness is often specified at HRC30 or above (typical values, varying by seal maker). Bearing housing bores and shaft journals are typically recommended at Ra0.8–1.6 μm: too rough loses real contact and accelerates fretting, while too smooth adds cost with little gain in fit behaviour. On sliding faces the roughness valleys are initiation sites for wear debris and fatigue; when roughness is out of spec the first symptoms are temperature rise and noise, not a dimensional reject.

#### The machining ladder and its cost
Turning Ra6.3–3.2 → fine turning 1.6–0.8 → grinding 0.8–0.2 → lapping or roller burnishing 0.2–0.025 (magnitudes, varying with machine and process). Each step costs a tier more in hours and equipment: grinding adds a setup and a grinder, lapping often needs hand or dedicated work. Design trade-off: give the functional faces their grade — spigots, bearing chambers and seal seats at 0.8–1.6 or even 0.4 — and leave non-fit diameters and faces at 6.3–12.5, instead of machining the whole part to the top grade. Roller burnishing can bring Ra down to the 0.2 class in one pass and leave compressive residual stress, but it can mask cracks and porosity beneath the surface — use it cautiously on shafts under alternating load.

#### Drawing callout, inspection and assembly sequence
Drawings follow GB/T 131-2006: the material-removal symbol plus the Ra value, with texture direction, process or sampling length noted where needed; anything not noted follows the drawing's general requirements. Inspection uses a stylus roughness instrument, with the sampling length chosen from Table 5 of GB/T 1031-2009 and the traverse perpendicular to the texture; comparison blocks are for rough judgement only and are not acceptance evidence. In the assembly sequence, roughness inspection sits after cleaning and before pressing: wash the debris and oil out of the valleys first, then check for nicks, scratches and rust, and only then press — hard particles trapped in valleys plough scratches into the fit face during pressing, effectively magnifying local roughness by an order of magnitude.

#### Failure symptoms and field criteria
Slipped interference joint: the press force-displacement curve leaves its historical envelope with the peak more than about 20% below the mean (in-house process criterion), or relative rotation appears under torque; on teardown the fit face shows smears and bright marks, usually from excessive roughness or insufficient effective interference. Seal leak: an oil trace under the journal after 24 h standing, or oil pooling at the lip after running — check journal Ra and helix marks first, then lip wear. Bearing creep: the outer ring slowly rotates in the end-bell bore, leaving a bright ring and debris, usually from rough fit faces, insufficient real interference or a hot-state clearance. Fretting corrosion: red-brown powder (iron-oxide wear debris) on the fit face is the classic evidence, and once it starts the clearance only grows. Roughness is invisible, but these four symptoms speak for it.

Boundary: this card covers only reading Ra/Rz, the links to interference and sealing, the machining ladder and inspection; dimensional tolerances and fit classes belong to [[fit-tolerance-basics]], geometric tolerances and datums to [[geometric-tolerance-datums]], and process parameters to t7.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Surface roughness profile curve (schematic): a profile oscillating about the centerline, annotated with Ra mean height, Rz peak-to-valley height and one sampling length lr; the dashed line is the centerline">
  <line x1="70" y1="110" x2="352" y2="110" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="5 3"/>
  <path d="M70 110 L78 104 L86 116 L94 98 L102 112 L110 102 L118 118 L126 94 L134 108 L140 70 L146 96 L154 120 L162 100 L170 114 L178 102 L186 122 L194 96 L202 110 L210 104 L218 124 L226 100 L234 116 L242 106 L250 130 L258 108 L266 122 L270 150 L276 116 L284 104 L292 126 L300 98 L308 114 L316 106 L324 128 L332 100 L340 116 L348 108 L352 110" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <line x1="140" y1="70" x2="352" y2="70" stroke="var(--orange)" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="270" y1="150" x2="352" y2="150" stroke="var(--orange)" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="356" y1="70" x2="356" y2="150" stroke="var(--orange)" stroke-width="1.4"/>
  <path d="M352 70 L360 70 L356 76 Z M352 150 L360 150 L356 144 Z" fill="var(--orange)"/>
  <g stroke="var(--orange)" stroke-width="1.2">
    <line x1="90" y1="40" x2="90" y2="47"/>
    <line x1="210" y1="40" x2="210" y2="47"/>
    <line x1="90" y1="40" x2="210" y2="40"/>
  </g>
  <g font-size="13" fill="var(--text-2)">
    <text x="362" y="114">Rz</text>
    <text x="150" y="30" text-anchor="middle">lr sampling length</text>
    <text x="40" y="172">Ra mean height</text>
    <line x1="142" y1="168" x2="170" y2="114" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
  <text x="200" y="218" text-anchor="middle" font-size="12" fill="var(--text-3)">Dashed = centerline; Ra = mean height</text>
</svg>
```

### 一句话
Curve: Ra is the mean height, Rz the peak-to-valley height.

### 使用场景
**什么时候用**
- Drawing reviews checking fit-face roughness grades
- Debugging slipped press fits and leaking seal seats
- Setting pre-assembly surface inspection discipline

**什么时候不用**
- Dimensional tolerances themselves — the fit-basics card
- Geometric tolerances — the GD&T card
- Machining parameters — process manuals

### 主线位置
当前: 3
标题: 拆解部件
说明: The microscopic face of fit quality: Ra grades, machining ladder, field criteria

1. Learn to read Ra —— mean profile height, smaller is smoother
2. Keep the couplings —— interference eaten, seals leaking, slides wearing
3. Know the ladder —— turn, fine turn, grind, lap
4. Hold the discipline —— fit faces inspected for nicks

### 容易混淆
- vs **Dimensional tolerance**：tolerance says "how big", roughness says "how smooth" — independent callouts that travel together.
- vs **Waviness**：waviness is larger-pitch macro undulation (affecting runout); Ra is micro peaks and valleys — different periods.
- vs **Surface treatment**：plating and oxidation change surface properties; roughness is geometric state — re-measure Ra after any treatment.

### 选择题
A press-fit connection slips after assembly with press force clearly below its historical level. The likely cause?
- A. Over-rough faces: flattened peaks ate the real interference
- B. Material too hard
- C. Pressing too fast
- D. Temperature too low
答案: A
解析: Flattened roughness peaks equal lost interference, so joint force falls — press-force monitoring is exactly the field tool that catches this.

### 接下来学什么
- [[fit-tolerance-basics]] —— the language of sizes and fits
- [[spigot-fit-frame-end-bell]] —— the spigot face's specific demands

### 来源
- GB/T 1031-2009 Geometrical Product Specifications (GPS) — Surface Texture: Profile Method — Surface Roughness Parameters and Their Values: Standardization Administration of China, 2009 (Ra definition, value series and sampling lengths)
- GB/T 131-2006 Geometrical Product Specifications (GPS) — Indication of Surface Texture in Technical Product Documentation: Standardization Administration of China, 2006 (roughness symbols on drawings)
- GB/T 3505-2009 Geometrical Product Specifications (GPS) — Surface Texture: Profile Method — Terms, Definitions and Surface Texture Parameters: Standardization Administration of China, 2009 (definitions of Ra, Rz and RSm)
- GB/T 1800.2-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 2: Tables of Standard Tolerance Classes and Limit Deviations for Holes and Shafts: State Administration for Market Regulation, Standardization Administration of China, 2020 (limit deviations and interference for φ50 H7/k6)
