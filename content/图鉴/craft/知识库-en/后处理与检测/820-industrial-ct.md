## 820. Industrial Computed Tomography (CT)

- id: `industrial-ct`
- 主题: `t8`

### 你可能会说

> The lattice's inner cavity is unreadable — CT rebuilds it in 3D.

### 是什么
Industrial CT transmits X-rays through the work from many angles, reconstructing a 3D voxel image — "seeing inside without cutting" at its ultimate, the ceiling of 3D flaw location and unreachable-cavity measurement.

What separates it from a plain X-ray plate is "solving equations": a radiograph shoots from one direction only and the depth folds into a single shadow; CT turns the work a full circle, takes a frame from hundreds of directions, then inverts them all back into 3D — so a flaw gains a measurable coordinate for "where, how big, what shape".

### 别名
Industrial computed tomography、Industrial CT、X-ray tomography (medical imaging's sibling at higher power)、XCT、industrial XCT

### 正文分点
#### Principle
The work mounts on a turntable between source and detector, rotating as the source fires and the detector catches — one transmission projection per angle; after a few hundred to a thousand frames, reconstruction algorithms invert them all into a 3D voxel dataset: every voxel carries a density value — a digital copy of the material's inside. With voxels in hand you slice layer by layer, render in 3D, section in any direction — flaw position, shape and volume all quantified. RT is its 2D ancestor: the film flattens the whole thickness into one projection, front and back flaws overlapping; CT "restores" the thickness direction.

The physical skeleton is a single equation: rays decay exponentially through the work, transmission depending on the attenuation coefficient integrated along the path, and that coefficient is set jointly by material density, atomic number and photon energy. A different angle is a different set of paths; each projection frame is the overlay of those integrals — from one angle the depth information is all flattened, which is exactly why RT is blind to cracks running parallel to the beam; CT makes the paths intersect, and only then does depth have a unique solution.

Reconstruction inverts the projection matrix into the voxel grid: the industrial mainstay is filtered back-projection (a ramp-like filter first, then geometric smearing back) and its circular cone-beam version; where compute allows, iterative reconstruction steadies noise and artifacts. Voxel grey is a mapping of the average attenuation inside that voxel, not density itself — not directly comparable across machines or parameter sets; calibrate grey and density before calling defects.

#### Where resolution comes from: focal spot, pixels and magnification
CT's "how fine can it see" is a chain: focal spot, magnification, detector pixels, voxel size and filtering — whichever link lags shows up on the voxel map.

Geometric magnification is the freedom industrial CT has over medical: the closer the work sits to the source, the larger its projection spreads on the detector, and the smaller the effective voxel folded back to the work — magnification runs roughly "source-to-detector distance ÷ source-to-work distance". The price is a field of view that shrinks with it: magnify the work beyond the detector and the edges go unscanned — hence "small parts high resolution, large parts large field". The focal spot is a patch, not a point; projection edges drag a penumbra: the bigger the spot and the higher the magnification, the wider the penumbra — so microfocus tubes pair with high magnification, while large-spot high-energy tubes see only large features. Detector pixels are the next layer: pixel pitch folded back to the work is what the voxel size is; pixel binning trades resolution for speed and signal-to-noise.

#### What it makes
3D flaw location and sizing: pores, inclusions, shrinkage and cracks' position, size, volume and density in one pass — not just "is there one" but "where, how big, how dense". Unreachable dimensions: lattice cavities, sealed channels, thin curved walls — where contact gauges never reach — CT measures non-contact in full field, compared against the model in color deviation maps. Assembly and foreign-object checks: is the inside assembled right, is anything extra there — sealed assemblies' and electronics' acceptance. Additive manufacturing is its growth story: prints' porosity, lack of fusion, trapped powder — cavities too complex for any other method; CT is the de facto standard.

On the new-energy-vehicle chain: cell electrode alignment (cathode-anode offset and electrode overhang), module and pack welds, cast housings' (motor shells, controller housings, mega-castings) shrinkage and gas pores, motor stator windings and core assembly — wherever "internal geometry sets performance and cutting the part destroys it", the job is CT's.

Two classes of machine live under the one name: inspection CT asks "is it there, where", aimed at seeing; metrology CT asks "how large is it", needing a precision turntable, temperature control and calibration phantoms before its numbers can talk to a CMM. Using inspection CT to report fit dimensions, or metrology CT to hunt pores, is using the wrong tool.

#### Capability bounded by penetration and resolution
Ray energy sets how thick it can shoot; focal spot and detector pixels set resolution — and the two naturally trade: big parts want high energy and big focal spots, resolution slides. So CT's smallest detectable flaw competes with part size: small parts resolve tens-of-micron pores, large parts only millimeters. Scanning is angle-by-angle capture plus reconstruction — seconds to hours a part: it is a "deep inspection", not a "sweep"; high-tempo full production is not its beat. Metal parts add beam-hardening artifacts to interpret; reconstruction and filtering need tailoring.

One more boundary is usually overlooked: contrast. Pores and cracks hold air, whose attenuation differs from metal a lot, so they show easily; "aluminum inclusions in aluminum", "tightly mated lack of fusion" and "closed cracks in the same material" may have their attenuation difference drowned in noise — failing to scan them out does not mean they are absent, only that contrast is not enough. The counter: more exposure and frame averaging for signal-to-noise, or in-situ loading to open the crack and re-scan, or switch to UT.

It is also lab equipment: shielding room, thermal stability, vibration isolation — on a line it can only be a dedicated in-line machine or a first-article sample check; radiation safety (zones, interlocks, dose monitoring, qualification) keeps it from being set down like a caliper.

#### How scanning parameters are set
Parameters are not a row of independent knobs but a triangle of trade-offs: tube voltage sets penetration — higher voltage shoots thicker, at worse low-energy contrast and hardening behaviour, so take just enough penetration instead of pushing voltage; tube current times exposure time (plus frame averaging) sets signal-to-noise — too few photons and small flaws sink into noise; focal spot and magnification set resolution — the smallest feature you must see decides the spot setting and the magnification; projection count sets angular sampling — too sparse and reconstruction shows radial streaks and geometric distortion, so a common practice keeps the projection count at the same order as the number of transverse voxels across the field of view (a rule of thumb); voxel size is the outcome of these trades — once resolution is satisfied, take the largest voxel for field of view and speed.

Before scanning, run dark-field / gain correction and turntable-axis geometric calibration; position the work so the rotation radius stays small and the work sits close to the source for magnification, stand slender parts upright to thin the penetration path, and use oblique-axis laminography to shorten the path through large flat parts. Re-scan suspect regions with a small high-resolution field of view rather than the whole part — far cheaper in time.

#### Typical defects
Artifacts: radial bright-dark streaks or rings on metal reconstructions — hardening and scatter; misread as flaws they wrong the part (re-check with different filters and corrections). Edge vignetting: resolution degrades at part edges, near-surface small flaws slipping by (keep edge conclusions conservative). Reconstruction distortion: turntable eccentricity or under-sampling, geometric warping spoiling measurements (verify with calibration phantoms). Over-reading: voxel images are high-contrast and seductive, but "looks like" is not "is" — suspect flaws get multi-plane re-checks. Data volume and interpretation time are engineering's standing costs.

Artifacts, finer: hardening artifacts are cupping (a darker centre) plus radial bright-dark bands; scatter artifacts fog the whole image and drop contrast; ring artifacts come from detector gain drift or bad pixels, and the ring centre is precisely the rotation axis; truncation artifacts appear when the work overflows the field of view — bright bands at the edge, edge dimensions unreliable; motion artifacts come from turntable run-out or a loose part, showing as double images and trails.

Three reading disciplines: re-check a suspect point across multi-planar reconstructions — a "dot" on one slice may be noise; fix window width/level and thresholds, because a different display setting changes the size, and the report must state the reading conditions; cut inspected parts open for metallography and build an anatomy cross-reference — that is how a detection rate turns from feel into criterion.

#### Boundary statement
This card covers only X-ray transmission industrial CT — the whole set of multi-angle projection, 3D reconstruction and sectional reading. 2D radiography and film reading belong to [[radiographic-testing]], internal planar flaws and in-service inspection to [[ultrasonic-testing]], contact dimensional metrology to [[cmm-measurement]], method selection at large to [[ndt-overview]], and anatomical cross-checking of CT readings to [[metallographic-analysis]]. Equipment procurement, medical CT and security CT are out of scope.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Industrial CT: source and detector rotate with the turntable collecting projections, reconstructing the work's interior in 3D voxels">
  <circle cx="120" cy="96" r="12" fill="var(--brand)" opacity="0.85"/>
  <rect x="196" y="76" width="58" height="58" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <ellipse cx="225" cy="105" rx="10" ry="7" fill="var(--red)" opacity="0.8"/>
  <rect x="288" y="72" width="16" height="66" rx="3" fill="var(--gray-4)" opacity="0.5"/>
  <g stroke="var(--orange)" stroke-width="1.3" opacity="0.8">
    <line x1="132" y1="88" x2="288" y2="90"/><line x1="132" y1="104" x2="288" y2="104"/><line x1="132" y1="120" x2="288" y2="120"/>
  </g>
  <rect x="204" y="134" width="42" height="10" fill="var(--gray-4)" opacity="0.5"/>
  <path d="M234 148 A40 40 0 0 1 190 148" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M190 148 l8 1 M190 148 l1 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g fill="none" stroke="var(--brand)" stroke-width="1.4">
    <rect x="330" y="80" width="40" height="40" rx="3"/>
    <path d="M330 93 h40 M330 106 h40 M343 80 v40 M356 80 v40"/>
  </g>
  <g fill="var(--red)" opacity="0.85"><rect x="343" y="93" width="13" height="13"/></g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="66" y="70">Ray source</text>
    <text font-size="12" x="296" y="52">Detector</text>
    <text font-size="12" x="188" y="170">Turntable (rotates)</text>
    <text font-size="12" x="320" y="140">Voxels</text>
    <text font-size="12" x="56.8" y="221.4">Deep inspection, not sweeping — energy vs resolution</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="336" y1="128" x2="322" y2="138"/>
  </g>
</svg>
```

### 一句话
The rays circle once and algorithms build the voxels — where flaws are and how big, in one image, uncut.

### 使用场景
**什么时候用**
- Additive parts' internal pores and lack of fusion (SLM/EBM standard)
- Complex-cavity flaw location: castings, moldings, sealed channels, lattices
- First-article 3D dimension checks and unreachable-cavity measurement
- Assembled and foreign-object checks unopened
- Power-battery electrode alignment and module weld checks
- Die-cast and mega-cast housing sampling for internal shrinkage and gas pores

**什么时候不用**
- High-tempo line full inspection — film and UT are far faster
- Surface-opening flaws — penetrant and MT are cheaper and on-target
- Oversize parts at high resolution — the penetration-resolution bind is real
- Bulk first-pass screening — let UT and radiography pick the suspect batch, then CT only the suspects

### 主线位置
当前: 1
标题: Industrial CT flow
说明: Multi-angle transmission, 3D reconstruction, sectional reading

1. Mount —— work on the turntable, between source and detector
2. Scan —— one revolution gathers multi-angle projections
3. Reconstruct —— algorithms invert projections into voxels
4. Read —— slice layer by layer and render for flaws
5. Quantify —— flaw location and size, dimensional evidence out

### 容易混淆
- vs **Radiographic Testing**：2D vs 3D — RT is a single-angle projection, thickness flattened, fast and cheap for line inspection; CT rotates and rebuilds 3D, locating and sizing flaws but slow and dear. The difference is imaging dimension and cost-tempo.
- vs **Ultrasonic Testing**：sound vs rays — UT rides echoes, sensitive to planar flaws (cracks), portable in-service; CT images by penetration with full volumetric information, lab-bound. The difference is physical field and scene.
- vs **CMM Measurement**：contact vs contactless — CMM touches reachable surfaces at metrology-grade precision; CT measures cavities too, full-field non-contact, a tier coarser. The difference is reachability and precision tier.
- vs **Medical CT**：dose and precision point opposite ways — medical CT chases low dose and a whole body in tens of seconds; industrial CT raises energy and exposure for resolution, paying with a shielding room and slow scans. The difference is the dose constraint and the precision target.

### 选择题
An additive titanium part with lattice cavities must pass internal acceptance. Why industrial CT rather than a CMM?
- A. CMMs cannot measure metal
- B. Lattice cavities admit no contact probe at all, and the pores live inside the material — CT's non-contact penetrating imaging takes cavity dimensions and internal flaws in one pass
- C. CMMs are too dear
- D. CT needs no fixturing
答案: B
解析: Lattices and sealed cavities are contact measurement's dead corners, and internal pores lie beyond any surface measurement — CT's penetrating 3D imaging unties both knots. CMMs measure metal perfectly well (A wrong), CMMs are not cheaper than CT (C wrong), and CT still needs precision fixturing (D wrong).

### 接下来学什么
- [[radiographic-testing]] —— the same-family 2D ancestor: RT
- [[cmm-measurement]] —— dimension's other pole: the CMM
- [[ndt-overview]] —— the method map: when CT is the right call
- [[metallographic-analysis]] —— cutting open to cross-check: CT reading's anatomy tutor
