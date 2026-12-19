## 422. Adhesive Bonding

- id: `adhesive-bonding`
- 主题: `t4`

### 你可能会说

> An aluminum panel onto a steel beam — a layer of glue isolates and carries.

### 是什么
Adhesive bonding cures an adhesive between the joint faces into a molecular bond — cold, unlimited across materials, spreading stress; the mainstay joint of composite structures and modern lightweight assembly. It melts no parent metal and damages no coating, building a continuous load path through an intermediate layer; strength is set jointly by the interface and the glue layer, far more sensitive to surface state and cure than welding, and it is not dismountable, with temperature limits set by the polymer.

### 别名
Gluing、Bonding、Glued joint、Structural adhesive joining、Glue bonding、Adhesive joining、Cold joining

### 正文分点
#### Principle
Adhesive is spread between the two faces and cures (chemically, thermally, or by evaporation) into a continuous solid interlayer — the glue layer bonds to both faces by intermolecular forces (some structural adhesives form chemical bonds with the surface). Its joining philosophy inverts welding's: not 'materials bonding themselves' but a ductile layer spreading stress over the whole lap — spot welding concentrates at one point, adhesive spreads over the whole face. 'Large area, low stress' is adhesive's mechanical capital, and why it is friendly to thin sheet and composites.

Seen in cross-section, the joint is a five-layer stack: adherend—interface zone—glue layer—interface zone—adherend. Interfacial bonding has three sources: intermolecular forces (setting wetting and initial tack), chemical bonds (epoxy to metal oxide, silane primer bridging), and mechanical interlocking (anchorage from roughened pits).

#### Adhesive families and selection
Structural load-bearing is basically four families: epoxy, highest in strength and stiffness with decent heat resistance but brittle, only toughened modifications carry body and aerospace structural work; polyurethane, tough and tolerant of impact and low temperature, moderate in humid-heat resistance; acrylic, fast curing and tolerant of oily surfaces, fit for tight-takt lines; modified silane, elastic and weather-resistant, mostly semi-structural and sealing. Light loads also use cyanoacrylate (seconds, brittle, low heat resistance), hot melt (reversible, heat-sensitive), and anaerobic (thread locking, see [[threaded-fasteners]]).

Four selection questions: load nature (shear, peel, or impact-dominant), substrate (surface energy and treatability — low-energy plastics need dedicated primers), environment (temperature, humidity, salt spray, which set the aging validation items), process (pot life vs takt, cure equipment, clamping fixtures). If any question fails, the highest strength number still does not qualify the adhesive. Structural, semi-structural, and sealing adhesives are told apart by allowable stress and displacement capability, not by name.

#### What it makes
Dissimilar materials and large-area joins: lightweight car bodies (steel-aluminum mixes — steel and aluminum cannot fusion weld; adhesive is the mainstay), composite structures (aircraft assembly, wind blades), electronics (thermal and structural adhesives), architectural decoration, footwear. Structural adhesives (epoxy, polyurethane) reach parent-class lap-shear strength; cyanoacrylates and hot melts serve light loads. Strength: lap shear high, peel is the weakness (the glue fears 'tearing' — ends must be designed to stop peel). Surface preparation (clean, roughen, prime) decides success — 'adhesive strength is made in surface prep' is the trade's saying.

Scope is set by three things: whether the surface can be wetted and held, whether the joint can be designed to work in shear, and whether the service environment sits inside the adhesive's tolerance; if any fails, turn to mechanical fastening or a hybrid joint.

#### Key parameters and typical magnitudes
Below are industry-typical magnitudes; the adhesive's technical data sheet (TDS) and the design document govern:
- Lap-shear strength: structural epoxy and polyurethane typically in the 15–30 MPa range, toughened epoxy higher; semi-structural and elastic adhesives 5–15 MPa; cyanoacrylate 10–20 MPa but brittle; hot melt 1–5 MPa.
- Peel strength: an order of magnitude below shear, typically a few kN/m — the quantitative reason a joint must dodge tearing.
- Glue-line thickness: commonly 0.1–0.3 mm; too thin risks starvation, too thick worsens peel and creep and lowers shear strength — thicker is not stronger.
- Glass transition temperature Tg: structural adhesives commonly in the 60–120 °C range, setting the heat ceiling and high-temperature creep; automotive use usually covers −40 to 80–120 °C, per TDS.
- Pot life and cure: two-component pot life from minutes to hours, line takt must match; cure commonly 24 h at room temperature or 120–180 °C for 20–40 min (indicative, adhesive-dependent); volumetric shrinkage (large for acrylic, small for epoxy) leaves internal stress on thin panels.

#### Process window: from surface prep to cure
Surface preparation is where adhesive strength comes from: 'strength is made on the surface' is no exaggeration — degrease away oil and release agents, mechanically roughen (grinding, blasting to an even grey-white) for effective area and interlocking, chemically treat (e.g. anodizing aluminum) for a stable oxide layer, and prime (silane types) to bridge inorganic and organic. Oil, sweat, and dust are the common killers; control the open time after treatment.

Spreading and clamping set glue-line quality: thickness is controlled jointly by dispense volume and fixture pressure; pressure must be even (multi-point pressing, vacuum bag) — too much squeezes glue out into starvation, too little leaves voids. Ratio and mixing uniformity decide the degree of cure; cure follows the adhesive's temperature-time curve, and heating too fast traps bubbles and internal stress — lines co-cure a 'witness coupon' with the product for destructive testing; quality comes from process control, not end-of-line inspection.

The car body is the typical volume case: the body shop first spreads structural adhesive and then tack-welds for location (welds take peel), and the glue cures with the e-coat bake — 'weld-bonding'; aluminum closures' inner and outer panels are hemmed with hemming adhesive, filling the seam and carrying shear.

#### Peel stress is its lifeline
The glue layer is strong in compression and shear, weak in peel: under a 'tearing' load, stress concentrates along the glue edge and the thin layer peels instantly. This is essentially geometry — the glue layer is far thinner than the lap length, so a little opening displacement at the edge produces very high strain at the end, and once a crack starts it runs along the interface like a zipper, hardly related to the adhesive's nominal strength; so 'weak in peel' is first a joint-form problem.

The countermeasures come in three layers: structurally stiffen the lap ends (bolted ends — 'adhesive + bolted' hybrid joining is the aviation-composite and automotive-closure standard); geometrically avoid stiffness steps, hem or thicken the ends; in life terms, derate the allowable by creep and fatigue. Understanding 'peel is the weakness' explains nearly every odd shape in bonded design — they all shield the glue from tearing. Also remember the diminishing return of lap length — too long and the ends concentrate stress while the middle barely transmits load, so strength does not grow linearly with length.

#### Typical defects
Void (starved glue): uneven spreading or poor clamping, large gaps in the layer — ultrasonic inspection (composites' standard check). Adhesive failure: poor surface prep, the glue peeling clean from the interface (glue staying on one side — the 'interface failure' signature). Cohesive failure: the glue itself breaks (weak or aged adhesive). Aging: humid-heat environments degrade the layer (moisture is glue's stealth enemy). 'Interface failure' fingerprints surface-prep problems; 'cohesive failure' fingerprints adhesive selection — read the fracture face to assign blame.

Then separate the commonly confused ones: bubbles (entrained air or solvent evaporation, large bubbles are stress raisers); undercure (soft and tacky, Tg low, usually wrong ratio or insufficient time and temperature, identifiable by hardness and DSC residual reaction heat); aging also runs through UV chalking and salt-spray galvanic paths; creep and cold flow (displacement growing under sustained load); fretting debris (often with fastener loosening).

#### Quality inspection and failure criteria
Process control precedes end-of-line inspection: record ratio, dispense volume, clamping pressure, and cure curve, and keep a per-shift witness coupon for lap-shear destructive testing to see whether strength stays stable — parameter drift shows up on the coupon first.

Non-destructive inspection: ultrasonic for debond and voids (the standard means for bonding and composites, see [[ultrasonic-testing]]), tap testing only catches obvious voids, industrial CT locates defects in 3D (see [[industrial-ct]]); destructive sampling does lap shear, peel, and wedge tests.

Environmental validation is bonding's own threshold: strength retention after humid-heat aging, temperature cycling, and salt spray, with the typical criterion 'not below a given share of the initial value, per the technical agreement'. Failure criteria: void and debond area in the load-bearing zone over limit; sampled strength below the design allowable; fracture mainly interface failure and repeating within the batch, pointing to lost surface prep or cure control; retention after environmental testing out of spec. Disposition is batch quarantine, rework, or added mechanical fastening.

On the design side: joints are sized to allowable stress with creep, fatigue, and aging derated — adhesive's safety factor buys durability, not single-shot strength.

#### Boundary: what this card covers
This card covers only adhesive bonding itself: mechanism, adhesive families and selection, process window, joint design, and defect criteria. The dissimilar-metal thermal contrast belongs to [[brazing]], the welds in weld-bonding to [[spot-welding]], mechanical fastening and hybrid joints to [[riveting]], thread locking to [[threaded-fasteners]], interference fits to [[interference-fit]], cleanliness evaluation to [[cleanliness-testing]], and the ultrasonic and CT methods themselves to [[ultrasonic-testing]] and [[industrial-ct]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Adhesive bonding: two lapped sheets with the glue covering the whole joint face and spreading stress — strong in shear, weak in peel">
  <rect x="60" y="80" width="180" height="20" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="150" y="118" width="200" height="20" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="150" y="100" width="90" height="18" fill="var(--orange)" opacity="0.85"/>
  <path d="M36 90 h18 M42 82 l12 8 -12 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <path d="M330 128 h18 M336 120 l12 8 -12 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <path d="M244 100 q16 10 2 22" fill="none" stroke="var(--gray-4)" stroke-width="1.8" stroke-dasharray="5 4"/>
  <path d="M248 128 l-4 -8 M248 128 l6 -6" stroke="var(--red)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="60" y="60">Shear → ← shear (whole face shares)</text>
    <text font-size="12" x="180" y="94">Glue layer</text>
    <text font-size="12" x="266" y="122">Peel (weak)</text>
    <text font-size="12" x="56.8" y="180">Dissimilar, thin, composite: adhesive's comfort zone</text>
    <text font-size="12" x="37" y="221.4">Exquisitely surface-sensitive — clean and roughen first</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="272" y1="118" x2="248" y2="112"/>
  </g>
</svg>
```

### 一句话
The glue spreads load over the whole face — shear is its strength, peel its fatal weakness; design to dodge the 'pry' first.

### 使用场景
**什么时候用**
- Dissimilar joins: steel-aluminum, metal-composite — fusion welding cannot do them, and the layer isolates galvanic corrosion on the way
- Large thin-wall parts: composite skins, aluminum closures, battery-pack housings
- Joining and sealing in one: body seams, battery-pack airtightness, flange faces
- Hemmed joins: closure inner and outer panels (hemming adhesive), filling the seam and carrying shear
- Joints that need damping and noise reduction: the glue layer is a natural damping layer
- Structural and thermal bonding of cells and modules (battery-pack assembly)

**什么时候不用**
- Long-term high temperature: past the glue's Tg and heat ceiling, softening and creep accelerate
- Joints whose primary load is peel or impact — hybrid joining is required
- Joints needing frequent disassembly or in-situ repair
- Lines with an extremely fast takt and no cure equipment
- Long-term strong UV or chemical exposure without validated weathering
- Load-bearing joints requiring 100% NDI acceptance: defect detectability is below welding and riveting and needs dedicated NDT capability

### 主线位置
当前: 1
标题: Adhesive bonding flow
说明: Surface prep is half the work

1. Surface prep —— degrease, roughen, prime (the make-or-break step)
2. Mix and spread —— two-component ratio, even application
3. Mate and clamp —— locate, fixtures apply even pressure
4. Cure —— room or heat cure, time and temperature controlled
5. Inspect —— ultrasonic for voids, peel-strength sampling

### 容易混淆
- vs **Brazing**：molecular vs metallic — adhesive takes little heat (tens to a couple hundred degrees) but joins anything cold with no distortion; brazing takes heat but is metal-only. The difference is bond type and temperature ceiling.
- vs **Spot Welding**：face vs point stress — adhesive spreads over the whole face (thin-sheet and composite friendly); spot welding concentrates (thin sheet dents); automotive lightweighting 'weld-bonds' both (welds take peel, glue takes shear). The difference is stress distribution.
- vs **Riveting**：continuous layer vs discrete fasteners — adhesive seals and loads evenly but is irreversible and needs aging assessment; rivets are reliable and inspectable but concentrate stress and do not seal; aviation composites mix them. The difference is stress and disassembly.
- vs **Diffusion Welding**：polymer interlayer vs atomic diffusion — diffusion welding lets interface atoms interdiffuse under high temperature and pressure, matching the parent metal, but needs heat and pressure and is metal-only; adhesive joins dissimilar materials cold, with the heat ceiling locked by the polymer. The difference is bond type and temperature.

### 选择题
Why do steel-aluminum car bodies rely on structural adhesive rather than welding steel to aluminum — the root reason?
- A. Glue is cheaper than welding
- B. Steel and aluminum's melting points differ hugely and co-melting forms brittle alloys — fusion welding is nearly impossible; structural adhesive joins them cold and even blocks galvanic corrosion
- C. Adhesive strength is always higher than welding
- D. Adhesive needs no surface preparation
答案: B
解析: Steel-aluminum is fusion welding's 'forbidden pair' (melting gap + brittle intermetallics); the realistic answers for dissimilar joints are adhesive or rivets; the glue layer also isolates steel from aluminum against galvanic corrosion, two birds one stone; adhesive strength is exquisitely surface-sensitive (D wrong), and which is stronger depends on the case (C).

### 接下来学什么
- [[riveting]] —— composite structures' partner joint: riveting
- [[brazing]] —— the hot contrast for dissimilar metals
- [[spot-welding]] —— the other hand in automotive weld-bonding
