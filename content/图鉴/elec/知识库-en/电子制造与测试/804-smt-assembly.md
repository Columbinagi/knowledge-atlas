## 804. Surface Mount Technology (SMT)

- id: `smt-assembly`
- 主题: `t8`

### 你可能会说

> The dense tiny components on a modern board — how do they get "placed" on?

### 是什么
Surface mount technology (paste printing, high-speed placement machines setting components precisely onto pads, then reflow soldering all of them in one pass) is the mainstream assembly process of modern electronics. It exists because components keep shrinking and multiplying — manual soldering stopped being possible long ago; placement accuracy and paste-volume control directly decide joint quality.

### 别名
SMT、Placement process、Surface-mount assembly、Placement line

### 正文分点
#### Principle
Three core steps: paste printing (a stencil deposits a metered amount of paste onto pads — the first decision of solder volume) → component placement (the machine picks components, vision-centers them, places them precisely — accuracy is the synthesis of machine and feeder stability) → reflow (the whole board enters the furnace to melt and solidify, see [[reflow-soldering]]). Supporting steps: stencil design (aperture shape and area ratio decide paste release), paste management (cold storage and thawing, viscosity and use life), first-article confirmation (mandatory on every change of material or board). Fine-pitch parts (QFN/BGA class) have a narrow volume window — stencil and print parameters are the key variables.

When printing, the squeegee forces paste into the apertures; after the stencil lifts, the paste stays on the pad by its own tack. During placement it acts as a temporary adhesive holding the part on the pad. During reflow the flux cleans the oxide film, the alloy powder melts, wets, and forms intermetallic compounds.

Fault tolerance is not uniform — solder volume is the most sensitive variable, which is why SPI guards it separately (see [[spi-aoi]]); part of a position offset can be self-aligned away during reflow, but only when both ends wet well — otherwise the offset survives, or even grows into a tombstone.

#### What it does
High-density assembly (double-sided placement, fine pitch, 01005-class tiny parts), high-speed mass production (tens of thousands of points per hour), mixed-line production (model changeover — programs and feeders switch quickly).

It is also the busiest node in the manufacturing chain: printing, placement, inspection and reflow run as one line, and whichever step sets the cycle time becomes the bottleneck — so capability also depends on line balance and changeover time (see [[npi-ramp]]).

#### Key metrics or failure modes
Four anchors: placement accuracy (offset and rotation — the synthesis of vision and mechanics), paste-print quality (volume, position, shape — SPI guards this gate, see [[spi-aoi]]), feeder stability (bent tape, clogged nozzles — the main source of downtime and discard), changeover error-proofing (part number versus work order check — wrong material is a batch-scale accident). Typical failure scene: "BGA pseudo-joints in batches" — commonly under-printing or improper paste thawing (activity degraded); X-ray and cross-section locate it (see [[xray-inspection]]). "High discard rate" — worn nozzles or deformed tape; maintenance and incoming checks together.

The failure chain is fixed: insufficient thawing → moisture and solvent flash off during reflow → solder beads and insufficient solder; a poorly designed stencil aperture → weak release → fine-pitch starvation → BGA pseudo-joints. Most SMT criteria are about whether a process indicator has drifted, not about a finished-good verdict.

#### Key parameters and typical magnitudes
Chip components commonly run from the 0402 class (about 1.0 × 0.5 mm) and 0201 class (about 0.6 × 0.3 mm) down to the 01005 class (about 0.4 × 0.2 mm); fine-pitch leads are commonly in the 0.5, 0.4, 0.3 mm class, and BGA ball pitch usually in the 0.8 down to 0.4 mm class. Process capability is defined by "smallest part plus finest pitch", not by an average.

Stencil thickness is commonly 0.10–0.15 mm class, and 0.08–0.12 mm class for fine-pitch boards; the empirical printability criteria are an area ratio of at least 0.66 and an aspect ratio of at least 1.5 (an empirical convention, not a mandatory standard). Placement accuracy is commonly in the ±0.05 mm class (chip parts) down to the ±0.025 mm class (fine pitch), with more precise models within ±0.02 mm — all subject to the machine datasheet and acceptance measurements, and mostly quoting the combined accuracy with vision centering. Discard-rate targets are commonly a few per mille. The theoretical paste volume is aperture area × stencil thickness × release efficiency; the actual value comes from SPI.

#### Stencil and paste: the two gates of solder volume
The stencil is the first gate of solder volume: a stainless thin plate tensioned in a frame, with apertures one-to-one with the pads, commonly laser-cut plus electropolished, and electroformed for fine pitch. Apertures do not copy the pads: BGAs are commonly opened at 80–90% of the pad, trading volume for bridging margin; large pads are split or grid-opened to keep parts from floating during reflow; anti-bead apertures are inset at the edges.

Paste is the second gate, and its state is itself a parameter. The alloy powder sets the melting point: lead-free SAC melts around 217–220°C class (depending on composition); leaded paste melts lower but is constrained by regulations and customer requirements. The flux decides oxide removal and residue: no-clean leaves little residue, but its compatibility with later conformal coating must be confirmed separately (see [[conformal-coating]]). Finer powder suits smaller apertures but oxidizes more easily.

The management routine is fixed: cold storage, thawing to room temperature before opening (to prevent condensation), recording the open and use windows; the dwell from printing to reflow is also controlled. Insufficient stencil tension drifts alignment, and dirty stencil bottoms carry solder beads onto the next board; stencil ID, paste lot and use count together form the most basic traceability unit of the SMT segment (see [[traceability-mes]]).

#### Placement segment: vision, accuracy and feeding
A placer's work splits into four things: locating, picking, centering, placing. Locating uses fiducials on the board — global fiducials for the panel, local ones next to fine-pitch devices; picking uses a feeder to feed tape and vacuum to hold the part; centering uses vision to look at the part on the nozzle, compute offset and rotation, and compensate when placing; placing presses down at program coordinates — too deep squeezes paste out, too shallow may not hold the part.

Modern machines mostly use flying vision: the part is photographed while moving and no cycle time is spent. Accuracy has two distinct notions: repeatability is the spread of repeatedly placing at one spot, placement accuracy is the accuracy relative to the theoretical position after vision centering — datasheets mostly quote the latter. Deformed tape, worn nozzles and weak vacuum all raise the discard rate; a high discard rate means pick positions are drifting, and the same batch may show both missing parts and offsets.

#### Line organization and process window
A typical SMT line is: loader → printer → SPI → placer → reflow oven → AOI → unloader. Double-sided assembly passes twice: place side A and reflow, then flip, place side B and reflow again; on the second pass large heavy parts tend to drop or shift, commonly fixed with red glue or handled by scheduling.

The process window is set by several knobs together: squeegee angle (commonly 45°–60°), pressure, print speed, separation speed (slow separation helps release) and snap-off; placement press depth, speed and vacuum; ambient temperature and humidity (commonly 20–26°C, 40–60%RH class, per process documents). Parameters are tuned around the smallest part and the finest pitch together, and are revalidated on every product change. Changeover time, panel carriers and first-article confirmation also count toward capability; automotive customers often require process-capability indicators (commonly measured as CPK).

#### Quality and defects (failure criteria)
Five defect families are common. Tombstoning lifts one end of a part; in essence the wetting forces at the two ends are unbalanced — one end melts and wets first, and surface tension pulls the part up; the causes are asymmetric heat or copper area, uneven paste, placement offset, solderability differences and too-fast preheat. Bridging connects adjacent joints with solder, mainly from too much paste or too small a gap; paste slump, excessive placement pressure and oversized apertures raise the odds. Solder beads are fine balls scattered on the board, common with insufficient thawing (moisture), dirty stencil bottoms and wrong print parameters. Missing, wrong, reversed and flipped parts mostly come from feeding, programs and nozzles. A pseudo-joint may look normal while the interface has formed no reliable metallurgical bond — especially hidden on BGAs, where the verdict comes from X-ray, cross-section or dye penetrant (see [[xray-inspection]]).

On criteria: appearance is graded by industry assembly acceptance standards, and the class is assigned by the customer contract and product specification — this card gives no dimensional limits; process criteria live in SPI, placement data and discard rate, where a trend alarms earlier than end-product sampling. Defect disposition and root-cause closure belong to [[yield-rework]].

#### Automotive-specific constraints
Automotive requirements are harsher: joints must survive temperature cycling and vibration over the vehicle's life, and thermal-fatigue cracking is the main failure mode — temperatures commonly in the -40 to 125°C class (per component specification); the thermal-expansion mismatch between solder and copper, and between component and board, accumulates cyclic strain in the joint, and an over-thick intermetallic layer further accelerates embrittlement. Moisture control is stricter too: moisture-sensitive components expand water vapor during reflow and can delaminate or even crack; overdue or damp parts are baked per supplier requirements before going on the line (see [[incoming-quality]]).

Coating compatibility, ESD protection and full traceability are covered in [[conformal-coating]], [[esd-manufacturing-control]], [[traceability-mes]].

#### When not to use it
Large-pitch through-hole parts and connectors (high mechanical-strength demands) — the through-hole route (see [[press-fit-and-tht]]); this card covers only the "place" segment, and soldering quality lives in the reflow card.

SMT answers only "was it placed accurately and is the volume enough": why a joint cracks or voids is a matter of reflow profile and solder (see [[reflow-soldering]]); line capacity and changeover belong to [[npi-ramp]], and single-board rework to [[yield-rework]]. Treating SMT as a synonym for soldering quality leads you to blame the wrong process.

#### Boundaries and adjacent content
This card covers only the two segments of printing and placement: volume, position, feeding, error-proofing and placement-segment defects.

Adjacent topics belong to their own cards: reflow profiles and joint formation in [[reflow-soldering]], print and post-solder vision inspection in [[spi-aoi]], hidden joints and voids in [[xray-inspection]], through-hole and press-fit in [[press-fit-and-tht]], wave and selective soldering in [[wave-selective-soldering]], PCB fabrication in [[pcb-fabrication]], the whole chain sequence in [[pcba-flow]], yield and rework in [[yield-rework]], traceability and MES in [[traceability-mes]], conformal coating in [[conformal-coating]], incoming quality in [[incoming-quality]], new-product introduction in [[npi-ramp]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three SMT steps: paste printing (stencil metering), component placement (vision centering), reflow (whole-board melting); paste volume and accuracy flagged as the two quality sources">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">SMT: print, place, reflow</text>
  <rect x="6" y="32" width="112" height="83" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="62" y="47" font-size="12" fill="var(--text-2)" text-anchor="middle">Paste printing</text>
  <text x="62" y="62" font-size="12" fill="var(--text-2)" text-anchor="middle">stencil metering</text>
  <text x="62" y="77" font-size="12" fill="var(--text-2)" text-anchor="middle">· area ratio</text>
  <text x="62" y="92" font-size="12" fill="var(--text-2)" text-anchor="middle">SPI guards the</text>
  <text x="62" y="107" font-size="12" fill="var(--text-2)" text-anchor="middle">volume</text>
  <rect x="134" y="32" width="112" height="83" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="190" y="47" font-size="12" fill="var(--text-2)" text-anchor="middle">Placement</text>
  <text x="190" y="62" font-size="12" fill="var(--text-2)" text-anchor="middle">vision centering</text>
  <text x="190" y="77" font-size="12" fill="var(--text-2)" text-anchor="middle">· precise set</text>
  <text x="190" y="92" font-size="12" fill="var(--text-2)" text-anchor="middle">discard-rate</text>
  <text x="190" y="107" font-size="12" fill="var(--text-2)" text-anchor="middle">monitoring</text>
  <rect x="262" y="32" width="132" height="83" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="328" y="62" font-size="12" fill="var(--text-2)" text-anchor="middle">Reflow</text>
  <text x="328" y="77" font-size="12" fill="var(--text-2)" text-anchor="middle">whole-board melting</text>
  <text x="328" y="92" font-size="12" fill="var(--text-2)" text-anchor="middle">another card</text>
  <path d="M 118 74 h 16 M 246 74 h 16" stroke="var(--gray-4)"/>
  <rect x="6" y="125" width="186" height="38" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="99" y="140" font-size="12" fill="var(--text-2)" text-anchor="middle">Paste volume = joint source</text>
  <text x="99" y="155" font-size="12" fill="var(--text-2)" text-anchor="middle">under-print → pseudo joint</text>
  <rect x="196" y="125" width="194" height="38" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="293" y="140" font-size="12" fill="var(--text-2)" text-anchor="middle">Changeover check = batch gate</text>
  <text x="293" y="155" font-size="12" fill="var(--text-2)" text-anchor="middle">part number vs work order</text>
  <text x="200" y="180" font-size="12" fill="var(--text-2)" text-anchor="middle">paste stored cold · thaw before opening</text>
  <text x="200" y="200" font-size="12" fill="var(--text-2)" text-anchor="middle">fine pitch: stencil design is the key variable</text>
</svg>
```

### 一句话
SMT places tiny parts at high density via "print, place, reflow" — paste volume and placement accuracy are the two joint-quality sources, and changeover error-proofing is the batch-accident gate.

### 使用场景
**什么时候用**
- SMT process review for a new board (stencil, paste, placement programs)
- Attribution of placement-segment problems like "pseudo joints", "tombstones", "high discard"
- Process planning for double-sided and mixed lines
- Validation of a stencil, paste or placement-program change
- First-article confirmation and process-capability review for automotive customers

**什么时候不用**
- High-current connectors needing mechanical fixing — through-hole and press-fit
- Joint-quality problems themselves — the reflow card
- Single-board rework — the yield and rework card
- Line capacity and changeover planning — the NPI card

### 主线位置
当前: 2
标题: Electronics manufacturing chain: bare board to delivery
说明: SMT is the core process of the "placement and soldering" segment

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **SMT versus reflow**：SMT is the assembly method "putting parts on the board" (printing and placement included), reflow is the soldering step within it — method versus step.
- vs **Paste printing versus dispensing**：printing meters in batch through a stencil, dispensing reinforces or underfills — the volume mainline versus an auxiliary step.
- vs **Tombstone versus bridging**：tombstone lifts one end (uneven heating and paste imbalance), bridging connects neighbors (too much paste) — the "too little" and "too much" poles of solder volume.
- vs **Solder paste versus red glue**：paste is a soldering material that melts into a joint during reflow; red glue is an adhesive that holds chip parts on the board before wave soldering and does not melt in the oven — one joins, the other only holds.

### 选择题
A batch of BGAs shows "pseudo joints after reflow"; AOI cannot see inside a BGA. In the paste loop, what should be confirmed first?
- A. Whether the placer's nozzles are worn
- B. Whether print volume meets spec, and whether the paste thawed to room temperature before use (improper thawing degrades activity — a common root cause)
- C. Whether shop lighting is sufficient
- D. The board fab's hole copper
答案: B
解析: For BGA pseudo joints the first suspects are solder volume and paste state — SPI data for print volume, management records for thawing; nozzle wear (A) causes offset rather than pseudo joints, and hole copper (D) is a substrate issue with weak relevance to leadless BGA joining.

### 接下来学什么
- [[reflow-soldering]] —— the soldering step after placement
- [[spi-aoi]] —— the two vision checks around printing and soldering
- [[xray-inspection]] —— inspection of hidden joints like BGA

### 来源
- SMT process textbook (name reference)
- IPC assembly acceptance standards (name reference)
