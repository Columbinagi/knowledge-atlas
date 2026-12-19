## 602. Stereolithography / Digital Light Processing

- id: `sla-dlp`
- 主题: `t6`

### 你可能会说

> Dental model details at tenths of a millimeter — photocure it.

### 是什么
Photocuring (SLA/DLP) selectively solidifies liquid photosensitive resin with ultraviolet light, building layer by layer — a high-precision additive process, the way of fine appearance prototypes, dental models and jewelry masters, the ceiling of surface quality in additive manufacturing.

It differs from FDM in the state of the material at forming: FDM extrudes molten filament, while photocuring turns liquid into solid right at the light spot or pixel — layers are thinner and surfaces finer, but the material is locked to the photosensitive-resin family, and the accuracy ceiling is set by "how the light draws", not by nozzle diameter.

### 别名
Stereolithography (SLA)、Digital Light Processing (DLP)、Resin printing、Photosensitive resin printing、Photopolymer AM、3D printing

### 正文分点
#### Principle
Liquid photosensitive resin photopolymerizes under ultraviolet light and turns from liquid to solid — SLA uses a galvo-steered point laser to scan and cure each layer line by line; DLP uses a projector to expose the whole face at once (one "photo" per layer, the entire layer cured in one shot, fast). The build platform descends each layer, resin flows back over, and the solid "grows" layer by layer. Forming goes "from liquid to solid"; supports grow from the bottom (or from the top — orientation differs). Accuracy is set by spot/pixel size and layer thickness: layers can reach tens of microns, details below tenths of a millimeter.

The photopolymerization chain runs like this: a photoinitiator absorbs UV photons and splits into radicals or cations, which initiate monomers and oligomers into a crosslinked network; free-radical (acrylate) systems are fast and cheap, but oxygen quenches the radicals; cationic (epoxy) systems shrink little and hold dimensions, cure slowly, and keep reacting during post-cure. The relation between exposure energy and cure depth is described by two quantities, critical exposure energy and penetration depth (the industry calls it the exposure-depth working curve): too little energy leaves the resin ungelled, too much lets light bleed and swell details — so changing resin means recalibrating. The layer cycle splits into bottom-exposure (release film at the vat bottom, the platform rises to peel and descends to leave the layer thickness — DLP and desktop machines) and top-exposure (platform immersed, the laser scans from above, the traditional route for large-format SLA); for bottom-exposure the key is peel force, and the larger the cross-section the harder the peel.

#### What it makes
High-precision fine parts: appearance prototypes (surface near injection-molded grade — sand and paint and it is a product), dental models and aligner masters (every step model of clear aligners), jewelry wax/resin patterns for lost-wax casting (fine ornamentation), microfluidic chips, hearing-aid shells. Materials: the photosensitive resin family (standard rigid, tough, high-temp, castable wax-like, biocompatible) — a narrower, dearer palette than FDM filament. Strength: resin parts are generally brittle (photopolymer system character), below engineering plastics for load bearing. Volume: flexible per piece (dental labs run hundreds of different models a day — the textbook personalization scenario).

Typical orders of magnitude for accuracy and size (indicative; per machine specification and process validation): layer thickness 25–100 µm; XY set by spot or pixel, commonly in the 35–100 µm class; small-part dimensional tolerance often reaches the ±0.1 mm class, with large parts scaled as a percentage. Materials change properties by swapping resin on the same machine: standard rigid, tough, high-temp, castable, biocompatible, flexible — narrower and dearer than FDM filament; photopolymers are brittle, with creep and fatigue resistance below engineering plastics, and prolonged UV exposure yellows them, so "looks like an injection molding" means appearance and accuracy, not mechanical equivalence.

#### Supports and post-curing are its two mandatory steps
Photocured parts need supports (resin cannot hold overhangs) plus "secondary curing" after printing (UV lamp + wash — a fresh part is only partly cured and must post-cure to final properties). Alcohol/IPA washing strips uncured resin, a UV post-cure box finishes the job — these two steps make photocuring's "total hours" twice the print time, and they are field-management matters too (wet resin handling and waste disposal carry environmental rules).

Supports grow from the platform up to the model's overhangs; contact diameter, density and angle set the balance between "holds up" and "easy to snap off" — too sparse and it collapses, too dense and the sanding workload grows; overhang angles beyond roughly 45° (indicative) should get supports, and hollow parts must have drain holes or residual resin cannot wash out and the part stays tacky after post-cure. Washing has a rough and a fine stage; blow dry before post-cure. Post-cure tops up the crosslink dose so strength and heat resistance arrive; post-curing under water excludes oxygen and reduces warping, but an excess dose yellows the part and embrittles thin walls. Orientation affects peel force, support-scar positions and step direction all at once: put critical mating faces vertical, large flats tilted, leave flow clearance in nesting, and avoid full-layer large areas.

#### Typical defects
Layer lines and under-cure: too little exposure leaves layers weakly bonded (raise exposure time). Over-cure (light bleed): too much exposure swells details (lower exposure). Support scars: sanding marks at support points (reduce by orientation planning). Vat contamination and particles: debris in the resin vat leaves defect spots on parts. Shrinkage warping: high-shrink resin systems (switch to low-shrink resin or reorient). Photocuring tuning orbits "exposure — layer thickness — supports"; "swollen details" and "delaminating layers" are the two ends of over- and under-exposure.

#### Light engines and the accuracy budget
Three light-engine architectures decide the trade among build area, XY resolution and speed: SLA galvo point laser scans line by line, with a spot commonly in the 50–150 µm class (indicative); the build area can be large, but speed grows with the number of scan lines. DLP projects the whole layer, so speed depends only on layer count and not on cross-section, while XY resolution is set by pixel count and build area together — at the same resolution a larger build area means coarser pixels, which is why large-part DLP loses accuracy. LCD uses a masking screen, cheap but with poor light uniformity and short screen life, mostly for consumer and entry-level dental use. Wavelength must match too: 405 nm is common on desktop and dental machines, some industrial machines use 385 nm, and the photoinitiator absorption peak has to match, otherwise the lamp is on but the part never cures hard. The accuracy budget has four sources: XY from spot or pixel and light bleed, Z from layer thickness and repeat positioning, dimensions from shrinkage, and surface from step lines, film marks and pixel texture.

#### Resin systems and selection
Resin selection is not just "hard or not": viscosity sets flow-back and layer degassing, critical exposure energy and penetration depth set the exposure window, shrinkage sets dimensions and warping; mechanics look at tensile strength, modulus, elongation at break and impact, thermal behavior at heat deflection temperature — all are in the technical data sheet, to be matched in three columns "application — property — process window". At system level, free-radical acrylates are fast, tough and cheap but shrink more (linear shrinkage commonly in the few-percent class, indicative, per the technical data sheet) and show marked oxygen inhibition; cationic epoxies shrink little, hold dimensions, and cure slowly; fillers cut shrinkage and raise stiffness at the cost of higher viscosity and worse light penetration. Four selection questions: appearance or load bearing, what service temperature, castable or biocompatible needed, and how to trade accuracy against shrinkage.

#### Process window and tuning
The core parameters are a coupled set: per-layer exposure energy or time, layer thickness, bottom-exposure layer count and energy, lift height and speed, return dwell, release-film condition, resin temperature and liquid level. The correct order is to calibrate the "exposure energy — cure depth" curve first, then place the layer thickness inside the working segment, and finally tune lift and dwell to settle peel force and flow leveling. Temperature is a hidden parameter: cold resin is viscous, flows back slowly and traps air; hot resin reacts fast and may over-cure; machines generally prefer near-room-temperature running (typical 20–30 °C, indicative). Light-intensity decay also drifts the parameters: an aging light source, a fogged film and a scratched vat floor make the actual energy lower than the setpoint, showing up as "the parameters did not change but the parts no longer print" — re-verify the first article after changing resin lot, film or light source.

#### Failure criteria
Five classes by symptom. Delamination and peeling (weak layer bonding, lifting, a whole layer dropping off — under-exposure, too-thick layers, cold resin or insufficient dwell). Over-cure and light bleed (swollen details, shrunken holes, oversized dimensions — excess exposure or high intensity). Under-cure (tacky surface, insufficient strength — insufficient exposure or post-cure dose). Distortion and cracking (long strips warp, thin walls bulge — high shrinkage, poor support constraint or too-aggressive post-cure). Surface defects (release-film marks, pixel texture, step lines, support scars, bubbles and contamination spots). Criteria must be acceptance-ready: critical dimensions measured against the drawing (CMM, see [[cmm-measurement]]), appearance against a limit sample, and dental and medical parts with their own requirements (per regulations and customer documents). Records must at least carry resin grade and lot, layer thickness and exposure parameters, and washing and post-cure records — photocuring is a process where "one parameter drifts and the whole batch repeats the same error"; records are the only means of locating the drift point.

#### Boundary statement
This card covers only the liquid-resin plus selective-photocure route: the light engines of SLA, DLP and LCD, resin systems, orientation and supports, the process window and failure criteria. Powder-bed laser sintering goes to [[sls]], melt extrusion to [[fdm]], powder-plus-binder to [[binder-jetting]], and metal laser melting to [[slm]]; mass-produced plastic parts and surface-quality benchmarking go to [[injection-molding]]; castable resin's downstream is investment casting [[investment-casting]]; sanding and polishing after support removal go to [[polishing]]. Photocuring is not a more advanced FDM — it is a separate route with a narrow material domain, very high accuracy and heavy post-processing.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Photocuring: the build platform dips into the photosensitive resin vat, light from below the tank selectively cures the current layer, the platform steps up layer by layer">
  <rect x="96" y="64" width="200" height="90" rx="4" fill="var(--orange)" opacity="0.25"/>
  <line x1="96" y1="64" x2="296" y2="64" stroke="var(--orange)" stroke-width="2.4"/>
  <rect x="106" y="150" width="180" height="26" rx="3" fill="var(--gray-4)" opacity="0.35"/>
  <rect x="176" y="44" width="52" height="56" rx="3" fill="var(--brand)" opacity="0.8"/>
  <path d="M130 158 h140 v14 h-140 Z" fill="var(--brand)" opacity="0.6"/>
  <rect x="178" y="100" width="48" height="12" rx="3" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.4"/>
  <path d="M150 106 l16 2 M254 106 l-16 2" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="4 4"/>
  <path d="M202 112 v40" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="4 4"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="244" y="56">Build platform (moves)</text>
    <text font-size="12" x="60" y="56">Resin vat</text>
    <text font-size="12" x="290" y="168">Projector light</text>
    <text font-size="12" x="120" y="120">Cured layer</text>
    <text font-size="12" x="43.6" y="221.4">Detail and surface are its aces: prototypes to jewelry</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="252" y1="52" x2="230" y2="60"/>
    <line x1="296" y1="164" x2="274" y2="160"/>
  </g>
</svg>
```

### 一句话
Ultraviolet light "draws" each cross-section inside liquid resin — the surface ceiling of additive manufacturing, with supports and post-curing that cannot be skipped; its strength is drawing fine, its price is heavy finishing.

### 使用场景
**什么时候用**
- Appearance prototypes and fine models (high surface accuracy demanded)
- Personalized-at-volume fields: dental, jewelry, hearing aids (every piece different)
- Fine small parts and microstructures (microfluidics, micro gears)
- Transparent parts and optical appearance checks (light guides, lamp-housing samples)
- Assembly and interference checks on complex shells (connectors, curved housings)
- Resin masters for lost-wax casting (castable resin)

**什么时候不用**
- Functional load-bearing parts — resin is brittle (SLS nylon does better)
- Large parts — machine envelope and resin cost
- Mass production — injection molding
- Long-term outdoor use — UV aging yellows and degrades properties
- Solvent or high-temperature service — resin systems are limited
- Cost-sensitive simple parts — FDM is cheaper

### 主线位置
当前: 1
标题: Photocuring process flow
说明: Slice — print — wash — post-cure, four beats

1. Slice the model —— set supports and orientation, slice
2. Photocure print —— layer-by-layer exposure (point scan or full-face projection)
3. Wash —— solvent bath strips uncured resin
4. Post-cure —— UV lamp cures to final properties
5. Remove supports and finish —— break supports, dress surfaces, inspect dimensions

### 容易混淆
- vs **Fused Deposition Modeling (FDM)**：resin vs filament — photocuring wins precision and surface but is brittle and dear in materials; FDM is cheap and tough with coarse layer lines. Appearance prototypes vs structural parts is the divide. The difference is precision, surface and mechanicals.
- vs **Binder Jetting**：photopolymerization vs glued powder — photocuring forms and cures in one (wet vat); binder jetting uses powder plus binder (and must cure/sinter after forming); material range and post-processing paths differ. The difference is the forming mechanism.
- vs **DLP and LCD**：within the photocuring family — SLA is point-laser scanning (precise, slow), DLP is full-layer projection (fast, pixel-limited), LCD is a masked panel (consumer, cheap); same family, different light engines. The difference is exposure architecture and cost.
- vs **Selective Laser Sintering (SLS)**：liquid photopolymerization vs powder-bed sintering — photocuring wins accuracy and surface, but its parts are brittle and small; SLS sinters nylon powder into tougher parts that can carry function, at the cost of a coarser surface and post-processing; "appearance accuracy goes to photocuring, functional toughness to SLS". The difference is material state and mechanics.

### 选择题
Dental clear-aligner labs print hundreds of "different per patient" models every day. Why does photocuring almost monopolize this scenario?
- A. Photocuring machines are the cheapest
- B. Every model is different (personalization) + high accuracy + steady volume — photocuring combines "tool-free personalization" with "prototype-grade precision", hitting the target exactly; injection tooling is useless in a per-patient scenario
- C. Photocuring resin is the cheapest
- D. Photocuring needs no post-processing
答案: B
解析: The intersection of "personalized + high precision + steady volume" is exactly photocuring's comfort zone — dental is its most successful industrial landing; supports, washing and post-curing are still mandatory (D wrong), and machines and resin both cost more than FDM (A, C wrong).

### 接下来学什么
- [[sls]] —— powder-bed functional parts: SLS
- [[fdm]] —— the cheap and tough contrast: FDM
- [[binder-jetting]] —— powder plus binder, the other route: binder jetting
