## 810. Magnetic Particle Testing (MT)

- id: `magnetic-particle-testing`
- 主题: `t8`

### 你可能会说

> Where is the crack on this steel part? Magnetize it and dust it into view.

### 是什么
Magnetic Particle Testing magnetizes ferromagnetic material so surface flaws' leakage fields attract particles into view — ferromagnetic steel's fast screen for surface and near-surface cracks. Its two hard prerequisites are a ferromagnet and a magnetization direction: a non-magnetic material, or a flaw running parallel to the field lines, shows no indication.

### 别名
MT、Magnetic particle inspection、Mag particle、Fluorescent MT (the fluorescent-suspension variant)

### 正文分点
#### Principle
Once magnetized, a ferromagnet's surface or near-surface flaw (crack, inclusion) cuts the field lines, forming a "leakage field" at the flaw's ends — dust particles (dry powder or suspension) are held there, gathering into a visible "flaw image". "Leakage fields hold particles" is the whole physics: ferromagnets only (steel, iron, nickel, cobalt), surface and near-surface only (the leakage field decays within millimeters — deeper flaws are blind). "Magnetization direction" sets detection direction: circular magnetization finds longitudinal flaws, longitudinal finds transverse — "magnetize both ways" is procedure's basic demand.

Ferromagnetism comes from domains: small spontaneously magnetized regions turn under an applied field, so flux prefers the high-permeability ferromagnet. A flaw's permeability is far below the matrix, adding a "high-reluctance" stretch to the magnetic circuit; flux is forced around it, and what cannot pass spills from the surface as a leakage field. In a non-magnetic material magnetization barely disturbs the field distribution, so nothing can "leak" — that is the root of "ferromagnets only".

The leakage field decays fast with depth: an open surface crack is strongest, the 1–2 mm class below the surface still shows, deeper is essentially silent (typical magnitude). Counter-intuitively, the tighter the crack, the more completely it cuts the flux and the more concentrated the leakage — so a crack with faces nearly closed still shows well, while penetrant cannot enter it; that is the causal reason for the two methods' division of labor. Geometry matters too: the closer the field lines run to perpendicular to the flaw's long axis the better; at roughly 45° or shallower the leakage falls off quickly (indicative), so procedures demand two roughly orthogonal magnetization directions.

#### What it makes
Ferromagnetic steel's surface-crack screen: weld surface cracks (welded structures' routine — fillet weld faces), forging and machined parts' quench cracks (grinding cracks, quench cracks — heat-treated parts' metal check), crank and cam fatigue cracks (in-service), fasteners' and springs' crack screens. High sensitivity (micron-wide cracks visible — more sensitive than penetrant, because a "closed" crack still leaks field where no dye can enter). "Tight cracks go MT" is the key to its division from PT.

Materials come first, physically: ferritic, martensitic and pearlitic steels all work; austenitic stainless, aluminum, copper, titanium and most nickel alloys are non-magnetic and out; duplex and some precipitation-hardening stainless are weakly magnetic, so sensitivity must be discounted. Harder, more heavily alloyed steels tend to have lower permeability and need more magnetizing current.

On new-energy-vehicle parts: motor shafts' and gears' grinding and quench cracks, steering knuckles' and suspension forgings' folds and quench cracks, fasteners' and springs' volume screening (fluorescent particle lines), bearing rings' and rollers' cracks, and cast-iron brake discs' thermal cracks. Conversely, battery-pack aluminum housings and aluminum die castings are non-magnetic — MT is out; use PT or ET.

#### Demag and suspension management
Parts leave magnetized and must demagnetize (bearings holding chips — wear's killer; instruments disturbed) — demag is MT's standard tail; suspension (particles + carrier) concentration and contamination directly set sensitivity (concentration gauges checked regularly). Fluorescent particles (UV-lamp imaging — higher contrast, better fine-crack detection) are demanding parts' mainstream. "Demag + suspension care" are the trade's two detail gates.

Demagnetizing must leave the part fit for later steps: pass it through a progressively weakening, alternating field (AC coil with reversing decay is the usual route; DC-magnetized parts need DC reversing decay). Afterwards spot-check key surfaces with a gauss meter; residual field is typically held within the 0.3 mT class (indicative). Bearings and gearbox parts especially fear residual magnetism — holding chips means keeping abrasive particles on a friction surface.

The suspension is a particle-plus-carrier system; concentration and contamination are the hidden switch on sensitivity. Concentration is measured by settling (pear-shaped tube reads the settled volume): fluorescent suspensions typically 0.1–0.3 mL/100 mL, color-contrast suspensions 1.2–2.4 mL/100 mL class (typical magnitudes); too low misses small cracks, too high soils the background. Water-based carriers are environmentally friendly but need rust and freeze protection; oil-based carriers resist rust but are harder to dispose of. Oil, scale and lint produce false indications — held back by filtration, replacement and every-shift test-piece checks.

#### Typical defects
Misses: one-way magnetization (flaws parallel to the field leak nothing — orthogonal re-magnetizing), low current (under-magnetized), thick coatings (paint weakens the leakage field — grind or switch to PT). False calls: non-relevant displays (section changes, keyways, thread-root edges' normal leakage — geometry to recognize), magnetic writing (ghosts from touching strong magnets). Incomplete demag: residual field over limit (gauss-metered). Acceptance: "sensitivity blocks + indication interpretation" — standard blocks verified every shift, per procedure.

Indications fall into three families: linear (cracks, folds, seams), round (porosity, inclusions), and aligned or network (grinding cracks often a set of short parallel cracks). Interpretation first excludes non-relevant indications: section changes, hole edges, keyways and thread roots are excluded geometrically; then it asks what the flaw is — linear indications on load-bearing parts are near zero-tolerance. Grinding cracks usually run perpendicular to the grinding marks and appear in groups; quench cracks sit at sharp corners and where cooling was uneven; fatigue cracks run perpendicular to the principal stress, and in-service checks record their start and length. System-level criteria are just as hard: test pieces, suspension, UV lamp, equipment current and lifting force, personnel qualification — if any one is out, the whole batch's conclusion is void.

#### Magnetization methods and field directions
The magnetization method sets where the flux runs, hence which crack direction it finds. The usual kinds:
- Through-current: current passes through the part, flux circles the current — finds longitudinal cracks; current is set by diameter (see magnitudes below).
- Central conductor and coil: a conductor through, or a coil around, a hollow part gives circular or longitudinal flux — finds inner-wall longitudinal and transverse cracks; long parts are magnetized in sections.
- Yoke: an electromagnetic yoke straddles the surface for local magnetization — the workhorse for field welds and large parts; AC yokes have a minimum lifting-force demand (the 45 N class, indicative).

AC magnetization concentrates at the surface (skin effect) and is sharpest for surface cracks; DC or rectified magnetization penetrates deeper and reaches near-surface flaws. The continuous method (particles applied while magnetizing) is the most sensitive and the routine choice; the residual method suits high-coercivity materials and small volume parts.

#### Key parameters and typical magnitudes
Remember parameters as magnitudes and the process has a footing (the following are typical magnitudes or indicative; procedures, equipment calibration and acceptance standards govern):
- Tangential field strength: typically the 2–5 kA/m class at the surface; measured with a Hall probe — low misses, high soils the background.
- Magnetizing current: set by diameter and material, typically tens of amperes per millimeter of diameter class (indicative).
- Suspension concentration: fluorescent 0.1–0.3 mL/100 mL, color-contrast 1.2–2.4 mL/100 mL class.
- Lifting force: AC electromagnetic yoke typically 45 N, DC about 180 N class (indicative).
- Viewing: visible-light illumination typically not below 500 lx; fluorescent work pulls ambient light below 20 lx in a dark room, UV irradiance typically the 1000 µW/cm² class (indicative).

Field strength, particle size and contamination constrain each other: a strong field tolerates rough surfaces but soils the background; fine particles show smaller cracks but hate contamination — the process window is that trade-off.

#### Process window and steps
The chain is short, but every step has a trade-off:
- Surface prep: degrease, descale, remove oxide, dry; thick paint or plating must be ground or countered with contrast aid.
- Magnetize: pick direction and method by flaw orientation, at least two roughly orthogonal directions.
- Apply particles: wet (pour, spray) suits smooth surfaces and volume; dry (dusting) suits rough surfaces, hot parts and large parts.
- Interpret: during or immediately after magnetizing; visible method under ample white light, fluorescent in a dark room under UV, excluding non-relevant indications.
- Demag and post-treat: demagnetize as later steps require, wash and rust-protect after water-based inspection, record indications and evaluation.

What gets skipped most is surface prep and demag — the first buys misses, the second buys abrasive wear and instrument interference.

#### Boundary: what this card covers
This card covers MT of ferromagnetic surface and near-surface only: principle, magnetization and field strength, particles and suspension, interpretation and demag, system criteria. The five-method overview and selection belong to [[ndt-overview]]; non-ferromagnetic surface-opening flaws to [[penetrant-testing]]; conductive-surface and inline automation to [[eddy-current-testing]]; internal flaws to [[ultrasonic-testing]] and [[radiographic-testing]]; 3D sections to [[industrial-ct]]; final flaw identification to [[metallographic-analysis]]; tightness to [[leak-testing]]. The cracks it finds mostly come from upstream [[die-forging]], [[quenching]] and [[grinding]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="MT: the magnetized part's surface crack leaks field, particles in suspension gathering to reveal the flaw trace">
  <rect x="90" y="112" width="220" height="52" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="72" y="142" font-size="13" fill="var(--brand)">N</text>
  <text x="322" y="142" font-size="13" fill="var(--brand)">S</text>
  <path d="M96 100 q104 -34 208 0" fill="none" stroke="var(--gray-4)" stroke-width="1.4" stroke-dasharray="5 4"/>
  <path d="M200 112 v-16" stroke="var(--red)" stroke-width="2.4"/>
  <g fill="var(--red)" opacity="0.85">
    <circle cx="197" cy="106" r="2"/><circle cx="203" cy="104" r="2"/><circle cx="199" cy="99" r="2"/><circle cx="201" cy="94" r="2"/>
  </g>
  <path d="M156 82 q44 8 88 0" fill="none" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="3 3"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="60" y="188">Magnetize (long/circular)</text>
    <text font-size="12" x="208.6" y="92">Crack → field holds particles</text>
    <text font-size="12" x="240" y="196">Suspension sprayed</text>
    <text font-size="12" x="23.8" y="221.4">Ferromagnets only: even tight cracks show — MT's strength</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="272" y1="90" x2="212" y2="100"/>
    <line x1="264" y1="192" x2="230" y2="168"/>
  </g>
</svg>
```

### 一句话
Magnetized, the crack's leakage field "holds" particles into view — ferromagnetic steel's fast crack screen.

### 使用场景
**什么时候用**
- Ferromagnetic surface-crack screens: welds, forgings, heat-treated parts
- In-service crack re-checks (cranks, hooks, shafts)
- Tight cracks (penetrant cannot enter)
- Volume small parts' fast screens (dip tanks — fastener lines)
- Crack gates on motor shafts, gears and similar ferromagnetic load-bearing parts

**什么时候不用**
- Non-ferromagnets (austenitic stainless, aluminum, copper, titanium — PT or ET)
- Deep internal flaws (UT, RT)
- Thick coatings or parts that cannot be magnetized
- Flaws needing accurate depth measurement
- Powder-metallurgy parts (surface porosity gives many non-relevant indications)

### 主线位置
当前: 1
标题: MT flow
说明: Magnetize — dust — interpret — demagnetize

1. Surface prep —— clean and degrease; strip paint if needed
2. Magnetize —— circular + longitudinal, both directions
3. Apply particles —— suspension poured or dipped
4. Interpret —— flaw indications vs geometric ghosts
5. Demag and clean —— demagnetize, wash, record

### 容易混淆
- vs **Penetrant Testing**：magnetic vs capillary — MT rides leakage fields (ferromagnets only, tight cracks detectable, thin coatings tolerable); PT rides capillarity (any non-porous, openings required); "ferromagnetic tight cracks go MT, non-ferromagnetic goes PT". The difference is material domain and the opening demand.
- vs **Eddy Current**：particle displays vs EM signals — ET is contact-free and automatable (tube/rod/wire lines) and gauges coatings; MT is visual but manual (or semi-auto); volume inline goes ET, local fine searches go MT. The difference is automation level.
- vs **Magnetic Flux Leakage**：human eyes vs sensors — MFL scans with magnetic sensors automatically (tank floors, pipe in-service); MT reads by eye; "fine manual hunts go MT, automated sweeps go MFL". The difference is recording and automation.
- vs **Ultrasonic Testing**：surface leakage vs internal echoes — MT is surface/near-surface and ferromagnets only; UT probes the interior and measures depth, with a near-surface dead zone.

### 选择题
A quenched shaft is suspected of grinding cracks. Why MT rather than PT — the likeliest technical reason?
- A. MT is cheaper
- B. Grinding cracks are often "tight" (faces closed, openings minute) — dye cannot wick in, but MT's leakage field still shows them, at higher detection rates
- C. PT is toxic
- D. The shaft is ferromagnetic, so only MT is allowed
答案: B
解析: "Tight cracks" are MT's core edge over PT — closure does not silence a leakage field; ferromagnetic stock does suit MT but "only" is wrong (PT works too, just less sensitively) (D), penetrants are mostly low-toxicity and managed (C), and costs are similar (A).

### 接下来学什么
- [[penetrant-testing]] —— the non-ferromagnetic partner: PT
- [[eddy-current-testing]] —— the automated contrast: eddy current
- [[ndt-overview]] —— choosing among the five methods: NDT overview
- [[metallographic-analysis]] —— final identification of indications: metallography
