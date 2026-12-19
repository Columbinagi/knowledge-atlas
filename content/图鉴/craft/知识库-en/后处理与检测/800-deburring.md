## 800. Deburring

- id: `deburring`
- 主题: `t8`

### 你可能会说

> Nine of ten assembly jams are burrs — clean them first.

### 是什么

Deburring removes the excess metal burrs left on edges by cutting, stamping and casting — trivial-looking, yet the "last mile" of assembly, safety and appearance; nearly every machined part passes this gate.

It is both a family of methods (hand work through electrochemical) and an acceptance requirement: the line "deburr, break sharp edges" on a drawing means nothing checkable until it carries a burr-height limit, an edge radius and a cleanliness figure.

### 别名

Edge trimming、Burr removal、Finishing deburr、Chamfer-deburr (the compound operation)、Flash removal (casting and forging context)、Edge finishing

### 正文分点

#### 原理

A burr is metal "squeezed" out at the end of a cut (drill exits, blanking edges, milled walls, casting fins) — deburring removes it and brings the edge to its required condition. A family of methods: hand (files and scrapers — one-off flexible), mechanical (vibratory, tumbling, brush wheels), thermal (an explosive gas flash burning burrs off — complex internal cavities), electrochemical (dissolving — precise bores), high-pressure water, abrasive flow (media extruded through internal passages), robotic deburring (flexible spindles — automated lines). Choose by four: burr location, accessibility, volume, edge requirement.

Mechanically it comes from a timing mismatch — "plastic deformation first, fracture after": the layer to be cut bends before it breaks, leaving a root at the fracture. The tougher the material, the blunter the tool and the weaker the support at the exit, the taller and thicker the burr. That is why "generate less at the source" is usually cheaper than "clean it all off at the end"; and the action itself is of only two kinds — removal (cutting, ECM, thermal, water) and conversion (rolling and finishing that round the sharp corner).

#### Where burrs come from: three typical exits

The drill exit is the classic roll-over burr: as the drill point breaks through, the remaining material first yields into a "cap", is pushed and rolled by the point, then tears off, leaving a ring of burr — a backup plate under the exit, a lower feed and a corrected point geometry all press the burr down.

A blanked edge has four zones — rollover, shear (bright) band, fracture band, burr: too much clearance tears the material and leaves a tall burr, too little raises the shear force and chips the die edge; burr height keeps growing as the edge dulls, so it doubles as a die-life signal. Mill and turn exits, casting fins and die-casting flash are the other "born-with-it" burrs, removed by different means (grinding, chipping, blasting); AM parts add one more class — support remnants plus the stair-step edge.

Hence the first economic rule: ask first whether burrs can be generated less — change the exit path, support the exit, refurbish the die on schedule; that saves the labour and inspection of the whole downstream step.

#### Choosing a method: reach, volume and energy form

Start with reach: outer edges and hole mouths go to hand work, brushes and belts; large-part lines use robotic deburring (force-controlled floating spindle plus vision finding); small and medium parts in series go to vibratory finishing and tumbling — one barrel at a time, micrometer-scale removal, even rounding (see [[vibratory-finishing]]); cross-holes, deep holes and internal channels only admit abrasive flow (see [[abrasive-flow-machining]]).

Internal cavities can switch energy form: electrochemical deburring places a tool cathode at the burr and dissolves it — no contact, no cutting force, suited to hard stock and complex cavities, gated by electrolyte handling and masking; thermal deburring seals the part in a chamber charged with a hydrogen-oxygen mixture and ignites it — peak temperature in the 3000 °C range, action in tens of milliseconds (typical magnitudes) — thin, protruding burrs oxidize away first, which suits complex-cavity castings and manifolds, while thin walls, threads and heat-sensitive surfaces need a heat-effect review; high-pressure water deburring often merges with the wash line.

Then close with four questions: where is the burr (outer edge / hole mouth / cross-hole / cavity), can the tool reach it, what volume and cycle time, and does the edge need rounding or a sharp corner preserved — answer those and the method is basically settled.

#### Parameters and typical magnitudes

Acceptance commonly uses a "burr-height limit": precision parts tighten it to the tens-of-micrometers range (indicative, varying with part and agreement); edge breaking is often written "deburr 0.2–0.5 mm" or "round sharp edges R0.2–R0.5" (typical magnitudes, per drawing), and over-rounding eats the sealing face and the fit length.

Machine parameters only give a sense of magnitude: vibratory finishing around 15–30 Hz with millimetre-scale amplitude; abrasive flow extrusion pressure in the few-MPa range with cycles set by burr volume; electrochemical deburring with an inter-electrode gap in the sub-millimetre to one-millimetre range; brush wheels by speed and interference (all typical magnitudes). Acceptance has three rulers — geometry (burr height, edge radius, chamfer), surface (Ra and Rz assessed to a standard such as GB/T 1031-2009), and cleanliness (particle mass and size distribution to the ISO 16232 series and VDA 19.1; hydraulic fluid contamination expressed in ISO 4406 codes, e.g. 18/16/13, indicative). Specific values come from process validation and cannot be copied across parts.

#### What it makes

Edge-quality finishing: burrs on mating faces defeat sealing (sealed faces leak), moving parts' burrs fall off as debris (hydraulics' killer — manifold internal burrs are failure's prime suspect), safety edges (touchable sharpness — appliance and medical rules), cosmetic edges. Deep holes and cross-drillings' internal burrs are the hard part (abrasive flow and ECM's ground — "the hidden burr is the troublesome one"). Volume answers: vibratory by the barrel (small/medium parts), robot by the piece (large-part lines).

In new-energy vehicles it is a fixed step on several key parts: stamping burrs on motor laminations short the sheets and raise iron loss (commonly held within 0.05 mm, typical magnitude, per agreement); burrs at gear tooth ends and tips worsen mesh impact and noise; sealing faces, threaded hole mouths and cross oil galleries of die-cast e-drive housings, control-unit housings and thermal-management manifolds are deburred before washing, cleanliness and leak testing; battery-tray weld flash and AM internal channels pass the same gate.

#### The manifold lesson: internal burrs are the stealth killer

Hydraulics are extremely particle-sensitive (a few microns jams a spool) — if a manifold's internal cross-drilling burrs let go after assembly, the result is system failure or worse. So hydraulic deburring is a "key process": abrasive flow, ECM and high-pressure water combined + borescope inspection + cleanliness testing (particles weighed and counted). "Burrs are invisible but they bite" — cleanliness management is the hydraulic industry's core quality culture.

Manifolds are hard because of reach: the intersection burr hides deep in the cavity where files and brushes cannot go, and a shed particle lands right in the spool clearance (servo-valve clearance commonly a few micrometres, typical magnitude). Abrasive flow rounds the intersection, ECM dissolves it locally, high-pressure water flushes the residue — three steps, each owning a stretch; acceptance uses a borescope and [[cleanliness-testing]] to turn "invisible" into "measurable".

#### Drawing requirements: make the edge condition checkable

"Deburr" alone is not checkable: the drawing must state the allowed burr height, the edge radius, the chamfer size, which edges must stay sharp, the cleanliness class and the inspection method. ISO 13715:2017 supplies exactly this language for "edges of undefined shape" — marking the permitted burr, undercut or rounding beside the edge, turning an edge condition from words into a drawing dimension.

The other trap is "not noted does not mean allowed": the general-tolerance and geometric-tolerance systems do not cover burrs, so an unmarked edge is not permission to leave one; purchased parts need a technical agreement, a company standard or a sealed sample to fill the gap. Checkability also lands on instruments: burr height by microscope or profilometer, edge radius by radius gauge, cavities by borescope, cleanliness by an extraction bench — ask at the design stage "who deburrs this edge, and how is it checked".

#### Typical defects

Missed burrs: blind zones (deep in cross-drillings, cavity bottoms) — borescopes and cleanliness tests cover. Deburring into the part: over-aggressive hands or wrong robot paths (oversize). Secondary burrs: the process extruding new small burrs (abrasive-flow parameters off). Residual burr tips: vibratory time too short. "Cleanliness classes" (particle count and weight standards) are modern manufacturing's quantitative acceptance of deburring — above all in hydraulics, fuel and medical.

Over-rounding is the other class: a few extra seconds "to be clean" rounds sealing edges, gear tips and tool cutting edges — the sealing face narrows and leaks, mesh impact grows, the edge dulls. Embedded media, scratches, heat damage and hydrogen embrittlement (electrochemical and pickling steps on high-strength steel need an assessment and dehydrogenation) belong to the same defect family. Failure criteria are part-specific: burr height over limit, cleanliness over class, sealing-face leak, sticking or noise in a moving pair, poor coating adhesion, inter-lamination shorting on stampings — for borderline cases, write the measurement and rounding rules into the agreement first.

#### Boundary

This card covers deburring as a process family — formation mechanisms, method choice, parameter language and defect criteria; equipment parameters for abrasive flow and vibratory finishing belong to [[abrasive-flow-machining]] and [[vibratory-finishing]], cleanliness and leak acceptance to [[cleanliness-testing]] and [[leak-testing]], surface strengthening to [[shot-peening]] and [[burnishing]], and burr prevention at the source to the cutting and forming cards [[milling]], [[drilling]] and [[blanking]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Deburring: the part's edge burrs removed by brush wheel or abrasive, corners turned smooth">
  <rect x="80" y="100" width="180" height="70" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M260 100 l8 -6 5 8 7 -6 6 8 8 -5" fill="none" stroke="var(--red)" stroke-width="2.4"/>
  <circle cx="316" cy="92" r="26" fill="none" stroke="var(--brand)" stroke-width="3"/>
  <g stroke="var(--brand)" stroke-width="1.4" opacity="0.8">
    <path d="M294 76 l-6 -8 M306 70 l-4 -9 M322 70 l4 -9 M334 78 l8 -7 M340 92 l10 -4 M340 108 l10 4"/>
  </g>
  <path d="M296 100 q14 4 20 14" fill="none" stroke="var(--orange)" stroke-width="2" stroke-dasharray="4 3"/>
  <path d="M96 84 h40 M110 76 l13 8 -13 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="70" y="196">Part (edge burrs left)</text>
    <text font-size="12" x="292" y="140">Brush wheel</text>
    <text font-size="12" x="88" y="70">Deburr →</text>
    <text font-size="12" x="60" y="221.4">Burrs: assembly, safety and appearance's last mile</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="300" y1="134" x2="284" y2="112"/>
    <line x1="120" y1="76" x2="130" y2="86"/>
  </g>
</svg>
```

### 一句话
Unremoved burrs wreck assemblies — hand, mechanical and ECM each own a stretch, and internal burrs are the stealth killer.

### 使用场景
**什么时候用**
- Edge finishing of every machined part (drilled, punched, milled, cast)
- Hydraulic and pneumatic manifold cavities (abrasive flow + cleanliness)
- Safety- and appearance-sensitive edges (appliances, medical)
- Pre-assembly operations (sealed and mating faces)
- Motor laminations and gear tooth ends whose edges affect magnetics and meshing
- Internal channels of AM parts and edges after support removal

**什么时候不用**
- Sharp edges that ARE the design (cutting edges — tools) are the exception
- Functional burrs the design accepts (intentional)
- Edges already covered by a designed chamfer or radius — reworking only eats size
- In-body defects (cracks, porosity) — deburring cannot fix them; go to [[ndt-overview]]
- Edges already passivated or coated (reworking damages the surface)

### 主线位置
当前: 1
标题: Deburring flow
说明: Location and access pick the method; cleanliness picks the acceptance

1. Identify burrs —— mark locations and required grades
2. Choose the process —— hand/vibratory/flow/ECM per part
3. Remove —— execute; edges broken
4. Wash —— burr chips and media residue off
5. Cleanliness inspect —— borescope + particle testing accept

### 容易混淆
- vs **Chamfering**：compound vs standalone — a chamfer is a designed size (drawn on the print); deburring is a process requirement (removing excess); "chamfers are drawn, deburring is done". The difference is nature and acceptance basis.
- vs **Vibratory Finishing**：deburring is one of finishing's aims — vibratory finishing does deburr + round + polish together (small parts' combined finish); finishing is the means family, deburring the task. The difference is layer.
- vs **Shot Peening**：different aims — peening introduces compressive stress (a mechanical goal); deburring removes excess metal (a geometric goal); peening never deburrs. The difference is process purpose.
- vs **Cleaning**：different objects — deburring takes off metal still attached to the body (geometry changes); cleaning removes chips, oil and particles sitting on the surface (no geometry change). The difference is "what is removed".

### 选择题
After machining a hydraulic manifold, why run dedicated abrasive-flow deburring and cleanliness testing?
- A. To make it look nicer
- B. Manifold cross-drilling burrs let go as particles that jam spools — hydraulics is cleanliness-extreme, and internal burrs are the "unseen failure source"
- C. The manifold needs polishing
- D. Cleanliness is optional
答案: B
解析: A large share of hydraulic failures trace to contamination — internal burrs are the commonest particle source; abrasive flow cleans the cross-drillings' depths and cleanliness testing closes the loop; looks and polishing are irrelevant (A, C), and cleanliness is a hard requirement for hydraulics (D wrong).

### 接下来学什么
- [[shot-peening]] —— the post-processing family's mechanical tool: shot peening
- [[ndt-overview]] —— internal quality's gate: NDT
- [[abrasive-flow-machining]] —— the dedicated tool for internal-channel burrs
- [[vibratory-finishing]] —— the volume workhorse of deburring
- [[cleanliness-testing]] —— acceptance after deburring: particle cleanliness
- [[burnishing]] —— edge finishing by plastic deformation instead of cutting
