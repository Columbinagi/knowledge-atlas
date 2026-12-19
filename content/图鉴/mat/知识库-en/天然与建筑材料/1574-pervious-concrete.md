## 1574. Pervious Concrete

- id: `pervious-concrete`
- 主题: `t6`
- 分类: `c29`

### 是什么
Pervious concrete is a large-pore concrete with no sand or very little fine aggregate — it deliberately "keeps the pores open and lets water drain", so a rainy road surface holds no water, and it is the core material of sponge-city paving. It is mixed from single-graded coarse aggregate, cement paste and a little water: the paste coats only the surface of the aggregate and binds the grains at their contact points, so connected pore channels remain between the grains (15–25% order of magnitude), and rainwater runs down the channels into the base and the ground. Its design philosophy is the opposite of ordinary concrete: ordinary concrete treats pores as a defect and tries to compact them out; pervious concrete treats pores as a function and controls the paste so it does not seal them. The price is lower strength and durability, so its post is a light-duty surface layer — sidewalks, plazas and parking lots, not heavy-traffic carriageways.

### 别名
No-fines concrete, pervious paving, ecological pervious concrete

### 图解
```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Pervious concrete diagram: coarse aggregate coated by paste and touching at points, connected pores of 15-25% between grains; rainwater seeps down along the brand-color arrow to recharge groundwater and cut waterlogging; high porosity, low strength, clogging must be prevented"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Pervious concrete: point contact pores</text><rect x="30" y="40" width="200" height="110" fill="var(--surface)" stroke="var(--border)"/><circle cx="62" cy="72" r="16" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="104" cy="64" r="15" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="146" cy="74" r="16" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="184" cy="64" r="13" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="64" cy="112" r="14" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="108" cy="106" r="15" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="150" cy="112" r="14" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="186" cy="104" r="12" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="86" cy="138" r="12" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="130" cy="138" r="12" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="170" cy="138" r="12" fill="var(--bg-soft)" stroke="var(--border)"/><path d="M118 30 L 122 88 L 112 130 L 118 140" fill="none" stroke="var(--brand)" stroke-width="1.5"/><path d="M118 148 l-4 -9 h8 z" fill="var(--brand)"/><text x="250" y="56" font-size="12" fill="var(--text-2)">Connected pores 15–25%</text><text x="250" y="76" font-size="12" fill="var(--text-2)">Rain → groundwater</text><text x="250" y="96" font-size="12" fill="var(--text-2)">Less flooding, cooler</text><text x="250" y="116" font-size="12" fill="var(--text-2)">Pores ↑, strength ↓</text><text x="250" y="136" font-size="12" fill="var(--text-3)">Clog → pressure wash</text><text x="130" y="170" text-anchor="middle" font-size="12" fill="var(--text-3)">No sand, big pores, not dense</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Sponge city paving core — light-duty top layer</text></svg>
```

### 一句话
Drop the fine aggregate and let coarse grains touch only at points: the grains leave 15–25% connected pores for rainwater to seep down — "treating pores as a function" and ordinary concrete "treating pores as a defect" are design philosophies pointing in opposite directions.

### 演示注解
Figure note: the large round grains touch each other at one point only, and the brand-color arrow runs down the gaps all the way to the bottom — this is the "breathing floor"; the right column reminds of the two accounts of strength and clogging.

### 正文分点
#### The Design of "Dropping the Fine Aggregate"
Ordinary concrete packs the aggregate to its densest with sand filling the stone gaps, and strength and durability both come from that density; pervious concrete does the reverse — it uses only single-graded coarse aggregate, with almost no fine aggregate, and the cement paste coats each stone thin and binds the grains only at their contact points. Such a skeleton is like "a pile of stones touching at points": the load is carried by the strength of the aggregate itself and the bond at the contact points, and water runs straight down through the gaps between grains.

In design the paste volume and consistency must be controlled — too much paste runs down and seals the pores, too little paste leaves the contact points weakly bonded and the strength drops fast. So "little paste, coated, no flow" is the core of its mix proportion.

#### The Ecological Account of Sponge City
What sponge city has to change is the three accounts of a hardened urban ground: rainwater cannot seep down and can only be drained by the pipe network, so there is waterlogging in storms and the groundwater table drops in dry weather; the hardened surface absorbs more heat and evaporates less, which aggravates the heat-island effect. Pervious paving changes all three at once: rainwater infiltrates on site and recharges the groundwater, the peak runoff is cut and the pressure on the pipe network relieved, and the water in the pores evaporates and takes heat away.

The pore surface also adsorbs part of the suspended solids and pollutants, acting as a primary filter. That is why it is written into the sponge-city assessment — it carries not only the road function but a link of the urban hydrological cycle.

#### The Trade-off of Strength and Clogging
As the porosity goes up, strength must come down — the more pores, the fewer contact points carry the load, and compressive and flexural strength fall with it, so pervious concrete is used only as a surface layer, never as a load-bearing structure, and heavy-traffic carriageways need another solution. The second account is clogging: silt, dust and leaf debris enter the pores with rainwater, and over the years they clog the connected channels until the permeability decays or even fails.

This is not "breaking down" but a maintenance problem — periodic high-pressure washing and vacuum sweeping bring most of the clogging matter out and restore permeability. The maintenance access and washing cycle must be designed in from the start, or the pervious pavement becomes an impervious one after a few years.

#### Base and Drainage Design
Pervious concrete is not a slab laid down and done with; it works together with the base: under the surface layer there is usually a pervious base (graded crushed stone and the like) and a bedding layer that holds the infiltrated water for a while and then lets it seep into the ground or drain into the stormwater system; the permeability of the ground, the groundwater table and the freeze-thaw conditions decide how this "store and drain" structure is built.

Cold regions need extra care — water stored in the pores expands in freeze-thaw cycles and cracks the skeleton, so an anti-freeze-thaw bedding layer or a controlled infiltration path is needed. Joints and drainage slopes also follow pervious pavement design, so that water does not scour the base hollow from the side. Pervious concrete is a "system material": to look only at the surface layer indices and not at the base is to design nothing.

### 使用场景
**什么时候用**

- Sidewalks and non-motorized paths, ecological parking lots, plaza and park paths — sponge-city pervious paving
- Pervious pavements in housing estates and campuses — landscape and runoff control together
- Pervious protective faces around tree pools and sunken green areas — with rain gardens

**什么时候不用**

- Heavy-traffic carriageways — strength is insufficient
- Cold regions with frequent freeze-thaw and no protection — water in the pores freezes and expands
- Sites with a high groundwater table or poor ground permeability — the store-and-drain capacity is insufficient
- Sites with oil or chemical spills — the pores are polluted and hard to clean back

### 容易混淆
- vs **concrete**：dense and pervious point in opposite directions — ordinary concrete blocks water (strength and durability), pervious concrete drains water (ecology); porosity is the watershed between them.
- vs **aac-block**：both rely on pores — AAC block pores insulate and lighten (walls), pervious concrete pores drain water (ground); "the use of the pore" decides everything.
- vs **pervious brick**：cast-in-place and precast are two routes — pervious concrete is laid on site, seamless as a whole, suiting large areas and curves; pervious brick is factory precast, laid fast and single units replaceable, but with many joints and flatness by hand. The pervious mechanism of both relies on connected pores; the difference is the construction method and maintenance convenience.

### 选择题
The porosity of pervious concrete is about 15–25% — what is the engineering meaning of these pores being "deliberately kept"?
- A. saving material cost
- B. connected pores let rainwater seep down fast — recharging groundwater and cutting runoff and waterlogging, delivering the sponge-city function
- C. reducing weight
- D. raising strength

答案: B

解析: Ordinary concrete treats pores as a defect, pervious concrete treats them as a function — "the same thing in a different role"; sacrificing strength for an ecological function is a typical case of the design target forcing the mix proportion to be designed in reverse.

### 接下来学什么
- [[concrete]] —— the comparison of the dense route
- [[hpc]] —— the comparison of the durable route

### 来源
- CJJ/T 135 (Technical specification for pervious cement concrete pavement, general)
- The porosity range and sponge-city application are common industry figures for pervious paving (as of 2026-10)
