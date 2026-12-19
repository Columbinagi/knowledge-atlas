## 210. Blanking and Punching

- id: `blanking`
- 主题: `t2`

### 你可能会说

> Ten thousand gaskets to punch — the blanking die will see to them.

### 是什么
Blanking separates sheet metal along a closed contour with a punch and die on a press — in blanking the slug is the wanted part, in punching the remaining sheet is; one stroke, one piece, the absolute mainstay of volume sheet blanking and hole piercing.

### 别名
Press blanking、Blanking and punching、Die cutting、Sheet blanking

### 正文分点
#### Principle
The punch above, the die below, the sheet clamped between their cutting edges: elastic deformation, plastic deformation, then cracks nucleate and run at the edges until the upper and lower cracks meet and the sheet separates. The cut face has three bands: rollover (the smooth pressed-in zone), burnish (the die-polished shear band), fracture (the rough torn zone) — the higher the burnish share, the better the face quality, and it is decided by the punch-die clearance: proper clearance aligns the upper and lower cracks; too much clearance tears badly with big burrs; too little wears edges fast with secondary tearing.

The cracks do not start in the middle of the sheet: one opens at the punch-side top surface and one at the die-side bottom surface, each running inward until they meet — separation is complete only then. With proper clearance the two cracks line up and leave a clean diagonal break; with too much clearance they miss each other, the already-cracked portion keeps being pressed and is sheared a second time, stepping the face and stretching the burr.

#### What it makes
The full range of sheet separation: gaskets, brackets, electrical connectors, motor laminations (high-speed punching of silicon steel), blanking for panel parts. Thickness typically from hundredths of a millimeter to over ten. Accuracy: ordinary blanking at tenths of a millimeter (blank grade); fine blanking another order higher (see its entry). Volume: tens to hundreds of strokes a minute, one die good for tens of millions of hits — in the world of mass thin-sheet parts there is no rival. Shape is limited to "flat + press direction": the contour lies in one plane, one direction per stroke.

Brackets, terminals, laminations and panel blanks on a car all walk this road; blanking only separates, and the bending, drawing and flanging that follow belong to other press operations — a multi-station progressive die often strings separation and forming onto one line. It can also punch several parts or many holes in one stroke: multiple punches raise throughput, and a compound die holds hole-to-contour concentricity.

#### Clearance is blanking's first parameter
Punch-die clearance is set at a few to a dozen-plus percent of sheet thickness (by material hardness) — the balance point of face quality, dimensional accuracy and die life. Get clearance wrong and every trouble arrives: big burrs, stepped cut faces, off-size parts, chipped edges. "Clearance" recurs across the press family (blanking, drawing, bending) — the shared key to reading press tooling.

In die design clearance is marked as a bilateral value, and the datum flips between operations: blanking sizes from the die, punching from the punch — wear enlarges the die and shrinks the punch, so with those datums a reground die still cuts good parts. Real clearance is built at assembly: guide-post clearance, die-set stiffness, press accuracy and mounting offset all make the gap vary around the contour — so a burr on one side only points first to uneven clearance, not to a globally large one.

#### Typical defects
Burr: worn edges or wrong clearance extrude long thin burrs along the cut — the most common scrap signature. Over-wide fracture band: too much clearance, low burnish share. Dimension drift: edge wear moves sizes (blanked parts grow, punched holes shrink — wear directions oppose). Sheet bowing: blanking stresses release; thin large parts warp easily. Daily press-shop patrols watch burrs and burnish share — they are the die condition's "dashboard".

Burr shape tells the cause: too much clearance gives long thin burrs with a torn step at the root; too little gives short bright burrs and two burnish bands on the face (secondary shear); a dull edge raises the burr evenly all round. Local burrs point to assembly, all-round burrs to wear — this rule reads faster than any table.

Judge the cut face on four features: rollover, burnish band, fracture band, burr. Burnish share is the most direct indicator — soft stock with proper clearance reaches about half the sheet thickness; hard stock or excess clearance widens the fracture band and squeezes the burnish thin. Size and form go with it: blank outline, hole diameter, hole position, edge squareness, flatness; ordinary blanking commonly lands around IT11 (indicative, per the process document).

Volume production does not measure every part: the first article gets the full dimensional check, patrol inspection watches burr height and burnish share, and either exceeding its limit stops the press for a die check; keep the last piece as a sample to trace drift across a die change.

#### Where the blanking force comes from, and how to size the press

Blanking force is the force that shears the material: it is estimated as contour perimeter × sheet thickness × shear strength, times a factor covering clearance, edge wear and material scatter; shear strength is commonly taken at seven to eight tenths of tensile strength (indicative, per material handbooks and process documents). The longer the contour, the thicker the stock, the harder the material, the larger the force.

Sizing the press is not just the blanking force: stripping force, ejecting force and hold-down force add on top, and the peak at the shearing instant needs margin. Peak reduction lives on the edge — a bevel edge lets the cut start from one side so the length shearing at any instant shrinks, at the cost of bending the sheet and needing hold-down and a kicker; stepped punches put the several punches at different heights so they load in sequence.

#### What a blanking die is made of

By function a blanking die is five groups of parts: working parts (punch and die), locating parts (stop pin, pilot pin, side cutter, guide plate), stripping and ejecting parts (stripper plate, ejector block, kicker), guiding parts (guide posts and bushings), and clamping parts (die shoe, punch plate, backing plate, shank). Smooth stripping is often underestimated — a stripper that scores the edge or the part defeats the best clearance.

By operation combination there are three types: a single-operation die does only blanking or only punching, cheap and right for medium volumes; a compound die blanks and pierces in one stroke with high inner-to-outer concentricity, right for precision parts such as connectors and motor laminations; a progressive die lines up piercing, blanking, bending and drawing as stations, the most productive and easiest to automate — but the die is big, hard to set up and expensive.

#### Layout: material utilization is calculated

How parts are arranged on the strip is called layout: the scrap left between parts and between part and strip edge is the bridge, and the distance between corresponding points of adjacent parts is the pitch. The bridge compensates feed and locating error, keeps the strip from tearing or being pulled into the die, and gives the edge enough strength — too small tears the strip, too large wastes material.

Material utilization is part area divided by (pitch × strip width). On thin-sheet volume parts material is a big share of cost, so a few points are real money: switching from straight to angled layout, interlocking and multi-row nesting all raise utilization; a minimum-scrap layout saves the most but worsens burrs and accuracy and shortens die life, so it suits simple shapes with loose requirements.

#### Where materials and gauges fit

Blanking likes material that is soft, tough and non-sticking: low-carbon steel is the archetype, taking small clearance and a high burnish share; aluminium and copper alloys are punched often but stick to the die and curl their burrs, so they need lubrication and die surface treatment; stainless work-hardens strongly and wears the die fast, so clearance opens up; silicon steel runs on high-speed progressive dies, with die material, lubrication and insulating coating all purpose-matched; high-strength steel means high force and fast edge wear.

Gauge sets the two ends of the window: thin stock warps easily and is hard to feed and locate, so clearance must be more exact; medium plate needs big force and shows large rollover and face slope, so it wants larger clearance, bevel edges and stronger hold-down; thicker than that is no longer economic. Coated stock changes the picture too — the zinc layer of galvanized sheet flakes at the shear, so burrs and coating damage are judged separately.

#### Die wear, regrinding and life

Wear concentrates at the edge: hard particles, oxide scale and coatings in the stock scrape it like abrasive, and aluminium and stainless steel also adhere as a built-up edge; the edge radius grows and clearance is worn open, so burrs rise and force climbs. Burr height is therefore the most practical life criterion — many shops change the die at a burr-height limit rather than at a stroke count.

Die material sets the life class: cold-work die steel (Cr12MoV and the like; grade and heat treatment per the die maker's standard) for small and medium volumes, cemented-carbide inserts for high volume and high-speed silicon-steel punching, plus a TiN-type coating on the edge. Regrinding needs a record: how much was removed, how sizes are compensated, how many grinds remain — and after every grind the clearance is re-checked and a first article trial-punched; press safety depends on light curtains and two-hand control, and no die management replaces them.

#### Scope: where this card stops

This card covers one thing only: separating sheet along a closed contour with a blanking die — blanking and punching, cold, from thin sheet to medium plate. Fine blanking is the other route (small clearance, triaxial compression, an all-burnish face) and is mentioned only for contrast; drawing, bending and flanging form rather than separate, and belong to their own cards; laser, waterjet and plasma cutting separate without a die, sharing the work with blanking by batch economics; guillotine shearing is an open straight edge and usually prepares the strip ahead of blanking.

To judge whether a part should be blanked, ask three questions first: is the volume high enough, is the shape a flat closed contour, is blank-grade accuracy enough. If all three pass, blanking is usually the cheapest road.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Blanking: the punch drives the sheet into the die edge, shearing along the contour; the punched-out slug is the blanked part and a hole remains in the sheet">
  <rect x="66" y="110" width="76" height="16" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="182" y="110" width="82" height="16" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="142" y="54" width="40" height="56" rx="3" fill="var(--brand)" opacity="0.85"/>
  <rect x="142" y="126" width="40" height="16" fill="var(--orange)" opacity="0.92"/>
  <rect x="66" y="126" width="72" height="30" fill="var(--gray-4)" opacity="0.35"/>
  <rect x="186" y="126" width="78" height="30" fill="var(--gray-4)" opacity="0.35"/>
  <path d="M162 36 v14 M155 42 l7 7 7 -7" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="128" y="42">Punch ↓</text>
    <text font-size="12" x="60" y="102">Sheet</text>
    <text font-size="12" x="60" y="174">Die (edge)</text>
    <text font-size="12" x="196" y="174">Punched part (blank)</text>
    <text font-size="12" x="60" y="208">Tiny edge clearance only — then the face is clean</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="90" y1="170" x2="90" y2="158"/>
    <line x1="244" y1="162" x2="216" y2="140"/>
  </g>
</svg>
```

### 一句话
The punch drives the sheet along a closed contour into the die — blanking takes the part, punching keeps the sheet, and clearance is the first parameter.

### 使用场景
**什么时候用**
- Mass thin flat parts: washers, brackets, terminals, laminations, panel blanks
- Flat contour + hole patterns, pierced in one compound stroke
- Thin gauge, fixed shape, huge quantities to separate
- Compound or progressive die lines that punch several holes or parts per stroke
- Press lines where thin blanks feed bending, drawing and welding downstream

**什么时候不用**
- One-offs and small batches — the die will not amortize; laser or waterjet instead
- Very thick plate — blanking force is huge and face quality poor; flame/plasma cut instead
- 3D forming — that is drawing and bending's territory
- Precision at fine-blanking grade with an all-burnish face — that is fine blanking
- Shapes needing 3D forming or a non-planar contour — bending and drawing own those

### 主线位置
当前: 1
标题: Blanking flow
说明: One stroke does it all; die condition decides quality

1. Feed the sheet —— coil or sheets auto-fed by pitch
2. Blank —— punch enters, material separates along the edge cracks
3. Strip and eject —— stripper lifts the sheet, ejector pushes the slug out
4. Check burrs —— patrol burnish share and burrs to read die condition
5. Wash and rust-proof —— clean the press oil, pack for the next step

### 容易混淆
- vs **Fine Blanking**：both sheet separation — ordinary blanking runs wide clearance, torn fracture bands, blank-grade precision; fine blanking's triaxial compression + tiny clearance + stinger ring yields an all-burnished face an order more precise. The difference is face quality, precision and equipment cost.
- vs **Laser Cutting**：separation method — laser needs no die, cheap per piece, quick to reprogram, fits small batches and thick plate; blanking's die is dear but a piece a second — the volume world belongs to blanking. The difference is batch economics and heat effect.
- vs **Shearing**：shearing is an open straight edge (a shear cuts strips); blanking is a closed contour; shearing is usually blanking's upstream stock-prep. The difference is edge form and output shape.
- vs **Deep Drawing and Bending**：blanking separates the sheet and leaves a cut face; forming makes the sheet flow plastically and leaves no cut face — it is judged on springback, wrinkling and thinning. One progressive die often strings both together, but the quality criteria are completely different.

### 选择题
A blanking part's burrs suddenly grow large. What should be checked first?
- A. Whether the material grade changed
- B. Punch-die clearance condition and edge wear
- C. Whether the press got faster
- D. Shop temperature change
答案: B
解析: Burrs are the die condition's first signal — dull worn edges or clearance opened by wear immediately worsen tearing and burrs; a material batch change may matter but is checked after the die (A), and press speed and shop temperature are not the main burr causes (C, D).

### 接下来学什么
- [[fine-blanking]] —— the finishing route to an all-burnished cut face
- [[deep-drawing]] —— sheet stamping's next stop: from flat to solid
- [[bending]] —— the usual next step after blanking: folding a flat blank into a bent part
