## 1382. Phenolic Laminate (paper/phenolic)

- id: `phenolic-laminate`
- 主题: `t5`
- 分类: `c20`

### 是什么
Phenolic laminate is a hard laminated plate made of paper or cotton cloth impregnated with phenolic resin, stacked in multiple layers and cured under heat and pressure — "the electric age's first plastic board", a classic engineering plastic that insulates, machines, and is still in service at a hundred years of age. The resin is the first-generation synthetic resin from phenol and formaldehyde condensation: thermosetting, infusible and insoluble after curing, with heat and flame resistance near the front among general-purpose plastics. The reinforcement decides the grade — kraft paper base is cheap and insulates well, cotton cloth base takes impact and wear, glass fiber cloth base goes further on strength and moisture. Sheet is the most common delivery form, with rod and tube also available. The lamination direction is its grain: strong in-plane, weak between layers, and drawings must use it along that grain.

### 别名
Phenolic laminate, bakelite board, phenolic laminated plastic

### 图解
```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Phenolic board: paper and cloth layers alternate with phenolic resin layers pressed into a plate; paper base insulates and is cheap, cloth base takes impact; machinable like metal for jig boards; FR-4's senior, evergreen in tooling"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Phenolic board: paper/cloth phenolic laminate</text><rect x="40" y="40" width="180" height="8" fill="var(--surface)" stroke="var(--border)"/><rect x="40" y="48" width="180" height="8" fill="var(--brand)"/><rect x="40" y="56" width="180" height="8" fill="var(--surface)" stroke="var(--border)"/><rect x="40" y="64" width="180" height="8" fill="var(--brand)"/><rect x="40" y="72" width="180" height="8" fill="var(--surface)" stroke="var(--border)"/><rect x="40" y="80" width="180" height="8" fill="var(--brand)"/><text x="130" y="36" text-anchor="middle" font-size="12" fill="var(--text-3)">Paper/cloth · in-plane strength</text><text x="130" y="104" text-anchor="middle" font-size="12" fill="var(--text-3)">Resin layer · insulation bond</text><line x1="120" y1="110" x2="120" y2="130" stroke="var(--border)" stroke-width="2"/><path d="M120 138 l-4 -6 h8 z" fill="var(--border)"/><rect x="60" y="140" width="140" height="14" fill="var(--surface)" stroke="var(--border)"/><text x="130" y="170" text-anchor="middle" font-size="12" fill="var(--text-3)">Machined like metal — CNC jig board</text><text x="250" y="56" font-size="12" fill="var(--text-3)">Paper base: insulated · cheap</text><text x="250" y="80" font-size="12" fill="var(--text-3)">Cloth base: impact · wear</text><text x="250" y="108" font-size="12" fill="var(--text-2)">Insulation + machinability = century jig</text><text x="242.8" y="132" font-size="12" fill="var(--text-3)">Damp precision: cloth base — paper swells</text><text x="245.8" y="156" font-size="12" fill="var(--text-3)">FR-4's senior — tooling evergreen</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">First plastic board of the electric age — cheap, stable</text></svg>
```

### 一句话
Paper or cloth impregnated with phenolic, multi-layer hot-pressed into a plate: fiber layers give in-plane strength, resin layers insulate and bond — "machined like metal" kept it a hundred years in jigs and tooling; paper base fears damp, so damp precision parts choose cloth base.

### 演示注解
Figure note: on the left six alternating "paper-resin" layers are the laminated body, and below the drill is opening holes in the board — the two skills of insulation and machinability are both in the figure.

### 正文分点
#### The composite structure of layer-stacking hot pressing
Impregnation is the first gate: paper or cloth passes the glue trough, with resin content and volatile content controlled, then dried. The dried sheets are stacked in multiple layers and fed into the hot press, where resin melts and flows under heat and pressure, filling the fiber gaps, and after holding and curing the edges are trimmed into boards. Fiber layers provide in-plane strength, resin layers handle insulation and interlayer bonding, each managing its span. Lamination directionality comes from this: continuous fiber in-plane, only resin between layers, so interlayer shear and peel strength are far weaker than in-plane. Thickness is decided by the number of stacked layers, one mold making different thicknesses — this is where laminated board is handy.

#### The classic post of insulation plus machinability
Electrical insulation boards, terminal blocks, switch panels, busbar spacers — dielectric performance is in the stable grade among general engineering plastics, with enough insulation margin when dry; paper base loses a grade in dielectric performance after moisture absorption, so damp environments need margin or a switch to cloth base. Its rarest asset is machinability: turning, milling, drilling and grinding all work, without melting or sticking to the tool, making "plastic metal parts" like metal. Two cautions in processing: dust is heavy, so dust extraction is needed; the material has internal stress, and large boards warp after milling, which rough and finish machining separated, with stock removed alternately from both faces, can hold down. CNC hobbyists still call it the "jig board".

#### The ancestral position in the laminate family
Phenolic board is the predecessor of FR-4 (glass fiber cloth epoxy laminate): after copper-clad board turned circuit boards into an industry, the circuit-level electrical post was given to FR-4 — better on moisture, heat, electrical performance and dimensional stability. But phenolic board has not left the stage: low cost, sufficient insulation, easy processing, it continues in large volumes for tooling jigs, wear sliders, textile machine parts and musical instrument parts (guitar picks, saxophone pads). Its market position is steady — not chasing the performance ceiling, holding only the "cheap, stable, easy to machine" triad, which in single-piece small-batch tooling is worth more than high performance.

#### Moisture absorption and dimensional stability
The weak points of paper-based phenolic board concentrate in moisture absorption: paper fiber swells after absorbing water, thickness and planar dimensions change together, dielectric performance drops, and in serious cases layers bulge and delaminate. Cloth base has less fiber and higher resin ratio, one grade lower in moisture absorption, so precision dimension parts in damp environments prefer it. Machining also releases internal stress, and warping of large boards after milling is a common complaint — rough and finish machining separated, stock removed alternately from both faces and enough allowance left can hold it down. Storage matters too: lay flat, keep dry, avoid one-face moisture; once a board absorbs water and deforms, drying can hardly bring it fully back to original size.

### 使用场景
**什么时候用**

- Electrical insulation structural parts, CNC jig and fixture backing plates, tooling templates
- Wear sliders and guide plates, musical instruments and retro-style parts
- Insulation base plates of low-voltage distribution cabinets, busbar spacers and terminal supports

**什么时候不用**

- High-frequency high-speed circuits — FR-4 and high-frequency board systems
- Damp precision dimension parts — paper base swells with moisture; choose cloth base or glass fiber board
- Long-term high-temperature service — phenolic base has a heat ceiling; over grade switch to epoxy glass fiber system (per product documents)

### 容易混淆
- vs **fr4**：a duel of two laminate generations — phenolic board is paper/cloth + phenolic (cheap, insulating, tooling), FR-4 is glass fiber + epoxy (damp-resistant, high-frequency, circuit grade); "old electrical and tooling" versus "modern electronics".
- vs **pf**：resin and its products — the PF card covers the chemistry and forming of the "first-generation synthetic resin", and phenolic board is its most classic laminated product form.
- vs **phenolic molding compound (bakelite powder)**：same phenolic system, opposite forming — molding compound with wood flour or mineral filler is pressed in molds into three-dimensional small parts (socket shells, switch bases), suited to large batches; laminate is impregnated sheets pressed into board and then machined into shape, suited to large boards and single-piece jigs. "Grown in the mold" versus "cut from the board".

### 选择题
For a jig backing plate, phenolic board is chosen over aluminum plate. The two most direct reasons are?
- A. Phenolic board is cheaper
- B. Phenolic board is harder
- C. Aluminum plate conducts electricity too well
- D. Insulation (circuit-related jigs do not short or interfere) and "does not hurt the tool or stick chips" — in CNC machining phenolic board is friendly to tooling, wear-resistant at the surface without aluminum chips, batch-stable and light

答案: D

解析: The three demands of a jig backing plate are "insulation, easy machining, no contamination of the work" — phenolic board hits all three; aluminum plate machines well but conducts electricity and chips (circuit jigs need insulation treatment); "material properties turning directly into tooling function" is why phenolic board has not declined in a hundred years.

### 接下来学什么
- [[fr4]] —— the glass fiber epoxy successor as a counterpart
- [[pf]] —— the phenolic resin itself

### 来源
- GB/T 1303.6《电气用热固性树脂工业硬质层压板 第 6 部分：酚醛树脂硬质层压板》(electrical insulation practice); structural phenolic laminate per industry common practice
