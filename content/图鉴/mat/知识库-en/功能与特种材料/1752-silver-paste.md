## 1752. Conductive Silver Paste

- id: `silver-paste`
- 主题: `t7`

### 是什么
Conductive silver paste is a functional paste made of conductive silver powder, a binder phase (resin or glass powder) and solvents and additives, shaped by screen printing, dispensing or spraying, then turned into conductive tracks and electrodes by low-temperature curing or high-temperature sintering. In the material family it belongs to electronic pastes: it is not a solder (it does not connect by melting), nor an ordinary ink (it must conduct, adhere and resist temperature), but a conductor that is printed on. Silver's advantage is the highest conductivity of all metals plus chemical stability and resistance to oxidation, so it serves both the fine fingers of photovoltaic cells and the printed wiring of flexible electronics; by curing temperature it divides into high-temperature sintering pastes and low-temperature curing pastes, and selection starts with how much heat the substrate can take. Buying paste is in effect buying a package of powder morphology, formulation and process window.

### 别名
Silver paste, photovoltaic silver paste, conductive ink (silver-based)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Conductive silver paste: silver powder with resin and solvent is mixed, screen printed and dried and sintered into a conductor track; hundreds of micron-scale fine fingers are printed on a silicon wafer in one pass, and flake silver overlaps into a conductive network; photovoltaics uses high-temperature paste and flexible electronics uses low-temperature curing paste"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Silver paste: the printed wire</text><text x="200" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Mix → print → sinter → conductor</text><text x="200" y="60" text-anchor="middle" font-size="12" fill="var(--text-3)">Fine fingers in one pass: the process win</text><rect x="14" y="96" width="170" height="64" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="24" y="112" text-anchor="start" font-size="12" fill="var(--text-3)">Si wafer</text><line x1="60" y1="100" x2="60" y2="156" stroke="var(--brand)" stroke-width="3"/><line x1="95" y1="100" x2="95" y2="156" stroke="var(--brand)" stroke-width="1"/><line x1="120" y1="100" x2="120" y2="156" stroke="var(--brand)" stroke-width="1"/><line x1="145" y1="100" x2="145" y2="156" stroke="var(--brand)" stroke-width="1"/><line x1="170" y1="100" x2="170" y2="156" stroke="var(--brand)" stroke-width="1"/><text x="99" y="176" text-anchor="middle" font-size="12" fill="var(--text-3)">Busbar + finger array (front side)</text><line x1="200" y1="88" x2="200" y2="168" stroke="var(--border)" stroke-width="1"/><rect x="210" y="96" width="176" height="64" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="298" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Flake silver overlaps into a network</text><rect x="230" y="124" width="32" height="11" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1"/><rect x="256" y="136" width="32" height="11" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1"/><rect x="284" y="126" width="32" height="11" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1"/><rect x="312" y="140" width="32" height="11" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1"/><text x="200" y="190" text-anchor="middle" font-size="12" fill="var(--text-3)">PV: 700–800°C sinter; flex: low-temperature cure</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Top conductivity and stable: printed conductors</text></svg>
```

### 一句话
Silver has the highest conductivity of all metals and does not oxidize easily - silver powder, resin or glass phase and solvent are mixed into a paste, screen printed and sintered into tracks; the front side of a crystalline silicon cell carries hundreds of micron-scale fine fingers formed in one pass, and flake silver overlapping one another is the design point of low-temperature pastes; photovoltaics runs the 700–800°C high-temperature line, flexible electronics the low-temperature line.

### 演示注解
Figure note: the process chain across the top is the four steps from ink to conductor; the brand-colored grid on the cell at the left is the printed result, and the offset overlapping flakes in the magnified box at the right are the microscopic truth of the conductive network.

### 正文分点
#### Choosing silver is choosing the conductivity ceiling
Silver has the lowest volume resistivity of all metals (order of 10⁻⁸ Ω·m) and resists oxidation, so the ceiling of the conductive network in a paste is set by it. But a paste is not pure silver: powder morphology and particle size decide how the particles stack - flake silver gives area contact and a large overlap area and is the design point of low-temperature curing pastes, while spherical silver flows well and is common in high-temperature sintering pastes. Silver content sets sheet resistance and cost, the glass phase carries adhesion to the substrate during sintering, and the resin carries mechanical strength and flex resistance after low-temperature curing. Silver has a soft spot too: under humidity plus bias it migrates electrochemically, and fine-pitch tracks must be assessed for insulation and encapsulation.

#### PV grid lines are the biggest battlefield
Both positive and negative electrodes of a crystalline silicon cell are printed silver paste - the front fine fingers collect current and the busbars gather it, and during sintering the paste burns through the anti-reflection coating and forms an ohmic contact with silicon, so contact resistance eats efficiency directly. In industry terms the silver consumption of a cell is tied to conversion efficiency and cost: efficiency comes from paste formulation and finer-line printing, cost from silver reduction (silver-coated copper, 0BB busbarless design, electroplated copper replacement). On one cell the busbar paste, finger paste and rear paste each do their own job with different formulations and silver contents - so photovoltaic silver paste is really a matched set of grades, not one paste.

#### Two lines: low-temperature and high-temperature pastes
High-temperature sintering pastes sinter at the 700–800°C magnitude: glass powder softens and wets the substrate while silver powder sinters into a continuous network, and crystalline silicon cells, ceramic substrates and some co-fired devices take this line. Low-temperature curing pastes cure below 150°C and rely on resin cure shrinkage to bring flake silver into contact, suiting flexible substrates such as PET and PI along with membrane switches, touch screens and RFID antennas. The two lines differ in resin system, powder morphology and storage conditions, and their formulations are not interchangeable; a flexible substrate can only take the low-temperature line and ceramic co-firing only the high-temperature line - choose the wrong route and everything after it is wasted effort.

#### Three numbers at acceptance
Paste acceptance starts with three numbers: sheet resistance (Ω/□, tied to film thickness, so compare at equal thickness), adhesion (cross-cut or pull-off, plus flex resistance on flexible substrates), and fineness and viscosity (which decide printed line width and broken-line rate). On the process side there is a process card: printed line width, wet film thickness, drying and sintering curves, peak temperature and hold time - deviate and you get broken lines, burrs or poor adhesion. Storage follows rules too: sealed and refrigerated, shelf life by batch, and warm to room temperature before opening - repeated opening of a low-temperature paste lets in moisture and directly hurts cure quality.

### 使用场景
**什么时候用**

- Grid-line printing on crystalline silicon cells, printed wiring for membrane switches and flexible circuits, base material for conductive die-attach adhesive
- Co-fired electrodes on ceramic substrates and chip components - the high-temperature silver paste route
- Printed wiring for touch screens, RFID antennas and membrane switches - the low-temperature curing paste route

**什么时候不用**

- High-current long conductors - silver is expensive, use copper
- High-temperature strongly oxidizing atmospheres - silver oxidizes and sulfides, except in sealed situations
- Electrical contacts that must carry load or be mated repeatedly - use solder and terminals; paste only provides the conductive path
- Large-area current collection and high-current mains - copper or aluminum busbar is more economical

### 容易混淆
- vs **copper paste**：The oxidation trouble of the second-best conductor - copper oxidizes easily and contact resistance drifts, so an anti-oxidation coating is needed; silver is expensive but stable, and photovoltaics pushes copper for cost while keeping silver for reliability.
- vs **sac305 solder**：One is printed and cured and the other is melted and welded - silver paste is a conductor formed in place by a low-temperature process, solder is a metal-to-metal connecting part; process temperature and form both differ.
- vs **conductive adhesive (silver adhesive)**：Both are silver plus resin, but the uses part ways - silver paste prints tracks and pursues sheet resistance and fine lines, silver adhesive is dispensed to bond chips and pursues bond strength and volume resistivity; one handles conduction, the other bonding and conduction.

### 选择题
PV cell grid lines are printed with silver paste rather than welded from copper wire. The process logic is?
- A. Silver conductivity is slightly higher than copper
- B. Hundreds of micron-scale fine fingers - screen printing forms the whole array in one pass, while copper wire cannot achieve that patterning and batch rhythm
- C. Silver is cheaper
- D. Copper cannot conduct

答案: B

解析: The front side of a cell carries hundreds of micron-scale fine fingers - screen printing plus sintering is the only realistic answer for patterning at volume; silver's conductivity and solderability are only minor bonuses, and patterning capability is what actually wins the process.

### 接下来学什么
- [[sac305]] —— the contrast with the soldering route
- [[fr4]] —— the substrate that carries printed circuits

### 来源
- Photovoltaic conductive silver paste belongs to the electronic paste product system (common industry practice, no specific standard number cited)
- Silver powder morphology and the sintering process are common practice in the conductive paste industry (as of 2026-10)