## 732. Hot Isostatic Pressing (HIP)

- id: `hot-isostatic-pressing`
- 主题: `t7`

### 你可能会说

> The printed part has internal flaws — HIP presses the pores shut.

### 是什么
Hot Isostatic Pressing places the part in hot, high-pressure inert gas and closes internal pores with isotropic pressure — the "internal repair" of printed and cast parts, and a consolidation route for powder materials. It changes no composition and needs no die; what it changes is whether pores are still there inside the material: the same print carries gas pores and lack-of-fusion voids before HIP; after HIP the pore walls collapse, the mating faces diffusion-weld shut, and density climbs toward theoretical.

### 别名
HIP、HIP densification、HIP sintering (in the powder-consolidation context)、HIP processing

### 正文分点
#### Principle
The part seals inside a high-pressure vessel charged with argon and taken up in temperature and pressure — heat softens the material (creep and diffusion activated) while gas pressure presses uniformly from all directions (isotropic). Isolated internal pores destabilize at temperature, collapse under the pressure, and their faces diffusion-weld shut; density climbs toward theoretical. Because pressure is isotropic, the part's shape barely changes — "repair the inside, leave the outside" is exactly what separates it from every die-forming process. Temperature, pressure and soak windows are designed per material and porosity; batch cycles run in hours.

Break the "pressing shut" into three steps: plastic deformation collapses irregular pores first (lack-of-fusion voids, shrinkage porosity); creep keeps the pore walls drawing toward the centre at temperature; diffusion welding lets the fresh metal faces now in contact interdiffuse and grow the gap shut. Pressure, temperature and time are all indispensable: pressure must be high enough for the pore-wall matrix to yield at process temperature, otherwise it is only elastic flattening that springs back on unloading; if temperature and time fall short, pores only shrink and never weld — that is where "incomplete closure" comes from.

Spherical gas pores are the hardest to press: the smaller the pore, the harder the trapped gas is compressed, the back-pressure rises, and once balanced the pore stops collapsing; argon neither dissolves in the metal nor diffuses out, so it can only remain as a flattened sphere. Lack-of-fusion and shrinkage pores hold little gas to begin with and offer large mating faces, which is why HIP is especially effective on the lack-of-fusion defects of additive parts; for gas pores it makes them "smaller", not "gone" — acceptance watches the size and distribution of residual pores.

The shape barely moves because hydrostatic pressure does only volumetric work: a solid part shrinks in volume only by its porosity; powder-can consolidation is the exception — the shape follows the can as the powder shrinks.

#### What it makes
Densification of additive parts: SLM and EBM prints always carry residual pores (gas pores and lack-of-fusion voids); HIP closes them and fatigue improves markedly — printed criticals (titanium implants, aerospace parts) treat it as standard post-processing. Welding shut casting porosity: internal shrinkage in critical castings (turbine disks, casings), HIP-remediated to pass inspection. Powder consolidation: superalloys, carbides, powder HSS — powder in a can, HIPed straight to dense billet, forming and densifying at once. The family also diffuses parts to each other. One line: any high-value part "with isolated internal pores that must not be scrapped" is its ground.

By industry: aerospace (titanium structural parts, nickel-base disks and casings), medical (titanium implants), tooling (cemented carbide, powder HSS), automotive (additive and PM load-bearing parts); powder consolidation also has the sinter-HIP variant, common in the cemented carbide industry.

#### What it can and cannot press shut
It closes "isolated" pores — metal continuous around them, gas neither in nor out, pressure transmitted through the metal to collapse them. Two kinds it cannot: surface-connected porosity (gas enters from the surface and squats in the void — surface openings must be sealed or machined away before HIP) and oversize pores (too much gas, leaving flattened-sphere traces after pressing). So characterize the pores' connectivity and size first — industrial CT is often its pre-step. Cost and cycle are the other boundary: dear equipment, hours per batch; ordinary parts cannot amortize it.

Two "non-pore" defects also stay: inclusions are solid — pressing does not squash them away; cracks depend on opening and cleanliness — a clean internal crack that can mate has a chance to weld shut, but one that is oxidized or already propagating cannot be counted on; scrap or repair it first.

Cost is counted per part: furnace fill, fixture footprint, and whether yield really improves; the typical customer is the critical part — small batch, every piece mission-critical.

#### Key parameters and typical ranges
Temperature is set by the material, the rule being "hot enough for the matrix to soften so pores collapse, not so hot that grains run away": titanium alloys commonly 900–1000 °C, nickel-base superalloys 1100–1250 °C, aluminium alloys 400–500 °C, steels 1000–1200 °C (indicative, subject to the process specification). Printed titanium also faces the beta-transus trade-off — hotter is not automatically better.

Pressure commonly runs 100–150 MPa, with high-pressure machines to the 200 MPa level (indicative); the criterion is being well above the material's yield strength at process temperature, otherwise pores will not collapse; the higher the pressure, the faster the collapse, and equipment class and cost jump with it.

Soak is commonly on the order of 2–4 h (indicative), and a single furnace cycle is reckoned at the 8–20 h level (indicative); too short a soak leaves pores unwelded, too long coarsens grains.

Atmosphere is mostly argon, nitrogen for some steels; purity and dew point are hidden parameters — oxygen and moisture oxidize pore walls and kill diffusion welding. Furnace chamber size caps the part envelope; load and fixturing set the per-part cost.

Residual porosity: industry practice is "close to theoretical density", often at the 0.x% level (indicative), accepted per drawing and material specification — "close" is not "zero pores".

#### Process window and can design
Process flow: pre-check (CT or ultrasonic for pores and connectivity) → clean and seal/can → load → evacuate and backfill argon → ramp temperature and pressure → soak and hold → controlled cooling and unload → re-inspect.

Solid parts (castings, prints) generally go in without a can, but surface-connected pores must be sealed: weld, coat, or machine away the open layer, or high-pressure argon drives into the defect and the surface sinks on unloading. Leave gaps between parts in the load — two parts touching at temperature and pressure will diffusion-weld together.

Powder consolidation must be canned: powder goes into a steel or glass can, evacuated and welded shut; during HIP the can shrinks with the powder, and the billet shape is set by the can design. The can material must not react with the work and must flow plastically at temperature; complex shapes use glass cans. A leaking can is the classic accident — gas gets into the powder and the compact is still porous after pressing.

Ramping and cooling are the other half of the window: too fast a ramp creates through-thickness gradients and can build thermal stress; too fast a cool introduces residual stress; some units carry fast cooling (gas quench) that merges "densification plus solution treatment" into one step. Thermocouple placement sets temperature uniformity.

#### Typical defects and how to spot them
Incomplete closure: temperature or time short — pores shrunken but not welded (ultrasonic or CT re-inspection still finds them). Surface sinks: connected pores pressing in, local surface depressions (sealing done poorly before HIP). Abnormal grain growth: temperature window set too high — densification achieved but grains coarsened, hurting properties. Distortion: poor canning design or wildly varying wall thickness — shape deviation even under isotropic pressure (fixturing and canning are HIP's process-design core). Acceptance is "re-inspection" — densification must close the loop non-destructively; HIP is not an inspection waiver.

A few more: contamination (carbon pickup from the heating element or atmosphere, oxide colour from leaks), sticking (a too-dense load diffusion-welding together), can leakage (locally still porous), residual stress (improper cooling) — the common root is the process curve and the loading; keep records for traceability.

#### Acceptance and re-inspection loop
Non-destructive testing is the main route: routine internal defects with ultrasonic testing ([[ultrasonic-testing]]), complex parts and lattices with industrial CT ([[industrial-ct]]), critical parts with both. Destructive testing covers density (Archimedes method), metallography (pores, grains, contaminated layer), and mechanics (tensile, hardness, plus fatigue for fatigue-critical parts) — HIP's gain shows up mainly in fatigue life.

Batch traceability and process qualification are the other layer: process curves, furnace numbers and load maps kept on file; special processes in aerospace and medical also need process qualification and first-article approval. Criteria follow drawing and material specification: residual porosity, maximum pore size, density, mechanical properties, grain size — any one out of tolerance fails. HIP only guarantees "better than not doing it", not "certainly acceptable".

#### Scope statement
This card covers only the hot isostatic pressing route: densification mechanism, what can and cannot be pressed shut, parameter window and can design, defects and acceptance. Vacuum heat treatment belongs to [[vacuum-heat-treatment]]; pressing and sintering in powder metallurgy to [[powder-metallurgy]]; metal injection moulding's sintering and post-treatment to [[metal-injection-molding]]; laser melting's forming and defects to [[slm]]; diffusion welding to [[diffusion-welding]]; inspection means to [[industrial-ct]] and [[ultrasonic-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="HIP: the part inside a hot high-pressure argon vessel, isotropic pressure welding internal isolated pores shut, shape almost unchanged">
  <circle cx="160" cy="112" r="84" fill="none" stroke="var(--border)" stroke-width="3"/>
  <circle cx="160" cy="112" r="84" fill="var(--brand)" opacity="0.05"/>
  <rect x="124" y="76" width="72" height="72" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g fill="var(--red)" opacity="0.75">
    <circle cx="144" cy="96" r="3"/><circle cx="168" cy="112" r="4"/><circle cx="148" cy="128" r="3"/>
  </g>
  <g stroke="var(--brand)" stroke-width="2" fill="none">
    <path d="M160 8 v18 M153 19 l7 8 7 -8"/>
    <path d="M160 216 v-18 M153 205 l7 -8 7 8"/>
    <path d="M56 112 h18 M67 105 l-8 7 8 7"/>
    <path d="M264 112 h-18 M255 105 l8 7 -8 7"/>
  </g>
  <rect x="300" y="86" width="64" height="24" fill="var(--surface)" stroke="var(--border)"/>
  <rect x="310" y="94" width="44" height="8" fill="var(--bg-soft)"/>
  <text x="336" y="132" font-size="12" fill="var(--text-2)" text-anchor="middle">Pressed</text>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="126" y="46">Hot high-P argon (isotropic)</text>
    <text font-size="12" x="96" y="208">Vessel</text>
    <text font-size="12" x="286" y="76">Pores welded shut</text>
    <text font-size="12" x="43.6" y="221.4">Only "isolated" pores close: seal connected ones first</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="250" y1="52" x2="206" y2="70"/>
    <line x1="332" y1="118" x2="332" y2="116"/>
  </g>
</svg>
```

### 一句话
Hot high-pressure argon presses from all sides — isolated pores weld shut, the shape barely moves.

### 使用场景
**什么时候用**
- Printed criticals' internal pore removal (standard post-processing)
- Critical castings' internal shrinkage rescue (the flip-the-verdict move for failed NDT)
- Consolidation of superalloys and carbides from powder
- Near-fully-dense PM load-bearing parts (powder disks, powder HSS)
- High-value parts where fatigue or pressure duty is high and porosity is the only veto
- Diffusion joining of complex shapes and dissimilar materials (honeycomb, hollow)

**什么时候不用**
- Defects dominated by surface-connected pores — seal or remove them first
- Cost-sensitive ordinary parts — HIP's price lives in equipment and cycle
- Oversize pores beyond the window — pressing them clean wastes money
- Parts beyond the furnace chamber, or batches too small to spread the loading cost
- Materials that coarsen or soften their matrix at temperature — densification is not worth the damage
- Porous parts that use porosity as function (oil-impregnated bearings) — the functional pores get pressed away

### 主线位置
当前: 1
标题: HIP flow
说明: Hot high-pressure argon; internal pores pressed shut

1. Pre-check —— CT or ultrasonic maps pore distribution and connectivity
2. Seal and can —— close surface openings, can the part if needed
3. Ramp up —— argon pressurized, temperature per the material window
4. Soak and hold —— pores collapse and diffusion-weld dense
5. Re-inspect —— ultrasonic or CT confirms density and closure

### 容易混淆
- vs **Vacuum Heat Treatment**：no-oxygen vs pressurized — vacuum heat treatment solves "no oxidation" (no pressure, pores untouched); HIP solves "densification" (pressure is the star). The difference is process purpose.
- vs **Powder Metallurgy**：different consolidation — conventional PM presses and sinters at ordinary pressure (limited densification; porosity is even a feature); HIP presses isotropically at high pressure to full density. The difference is pressure condition and densification degree.
- vs **SLM (Laser Melting)**：forming vs remediation — SLM builds layer by layer (pores are one of its birth defects); HIP is the post-form densification fix; upstream and downstream, not rivals. The difference is the step's role.
- vs **Cold Isostatic Pressing (CIP)**：same "isostatic" name, different temperature and purpose — CIP compacts powder into a green body at room temperature under high pressure (compaction only, no welding; sintering follows); HIP diffusion-welds pores shut at temperature and pressure (dense in one step). The difference is temperature and densification mechanism.

### 选择题
Why is HIP a standard gate for laser-printed titanium implants before release?
- A. HIP fixes the print's surface roughness
- B. Printed parts' residual internal pores are fatigue crack sources — HIP's isotropic hot pressure welds isolated pores shut with shape nearly unchanged, lifting fatigue reliability markedly
- C. HIP can replace printing
- D. HIP changes the titanium's composition
答案: B
解析: Implants are fatigue-sensitive load-bearing parts and internal pores point straight at reliability — HIP is exactly "presses only isolated internal pores, touching neither shape nor composition"; surface roughness is another matter (A wrong), HIP is post-processing not forming (C wrong), and inert argon changes no chemistry (D wrong).

### 接下来学什么
- [[slm]] —— its most-served upstream: laser melting printing
- [[powder-metallurgy]] —— the consolidation contrast: die-pressed PM
- [[vacuum-heat-treatment]] —— the oxygen-free pressure-free contrast: vacuum heat treatment
- [[diffusion-welding]] —— the same-family capability: diffusion joining
- [[industrial-ct]] —— the main re-inspection tool: industrial CT
