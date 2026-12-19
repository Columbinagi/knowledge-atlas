## 616. Multi-Material Printing

- id: `multi-material-printing`
- 主题: `t6`

### 你可能会说

> One part, three hardness zones — multi-head zoning switches materials.

### 是什么
Multi-material printing switches between different materials by region within one part (hard/soft, color, function) — forming "material-gradient parts" in one build, composite-function bodies that traditional processes cannot make. Its design object expands from "part shape" to "how material is distributed in space": material follows function, and the hard part is the material boundary.

### 别名
Multi-material additive、Dual-head/multi-head printing、Functionally graded material printing (FGM)、3D printing、Multi-material additive manufacturing、Multi-material switching printing、Multi-color multi-material printing

### 正文分点
#### Principle
Multi-head (or switchable-head) machines print according to the slicer's "material map": within one layer, different regions get different materials (hard skeleton + soft seal, multicolor appearance, conductive + insulating zones); or materials change gradually layer by layer (functional gradient — continuous compositional transition avoids abrupt interfaces). PolyJet (inkjet resin — the representative of multicolor multi-material printing), multi-head FDM, multi-metal powder switching (research frontier). "Spatial distribution of material = design freedom" is the core idea: material follows function, no longer bound to "one part, one material".

By feeding route there are three lines: inkjet photopolymer (the PolyJet family) fires multiple print heads depositing different photopolymer resins and support gel layer by layer under UV curing, with different heads responsible for different regions of the same layer — capable of zoning and of pixel-level color mixing; dual-extrusion FDM feeds two thermoplastic filaments through two nozzles (or a switchable nozzle), and the interface forms when the later-deposited melt re-heats and fuses the earlier surface; powder-bed multi-material feeds different powders by zoning hoppers or by changing powder layer by layer — mostly still at the research stage.

Spatial distribution comes in two flavours: same-layer zoning and layer-by-layer gradation (functional gradient); the two can stack — zone by function first, then put a compositional ramp at the boundary. Channel count sets how many materials can be used at once; mixing capability sets whether gradients and digital materials are possible.

#### What it makes
Hard-soft integrated functional parts: rigid jigs with soft clamping faces (one print, no assembly), seals and housings in one piece (no secondary sealing), multicolor prototypes (full-color appearance models of a whole device), gradient buffers (continuous transition from soft to hard — soft contact face, hard mounting face). PolyJet's material library: rigid, rubber-like (Digital ABS, silicone-like) — dozens of grades, and blended ratios generate intermediate hardness (digital materials — two base resins mixed by proportion into new ones). Volume: one-offs and small/medium batches (materials and machines are dear; large batches are uneconomical).

Typical objects, further: multicolor anatomical models and surgical-planning samples, soft-hard grips and protective-gear samples, small-batch seals integrated with housings, lamp-shade samples with translucent and opaque zones, functional validation parts with conductive and insulating zones (mostly research-stage).

Accuracy tiers by route (typical magnitude, indicative): PolyJet-class layer thickness from about ten to a few tens of micrometres, small-part tolerances in the few-tenths-of-a-millimetre range; dual-extrusion FDM at 0.1–0.3 mm layers and 0.4 mm nozzles, where zone-edge sharpness is limited by nozzle diameter and purge switching.

#### The interface is its hard technical problem
Bonding at the interface between two materials: incompatible materials delaminate (the same compatibility problem as two-shot molding) — PolyJet relies on a same-family resin system to keep interfaces compatible; gradient printing eliminates the abrupt interface through compositional ramp. "Will they stick together" ranks as high in multi-material design as in two-shot molding — a material compatibility table is a mandatory tool. Soluble supports also often count in the "multi-material" bucket (support material + build material on dual heads).

Interfacial bonding has two legs: chemical or thermal fusion — in PolyJet the two resins deposited adjacently in one layer touch before exposure and crosslink together during cure, which is more "co-curing" than bonding; dual-extrusion FDM relies on thermal fusion, the arriving melt re-heating the earlier surface, a narrow temperature window.

The other leg is mechanical interlocking: dovetails, perforations, ribs/grooves and undercuts let the soft material bite into the hard one; a plain butt joint fails first under peel load. The design must also leave drain holes, or support gel inside cavities cannot be washed out; cross-family material pairs must always get a first-article interface validation.

#### Typical defects
Interface delamination: incompatible materials or wrong switching timing, the boundary cracks. Color/material bleed: head-switch lag or dirty purging blurs material boundaries. Material contamination: head residue mixes hard material into soft zones. Dimensional mismatch: different shrinkages — a multi-material part's "internal stress + warpage" is more complex than single-material (shrinkage difference itself generates stress). Multi-material quality management orbits two themes: "interface + shrinkage difference".

Criteria reduce to checkable actions: peel by hand, a peel test or section observation (a glassy interface means no bond; material torn off the section means some bond); edge sharpness against a limit sample or by color-difference measurement; shrinkage mismatch by measuring critical dimensions and sectioning the first article; support residue by checking whether cavities feel tacky or channels are blocked.

#### Material systems and digital materials

PolyJet's "digital materials" are blended: two compatible base resins mixed in the head at different ratios, with properties interpolating between them — hardness, modulus, elongation at break and transparency are all tunable; the common pairing is a rigid resin with a rubber-like resin (yielding ABS-like and semi-rigid intermediates), or clear resin with white ink for translucency.

Color works the same way: cyan, magenta, yellow, black and white inks mix per pixel, enabling full-color appearance parts; but color depends on layer thickness, lighting and post-processing, so verify against a color card and limit sample. The usable ratios and properties of a digital material come from the material supplier's data sheet — without a blend table you should not interpolate properties; and it is still a photopolymer, limited in heat resistance, creep and UV aging, not a load-bearing engineering plastic.

Thermoplastic material selection looks at four things: functional zone (hard, soft, color, conductive), service temperature and aging, interface compatibility and bond strength, post-processing and cost. Common dual-extrusion pairs: PLA with PETG and soluble PVA support, ABS with HIPS support (limonene-dissolved), PA with dedicated support; TPU bonds moderately to PLA and ABS, so soft-hard boundaries need interlocking.

#### Process window and design rules

The parameters form one coupled set: layer thickness, nozzle or head temperature, UV cure energy (PolyJet), material switching and purging, support density and angle, post-cure time. Typical magnitude (indicative, per machine and material process card): PolyJet-class layers of 15–30 µm with small-part tolerances of about ±0.1–0.3 mm; dual-extrusion FDM at 0.1–0.3 mm layers and 0.4 mm nozzles.

Design rules centre on "the machine can build the zone stably": every material has a minimum feature size — strips narrower than the 1 mm class get smeared by the FDM nozzle (indicative); replace plain butt joints at soft-hard boundaries with 0.2–0.5 mm-class overlap or undercut (indicative); avoid thin soft walls sandwiched between hard walls; leave drain holes in cavities; concentrate material switches into a few layers to save time and waste.

Orientation and layout: keep interfaces from carrying peel load parallel to the weak interlayer plane; stand critical mating faces vertical or tilted; section the first article to see the interface; re-qualify the first article after a material-lot, head or parameter change.

#### Failure criteria and acceptance

Interface failure: hand peel or peel test, section microscopy, low-temperature drop and thermal-cycle retest — common thresholds are undisclosed, set per the material supplier's data sheet and the customer's technical agreement. Bleed and contamination: boundary blur width, color difference, hard spots in soft zones, checked against limit samples. Dimensions: warpage and mismatch from shrinkage difference measured on a CMM ([[cmm-measurement]]), with critical mating features in first-article and patrol inspection.

Zone-specific checks: seals by leak testing ([[leak-testing]]); where conductive zones exist, continuity and insulation; internal porosity, unfused areas and trapped support by industrial CT sampling ([[industrial-ct]]). Mechanical testing samples by direction ([[mechanical-testing]]) — additively built parts are strongly anisotropic, so reports must state the sampling direction. Records should at least carry material grade and lot, digital-material ratio, layer thickness and cure energy, and washing/post-cure records.

#### Scope

This card covers only the mechanism, interface, material systems, process window and acceptance of multi-material additive manufacturing. Single-material FDM belongs to [[fdm]], vat photopolymerization to [[sla-dlp]], powder-bed nylon to [[sls]], continuous-fibre reinforcement to [[continuous-fiber-printing]], binder jetting to [[binder-jetting]]; engineering routes of metal functionally graded deposition to [[ded]]; volume two-shot molding to [[two-shot-molding]] and insert overmolding to [[insert-molding]]. Multi-material is not "a more advanced single-material print" — what it adds is the interface as a design object, at the cost of machine, material and switching time.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Multi-material printing: two heads switch materials by region on one part, a material gradient interface forming between the hard and soft zones">
  <rect x="150" y="46" width="26" height="44" rx="3" fill="var(--brand)" opacity="0.8"/>
  <rect x="224" y="46" width="26" height="44" rx="3" fill="var(--orange)" opacity="0.8"/>
  <rect x="110" y="120" width="180" height="60" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="110" y="120" width="90" height="60" rx="4" fill="var(--brand)" opacity="0.55"/>
  <rect x="230" y="120" width="60" height="60" rx="4" fill="var(--orange)" opacity="0.6"/>
  <path d="M200 124 q8 26 0 52 q-8 26 0 52" fill="none" stroke="var(--red)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="126" y="36">Head A (hard)</text>
    <text font-size="12" x="216" y="36">Head B (soft)</text>
    <text font-size="12" x="134" y="200">Hard zone</text>
    <text font-size="12" x="236" y="200">Soft zone</text>
    <text font-size="12" x="37" y="221.4">Interface compatibility decides: transition, never jump</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="206" y1="128" x2="204" y2="128"/>
    <line x1="236" y1="128" x2="230" y2="128"/>
  </g>
</svg>
```

### 一句话
One build switches material by region — hard, soft, color and function assembled on a single part, with the interface as the lifeline. What is hard is the interface between materials, not the shape itself.

### 使用场景
**什么时候用**
- Hard-soft integrated functional prototypes (assembly-free checks of feel and function)
- Full-color appearance prototypes (market-evaluation models)
- Gradient buffers and special-function parts in R&D
- Small-batch evaluation parts that must validate shape, feel and color in one go
- Seals and housings that should skip secondary assembly and secondary sealing
- Teaching and display pieces where zoned coloring explains the structure
**什么时候不用**
- Parts solvable in one material — dual heads cost needlessly
- Mass production — two-shot molding or assembly
- Primary load-bearing structure — material systems are strength-limited
- Long-term load-bearing or high-temperature service needing engineering-plastic strength
- Color-only changes — multi-color FDM or post-painting is cheaper

### 主线位置
当前: 1
标题: Multi-material printing flow
说明: The material map drives the print

1. Zone the materials —— assign materials to regions by function
2. Compatibility check —— consult the material interface table
3. Multi-material print —— heads switch deposition per the map
4. Post-process —— wash off supports (PolyJet water jet)
5. Inspect —— interface bonding and per-zone function tests

### 容易混淆
- vs **Two-Shot (Two-Color) Injection Molding**：no tool vs tool — multi-material printing is tool-free and flexible per piece (prototypes, small batches); two-shot molding is mature at volume (tooling cost); "prototype by print, volume by two-shot". The difference is batch economics.
- vs **Assembly**：integrated vs combined — multi-material printing turns "assembled function" into "grown function" (no assembly, no loosening), but material pairs are limited in compatibility and strength; functional validation goes to printing, final products often still go to assembly. The difference is functional integration and strength.
- vs **Soluble supports**：build material vs helper material — soluble support is a "multi-head" auxiliary application (printing complex geometry); multi-material in the strict sense means functional material zoning; both share the machine form. The difference is the material's role.
- vs **Multi-color Filament-Switching FDM**：same-layer zoning vs layer-by-layer color change — filament switching swaps color or material between layers via a purge tower, while multi-material printing can place different materials by region within one layer; the slicing logic and machine complexity differ. The difference is "same layer" vs "layer by layer".
- vs **Insert Molding**：integrated printing vs overmolding a preform — insert molding places a metal or plastic preform in the mold and overmolds it, strong but tooling-bound; multi-material printing grows a hard-soft part directly, tool-free but with limited interface strength. The difference is the insert and batch cost.

### 选择题
What does PolyJet-style "digital material" (two base resins blended by ratio into intermediate hardness) actually mean?
- A. The printer can print any material
- B. Given two compatible base resins, blending ratio picks any value within the span between their properties — effectively a "continuously tunable" design space
- C. Any ratio yields any new material
- D. Digital materials need no post-curing
答案: B
解析: A digital material is "interpolation between compatible bases" — the design space extends to the continuous interval between the two resins, but the boundaries are still the base properties (C overstates it); post-curing still applies (D); "any material" is a misreading (A).

### 接下来学什么
- [[waam]] —— the closing entry of the additive family: wire arc additive
- [[two-shot-molding]] —— the volume-side contrast: two-shot molding
- [[continuous-fiber-printing]] —— continuous-fibre reinforcement printing (another material-strengthening route)
