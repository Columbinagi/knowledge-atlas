## 328. Laser Cutting

- id: `laser-cutting`
- 主题: `t3`

### 你可能会说

> The sheet part changed — just send the new program. Laser it.

### 是什么
Laser cutting heats material with a high-density beam and blows the melt away with gas, separating without contact — the modern standard answer for thin/medium plate blanking: change the drawing, change the program, no die. By light source, fiber lasers now do the metal work; CO2 lasers have retreated to non-metals.

### 别名
Laser blanking、Laser cutting、Fiber/CO2 laser cutting (by source)

### 正文分点
#### Principle
The laser focuses through optics to a tiny spot whose density instantly melts and vaporizes the material; a coaxial gas jet (oxygen fueling, nitrogen shielding, or compressed air) blows the melt out, forming the kerf — the spot tracks an NC path and the kerf draws the contour. Three mechanisms: oxygen cutting (iron-carbon alloys; oxygen's exotherm speeds it, edges oxidize), melt cutting (nitrogen blows; oxide-free edges, a bit slower), vaporization (thin stock, high power). Kerf widths of tenths of a millimeter, narrow HAZ — "extreme density + a tiny interaction zone" is the root of all laser cutting's traits.

#### What it makes
Flat blanking and piercing of carbon steel, stainless, aluminum, copper: sheet parts, electrical cabinets, decorative pieces, pipe intersections (dedicated tube lasers). Thickness tenths of a millimeter to twenty-plus (fiber lasers go thicker on steel), square edges, small burrs (when tuned), tenths-of-a-millimeter precision. No contact, no die: change the drawing, change the program — one-offs cost the same as batches; the line from blanking. Efficiency: thin sheet at meters per minute. Limits: thick plate slows and costs steepen, reflective materials (thick aluminum/copper) risk back-reflection, complex 3D faces want five-axis or robots.

#### Die-free flexibility is its survival logic
Blanking's traditional two roads: blanking (fast but dear dies, slow changeover) and flame (no die, rough). Laser slots between: no die like flame, quality near blanking — so small/medium-batch sheet blanking became its franchise. The sheet shop's "laser blank + CNC brake + welding" line is built around that flexibility. Read this and the laser cutter's status as sheet-shop standard equipment explains itself.

#### Typical defects
Burr: power-gas mismatch, dross hanging at the kerf's bottom. Burned edges: heat input high, the edge widening (thin sheet's classic). Taper: focus position off, kerf wide on top. Dross: stainless nitrogen cutting at low pressure. HAZ: local property change (edges hardening). Tuning orbits the quartet "power — speed — focus — gas"; most defects explain as mismatches of these four.

#### Light sources: fiber versus CO2
Laser cutting splits by light source into two families: fiber lasers (ytterbium-doped, wavelength about 1.07 µm) and CO2 lasers (10.6 µm). Metals absorb the 1 µm band far better than 10.6 µm, and absorption climbs further as the metal heats — which is why fiber lasers own metal blanking; CO2 absorbs better in acrylic, wood, glass and ceramics, so it still cuts non-metals and marks.
Fiber lasers also win structurally: wall-plug efficiency is high (a typical order of thirty percent, versus about ten percent for CO2), the beam travels in a fiber with no external mirrors, and the machine is compact. The price: high-reflectivity materials (copper, brass, thick aluminum) absorb little when cold, so back-reflection at pierce is a real risk — met with higher peak power, back-reflection protection, or a different process.

#### Focus position and spot: where the energy density lands
The focusing lens squeezes the whole beam into a spot a tenth of a millimeter across or so (typical order, set by focal length and beam quality); power divided by spot area is the power density — on the same 6 kW-class fiber source, a short focal length gives a small, intense spot with shallow depth of field for thin sheet, while a long focal length gives a bigger spot with deeper focus so thick plate cuts through.
Focus position (the focal point above or below the surface) sets the kerf shape: focus on the surface (zero) gives the best accuracy; focus below the surface (negative) puts more energy at the bottom and drains slag well, which thick plate uses; too far below and the kerf runs wide on top and narrow at the bottom with visible taper, too far above and the bottom stops cutting. Re-check focus whenever the nozzle or the plate thickness changes.

#### Assist gas: oxygen, nitrogen, compressed air
Assist gas is not just for blowing slag — it helps decide edge quality and cost. Oxygen is for carbon steel: it burns with the iron and adds heat, giving the fastest cuts and the thickest capability, but the cut face carries an oxide layer and a wider HAZ, so steel that must be painted or welded later needs that layer dealt with.
Nitrogen is for stainless, aluminum and galvanized sheet: inert shielding gives a bright, oxide-free edge that can be welded directly; the price is high-purity nitrogen at high pressure (teens of bar, typical) and the gas bill; on galvanized sheet it also saves the zinc. Aluminum is rarely cut with oxygen — the reaction is violent and the edge rough — so it goes with nitrogen or compressed air.
Compressed air is the cheapest: plain carbon steel and aluminum parts use it, with slight edge oxidation; pressure must match nozzle bore and stand-off — too high over-cools and actually grows dross. Gas choice order: material and edge requirement first, then cost.

#### Piercing and lead-in: why the start point is the fragile one
Every contour starts with a pierce: the beam dwells on one point, slag sprays up and heat concentrates at the start, and the thicker the plate the longer the pierce (seconds on thick carbon steel). Piercing runs either pulsed (low duty cycle, little heat input) or ramped (power and pressure stepped up).
The start point usually sits in the scrap outside the contour, and a lead-in (arc or straight) cuts into the contour so the pierce mark stays on scrap and off the mating edge. Dense nests of small parts use micro-joints — a few tenths of a millimeter of connecting metal — so parts do not tip or scatter, snapped after unloading; common-line cutting shares one kerf between neighbours, saving pierces and material, but heat distortion and spacing must be worked out together.

#### Quality metrics and acceptance
A laser cut is judged on five things: kerf width (typically 0.2–0.5 mm, order of magnitude), perpendicularity and taper, edge roughness (typically Ra of a few to a dozen-plus micrometers depending on material and parameters), bottom dross, and HAZ width (typically 0.1–0.3 mm on carbon steel, varying with thickness and heat input).
Acceptance usually cites the drawing or a thermal-cut quality classification (such as the perpendicularity and roughness classes of ISO 9013); this card does not copy the class numbers — the drawing and the first-article sheet rule. The first article checks size, taper, dross and critical mating edges; batch sampling watches dross and distortion trends — nozzle wear and dirty optics let quality drift slowly.

#### Tuning the quartet together
Within the quartet, power and speed pair up: at one power, too fast leaves the cut incomplete with bottom dross; too slow piles heat in, overburns and widens the kerf, and distorts thin sheet. Judge speed by the striations and the bottom dross: right on, the striations lean slightly forward and the dross is light and easy to knock off.
Tuning order: pick gas and pressure by material, set focus by thickness, hold power and try speed, then fine-tune pressure and stand-off. Re-test after a new sheet lot, a new gas supply, or nozzle wear. Thin sheet and fine contours use pulse modulation to cut average heat input; medium and thick plate stay continuous-wave for efficiency.

#### Nesting, common-line cutting, and the shop chain
Sheet stock, not machine time, dominates laser cutting cost, so nesting sets the quote: part spacing must leave room for distortion and kerf compensation (a few millimeters, typical), neighbours share a common line where they can, and the leftover shape should serve the next small-part batch. Rust, oil and unevenness change absorption and show up directly as dross or incomplete cuts.
Cutting is only the first step of the sheet chain: deburr ([[deburring]]), bend ([[bending]]), weld ([[laser-welding]]). Holes too close to a bend line get dragged out of shape, so keep clearance by thickness and bend radius; a cut edge is a steadier bend datum than a scribed line.

#### Boundaries: jobs that should not go to the laser
Too thick, too large, too heat-sensitive, too mirror-like — each has a better home: extra-thick carbon steel favours flame, medium-thick plate at volume favours plasma; composites, hardened parts and temper-sensitive parts go to waterjet ([[waterjet-cutting]]) for a cold cut with no HAZ; precision small parts in conductive stock go to wire EDM ([[wire-edm]]) — slow, but accurate with a controllable kerf.
3D curved faces and saddle cuts on reducing pipes are beyond a flat-bed laser — five-axis or robot cutting, or another process; reflectivity risk on thick copper and brass needs its own evaluation. And one neighbour worth separating: laser welding ([[laser-welding]]) uses the same beam to fuse material rather than remove it, with completely different power density and gas logic.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Laser cutting: the beam focuses through optics melting through the sheet, coaxial gas blowing the melt, the kerf tracking the path">
  <rect x="176" y="22" width="52" height="42" rx="4" fill="var(--brand)" opacity="0.85"/>
  <path d="M186 64 L202 118 L218 64 Z" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.2"/>
  <line x1="202" y1="64" x2="202" y2="150" stroke="var(--orange)" stroke-width="3"/>
  <rect x="80" y="150" width="250" height="28" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="196" y="150" width="12" height="28" fill="var(--surface)"/>
  <path d="M190 108 v14 M214 108 v14" stroke="var(--brand)" stroke-width="1.4" stroke-dasharray="3 3"/>
  <path d="M298 164 h26 M312 156 l12 8 -12 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="240" y="42">Laser head + optics</text>
    <text font-size="12" x="222" y="96">Focused spot</text>
    <text font-size="12" x="60" y="144">Sheet</text>
    <text font-size="12" x="240" y="186">Kerf (very narrow)</text>
    <text font-size="12" x="244" y="136">Gas blows the dross ↓</text>
    <text font-size="12" x="50.2" y="208">Power — speed — focus — gas: the quartet sets quality</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="238" y1="90" x2="208" y2="100"/>
    <line x1="256" y1="132" x2="220" y2="128"/>
  </g>
</svg>
```

### 一句话
The laser melts through the sheet at a point, gas blowing the dross in sync — no die, change the program; flexible blanking's king.

### 使用场景
**什么时候用**
- Small/medium-batch sheet blanking and piercing — die-free flexibility
- Complex contours and fine patterns (beyond or too dear for blanking dies)
- Tube cutting, rapid prototyping, many-variant small-batch production
- Stainless and aluminum needing an oxide-free edge that can be welded or painted directly (nitrogen cutting)
- Thin sheet with fine hole arrays and odd contours — where a blanking die is too dear or too slow

**什么时候不用**
- Huge volumes of one contour — blanking's die amortizes to faster and cheaper
- Extra-thick plate — laser loses on both efficiency and cost; plasma or flame is realer
- Cut faces as precision mating surfaces — the HAZ means further machining
- Composites, hardened or temper-sensitive parts — go waterjet for a cold cut
- Thick copper and brass — reflectivity and absorption work against you; evaluate alternatives first

### 主线位置
当前: 1
标题: Laser cutting flow
说明: The quartet tune: power — speed — focus — gas

1. Load and align —— sheet onto the table, datum edges found
2. Nest —— CAM nests the parts, paths optimized for stock
3. Pierce and cut —— pierce each contour, then cut the path
4. Blow and check —— gas shields and clears; check burrs
5. Unload and inspect —— size checks, deburr; on to bending or welding

### 容易混淆
- vs **Plasma Cutting**：energy density — laser's tiny spot cuts narrow and precise (fine work on thin/medium plate); plasma is coarser, wider, faster, and more economical on thick plate; fine-versus-thick is the divide. The difference is edge quality and thickness ceiling.
- vs **Flame Cutting**：heat source and materials — flame cuts only carbon steel (by oxidation); laser cuts all; extra-thick carbon favors flame's cost. The difference is material and thickness domains.
- vs **Blanking**：hot cut vs cold press — laser is die-free and flexible (small/medium batches); blanking's die yields a part a second (volumes); edge quality favors blanking (no HAZ). The difference is batch economics and edge heat.
- vs **Waterjet Cutting**：hot vs cold — laser is fast with a HAZ; waterjet has none and cuts anything but slowly and dearly; heat-sensitive materials (composites, tempering-sensitive hardened parts) go waterjet. The difference is heat effect and material domain.

### 选择题
Why do many-variant small-batch sheet shops choose laser cutting over blanking — the core reason?
- A. Laser quality always beats blanking
- B. No die — change the drawing, change the program, variant switching at zero cost; blanking's dies only amortize at volume
- C. Laser machines are cheaper than presses
- D. Lasers make no burrs
答案: B
解析: Flexibility is laser's survival logic — no die drives "changeover cost toward zero", hitting many-variant small-batch pain exactly; at volume blanking is faster and cheaper (A backwards), laser machines are not cheap (C), and mistuned parameters burr all the same (D wrong).

### 接下来学什么
- [[waterjet-cutting]] —— the cold-cut alternative for heat-sensitive materials
- [[blanking]] —— the volume-side counterpart: blanking
- [[plasma-cutting]] —— the fast alternative for medium-thick plate at volume
- [[wire-edm]] —— the thermal-removal cousin for precision small parts
