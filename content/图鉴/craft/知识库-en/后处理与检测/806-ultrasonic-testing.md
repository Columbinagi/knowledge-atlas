## 806. Ultrasonic Testing (UT)

- id: `ultrasonic-testing`
- 主题: `t8`

### 你可能会说

> Does the forging hide flakes? Sweep it with ultrasound.

### 是什么
Ultrasonic Testing fires high-frequency sound into material and locates flaws by their echoes — internal flaw detection's mainstay, forgings' and plates' "ultrasound physical". It is a volumetric method: the sound must travel the whole path to the back wall, so wherever you cannot see inside — flakes in a forging, laminations in plate, lack of fusion in a weld — it is the default first choice. Watching it needs only three things: how the sound gets in (coupling), where it goes (wave mode and angle), and how the echo is read (time and amplitude).

### 别名
UT、Ultrasonic flaw detection、Ultrasonic inspection、Ultrasonic thickness (a variant)

### 正文分点
#### Principle
The probe (a piezo element) fires megahertz pulses into the material — sound reflecting back from interfaces of differing acoustic impedance (flaws, back wall), the probe receiving; "echo time sets depth, echo amplitude sets size" — the screen shows a depth-amplitude trace (A-scan); B/C-scans image flaw positions. Sound must "couple" into the material (couplant between probe and work — water, glycerin); rough surfaces and complex geometry are its constrained face. Normal incidence finds planar flaws; angle beams (shear waves) hunt weld fusion-line flaws — probe angle is the key to what you find.

Whether sound can "see" a flaw depends on the acoustic-impedance difference across the interface. Acoustic impedance Z=ρc (density times sound speed): steel about the 45×10⁶ kg/(m²·s) order, water about 1.5×10⁶, air only a few ten-thousandths — steel and air differ by several orders of magnitude, so sound is almost totally reflected at that thin air layer. This explains both why couplant is mandatory (water, oil, glycerin simply drive the air out) and why some flaws ring while others do not: cracks, shrinkage and laminations are "air cavities" and reflect strongly, whereas an inclusion whose impedance is close to the matrix returns a weak echo.

The quantitative baseline is sound speed: in steel, longitudinal about 5920 m/s and shear about 3255 m/s (the steel reference values adopted by GB/T 11345, typical order of magnitude). Wavelength = speed ÷ frequency: at 5 MHz the longitudinal wavelength is about 1.2 mm. A shorter wavelength resolves finer but also scatters more, so frequency is the compromise between resolution and penetration — thin precision parts use the 5–10 MHz order, thick sections and coarse-grain materials the 1–2.5 MHz order; detectable flaws are no smaller than about half a wavelength (indicative, varying with flaw orientation and procedure).

#### Probes and the sound field: frequency, element size, near field
Choosing a probe means choosing wave mode, frequency, element size and focusing. A large element has good directionality but a long near field; a small element suits thin walls and near-surface zones at the cost of fast beam spreading. Near-field length N≈D²/(4λ): a φ20, 5 MHz normal probe in steel has N of about 85 mm (indicative) — inside the near field sound pressure oscillates, echo height is not monotonic with flaw size, and direct sizing distorts; the scale is not absolute but built against reference blocks of the same sound path, which is the physical reason "sizing relies on blocks".

Wave mode decides what you find: a normal probe at perpendicular incidence is sharpest on laminations and flakes parallel to the surface; cracks and lack of fusion often lie at an angle to the surface, so they need an angle probe — the beam enters through a wedge and refracts into the steel as a shear wave running along the fusion line. The angle has physical limits: for a perspex wedge on steel the first critical angle is about 27° (the refracted longitudinal wave vanishes and only shear remains), the second about 57° (the shear wave hugs the surface), and probes sit between them (typical values); Chinese probes are marked in K=tanβ — K1 is 45°, K2 about 63° — and K fixes the sound-path-to-depth conversion.

#### What it makes
Forging internals (flakes, inclusions, porosity — 100% UT of large forgings is industry rule), plate laminations (mill-release inspection), weld cracks and lack of fusion (pressure vessels and piping — RT's complement), casting internals, thickness gauging (corrosion monitoring — piping's annual physical), composite C-scans (porosity and delamination imaging — composites' standard full check). Strong at locating and sizing (exact depth, equivalent sizing) — its edge over RT (estimating from film).

By object, each task has its own standard and procedure: steel forgings for flakes, inclusions and shrinkage; thick plate for laminations (graded by flaw area); cast steel for shrinkage cavities, sand and cracks (coarse grains make low frequency and large elements the norm); welds for cracks and lack of fusion (testing level sets the scan faces and angle combinations). What actually changes is the procedure — scan surfaces, directions, sensitivity and evaluation lines all come from the standard: half the reliability sits in the equipment, half in the procedure.

#### UT and RT: the dual leads
Weld inspection's two leads each own a strength: UT is sensitive to planar flaws (cracks, lack of fusion — the dangerous ones), locates depth, and radiates nothing; RT images volumetric flaws (pores, slag) intuitively, film archivable and re-checkable, but misses dangerous planar cracks when oriented badly. "UT hunts the dangerous, RT shows it plainly" — critical welds run both (the NDT overview's logic). In-service inspection is nearly UT's monopoly (radiation safety + portability) — phased array (multi-element electronic scanning) is the mainstream upgrade.

The standards turn the complement into a mandatory step: for pressure-vessel welds the method, extent and acceptance level are set by the design documents and the procedure, and RT and UT each have their own evaluation system; critical welds run both, or one in full and the other by sampling. Method choice is not taste, it is a calculation of flaw morphology and miss probability.

#### Scanning and procedure: how nothing gets missed
UT is a point-by-point scan, and the top source of misses is "never scanned". Procedure breaks it into four steps: grind the surface until coupling is stable, roughness usually required to the Ra ≤ 6.3 μm order (stricter per procedure), since scale, spatter and thick coatings both block sound and create false echoes; scan on a grid or zigzag path with adjacent passes overlapping by the 10%–20% order, at a controlled speed (manual scans often capped at the 150 mm/s order, per procedure); for welds the testing level sets the number of scan faces and angle combinations — higher levels cover more and cost more time; sensitivity is calibrated on reference blocks (CSK series for welds) into a distance-amplitude curve and checked before and after inspection.

#### Reading the signal: three echoes on the A-scan
The screen shows only three groups: the initial pulse T (transmit pulse plus surface reflection, occupying the near-surface blind zone), the flaw echo F, and the back-wall echo B. Reading rests on two geometric relations: depth = sound speed × echo time ÷ 2, and horizontal distance converted through K. The back wall is information too — when a large flat flaw blocks the beam the back-wall echo drops, and "back-wall loss" is the corroborating sign of a planar flaw. The mainstream sizing method is equivalent sizing: compare echo height with a reference reflector on the same sound path (flat-bottom hole, side-drilled hole, slot) and report results such as "φ2 flat-bottom-hole equivalent"; rejection is judged against the rejection line of the distance-amplitude curve (the pressure-equipment system has evaluation, quantification and rejection lines). Length is measured by the -6 dB method, self-height by tip diffraction or TOFD.

#### Typical defects
Misses: unfavorable flaw orientation (laminations parallel to the beam reflect weakly — re-inspect at other angles), wrong probe (frequency and element size), poor coupling (couplant gaps). False calls: geometric echoes read as flaws (geometry echoes must be recognized — probe-movement trails tell real from false), near-surface blind zone (the initial pulse occupies it — dual-element probes or back-side scans). Sizing bias: equivalent-method's inherent error. "Scan procedures + reference blocks" are UT credibility's twin pillars — hand-scanning's variability is tamed by procedure.

Sort by acoustic "look" first, then size: planar flaws parallel to the scan surface (laminations, flakes) give strong, sharp echoes that jump when the probe moves a little; planar flaws at an angle to the beam (cracks, lack of fusion) return almost nothing at normal incidence and respond only at a particular angle — this is the physical root of "unfavorable orientation means a miss"; point-like inclusions return short echoes that rise and fall smoothly; dense low echoes over a sagging back wall mean shrinkage porosity. Equivalent size is not real size: crack-like planar flaws are usually underestimated, so sizing must combine length and self-height.

#### In service, automation and phased array
The other half of UT's battlefield starts after the part is put to use: in-service inspection's main job is wall-thickness monitoring and flaw re-checking — a thickness gauge reads wall thickness from the pulse echo (top and bottom surfaces must be parallel), pipes, vessels and hulls get grid thickness surveys to chase corrosion loss, and confined spaces go to crawlers. Automation removes the unsteady-hand variable: immersion or water-jet C-scans serve composites and precision parts, the probe following a CNC path with reviewable images.

Phased array (PAUT) is the mainstream upgrade of the last decade: many elements steer and focus the beam electronically, one pass covering several angles and producing a sector image (S-scan), with far better coverage and recordability than manual A-scans; TOFD (time-of-flight diffraction) measures self-height from the diffraction at the flaw's upper and lower tips, suiting thick-wall welds. The trend goes from "reading echoes" to "imaging and recording", but the physics has not changed — reflection and diffraction at interfaces.

#### Scope: what this card covers
This card covers only pulse-echo UT in industrial use: principle, probes, procedure, interpretation and flaws. Method overview and selection belong to [[ndt-overview]]; direct imaging and film archives to [[radiographic-testing]]; surface and near-surface flaws to [[magnetic-particle-testing]], [[penetrant-testing]] and [[eddy-current-testing]]; 3D sectioning to [[industrial-ct]]; final flaw characterisation to [[metallographic-analysis]]. Ultrasonic welding [[ultrasonic-welding]] and ultrasonic machining [[ultrasonic-machining]] use the same acoustic energy but aim to join or remove material, not to inspect.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="UT: the probe fires a beam into the work, flaws reflecting echoes back — the screen's initial, flaw and back-wall peaks mapping depth and size">
  <rect x="50" y="72" width="180" height="112" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="106" y="46" width="48" height="24" rx="3" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/>
  <line x1="130" y1="72" x2="130" y2="148" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <ellipse cx="130" cy="150" rx="15" ry="8" fill="var(--red)" opacity="0.85"/>
  <line x1="126" y1="144" x2="112" y2="76" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <line x1="130" y1="158" x2="130" y2="182" stroke="var(--gray-4)" stroke-width="1.4" stroke-dasharray="4 4"/>
  <rect x="250" y="58" width="112" height="76" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <path d="M254 112 L264 112 L267 82 L270 112 L300 112 L303 94 L306 112 L338 112 L341 86 L344 112 L358 112"
        fill="none" stroke="var(--brand)" stroke-width="1.8"/>
  <g font-size="10" fill="var(--text-2)">
    <text font-size="12" x="261" y="76">T</text>
    <text font-size="12" x="298" y="88">F</text>
    <text font-size="12" x="336" y="80">B</text>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="84" y="38">Probe</text>
    <text font-size="12" x="152" y="158">Flaw</text>
    <text font-size="12" x="256" y="46">Echo screen</text>
    <text font-size="12" x="254" y="154">T · F · B waves</text>
    <text font-size="12" x="50.2" y="200">Interfaces reflect — time is depth, amplitude is size</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="102" y1="42" x2="112" y2="48"/>
    <line x1="150" y1="154" x2="140" y2="151"/>
  </g>
</svg>
```

### 一句话
Sound enters the work and interfaces bounce echoes back — the flaw's position and size live in those screen peaks.

### 使用场景
**什么时候用**
- Forgings' and plates' internal quality gating (release-mandatory)
- Weld internals (pressure vessels, piping, structures)
- In-service thickness and corrosion monitoring (pipes, vessels)
- Composites' delamination and porosity (C-scan)
- Imaging-based checks on automated lines and in service (phased-array scanning, C-scan, crawlers)

**什么时候不用**
- Shallow surface-opening flaws (penetrant and MT are more sensitive)
- Rough complex surfaces (coupling hard)
- Scenes wanting at-a-glance archival evidence (RT film)
- Very thin parts or near-surface-dominated flaws (blind zone and resolution limits — dual-element probes or another method)

### 主线位置
当前: 1
标题: UT flow
说明: Couple — scan — read — size

1. Surface prep —— grind the face, apply couplant
2. Calibrate —— reference blocks set sensitivity and baseline
3. Scan —— probe per procedure, covering the zone
4. Read echoes —— flaw waves vs geometric echoes
5. Evaluate —— locate depth, size by equivalent, judge by code

### 容易混淆
- vs **Radiographic Testing**：sound vs light — UT is sensitive to planar flaws + depth location (portable, in-service); RT images volumetric flaws + archives film; "dangerous cracks go UT, plain records go RT". The difference is flaw sensitivity and evidence form.
- vs **Eddy Current**：body waves vs surface eddies — UT probes the interior (no depth cap); ET probes surface and near-surface (skin-depth bound); "internal flaws UT, surface flaws ET". The difference is depth domain.
- vs **Magnetic Particle**：internal vs surface — UT penetrates non-ferromagnetic interiors; MT only ferromagnets' surface and near-surface; material and depth both differ. The difference is material and depth domains.
- vs **Ultrasonic Welding and Machining**：same physical field, opposite purpose — inspection listens to echoes and changes nothing, welding and machining use acoustic energy to join or remove material; the names look alike, the uses do not overlap.

### 选择题
Why must a large forging (a marine crankshaft) pass UT before release?
- A. Its surface is too rough for other methods
- B. Internal flaws (flakes, inclusions, porosity) are hidden fracture hazards — UT is the only efficient way to "see inside without destroying", and a large forging's value demands it
- C. UT is the cheapest
- D. Forgings need no inspection
答案: B
解析: Large forgings are high-value load-bearing parts; internal flaws (especially flakes — hydrogen crack seeds) are lethal and hidden — UT is the industry-mandated release gate; roughness is not the reason (A), and cost is negligible against forging value (C).

### 接下来学什么
- [[radiographic-testing]] —— the dual leads' other lead: RT
- [[ndt-overview]] —— the method overview, revisited
- [[industrial-ct]] —— echoes upgraded to 3D sectioning: industrial CT
- [[metallographic-analysis]] —— the final word on flaw identity: metallography
