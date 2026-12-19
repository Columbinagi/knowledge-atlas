## 832. Surface Roughness Measurement

- id: `roughness-measurement`
- 主题: `t8`

### 你可能会说
> Accepting a cylinder's cross-hatch — run the roughness meter over it.

### 是什么
Surface roughness measurement picks up a surface's micro-profile with a stylus or an optical method and computes parameters to quantify it — the acceptance language of grinding, honing, polishing and burnishing, and the "process fingerprint" of machining quality.

It turns "does it feel smooth" into a reproducible number, the most universal evidence linking a drawing's surface requirements to process capability — roughness measures the surface's micro-geometry, not size and not form.

### 别名
Roughness testing、Surface finish measurement (the old name)、Profile-method surface texture measurement、Surface texture measurement

### 正文分点
#### Principle
On the micro scale a surface is all peaks and valleys — roughness measurement quantifies those "short-wavelength irregularities". Two families: a stylus instrument drags an ultra-fine diamond tip across the surface at constant force, picks up the profile curve, then filters it and computes parameters per the standard; an optical instrument (interferometry, focus variation) images contactlessly and fast, friendly to soft surfaces and shop-floor batches. From the profile, parameters are computed per the standard's definitions — the commonest are the arithmetic mean height (Ra, the average departure of the profile from the midline) and the maximum height (Rz, the peak-to-valley range); a smaller value means a flatter micro-terrain. Measurement is bound by "sampling length and evaluation length" rules — the same stretch of surface reads differently under different sampling rules, so parameters must always be discussed together with the standard and the filter band.

The two means differ by more than contact: a stylus tip's radius is typically on the order of 2 μm or 5 μm, it touches the profile directly and shares the old drawings' conventions, but it is slow and shy of soft materials and narrow deep grooves; the optical method judges height from interference or imaging — fast, non-scratching, able to give areal topography, yet afraid of steep walls, glare and oil films. Filtering is the precondition for any parameter: short waves are filtered at the fine end to remove tip noise, long waves at the coarse end to remove form error and waviness, and what remains is the roughness profile.

#### Key parameters and typical magnitudes
Amplitude parameters say "how big the ups and downs are": Ra is the most universal; Rq is the root mean square, more sensitive to large peaks and valleys; Rz is the peak-to-valley range, and sealing faces and coatings prefer it; Rp and Rv give the largest peak height and the largest valley depth — oil storage reads valleys, contact stiffness reads peaks. Distribution and spacing parameters say "what the peaks look like and how far apart they are": Rsk is the skewness, Rku the kurtosis, RSm the mean width of profile elements, and Rmr(c) the material ratio at a given height — plateau ratio on a honed surface and contact ratio on a sealing face are both read from it.

Typical Ra magnitudes for common processes (industry convention, varying widely with parameters and material — take them as magnitudes, not acceptance values): turning and milling about 0.8–3.2 μm, grinding about 0.2–1.6 μm, honing about 0.1–0.8 μm with cross-hatch, polishing down to 0.01–0.1 μm, roller burnishing about 0.1–0.8 μm, die-sinking EDM about 0.4–3.2 μm; additive manufacturing sidewalls often sit around 8–25 μm.

Sampling length must pair with how coarse the surface is: coarse surfaces take a long one, fine surfaces a short one, the aim being enough peaks and valleys inside the evaluation length. The usual industry convention pairs Ra around 0.1–2 μm with a 0.8 mm sampling length and an evaluation length of five sampling lengths; finer shrinks to 0.25 mm, coarser stretches to 2.5 mm. Sampling too long averages the short waves away and reads low; too short makes the reading random and poorly repeatable.

#### Why finishing cannot live without it
Roughness is not a matter of appearance, it is function: oil retention on mating faces, leak control at seals, crack initiation on fatigue surfaces, run-in life of friction pairs — all tie directly to the micro peaks and valleys, and a drawing's surface requirement is written in roughness parameters. To the process side it is a "fingerprint": turning leaves a spiral, grinding leaves a uniform fine grain, honing leaves a cross-hatch, burnishing presses the peaks into the valleys — each process's texture differs, and parameters plus texture reading trace the process state backwards; when grinding chatter (periodic undulation) mixes with random roughness, parameters can "look normal", and only texture and waviness analysis pull the chatter out.

Read the texture along the process: turning marks reproduce the tool-nose shape and the feed, grinding is the dense non-directional grain scratched by abrasive, honing is a cross-hatch composed of rotation and reciprocation, and burnishing rolls the peaks into the valleys until the profile becomes a rounded plateau. Hence the hard rule on measurement direction — across the texture, perpendicular to the feed; measured along the grain, the stylus rides down the grooves and reads clearly low. Honed parts also need one trace axially and one circumferentially to derive the cross-hatch angle — a single Ra cannot tell whether the cross-hatch qualifies; for judging the hatch see [[honing]].

#### Parameters can "lie"
A single parameter is not function: two surfaces at the same Ra, one uniformly fine-grained and one sparse with deep valleys, behave utterly differently in oil film and sealing — functional design picks parameters by use (bearing an oil film reads valley shape and distribution, sealing reads peak-to-valley range, plating reads peak density), and one Ra can rule nothing. Measurement has its traps too: the tip radius is finite, so grooves and valleys sharper than the tip go unread (the real surface is rougher than the reading); ultra-soft surfaces get scratched by the stylus (switch to optics); the reading spot may be unrepresentative (macro form undulation and texture direction both swing the reading — measuring across the texture, perpendicular to the feed, is the rule).

The mechanism behind "same Ra, different fate" is averaging: Ra averages away where the peaks are, how deep the valleys run and how densely they are spaced. A uniformly fine grain and a sparse deep-valley surface can share one Ra, yet oil-film behaviour differs utterly — the former holds a thin continuous film, the latter runs locally dry and locally metal-to-metal; on a sealing face one tall peak can punch through the gasket while Ra never shows it, which is why sealing prefers Rz. Passing Ra does not mean Rq, Rz and Rmr pass.

#### Typical defects
Abnormally high readings: a worn tip, burrs and chips left on the test face, or form error and waviness leaking into the evaluation (filter cutoffs not set to the standard). Abnormally low: a sampling length so long it averages the short waves away, or measuring only the polished sweet spot. Same part, different readings from different people: measurement direction, sampling rules and instrument types not unified — the acceptance procedure must lock "instrument, parameters, filter, direction, sampling" together. Chatter slipping through: Ra normal but the surface carries periodic undulation (add waviness analysis and spectral reading). The remedy for a roughness dispute is always "return to the standard's definitions", never to the instrument.

First separate "process defect" from "measurement defect": process defects are directional and regional — chatter appears periodically along the feed, burn spots cluster locally, a tear is a single deep groove; measurement defects are usually global — a whole batch's readings shift together, or the same part differs markedly between operators and instruments. So rule out the measurement chain first: requalify the instrument with a standard specimen, reset the filter and sampling, retest at fixed spots and directions; only then check the tool, the grinding wheel, the honing stone and the parameters.

#### How to use it: from drawing to report
Start from the drawing: the surface requirement is marked with a surface texture symbol, stating the parameter (Ra or Rz), the value, and where needed the process and the texture direction; unmarked surfaces follow the drawing frame or the company default, while key mating faces, sealing faces and plated or coated faces usually carry their own callout. When reading a drawing confirm three things first: which parameter, which decision rule (every point must not exceed, or the average must not exceed), and whether a sampling length and a measurement direction are specified.

The plan follows four questions: what to measure (mating face Ra plus Rmr, sealing face Rz, coating Rz plus RSm); whether scratching is allowed (soft surfaces and coatings switch to optics); how big the part is (large bases and cylinder blocks use portable on-site meters); arbitration or trend (a metrology-lab bench instrument versus a production-line at-line meter). On judging, note that "every point must not exceed" and "the average must not exceed" are two different rules; for evidence keep the raw profile and a screenshot of the settings — in a roughness dispute the settings are often more decisive than the numbers themselves.

#### Boundary statement
This card covers only the measurement and judgement of the surface's micro-profile. Mid-wave waviness and long-wave form error (roundness, flatness, cylindricity) each have their own instruments and evaluation systems, and measurement separates the three by filtering; size and geometry belong to the CMM ([[cmm-measurement]]), and some CMM models can measure roughness, but arbitration still returns to a dedicated roughness meter.

Processes that change the surface state have their own cards: shot peening and roller burnishing ([[shot-peening]], [[burnishing]]) often accept roughness together with residual stress; for residual stress see [[residual-stress-testing]], for hardness see [[hardness-testing]], for cleanliness see [[cleanliness-testing]], and for flaw detection see [[ndt-overview]]; the processes this card audits most are grinding ([[grinding]]), honing ([[honing]]) and polishing ([[polishing]]).

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Roughness: the stylus traces the profile's peaks and valleys, parameters computed over the sampling length with filtering">
  <path d="M70 130 l14 -10 10 8 12 -18 12 22 12 -12 12 8 12 -20 12 24 12 -14 12 6 12 -14 12 16 12 -8 12 10 12 -6 14 4" fill="none" stroke="var(--brand)" stroke-width="2.2" stroke-linejoin="round"/>
  <line x1="70" y1="122" x2="330" y2="122" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="6 4"/>
  <path d="M150 88 L150 122" stroke="var(--orange)" stroke-width="2.4"/>
  <circle cx="150" cy="88" r="4" fill="var(--orange)"/>
  <line x1="86" y1="88" x2="214" y2="88" stroke="var(--red)" stroke-width="1.2"/>
  <path d="M86 82 v6 M214 82 v6" stroke="var(--red)" stroke-width="1.2"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="150" y="76">Stylus (rides peaks)</text>
    <text font-size="12" x="268" y="90">Sampling length</text>
    <text font-size="12" x="56" y="164">Profile trace</text>
    <text font-size="12" x="60" y="196">Ra = mean deviation</text>
    <text font-size="12" x="236" y="196">Rz = peak-valley range</text>
    <text font-size="12" x="10.6" y="221.4">Measure across the texture — parameters follow the standard</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="170" y1="82" x2="160" y2="90"/>
  </g>
</svg>
```

### 一句话
The stylus rides the peaks and the standard computes the numbers — one Ra is never enough; the texture is the process's fingerprint.

### 使用场景
**什么时候用**
- Volume acceptance of finishing operations (grinding, honing, polishing, burnishing)
- Conformity judgement against the drawing's surface requirements
- Process comparison and machine-capability evaluation (grinding vs honing vs burnishing, quantified)
- Monitoring tool, grinding-wheel and honing-stone wear and process drift (a distribution shift shows up before size goes out)
- Early calibration of parameters by function for sealing, coating and friction-pair duties
- Evidence collection on surface state in failure analysis

**什么时候不用**
- A single parameter standing in for functional validation (pick parameters and read texture by function)
- Ultra-soft or living surfaces under a hard stylus (go optical)
- Treating it as form-error measurement (macro shape is the CMM's ground)
- Narrow deep grooves, steep walls and closed cavities (the stylus cannot reach, optics fear occlusion — for internal features go to industrial CT, [[industrial-ct]])
- Arbitrating directly on a shop floor with heavy vibration and uncleaned oil (follow the procedure first or return to the lab)

### 主线位置
当前: 1
标题: Roughness flow
说明: Set the rules, calibrate, trace, judge

1. Set the rules —— parameters, filter and sampling per the drawing
2. Calibrate —— standard specimens qualify the instrument
3. Trace —— stylus or optics, across the texture
4. Compute —— parameters per the standard's filter and definitions
5. Judge —— against the drawing plus texture reading

### 容易混淆
- vs **CMM Measurement**：macro vs micro — CMMs measure size and form (millimeter to sub-micron shapes); roughness meters read the surface's micro peaks (below micron); instruments, procedures and precision tiers are two systems. The difference is the scale of the measured object.
- vs **Waviness**：short waves vs mid waves — roughness is micro peaks (short wave); waviness is machines' vibration- and deflection-born periodic waves (mid wave); only after filter bands split them do they separate; chatter hides in waviness. The difference is wavelength band and origin.
- vs **Form Error**：micro vs macro — flatness and roundness are long-wave, large-scale deviations, separated from roughness by the waviness band; "is the surface good" judges three scales apart. The difference is scale and evaluation system.
- vs **Cleanliness Testing**：geometry vs adherence — roughness measures the surface's own micro-terrain, cleanliness measures particles, oil and fibres left on the surface; both affect sealing and oil film, but one measures terrain and the other measures what sits on it. The difference is the measured object.

### 选择题
A honed cylinder bore's Ra passes, yet the engine still scuffs during run-in. Why does Ra alone misjudge?
- A. Ra is an obsolete parameter
- B. At the same Ra the texture can differ — valley shape, hatch angle and peak density decide oil storage and load bearing; functional acceptance picks parameters by use and reads the texture, and a single Ra flattens those differences away
- C. Honing is always worse than grinding
- D. Ra cannot see cross-hatch
答案: B
解析: Ra gives one "average amplitude" number, averaging away depth, density and direction — oil storage reads the hatch's morphology and valley features; functional acceptance wants parameter sets plus texture reading. Ra remains the mainstream parameter (A wrong), honing and grinding merely divide labor (C wrong), and cross-hatch is exactly what profile measurement sees (D wrong).

### 接下来学什么
- [[cmm-measurement]] —— the scale's other end: the CMM
- [[grinding]] —— one of the processes it audits most: grinding
- [[honing]] —— the process that puts a "design" on the surface: how cross-hatch is judged
