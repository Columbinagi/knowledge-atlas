## 816. Metallographic Analysis

- id: `metallographic-analysis`
- 主题: `t8`

### 你可能会说

> Why is the hardness off — look at the structure under the microscope.

### 是什么
Metallographic Analysis samples, mounts, polishes and etches metal, then reads the structure under a microscope — "judge quality by structure", heat-treatment arbitration and failure analysis's microscope-level means. It fills the gap left when composition passes but performance does not: structure is set jointly by composition and process, and it in turn sets properties.

### 别名
Metallographic examination、Microstructure analysis、Optical/SEM analysis (by equipment)、Cross-section metallography (section analysis)

### 正文分点
#### Principle
Metal's structure (grains, phases, precipitates) is invisible to the eye — cut a small sample, mount it in resin, grind and polish to mirror (progressive papers + paste), chemically etch (etchants attacking phases and boundaries at different rates, "carving" relief into the mirror), and the structure appears: grain size, pearlite/martensite/sorbite form, decarburized and carburized layers, crack paths. "Etching reveals structure" is metallography's core trick — a polished face shows nothing until etched. Magnification runs from tens (low-power macro) to a thousand (optical) to tens of thousands (SEM — fractures and micro-detail).

One level down, structure setting properties is accountable: the finer the grains, the larger the total grain-boundary area and the better the strength–toughness balance (the qualitative grain-refinement rule); the finer the pearlite lamellae, the higher the strength and hardness; the coarser the martensite, the worse the toughness and the greater the cracking tendency; carbides linked into a grain-boundary network weaken the boundaries; inclusions are stress concentrators where fatigue cracks usually start.

The structure vocabulary has to be read out of the report language: grains and grain size, ferrite/pearlite/bainite/martensite and retained austenite, the form and distribution of carbides and precipitates, decarburized and case transition zones, non-metallic inclusions — then mapped onto "form–process–property": which structure is this, what cooling rate and holding produced it, and what it means for properties.

Etching revealing structure is electrochemistry: on a polished face the phases reflect light almost alike, so it looks nearly uniform; the potential difference between grain boundaries and phase boundaries makes the etchant dissolve selectively — boundaries etched into fine grooves, some phases darkened or left bright — producing micron-scale relief and tint differences that modulate reflected light, so the structure becomes a black-white-gray image. Changing the observation mode changes the information: bright field for routine structure, polarized light to resolve nodular graphite and some phases, SEM for fracture faces and high-magnification detail.

#### What it makes
Heat-treatment quality's microscope-level judgment: martensite rating (coarse martensite = overheated — scrap grounds), case depth (measured to the half-martensite line — a legal-grade method), decarburized depth, grain-size rating (normalized forgings), spheroidizing grade (annealing quality), inclusion rating (steel cleanliness). Failure analysis's final arbiter: where the crack started, inter- or transgranular growth, fracture faces (SEM's fatigue striations, dimples, cleavage — mechanism's "hard evidence"). "NDT locates, metallography explains" is failure analysis's standard relay (the NDT overview).

On automotive parts: case depth on gears and shafts, induction-hardened case depth, decarburization and structural consistency on bearings and fasteners, porosity and eutectic structure in die castings, the heat-affected zone of welded joints, pores and layer-wise structure in powder-metallurgy and additive parts. Its output is more than a verdict of "pass" — what the structure is, why it formed that way, and by which criterion it is rated all belong in the report.

#### Sampling location is metallography's soul
Metallography is "local information" — cut the wrong spot and it is all wasted: decarb at the surface, case depth cut normal to the surface, failure at the crack origin (the structure near the crack's tip carries the diagnosis), grain size on a representative section. "Sampling is half the diagnosis" — half a metallographer's craft is sample design. Destructiveness is its price (a piece cut away) — hence the complement with NDT: NDT finds where, metallography answers why.

Sample design answers four questions: where to cut (surface, core, weld, HAZ or crack origin), how to cut (section normal to the inspected surface — a skewed cut inflates the apparent case depth), how many spots (multiple fields and sections for a representative value), and how to protect it (do not touch the fracture, do not oxidize the sample, do not burn the structure while cutting). A coupon can represent the process but not the local segregation and flow lines of the part itself.

#### Sample preparation: from cutting to mirror
Sample preparation is a pipeline full of buried traps: cutting must be well cooled and the burned and deformed layer ground away — otherwise the "false martensite" you see was made by grinding heat; mounting is either hot (phenolic resin, heat and pressure) or cold (epoxy curing at room temperature, better edge protection, vacuum impregnation for porous parts); grinding and polishing proceed through papers from coarse to fine, each step rotated ninety degrees to erase the previous scratches, and finish at mirror with diamond or alumina slurry — thin layers and orientation-sensitive samples use electrolytic or vibratory polishing to avoid the mechanically deformed layer.

Prep quality decides the conclusion: a deformed layer makes the case depth unreliable, scratches look like cracks at low power, an edge bevel makes the case depth shrink out of nowhere, over-etching turns boundaries into deep grooves — better to re-prepare than to rate a doubtful sample. Etchants are chosen by material: iron-carbon alloys use nital (a few percent, a typical mix, per lab procedure), stainless and high-alloy steels ferric chloride in hydrochloric acid or electrolytic etching; one parameter set per batch, or ratings are not comparable.

#### Key parameters and typical magnitudes
Metallography's sense of scale has three layers. Optical microscopy resolves detail down to roughly the 0.2 µm order (indicative, limited by wavelength and numerical aperture); finer precipitates and fracture detail need SEM; low power (tens of times) shows segregation, shrinkage cavities and crack paths, optical work commonly runs 50–1000× (typical order), SEM from hundreds to tens of thousands. Grain size, inclusions and uniformity must be averaged over several fields — a single field does not count. Case depth is measured two ways: the metallographic method reads the structure-transition line on a normal section (for carburized parts, to the half-martensite zone), the hardness method uses a micro-hardness traverse to an agreed limit hardness — the two cross-check each other, and both vary with section orientation and prep quality, so the report must state method, load and criterion (per standards and agreement).

#### Rating, criteria and review
Rating translates the observed structure into comparable grades: grain size, inclusions, martensite, decarburized depth, case depth, spheroidizing grade and graphite form. Criteria come from drawings, technical agreements and rating standards; the report must state sampling location and orientation, magnification, etchant, rating and measurement method, the standard's name and the conclusion — miss one item and the conclusion cannot be reproduced. Disputed parts get two-person or two-lab review. Common traps: taking a prep artifact for real structure, taking the apparent depth of a skewed section for the true depth, letting one field stand for the whole part.

#### Typical defects
Prep artifacts read as structure: deformed layers (grinding-heat "false martensite"), over-etched fuzzy boundaries, contaminated SEM samples — prep quality decides credibility. Rating subjectivity: grain size and inclusion ratings eye-compared to charts (raters differ slightly — disputed parts get double or inter-lab review). Overheat criteria: burning vs overheating distinguished (grain-boundary oxidation/melting is burning; coarse grains mere overheating — different scrap levels). Acceptance: "prep quality + rating standards + review mechanism" — the "micro-world's court", where procedure matters as much as findings.

Reading real defects: a decarburized layer is a transition zone with more ferrite and fewer carbides at the surface; overheating shows clearly coarser grains and martensite needles, while burning shows grain-boundary oxidation, melting or even voids — the two carry different scrap levels; a carbide network runs continuously along boundaries and is markedly brittle; banded structure follows the rolling or forging flow lines; coarse stringer inclusions are a common fatigue-crack origin.

#### Metallography in failure analysis
Metallography is the "cause" link in failure analysis and usually pairs with fractography: first read the fracture under SEM for fatigue striations, dimples, cleavage or intergranular faces to fix the failure mode; then section along the crack origin to see whether the crack is inter- or transgranular, and whether the path carries inclusions, decarburization, case defects or a coarse-grained weld zone; energy-dispersive analysis confirms micro-zone composition and corrosion products where needed. The evidence chain must close — fracture, section, composition and mechanical data corroborating each other; with only one kind of evidence, write "tendency", not "conclusion". Failure parts are sampled more strictly: do not touch or rust the fracture, locate non-destructively first, then section.

#### Boundary: what this card covers
This card covers metallography's method only — sampling, preparation, etching, observation, rating and failure sections. Quenching, tempering, carburizing, nitriding, induction hardening, annealing and normalizing belong to [[quenching]], [[tempering]], [[carburizing]], [[nitriding]], [[induction-hardening]], [[annealing]]; hardness numbers to [[hardness-testing]]; non-destructive locating to [[ndt-overview]], three-dimensional internal defects to [[industrial-ct]]; composition to [[spectrometric-analysis]], mechanical properties to [[mechanical-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Metallography: sample, mount, polish, etch — the microscope's field showing grains and phases for structure judgment and failure analysis">
  <circle cx="250" cy="112" r="70" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2.5"/>
  <g fill="none" stroke="var(--brand)" stroke-width="1.4" opacity="0.85">
    <path d="M204 84 L238 76 L258 100 L234 116 Z"/>
    <path d="M258 100 L292 88 L310 116 L282 132 Z"/>
    <path d="M234 116 L282 132 L268 158 L226 150 Z"/>
    <path d="M204 84 L234 116 L226 150 L196 128 Z"/>
  </g>
  <g fill="var(--orange)" opacity="0.6">
    <circle cx="246" cy="106" r="3"/><circle cx="270" cy="112" r="3"/><circle cx="248" cy="138" r="3"/>
  </g>
  <rect x="60" y="66" width="34" height="46" rx="3" fill="var(--surface)" stroke="var(--border)"/>
  <rect x="70" y="52" width="14" height="14" rx="2" fill="var(--gray-4)" opacity="0.7"/>
  <path d="M94 96 L180 110" stroke="var(--gray-4)" stroke-width="1.4" stroke-dasharray="4 3"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="52" y="140">Mounted sample</text>
    <text font-size="12" x="180" y="208">Microscope field: grains + phases</text>
    <text font-size="12" x="60" y="221.4">Sampling is the soul: cut where the question lives</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="76" y1="46" x2="76" y2="62"/>
  </g>
</svg>
```

### 一句话
Sample, mount, polish, etch — read the structure under the lens; every "why" lives in the grains.

### 使用场景
**什么时候用**
- Heat-treatment arbitration (martensite ratings, case depth, decarb, grain size)
- Failure analysis (crack origin, fracture mechanism, structure diagnosis)
- Material acceptance (inclusion ratings, structure-consistency sampling)
- Process development (new processes' structural validation)
- Case depth and structure acceptance for carburized and induction-hardened parts (batch sampling)
- Heat-affected-zone structure rating on welded joints

**什么时候不用**
- Ordinary dimensional acceptance wanting no structure (CMM)
- Surface flaw screening (NDT is faster — metallography arbitrates, not screens)
- High-volume in-line full inspection (destructive and too slow for takt — NDT and hardness sampling instead)
- Mechanical property numbers directly (tensile, impact and fatigue tests are more authoritative)

### 主线位置
当前: 1
标题: Metallography flow
说明: Sample — mount — polish — etch — observe

1. Sample —— cut at the most diagnostic spot (cooled against heat effects)
2. Mount —— resin-mounted, edges protected
3. Grind and polish —— papers in sequence, polished to mirror
4. Etch —— the etchant "carves" the structure out
5. Observe and rate —— optical/SEM; rated against standards

### 容易混淆
- vs **NDT**：non-destructive locating vs sectioning for cause — NDT finds where (no damage, 100% possible); metallography answers "why" (destructive, deep, local); in failure analysis they relay ("NDT locates, metallography explains"). The difference is destructiveness and information level.
- vs **CMM Measurement**：structure vs geometry — metallography reads internal structure; CMM reads external dimensions; "metallography owns material, CMM owns size". The difference is the inspected object.
- vs **Spectrometric Analysis**：structure vs composition — the spectrometer says "which elements"; metallography says "what structure they built" — same chemistry, different structure, worlds apart in properties (heat treatment's whole meaning). The difference is chemical vs physical level.
- vs **Hardness Testing**：structure quantity vs mechanical quantity — metallography answers "what the structure is and where its boundary lies", hardness answers "how hard this point is"; case-depth judgment often runs both paths (the metallographic section for the half-martensite zone, micro-hardness for the limit hardness), but a hardness curve cannot draw grain or carbide morphology. The difference is quality vs quantity.

### 选择题
Why is a carburized gear's "case depth" legally measured by metallography (or hardness traverse) rather than a thickness gauge?
- A. Metallography machines are cheaper
- B. Case depth is defined on the structure/hardness gradient (distance to half-martensite) — only a metallographic section (or micro-hardness traverse) can measure this "metallographic depth"; no single-point gauge substitutes
- C. Thickness gauges only measure coatings
- D. Metallography does not destroy the part
答案: B
解析: "Depth" here is a metallographic concept — the case's edge is a hardness/structure gradient line, and the etched section plus hardness traverse is the legal path; metallography is precisely destructive (D backwards), and thickness gauges measure coatings (C true but no substitute for case measurement).

### 接下来学什么
- [[cmm-measurement]] —— the inspection family's close: CMM
- [[ndt-overview]] —— the non-destructive contrast: NDT overview
- [[spectrometric-analysis]] —— beyond structure, ask composition: spectrometry
- [[hardness-testing]] —— the mechanical quantity beyond structure: hardness testing
- [[quenching]] —— the process metallography verifies most: quenching
