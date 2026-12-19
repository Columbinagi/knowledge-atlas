## 1434. Composite Copper Foil

- id: `composite-copper-foil`
- 主题: `t5`
- 分类: `c21`

### 是什么
A composite copper foil is a composite current collector of "polymer base film + copper plated on both sides": the middle is a PET or PP base film 3–4.5 μm thick, both faces first receive a thin copper seed layer by magnetron sputtering, and the copper is then thickened to about 1 μm by aqueous electrodeposition. Conventional lithium battery anode current collectors use 6 μm electrolytic copper foil; copper itself stores no lithium and only conducts and carries the coating, so cutting copper is a direct gain in both energy density and cost — the copper use of a composite copper foil is about one third of the original. It also has a property pure copper foil lacks: the polymer layer in the middle is an insulator, so at an internal short or local overheating the base film melts first and "fuses" the short point into isolation, cutting the propagation path of thermal runaway. The common form is roll stock, ordered by web width, copper layer thickness and sheet resistance.

### 别名
Composite current collector, PET copper foil, composite current collector foil

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Composite copper foil: PET base film with copper on both sides, fusing to isolate a short under thermal runaway"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Composite foil: PET layer as a fuse</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">PET film + 1 μm copper each side</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">PET fuses → short blocked</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Next-gen current collector</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">General practice (as of 2026-10)</text></svg>
```

### 一句话
The next-generation current collector for lithium batteries: lighter, safer and cheaper.

### 演示注解
Figure note: PET base film with 1 μm copper on each side.

### 正文分点
#### Two-step process: magnetron sputtering + aqueous deposition
The first step is the "seed": magnetron sputtering is applied to both faces of the base film to deposit a very thin copper layer that makes the originally insulating surface conductive — this layer must be dense and firmly adherent, or the copper deposited later will peel. The second step is "thickening": the seeded film enters an aqueous electrodeposition bath, where under the electric field copper ions are reduced layer by layer and the copper grows to about 1 μm on both faces at once, forming a copper-base film-copper sandwich. The difficulty is not the principle but the control: the base film is thin and the web is wide, so poor tension and temperature control cause wrinkles and pinholes; copper thickness uniformity, adhesion and sheet resistance consistency are all yield-critical — which is why composite copper foil has long stayed at the production ramp-up stage.

#### The "safer" thermal fusing mechanism
The most dangerous failure of a lithium battery is an internal short: the positive and negative electrodes are pierced by a foreign object, a lithium dendrite or a crush, the contact point releases heat at once with a huge current, the temperature rises and a chain reaction starts. Conventional copper foil is pure metal, so the short point stays conductive and heat spreads along the copper foil, a "highway" for both heat and current. The composite copper foil has a polymer base film in the middle whose melting point is far below that of copper: when the local temperature reaches the melting range of the base film, that small patch shrinks and breaks, the copper layer breaks with it and the short-circuit current is cut — as if every position in the battery had a fuse. This mechanism is more effective against large-area crushing and local overheating, but it is not universal: the instantaneous high current of a point contact may still cause damage first, and battery design must still combine separator, venting and BMS.

#### Double gain of lightweighting and cost reduction
Copper is one of the densest common metals in a lithium battery, and the current collector is the largest-area layer, so the value of cutting copper is direct: a composite copper foil replaces 6 μm of pure copper with "1 μm copper + base film + 1 μm copper", cutting copper use by about 2/3, and the cell can lose 5%–10% of its weight. With less weight, the same pack can hold more active material, benefiting range and vehicle energy consumption; on cost, the copper price is the most volatile item in cell cost, and with less copper the material cost is less sensitive to it. But "cost reduction" must be judged on total cost: the composite foil has a longer process and a yield still ramping, so its early unit price is not necessarily below electrolytic foil; the account balances only when scale and yield come up.

#### The price of switching a production line
A composite copper foil is not simply "a different roll of foil": its conductive cross-section is smaller than pure copper foil, so the process windows of coating, calendering, slitting and tab welding must all be retuned — especially tab welding: the copper layer is only 1 μm, a little too much welding energy burns through and a little too little fails to penetrate, so a dedicated welding solution is needed. Cell makers must change equipment parameters, run process validation, and re-evaluate cycle life, rate capability and safety tests; these validation cycles are often longer than the material development itself. The adoption pace of composite copper foil therefore depends on which comes first, "material yield" or "downstream process maturity"; at the small-batch stage it is more realistic to use it for differentiated products with high safety and light weight.

### 使用场景
**什么时候用**

- Lithium battery anode current collector
- High-safety batteries (the composite layer guards against internal short)
- Lightweight battery designs
- Power batteries and energy-storage cells with high safety and energy density demands (pilot or small batch)
- Battery designs that must press material cost when the copper price is high

**什么时候不用**

- Very-high-current charge and discharge — small conductive cross-section
- Mass-production yield still ramping
- Projects extremely cost-sensitive with no validation budget — long process validation
- Projects needing a mature line to ramp directly — tab welding and other steps must be re-validated

### 容易混淆
- vs **cu-foil**：electrolytic copper foil "pure copper 6 μm", composite copper foil "PET base + 1 μm copper on each side" — copper use cut by 2/3.
- vs **al-1050**：both are "metal foil as conductor" — 1050 aluminum foil serves capacitor foil and battery foil, composite copper foil serves the lithium anode current collector; a generation apart, "pure metal foil" versus "composite foil".
- vs **li-cu-foil**：battery copper foil is "thinner pure copper foil", composite copper foil is "copper + base film + copper" — the former still conducts and carries with pure copper, the latter trades fusing of the base film for safety.

### 选择题
What is the mechanism by which a composite copper foil is "safer" than electrolytic copper foil?
- A. The copper is thicker
- B. More corrosion resistant
- C. More conductive
- D. The middle PET layer "fuses and isolates" under high heat or a short — the positive and negative sides are blocked by the insulating layer and the propagation path of thermal runaway is cut

答案: D

解析: The core of lithium battery thermal runaway is "direct contact of the positive and negative electrodes (an internal short)" — the PET middle layer of the composite foil fuses at high temperature and physically blocks the short-circuit current path.

### 接下来学什么
- [[cu-foil]] —— the electrolytic copper foil comparison
- [[al-1050]] —— the pure aluminum foil comparison

### 来源
- General industry practice (as of 2026-10)