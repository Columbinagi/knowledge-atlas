## 1804. Solid Electrolyte

- id: `solid-electrolyte`
- 主题: `t7`

### 是什么
A solid electrolyte is a solid material that conducts lithium ions at room temperature - three routes of oxide, sulfide and polymer, the core component of the all-solid-state battery, replacing the flammable liquid electrolyte. Its role is the ion channel, the same as a liquid electrolyte, but the state of matter changes from liquid to solid: no flammable solvent any more, in exchange for solid-solid contact and interfacial impedance. The three routes each have a temper: sulfide has the highest conductivity and is soft and easy to cold-press, but fears water and oxygen; oxide is stable and can be handled in air, but is hard and brittle with high interfacial impedance; polymer is flexible and easy to film, with low room-temperature conductivity. Today the practice is semi-solid first onto vehicles while all-solid climbs the ramp; material conductivity is no longer the bottleneck, interfaces and manufacturing are.

### 别名
Solid electrolyte, all-solid-state electrolyte, SSE

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Solid electrolyte: the liquid electrolyte lets ions swim freely but is flammable, while in the solid electrolyte lithium ions hop along vacancies and channels in the crystal; on the conductivity ladder sulfide rivals the liquid, and the solid-solid interface is the biggest roadblock"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Solid electrolyte: ion hopping in solid</text><rect x="14" y="32" width="180" height="88" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="104" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Liquid electrolyte (today)</text><text x="176" y="62" text-anchor="end" font-size="12" fill="var(--red)">Flammable</text><circle cx="50" cy="70" r="4" fill="var(--text-3)"/><circle cx="86" cy="62" r="4" fill="var(--text-3)"/><circle cx="120" cy="74" r="4" fill="var(--text-3)"/><circle cx="156" cy="64" r="4" fill="var(--text-3)"/><circle cx="66" cy="94" r="4" fill="var(--text-3)"/><circle cx="104" cy="100" r="4" fill="var(--text-3)"/><circle cx="142" cy="96" r="4" fill="var(--text-3)"/><text x="104" y="114" text-anchor="middle" font-size="12" fill="var(--text-3)">Ions swim, good wetting</text><rect x="206" y="32" width="180" height="88" rx="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/><text x="296" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">Solid electrolyte (next)</text><circle cx="244" cy="96" r="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="244" cy="70" r="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="274" cy="70" r="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="304" cy="70" r="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="334" cy="70" r="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="274" cy="96" r="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="304" cy="96" r="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="334" cy="96" r="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><path d="M236 96 L262 96 L262 70 L292 70" stroke="var(--brand)" fill="none" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="292,66 299,70 292,74" fill="var(--brand)"/><circle cx="249" cy="96" r="4" fill="var(--brand)"/><circle cx="262" cy="83" r="4" fill="var(--brand)"/><circle cx="280" cy="70" r="4" fill="var(--brand)"/><text x="296" y="114" text-anchor="middle" font-size="12" fill="var(--text-3)">Hop along vacancies, channels</text><rect x="14" y="128" width="372" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="200" y="141" text-anchor="middle" font-size="12" fill="var(--text-2)">Sulfide 10⁻³–10⁻² S/cm: rivals liquid</text><text x="200" y="156" text-anchor="middle" font-size="12" fill="var(--text-3)">Oxide 10⁻⁴–10⁻³; polymer hot only</text><text x="200" y="176" text-anchor="middle" font-size="12" fill="var(--red)">Roadblock: solid contact, lost in cycling</text><text x="200" y="190" text-anchor="middle" font-size="12" fill="var(--text-3)">Sulfide fears moisture; oxide needs sintering</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">No solvent; Li metal anode: double dividend</text></svg>
```

### 一句话
A solid electrolyte swaps the lithium-conducting medium from liquid to solid - lithium ions hop and migrate along vacancies and channels in the crystal, and sulfide conductivity already rivals the liquid; in exchange come no flammable solvent and the promise of a lithium metal anode, and the roadblock is the solid-solid interface.

### 演示注解
Figure note: in the left box ions swim freely in the liquid, marked flammable; in the right box the brand-colored dashed line over the lattice is the hopping channel of lithium ions; the bar below is the conductivity ladder of the three routes, and the red words are the biggest engineering problem.

### 正文分点
#### The ion channel of solid-phase conduction
Lithium ions hop and migrate along vacancies or channels in a crystal or glass body - ionic conductivity is the hard metric: sulfide (such as LGPS or argyrodite) reaches 10⁻³–10⁻² S/cm (the same order as the liquid electrolyte), oxide (LLZO) about 10⁻⁴–10⁻³, and polymer (PEO) only suffices at elevated temperature - conductivity times interfacial impedance decides whether a system succeeds, and the conductivity spread spans three orders of magnitude, the first basis for ranking the three routes. Conductivity decides whether the bulk conducts, interfacial impedance decides whether the connection is made, and the latter is often deadlier in a solid-solid system; temperature is a variable too, and a polymer only comes alive around 60℃. Good-looking material parameters do not guarantee good performance in a cell.

#### The double dividend of safety and energy
No flammable solvent - the risk of nail penetration and thermal runaway drops sharply; a lithium metal anode and a high-voltage cathode become usable - the ceiling of energy density rises; these are the two hidden cards the all-solid battery is expected to play. The safety dividend comes from removing the combustible: the liquid thermal runaway chain is electrolyte decomposition, gassing and fire, and the solid takes the fuel away. The energy dividend comes from the anode - lithium metal has a specific capacity far above graphite, but liquid systems cannot hold down dendrites and interfacial side reactions, and the solid is expected to fence dendrites in mechanically; that is still not fully proven at real-vehicle scale. Only when both cards are cashed is it a true generational change.

#### The solid-solid interface is the biggest roadblock
The contact area between two solids is small and wetting is poor - lithium dendrites can still grow along the interface, and volume change in cycling breaks the contact; sulfide fears water and oxygen (producing H₂S on contact with moisture) and oxide is hard and brittle and needs high-temperature sintering - each of the three routes sets out with its own engineering problem. Three manifestations: insufficient contact area magnifies local current density and breeds dendrites; electrode volume change during charge and discharge tears the contact open, and impedance grows run after run; interfacial side reactions keep consuming lithium and electrolyte. The answers are stack pressure, interfacial buffer layers and integrated sintering, at the price of a more complex cell structure. The winning move is not in the material but in interface engineering.

#### The engineering trade-off of the three routes
Sulfide: high conductivity, cold-pressable, easy to make thin films, but produces H₂S on contact with water, so the line needs a dry room and sealing; oxide: air-tolerant and strong, can be coated or made into separator coatings, but sintering temperature is high and interfacial impedance large, better used first in semi-solid or composite form; polymer: flexible and the process closest to existing lines, but room-temperature conductivity is low, and it often runs heated or compounded with inorganic filler. Industrial reality is to let the semi-solid first cut the liquid volume with gel or a little solid electrolyte, and the true all-solid then climbs the sulfide or oxide composite route. A route is not a team to join but a sequence for industrialization.

### 使用场景
**什么时候用**

- Next-generation power batteries pursuing high safety and high energy (research and demonstration stage)
- Micro batteries and flexible devices (polymer systems commercialize first)
- Scenes with near-zero tolerance for thermal runaway (underground spaces, aviation and premium storage demonstrations)

**什么时候不用**

- Today's mass-production mainstay still picks liquid systems - cost and process maturity win outright
- Near-term products with extremely high fast-charge requirements - interfacial impedance is still the bottleneck
- Projects stressing ship and mass-produce today - all-solid is still climbing, and hybrid systems are more realistic

### 容易混淆
- vs **li-electrolyte**：The generational gap between liquid and solid - the electrolyte (liquid, good wetting, flammable) is the present tense, the solid electrolyte the progressive tense; the same role of ion-conducting medium in two states of matter.
- vs **ysz**：The boundary of two solid ionic conductors - YSZ conducts oxygen ions (working at 600–800℃ in fuel cells), the solid electrolyte conducts lithium ions (at room temperature in lithium batteries); which ion and what temperature is the family division.
- vs **semi-solid-electrolyte**：Semi-solid keeps liquid wetting to bypass the interface problem and cashes only half the energy and safety; all-solid removes the liquid entirely and redoes interfaces, pressure and manufacturing. Semi-solid is a transition, all-solid is a rebuild.

### 选择题
Why is the hardest engineering problem of the all-solid battery the solid-solid interface rather than conductivity itself?
- A. Conductivity was solved long ago
- B. The interface does not conduct electrons
- C. Solids are too expensive
- D. A liquid wets every electrode surface, while solid contact exists only at limited points - electrode expansion and contraction in cycling repeatedly destroys the interfacial contact and impedance rises with cycling; interfacial impedance is often an order of magnitude above bulk impedance

答案: D

解析: In a liquid battery immersion ensures every particle is wrapped in electrolyte - the point contact of solids slashes the effective reaction area and loses connection as volume changes; stack pressure, buffer layers and in-situ film formation all serve to make two solids sit well against each other, and that is the main engineering battlefield of solid-state batteries.

### 接下来学什么
- [[li-electrolyte]] —— the contrast with the liquid system
- [[ysz]] —— the family boundary of high-temperature oxygen ion conductors

### 来源
- The three routes of solid electrolyte are general industry practice (as of 2026-10)
