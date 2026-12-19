## 1918. Silver Tin Oxide Contact

- id: `agsn-contact`
- 主题: `t7`

### 是什么
Silver tin oxide contact is an Ag-SnO₂ powder metallurgy electrical contact — the “million-cycle switch point” of relays: silver conducts plus tin oxide resists welding, a lead-free contact that replaces toxic silver cadmium oxide. It belongs to the silver-based electrical contact family: silver carries current across with low loss, while SnO₂ particles keep the contacts from welding together under repeated arc erosion — one handles conduction, the other handles life. The material is usually made as strip or sheet, then blanked into contact tips and brazed onto copper bases, serving at the contact positions of relays, contactors, circuit breakers, and similar switching devices. Compared with pure silver it gives up some contact resistance and conductivity in exchange for weld resistance and arc erosion resistance; compared with the retired AgCdO it is an equally capable, zero-cadmium alternative. The industry grades models by SnO₂ content and additives: the higher the content, the better the weld resistance and the higher the contact resistance.

### 别名
AgSnO₂ contact, silver metal oxide contact, electrical contact

### 图解

```html

<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Silver tin oxide contact diagram: AgSnO2 powder metallurgy relay contact"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">AgSnO₂ contact: a million-cycle switch point</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Ag conducts + SnO₂ resists welding</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Eco-friendly replacement for toxic AgCdO</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Standard contact for relays and contactors</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry common position (as of 2026-10)</text></svg>

```

### 一句话
Silver conducts plus tin oxide resists welding — a lead-free contact replacing toxic silver cadmium oxide.

### 演示注解
Figure note: Ag conducts + SnO₂ resists welding.

### 正文分点
#### The SnO₂ mechanism behind weld resistance
At the instant of opening, the contact must pull an arc apart; at the instant of closing it must withstand arc erosion and Joule heating, and the local temperature is enough to melt silver and weld the two tips together — one weld and the switch is stuck. SnO₂ melts far above silver and is dispersed through the silver matrix as micron to sub-micron particles: when the molten pool tries to grow, the particles act like nails pinning it, so contact area and weld strength cannot build up; the particles also raise the material's high-temperature strength and arc erosion resistance. That is the whole mechanism of weld resistance, and the key lies in particle size, distribution, and content rather than in the silver itself. Finer and more uniform particles give better weld resistance, but too high a content pushes up contact resistance and makes processing harder. In engineering, the requirements on particle size and distribution ultimately have to be tied to contact life test data.

#### The powder metallurgy process
Why not melting? Silver and SnO₂ are mutually insoluble; melting makes the oxide float and segregate, so a uniformly dispersed structure cannot be produced — hence powder metallurgy. Five steps: Ag powder and SnO₂ powder are mixed in proportion (many grades first apply internal oxidation so that SnO₂ forms in situ within the silver matrix with finer dispersion), pressed or isostatically pressed into a compact, sintered to weld the silver particles into a dense matrix, rolled into strip, and finally blanked into contact shapes. The key control points are mixing uniformity, sintered density, and rolled density — insufficient density discounts both conductivity and arc resistance. The finished tips are then brazed to copper bases; a poor braze joint lets contact resistance and temperature rise run out of control. This route costs more than melting an alloy, but its structural uniformity cannot be replaced.

#### The environmental regulation that drove out AgCdO
AgCdO was once the absolute mainstay of silver-based contacts: CdO offered good arc erosion resistance and weld resistance at low cost. But cadmium is a toxic heavy metal, and the cadmium vapor released during arc erosion is carcinogenic; the EU RoHS directive has restricted cadmium since 2006, electrical contacts held an exemption for a while, and the exemption closed in 2013, after which substitution became a hard task. AgSnO₂ is the successor: it resists welding through oxide particles in the same way, is non-toxic, and once formulations and processes matured its contact resistance and life cover most low-voltage switching applications. The price is that it is not universally better than AgCdO — some high-current, heavy-arc-erosion duty needs additives (WO₃, MoO₃, CuO and the like) to close the gap, and selection requires type tests against the actual making and breaking load. Regulation rewrote the formulation, not the performance ceiling.

#### Balancing contact resistance and weld resistance
Selection is really about finding the intersection of two opposing curves: high SnO₂ content gives good weld resistance and arc resistance, but the oxide does not conduct, so contact resistance and temperature rise climb; low content gives a handsome contact resistance but not enough weld resistance. The industry keeps common contents in the 6%~12% range and tunes with additives: high-melting oxides such as WO₃ and MoO₃ raise arc erosion resistance, while CuO and Bi₂O₃ improve wetting between silver and the oxide and lower contact resistance. The application side must also consider load character: inductive loads release large arc energy when breaking, and lamp loads draw large cold inrush current, so both need margin; contact force and silver layer thickness also affect life. The “million operations” on a datasheet is a number under specific test conditions, and it must be re-checked when the load class changes.

### 使用场景
**什么时候用**

- Relay and contactor contacts
- Automotive electrical switches (windows/starting)
- Miniature circuit breaker contacts
- DC relay contacts in charging piles and PV inverters (DC arcs are hard to extinguish; select together with the matching arc-quenching structure)
- Small-current, long-life switches such as smart meters and breaker auxiliary contacts

**什么时候不用**

- High-current (>100 A) duty erodes fast — use tungsten copper
- Contact resistance drifts as the oxide layer thickens
- Extremely low-level signal contacts — oxide particles make contact resistance unstable; precious metal or silver nickel is a better fit

### 容易混淆
- vs **tungsten-copper**：tungsten copper “high-voltage, high-current contacts (arc erosion resistance)”, AgSnO₂ “low-voltage relay contacts (weld resistance)” — the voltage and current split.
- vs **conductive-adhesive**：conductive adhesive “low-temperature bonding interconnection”, AgSnO₂ “contact material (service under friction + arc)” — the division of labor between interconnection and contact materials.
- vs **agcdo**：the older generation silver cadmium oxide contact, once best at arc erosion resistance and low contact resistance, but cadmium is toxic and it has been phased out by regulation; AgSnO₂ closes the heavy-duty gap with additives — “the performance veteran” versus “the lead-free successor”.

### 选择题
Why did AgSnO₂ replace the toxic AgCdO?
- A. CdO releases carcinogenic cadmium vapor when arcing and is banned; SnO₂ resists welding just as well but is non-toxic — equal performance with zero toxicity
- B. Silver tin oxide has higher conductivity
- C. Tin oxide is easier to mass-produce
- D. Tin oxide is lighter, so the contact moves faster

答案: A

解析: CdO contacts release cadmium vapor (carcinogenic) when arcing — banned by the RoHS directive; SnO₂ likewise resists welding (raises the melting point) and adds hardness but is non-toxic — an environmental substitute with “equal performance, zero toxicity”.

### 接下来学什么
- [[tungsten-copper]] —— tungsten copper contact comparison
- [[conductive-adhesive]] —— conductive adhesive comparison

### 来源
- Industry common position (as of 2026-10)