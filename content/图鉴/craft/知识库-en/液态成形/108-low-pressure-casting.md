## 108. Low-Pressure Casting

- id: `low-pressure-casting`
- 主题: `t1`

### 你可能会说

> A wheel must not hold pores — low-pressure casting, steady.

### 是什么
Low-pressure casting is a casting method that applies a modest gas pressure to the melt surface in a sealed holding furnace, pushing metal up a riser tube from the bottom of the mold into the cavity — calm filling, few pores; the classic process for aluminum wheels and other leak-tight parts. The pressure only lifts the metal column to cavity height plus a margin; the melt is "swelled" up into the cavity rather than shot in: the surface rises continuously, cavity gas escapes from the top, and very little gas is entrained; after filling the gas pressure keeps pressing, the gate freezes last and feeds the casting all the way — leak-tightness and hardenability both grow along this path.

### 别名
Low-pressure pouring、Low-pressure permanent mold casting、LPDC、Low-pressure casting

### 正文分点
#### Principle
Dry compressed air (or inert gas) is fed into the sealed crucible; pressurized, the melt climbs the riser tube and fills the cavity bottom-up through the gate at the mold's base. The pressure is modest but the direction is everything: the flow stays continuous and splash-free, cavity gas has ample time to vent from the top; after filling, pressure is held until solidification finishes — the gate is the last place to freeze, and the crucible keeps feeding the casting throughout. "Fill bottom-up, solidify bottom-up" makes both shrinkage and gas porosity hard to form.
Pressure must overcome the static head of the melt: taking aluminum at 2.4 g/cm³, every 100 mm of liquid rise needs about 2.4 kPa, so a 300–500 mm cavity has a base of 7–12 kPa; adding fill resistance and venting margin, actual filling pressure lands in the tens of kPa. The pressure follows a curve: slow rise, steady filling, deceleration before full, and holding through solidification until the gate freezes — that pressure–time curve is the heart of the process.
Solidification order is the second pillar: strong cooling at the far thin sections, insulation at the gate, with the temperature gradient pointing toward the gate; while the gate is still liquid, the crucible keeps feeding through the riser tube, so shrinkage cavities are filled and shrinkage porosity is pressed shut. If the gate freezes early, feeding is cut off and shrinkage porosity appears at hot spots at once — half of the density advantage comes from calm filling, the other half from this never-interrupted channel.

#### What it makes
Aluminum is the mainstay (copper and magnesium too); typical products: road wheels, cylinder blocks and heads, housings, large thin-wall tubes. The mold can be metal or sand, giving shape freedom between die casting and sand casting: walls down to a few millimeters, medium-to-high complexity. Accuracy is typically a few tenths of a millimeter with surfaces near the permanent-mold tier. Batch flexibility is wide: wheels run on high-volume metal-mold low-pressure lines, while medium parts can run sand-mold low-pressure in smaller series.
It targets medium-to-large non-ferrous parts that must hold gas or liquid and still carry some strength: wheels are the biggest share, while cylinder heads, blocks, motor and gearbox housings, intake manifolds and brake pump bodies take the same route; housings with seal grooves and thin-wall large flat parts also rely on it to squeeze out porosity. Metal molds give a fine structure and high productivity; sand molds give shape freedom and suit medium parts in small series.

#### Where it is strong, where it is weak
Strengths are leak-tightness and structural density: no entrapped air at filling, directional feeding during solidification — high pass rates on pressure tests; that is exactly why wheels and blocks, which must hold gas or liquid, choose it. Weakness is cycle time: riser filling, filling, holding and venting all wait for solidification — far slower than die casting; riser-tube life and melt-level control are the management headaches; thick sections freeze slowly and drag efficiency further.
Compared with die casting, its edge is not shape capability but internal quality: die castings carry subsurface porosity and cannot be freely heat-treated or welded; low-pressure parts are dense, can take a T6, and pass weld and leak tests — exactly what safety parts such as wheels and cylinder heads need. Compared with counter-pressure casting, the equipment is simpler and maintenance lighter, at one tier lower density ceiling (counter-pressure is reserved for aerospace grade, see [[counter-pressure-casting]]).
The weakness account must be done honestly: filling takes seconds while holding waits for solidification, so a wheel cycle often runs in the minutes range (indicative); the riser tube is a consumable, shortened in life by erosion, thermal shock and slag build-up; and if melt level, gas content or mold temperature drifts, defects follow — low-pressure shops compete on parameter and melt-level management, not on machine tonnage.

#### Equipment and key parts
A line is "one furnace, one tube, one lid, one mold": the holding furnace keeps the melt steady and replenishes it automatically; the riser tube dips below the melt surface at its lower end and meets the gate at its upper end, the only channel for the melt; the sealed lid above the crucible carries the gas pressure, with dry compressed air or inert gas pressing on the surface; the metal mold has water or air cooling circuits, and a sand mold comes with a flask and vents.
The riser tube is the crux: cast iron, high-silicon iron or refractory ceramic, with aluminum build-up outside and slag inside that must be cleaned regularly; immersion depth sets the residual pressure and the risk of drawing in oxide skin. The gas circuit reproduces the pressure curve with proportional valves and sensors, and a dryer guards the dew point — moisture is the source of hydrogen pinholes; venting relies on vent plugs, ejector-pin clearances and parting-line grooves. A ceramic foam filter ahead of the gate catches inclusions, and rotary argon degassing or vacuum degassing lowers hydrogen.

#### Pressure curve and key parameters
Parameter setpoints are calibrated to the cavity: a 300–500 mm liquid-rise height corresponds to about 7–12 kPa of aluminum static head, and with fill resistance and margin the filling pressure is usually taken in the tens of kPa, with holding one tier higher; a melt temperature of 690–730 °C and a metal mold at 300–450 °C are typical magnitudes (indicative). Too low a pressure starves feeding; too high sticks to the mold and tears the gate; a rise that is too fast shocks and entrains gas, and one that is too slow lets the surface oxidize and lose heat — follow each shop's process card and machine manual.

#### Process window and how to use
Fix the solidification order first, then the pressure curve: insulate or heat the gate area, cool the far sections hard (water lines, inserts, chills), with the gradient pointing at the gate; wheel molds typically run water cooling in the lower die and the rim, while the gate bush is kept insulated instead. Hold until the gate cross-section freezes, judged by the pressure-curve knee, weighing or experience-based timing — releasing early causes sink, releasing late sticks and tears.
Melt and melt level are the other half: after degassing, measure hydrogen (reduced-pressure sample or a hydrogen meter) and pour only when it passes; skim the surface, replenish to keep the immersion depth, and keep the coating thin and even. X-ray or CT sampling on the first part and after mold changes; leak and metallographic checks at frequency in production. Capacity comes from better cooling and multi-cavity molds, not from faster filling; small batches are more economical on sand-mold low-pressure.

#### Material and structure
Aluminum alloys are mainly Al-Si-Mg, with wheels commonly of the A356 type (AlSi7Mg family, industry-typical, not the only choice): good as-cast ductility and moderate strength, while T6 solution treatment plus aging raises strength and hardness markedly. Melting requires grain refinement (Ti, B) and modification of eutectic silicon (sodium salts or strontium) so that silicon does not grow into coarse needles and plates; iron forms acicular iron phases that split the matrix, so charge materials and tools must be kept low in iron. Metal molds cool fast, giving a small secondary dendrite arm spacing, higher strength and density; sand-mold low-pressure is one tier coarser. Heat-treatment details belong to [[solution-treatment]] and [[age-hardening]], structure evaluation to [[metallographic-analysis]].

#### Typical defects
Porosity: mostly fine subsurface pores from humid intake air (moisture decomposing into hydrogen) or air drawn in by the riser tube. Slag inclusions: crucible-surface oxide drawn down the tube into the cavity — surface drossing and melt filtration are critical. Shrinkage: holding pressure too low or the gate freezing too early, cutting off feeding at hot spots. Defects from eroded riser tubes cluster near the gate.
Match defects to parameters: uniform subsurface pinholes — check hydrogen content and intake dew point; pinholes clustered near the gate — check riser-tube slag and coating gas evolution; shrinkage porosity at hot spots — check holding pressure and whether the gate froze early; cold shuts at far thin walls — check mold temperature, filling speed and venting; sticking and tearing — check coating and excessive holding pressure. Oxide-film inclusions are sheet-like and directional, sourced from surface oxide and gas entrained in the runner.
Inspection follows part criticality: leak-tight parts get leak testing ([[leak-testing]]), load-bearing parts X-ray or industrial CT ([[radiographic-testing]], [[industrial-ct]]), near-surface flaws penetrant testing ([[penetrant-testing]]), mechanical and metallographic tests sampled per batch ([[mechanical-testing]], [[metallographic-analysis]]), and dimensions by CMM ([[cmm-measurement]]); acceptance criteria follow the drawing and technical agreement.

#### Boundary: what this card covers
This card covers only the low-pressure main line of pressurizing the crucible surface and filling bottom-up through the riser tube: principle, equipment, pressure curve, process and defects. Counter-pressure casting belongs to [[counter-pressure-casting]], vacuum suction casting to [[vacuum-suction-casting]], squeeze casting to [[squeeze-casting]], gravity permanent mold casting to [[permanent-mold-casting]], and high-pressure die casting to [[high-pressure-die-casting]]; sand casting and core making to [[sand-casting]] and [[core-making]], investment and plaster molds to [[investment-casting]] and [[plaster-mold-casting]], and the NDT overview to [[ndt-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Low-pressure casting: pressure on the crucible melt surface pushes metal up the riser tube from below, filling the mold cavity above calmly">
  <rect x="128" y="34" width="144" height="40" rx="5" fill="var(--gray-4)" opacity="0.35"/>
  <path d="M150 74 h100 v20 q0 6 -8 6 h-84 q-8 0 -8 -6 Z" fill="var(--orange)" opacity="0.9"/>
  <rect x="140" y="152" width="120" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="148" y="160" width="104" height="20" fill="var(--orange)" opacity="0.9"/>
  <rect x="192" y="92" width="16" height="66" fill="var(--orange)" opacity="0.85"/>
  <rect x="188" y="140" width="24" height="14" fill="var(--orange)" opacity="0.85"/>
  <g stroke="var(--brand)" stroke-width="2" fill="none">
    <path d="M186 176 l-6 10 M200 178 l0 12 M214 176 l6 10"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="148" y="26">Mold · cavity</text>
    <text font-size="12" x="214" y="122">Riser tube</text>
    <text font-size="12" x="66" y="174">Holding furnace</text>
    <text font-size="12" x="256" y="188">Melt pressurized</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="112" y1="170" x2="138" y2="170"/>
    <line x1="256" y1="182" x2="220" y2="176"/>
  </g>
</svg>
```

### 一句话
Pressure on the melt surface pushes metal gently up the riser tube into the cavity — clean filling, first choice for leak-tight parts.

### 使用场景
**什么时候用**
- Leak-tight, density-sensitive non-ferrous parts: wheels, blocks, heads, pressure housings
- Medium to large volumes that cannot accept die-casting porosity risk
- Thin-wall large flat parts that demand calm filling
- Castings that will later be T6 heat-treated or welded, which die castings cannot take
- Medium batches that want metal-mold cycling without the cost of expensive die-casting tooling

**什么时候不用**
- Super-large-volume thin-wall parts chasing cycle time — die casting is a tier faster
- Ferrous foundries — riser tubes and crucibles suffer in molten iron; the process is not mature for steel
- Small batches of complex parts — sand-mold low-pressure's equipment and process management do not pay
- Parts at the top of the aerospace density requirement — counter-pressure casting is the better fit

### 主线位置
当前: 1
标题: Low-pressure casting process flow
说明: The core is "gentle pressurized rise, hold until solid"

1. Charge and seal —— melt in the crucible, seal up, prepare dry gas
2. Pressurize and fill —— surface pressurized, metal rises the tube and fills bottom-up
3. Hold pressure —— pressure maintained, casting solidifies top-down, gate feeding
4. Release pressure —— after solidification pressure drops, tube metal returns to the crucible
5. Open and take out —— mold opens, casting removed, gate cut and cleaned

### 容易混淆
- vs **High-pressure die casting**：opposite pressure scale and fill speed — low-pressure fills slowly and calmly with few pores and holding-feed; die casting is fast and violent, stronger in shape and volume, but porosity is its birthmark. The difference is pressure scale, cycle time and density.
- vs **Counter-pressure (differential-pressure) casting**：same pressurized-crucible family — counter-pressure puts both crucible and mold in pressure vessels and fills on the pressure difference, with higher ambient pressure and better feeding for premium aerospace parts; low-pressure pressurizes only the crucible side, far simpler equipment. The difference is equipment complexity and the density ceiling.
- vs **Gravity permanent mold casting**：both metal molds — low-pressure filling is calm with fewer pores and shrinkage, and the gate feeds; but equipment and cycle management are heavier. Gravity pouring is simpler and cheaper, with quality resting on risers and pouring skill. The difference is filling control and equipment investment.
- vs **Vacuum suction casting**：the pressure direction is reversed — low-pressure adds positive pressure on the melt surface to push metal up, while vacuum suction casting draws a vacuum on the cavity side to pull it up; both fill calmly, but vacuum suction casting leans toward thin-wall small parts and blade-type castings, while low-pressure handles medium-to-large leak-tight parts. The difference is the pressure source and the size range.
- vs **Squeeze casting**：the feeding means differ — low-pressure relies on gas pressure for continuous feeding and solidifies at ambient pressure; squeeze casting applies mechanical high pressure directly through a punch (slow filling plus high-pressure compaction), giving higher density but simpler shapes. The difference is where the pressure comes from and the shape capability.

### 选择题
Why do aluminum wheels use low-pressure casting rather than die casting?
- A. Low-pressure machines are cheaper than die casting machines
- B. Wheels demand leak-tightness and fatigue performance; low-pressure fills calmly with dense structure and no die-casting porosity risk
- C. Low-pressure casting cycles faster than die casting
- D. Low-pressure casting can make steel wheels
答案: B
解析: Wheels are safety parts that must hold pressure and survive fatigue — die casting's subsurface porosity is a serious liability under load and heat; low-pressure's calm filling and bottom-up solidification give high density, trading cycle time for quality (C is exactly backwards); low-pressure equipment is not cheap (A wrong), and its mainstay is non-ferrous (D wrong).

### 接下来学什么
- [[high-pressure-die-casting]] —— the other pressure extreme; see where the two scales diverge
- [[investment-casting]] —— switch to the higher-accuracy casting route
- [[counter-pressure-casting]] —— the pressurized upgrade: counter-pressure casting
- [[vacuum-suction-casting]] —— the mirror route: a vacuum on the cavity side pulls the melt up
