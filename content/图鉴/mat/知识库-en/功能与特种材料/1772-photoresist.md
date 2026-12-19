## 1772. Photoresist

- id: `photoresist`
- 主题: `t7`

### 是什么
A photoresist is a photosensitive resin whose solubility changes after exposure (it either becomes soluble or becomes insoluble) - the "photosensitive negative" of chip pattern transfer and a key consumable on the Moore's law chain. It does not conduct electricity itself; it only temporarily "copies" the pattern on the mask onto the wafer: coat, expose, develop, etch and strip, and every step relies on its photosensitive behaviour. By the relation between the developed pattern and the mask it splits into positive and negative resist; by exposure light source into G-line, i-line, KrF, ArF and EUV generations; by form into liquid resist and dry film. In composition it is a mixture of resin, photoinitiator, solvent and a few additives, and it belongs to the strictest tier of electronic chemicals in purity and batch consistency.

### 别名
Photoresist agent, PR (PhotoResist)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Photoresist schematic: in a positive resist the exposed areas are washed away by the developer, giving a pattern identical to the mask, while in a negative resist the exposed areas cure and stay as a complementary negative; exposure, development, etching and stripping complete the pattern transfer in four steps; the light source evolves from G-line to EUV, and resolution, sensitivity and etch resistance pull against each other"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Photoresist: two photosensitive plates</text><text x="200" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Expose → Develop → Etch → Strip</text><text x="100" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Positive: light washes it</text><rect x="30" y="70" width="140" height="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><rect x="50" y="70" width="25" height="10" fill="var(--text-3)"/><rect x="105" y="70" width="25" height="10" fill="var(--text-3)"/><text x="185" y="79" text-anchor="start" font-size="12" fill="var(--text-3)">Mask</text><rect x="30" y="86" width="140" height="12" fill="none" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 2"/><rect x="50" y="86" width="25" height="12" fill="var(--brand)"/><rect x="105" y="86" width="25" height="12" fill="var(--brand)"/><text x="100" y="132" text-anchor="middle" font-size="12" fill="var(--text-3)">Pattern = mask (same)</text><text x="300" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Negative: exposed stays</text><rect x="230" y="70" width="140" height="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><rect x="250" y="70" width="25" height="10" fill="var(--text-3)"/><rect x="305" y="70" width="25" height="10" fill="var(--text-3)"/><text x="374" y="79" text-anchor="start" font-size="12" fill="var(--text-3)">Mask</text><rect x="230" y="86" width="140" height="12" fill="none" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 2"/><rect x="230" y="86" width="20" height="12" fill="var(--brand)"/><rect x="275" y="86" width="30" height="12" fill="var(--brand)"/><rect x="330" y="86" width="40" height="12" fill="var(--brand)"/><text x="300" y="132" text-anchor="middle" font-size="12" fill="var(--text-3)">Pattern = mask inverse</text><text x="200" y="158" text-anchor="middle" font-size="12" fill="var(--text-2)">Sources: G→i→KrF→ArF→EUV, each harder</text><text x="200" y="174" text-anchor="middle" font-size="12" fill="var(--text-3)">Resolution, sensitivity, etch - a bind</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Prints mask onto wafer - Moore's law consumable</text></svg>
```

### 一句话
In a positive resist the exposed areas are carried away by the developer, leaving a pattern identical to the mask, while a negative resist does the opposite and leaves a "negative" - exposure, development, etching and stripping complete the pattern transfer in four steps; the light source evolves from G-line all the way to EUV, and the three-way constraint of resolution, sensitivity and etch resistance makes high-end resist the tip of the materials tower.

### 演示注解
Figure note: the grey blocks in the two columns are the same mask - the brand-coloured blocks left by the positive resist line up with the dark mask blocks, and those left by the negative resist are exactly complementary; the four-step chain along the top is the full pattern-transfer flow.

### 正文分点
#### Selective dissolution is the whole magic
Positive resist: the exposed part becomes soluble and is washed away - the pattern matches the mask; negative resist is the reverse - the exposed part cures and stays as a "negative"; exposure, development, etching and stripping print the circuit pattern from the mask onto the wafer in four steps. The difference comes from molecular change before and after exposure: in a positive resist the photoactive component, once hit by light, lifts its inhibition of resin dissolution, so exposed areas turn from hard to dissolve into easy to dissolve; a negative resist instead crosslinks molecules into a network, so exposed areas turn from soluble into insoluble. Positive resist has the higher resolution and is the mainstream of advanced processes; negative resist holds adhesion and etch resistance more steadily and is mostly used for thick films and special processes. If developer concentration, exposure dose or bake temperature drifts in any one, the pattern grows fat or thin or even collapses.

#### Light source evolution decides the resist chemistry
G-line → i-line → KrF → ArF (dry/immersion) → EUV - the shorter the wavelength, the higher the photon energy, and both resin and photoacid generator must be redesigned; EUV resist is one of the highest tips of the global semiconductor materials tower. Early G/i-line resists relied on the photosensitiser decomposing directly; after KrF came "chemical amplification": the acid produced by one photon can catalyse a long chain of reactions, raising sensitivity sharply, and the resist therefore also carries an acid diffusion inhibitor and a base quencher to control pattern edges. By the ArF and EUV generations the resin moves to more transparent alicyclic or fluorine-containing systems, and requirements on metal impurities, outgassing and film uniformity tighten to the ppb class, which is also the hardest stretch for domestic supply.

#### The resolution, sensitivity and etch-resistance triangle
A resist must "shoot sharp" (resolution), "shoot fast" (sensitivity) and "hold up to etching" - the three constrain each other, and "resist formulation" is a joint engineering of chemistry and optics; it is also one of the main battlegrounds of localisation. Raising sensitivity calls for more photoactive components, which makes the film "thin" and etch resistance worse; raising etch resistance calls for more aromatic rings or silicon, which drags down transparency and resolution. In engineering, a "process window" balances them: line width, focus and exposure dose are checked together in three dimensions, and a window that is too narrow cannot hold yield on a production line. Another often ignored metric is defects - particles, coating striations, development residue and film cracking are all fatal wounds at nanometre-scale patterns.

#### Coating and development process
Mass-production lithography is not as simple as "coat, expose, wash off". Before coating, an adhesion promoter is applied so the film sticks to the wafer; film thickness from tens of nanometres to a few micrometres is set by spin speed and viscosity, and thickness uniformity usually demands a very small within-wafer deviation; prebake drives off solvent, post-exposure bake promotes acid diffusion, and development uses an alkaline aqueous solution with time and temperature pinned down - every step shifts line width. Defect control is equally critical: coating particles and development residue can scrap a whole wafer. So resist selection looks not only at resolution but at how well it matches the existing coater, developer and bake tools.

### 使用场景
**什么时候用**

- Chip lithography, photosensitive PCB circuitry, display panels and mask making, MEMS microstructures
- Redistribution layers and bump lithography in advanced packaging (packaging-side patterning)
- Patterning of compound semiconductor devices (GaN, SiC and the like)

**什么时候不用**

- Coatings with no patterning need - ordinary paint will do
- New routes such as nanoimprint - they are replacing part of the lithography steps
- Cases that only need a large uniform coating and no fine pattern - spray printing or screen printing is more economical
- Cases that need a permanent insulating layer left in the device - switch to photosensitive polyimide and other permanent materials

### 容易混淆
- vs **photomask**：one is the "negative", the other the "print" - the mask carries the design pattern and the resist receives it on the wafer; exposure is the two working together.
- vs **ordinary photosensitive coating**：the precision is worlds apart - resist demands nanometre resolution and extremely low impurities, while an ordinary photosensitive coating only needs to change colour and cure.
- vs **photosensitive polyimide (PSPI)**：resist is a "temporary template" stripped after development and etching; PSPI stays after exposure as a permanent insulating layer - one does pattern transfer, the other builds device structure.

### 选择题
On what basis are the "positive" and "negative" resists named?
- A. Positive versus negative cost
- B. Temperature-sensitive direction
- C. Positive versus negative charge
- D. The relation, after exposure and development, between the remaining part and the mask pattern - positive resist dissolves on exposure (pattern as the mask), negative resist cures on exposure (pattern complementary to the mask)

答案: D

解析: The essence of lithography is pattern transfer - a positive resist has its exposed areas carried off by the developer and yields a pattern identical to the mask, while a negative resist does the reverse and leaves a complementary pattern; "positive and negative" describe pattern direction, not charge.

### 接下来学什么
- [[emc]] —— the packaging step after lithography
- [[fr4]] —— the photosensitive PCB base board

### 来源
- Photoresist follows common industry practice (as of 2026-10)
- Light-source evolution and the positive/negative resist mechanism follow common semiconductor materials industry practice (as of 2026-10)
