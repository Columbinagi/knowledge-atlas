## 1001. Marine Rubber Fender

- id: `marine-fender`
- 主题: `t3`
- 分类: `c12`

### 是什么
A marine rubber fender is a rubber buffer installed on the berthing face of wharves, docks and bridge piers; in essence it is a rubber spring designed for large deformation: when a ship comes alongside it is flattened, sheared or buckled, absorbing the ship's kinetic energy into the rubber and dissipating it, then passing the remaining reaction force to the wharf structure along a designed reaction-force curve. It protects both ends at once — the hull must not be dented and the wharf structure must not be damaged — so for the same energy absorption the lower the peak reaction force the better. Marine fenders are usually supplied as large compression-molded and vulcanized parts, anchored to the wharf with embedded bolts, chains or U-rings, and can be fitted with a steel impact panel to spread the surface pressure. Common types are V, D, cylindrical and cell (drum) types, selected by ship tonnage, berthing velocity and wharf structure. It is a low-frequency, high-energy, single-impact energy absorber.

### 别名
Fender, berthing fender, wharf anti-collision facility

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Marine rubber fender schematic: large-deformation energy absorption, the reaction-force curve has a plateau — more energy absorbed with a smaller reaction force, protecting ship and wharf both ways"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Marine fender: energy sponge of berthing</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Large deformation — reaction plateau</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Absorb more, react less — both protected</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">V / cell types by tonnage</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Salt spray, UV, impact durability test</text></svg>
```

### 一句话
The compress-and-absorb sponge of a berthing wharf — two-way protection for ship and wharf

### 演示注解
Figure note: large-deformation energy absorption — the reaction-force curve has a plateau.

### 正文分点
#### Compression Energy Absorption and the Reaction Curve
The hull squeezes the fender into large deformation — compression strain energy is converted into rubber internal loss and structural deformation, the basic path of energy absorption. In engineering a fender is evaluated by its "energy absorption–reaction force" curve: the horizontal axis is compression deflection, the vertical axis reaction force, and the area under the curve is the absorbed energy. There are two core indices: the absorbed energy at rated deflection, and the peak reaction force occurring in one berthing. A well-designed fender reaches a plateau in the middle-to-late stage of compression, where energy keeps being absorbed while the peak force is clamped; a curve whose reaction force rises abruptly with compression will damage the hull and the wharf structure. So fender selection is not "pick a hard one" but matching a curve to ship type, tonnage, berthing angle and velocity.

#### Buckling Types and Cell Types
A fender absorbs energy through shape and deformation mode, and the common types fall into two families. V and D types absorb energy by buckling: under compression the thin wall bends first and then enters a stable plateau, giving high energy absorption per unit volume and a gentle reaction curve. Cylindrical and cell types absorb energy by overall compression: the cell type is a hollow rubber cylinder with flanges at both ends, whose wall bulges outward under compression; it has large energy capacity and suits large-tonnage wharves, and the super cell type is the mainstay of large terminals. Selection first calculates the required energy from ship tonnage and berthing velocity, then checks the wharf's allowable reaction-force limit, and finally checks fender height and hull contact face — if the geometry does not match, even the best curve is useless.

#### Service Conditions and Life
A marine fender serves in a port: salt spray, ultraviolet light, oil contamination, temperature swings and repeated impact all act together, so durability is the long-term test. The compound is mainly natural rubber blended with SBR, with an anti-aging system against ozone and UV; ozone concentration at the seaside is not low, and surface cracking, when it appears, often starts on the tensile face. The steel impact panel spreads the surface pressure from the hull over a larger contact area so the rubber is not gouged locally; U-rings, anchor bolts and chains are the other half of installation reliability — fenders coming loose cause more accidents than rubber aging itself. The industry often says a fender is "half material, half system".

#### The Three-Step Selection Algorithm
Fender selection follows an established order. Step one, energy: estimate the effective impact kinetic energy from ship tonnage and berthing velocity (including sway, roll and berthing angle) under the berthing conditions the wharf design specifies. Step two, reaction force: each wharf structure (pile foundation, gravity type, near the bollards) has its own allowable horizontal reaction limit, and the peak reaction force must fall within it. Step three, geometry: fender height and contact-face size must match the hull's freeboard and flare, and the installation spacing must keep the hull from striking the wharf directly. Only when all three pass do hardness and rubber type come into play; if any step fails, change the type or the layout. This order also explains why the same tonnage at different wharves selects different fenders.

### 使用场景
**什么时候用**

- Berthing faces of wharves, docks and bridge piers — ship impact buffering
- Ship-to-ship berthing (STS operations) — floating buffers
- Berths with frequent calls such as ferries and Ro-Ro ships — fender replacement intervals are short, so fatigue resistance comes first

**什么时候不用**

- Long-term compression static support — creep eats the energy-absorption capacity
- Icy waters without heating — rubber hardens and the reaction force rises
- Small inland wharves with very low berthing velocity and small impact energy — simple tire fenders are more economical

### 容易混淆
- vs **anti-vibration**：a rubber mount handles high-frequency small-amplitude vibration (isolating equipment in continuous operation); a fender handles low-frequency high-energy single impact (one berthing absorbs the energy at once) — both absorb energy with rubber, but frequency and magnitude are two different worlds.
- vs **seismic-bearing**：a seismic bearing isolates a building from earthquakes (period lengthening plus energy dissipation, permanently installed); a fender buffers berthing at a wharf (struck at every call) — both "take impact with rubber", one against the ground, the other against a ship.
- vs **TPU**：two families of elastomer for wharf buffering — cast polyurethane fenders are abrasion- and oil-resistant with a harder reaction curve, suited to small wharves and frequent berthing; rubber fenders absorb more energy with a gentler curve and are the mainstay of large-tonnage wharves. "Wear resistance" and "energy absorption" each involve a trade-off.

### 选择题
Why is the reaction-force curve of a marine rubber fender designed with a "plateau"?
- A. The plateau is a production defect
- B. The plateau makes the fender more durable
- C. For visual symmetry
- D. The plateau means the reaction force no longer rises abruptly with compression — energy keeps being absorbed while the peak force is clamped, protecting both hull and wharf structure; "the plateau is the protection period"

答案: D

解析: An ideal fender curve should be "absorb more, react less" — a reaction plateau means that when the hull compresses into the middle-to-late stage the reaction force stops rising fast, energy keeps being absorbed and the peak force on the hull and wharf is clamped; a curve with a sudden reaction rise damages the hull and wharf structure. The "plateau" is the protection period.

### 接下来学什么
- [[anti-vibration]] —— the vibration-isolation comparison — rubber anti-vibration mount
- [[seismic-bearing]] —— the building-isolation comparison — seismic isolation rubber bearing

### 来源
- General industry convention (as of 2026-11)
