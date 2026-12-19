## 808. Radiographic Testing (RT)

- id: `radiographic-testing`
- 主题: `t8`

### 你可能会说

> Weld films must be archived — shoot through with rays.

### 是什么
Radiographic Testing sends X- or γ-rays through the work, imaging flaws by their absorption differences on film (or digital detectors) — weld internals' "X-ray plate", the at-a-glance, archivable classic. What it gives is a two-dimensional projection: the larger the thickness and absorption differences, the clearer the image, so it is strong on volumetric flaws and inherently weak on planar cracks parallel to the beam.

### 别名
RT、X-ray inspection、Gamma radiography、Photographic inspection、DR/CR (digital radiography)

### 正文分点
#### Principle
The source (an X-ray tube or γ source) emits penetrating rays through the work onto film/detector behind — thicker material absorbs more, flaw zones (pores, slag) absorb less, and the film records light-dark contrast (the flaw's "shadow"); after darkroom processing (or digital imaging), interpreters grade against standards. "Penetrate — attenuate — image" is the whole physics: the image is "a projection of thickness differences" — why it naturally sees volumetric flaws (intuitive projection) and misses planar cracks oriented parallel to the beam (little absorption difference).

The depth of the shadow depends on the absorption difference along the ray path. Rays attenuate exponentially: at low energies the photoelectric effect dominates and is sensitive to atomic number — strong contrast but shallow penetration; at high energies Compton scattering dominates and varies with thickness and density — deep penetration but pale contrast. A pore is a near-void low-absorption zone and must show as a dark spot on the film; slag must differ enough in absorption from the matrix to appear; a tungsten inclusion absorbs more strongly and shows as a bright spot instead — choosing energy is essentially the compromise between "contrast" and "penetration".

Imaging is a geometric projection, and sharpness is set by the focal spot and the setup. Focal-spot size F, source-to-object distance SOD and flaw-to-film distance b combine into geometric unsharpness (Ug≈F·b/SOD): the closer the flaw to the film, the smaller the spot and the farther the source, the sharper the image — but intensity falls with the square of distance, so exposure time climbs. Production X-ray tubes run focal spots of the 0.5–3 mm order, microfocus tubes down to the micrometre order (typical magnitudes) — the first limit on how fine a film can see.

#### X-ray machines and γ sources
An X-ray machine sets energy by tube voltage: tens of kV for thin sections and light metals, one to two hundred kV for steel; tube current × time sets exposure, and switching off removes radiation. Energy, focal spot and beam are all controllable, which suits fixed exposure rooms; microfocus machines serve electronic joints and CT.

A γ source is "portable penetration": Ir-192 at a principal energy of the 0.3–0.5 MeV order and a half-life of about 74 days covers thin-to-medium steel and is the field mainstay; Co-60 at the 1.2 MeV order and about 5.3 years handles steel of the hundred-millimetre order; Se-75 sits lower and suits thin walls and light alloys (isotope characteristic values, typical magnitudes). No power, no cooling — the price is activity decaying over time: exposures must be recalculated and sources replaced, and source-store and sign-out management are fixed costs.

#### Film, digital imaging and the IQI
Film is a silver-halide emulsion: finer grains resolve more but expose slower; coarser grains are faster but blurrier. Lead-foil intensifying screens convert rays into electrons and light, raising sensitivity while suppressing some scatter; developer temperature and time, fixing, washing and drying — any step out of control damages image quality. Film darkening is quantified as optical density D=lg(I₀/I): too low and detail drowns in fog, too high and the image sits on the shoulder of the characteristic curve with flattened contrast; the density range is set by the technique card, commonly of the 2–3 order (typical convention, per standard and procedure).

The IQI is the film's "certificate": a wire-type IQI is a set of wires of decreasing diameter, placed on the source side of the work (source-side is stricter than film-side); the finest wire visible on the film is that film's sensitivity; relative sensitivity is the ratio of the finest discernible wire diameter to penetrated thickness, conventionally from the one-percent to a few-percent order (typical magnitude). If the wires are invisible, the whole film is void — the first gate of interpretation.

Digital imaging replaces film with detectors: CR uses a reusable imaging plate, DR a flat-panel detector (read out directly, previewable in real time); pixel sizes commonly run the 50–200 μm order (typical magnitude), the dynamic range is wider than film, and window/level adjustment plus instant transmission and archiving come free. The price is resolution usually below fine-grain film, sampling aliasing, bad-pixel and gain correction, and controlled viewing monitors. The real gain is "instant, transferable, computable" — batch takt and automatic defect recognition grow from it.

#### Radiographic technique: setup, coverage and exposure
One exposure only guarantees a limited area: beam angle, thickness variation and geometric unsharpness all worsen away from the centre, so long welds are shot in overlapping segments; circumferential welds can put the source at the pipe centre for a panoramic shot of the whole circle; small-diameter pipe uses double-wall double-image to put the whole weld on one film; fillet and T-joints take their direction from the standard. Thickness steps get compensation blocks to balance density, and unequal-thickness butt joints are shot zone by zone — "cover all, expose evenly" are coverage's two jobs.

Exposure sets density: tube voltage governs contrast, exposure (tube current × time, or source activity × time) governs density; start from the exposure chart and trim against measured density; change the distance and recalculate by the inverse square, change film, screens or source and rebuild the chart. Scatter is the enemy in the dark: collimators tighten the beam, a lead backing blocks back-scatter, and a filter removes the low-energy component when needed — leave scatter uncontrolled and the film fogs, drowning fine flaws. These parameters go into the technique card; shifts and operators follow the same card so results stay comparable.

#### What it makes
Weld internals' at-a-glance imaging (pores, slag, lack of penetration — pressure vessels', pipes' and ships' acceptance evidence), casting internals (X-ray — aluminum and aerospace castings' standard check), electronics (X-ray of BGA joints — the electronics industry's RT), artifacts and security. "The film is legal-grade evidence" is RT's unique standing: images archive, re-check and trace — acceptance disputes' final arbiter. γ sources travel (field work — Ir-192 widely used), X-machines switch off (no source, no radiation).

In the automotive and new-energy industries the place of RT is concrete: aluminium die castings (shock towers, mega-cast bodies) checked for internal porosity and shrinkage; battery cells and modules checked for electrode alignment, internal foreign matter and laser-weld quality — in-line X-ray is now a routine battery-line station; power modules and BGA joints checked for voids and offset; safety castings and forgings sampled and used in dispute arbitration. The common thread is "internal, volumetric, evidence-keeping" — exactly where RT is steadiest.

#### Radiation protection is the trade's threshold
Ray sources are ionizing — certified operators (radiation safety training), controlled zones on site (dose monitoring), shielded bunkers (fixed installations). In-service field work (pipe welds) runs in night isolation windows — "radiation management" is RT's operating and organizational cost, a main reason it yields in-service ground to UT.

Protection rests on time, distance and shielding: stay short, stand far (dose rate falls with the square of distance), block with concrete and lead; fixed rooms get wall shielding and door-machine interlocks, field work ropes off a controlled area with survey meters, workers wear personal dosimeters, γ sources run under dual locks and sign-out records, operators and interpreters are certified, and spent sources go to licensed storage. None of this is optional; it is a precondition for starting work.

The cost sits here too: shielded rooms, dosimetry, source management and replacement, night windows — all spread into the inspection price, which is the practical reason RT yields to UT for frequent in-service re-inspection; but when "archivable, re-checkable" evidence is required, it remains irreplaceable.

#### Typical defects
Poor technique: film density or sensitivity short (the image quality indicator — the wire gauge must be visible on the film, or the film is void). Misses: cracks parallel to the beam (no projection contrast — change the angle). Artifacts: film scratches, water marks, screen contamination (interpreter experience). Fog: backscatter under-shielded (the B-mark — a lead B on the back tests backscatter). RT's system core is "technique + IQI + interpreter qualification" — the interpreter's experience directly sets detection rates.

Flaws have their own "looks" on film: pores are round or oval dark spots, isolated or clustered; slag is an irregular dark patch with ragged edges; lack of penetration is a straight dark line along the weld at the root; lack of fusion is a fine line along the fusion face, visible only at a favourable angle; a crack is a thin, kinked dark line with a sharp tip — the class to fear most; a tungsten inclusion absorbs strongly and shows bright. Interpretation checks density and IQI first, then judges nature, size, number and position against the acceptance level; rejected welds are repaired and re-inspected at double the extent, and repeated repairs at the same spot get a separate review.

Artifacts must be recognised too: a scratch is a sharp-edged bright or dark line, often running across both weld and base metal; a water mark is a patch with a blurred boundary; a static mark is tree-shaped; screen stains and creases, film pressure, light leaks and chemical contamination all leave false indications. The practical rule: artifacts do not follow the work's structure, and a re-shoot on another film or from another angle usually makes them vanish; re-shooting and experience are the interpreter's two tools.

#### Scope: what this card covers
This card covers only radiographic imaging (film and CR/DR 2D projection): its physics, sources and energy, exposure technique, interpretation and records. Method overview and selection belong to [[ndt-overview]]; locating and sizing planar flaws to [[ultrasonic-testing]]; surface and near-surface flaws to [[magnetic-particle-testing]], [[penetrant-testing]] and [[eddy-current-testing]]; 3D sectioning to [[industrial-ct]]; final flaw characterisation to [[metallographic-analysis]]; where flaws come from (the metallurgical origins of pores, slag and cracks) to the welding and casting cards such as [[tig-welding]] and [[high-pressure-die-casting]]. Energy, distance, exposure, density and sensitivity follow the design documents and the inspection procedure.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="RT: rays from the source penetrate the work, absorption differences imaging the flaw on the film">
  <circle cx="86" cy="60" r="12" fill="var(--brand)" opacity="0.85"/>
  <rect x="140" y="84" width="150" height="62" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <ellipse cx="215" cy="115" rx="12" ry="8" fill="var(--red)" opacity="0.8"/>
  <g stroke="var(--orange)" stroke-width="1.4" opacity="0.8">
    <line x1="94" y1="56" x2="160" y2="84"/><line x1="96" y1="62" x2="150" y2="84"/><line x1="96" y1="66" x2="286" y2="146"/><line x1="94" y1="70" x2="330" y2="146"/>
  </g>
  <rect x="140" y="156" width="150" height="14" rx="2" fill="var(--gray-4)" opacity="0.5"/>
  <rect x="200" y="156" width="30" height="14" rx="2" fill="var(--surface)" stroke="var(--red)" stroke-width="1.4"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="48" y="40">Ray source</text>
    <text font-size="12" x="140" y="74">Work (flaw inside)</text>
    <text font-size="12" x="200" y="190">Film (dark spot = flaw)</text>
    <text font-size="12" x="60" y="221.4">The IQI passes first, then the film counts</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="86" y1="36" x2="86" y2="48"/>
    <line x1="215" y1="180" x2="215" y2="173"/>
  </g>
</svg>
```

### 一句话
Rays penetrate the work and flaws attenuate differently — the film's "X-ray plate" is at-a-glance and archivable.

### 使用场景
**什么时候用**
- Weld acceptance and archival evidence (pressure vessels, piping — code-designated)
- Casting internals' at-a-glance check (aerospace aluminum, safety parts)
- Electronics assembly's joints (X-ray)
- Disputed parts' final evidence
- Sampling internal porosity in automotive aluminium die castings (mega-cast bodies)

**什么时候不用**
- Frequent in-service re-inspection (radiation management and cost — UT instead)
- Extra-thick parts (rays cannot penetrate — a few mm of steel takes γ; thicker struggles)
- Parallel-crack risk scenarios (switch to angled UT)
- Inside complex assemblies (projection overlap, depth hard to judge — go to industrial CT)

### 主线位置
当前: 1
标题: RT flow
说明: Set up — expose — process — interpret

1. Set up the shot —— source, work and film positioned
2. Place the IQI —— the wire gauge on, calibrating sensitivity
3. Expose —— energy and time per thickness and material
4. Process —— darkroom develop or digital image
5. Interpret —— grade against standards; report and archive

### 容易混淆
- vs **Ultrasonic Testing**：projection vs echo — RT is at-a-glance and archivable (volumetric flaws' strength); UT locates and sizes exactly (planar flaws' strength); "evidence goes RT, quantification goes UT". The difference is evidence form and flaw sensitivity.
- vs **Industrial CT**：projection vs tomography — ordinary RT is an overlapping projection (weak depth); industrial CT images slice by slice (3D flaw location — high-end, dear); "film projects, CT tomographs". The difference is imaging dimension and cost.
- vs **MT/PT**：internal vs surface — RT sees inside; MT and PT see surface and near-surface; in weld work they split by flaw depth. The difference is depth domain.

### 选择题
What is the film's "image quality indicator (wire gauge)" for?
- A. Marking the part number
- B. Calibrating that film's sensitivity — how well the wires read proves "how small a flaw this film can see"; an invisible IQI voids the film
- C. Measuring flaw size
- D. Compensating exposure time
答案: B
解析: The film's validity is backed by the IQI — a film that cannot show the standard wires proves the technique failed and flaw readings cannot be trusted; flaw size is measured by the interpreter (C), and exposure follows the technique card (D).

### 接下来学什么
- [[ultrasonic-testing]] —— the complementary partner: UT
- [[metallographic-analysis]] —— the sectioning arbiter: metallography
- [[industrial-ct]] —— the film upgraded to 3D tomography: industrial CT
- [[ndt-overview]] —— method selection and the system: NDT overview
