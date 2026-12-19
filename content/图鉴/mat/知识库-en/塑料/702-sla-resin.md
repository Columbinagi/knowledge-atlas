## 702. Photopolymer Resin

- id: `sla-resin`
- 主题: `t2`
- 分类: `c10`

### 是什么
Photopolymer resin is a liquid plastic built on an oligomer system with a photoinitiator — it cures the moment ultraviolet light hits it, the "liquid raw material" of SLA/DLP vat photopolymerization 3D printing and dental printing.

The formula has three parts — oligomer, reactive monomer and photoinitiator — and some grades add leveling agents, pigments and fillers; UV light or 405 nm blue light makes the initiator break into active species, and chain polymerization crosslinks the liquid into a solid within seconds in the exposed area. By chemistry there are two families: the acrylate free-radical type cures fast and tolerates a wide formulation range, while the epoxy cationic type shrinks little and holds accuracy steadily but is slower and sensitive to humidity.

The forming logic is "draw a layer, cure a layer": layer thickness and light spot set accuracy, and the crosslinked network sets properties. It is a thermosetting material and cannot be re-melted after forming — the most fundamental difference from engineering thermoplastics.

### 别名
Photocurable resin, UV resin, SLA/DLP resin

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Photopolymer resin: oligomer plus monomer plus photoinitiator — UV splits the initiator into radicals and chain growth freezes the liquid solid; layers stack into a part; accuracy 25-100 um; first choice for dental models, prototypes and jewelry; washing and post-cure take half the process"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">UV resin: liquid plastic cured in a flash</text><rect x="18" y="40" width="164" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="100" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">Liquid formula</text><text x="100" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">Oligomer + monomer</text><text x="100" y="94" text-anchor="middle" font-size="12" fill="var(--text-3)">+ photoinitiator</text><rect x="218" y="40" width="164" height="64" rx="6" fill="var(--brand)" stroke="var(--brand)"/><text x="300" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-brand)">UV light curing</text><text x="300" y="78" text-anchor="middle" font-size="12" fill="var(--on-brand)">Free-radical chain growth</text><text x="300" y="94" text-anchor="middle" font-size="12" fill="var(--on-brand)">Liquid to solid (seconds)</text><line x1="182" y1="72" x2="216" y2="72" stroke="var(--border)" stroke-width="1.5"/><text x="200" y="130" text-anchor="middle" font-size="12" fill="var(--text-3)">Layers of 25–100 μm stack up — finest surface in 3D printing</text><rect x="14" y="148" width="372" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="165" text-anchor="middle" font-size="12" fill="var(--text-2)">Prototype · dental model · jewelry wax · precision cast</text><text x="200" y="194" text-anchor="middle" font-size="12" fill="var(--brand)">First choice for detail hounds — one grade finer than FDM</text><text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Wash plus second cure after printing — half the labor</text></svg>
```

### 一句话
The photoinitiator makes the oligomer "polymerize on sight": liquid resin freezes layer by layer into a solid — the king of 3D printing detail at 25–100 μm accuracy.

### 演示注解
Figure note: the two boxes on the left and right are the two steps of liquid formula into light curing; the middle line gives the accuracy figures, and the bottom line reminds you that post-processing takes half the labor.

### 正文分点

#### The chemistry of "curing on sight"
The photoinitiator absorbs ultraviolet light and splits into radicals — it starts chain polymerization of the acrylate oligomer, and the liquid crosslinks and cures within seconds in the exposed area; SLA draws point by point with a laser while DLP exposes a whole layer through a projection — one chemistry, two ways of drawing.

Free-radical systems fear oxygen: oxygen quenches radicals and leaves a tacky surface, so printing often runs under inert atmosphere or relies on extra exposure to close the surface; cationic systems are not inhibited by oxygen and shrink less, which suits high-accuracy parts, but they cure slowly and are humidity sensitive. The light source wavelength must match the initiator absorption peak — 355 nm lasers and 405 nm area light sources are the two main routes, and before switching resin you confirm the printer wavelength and exposure settings.

Pigments and fillers block light, so dark and heavily filled resins need extra compensation for interlayer cure, or you get "hard outside, soft inside".

#### Accuracy is its moat
FDM printing has a nozzle diameter floor (the 0.2 mm class); vat photopolymerization keeps both layer thickness and light spot in the 25–100 μm range — the detail of dental dies, jewelry wax models and miniature prototypes is what FDM cannot give, and "paying for accuracy" is the pricing logic of this route.

Accuracy is set at three levels: the XY direction depends on light spot or pixel size and the optical system, the Z direction on layer thickness and stage repeatability, and surface quality on interlayer steps and post-processing. Vat photopolymerization has its own error sources — resin cure shrinkage, marks left by support removal, and warping of large thin walls; overexposure makes details "fat" and underexposure weakens interlayer bonding.

In real selection, ask about "minimum feature size" and "tolerance band" rather than the machine nameplate resolution alone; the same machine can show different accuracy with a different resin.

#### Post-processing is half the process
The printed part leaves the vat with uncured residual liquid — alcohol washing plus a UV second cure (to complete the deep reaction) plus support removal; the result is a crosslinked network (thermoset) — it cannot be re-melted and is less tough than engineering thermoplastics, so recognize the trade of "accuracy for properties".

Washing takes two stages: a rough wash for the bulk of residual liquid and a fine wash to protect the surface, because poor washing leaves the surface tacky and contaminates the post-cure liquid; the second cure must control temperature and time, since overcuring makes parts brittle and yellow. Support removal and sanding are the most labor-intensive steps, and support marks often land on mating faces, so support positions must be planned in design.

There is also a safety line on the operating side: liquid resin and uncured parts are skin sensitizers, so wear gloves, ventilate, and treat waste liquid as hazardous waste — never pour it down the drain.

#### The formula sets the properties
"Photopolymer resin" is not one material but a family of formulas: standard resin is accurate but on the brittle side; tough resin blends in elastomer components and can make snaps and thin walls; high-temperature resin raises crosslink density with multifunctional monomers and lifts the heat deflection temperature a grade; there are also castable resin (burns out clean for investment casting), dental and medical resin (biocompatibility must be certified) and water-washable resin (saves alcohol).

Switching resin on one printer usually means switching exposure settings, washing flow and post-cure conditions too. When purchasing and sampling, write the resin grade and batch rather than just "photopolymer resin" — parts from different formulas can differ by an order of magnitude in strength and heat resistance.

### 使用场景
**什么时候用**

- High-accuracy prototypes, display models and cultural-creative parts
- Dental dies, hearing-aid ear molds and jewelry lost-wax masters
- Transparent parts and lens prototypes (transparent resin grades)
- Appearance verification parts for microfluidics, medical devices and consumer electronics

**什么时候不用**

- Functional load-bearing parts — engineering thermoplastic or metal printing
- Large low-cost parts — FDM or injection molding
- Long-term outdoor weathering parts — ordinary resin UV ages, yellows and chalks
- Resilient snaps taken apart repeatedly — most standard resins are brittle; use a tough grade or switch to molding

### 容易混淆
- vs **pla**：A generation gap between extrusion and light curing — FDM extruding pla filament is cheap and rough, SLA light curing is fine but post-processing heavy; "accuracy" versus "convenience".
- vs **ep**：Both contain acrylate or epoxy chemistry — EP epoxy is a thermosetting adhesive and coating, while photopolymer resin swaps the "curing energy" from hardener to light; the trigger differs.
- vs **ABS and other engineering thermoplastics**：Thermoplastics can be re-melted repeatedly, are tough, machinable and recyclable, but forming needs a mold or filament; photopolymer resin is a thermoset network with high accuracy and a smooth surface, yet it cannot be re-melted and is brittle — a division between "verification parts" and "production parts".

### 选择题
Why choose vat photopolymerization rather than FDM for a dental die, professionally speaking?

- A. Photopolymer resin is cheaper
- B. A dental die needs crown detail at the 100 μm level — vat photopolymerization beats FDM by a grade in layer thickness and accuracy, and the smooth surface allows direct occlusal checks
- C. FDM cannot print teeth
- D. Vat photopolymerization is faster

答案: B

解析: The value of a dental die lies in reproducing detail — the resolution advantage of light curing lands exactly on dental needs; the layer lines and steps of FDM are fatal to such detail.

### 接下来学什么
- [[pla]] —— mainstream FDM filament
- [[alsi10mg]] —— metal printing contrast
- [[ep]] —— epoxy cure chemistry contrast

### 来源
- ISO/ASTM 52900, additive manufacturing terminology, general
- Common industry convention (as of 2026-10)
