## 516. Thermoforming

- id: `thermoforming`
- 主题: `t5`

### 你可能会说

> Blister packaging for half a die — one sheet, one suck, one part.

### 是什么
Thermoforming heats plastic sheet until soft, then presses it onto a mold with vacuum, air pressure or mechanical force — the making of disposable food containers, blister packs, bathtubs and refrigerator liners.

It changes no material grade; it only reshapes sheet into a shell — sheet from extrusion or calendering goes in, trimming, heat sealing and printing come out. Sheet runs from a few tenths of a millimeter to several millimeters thick, and part area can reach several square meters: large, shallow open shells are its home ground.

### 别名
Vacuum forming (colloquially "suck molding")、Hot-pressure forming、Blister forming、Pressure forming；thin-gauge and heavy-gauge thermoforming by sheet thickness.

### 正文分点
#### Principle
Sheet (from a few hundred microns to millimeters) is clamped in a frame and heated to its softening point, then "sucked" onto the mold surface by vacuum (vacuum forming), "pressed" by compressed air (pressure forming), or "shoved" by a plug (plug assist) — the sheet seats on the mold face and cools, then trims into parts. "Softened sheet + one-sided seating" is the essence: one face is the mold face (precise), the other a free face (coarse, thickness varying with stretch). Only one mold face exists — tooling cost far below injection (half a die).

Heating is thermoforming's first variable. Amorphous plastics (PS, PVC, PMMA) soften gradually above their glass transition temperature, with a wide forming window; semi-crystalline plastics (PP, PE) only soften near their melting point, with a narrow window that collapses if overheated. The common yardstick is "soft, not molten": soft enough to seat, not fluid enough to tear. A large sheet sags under its own weight when heated, and the sag directly sets wall-thickness uniformity.

Seating force has three sources: vacuum forming uses the pressure difference across the sheet, capped at one atmosphere — under 0.1 MPa (indicative) — so deep large parts often feel force-starved; pressure forming adds compressed air behind the sheet, lifting the differential to a few tenths of a megapascal (indicative); plug assist applies mechanical force, a plug pushing the hot sheet into the cavity, with plug shape and temperature deciding where the material goes. Once seated, the sheet is chilled by the mold face: the mold side replicates surface and dimensions, the free side forms according to its stretch history; cooling shrinkage makes the part grip a male mold, so male molds need draft while female cavities need vacuum holes.

#### What it makes
Open thin shells: disposable food ware (boxes, cup lids), blister packaging (product trays), refrigerator liners, bathtubs, automotive interior shells, light-box covers, seedling trays. Thickness tenths of a millimeter to several, areas to several square meters (the large-part edge — dies cheap). Volume: from dozens of pieces (wood or plaster molds — prototyping) to millions (multi-cavity high-speed lines) — "small batches work" is the key divide from injection. Materials: PP, PS, PVC, PET sheet (sheet comes from extrusion or calendering — thermoforming is sheet's downstream).

By gauge there are two families: thin sheet (below about 1.5 mm, cutoffs vary by house convention) mostly packaging — food boxes, cup lids, blisters, electronics trays, running dozens of shots a minute on inline roll-fed machines; heavy sheet (several to a dozen-plus millimeters) makes structural shells — refrigerator liners, bathtubs, automotive interior skins, trunk liners, logistics totes. On materials, PS and HIPS are cheap and easy to form, PP resists heat and oil, PET is clear but needs drying, PVC is clear yet restricted for food contact, PC is clear and tough, and PMMA or ABS composite sheet makes bathtubs and interior skins. The volume span is the key divide from injection: wood or plaster molds prototype from dozens of pieces, while aluminum multi-cavity molds carry millions.

#### Draw ratio and wall distribution are its shape boundary
Stretched into deep cavities, the sheet thins unevenly: bottom and corners stretch hardest and go thinnest — high draw ratios make ugly wall distributions (thin bottoms, thick flanges). Countermeasures: plug assist (a plug pushes the sheet first before vacuum, "stuffing" thick material to the bottom), pre-bubble. "Thermoforming can't go deep" is trade wisdom — deep thin-wall bodies go to injection or blow; large shallow shells are thermoforming's home ground.

Draw ratio (depth ÷ short opening side) is the rough ruler: plain vacuum forming gets strained past 0.3–0.5, plug assist plus pre-bubble reaches the 0.8–1.0 range (indicative); deeper than that, change process. Wall thickness follows area conservation: average thickness after forming is roughly the original gauge divided by the stretch area ratio, and the thinnest corners often keep only 20–30% of the original gauge (indicative) — measure bottom, corner and side wall. The countermeasures work as a set: plug assist pushes thick material toward the bottom, pre-bubble balloons the sheet before drawing for evener stretch, localized heating softens hard corners alone, and part design enlarges corners and avoids sharp angles; shallow large flats need almost no assist, which is why packaging can run at high speed.

#### Typical defects
Over-thin rupture: deep draws or uneven sheet temperature. Bubbles and pips: wet sheet or heating too fast. Wrinkles: sheet excess (more area than the mold needs) piling up at edges. Poor seating (webbing): too few vacuum holes or weak vacuum, the free face rough and lifted. Warp: uneven cooling or early demold. Tuning orbits the triple sync of "sheet temperature — vacuum/pressure — cooling"; heating uniformity is the first variable.

Sorting defects by heat–force–cold is easier. Heat: low sheet temperature brings springback, poor seating and corner rupture; high temperature brings excess sag, thick top and thin bottom, yellowing or degradation, even sticking to the mold; moisture in the sheet (PET, PC, PLA especially) bubbles into pips and haze. Force: weak vacuum or too few vacuum holes leaves webbing and a rough free face; drawing too fast freezes the sheet mid-travel; excess pressure causes flash or blow-out. Cold: uneven mold temperature or early demolding warps the part; a male mold gripping too hard with too little draft pulls white and distorts on release. A few are easily misread: vacuum holes leave dimples (hole marks) that must avoid appearance faces; gels and flow lines from the extruded sheet transfer straight through — a sheet-quality issue; oversize parts usually trace to under-compensated shrinkage and stretch.

#### Key Parameters and Typical Magnitudes
Typical magnitudes (indicative), subject to the sheet data sheet, machine manual and process card:
- Sheet gauge: thin 0.2–1.5 mm, heavy 2–10 mm order.
- Sheet temperature: material-dependent; amorphous plastics often a bit over 100 °C, semi-crystalline near their melting point (indicative).
- Pressure differential: vacuum forming under 0.1 MPa; pressure forming a few tenths of a megapascal (indicative).
- Mold temperature: usually controlled at tens of °C; hot molds give detail, cold molds short cycles (indicative).
- Draw ratio: vacuum 0.3–0.5, plug assist 0.8–1.0 order (indicative).
- Shrinkage: about 0.3%–2%, higher for semi-crystalline grades (indicative).
- Draft: 1°–3° order (indicative), larger for male molds and deep cavities.
- Cycle: seconds to tens of seconds for thin packaging, minutes for heavy parts (indicative).

#### Sheet and Material Selection
Thermoforming is sheet's downstream; sheet quality sets the floor. Sheet comes from extrusion ([[extrusion]]) or calendering ([[calendering]]), and thickness tolerance, internal stress, gels and moisture arrive with it; incoming inspection checks grade, lot, gauge and appearance, and hygroscopic sheet is dried to its moisture target (per the material data sheet). Material choice answers four questions: clear or not (PET, PVC and PC each trade off); heat or not (PP microwaves, PS does not); food contact or not (compliant grades and migration testing); secondary operations or not (printing, heat sealing and bonding are surface-energy sensitive). Multi-layer co-extruded sheet splits the functions: virgin skins keep appearance and food-contact compliance, a regrind core cuts cost, and a foamed core adds stiffness at lower weight ([[foaming]]).

#### Process Window and Tooling
Setup order is temperature–timing–cooling: first tune the heating zones until the whole sheet softens evenly (edges lose heat and usually need a boost), then set when and how fast vacuum or air starts (draw once the sheet is in place), then set cooling and demolding. The core is the triple sync of sheet temperature, pressure differential and cooling: temperature decides how deep, differential decides how tight, cooling decides how much the part deforms after release. The mold is only half a die, but half a die is not simple: a female cavity replicates the outside, common for packaging; a male mold replicates the inside and, with plug assist, evens wall thickness on deep draws, but cooling grips it, so draft must be generous. Mold material follows volume — wood, plaster or epoxy for trials, aluminum for production, steel for very long life; the mold face carries vacuum holes and vent grooves, placed at corners and the deepest points.

#### Inspection and Acceptance
Acceptance rests on three things: wall, size and appearance. Wall thickness is checked by ultrasonic gauge or sectioned sampling, covering bottom, corners, side walls and flange; size checks key fits and flatness, with warp added for heavy parts; appearance follows limit samples, judging webbing, hole marks and gels each on its own terms; packaging adds seal and drop tests, and sterile-barrier validation for medical packaging follows the product standard and customer spec. Process control watches sheet lot, heater aging and mold cleanliness: change the gauge or the regrind ratio and the wall distribution drifts, so a new lot means a new first-piece sign-off.

#### Boundary
This card covers thermoplastic sheet thermoforming only (twin-sheet included). Injection belongs to [[injection-molding]], blow molding to [[blow-molding]], rotomolding to [[rotomolding]]; sheet's upstream belongs to [[extrusion]] and [[calendering]], foamed sheet to [[foaming]], and film preforms for in-mold decoration to [[in-mold-decoration]]. Thermoforming makes shells, not stock and not solids.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Thermoforming: heated softened plastic sheet is vacuum-sucked onto the female cavity wall, cooling into a thin-shell part">
  <rect x="96" y="104" width="200" height="14" fill="var(--gray-4)" opacity="0.4"/>
  <rect x="126" y="118" width="150" height="72" rx="8" fill="var(--gray-4)" opacity="0.4"/>
  <path d="M110 96 q90 20 180 0" fill="none" stroke="var(--orange)" stroke-width="4" opacity="0.9"/>
  <path d="M110 96 q-6 -18 8 -26" fill="none" stroke="var(--orange)" stroke-width="4" opacity="0.5"/>
  <path d="M290 96 q6 -18 -8 -26" fill="none" stroke="var(--orange)" stroke-width="4" opacity="0.5"/>
  <g stroke="var(--brand)" stroke-width="1.6" fill="none">
    <path d="M150 128 h12 M210 128 h12 M170 150 h12 M190 172 h12"/>
  </g>
  <g fill="var(--orange)" opacity="0.9">
    <path d="M150 128 l6 -6 6 6 M210 128 l6 -6 6 6 M170 150 l6 -6 6 6"/>
  </g>
  <path d="M150 20 h100 v16 h-100 Z" fill="var(--gray-4)" opacity="0.35"/>
  <g stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="3 4">
    <line x1="130" y1="36" x2="146" y2="92"/><line x1="200" y1="36" x2="200" y2="92"/><line x1="270" y1="36" x2="254" y2="92"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="146" y="16">Heater</text>
    <text font-size="12" x="256" y="58">Vacuum draw ↓</text>
    <text font-size="12" x="66" y="104">Softened sheet</text>
    <text font-size="12" x="286" y="140">Female die</text>
    <text font-size="12" x="60" y="221.4">"Large and shallow" is its die-economics zone</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="276" y1="54" x2="248" y2="70"/>
    <line x1="316" y1="136" x2="280" y2="136"/>
  </g>
</svg>
```

### 一句话
Sheet heated soft, one vacuum pull and it seats — large shallow shells where the die economics crush injection.

### 使用场景
**什么时候用**
- Volume open thin shells: packaging, food ware, liners
- Large shallow shells (fridge liners, bathtubs) — die economics crush injection
- Small-batch prototyping and new-product trials (simple molds suffice)
- Thin-sheet packaging at volume: food boxes, cup lids, blisters, electronics trays (inline trimmed)
- Heavy structural shells: automotive interior skins, trunk liners, logistics totes
- Clear or high-gloss covers (PC, PMMA sheet)

**什么时候不用**
- Closed hollows — blow molding or rotomolding
- Deep complex bodies — injection molding
- Precision mating parts — the free face is coarse
- Thick load-bearing structures — wall limited by stretching; use injection molding or metal
- Very high volumes of small fixed shapes — injection's unit cost wins once tooling is amortized
- Thermosets and long-fiber composites — compression molding, SMC or RTM

### 主线位置
当前: 1
标题: Thermoforming cycle
说明: Load — heat — form — trim

1. Load and clamp —— sheet clamped in the frame
2. Heat to soften —— infrared or oven to the softening point
3. Form —— vacuum or pressure seats it (plug assist if needed)
4. Cool and set —— cooled in the mold, shape held
5. Trim and inspect —— trimmed outside the mold, wall and appearance checked

### 容易混淆
- vs **Injection Molding**：half die vs full die — thermoforming's die makes one face only (cheap, stretched sheet, depth limited); injection uses a full die (dear, shape-free); "shallow shells thermoform, solid bodies inject". The difference is die cost and depth domain.
- vs **Blow Molding**：open vs closed — thermoforming makes open shells (single-wall sheet); blow molding makes closed hollows (double-wall parison); "cups suck, bottles blow". The difference is closure and blank.
- vs **Twin-sheet forming**：one sheet vs two — twin-sheet forming (two sheets formed together then heat-welded around) makes hollow double-wall parts (fridge doors, double-wall cups), thermoforming's extension toward closed parts. The difference is sheet count and hollow capability.
- vs **Vacuum Bagging**：thermoforming uses half a die to pull sheet onto the mold face and makes a plastic shell; vacuum bagging uses a bag film to compact a lay-up onto the mold before cure (the composites route). Both say "vacuum", but the object and the product differ.

### 选择题
Refrigerator liners and bathtubs — large shallow shells — go to thermoforming rather than injection. The decisive factor?
- A. Thermoformed parts look nicer
- B. A full injection die for a large flat part is huge and dear — thermoforming needs only half a die, plus cheap sheet; the economics win outright
- C. Thermoforming is more precise
- D. Injection machines cannot make large parts
答案: B
解析: In the "large and shallow" domain, die economics rule — half-die + cheap sheet hits exactly this need; free-face precision is actually worse (C), and giant injection machines exist but the die bill does not pay (D).

### 接下来学什么
- [[injection-molding]] —— the deep-cavity contrast: injection molding
- [[calendering]] —— the sheet's upstream: calendering
- [[blow-molding]] —— the closed-hollow contrast: blow molding
- [[extrusion]] —— where the sheet comes from: extrusion
