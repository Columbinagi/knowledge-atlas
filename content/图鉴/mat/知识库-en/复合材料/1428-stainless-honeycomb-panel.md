## 1428. Stainless Honeycomb Panel

- id: `stainless-honeycomb-panel`
- 主题: `t5`
- 分类: `c21`

### 是什么
A stainless honeycomb panel is a sandwich panel in which a stainless facing and a metal honeycomb core are joined by brazing or adhesive bonding: the facings carry only in-plane tension and compression plus appearance, while the core holds the two skins apart and transfers shear, so even a very thin facing gains the stiffness of a large panel. It is called "the king of flatness for elevators and curtain walls" — the waviness of a large panel can be held below 0.5 mm, so even a mirror finish shows no waves. The other selling point is "Class A fire + stainless look": the all-metal structure itself does not burn and the surface is metallic, which exactly suits elevator cars and curtain walls that must pass fire acceptance and still look decorative. Common forms are flat panels and folded-edge parts, facing thickness 0.8–1.2 mm, core in aluminum or stainless, and the decorative face is usually left to the last process step.

### 别名
Stainless honeycomb composite panel, elevator honeycomb panel, curtain-wall honeycomb panel

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Stainless honeycomb panel: stainless facing and honeycomb core, light, flat, Class A fire"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Stainless honeycomb: flatness king</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Stainless facing + metal core</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Light 60% + flatness&lt;0.5 mm + Class A fire</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Elevator car and curtain wall upgrade</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">General practice (as of 2026-10)</text></svg>
```

### 一句话
Large-panel waviness below 0.5 mm, combined with Class A fire and a stainless look.

### 演示注解
Figure note: stainless facing over a metal honeycomb core.

### 正文分点
#### The flatness secret of the honeycomb structure
The facing is only 0.8–1.2 mm thick; on its own it is a floppy thin sheet that sags once the span grows. The honeycomb core holds the two skins apart: the facings work as flanges taking in-plane tension and compression, the honeycomb walls work as webs transferring shear, and the section moment of inertia multiplies — the whole panel gains bending stiffness far beyond its facing thickness, which is the "I-beam effect" spread out over a plane. Flatness is a bonus of this structure: the core supports the facing evenly inside the panel and confines its local undulation, so wave deformation of a large panel is pressed very small. Conversely, cell pitch, wall thickness and core height set the stiffness; a thin facing with a thick core gives strong bending but weak local impact resistance — the first trade-off in honeycomb panel design.

#### Class A fire and elevator codes
Interior materials of an elevator car must pass the fire gate: under industry practice, car decoration is chosen as non-combustible material, and Class A (non-combustible) is the hard threshold — it is part of fire acceptance. A stainless honeycomb panel meets it by nature: facing and core are both metal, with no combustible plastic interlayer; an aluminum honeycomb panel also meets non-combustibility, but the aluminum facing is soft, and carts and luggage in an elevator soon leave scratches, so the look degrades with use. The selection logic is "first see whether fire passes, then see whether the surface stands abuse": a stainless facing resists wear and scratching, and with an all-metal core, fire and durability are solved at once. Note that the adhesive layer and the coating of the bonded route are still combustible; projects with strict fire requirements should specify the metal ratio and the joining method.

#### Surface finish (brushed / titanium coating)
The decorative value of stainless comes from surface treatment, not paint: brushing grinds directional fine lines into the face so fingerprints and light scratches stay inconspicuous — the most common treatment for elevator cars; titanium coating (PVD) deposits a metallic color film in champagne gold, black titanium, rose gold and the like, with high film hardness and wear resistance, but color consistency is batch-sensitive and large projects should seal samples from the same batch; etching uses chemical corrosion to cut a raised or recessed pattern, and combined with brushing or coloring it gives a stronger three-dimensional effect. All these steps come last: the panel is first laminated, folded and punched, then finished, and the finished panel must be taped with a protective film against scratches — do not peel it too early during installation. When specifying, write the process, grain direction and color code clearly and keep sealed samples — the same panel with a different grain direction looks clearly different under light.

#### Brazing and adhesive bonding
Joining facing to core has two routes. Brazing heats and melts a filler so that facing and core connect at the metal level: high joint strength, good heat resistance, and an all-metal structure that is steadier for fire and high-temperature cleaning; the cost is a high risk of thermal distortion, flatness of large panels hard to control, and a high price. Adhesive bonding glues the facing to the core with structural adhesive: low process temperature, no waves on the panel face, and an edge in cost and efficiency — the mainstream for large elevator and curtain-wall panels; the weakness is the limited temperature and aging resistance of the adhesive layer, which decays under long-term heat, UV or humidity, so peel strength is the key inspection item for such panels. Write the joining method into the technical requirements: brazing for the hard fire target, adhesive bonding for cost and flatness — do not compare the two routes mixed.

### 使用场景
**什么时候用**

- Elevator car walls and car doors
- Building curtain walls and decorative columns
- Cleanroom walls
- Decorative faces needing large-panel mirror-grade flatness, such as elevator door frames and curtain-wall divisions
- Interior finishing of public buildings that require Class A fire and a metallic look

**什么时候不用**

- Low-cost projects — aluminum composite panel
- Outdoor high corrosion — stainless at the seaside will pit
- Covers needing complex curved forming — honeycomb panels are mainly flat and folded
- Weight-critical cases without a hard fire requirement — aluminum honeycomb is lighter

### 容易混淆
- vs **alu-honeycomb-panel**：aluminum honeycomb "light but soft surface (easy to scratch)", stainless honeycomb "hard surface (elevator wear) + Class A fire"; the "surface demand" sets the choice.
- vs **304**：solid stainless sheet "heavy and poor flatness (large-area waves)", honeycomb panel "light + ultra-flat"; "weight saving + flatness" is the value of honeycomb.
- vs **stone-honeycomb-panel**：both are honeycomb-core weight-saving panels — stone honeycomb "thin stone as facing", stainless honeycomb "metal facing"; the former wants stone texture and weathering, the latter fire and scratch resistance.

### 选择题
Why choose a stainless honeycomb panel instead of a 2 mm solid stainless sheet for an elevator car wall?
- A. A solid 2 mm sheet is "heavy (more counterweight) + large-area uneven (wave deformation)"; the honeycomb panel is "60% lighter + flatness <0.5 mm" — the two targets "weight saving + flatness" are met at once
- B. It is cheaper
- C. It is more corrosion resistant
- D. It looks better

答案: A

解析: The two pain points of an elevator wall — weight (counterweight energy) and flatness (reflective appearance) — are solved at once by the honeycomb structure: the core replaces the stiffness of a thick sheet in bending, while the thin facing is held flat by the core.

### 接下来学什么
- [[alu-honeycomb-panel]] —— the aluminum honeycomb comparison
- [[honeycomb]] —— how honeycomb works
- [[304]] —— stainless steel itself

### 来源
- General industry practice (as of 2026-10)