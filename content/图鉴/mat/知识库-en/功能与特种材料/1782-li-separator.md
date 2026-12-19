## 1782. Lithium Battery Separator

- id: `li-separator`
- 主题: `t7`

### 是什么
A lithium battery separator is a microporous polymer film between the cathode and the anode - it lets only lithium ions through and stops electrons and dendrites, the first line of defense for battery safety. The mainstream substrate is polyolefin: polyethylene (PE), polypropylene (PP) or a PP/PE multilayer, with a thickness in the tens of microns, a porosity of around forty percent and a pore size below a micron. It takes no part in the electrochemical reaction itself, yet it sets internal resistance, fast-charge capability and thermal safety - the more open the pores the less effort the ions spend, the thinner the film the less space it takes, but strength and thermal stability move the other way. Products split into dry single-drawn and wet biaxially drawn process routes, and by whether ceramic is coated into base film and coated film; they ship as rolls and go straight from slitting to winding or stacking lines.

### 别名
Separator, microporous film (PP/PE based)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Separator: submicron pores let Li+ through while dendrites and electrons stay outside; near the melting point the pores close and cut the ion path, a self-fuse - ceramic coating raises heat resistance; the thinnest part carries the heaviest duty"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Separator: a holed wall, a fuse</text><rect x="14" y="36" width="180" height="92" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="104" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Normal: ions pass</text><rect x="34" y="66" width="140" height="26" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="54" y="66" width="8" height="26" fill="var(--surface)"/><rect x="79" y="66" width="8" height="26" fill="var(--surface)"/><rect x="104" y="66" width="8" height="26" fill="var(--surface)"/><rect x="129" y="66" width="8" height="26" fill="var(--surface)"/><line x1="83" y1="104" x2="83" y2="60" stroke="var(--orange)" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="79,62 87,62 83,54" fill="var(--orange)"/><path d="M116 104 L120 94 L124 104" stroke="var(--red)" fill="none" stroke-width="1.5"/><text x="104" y="121" text-anchor="middle" font-size="12" fill="var(--text-3)">Li+ through, dendrites out</text><rect x="206" y="36" width="180" height="92" rx="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/><text x="296" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">Thermal shutoff: self-fuse</text><rect x="226" y="66" width="140" height="26" fill="var(--text-3)"/><line x1="266" y1="108" x2="266" y2="98" stroke="var(--orange)" stroke-width="2"/><polygon points="262,100 270,100 266,92" fill="var(--orange)"/><line x1="326" y1="108" x2="326" y2="98" stroke="var(--orange)" stroke-width="2"/><polygon points="322,100 330,100 326,92" fill="var(--orange)"/><text x="296" y="121" text-anchor="middle" font-size="12" fill="var(--text-3)">At melting point pores close</text><text x="200" y="148" text-anchor="middle" font-size="12" fill="var(--text-2)">Submicron pores, 40% porosity, thin</text><text x="200" y="164" text-anchor="middle" font-size="12" fill="var(--text-3)">Wet PE or dry PP, ceramic on top</text><text x="200" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">Thinnest part, heaviest duty</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">A self-fusing circuit breaker</text></svg>
```

### 一句话
A microporous film tens of microns thick with a porosity around 40% - thin enough to keep ion resistance low and strong enough not to break or short; near the melting point its pores close and the ion path cuts itself, like a circuit breaker that smothers the fire before the thermal runaway chain runs on; ceramic coating raises the heat resistance further, the thinnest part carrying the heaviest duty.

### 演示注解
Figure note: the bright slits in the film of the left box are the micropores - orange dots are lithium ions crossing and red jagged shapes are the dendrites held back; the whole strip turning solid in the right box is the thermal shutdown state, and the orange arrow stands for abnormal temperature rise.

### 正文分点
#### Precision engineering of the micropores
Pore size below a micron, porosity around 40% and thickness in the tens of microns - thin enough to keep ion resistance low and strong enough not to break or short is the baseline of a separator; the wet route (biaxially drawn PE) and the dry route (drawn PP) are the two process lines. The wet route extracts an oil phase with a solvent to leave pores, giving small and narrowly distributed pores that suit thin high-energy-density cells, but the process is complex and solvent recovery costly; the dry route peels crystalline interfaces apart by drawing, giving low cost and slightly better heat resistance with elongated pores. Porosity and pore size directly set air permeability and ionic conductivity: blocked pores mean high resistance and hot fast charging, while pores too large let dendrites and particles punch through more easily. The uniformity of the pore size distribution says more about process capability than the average pore size alone.

#### Thermal shutdown is the life-saving mechanism
When a PE or PP film nears its melting point the micropores close - the ion path is cut and the current stops, a self-fuse that buys time for the cell to cool down; ceramic coating (boehmite or alumina) raises heat resistance further, and coated separators are the standard safety upgrade. The principle is that the polyolefin melts, the pore walls collapse and seal the channels, internal resistance jumps and current is limited; but if temperature keeps climbing after shutdown, the film shrinks and opens up and loses its isolation instead - so shutdown temperature and break-through temperature must be kept apart, and that is exactly the value of ceramic coating: heat-resistant ceramic particles hold the skeleton, pushing break-through temperature up and thermal shrinkage down. PE shuts down at a low temperature and PP withstands a high one, so a PP/PE/PP three-layer structure is the combination of low shutdown with high endurance; the coating also improves electrolyte wetting and puncture resistance.

#### The separator peak of cost performance
The price per square meter is low but the effect on safety is huge - the barrier of high-end wet base film plus coating lies in equipment and process consistency; the thinnest part carrying the heaviest duty is how the industry frames the separator. It takes a small share of cell cost, yet a pinhole, a wrinkle or an uneven thickness can mean higher self-discharge at best and an internal short with fire at worst, so inspection density is high: appearance fully inspected, air permeability and thickness sampled per lot, and coated film checked for coating adhesion and thermal shrinkage. The difficulty of localization is not making one roll of film but batch consistency and equipment precision - a little drift in web width, tension or temperature and the pore structure wanders.

#### Selection and substitution paths
Choosing a separator starts with the cell route: thin high-energy-density cells mostly use wet base film with ceramic coating, while cost-sensitive or heat-heavy scenes can use the dry route; traction cells generally take coating, and storage and consumer cells trade off by safety class. The key metrics are thickness, air permeability, porosity, puncture strength, thermal shrinkage and shutdown temperature, read together - thinness alone sacrifices safety and strength alone drags internal resistance. On substitution, solid-state batteries use a solid electrolyte that doubles as the separator, a long-term direction; in the near and middle term the moves are coating upgrades, thinner base films and local introduction of heat-resistant coatings.

### 使用场景
**什么时候用**

- Cathode-anode isolation in every liquid lithium battery (traction, storage, consumer electronics)
- High-safety traction cells - wet base film with ceramic coating
- Large-scale and commercial storage cells - thermal stability and heat endurance over long cycling

**什么时候不用**

- All-solid-state batteries - the solid electrolyte takes over the isolation duty
- Ultra-high-temperature abuse scenes - a polymer film has a break-through ceiling and the system still needs thermal management as the backstop
- Pilot lines for semi-solid cells - the electrolyte doubles as separator and the film drops to an auxiliary or disappears
- Systems counting on the separator for low-temperature fast charge - slow ion transport is a matter of electrolyte and preheating

### 容易混淆
- vs **li-electrolyte electrolyte**：Structure against medium - the separator is a wall with holes and the electrolyte is the liquid flowing in it; the two work together to move ions.
- vs **solid-electrolyte**：A substitution relation - a solid electrolyte both conducts and isolates, replacing film plus liquid in one; the current separator system is still the absolute mainstream.
- vs **separator ceramic coating (boehmite / alumina)**：One is the wall and one is the reinforcement on it - the separator body owns the pore structure and thermal shutdown, the coating owns heat resistance, wetting and puncture resistance; a coating is not an independent isolating layer and cannot replace the separator.

### 选择题
Why is the thermal shutdown trait of a separator a key part of the safety design?
- A. At abnormal temperature the micropores melt shut and cut the ion path, so the current stops - one step ahead on the thermal runaway chain
- B. It raises battery capacity
- C. It lowers internal resistance
- D. It adds weight

答案: A

解析: Thermal runaway usually starts with a large current from an internal short - the separator self-fusing when heated is an automatic circuit breaker that buys time for heat dissipation and the protection circuit; it adds no capacity, it is a pure safety mechanism.

### 接下来学什么
- [[li-electrolyte]] —— the ion medium it works with
- [[lfp]] —— the other line of defense for thermal stability

### 来源
- GB/T 36363-2018《锂离子电池用聚烯烃隔膜》(general)
- Micropore parameter ranges and the thermal shutdown mechanism are general lithium separator industry practice (as of 2026-10)
