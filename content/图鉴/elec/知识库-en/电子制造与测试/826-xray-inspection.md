## 826. X-ray Inspection

- id: `xray-inspection`
- 主题: `t8`

### 你可能会说

> BGA balls hide under the device — which machine can "see through" them?

### 是什么
X-ray inspection (X-rays penetrate the PCBA and project onto an imager, revealing the internal quality of occluded joints — BGA balls, hidden seams, hole fill all visible) is the complement to optical detection's blind spots. It exists because anything "unseeable" (under BGAs, under QFN thermal pads, inside bore fill) defeats AOI, and X-ray's penetrating imaging covers that layer. What it measures is not "can we see it clearly" but "can the grayscale difference after penetration be translated by criteria into pass or fail" — the image is the raw material; the criteria and thresholds are the conclusion.

### 别名
X-ray inspection、X-ray imaging、See-through inspection、AXI (automated X-ray inspection)、radiographic inspection、non-destructive X-ray testing

### 正文分点
#### Principle
Imaging and interpretation: X-ray transmission depends on material density and thickness (solder absorbs strongly, copper in between, plastic weakly) — a joint's grayscale outline is the projection of its "internal shape". 2D transmission (vertical projection — overlapping structures produce layered shadows) and 3D tomography (layered scanning — removes overlap and sees each joint, precise but slow). Interpretation keys: BGA ball "voids" (gas bubbles inside joints — hollow rings), bridging (adjacent balls' projections connected), pseudo joints (ball and pad never fused — a grayscale break), and through-hole fill continuity (solder column in the bore).

Where the grayscale comes from: X-rays are absorbed exponentially as they pass through material; heavy elements and thick stock absorb more, light elements and thin stock less. A joint is mostly tin; the substrate and molding compound are light elements such as carbon, hydrogen and oxygen; copper foil is heavy but thin — so a ball shows up as a dark solid disc, a void as a light disc, and inner copper layers as thin lines. Tube voltage sets the trade-off between penetration and contrast: higher voltage penetrates better but shrinks the absorption difference between materials; lower voltage gives better contrast but may not penetrate. Use low voltage for thin boards and fine joints, and raise it for thick boards and power devices (typically tens to just over a hundred kV, indicative).

#### Imaging chain
Three parts: the source (an electron beam hits a target; a smaller focal spot gives a sharper image, and industrial inspection mostly uses microfocus sources), the motion system (the board translates, tilts or rotates between source and detector), and the detector (a scintillator converts X-rays into light which is then read out; pixel pitch is typically in the tens to a little over a hundred micrometers, indicative). Geometric magnification equals source-to-detector distance divided by source-to-object distance: the closer the object to the source, the larger and sharper the projection, but the smaller the field of view and the higher the dose — field of view and resolution cannot both be maximized. A whole board can only be run at low magnification; viewing one BGA requires zooming in, and zooming means tiled scanning and a longer cycle. Image quality is also judged on two rulers, spatial resolution and contrast sensitivity, verified with a phantom.

#### 2D, oblique views and 3D: breaking the overlap
2D transmission is a single vertical projection: every layer of the board is pressed together. Overlap can produce two kinds of error — stacked layers forming a spot that "looks like a defect", or a real defect hidden by another structure. An oblique view shoots again from an angle; structures at different depths shift by different amounts, so parallax separates layers, at the cost of occlusion and edge blur. True layer separation needs 3D: laminography reconstructs the focal plane from projections over a limited angle, while CT rotates a full circle and reconstructs the cleanest slices but is slow, suited to sampling and failure analysis. The price of 3D is time and artifacts: voxels from ten to a few tens of micrometers (indicative), tens of seconds to several minutes per board; metal shadowing, beam hardening and board warpage leave streaks and false layers. Use 2D to find a suspicion and 3D to confirm — never scrap a board on a 2D spot alone.

#### What it does
Hidden-joint quality checks (BGA/QFN/through-hole — full coverage of AOI blind spots), process-development verification (confirming internal joint structure for new alloys and new parts — a "non-destructive stand-in" for cross-sections), and the middle layer of failure analysis (the core of the non-destructive stage, see [[field-failure-analysis]] — look inside before deciding to dissect).

#### Key metrics or failure modes
Four anchors: void rate (the share of voids in a BGA joint — large voids hurt thermal and mechanical strength; standards carry threshold concepts), inspection cycle (2D fast, 3D slow — volume versus sampling), interpretation consistency (human versus assisted machine judgment — algorithms reduce misses), and calibration and shielding (X-ray source energy calibration — lead shielding and radiation safety are mandatory). Typical failure scene: "voids concentrate at the center of large thermal pads" — common on thermal pads (ground vias vent poorly — gas trapped at the center during reflow); improvement points to pad breakout design and the reflow profile. "2D overlap misjudged" — stacked structures overlap; 3D tomography resolves it.

Two more typical failures: "overall void rate high" — check the solder-paste lot, reflow profile and pad contamination first, then whether equipment parameters were changed (a change in voltage or exposure shifts the grayscale threshold with it); "X-ray passed but the cross-section finds head-in-pillow" — 2D is least sensitive to "touching but not fused", so back it up with oblique/3D contour clues plus sampled cross-sections.

#### What and how to judge
Four things to read on a BGA: ball shape and size, internal voids (size and position of low-grayscale spots), the ball-to-pad interface (whether the ball bottom has a waist and a wetting contour), and whether adjacent balls are connected (bridging). For QFN and bottom-terminated parts, read voiding under the thermal pad and the fillet at the edge — voids under a large bottom pad are critical to thermal conduction and mechanical strength. For through-holes, read the continuity and fill ratio of the solder column (a common industry figure is around 75 percent of hole depth, subject to the product standard, indicative). For pseudo joints and head-in-pillow, 2D clues are limited; confirmation usually needs cross-sectioning or dye-and-pry — X-ray screens and locates, it does not issue the final verdict.

The other half of judgment is "not judging": rule out false defects first — board warpage defocuses the image, metal lids inside parts, shields and connector shells both occlude and produce artifacts, and 2D overlap and 3D metal streaks both create spots that "look like voids".

#### Voids: from gas to criteria
The physical source of voids is "gas that did not escape": solvents and flux in the solder paste volatilize as the paste heats, and if the melting front seals the gas inside the joint, a bubble remains. The factors form a chain: metal content and powder oxidation in the paste, flux activity and venting behavior, the soak and dwell of the reflow profile, contamination on pad and part surfaces, and the venting path — thermal pads, vias and solder-mask openings all change where the gas goes. Criteria cannot be a single number: two voids at the same twenty percent, one centered on the pad and one scattered at the edge, mean different reliability; when the joint is on a thermal path, a void hurts thermal resistance far more than on a signal joint. The denominator must also be aligned first: a 2D projected-area ratio and a 3D volume ratio are not the same number — the same ball can differ by a noticeable margin. Improve by mechanism: change stencil apertures and venting, adjust the reflow profile, switch to a low-outgassing paste, and if needed go to vacuum reflow — vacuum degassing is the most direct fix for large thermal pads, with equipment and cycle-time costs counted separately.

#### Line position and cycle time
X-ray usually sits after reflow and AOI, and before ICT and coating: joints are formed, the board is clean, parts are not covered by mechanical hardware, so internal structure is at its most readable; after coating, a low-atomic-number conformal coat barely blocks X-rays (filled coats are another matter), but re-judging and rework get harder, so conclusions are generally fixed before coating ([[conformal-coating]]). Full or sampling inspection is set by risk: automotive high-reliability BGAs, power devices and through-holes are often inspected fully or by stratified sampling, while ordinary boards rely on sampling plus re-judgment of anomalies; 2D is fast and suits in-line full inspection, 3D is slow and suits first articles and failure analysis. Cycle time is a hard constraint — the per-board imaging time of an in-line tool must be shorter than the line takt time.

#### Calibration, shielding and safety
On the equipment side, calibrate geometry regularly (magnification and field of view), calibrate the detector (bad pixels and gain), check the source's condition (tube-current drift, focal-spot degradation), and use a standard phantom to confirm that the minimum detectable size and contrast sensitivity have not drifted; temperature and vibration both shift the image. On the people side it is mandatory: lead shielding and interlocks (the beam cuts off the moment a door opens), warning signs and dose monitoring in the operating area, personal dosimeters and periodic leakage surveys, operator qualification and training; installation and use follow local radiation-protection regulations (specific clauses depend on the jurisdiction; this card does not expand them).

#### Place in failure analysis
In a failure-analysis chain, X-ray belongs to the non-destructive stage: appearance and electrical tests first, then X-ray to look inside, and only then decide whether and where to cut ([[field-failure-analysis]]). Its value is turning destructive analysis from "blind cutting" into "targeted cutting"; its boundary is that it cannot see head-in-pillow or closed cracks, which are insensitive to projection, nor measure intermetallic thickness or grain — those belong to cross-sectioning, dye-and-pry and microscopy. Fatigue cracks from vibration and thermal cycling are often visible only after they open up ([[vibration-fatigue]]).

#### When not to use it
Appearance-class defects (offsets, missing parts, polarity — AOI is faster and cheaper); electrical parameters (continuity, values — ICT territory); this card covers "the see-through layer of internal structure".

#### Boundary
Boundary: this card covers only X-ray inspection's imaging physics, equipment and image chain, the 2D/oblique/3D trade-off, judging and void criteria, line position and safety. Appearance and paste belong to [[spi-aoi]], electrical parameters to [[ict-testing]], joint formation and the process side of voids to [[reflow-soldering]], through-hole and press-fit to [[press-fit-and-tht]], coating to [[conformal-coating]], the failure-analysis flow to [[field-failure-analysis]], rework and yield to [[yield-rework]], traceability to [[traceability-mes]], and board fabrication to [[pcb-fabrication]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="X-ray: penetrating imaging reveals BGA voids and bridging; 2D fast with overlap, 3D tomography accurate but slow; void rate and cycle time flagged">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">X-ray: seeing inside joints AOI cannot</text>
  <g>
    <rect x="40" y="44" width="150" height="62" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <circle cx="75" cy="66" r="7" fill="var(--surface)" stroke="var(--border)"/>
    <circle cx="105" cy="66" r="7" fill="var(--surface)" stroke="var(--border)"/>
    <circle cx="135" cy="66" r="7" fill="var(--surface)" stroke="var(--border)"/>
    <circle cx="75" cy="92" r="7" fill="var(--surface)" stroke="var(--border)"/>
    <circle cx="105" cy="92" r="9" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <circle cx="105" cy="92" r="3" fill="none" stroke="var(--orange)"/>
    <circle cx="135" cy="92" r="7" fill="var(--surface)" stroke="var(--border)"/>
    <text x="115" y="46" font-size="12" fill="var(--text-2)">BGA ball projection</text>
    <text x="105" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">hollow ring = void</text>
  </g>
  <g font-size="9" fill="var(--text-2)">
    <rect x="210" y="44" width="80" height="30" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="250" y="63" text-anchor="middle">2D: fast · overlap</text>
    <rect x="296" y="44" width="80" height="30" rx="5" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="336" y="49" text-anchor="middle">3D: accurate · slow</text>
  </g>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="120" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="118.8" y="138" text-anchor="middle">Reads: voids · bridge · pseudo joint</text>
    <text font-size="12" x="114" y="154" text-anchor="middle">bore fill continuity</text>
    <rect x="206" y="120" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="286" y="124" text-anchor="middle">Voids center on thermal pads</text>
    <text font-size="12" x="286" y="154" text-anchor="middle">poor venting → breakout redesign</text>
  </g>
  <rect x="34" y="174" width="332" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="217.8" y="191" font-size="12" fill="var(--text-2)" text-anchor="middle">In failure analysis: non-destructive X-ray before cross-sectioning</text>
  <text x="200" y="214" font-size="12" fill="var(--text-2)" text-anchor="middle">radiation safety and source calibration are mandatory</text>
</svg>
```

### 一句话
X-ray uses penetrating imaging to see the "AOI blind zone" — BGA voids, bridging, bore fill; voids centered on large thermal pads usually come from poor venting, and in failure analysis X-ray always precedes the cross-section. It gives structural evidence, not electrical or material conclusions; confirm 2D suspicions with 3D, and align the judging criteria before talking about pass or fail.

### 使用场景
**什么时候用**
- Volume sampling or full inspection of hidden joints (BGA/QFN/through-hole)
- Confirming internal joint structure when new alloys or parts are introduced
- The non-destructive stage of failure analysis (look inside before dissecting)
- Quantifying and trending void rate and bore fill (SPC and process drift)
- First-article internal structure confirmation after a line, material or profile change
- Oblique/3D review of 2D suspicions and false-defect screening

**什么时候不用**
- Appearance defects — AOI is faster and cheaper
- Electrical parameters — ICT territory
- Head-in-pillow, closed cracks, intermetallic thickness — cross-sectioning and microscopy territory
- Ordinary boards with a stable process well inside limits — full inspection is not worth it

### 主线位置
当前: 3
标题: Electronics manufacturing chain: bare board to delivery
说明: X-ray is the see-through complement in "inspection and screening"

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **X-ray versus AOI**：X-ray "sees inside" (occluded joints), AOI "sees appearance" — complementary visibility, different cost and cycle.
- vs **Void versus pseudo joint**：void "a gas bubble inside a formed joint" (it joined, with a cavity), pseudo joint "ball and pad never fused" — entirely different severity.
- vs **2D versus 3D**：2D "fast, but stacked structures overlap", 3D "layered, overlap-free, accurate but slow" — volume cycle versus interpretation accuracy.
- vs **X-ray versus cross-section**：X-ray "non-destructive, can inspect everything, locates a specific ball", cross-section "destructive, shows the interface and intermetallics" — the former screens and locates, the latter confirms.

### 选择题
A BGA's void rate is high under its thermal pad, with voids concentrated at the pad center. The soundest improvement?
- A. Raise X-ray resolution and keep observing
- B. Improve pad breakout/ground-via venting and the reflow profile — center voids come from trapped gas during reflow; the cure is pad design and the process window
- C. Increase placement pressure
- D. Swap AOI equipment
答案: B
解析: Center voids arise from "gas trapped at the large-pad center with no exit" — via placement (venting) and profile wetting timing are the levers; observing (A) and wrong-equipment swaps (D) fix nothing.

### 接下来学什么
- [[field-failure-analysis]] —— X-ray's place in the non-destructive stage
- [[vibration-fatigue]] —— the mechanical-stress view of joint reliability
- [[spi-aoi]] —— the appearance-side complement
- [[reflow-soldering]] —— the process side of voids and wetting
- [[ict-testing]] —— the electrical-side complement

### 来源
- X-ray inspection application guide (name reference)
- Joint void-rate assessment standards (name reference)
