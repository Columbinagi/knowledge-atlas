## 826. Roller Burnishing

- id: `burnishing`
- 主题: `t8`

### 你可能会说

> A crankshaft fillet against fatigue — roll in deep compression.

### 是什么
Roller burnishing presses a hard roller over the work's skin under controlled force, plastic deformation planting residual compressive stress while polishing the surface — the forming-class post-treatment that finishes and strengthens regular faces in one step. It makes no chips and removes no material; its essence is work hardening turned into a controlled operation: force, path and passes fixed by the process card, so the compressive layer's peak and depth can be produced as designed.

### 别名
Surface rolling、Roller rolling、Ball burnishing (the ball variant)、Deep rolling (the fillet-deep variant)、Surface burnishing (the finishing-leaning variant)、Deep roll

### 正文分点
#### Principle
A hard roller (or ball) presses the surface under controlled force and rolls along the feed direction — beneath the contact, skin metal is pressed to yield and deforms plastically: micro-peaks pressed into valleys, roughness markedly filled and brightened; the plastic flow also distorts surface grains and raises dislocation density, and after cooling (elastic recovery) the skin retains residual compressive stress. "Finishing" and "strengthening" come from the same pass — no chips, no material removed, pure plastic forming. Beneath it is work hardening's mechanism deliberately employed: deformation strengthening plus compressive protection, a double lock against fatigue.

Roller and work make narrow line contact (a ball makes point contact); the compressive stress must exceed the yield strength before the skin flows plastically; force, roller diameter and hardness together decide how deep it presses — deep rolling uses a large roller at high force, finishing rolling low force over several passes. Quasi-static loading makes the force measurable, adjustable and closed-loop, more controllable than peening's random impacts.

The stress field remains through self-equilibrium: the skin is rolled longer, the elastic core holds it back, so after unloading the skin sits in compression and the core in tension; the compressive layer runs far deeper than the flattened peak height — brightening is only a by-product, and a thin wall without an elastic core to push against cannot hold the compression.

#### Why it beats fatigue
Fatigue cracks nearly always start at the surface: tension helps them open and grow. Rolling's residual compression acts as a pre-armed "counter-force" in the skin — service tension must first cancel it before a crack can open, multiplying fatigue life; the polished surface also removes stress concentration's micro-notch roots. The classic is deep rolling the crankshaft fillet: the fillet is the crank's bending-moment hotspot, and rolling that ring with compression is the engine crank's key fatigue operation; cylinder bores' inner rolling and lead-screw OD rolling work the same way. The compressed layer's depth tracks force and passes — deeper and more controllable than shot's, one facet where its anti-fatigue contribution tops peening.

A fracture-mechanics view: compression pushes the effective stress ratio down, so the crack-opening driving force falls short, initiation is delayed and short cracks are pressed closed; the premise is enough depth — if a deeper burr or grinding-burn layer sits beneath a shallow layer, cracks will initiate below the layer.

A worked example (indicative): with service tension of 0 to +250 MPa and −500 MPa skin compression, the skin actually cycles between −500 and −250 MPa, in compression throughout; at only −100 MPa compression a tensile segment remains. Compression also relaxes with cycling and at high temperature (steel roughly above 200–300 °C, aluminium around 100–150 °C, an industry rule of thumb).

#### What it can and cannot do
Regular, reachable surfaces are its ground: ODs, fillets, flats, straight bores (rolling heads deep in cylinders). Finish gains are marked, often replacing a grinding or honing pass — the cylinder bore's "turn, then roll to size" route. Its limits mirror that: complex curves, groove corners, odd cavities give the roller no path; high-hardness stock will not yield (plastic deformation's precondition); thin walls distort under rolling force. Three boundaries in one line: regular faces, ductile material, thick-enough walls.

On the material side: ductile steels and aluminium/copper alloys gain clearly; cast iron crushes at its graphite flakes; hardened surfaces will not roll and need tempering first or a switch to grinding plus peening; stainless steel hardens so fast that the number of passes must be controlled.

#### Typical defects
Flaking or spalling at the surface: force too high or passes too many, the skin deformed past its limit, flakes lifting and roughness jumping — not repairable. Chatter and waves: unstable force or feed leaves regular ripples; a wavelength that follows feed points to the feed drive, one that follows spindle speed to spindle or roller eccentricity.

Weak strengthening: force too low or passes too few, compression and hardness short of target; insufficient overlap leaves narrow unrolled bands — invisible to the eye while the compressive field is broken. Scratches and galling: poor lubrication or a damaged roller turns rolling into scraping, and excessive speed can burn the surface.

Size and form: over-pressure brings ovality and taper, thin walls bulge, and pressure dropping abruptly as the roller leaves the end collapses the edge. Acceptance's trio is "roughness, surface hardness, residual stress" — the anti-fatigue promise must be paid in compression data; add appearance and size/form and none of the five may be missing.

#### Key parameters and typical magnitudes
Rolling force is the first parameter: too little only burnishes without enough compression, too much flakes and distorts; it depends on the material's yield, roller size and target compression, so trials usually start from a medium force. Small and medium parts commonly run in the hundreds to thousands of newtons, deep rolling into the thousands and above (typical magnitude, indicative, per equipment and trials); pressure gauges must be calibrated regularly with a force dynamometer, or the same gauge reading at a different real force will drift the batch.

Feed and speed decide how evenly the surface is pressed: a small feed gives high overlap and a finer surface but slower work, while too large a feed leaves a helical band; common values are a few hundredths to a few tenths of a millimetre per revolution, one to a few hundred rev/min, one to three passes (typical magnitude, indicative), avoiding the chatter zone. Pre-machining too rough cannot be pressed flat and too smooth slips; common pre-machined Ra 1.6–3.2 μm rolls down to Ra 0.1–0.4 μm (typical magnitude), with only a few hundredths of a millimetre of stock in diameter (indicative).

Compression and depth: steel surfaces commonly show several hundred MPa (about −300 to −800 MPa, indicative); conventional rolling reaches a layer around 0.1–0.5 mm and deep rolling on the order of 0.5–1.5 mm, while aluminium and copper alloys run shallower because their yield is lower. Values vary widely with material and parameters; where the drawing or specification gives no value, treat it as not publicly specified and take trial measurements; insufficient lubrication degrades rolling into scraping.

#### Process window and routing
Position is fixed by two rules: the compressive layer must not be cut away by later machining, nor relaxed away by later heat. A typical route is rough machining — heat treatment — finishing (turning or grinding) — burnishing — cleaning — inspection; after burnishing only polishing, superfinishing or cleaning are allowed, and plating or paint baking is better placed before it.

Heat-treatment order needs particular care: quenching, tempering, stress-relief annealing and baking/curing all discount the compression; a crankshaft-type part commonly takes quench-and-temper plus surface induction hardening, grinding, then fillet deep rolling — scheduled before hardening it would be heated to zero. Fixturing must be aligned: slender shafts get a steady rest, thin walls a mandrel; clean before and after rolling to keep swarf from being pressed into the surface; burnishing heads are hydraulic or mechanical, and deep-rolling heads follow the contour so a continuous compressive band runs along the fillet.

There is no unified parameter window to copy: first-piece trials are grouped by material, heat-treatment state, roller specification and machine — raise force step by step to the surface's stable limit, measure the stress profile to confirm depth, and add fatigue comparison for critical parts. A new batch, machine or roller must be re-confirmed; a critical part's window is not publicly specified and is set by process trials.

#### Acceptance, criteria and troubleshooting
First pieces use specimens of the same material and heat-treatment state for a parameter matrix, measuring roughness, hardness traverse and residual-stress profile, with fatigue comparison for critical parts; production checks appearance on every part and samples the rest at a frequency — the methods are treated in [[residual-stress-testing]], [[roughness-measurement]] and [[hardness-testing]]. Criteria are written on the drawing or process specification (compression and depth minima, roughness maxima); the numbers come from the product specification and no unified industry value exists (not publicly specified). Without written targets, take process trials and first-piece measurements as the baseline — never pass a part because it looks bright: a low force can roll a mirror finish with far too little compression.

Troubleshooting order: identify the defect type first, then check parameters, then equipment (alignment, rigidity, roller wear), then material and lubrication, and last measure residual stress. If a part still fails in fatigue service, check whether the compressive layer was cut away or thermally relaxed, whether the peak sits on the real initiation site (an unrolled fillet root is typical), whether the surface flaked, and whether material or heat treatment is abnormal. Burnishing cannot repair existing cracks nor make up for a stress concentration designed into the structure.

#### Scope boundaries
This card covers only roller burnishing: compression introduced by a roller, with finishing as a bonus. Strengthening complex faces and cavities belongs to [[shot-peening]]; finishing bores by cutting with stones belongs to [[honing]]; turning and grinding before rolling belong to [[turning]] and [[grinding]]; forming threads by rolling belongs to [[thread-rolling]]; the general mechanism of work hardening belongs to [[work-hardening]]; measuring compression, roughness and hardness belongs to [[residual-stress-testing]], [[roughness-measurement]] and [[hardness-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Roller burnishing: the hard roller presses the surface under controlled force, plastic deformation forming a deep, controllable compressive layer">
  <circle cx="190" cy="114" r="28" fill="none" stroke="var(--brand)" stroke-width="5"/>
  <circle cx="190" cy="114" r="4" fill="var(--brand)"/>
  <rect x="80" y="140" width="250" height="42" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M84 140 q106 -8 242 0" fill="none" stroke="var(--orange)" stroke-width="5" opacity="0.85"/>
  <rect x="80" y="140" width="250" height="14" fill="var(--brand)" opacity="0.35"/>
  <path d="M282 100 h26 M294 92 l13 8 -13 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="164" y="72">Roller (controlled force)</text>
    <text font-size="12" x="60" y="128">Polished + compressed</text>
    <text font-size="12" x="288" y="86">Feed →</text>
    <text font-size="12" x="60" y="221.4">Regular face, ductile stock, thick wall</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="290" y1="96" x2="240" y2="120"/>
    <line x1="208" y1="122" x2="198" y2="132"/>
  </g>
</svg>
```

### 一句话
The roller presses peaks into valleys and hammers in a deep compressive layer — regular faces finished and strengthened in one pass.

### 使用场景
**什么时候用**
- Anti-fatigue strengthening at stress concentrations such as crank fillets (deep rolling's home)
- Cylinder bores, lead-screw ODs and other regular faces finished and strengthened in one pass
- Finishing operations where no chips and no grinding-burn risk are wanted
- All-round finishing of hydraulic cylinders and bearing-seat bores

**什么时候不用**
- Complex curves and odd cavities — the roller cannot reach; use shot peening
- Hardened, high-hardness surfaces — plastic deformation is difficult
- Thin-walled or flimsy parts — distortion from rolling force cannot be controlled
- Surfaces with existing cracks, slag inclusions or casting/forging defects — rolling presses them open
- Operations where grinding or turning follows — the compressive layer would be cut away

### 主线位置
当前: 1
标题: Burnishing flow
说明: Roll — plastic deformation — compression formed

1. Pre-machine —— turn or grind with stock; surface clean and oiled
2. Align the roller —— roller on the track, force set
3. Roll —— the roller passes, the skin deforms plastically
4. More passes —— passes added as needed, the layer deepening
5. Inspect —— roughness, surface hardness and residual stress

### 容易混淆
- vs **Shot Peening**：different tools, different outcomes — rolling's roller is regular-face-only, polishing as it compresses, the layer deep and controllable; peening's pellets reach complex faces and cavities reliably but roughen the surface. The difference is tool form, surface result and geometry reach.
- vs **Honing**：the bore's two roads — honing's stones cut material away leaving cross-hatch; burnishing's plastic flow fills valleys leaving no swarf. Cylinder bores run both routes, divided by material state and texture demands.
- vs **Work Hardening**：phenomenon vs process — work hardening is the universal effect that accompanies plastic deformation; roller burnishing is the dedicated operation that turns that mechanism into a tool. The difference is "happens naturally" versus "happens by design".
- vs **Thread Rolling**：same mechanism, different job — thread rolling squeezes a thread profile with dies, so the output is shape; roller burnishing presses an existing surface, so the output is a stress state and a finish. One forms, one strengthens.

### 选择题
A crankshaft fillet demands a large bending-fatigue gain; the fillet is regular and reachable. Why roller burnishing over peening?
- A. Peening cannot introduce residual compression
- B. A regular reachable fillet is exactly the roller's ground — burnishing's compression is deeper and more controllable and the surface polishes too, beating peening's anti-fatigue return
- C. Peening bruises the crank
- D. Burnishing needs no lubrication
答案: B
解析: A regular face plus an anti-fatigue demand lands on burnishing's peak — deep rolling's layer runs deep while the surface polishes; peening introduces compression too (A wrong) and is complex faces' mainstay, not a crank-bruiser (C wrong), while burnishing leans on lubrication against galling (D wrong).

### 接下来学什么
- [[shot-peening]] —— complex faces' strengthening counterpart: shot peening
- [[honing]] —— the bore's other finishing road: honing
- [[residual-stress-testing]] —— the acceptance trio's last item: residual stress measurement
- [[thread-rolling]] —— the same cold-forming mechanism used to form shapes: thread rolling
