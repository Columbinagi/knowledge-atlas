## 1320. CF Prepreg

- id: `prepreg`
- 主题: `t5`
- 分类: `c20`

### 是什么
CF prepreg is a "semi-finished cloth" — carbon fiber (unidirectional tape or fabric) already impregnated with resin at a controlled resin content — lay it up, bag it, cure it in an autoclave, and it becomes a flight-grade CFRP part; it is the central form in the high-end composite supply chain. Its value is moving the two most error-prone jobs, "ratio" and "impregnation", forward into the factory: fiber areal weight, resin content, volatile content and gel time are locked and inspected at delivery, and the shop only lays up and cures. Common forms are unidirectional tape, fabric prepreg and narrow tape for automated placement; the resin is mainly epoxy, with high-temperature systems such as BMI and phenolic also available. Its temper is equally clear: most systems need -18°C storage and must be used within a limited time at room temperature — break the cold chain and the whole roll's process window is gone.

### 别名
Carbon fiber prepreg, prepreg cloth

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Prepreg schematic: a cold-stored prepreg roll is laid up and vacuum bagged, then cured in an autoclave into a flight-grade CFRP part; the resin ratio is locked at impregnation and porosity is pressed below 1 percent, while a broken cold chain scraps the roll"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Prepreg: from dough to flight</text><rect x="24" y="44" width="58" height="40" rx="6" fill="var(--surface)" stroke="var(--border)"/><circle cx="76" cy="64" r="11" fill="var(--bg-soft)" stroke="var(--border)"/><text x="56" y="100" text-anchor="middle" font-size="12" fill="var(--text-3)">Roll (raw)</text><line x1="102" y1="64" x2="120" y2="64" stroke="var(--border)" stroke-width="1.5"/><path d="M120 64 l-8 -4 v8 z" fill="var(--border)"/><rect x="128" y="46" width="64" height="10" fill="var(--surface)" stroke="var(--border)"/><rect x="128" y="60" width="64" height="10" fill="var(--surface)" stroke="var(--border)"/><rect x="128" y="74" width="64" height="10" fill="var(--surface)" stroke="var(--border)"/><text x="160" y="100" text-anchor="middle" font-size="12" fill="var(--text-3)">Layup · bag</text><line x1="200" y1="64" x2="218" y2="64" stroke="var(--border)" stroke-width="1.5"/><path d="M218 64 l-8 -4 v8 z" fill="var(--border)"/><rect x="226" y="38" width="130" height="50" rx="20" fill="var(--surface)" stroke="var(--border)"/><text x="291" y="67" text-anchor="middle" font-size="12" fill="var(--text-2)">Autoclave (cured)</text><text x="291" y="104" text-anchor="middle" font-size="12" fill="var(--brand)">Flight-grade part</text><text x="200" y="132" text-anchor="middle" font-size="12" fill="var(--text-2)">Porosity below 1% — the tank certifies</text><text x="200" y="150" text-anchor="middle" font-size="12" fill="var(--orange)">Cold chain · limited out-time</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Resin ratio locked at impregnation</text></svg>
```


### 一句话
A "semi-finished cloth" with the ratio locked at impregnation: lay up, pull vacuum, cure in an autoclave, and only below 1% porosity does it earn flight grade — it is the raw dough, CFRP is the baked bread.

### 演示注解
Figure note: read the curing chain from left to right — cold-stored roll, three-ply layup, autoclave; the words "raw" and "cured" mark its boundary with the CFRP card.

### 正文分点
#### Semi-finished logic: quality control moved upstream
The core of prepreg is "locking the variables into the factory": the resin-to-fiber ratio is fixed at impregnation (resin content in the 30–40% range), so layup decides only shape, not the property ratio; fiber volume fraction is high and batch-stable, and volatiles are drawn off before delivery, removing a large share of the pore sources during cure. Against hand layup with hand-mixed resin, where resin content, compaction and bubbles all depend on the operator and strength scatter is an order higher, aviation structures therefore specify prepreg rather than hand layup. It also separates "design" from "manufacture": ply angles and sequence come from design, the shop follows the ply book, and inspection can run material re-verification by batch. The price is that the whole chain is bound by material specifications: change the resin, the fiber or the supplier and the process qualification must be redone.

#### Autoclave cure is the flight-grade passport
The laid-up stack is covered in order with release cloth, breather and vacuum bag, then vacuumed and put into an autoclave under heat and pressure — tank pressure squeezes out residual bubbles and pushes resin into the gaps between fiber bundles, while the temperature profile makes the resin flow at a set viscosity, wet out, gel and cure, pressing porosity below 1%. Porosity is the enemy of interlaminar strength: every point of it costs shear and fatigue performance, so "the tank certifies the part" is no exaggeration — autoclave pressure uniformity and temperature accuracy directly decide whether a part passes airworthiness. After cure, ultrasonic inspection looks for delamination and porosity, and the tool's thermal expansion must match the part, or dimensions and residual stress both run away on cooldown. This equipment and consumable cost, plus the long cycle, is why the prepreg route is expensive.

#### Cold storage and out-time are its temper
Epoxy prepreg uses a latent curing agent, but "latent" only means slow, not still: at room temperature the agent keeps reacting slowly, resin viscosity climbs day by day, the material stiffens and drapes poorly at layup, and flow during cure is insufficient. So -18°C storage is mandatory, with a limited time at room temperature (out-time management); thawing must be sealed to keep condensation out of the material, and remaining rolls must go back to cold promptly — out-time is cumulative, not counted per session. One night of broken logistics can scrap a whole roll: viscosity and flow have changed, and the resulting parts will exceed porosity and resin-rich defect limits. Expired material is not absolutely hopeless, but it needs process trials and a downgrade approval; it cannot be used as new. Cold chain, cold rooms and out-time management all cost, and that must be counted into the material unit price.

#### Forms and selection
Prepreg splits by fiber form, and choosing the wrong form hurts more than choosing the wrong grade. Unidirectional tape has all fibers in one direction, giving the highest strength and modulus along the fiber; main load-bearing beams and skins use it, but the cross direction relies on resin and adjacent plies, so the layup design must respect directionality. Fabric prepreg interweaves warp and weft, drapes well and resists damage and impact, suited to complex curvatures and secondary structure, at the cost of weave crimp and somewhat lower property translation. Automated tape laying (ATL) uses wide tape and automated fiber placement (AFP) uses narrow tape and tows, suited to large wing skins and barrels. Selection asks first about stress direction and curvature complexity, then batch size and automation level, and only then price — prepreg's big cost is usually not the material but layup hours and autoclave cure.

### 使用场景
**什么时候用**

- Aviation structures, racing cars and high-end sports equipment — where porosity limits and property consistency must be very high
- UAV, general aviation and eVTOL airframe structures — small batches, high specific stiffness first
- Low-expansion, light structures for medical devices and precision instruments — dimensional stability and weight both specified

**什么时候不用**

- Low-cost large parts — resin injection (RTM) or hand layup is more economical
- Site work that cannot support a cold chain
- High-volume, low-cost automotive structures — cycle time and cure cost both rule it out

### 容易混淆
- vs **CFRP**：Prepreg is the "raw dough", CFRP is the "baked bread" — prepreg is an intermediate form and only after cure is it CFRP.
- vs **Dry fiber cloth**：Dry cloth needs later resin infusion (vacuum infusion/RTM), while prepreg already carries resin — one is "infused after", the other "infused before", and the process route and equipment investment are entirely different.
- vs **Glass fiber prepreg**：Two fibers on the same process route — glass is cheaper, insulating and wave-transparent, with strength and modulus one notch lower; carbon is dearer, conductive and higher in specific stiffness. Cost-sensitive or insulating/wave-transparent parts use glass; main load-bearing weight-saving parts use carbon.

### 选择题
Aviation composite parts generally require autoclave-cured prepreg rather than hand layup. The core reason is?
- A. Prepreg is cheaper
- B. Hand layup has a lower strength ceiling
- C. Vacuum bag plus autoclave presses porosity below 1%, reaching airworthiness for interlaminar performance and batch consistency
- D. The autoclave is faster

答案: C

解析: Porosity is the enemy of interlaminar strength — airworthiness certification has hard limits on porosity; prepreg resin content is controllable and tank pressure evacuates thoroughly, and this combination turns "random" into "engineering work", at the cost of equipment and cold-chain investment.

### 接下来学什么
- [[cfrp]] —— the cured finished form
- [[smc]] —— another preformed molding compound route

### 来源
- Resin content ranges and porosity limits are standard aviation composite industry figures (as of 2026-10)
