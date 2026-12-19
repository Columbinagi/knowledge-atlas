## 324. Electrical Discharge Machining (Sinker EDM)

- id: `edm-sinking`
- 主题: `t3`

### 你可能会说

> Engraving a hardened die cavity — EDM eats it out.

### 是什么
Sinker EDM removes metal by pulsed discharge erosion between a tool electrode and the work — "non-contact, electro-eroded"; hardened steel and carbide machine the same, with die-cavity work its traditional home ground. The "sinker" in the English name means the electrode sinks into the work like a punch and "copies" the cavity, so it is also called forming EDM or die EDM.

### 别名
EDM、Electrical discharge machining、Spark erosion、Electric pulse (the old shop's word)

### 正文分点
#### Principle
The tool electrode (copper or graphite, shaped "in reverse" of the target cavity) and the work sit in insulating dielectric at a tiny gap; a pulsed power supply sparks across it — the discharge channel's instant heat melts and vaporizes the local metal, the fluid flushing the debris away — the surface "eaten grain by grain", the electrode's shape copying onto the work bit by bit. Discharge recognizes only "conductive material": no contact, no hardness dependence — hardened steel, carbide, superalloys versus soft aluminum and copper are all the same to it; the essential divide from cutting.

Discharge is not continuous: each pulse breaks down at the narrowest point of the gap, its instant heat melting and vaporizing the local metal; when the pulse ends the channel quenches, the fluid regains its insulation and the next pulse waits its turn. The continuous sparks the eye sees are really craters piled up one erosion at a time.

#### What it makes
Die cavities (injection and die-cast molds' complex faces and deep pockets), deep narrow slots, textures (leather grain, etched grain — "texturing" in the die trade), odd holes, sharp internal corners (internal corners a cutter's radius cannot clear), slots and holes in hardened parts. Accuracy comes from the electrode — the discharge gap a constant offset to compensate — face precision to hundredths of a millimeter; the surface is discharge "craters", mid-roughness, important faces polished after. Slow (removal in cubic millimeters per minute) and electrode wear to compensate — dear and slow, but it makes "the shapes no one else can".

The "copy" is not one-to-one: discharge gap and electrode wear both change the final size, and the actual face is the compensated result; precision cavities run several electrode sets — rough, medium, finish — stage by stage.

#### The electrode: its consumable and its soul
Electrode design and manufacture (graphite or copper, usually CNC-milled) set sinker EDM's precision and cost: shape complexity migrates onto the electrode, with a roughing electrode and a finishing electrode apiece (rough discharges fast and wears hard; finishing the reverse). Wear ratio and discharge parameters (current, pulse width) are daily tuning — "making electrodes" becomes EDM's upstream operation, a cost often underestimated.

Electrode cost is not just material: design, programming, milling, inspection, clamping and dressing all count; on complex cavities the electrodes often cost more than the discharge machine time itself.

#### Typical defects
Carbon build-up (unstable discharge): poor flushing or bad parameters, discharge degrading to arc burn — black spots and pits. Excess electrode wear: mismatched finishing parameters, the face drifting. Recast layer: discharge heat micro-melts and refreezes the skin (the white layer) — critical load-bearing faces polish it off. Deep-cavity taper: secondary discharge adding unwanted taper to the side walls. EDM quality orbits "discharge stability" — reading spark color and sound was the master's skill; modern machines close the loop on parameters.

These defects trace back to one set of variables — flushing, parameters, electrode, material; troubleshooting walks the order "flushing first, then parameters, then electrode and machine".

#### Discharge circuit and pulse parameters
The power supply has two generations: the early resistor–capacitor relaxation type charged a capacitor up to the breakdown voltage and let it fire — small energy, frequency drifting along with the gap itself; the modern mainstream is the transistor-controlled independent pulse supply, with peak current, pulse-on time and pulse-off interval set separately, each pulse's energy much the same and repeatable, rough and finish done by switching parameter sets.

Pulse energy is roughly set by peak current and pulse-on time: big energy erodes deep wide craters at high efficiency, but the face is rough, the white layer thick and electrode wear heavy; small energy gives shallow even craters, a fine face and low efficiency. The craft habit is to step the parameters from rough to finish — roughing grabs the stock, finishing trues the face, with a finish allowance kept in between.

#### Discharge gap and servo feed
For discharge to happen, electrode and work must hold a very small gap: too small and it shorts, arcs and carbons up; too large and it cannot break down, the electrode just idles. The machine servos on gap voltage and current feedback, letting the electrode creep down and holding the gap at a width where discharge stays stable; that width shifts with parameters and flushing conditions, typically a few hundredths of a millimeter (indicative).

The gap sets how small the electrode must be made: a large roughing gap means the electrode is scaled down by the gap; a small finishing gap puts the electrode close to nominal size. Deep and large-area cavities also need periodic electrode lift and staged machining to help flushing — otherwise debris packs the gap and the discharge degrades into an arc.

#### Dielectric fluid and flushing
Sinker EDM mostly sits immersed in kerosene-type spark-erosion oil, a minority use water-based fluid. The oil does three jobs at once: insulation, letting the gap recover between pulses; cooling, carrying heat out of the discharge zone; flushing, washing the eroded metal particles out of the gap. Flushing comes as through-electrode hole, external, suction and immersion with electrode lift — chosen by cavity depth and shape.

Flushing is the shared bottleneck of efficiency and quality: in deep, blind and narrow cavities the oil cannot get in and the debris cannot get out, discharge stutters, and carbon build-up and arcing follow. Too low a fluid level also brings oil mist and fire risk; the shop has hard rules on oil level, ventilation and fire-extinguishing provision.

#### Electrode materials and wear
The electrode is mainly a choice between copper and graphite. Copper discharges stably, wears little and can hold fine sharp corners and thin walls — right for finishing and complex faces; graphite erodes fast, is light and heat-resistant — right for high-current roughing, but corner wear is large, it makes dust and fine electrodes chip easily. Copper-tungsten and silver-tungsten wear extremely little, cost a lot, and are used only for carbide or special small holes.

Wear is the joint result of material and parameters: roughing wear is tolerable, finishing demands low wear or the face size drifts all the way. Countermeasures: split electrodes by stage, compensate on the machine by the wear figure, dress electrodes periodically; electrode precision and surface quality copy verbatim onto the work, so electrode error must be derived backwards from the workpiece tolerance.

#### Surface integrity: white layer and heat-affected zone
The discharge channel runs extremely hot: the skin metal melts in an instant, then the cold fluid quenches it into a refrozen layer the trade calls the white layer. The white layer is hard and brittle, often carrying microcracks and residual tensile stress; beneath it is the heat-affected zone, whose hardness may be tempered down, or hardened by the quench. White-layer thickness grows with discharge energy — thick in roughing, thin in finishing.

Dies and load-bearing parts cannot keep the white layer: under alternating load the face cracks and spalls from it, and carbide shows a cobalt-depleted layer where surface cobalt has been eroded. Important faces are ground or polished to strip the white layer, or burned with fine regimes and powder-mixed machining to keep it thin; verification cuts a metallographic sample for the white layer and microcracks, with a hardness gradient to judge the heat-affected zone.

#### Accuracy ledger: precision, efficiency and cost
Dimensional accuracy is set by four things together: electrode size, discharge gap, electrode wear and machine positioning. In process the gap and the wear are converted into an electrode scaling, calculated separately for rough and finish electrodes; depth relies on Z-axis servo and wear compensation, and large areas need mid-way measurement and staged dressing. Orbiting is EDM's own truing trick: the electrode is made one size smaller and small-amplitude NC orbiting trues the side wall — flushing improves too.

Removal rate is measured in cubic millimeters per minute; roughing runs an order of magnitude above finishing, yet is still far slower than milling. Cost is machine depreciation plus electrode cost plus machine time plus post-processing; it suits small batches, complex cavities and hardened parts. Choose by shape and accessibility: internal corners and deep cavities go to EDM, bulk stock to milling, through holes and straight walls to wire EDM, thin sheet fast cutting to laser.

#### Upstream and downstream interfaces
Seen in the process chain, upstream is the blank, heat treatment and electrode manufacture: discharge comes after hardening and tempering are complete, so that a quench after machining cannot distort the face; milling pre-machining leaves the EDM allowance, set by the roughing gap and the white-layer thickness (typically a few tenths of a millimeter, indicative); electrodes are milled, turned and ground on CNC, their precision derived backwards from the workpiece tolerance.

Downstream is polishing, grain etching, stress relief and inspection: the EDM face is polished or shot-peened to deal with the white layer, and die faces get grain etching too. Size is checked on a CMM or with a depth gauge, surface with a roughness tester, and important work metallographically. This card covers only sinker EDM — wire EDM belongs to [[wire-edm]] and laser to [[laser-cutting]]; the comparisons sit in their own cards.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Sinker EDM: the shaped electrode and work pulse-discharge in dielectric fluid, eroding a cavity matching the electrode's form">
  <rect x="72" y="112" width="256" height="76" rx="4" fill="var(--brand)" opacity="0.08"/>
  <line x1="72" y1="112" x2="328" y2="112" stroke="var(--gray-4)" stroke-dasharray="5 4"/>
  <rect x="176" y="24" width="52" height="82" rx="3" fill="var(--brand)" opacity="0.8"/>
  <rect x="130" y="140" width="150" height="42" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M176 140 h52 v8 q0 6 -6 6 h-40 q-6 0 -6 -6 Z" fill="var(--surface)"/>
  <g stroke="var(--orange)" stroke-width="1.8" fill="none">
    <path d="M196 112 l4 8 l-6 4 l6 8"/>
    <path d="M214 112 l-3 9 l6 4 l-5 8"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="242" y="40">Tool electrode (shaped)</text>
    <text font-size="12" x="252" y="98">Discharge gap (pulsed)</text>
    <text font-size="12" x="82" y="106">Dielectric fluid</text>
    <text font-size="12" x="136" y="204">Work: hardened steel erodes the same</text>
    <text font-size="12" x="89.8" y="54">The electrode's shape copies in, layer by layer</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="118" y1="56" x2="172" y2="80"/>
    <line x1="268" y1="94" x2="234" y2="108"/>
  </g>
</svg>
```

### 一句话
Pulses erode metal between electrode and work — no contact, no fear of hardness; the cavity is "photocopied" in.

### 使用场景
**什么时候用**
- Hardened die-steel cavities and deep slots: injection, die-cast and stamping dies
- Internal sharp corners, deep narrow slots and odd holes beyond cutters
- Carbide and superalloy special shapes
- Narrow slits, grain faces and corner cleaning on hardened inserts — cutters cannot bite; the electrode copies in reverse

**什么时候不用**
- Bulk stock removal — far too slow; roughing goes to milling
- Insulators — discharge wants conductors; ceramics and plastics go to grinding or laser
- Precision faces delivered as-machined — the recast layer needs post-treatment
- Simple shapes in large volumes — a dedicated cutter or a mold formed in one shot is more economical
- Through holes and straight-wall contours — wire EDM is faster and saves the electrode

### 主线位置
当前: 1
标题: Sinker EDM flow
说明: The electrode — gap — fluid trio

1. Make the electrode —— CNC-mill graphite/copper electrodes (rough and finish sets)
2. Clamp and align —— electrode and work datums registered
3. Rough burn —— big current clears most of the stock
4. Finish burn —— the finishing electrode and fine parameters true the face
5. Wash and inspect —— flush the debris; check face and depth

### 容易混淆
- vs **Wire EDM**：the electrode form — sinker "photocopies" cavities with a shaped electrode (3D faces); wire EDM cuts profiles with a traveling wire (2D contours); die cavities go sinker, hardened plate contours go wire. The difference is electrode form and dimensionality.
- vs **Milling**：erosion vs cutting — EDM ignores hardness and makes internal corners and deep slots, but is slow and dear; milling is fast but bound by tool reach and hardness; in die shops they are upstream/downstream (mills the bulk, EDM cleans the corners).
- vs **Laser Machining**：discharge vs light — EDM suits deep 3D faces (precise, slow); laser suits fast thin-sheet drilling and cutting (fast, weak in deep holes). The difference is energy form and depth capability.
- vs **Electrochemical Machining**：erosion vs electrochemical dissolution — EDM melts and vaporizes with the instant heat of pulsed discharge, carrying electrode wear and a white layer; ECM dissolves the anode by DC current through an electrolyte, with no spark, an essentially unconsumed electrode and no white layer, but weaker cavity-copying precision and depth capability, and a waste-electrolyte headache. Both are "non-contact, hardness-blind" — the easiest pair to confuse.

### 选择题
Why does a hardened injection-die cavity's deep narrow slot and internal corner go to sinker EDM rather than milling?
- A. EDM is cheaper than milling
- B. Cutters have radius and reach limits (internal corners cannot be cut, deep narrow slots admit no tool); the EDM electrode can copy the reverse shape fully, hardness-blind
- C. EDM needs no programming
- D. EDM is faster
答案: B
解析: EDM's irreplaceability is "electrode forming + hardness-blind" — corners and deep narrow slots are exactly where tool geometry fails; EDM needs electrodes and is dearer and slower (A, C, D all backwards).

### 接下来学什么
- [[wire-edm]] —— the EDM family's other member: wire EDM
- [[laser-cutting]] —— comparing another "non-contact" energy source
