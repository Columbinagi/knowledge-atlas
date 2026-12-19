## 228. Powder Metallurgy

- id: `powder-metallurgy`
- 主题: `t2`

### 你可能会说

> A few hundred thousand oil-retaining bearings — press the powder and sinter it.

### 是什么
Powder metallurgy presses metal powder into a green compact and sinters it below the melting point — no melting, no large deformation; powder grains "grow" together at high temperature, dedicated to refractory metals, porous parts and mass-produced small precision parts. The finished part looks much like a machined one, yet its fracture surface still shows the fine pores left where grains bonded: they are both the performance gap to a forging and the very asset that oil-retaining bearings and filters exploit on purpose.

### 别名
Powder pressing and sintering、PM process、Sinter forming

### 正文分点
#### Principle
Metal powder (atomized or reduced) is blended with lubricant and alloying additions, loaded into a die and pressed at hundreds of megapascals into a green compact — grains interlock at near two-thirds density; the compact sinters in a protective-atmosphere furnace: at temperature, atoms diffuse across grain surfaces and necks grow, pores shrink, and the powder "welds" into one body. Density and strength rise with sintering practice and repressing/resintering; copper infiltration and oil impregnation are also on the menu (oil-retaining bearings). "Pressure forming + atomic-diffusion bonding" is the essential divide from casting (melting) and forging (deformation).

The driving force of sintering is surface energy: fine particles have a large specific surface and mobile atoms; at temperature, atoms diffuse along particle surfaces and grain boundaries, so contacts first grow a neck, then thicken into grain boundaries while pores are split, spheroidized and shrunk. Sintering is therefore not baking the powder hard — it is letting the powder grow back into grains and the pores shrink by design; iron-based parts are commonly sintered in the 1,100–1,300 °C band (typical order of magnitude), far below the melting point, with almost no shape change — the root of near-net-shape capability.

#### What it makes
Three house specialties. First, porous parts — oil-retaining bearings and filters (the porosity is designed in; no other process makes controlled pores). Second, refractory metal parts — tungsten and molybdenum and their alloys (melting points too high for conventional casting/forging; powder sintering is the standard route) and cemented carbide tools (tungsten carbide + cobalt sintered). Third, mass small precision parts — automotive synchronizer hubs, sprockets, bushings, small gears (powder forging can add density). Sizes from millimeters to hundreds of millimeters. Precision: as-sintered at tenths of a millimeter, hundredths after sizing; material utilization near 100% (near-net). Volume: die plus furnace investment is heavy; the hundred-thousand-piece class is the common threshold.

It is good at balancing volume and shape: one die presses the same shape hundreds of thousands of times, and unit cost falls fast with volume. But it can only make shapes that eject along the pressing direction — cross holes, undercuts and complex internal cavities are out and need machining or MIM to fill the gap.

#### MIM: powder metallurgy's precision branch
Metal Injection Molding (MIM): ultra-fine powder mixed with binder into feedstock, injected like plastic, debinded and sintered — far more shape freedom than die pressing (complex small parts with undercuts), precision at hundredths of a millimeter. Phone SIM trays, watch cases, small firearm parts, surgical instruments are its ground. The price: debind-sinter shrinkage is large (over ten percent) so the dimensional chain back-calculates the die; costs are high, suiting volume production of small parts.

MIM's real gate is debinding: binder is a large fraction of the feedstock and must be driven off slowly before sintering — too fast and parts blister, crack or leave residual carbon. Debinding and sintering often run as stages of one furnace, with the heat profile, atmosphere and shrinkage tuned together. It shares sintering science with die pressing, but its front end is injection molding.

#### Typical defects
Low density and strength: uneven compact density or under-sintering, many pores on the fracture. Distortion and warping: uneven green density, uneven sintering shrink. Blisters and cracks: binder decomposing too fast during debinding, gas trapped. Oxidation discoloration: atmosphere failure, parts turning black or yellow. Local carburizing/decarburizing: runaway atmosphere carbon potential. Read defects by "density distribution" and "atmosphere" first — powder metallurgy's two vital gates.

Troubleshooting walks backwards through the line: pressing first — green weight is the cheapest process control, and weight drift usually means density drift; then sintering — dew point, carbon potential and furnace temperature uniformity decide oxidation and carburizing/decarburizing; lastly post-treatment — over-sizing and heat-treat distortion show up only on the finished part.

#### Where the powder comes from: making and blending

Powder is not metal ground up. The mainstream route is atomization: high-pressure water or gas breaks a metal stream into fine droplets that solidify into near-spherical particles — good flow, uniform composition; the reduction route turns oxide scale into sponge iron powder — irregular, porous particles that interlock strongly in pressing, the low-cost workhorse for iron-based parts.

Blending tunes the recipe: base powder, alloy powders, graphite and lubricant mixed together. Alloying elements either go into every particle at the powder-making stage (pre-alloyed: uniform but hard powder, poor compressibility) or cling as fine particles to the base powder (diffusion-alloyed: good compressibility, evened out by diffusion during sintering). Lubricant protects the die, burns out and leaves pores — the hidden cost in density.

#### Pressing: where density unevenness starts

The goal of pressing is not to squeeze hard but to make green density as even as possible. In single-action pressing the pressure travels down from the upper punch, and friction against the die wall makes it decay with height — dense on top, lean at the bottom; double-action pressing, floating dies and multi-level tooling all exist to flatten that gradient.

Uneven density only shows up at sintering: dense zones shrink little, lean zones shrink much, so the part warps, twists or misses dimensions. Press tonnage is estimated from projected area times unit pressure, with unit pressures for iron-based parts typically in the hundreds-of-megapascals band; dies are usually cemented carbide or tool steel, and ejection draft must serve powder flow and crack-free ejection.

#### Sintering atmosphere: chemistry inside one furnace

A sintering furnace is a staged tunnel: a preheat zone strips lubricant, a hot zone completes grain bonding, a cooling zone sets the structure. Atmosphere is half the battle — iron-based parts usually run nitrogen-hydrogen mixes or dissociated ammonia, where hydrogen carries oxygen away from powder surfaces, and a high dew point turns parts blue or black; stainless steels fear oxidation and use vacuum or high-purity hydrogen; cemented carbides are vacuum-sintered, with cobalt liquid bonding the tungsten carbide.

Watch carbon potential: carbon moving in or out of the atmosphere carburizes or decarburizes the surface, shifting hardness and dimensions. Acceptance looks at density, hardness and microstructure: under-sintering leaves interconnected pores and low strength, over-sintering coarsens grains, misses dimensions or even collapses edges. Read that window of temperature and atmosphere and you have read the process's limits.

#### Density and porosity: one variable rules performance

Mechanical properties are almost decided by density alone: going from six or seven tenths in the green compact to over nine tenths after sintering lifts strength, hardness and fatigue limit together; residual pores are stress concentrators, and the more interconnected and sharp they are, the worse the toughness. Oil-retaining bearings turn porosity into a feature: impregnated with oil, the pores feed lubricant to the friction surface in service.

Pores come interconnected or closed: interconnected pores take oil and copper infiltration, but they also leak and corrode; closed pores do not affect sealing yet still start fatigue cracks. To add density, repress and resinter, or infiltrate copper; beyond that, powder forging and sinter-HIP press the last porosity out; if a part needs near-full density, that is the signal to switch to a forging.

#### Alloy systems: iron-based leads, but not only

Iron-based is the absolute mainstream: synchronizer hubs, sprockets, connecting rods and pump parts are mostly iron-based, with copper, nickel, molybdenum, chromium and graphite setting strength and hardenability, and sinter hardening quenching parts straight from the furnace to save a reheat. Stainless powders serve medical instruments, locks and trim; soft-magnetic pure iron serves solenoid cores and motor pole pieces, where impurities and porosity must stay controlled.

Copper and aluminium go the conduction, heat-transfer and antifriction route: copper-based oil-retaining bearings, brushes and contacts; aluminium is light, but its powder carries a stubborn oxide film and sinters with difficulty, so it stays in lower-strength parts. Refractory metals and cemented carbides are another world: tungsten, molybdenum and tungsten carbide melt too high to shape economically by conventional melting, and tungsten carbide with cobalt densifies by liquid-phase sintering — the tool and die maker's stock in trade.

#### Precision and finishing: the die sets shape, finishing sets quality

Powder metallurgy is near-net shaping, and the dimensional chain is fixed in pressing and sintering: the die cavity is scaled up by sintering shrinkage, which itself drifts with density, alloy and furnace temperature, so as-sintered tolerances commonly sit in the tenths-of-a-millimeter band; tighter calls for sizing or machining, down to hundredths of a millimeter, at the price of high pressure and thin walls that crack.

After the furnace comes a string of finishing steps: sizing to correct dimensions, oil impregnation for bearings, copper infiltration to fill interconnected pores, heat treatment for hardness, steam treatment to grow a black oxide film that combines wear resistance and rust protection; plating and painting need pore sealing first, or the bath seeps into the pores and blisters later. Inspection circles density and defects: Archimedes method for density and open porosity, hardness and metallography for sintering degree, go/no-go gauges and CMM for dimensions.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Powder metallurgy: metal powder in the die is pressed by upper and lower punches into a green compact, then sintered hot so grains diffusion-bond into a dense part">
  <rect x="84" y="88" width="120" height="74" rx="4" fill="var(--gray-4)" opacity="0.35"/>
  <rect x="92" y="110" width="104" height="44" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g fill="var(--gray-4)" opacity="0.7">
    <circle cx="104" cy="120" r="2"/><circle cx="118" cy="126" r="2"/><circle cx="132" cy="118" r="2"/>
    <circle cx="146" cy="128" r="2"/><circle cx="160" cy="120" r="2"/><circle cx="110" cy="138" r="2"/>
    <circle cx="128" cy="142" r="2"/><circle cx="144" cy="136" r="2"/><circle cx="158" cy="142" r="2"/>
    <circle cx="174" cy="132" r="2"/><circle cx="182" cy="120" r="2"/>
  </g>
  <rect x="110" y="62" width="68" height="24" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M144 40 v14 M137 47 l7 7 7 -7" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <rect x="110" y="162" width="68" height="16" fill="var(--brand)" opacity="0.6"/>
  <path d="M232 122 h36 M258 114 l11 8 -11 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <rect x="286" y="102" width="72" height="40" rx="5" fill="var(--orange)" opacity="0.9"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="122" y="34">Pressed (100s of MPa) ↓</text>
    <text font-size="12" x="52" y="206">Powder to green compact</text>
    <text font-size="12" x="240" y="94">Sinter hot →</text>
    <text font-size="12" x="286" y="160">Bonds into a part</text>
  </g>
</svg>
```

### 一句话
Powder pressed into a green compact, sintered into one body — no melting, little deformation, and the porosity itself is design.

### 使用场景
**什么时候用**
- Mass small structural parts: automotive sprockets and hubs, oil-retaining bearings, small gears (best under a few dozen grams)
- Controlled porous parts: oil-retaining bearings, filters
- Refractory metals and carbides: tungsten/molybdenum parts, carbide tools
- Complex small parts at volume (MIM): phone parts, medical devices

**什么时候不用**
- Large parts — press tonnage and die size cap them; go casting or forging
- Small batches — die and sintering investment will not spread
- Extremely impact-tough parts — residual porosity keeps toughness below forgings; be wary for critical load-bearing use
- Parts needing near-full density under load — high-fatigue rotating parts, aircraft disks — residual pores are fatigue origins; go to forgings or powder disks plus hot isostatic pressing

### 主线位置
当前: 1
标题: Powder metallurgy flow
说明: Pressing and sintering are the two cores; atmosphere runs through it all

1. Mix the powder —— base powder + alloy powder + lubricant, particle distribution controlled
2. Press —— high pressure in the die forms the green compact, density takes shape
3. Debind —— slow heat-up strips the binder (MIM route)
4. Sinter —— high temperature in protective atmosphere, grains diffusion-bond
5. Size and finish —— repress and size, oil impregnate, machine; inspect density and hardness

### 容易混淆
- vs **Casting**：melting vs sintering — casting solidifies liquid metal (dense, shape-free); powder metallurgy diffusion-bonds grains (controlled porosity, near-net, but density ceiling and lower toughness); "can tungsten be cast?" finds its answer on this line. The difference is bonding mechanism, density and toughness.
- vs **Metal Injection Molding (MIM)**：same family, different branch — conventional pressing uses rigid dies pressed one/two ways (simple shapes, cheap); MIM plasticizes with binder and injects (complex shapes, dear); sintering is shared. The difference is forming method and shape freedom.
- vs **Ceramic sintering**：same process scheme, different material — ceramics too are "powder + press + sinter", but ceramics are ionic/covalent (hard-brittle) while metals are metallic-bonded (ductile); they share "powder science", not performance worlds. The difference is bond type.
- vs **Additive manufacturing (3D printing)**：both are "powder + heat", opposite routes — powder metallurgy presses the whole shape in a die and sinters it as a body, giving volume, isotropy and low cost; additive manufacturing spreads powder layer by layer and melts point by point, with no die and full shape freedom, but it is slow, dear per part, and needs post-processing for surface and anisotropy. The difference is forming the body at once versus stacking it up.

### 选择题
Why can oil-retaining bearings be made almost only by powder metallurgy?
- A. Powder metallurgy is so cheap it has no rival
- B. Interconnected porosity can be designed and controlled; once oil-impregnated the pores become a built-in "oil reservoir" — controlled porosity is beyond melting processes
- C. Powder-metallurgy bearings are naturally the most precise
- D. Powder metallurgy needs no dies
答案: B
解析: An oil-retaining bearing is "a material carrying its own oil reservoir" — only powder processing can design controlled interconnected pores, the reason it is irreplaceable in this category; precision and dies both cost money (C, D wrong), and cost is not necessarily lowest (A wrong).

### 接下来学什么
- [[turning]] —— crossing to material removal: from forming to cutting
- [[annealing]] —— a common post-treatment of sintered parts: annealing
- [[metal-injection-molding]] —— powder metallurgy's injection branch: MIM
