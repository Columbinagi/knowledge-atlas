## 500. Injection Molding

- id: `injection-molding`
- 主题: `t5`

### 你可能会说

> Hundreds of thousands of plastic parts — cut a mold and injection-mold them.

### 是什么
Injection molding is a forming process in which plasticized polymer melt is injected under pressure into a mold cavity, held under pressure, cooled, and then the part is ejected — the absolute workhorse of plastics manufacturing; nearly every plastic item in daily life comes from it. Plasticizing, filling, packing, cooling and ejection are squeezed into one cycle of a few tens of seconds, one part or several per shot; the mold decides what shape and surface can be made, the process decides whether every part comes out the same — molding quality is the product of "mold × process".

### 别名
Injection forming、Injection moulding、injection molding (US spelling)、shooting plastic (shop-floor slang)

### 正文分点
#### Principle
Plastic pellets in the barrel are conveyed by the rotating screw and plasticized by heat and shear ("the screw stirring a pot of hot porridge"); melt accumulates ahead of the screw tip. The screw then advances like a piston, injecting the melt at high pressure into the closed mold cavity; once filled, the mold holds pressure (packing), cools the part to shape, opens and ejects. The whole cycle takes tens of seconds. "Plasticize — inject — pack — cool" is the universal four-beat rhythm of thermoplastic parts; molds weigh from a few hundred kilograms to dozens of tonnes, and hot-runner systems make gates smaller and less wasteful.

Plasticizing draws its heat from two places: the barrel heaters and the shear friction of the rotating screw. Plastics conduct heat poorly, so external heat alone melts the core slowly — shear heating does most of the work, which is why "melt temperature" is not the same as "barrel set temperature". The screw has feed, compression and metering sections; screw speed and back pressure set plasticizing uniformity and shear heat, the first degree of freedom when setting up a machine.

The melt is shear-thinning — the higher the shear rate, the lower the viscosity — so thin walls are injected fast to fill before the melt freezes; too fast and the melt jets, folds in air and scorches at the last-filled point. The flow front is a "fountain flow": the surface layer freezes against the cold mold wall into a skin while the core keeps moving forward, stretching molecules along the flow direction — the physical origin of anisotropic shrinkage and weld lines.

Packing feeds shrinkage: while the gate is still open the screw keeps topping the cavity up, but packing pressure is lost along the flow path — thick sections far from the gate shrink most. Once the gate freezes, more packing only raises internal stress; hence "pack until the gate freezes". Cooling often takes more than half the cycle (indicative); mold temperature sets the cooling rate, and with it crystallinity, shrinkage and residual stress.

#### What it makes
The shapes possible with thermoplastic parts are nearly limitless: housings, snap-fits, gears, threads, thin-wall containers, and complex parts with inserts (insert molding). Wall thickness down to a few tenths of a millimeter (thin-wall packaging). Dimensional accuracy typically a few tenths of a millimeter (precision molding reaches hundredths — watch glasses, optical parts). Surface: transferred from the mold face — polished steel gives a glossy surface, textured steel a grained one; a plastic part's appearance is essentially a copy of the mold's. Volume threshold: molds are expensive (tens of thousands to the millions) and pay off only from a few thousand parts upward — the absolute king of high-volume plastics.

The material range is just as wide: commodity, engineering and specialty plastics, plus glass-filled, mineral-filled and flame-retardant modified grades, all mold; on a car, PP bumpers, PC lamp lenses, flame-retardant PA and PBT connectors and battery brackets are all injection molded, while molding thermosets belongs to compression and transfer molding.

#### Shrinkage and warpage are injection molding's physical baseline
Melt shrinks as it cools (from a few tenths of a percent to a few percent), and shrinkage is anisotropic (molecular orientation makes it directional) — mold dimensions are scaled up by the shrinkage rate, and gate location and packing design decide whether shrinkage is uniform. Warpage (a flat part becoming a "pot lid") is the visible face of uneven shrinkage, injection molding's most classic defect family. "Where the gate sits, whether cooling is uniform, and whether packing is enough" decide warpage — and that is mostly what injection-molding CAE flow analysis computes.

Shrinkage has three sources: thermal contraction, crystallization shrinkage (crystalline plastics pack molecules into the lattice as they cool, shrink more and are sensitive to mold temperature), and orientation shrinkage (different along and across the flow). The cavity is cut at "part size × (1 + shrinkage rate)", yet the rate changes with material, wall thickness, gate and process — it is not a constant, so precision work compensates through trial-mold measurement. Warpage is countered with uniform walls, symmetric gating, even cooling, and enough but not excessive packing.

#### Typical defects
Sink marks and voids: thick sections cool slowly and shrink more — surface dents or internal vacuum holes ("thick walls always sink"). Warpage: uneven shrinkage bends the part. Weld lines: where two melt fronts meet — a fine line on the surface, weaker in strength (gate location decides where it lands). Silver streaks: wet resin not dried, moisture pulling silvery stripes on the surface. Ejector blush and scuffing: ejection force too high or draft too small. Flash: clamping force too low or a worn parting face. "Dry the resin" is injection molding's first discipline — nine of ten silver streaks are moisture.

Short shots: not enough pressure or speed, low melt temperature, a gate too small or poor venting; trapped gas and burning: insufficient venting lets the melt compress gas to a high temperature and leave scorch marks; flow marks and jetting: the gate is too small or the melt enters as a jet instead of advancing along the wall; black specks: carbonized material in the barrel, incomplete purging or contaminated regrind. Sorting by defect family finds the parameter fastest: filling looks at speed and venting, packing at pack pressure and clamp force, cooling at mold temperature and water circuits.

#### Key parameters and typical magnitudes
Below are typical magnitudes (indicative), subject to the material data sheet and process card:
- Wall thickness: commonly 1–4 mm; thin walls under 1 mm; walls over 4 mm sink, so change the structure or use gas assist.
- Melt temperature: PP about 200–260°C, ABS about 220–260°C, PA about 240–280°C, PC about 280–320°C (indicative).
- Mold temperature: amorphous plastics commonly 60–100°C, crystalline 80–120°C (indicative); a hotter mold shrinks less, lowers internal stress and improves surface, but lengthens the cycle.
- Injection pressure: commonly tens to 150 MPa; thin-wall and precision parts can reach 200 MPa or more (indicative).
- Packing pressure: commonly 50%–80% of injection pressure (typical design convention), packed until the gate freezes.
- Clamp force: estimated as "cavity pressure × projected area", with cavity pressure commonly 30–60 MPa (indicative), plus 10%–20% margin.
- Cycle time: a few seconds for thin-wall packaging, tens of seconds for general parts, minutes for thick parts.
- Drying: hygroscopic resins such as PA, PC and PET must be dried; hopper drying is commonly 80–120°C for 2–4 h (indicative).

#### Materials and selection
Selection answers three questions first: mechanics (strength, toughness, modulus), environment (temperature, media, aging, flame retardancy) and processing (flow, shrinkage, moisture uptake, crystallinity). Common automotive pairings: PP with talc or glass fiber for bumpers, door panels and instrument-panel skeletons; ABS and PC/ABS for interiors; PC for lamp lenses and PMMA for tail lamps; PA6 and PA66 with glass and flame retardants for connectors and structural parts, PBT for electrical parts. Glass fiber increases anisotropic shrinkage and warpage, weakens weld lines and wears the screw and barrel; flame retardants narrow the temperature window; regrind ratio affects properties and color and is usually capped for automotive parts (customer specification governs).

#### Process window
Setup runs backwards: fix melt and mold temperatures from the material first, then injection speed and the transfer position (fill to about 95% before packing), then packing pressure and time, and finally cooling time — the criteria are a part that ejects undistorted with stable dimensions. Packing pressure is often set by the weigh method: part weight rises with packing pressure and levels off onto a plateau. The window edges are concrete: too hot degrades, yellows or burns; too cold gives short shots and weak weld lines; too much pressure flashes, too long packing raises internal stress; too fast traps gas and scorches, too slow leaves cold slugs and flow marks. Stable production rests on locked parameters, first-article approval and patrol inspection — not on one cleverly found setting.

#### The mold is the other half
The mold consists of the mold base, cavity and core, feed system, cooling, ejection, venting and guiding. The gate type sets production logistics and appearance: a side gate suits a two-plate mold, a pin-point gate a three-plate mold that self-degates, a submarine gate cuts at ejection; gate location also fixes weld-line position, orientation and packing transmission. A hot runner produces no runner scrap and can use sequential valve gates to control weld lines and packing, at the cost of complexity and high thermal-stability demands on the resin. Cooling channels are commonly 8–12 mm in diameter and 10–20 mm from the cavity surface (indicative); vents are 0.02–0.03 mm deep (indicative), deeper ones flash; ejector pins should sit on thick sections and ribs with balanced force. Steel molds last on the order of hundreds of thousands to a million shots (indicative); the trial-mold record becomes the production standard.

#### Inspection and acceptance
First-article inspection looks at three things: key dimensions, an appearance limit sample and part weight — weight is the most sensitive indicator of filling and packing, a quick check of process stability. Patrol inspection samples dimensions, appearance and weight; critical parts commonly require a process capability index of 1.33 or better (common industry convention, subject to drawing and technical agreement); internal voids can be sampled by industrial CT (see the industrial CT card). Performance is sampled per lot: tensile, flexural and impact, with the weld line sampled separately; assembly trials check fit, leak-tightness and the dimensional chain, judged against drawings, material data sheets and technical agreements.

#### Boundary
This card covers only ordinary injection molding of thermoplastics. Two-shot and multi-color molding belong to [[two-shot-molding]], gas assist to [[gas-assisted-injection]], metal inserts to [[insert-molding]], in-mold decoration to [[in-mold-decoration]]; continuous profiles to [[extrusion]], hollow vessels to [[blow-molding]], thermosets to [[compression-and-transfer-molding]], plastic welding to [[hot-plate-welding]], and metal powder injection molding (MIM) to [[metal-injection-molding]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Injection molding cycle cross-section: the screw plasticizes melt in the barrel, which is shot through the nozzle and sprue into the closed mold cavity and cooled into the part">
  <!-- Hopper (with feed throat) -->
  <path d="M42 12 h26 l-7 20 h-12 Z" fill="var(--surface)" stroke="var(--border)"/>
  <rect x="50" y="32" width="10" height="27" fill="var(--surface)" stroke="var(--border)"/>
  <!-- Barrel -->
  <rect x="48" y="58" width="130" height="34" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <!-- Screw (helical, schematic) -->
  <line x1="54" y1="75" x2="172" y2="75" stroke="var(--brand)" stroke-width="2"/>
  <path d="M60 68 l10 14 l10 -14 l10 14 l10 -14 l10 14 l10 -14 l10 14 l10 -14 l10 14 l10 -14 l10 14 l8 -11" fill="none" stroke="var(--brand)" stroke-width="1.6"/>
  <!-- Nozzle -->
  <path d="M178 58 L198 68 L198 82 L178 92 Z" fill="var(--surface)" stroke="var(--border)"/>
  <!-- Sprue -->
  <rect x="198" y="71" width="30" height="8" fill="var(--orange)" opacity="0.9"/>
  <!-- Fixed mold half -->
  <rect x="204" y="40" width="26" height="112" fill="var(--gray-4)" opacity="0.35"/>
  <!-- Moving mold half -->
  <rect x="284" y="40" width="26" height="112" fill="var(--gray-4)" opacity="0.35"/>
  <!-- Part (box-section) -->
  <rect x="230" y="64" width="44" height="54" rx="4" fill="var(--orange)" opacity="0.9"/>
  <rect x="240" y="74" width="24" height="34" rx="3" fill="var(--surface)"/>
  <!-- Ejector pin -->
  <g stroke="var(--text-2)" stroke-width="2">
    <line x1="310" y1="82" x2="330" y2="82"/>
    <line x1="310" y1="96" x2="330" y2="96"/>
    <line x1="310" y1="110" x2="330" y2="110"/>
  </g>
  <!-- Labels -->
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="34" y="10.8">Hopper</text>
    <text font-size="12" x="60" y="106">Screw</text>
    <text font-size="12" x="148" y="46">Nozzle</text>
    <text font-size="12" x="226" y="30">Mold</text>
    <text font-size="12" x="234" y="152">Part</text>
    <text font-size="12" x="312" y="128">Ejector</text>
  </g>
  <!-- Leader lines -->
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="66" y1="96" x2="76" y2="88"/>
    <line x1="162" y1="48" x2="184" y2="62"/>
    <line x1="238" y1="34" x2="216" y2="50"/>
    <line x1="248" y1="140" x2="250" y2="120"/>
  </g>
</svg>
```

### 一句话
The screw shoots plasticized melt into the closed cavity — "plasticize, inject, pack, cool" in a four-beat cycle; one part every few tens of seconds.

### 使用场景
**什么时候用**
- High-volume plastic parts: housings, structural parts, packaging, snap-fits (the larger the volume, the better the mold economics)
- Complex shapes in one shot (snap-fits, threads, inserts)
- Precision plastic parts (optics, connectors) — precision molding
- Automotive interior and exterior parts: bumpers, door panels, instrument panels, lamp lenses and trim
- Electrification and electrical plastic parts: connectors, battery module brackets, busbar insulators, charging-gun housings
- Parts needing mold-textured, paint-free surfaces or in-mold decoration

**什么时候不用**
- Small batches or prototyping — the mold cost cannot amortize; go to 3D printing or machining
- Very large parts (meter scale) — machines and molds hit their limits; rotomolding or composites instead
- Continuous profiles — extrusion (molding makes "parts", not "stock")
- Hollow vessels — blow molding or stretch blow molding is more economical
- Thermosets and long-fiber composites — compression molding, SMC or RTM routes
- Extremely uneven or very thick walls — voids and internal stress are hard to control; change the structure or use gas assist

### 主线位置
当前: 1
标题: Injection cycle
说明: A four-beat cycle measured in tens of seconds

1. Clamp and lock —— the mold closes and locks, braced against injection force
2. Inject and fill —— the screw advances, melt fills the cavity
3. Pack and cool —— packing feeds shrinkage, cooling sets the part
4. Open and eject —— the mold opens, ejector pins push the part out
5. Remove and trim —— gates and flash removed, appearance checked

### 容易混淆
- vs **Extrusion**：parts vs stock — injection makes discrete parts (housings, gears), extrusion makes continuous profiles (tube, sheet, film, filament); "molding makes parts, extrusion makes stock". The difference is product form and production mode.
- vs **Blow molding**：melt vs parison — injection shoots melt straight into the cavity, blow molding first makes a tube-like parison then inflates it into a hollow vessel; hollow parts belong to blow molding. The difference is the forming route.
- vs **Compression molding**：flowing melt vs pressed charge — injection "shoots" melt into the cavity (good flow, complex shapes), compression "presses" the charge solid in the cavity (mostly thermosets). The difference is resin type and flow.
- vs **3D printing**：mold vs layer-by-layer — injection gives extremely low unit cost at high volume behind a mold-cost wall; printing needs no mold and is flexible per piece but slow; "print the small batches, mold the large". The difference is volume economics.

### 选择题
An injection-molded flat panel warps into a "pot lid". Which cause family is most likely?
- A. Wrong resin color
- B. Uneven shrinkage — gate location, uneven cooling or uneven wall thickness gives different shrink rates in different directions; internal stress bends the flat panel
- C. The mold is too heavy
- D. Too few ejector pins
答案: B
解析: Warpage is the product of "shrinkage difference × stiffness" — CAE analysis and gate/cooling design exist to serve it; too few ejector pins cause blush, not systematic warpage (D), and color or mold weight have nothing to do with it (A, C).

### 接下来学什么
- [[two-shot-molding]] —— the upgraded injection molding: two-shot molding
- [[gas-assisted-injection]] —— thick walls and cored-out sections: gas-assisted injection molding
- [[extrusion]] —— the other pole of the plastics world: extrusion
- [[insert-molding]] —— molding around inserts: insert molding
