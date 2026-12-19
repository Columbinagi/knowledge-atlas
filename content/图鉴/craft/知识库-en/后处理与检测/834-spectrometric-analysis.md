## 834. Spectrometric Analysis

- id: `spectrometric-analysis`
- 主题: `t8`

### 你可能会说

> Is the incoming stock really that grade? — the spectrometer answers in seconds.

### 是什么
Spectrometric Analysis sparks or arcs the sample, quantifying alloy composition by each element's characteristic line intensities — the field mainstay of incoming acceptance and anti-mixing, full composition in seconds. Its strength is speed and broad element coverage; its weak spot is equally clear: it reads only one small patch of the surface, and how far the result can be trusted depends on sampling, preparation and calibration as a whole chain.

### 别名
Direct-reading spectrometry、Spark OES、Emission spectroscopy (AES/OES)、PMI (in the material-identification context)

### 正文分点
#### Principle
Every element, excited, emits its own characteristic lines — a barcode. The spark source discharge excites a speck of the sample's surface into plasma; the spectrometer disperses the emission, "identifying" elements by their lines' presence and "quantifying" by intensity — one burn yields carbon, silicon, manganese, chromium, nickel, molybdenum, copper, vanadium and the rest at once. Instruments calibrate on reference materials, with drift checked against standards before measuring. Grade judgment is essentially "composition matched against the grade's window": the window fits, or it does not pass.

One level down, quantification is by comparison: the discharge drives outer electrons to higher energy levels, and they emit light of specific wavelengths on falling back — the wavelength identifies the element, the intensity tracks how many of that element's atoms sit in the plasma. The instrument never measures absolutely: it first builds an "intensity–concentration" curve from reference materials, then reads the sample's intensity off that curve as a mass fraction (wt%); for iron-base work it adds a matrix line as an internal standard, using the ratio to cancel burn-to-burn variation and surface differences.

Matrix effects dictate that reference materials match the family: iron-, aluminium-, nickel- and copper-base differ in excitation and self-absorption, and a wrong matrix bends the curve every time. A grating spreads the composite light by wavelength, collected by photomultipliers or a full-spectrum CCD; the optical chamber can be evacuated or argon-purged so that the vacuum-UV lines of the light elements stay usable. Sources split into spark and arc; bulk metal normally uses the spark, and every burn gets a few seconds of pre-burn first (typical magnitude).

#### Why it is material acceptance's gate
Manufacturing's most galling quality failures: design and process all correct, the material wrong — mixed lots (carbon steel mounted as alloy) and papers not matching the metal. Spectrometry turns "verify the identity" into a seconds-long field act: incoming sampling, pre-machining checks on criticals, scrap sorting, inventory audits — all guarded at "the composition gate"; in failure analysis it is the first evidence too (composition before anything else). Its relation to the mill certificate: "the certificate declares, the spectrometer measures" — criticals re-test as industry routine.

Do the arithmetic on a mixed lot: the wrong material usually does not show up in machining but in service — a gear of the wrong grade, and after carburizing the core hardness and distortion no longer line up; fasteners with mixed strength grades, preload short or outright fracture; aluminium of a mixed grade, weldability and corrosion resistance off for the whole batch. Rework and recall cost orders of magnitude more than a seconds-long check — but sampling carries sampling risk, so its ratio is still set by part criticality.

#### It measures "that little patch of surface"
Spectrometry's sample is the material near the burn — so preparation underlies data credibility: scale, decarb and coatings not ground clean yield the surface's "false composition"; castings' segregation zones and forgings' flow lines differ in composition too (sample per procedure). Light elements (C, S, P) quantify only as well as prep and argon purity allow — carbon decides steel grades, so low ranges demand control samples per standard. And it gives composition, never structure: composition right does not mean heat-treatment state right — "is the grade right" goes to spectrometry, "is the state right" to hardness and metallography; the trio each own a stretch.

Start with the sampling scale: the burn spot is on the order of millimetres across, the melted depth from microns to tens of microns (illustrative) — it reads the average composition of a small surface patch, not the whole part and not the interior. Sampling has rules: castings avoid shrinkage cavities and segregation bands, forgings and rolled stock are sampled at several points across the section, welds separate "deposited metal" from "base metal"; thin sheet and wire need a fixture, powder cannot be sparked directly.

#### Prep and sampling: the first half of credible data
Three things in preparation, each able to ruin the data: grind off scale, decarburized layer, coatings and plating to fresh base metal; make the measuring face flat so the stand seals without leaking; remove oil and moisture (otherwise the burn outgasses and the arc goes unstable). Wiping to "bright" is not enough — the decarburized layer is often thicker than the bright face suggests.

Where to sample depends on the question: for the part's identity, take from bar ends or hidden faces, never leaving a burn on a functional finished face; for criticals, one piece per heat lot as its representative, with a sample kept for re-check; for failure analysis, take next to the crack origin. Mark samples with the heat-lot number. The rule is: anomalies must be re-tested, re-tests must move to a new spot — a new location to dodge blowholes and inclusions, or a new sample if representativeness is suspect; when the two disagree, do not take the majority — go back to sampling and preparation and find the cause.

#### Spark, calibration and daily checks
Five steps daily: power-up stabilization and optical-path purge (high-purity argon to drive out water and oxygen), type standardization (a same-matrix control sample to trim the offset), a few seconds of pre-burn, 2–3 burns per sample averaged (typical practice), and judgment with records. Argon is the premise: insufficient purity (99.99%+ is common industry practice; the instrument maker's requirement governs) or a leak in the lines shows first as a whitish, sputtering spark and drifting intensities.

Calibration has two layers: the working curve is the base (rebuilt after major service, relocation or a new optical chamber), control-sample checks are the daily trim (every shift or lot, re-calibrate on an out-of-tolerance result). Control samples are managed by certificate expiry, kept rust- and dirt-free, and stored by grade family; the stand is cleaned after every burn, and the instrument needs temperature control, vibration isolation and good grounding — that is what decides how far two burns of the same sample drift apart.

#### What it can and cannot measure
The list is broad: for iron base, C, Si, Mn, P, S, Cr, Ni, Mo, Cu, V, Ti, Al, Nb and more; aluminium, copper, nickel and titanium bases each have their own line systems and reference-material families, so changing the matrix means changing the curve. Contents run from a few thousandths to tens of percent (wt%), with some elements reaching ppm-level traces (typical magnitude; the instrument's specification and the standard used govern).

The difficulties are the light and gaseous elements: C, S, P and B need a vacuum or argon-purged chamber; O, N and H need dedicated gas analyzers; trace As, Sn and Pb need dedicated lines. "Not measured" is not "not present" — the element list must say what was covered; and the sample must be conductive, bulk, thick enough and flat.

#### Grade judgment: windows and "indistinguishable"
Judgment is "matching the window": each grade's standard gives upper and lower limits per element (P and S often upper limits only), and composition conforms only when every specified element falls inside. Align the standard system first: the same material carries different windows under different national standards; judge by whichever the drawing cites, and "near-equivalent grades" are not interchangeable.

Indistinguishable is normal: overlapping windows (e.g. 40Cr and 45 steel share part of the carbon window), non-standard modifications, key elements not measured, single-spot segregation. The path is fixed: re-test at a new spot → check against the certificate and heat-lot number → bring in hardness and metallography → arbitrate by wet chemistry; whatever cannot be judged is tagged and segregated first — no splitting the lot, no release back to use. The grade library is only an aid; the responsibility to judge lies with the person reading the standard.

#### Typical defects
Systematic bias: uncalibrated drift (failing the standard check before measuring), low argon purity (unstable burns, poor backgrounds). "Weird" compositions: unground samples (coating and scale mixed in), burns on segregation zones or cracks (move and re-test). C/S anomalies: overheated prep or failed control samples (special checks on low ranges). Grades indistinguishable: composition straddling two grades' borders (judge per standard clauses plus the certificate; do not force it). Spectrometry's rule: "anomaly means re-test, re-test means a new spot".

Recognizable anomalies too: a whitish, intermittent spark — check the argon and the sample's contact; an overall drift while repeatability stays fine — a failed control check, contaminated optics or thermal drift, stop and re-calibrate; poor repeatability — the burn landed on a blowhole or the sample was not clamped; a systematically low carbon — usually a decarburized layer not fully ground away. Credibility is a chain: a representative sample, control samples in date, checks within limits, re-tests at new spots agreeing — miss one link and the number is only a "reference value".

#### Boundary: where this card stops
The card covers spectrometric analysis only: principle, sampling and prep, spark and calibration, element range, grade judgment and data credibility. Structure and heat-treatment state belong to [[metallographic-analysis]]; hardness and state judgment to [[hardness-testing]]; mechanical properties to [[mechanical-testing]]; surface and internal defects to [[ndt-overview]] and [[industrial-ct]]; dimensional geometry to [[cmm-measurement]]; the grade system and material properties themselves to the materials atlas — only the "window" concept is used here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Spectrometry: the spark excites each element's characteristic lines, dispersed and quantified by intensity against the grade window">
  <rect x="66" y="128" width="90" height="40" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="146" y="106" width="14" height="34" rx="2" fill="var(--brand)" opacity="0.85"/>
  <g stroke="var(--orange)" stroke-width="1.8" fill="none">
    <path d="M166 122 l8 8 l-6 5 l7 8"/>
  </g>
  <path d="M200 108 L232 92 L244 116 Z" fill="none" stroke="var(--gray-4)" stroke-width="1.6"/>
  <g stroke="var(--brand)" stroke-width="2">
    <line x1="258" y1="72" x2="258" y2="132"/>
    <line x1="276" y1="82" x2="276" y2="132" opacity="0.7"/>
    <line x1="294" y1="66" x2="294" y2="132"/>
    <line x1="312" y1="90" x2="312" y2="132" opacity="0.55"/>
    <line x1="330" y1="76" x2="330" y2="132"/>
    <line x1="348" y1="96" x2="348" y2="132" opacity="0.4"/>
  </g>
  <path d="M244 104 L252 104" stroke="var(--gray-4)" stroke-width="1.4" stroke-dasharray="3 3"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="56" y="112">Sample (spark)</text>
    <text font-size="12" x="196" y="70">Dispersed</text>
    <text font-size="12" x="235" y="56">Line intensities quantify</text>
    <text font-size="12" x="60" y="221.4">Anomaly: re-test, new spot; state goes to hardness</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="212" y1="62" x2="222" y2="78"/>
  </g>
</svg>
```

### 一句话
One spark, the characteristic lines laid out — identity verified in seconds; mixed stock stopped at the gate.

### 使用场景
**什么时候用**
- Incoming acceptance and heat-lot tracing (anti-mixing's core tool)
- Pre-machining composition checks on criticals (PMI)
- Scrap sorting, inventory audits and failure-analysis evidence
- Grade confirmation on aluminium parts (battery trays, subframes and the like)
- Composition checks on welding wire and deposited metal
- First-article confirmation when changing supplier or grade

**什么时候不用**
- Judging heat-treatment state or mechanical properties — hardness and metallography
- Quantifying gas elements (H, O, N — dedicated gas analyzers)
- Finished faces that cannot carry a burn mark (sample the ends or hidden zones)
- Coating/plating thickness and non-metals (film gauge or metallography)
- Internal defects and cracks (NDT and industrial CT)
- Arbitration-grade precision and ultra-low traces (wet chemistry or ICP methods)

### 主线位置
当前: 1
标题: Spectrometry flow
说明: Prep, calibrate, spark, judge the grade

1. Prep the sample —— grind to fresh base metal; scale and decarb off
2. Calibrate —— reference materials check instrument drift
3. Spark —— discharge the sample under argon
4. Read the lines —— quantify elements by intensity
5. Judge the grade —— against the grade window and certificate

### 容易混淆
- vs **Metallography**：composition vs structure — spectrometry answers "what material"; metallography answers "what state the structure is in"; acceptance's two-piece set (composition right + state right = truly right). The difference is information dimension.
- vs **Hardness Testing**：composition vs property — composition right is not property right (heat-treatment state separate); the acceptance chain "spectrometry names it, hardness states it, tensile strengths it" each own a stretch. The difference is the verified link.
- vs **Wet Chemistry**：fast screen vs arbiter — spectrometry yields full composition in seconds (field, sampling, volume); wet chemistry is precise but slow (arbitration and ultra-low ranges). The difference is speed and precision tier.
- vs **Handheld XRF**：micro-destructive spark vs non-destructive fluorescence — handheld XRF leaves the part intact, is portable and quickly sorts metal families, but is helpless on the light elements C, S and P (it cannot judge carbon-steel grades); spark OES leaves a burn but puts C, S and P into the reading. The division of labour is "XRF screens first, OES fixes the composition". The difference is destructiveness and element coverage.

### 选择题
A lot of 42CrMo bar has arrived with a proper mill certificate. Why spectrometrically sample before machining?
- A. Certificates are legally void
- B. A certificate is a paper claim, and mixed lots and mis-shipments happen — spectrometry's seconds-long measurement upgrades "the paper is right" to "the metal is right"; a mixed lot machined costs far more than sampling
- C. Spectrometry reads heat-treatment state
- D. Bar stock cannot be spectrometrically tested
答案: B
解析: Material acceptance's logic is "claims must be backed by measurement" — spectrometry is exactly the tool that made verification fast; certificates are valid documents that may simply not match (A wrong), heat-treatment state goes to hardness and metallography (C wrong), and bar stock is spectrometry's friendliest form (D wrong).

### 接下来学什么
- [[metallographic-analysis]] —— the acceptance set's other piece: metallography
- [[hardness-testing]] —— the state-checking partner: hardness testing
- [[mechanical-testing]] —— properties after composition: mechanical testing
- [[ndt-overview]] —— defects beyond composition: NDT overview
