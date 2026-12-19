## 1629. Ceramic Proppant

- id: `proppant`
- 主题: `t6`
- 分类: `c29`

### 是什么
Ceramic proppant is a high-strength ceramic pellet used in oil and gas fracturing — it props an underground fracture open so it cannot close, "the underground fracture keeper", a consumable indispensable to oil and gas production increase. It takes bauxite as the main material, with clay and flux added, grinds them fine into spheres and sinters them at high temperature into dense high-alumina ceramic balls, which "hold their ground" in the fracture thanks to high sphericity and high strength. Like building ceramsite it is a "fired ball", but the goal is entirely different: building ceramsite seeks lightness and insulation, while proppant seeks compression resistance, acid resistance and sphericity, because underground it must bear formation closure pressure and must not be dissolved by acid fluids or formation water over the long term. It is a one-off consumable — pumped into the formation with the fracturing fluid and left there, never recovered — so selection is always "at the target well's closure pressure, use the cheapest grade that keeps enough conductivity".

### 别名
Fracturing Proppant, Fracturing Ceramsite, Proppant

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Ceramic proppant schematic: high-alumina pellets propping an underground fracture, strength grade chosen by well depth"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Ceramic proppant: the underground fracture keeper</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Pumps stop — pellets hold the fracture</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Rolling pack — even stress transfer</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Grade by depth · crush rate is key</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Dense high alumina — a grade above building</text></svg>
```

### 一句话
A high-strength ceramic pellet that props fractures open — the underground fracture keeper.

### 演示注解
Figure note: after the pumps stop — the pellets hold the fracture open.

### 正文分点
#### The Fracturing Account
Hydraulic fracturing presses fractures into tight rock — after the pumps stop, formation stress wants to "close" them: proppant carried by the fracturing fluid fills the fracture and holds the opening, forming a high-speed channel for oil and gas to flow out. "Holding the fracture after the pumps stop" rests entirely on the pellets. The process: high-pressure pumps inject fluid at a high rate to the well bottom and press out fractures, then the sand-carrying fluid delivers proppant into the fracture; after the pumps stop and pressure is released the fracture wants to close, and the proppant "props" a channel of some width along which oil and gas flow to the wellbore. So proppant is not a structural material but a "consumable functional material": it determines how much conductivity survives after the fracture closes, and conductivity directly determines the production increase multiple. A single well uses proppant in hundreds of tonnes; the balance of price and performance is the whole selection logic.

#### Strength Grade by Well Depth
The deeper the well, the higher the closure pressure — low-density medium-strength (shallow wells) and high-density high-strength (deep wells, the fifty-megapascal-and-above grade) are supplied in grades; crush rate and acid solubility are the hard acceptance indicators — "choose the strength grade by well depth". Density and strength usually move together: strength demands high alumina and high density, and once density rises the fracturing fluid's sand-carrying capacity must keep up, so both rate and viscosity must be adjusted. Selection is therefore a chain: closure pressure sets the strength grade, the strength grade sets density, and density sets the fracturing fluid and pumping parameters; looking at strength alone will pick wrong. Crush rate is the share of fines after crushing under the specified closure pressure, the lower the better; acid solubility reflects resistance to dissolution by acid fluid and formation water; together with sphericity, particle size distribution and turbidity, these are the acceptance items of proppant.

#### The Boundary with Building Ceramsite
Building ceramsite (article 1628) is light and low strength, for backfill and insulation; proppant is high-alumina, dense, compression resistant and acid resistant, with strictly controlled sphericity — both are "ceramsite", but strength differs by an order of magnitude and price by a further order of magnitude: "the same word, two industries". The raw material route differs too: building ceramsite uses shale, clay and fly ash, fires at a lower temperature and pursues volume and insulation; proppant uses bauxite with clay and flux, grinds fine into spheres and sinters at high temperature, pursuing density and strength. The testing systems are two sets as well: building ceramsite looks at bulk density and cylinder compressive strength, the "aggregate system"; proppant looks at crush rate, acid solubility, sphericity and turbidity, the "downhole system". Lumping the two into one category on a quotation is the most common low-level mistake.

#### Crush Rate and Conductivity
The core indicator of proppant is not the phrase "compressive strength" but crush rate — under a simulated downhole closure pressure, how much of the material ends up as fines. Fines do double harm: the powder enters the pores of the proppant pack and blocks the flow path; the broken pieces let the proppant layer compact and the fracture width narrow, and conductivity falls off a cliff. Conductivity is "pack permeability × fracture width", the direct parameter that decides production; selection is essentially "use the cheapest material that keeps enough conductivity at the target closure pressure". So one well can use different grades by stage: ceramic proppant in the deep high-pressure stages, quartz sand in the shallow low-pressure stages; resin coating can also raise strength and suppress crushing and flowback.

### 使用场景
**什么时候用**

- Hydraulic fracturing of oil and gas wells — production increase for tight oil and gas and shale gas
- Deep wells and high-pressure formations — high-strength grade proppant
- Sections with high closure pressure that need long-term conductivity — ceramic proppant resists compaction and crushing better than quartz sand

**什么时候不用**

- Shallow wells with low closure pressure — quartz sand is cheap and sufficient
- Strongly acidic formation environments — the acid resistance grade needs a dedicated check
- Development wells with budget priority and low conductivity demand — work out the conductivity requirement first, do not pay for strength you cannot use
- Shallow to medium wells that need low density and easy sand carrying — high-density ceramic proppant demands more of fluid carrying capacity and pumping

### 容易混淆
- vs **Ceramsite**：building ceramsite is light and low strength (lightweight aggregate for backfill and insulation); proppant is high-alumina, dense and high strength (tens of megapascals compression + acid resistance) — both "ceramsite" on the surface, strength differs by an order of magnitude, two worlds of industry.
- vs **Alumina Grinding Ball**：grinding balls work in high-strength grinding media duty (impact and abrasion); proppant bears lasting compression underground (prop and hold) — both high-alumina ceramic balls, one "takes the hit", the other "holds steady".
- vs **Quartz Sand Proppant**：quartz sand is natural sand, cheap, low density, poor sphericity and low strength, the first choice for shallow and medium-shallow wells; ceramic proppant is a man-made sintered ball, expensive, high strength, good sphericity and acid resistant, used in deep high-pressure stages — "cheap and sufficient" versus "high pressure, conductivity preserved".

### 选择题
Why must proppant be made into pellets of high sphericity?
- A. Spherical rolling packing — low and even packing porosity, stress transferred evenly through spherical surfaces with no concentration points; angular grains bite each other, concentrate stress, and their broken fines block the channel — "sphericity" is the precondition for holding long
- B. Spheres look better
- C. Spheres are easier to transport
- D. Spheres are lighter

答案: A

解析: Spherical grains "roll-pack" — low and even packing porosity, formation stress transferred evenly through the spherical surface (no stress concentration points that break); angular grains bite into each other and concentrate stress, and their broken fines block the flow channel. Sphericity is exactly the precondition for holding long.

### 接下来学什么
- [[ceramsite]] —— the lightweight namesake contrast: Ceramsite
- [[alumina-grinding-ball]] —— the high-alumina peer contrast: Alumina Grinding Ball

### 来源
- Industry common practice (as of 2026-11)
