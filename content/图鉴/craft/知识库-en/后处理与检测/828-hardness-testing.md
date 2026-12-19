## 828. Hardness Testing

- id: `hardness-testing`
- 主题: `t8`

### 你可能会说

> Did the heat treatment land? — dent it once and see.

### 是什么
Hardness Testing presses a specified indenter and force into the material, quantifying its resistance to plastic deformation by indentation size or depth — heat-treatment and surface-strengthening acceptance's common tongue, with Brinell, Rockwell and Vickers the three great scales.
What it measures is a local, relative resistance to plastic deformation, not strength itself: change the scale or the force and the reading changes, so a hardness value only means something with its scale symbol and test conditions attached — "60 HRC" and "600 HV" are not the same physical quantity, and conversion is only approximate.

### 别名
Hardness testing、Indentation hardness、Leeb hardness (the portable rebound variant)、Brinell hardness、Rockwell hardness、Vickers hardness

### 正文分点
#### Principle
Three families, one ancestry: Brinell presses a carbide ball making a large indent, hardness = load over the indent's curved area (HBW) — big indent, big sampling area, suiting inhomogeneous structures (cast iron, annealed parts); Rockwell presses a diamond cone or ball and reads the depth difference directly (HRC, HRB) — fast, small mark, instant read, hardened steel's everyday language; Vickers presses a tiny-load diamond pyramid (HV), the indent small enough to sit on a case's cross-section — dotted along the section it draws the hardness gradient, the way case depth and diffusion layers are quantified. Leeb (rebound) serves portable field checks. Each scale owns its zone; conversion tables are references only — acceptance follows the drawing's named scale.
The three scales do not measure the same physical quantity: Brinell is load divided by the indentation's spherical-cap area, its diameter measured under a reading microscope in two perpendicular directions and averaged; Rockwell reads a depth difference, each 0.002 mm of penetration being one Rockwell unit, so the reading is essentially a depth; Vickers is load divided by the squared diagonal, its indenter a diamond square pyramid with 136° between opposite faces. The four numbers are defined so differently that they cannot be interconverted — which is exactly why conversion tables are reference only.

#### Why it is heat treatment's common tongue
Hardness is "resistance to plastic deformation" — correlated with strength and wear resistance, yet measured in seconds, near-nondestructively: quench hardness right, temper band right, case deep enough, surface strengthening effective — one reading closes the loop on the line. Heat-treated parts almost always ship with a hardness spec; induction and laser hardening's "depth call" is a Vickers traverse finding the hardness knee; peening's and burnishing's acceptance count rising surface hardness in their evidence too. "Fast + micro-damaging + property-correlated" makes hardness the whole industry's settlement currency.
Underneath this common tongue sits an empirical correlation, not a physical identity: annealed and normalized carbon steel's tensile strength runs about 3.3–3.5 times its Brinell hardness (an empirical rule that holds only approximately for the same grade and the same structure). So hardness governs process consistency and screening, while design allowable values still come from tensile testing (see [[mechanical-testing]]).

#### Choosing the scale is choosing "where to look"
Test design's core is scale-force matching: whole uniform structure — Brinell (large indent averages); production quick checks — Rockwell (small mark); thin layers and gradients — Vickers at small load (the indent must sit inside the layer, or you measure the core); field large parts — Leeb (conversion-led). Indents are micro-damaging — precision and cosmetic faces take their dots in non-critical zones; thin walls fear the "anvil effect" (a soft backing falsifies readings); single points lie on inhomogeneous structures (average several).
Indent geometry and load must fit the object: the plastic zone around an indent is of the same order as the indent itself, so for a case-depth traverse the indent must be far smaller than the layer (an order of magnitude or more), or you read a mixed value of case plus core; thin sheets and walls need a rigid support underneath, since a soft backing yields a falsely low reading (the anvil effect); a cylindrical surface supports the indenter incompletely, giving low, scattered readings, so apply the standard's curvature correction or grind a small flat first.

#### Typical defects
Scattered readings: poor surface prep (scale, decarb not ground off) or indents too near edges and old ones (spacing rules). Systematic bias: wrong scale, force out of window, uncalibrated machine (check against standard blocks daily). Gradient misjudgment: Vickers load too heavy punching through a thin case, depth underestimated (depth calls convert force per standard). Conversion conflicts: cross-scale values disagree (material-state effects; arbitration re-tests on the drawing's scale). Abnormal hardness is often abnormal structure's signal — pair with metallography to locate the cause.
Separate soft spots from global bias: a locally low reading on one surface usually means insufficient quench agitation, a crowded furnace load blocking flow, surface decarburization, or a stable vapor blanket; under-tempering shifts everything high and over-tempering low, and the structure may look normal in both cases — only the hardness distribution catches it. Conversion conflicts are common too: test one part as HRC and as HBW, push each through a conversion table, and a 5–10 point spread is no surprise; arbitration re-tests on the drawing's named scale.

#### Test Force and Indent Size
Each scale's "standard motion" is defined by the test-method standards; remembering the magnitudes is enough. Brinell: steel parts normally use a 10 mm carbide ball at 3000 kgf, the indent diameter should land between 0.24 and 0.6 of the ball diameter, and HBW follows 2F/(πD(D−√(D²−d²))) (F in kgf, D and d in mm). Rockwell: the C scale uses a 120° diamond cone at 150 kgf total force (including 10 kgf preload); the B scale a 1.588 mm steel ball at 100 kgf. Vickers: a 136° square pyramid, macro-Vickers forces from about 1 kgf to 100 kgf (the HV1, HV5, HV10 suffixes name the force), micro-Vickers down to the ten-gram range with diagonals only tens of micrometres long, so the test face must be polished. Leeb: HL is the rebound velocity over the impact velocity times 1000, affected by impact direction, specimen mass and roughness, and usable only against same-material reference blocks. The specific conditions follow current test-method standards and the technical agreement.

#### Case and Diffusion Depth: Reading the Gradient
Effective case depth is a distribution concept — the depth at which hardness falls from the surface value to an agreed limit: cut and polish a cross-section, dot a row of small-load Vickers indents inward at fixed spacing, and plot distance from surface against hardness. Three keys: cutting and polishing must avoid overheating (burn tempering makes the depth falsely shallow); the indent must be more than an order of magnitude smaller than the layer being measured; the first point at the surface must not sit right at the edge (it may be decarburized or oxidized). Limit values follow industry practice and the product agreement — carburized parts commonly use a fixed limiting hardness, induction-hardened parts a fraction of surface hardness, nitrided parts core hardness plus an increment; the same lot must share one limit, or depth numbers are not comparable. The report must state the method: HV0.5 or HV1, and which limit.

#### Calibration and Practice
Day-to-day control rests on standard hardness blocks: check every shift, or at least daily; re-check after changing an indenter or anvil, or after moving the machine; repeat 3–5 points at one location to see repeatability, and if scatter is large, inspect the test face, the indenter and specimen stability first rather than blaming the material.
Boundary: this card covers scale selection, force-to-indent matching, test-face and operating detail, gradient-based depth calls and their common misreadings; quantitative hardness-to-strength conversion and acceptance limits belong to the product's technical agreement and [[mechanical-testing]]; reading the structure around an indent belongs to [[metallographic-analysis]]; process parameters for carburizing, nitriding and induction hardening belong to [[carburizing]], [[nitriding]], [[induction-hardening]]; peening and burnishing surface strengthening belong to [[shot-peening]], [[burnishing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Hardness's three scales: Brinell's big ball, Rockwell's depth-reading cone, Vickers' small-load pyramid on case gradients">
  <g stroke="var(--gray-4)" stroke-width="1.4" fill="none">
    <rect x="52" y="66" width="84" height="110" rx="6"/>
    <line x1="166" y1="134" x2="234" y2="134" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="158" y="66" width="84" height="110" rx="6"/>
    <line x1="272" y1="134" x2="340" y2="134" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="264" y="66" width="84" height="110" rx="6"/>
  </g>
  <line x1="60" y1="134" x2="128" y2="134" stroke="var(--gray-4)" stroke-width="1.6"/>
  <circle cx="94" cy="114" r="14" fill="var(--brand)" opacity="0.85"/>
  <path d="M80 134 a14 8 0 0 0 28 0" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>
  <path d="M200 96 L200 134 M191 134 L200 112 L209 134" stroke="var(--brand)" stroke-width="2.6" fill="none"/>
  <path d="M192 134 a9 5 0 0 0 17 0" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>
  <path d="M306 100 l-9 34 h18 Z" fill="var(--brand)" opacity="0.85"/>
  <path d="M300 134 a7 4 0 0 0 13 0" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="66" y="54">Brinell HBW (ball)</text>
    <text font-size="12" x="176" y="40">Rockwell HRC (cone)</text>
    <text font-size="12" x="290" y="54">Vickers HV</text>
    <text font-size="12" x="60" y="196">Big indent · averages</text>
    <text font-size="12" x="184" y="182">Fast · small mark</text>
    <text font-size="12" x="286" y="196">Tiny · gradient</text>
    <text font-size="12" x="17.2" y="221.4">Tables are references: acceptance re-tests the named scale</text>
  </g>
</svg>
```

### 一句话
Brinell reads the face, Rockwell the depth, Vickers the gradient — pick the scale right and hardness speaks for every process; only with its scale and conditions attached is a reading comparable.

### 使用场景
**什么时候用**
- Heat-treated and Q&T parts' volume acceptance (every batch)
- Case-depth and diffusion-layer gradient calls
- Alloy sorting and incoming quick screens (field Leeb or Rockwell)
- Hardness-cap checks on weld joints and heat-affected zones (the industry practice against cold cracking)
- Before-and-after comparison for surface strengthening (peening, burnishing, induction hardening)

**什么时候不用**
- Finished cosmetic faces that cannot carry an indent (non-critical zones or eddy-current comparison)
- Critical parts' only strength evidence — tensile testing still backs it
- Macro scales on ultra-thin coatings (the indent punches through to the base)
- Ultra-thin walls or tiny parts with no room for support and an indent (switch to micro-Vickers or a non-destructive method)
- Explaining "why hardness is off" — hardness alone is not enough; add metallography and spectroscopy

### 主线位置
当前: 1
标题: Hardness flow
说明: Pick the scale, prep the face, read and judge

1. Pick the scale —— Brinell/Rockwell/Vickers/Leeb by material, layer and surface
2. Prep the face —— grind off scale and decarb; flat and clean
3. Calibrate —— standard blocks qualify the machine
4. Indent and read —— load per rule; measure the indent or read depth
5. Judge —— average several points; against drawing and standard

### 容易混淆
- vs **Tensile Testing**：indirect vs direct — hardness is indentation's indirect property (fast, micro-damaging, 100%-capable); tensile gives strength and ductility directly (true, destructive, coupon-grade); acceptance pairs "hardness 100% + tensile sampling". The difference is indicator nature and destructiveness.
- vs **Metallography**：number vs structure — hardness gives one number, metallography the structure; depth disputes and hardness anomalies run both (structure explains hardness). The difference is answering "how much" versus "why".
- vs **Eddy Current**：micro-damage vs none — eddy current sorts surface hardness states contactlessly (indirect, against reference blocks); indentation quantifies directly but leaves marks. The difference is damage and quantification grade.
- vs **Residual Stress Measurement**：plastic-deformation resistance vs internal stress state — hardness answers "how hard", residual stress answers "is the surface layer in compression or tension"; peening raises surface hardness slightly but residual compressive stress markedly, and the two often serve as one evidence chain in surface-strengthening acceptance, yet they are different physical quantities and cannot substitute for each other. The difference is material property versus stress state.

### 选择题
Why is an induction-hardened journal's case depth judged by a Vickers hardness traverse, not a single surface Rockwell reading?
- A. Rockwell cannot test hardened steel
- B. Case depth is defined as "the depth where hardness falls from surface value to the limit" — only a section dotted with Vickers yields the gradient curve; a surface point gives surface hardness only, never depth
- C. Vickers values are higher
- D. Rockwell's indent is too big to place
答案: B
解析: Case depth is a "distribution" concept, not a "point" concept — Vickers' small indents pack densely along the section, covering the gradient exactly; Rockwell handles hardened steel perfectly (A wrong), Vickers and Rockwell are merely different scales (C wrong), and Rockwell's marks are small anyway (D wrong).

### 接下来学什么
- [[metallographic-analysis]] —— the structural partner: metallography
- [[quenching]] —— the process it audits most: quenching
- [[mechanical-testing]] —— the vs-block's true owner: mechanical testing
- [[induction-hardening]] —— the main battleground for depth calls: induction hardening
- [[carburizing]] —— carburized case depth is quantified by the same gradient method
