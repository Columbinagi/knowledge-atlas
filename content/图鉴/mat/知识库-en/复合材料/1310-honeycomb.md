## 1310. Honeycomb Sandwich Structure

- id: `honeycomb`
- 主题: `t5`
- 分类: `c21`

### 是什么
A honeycomb sandwich is a three-layer structure of "thin skins top and bottom plus a honeycomb core in the middle" — moving material from the core to the faces, trading the same weight for several times the bending stiffness; the classic answer for aircraft floors and marine decks.

Its division of labor is crisp: the skins act as flanges, taking tension and compression; the honeycomb core acts as the web, carrying only shear and holding the two skins a distance apart. Once the distance opens up, stiffness rises with the cube of thickness, so "thin skins plus a hollow core" approaches the performance of a much thicker solid plate at far lower weight. Core materials are commonly aluminum foil and aramid paper, skins commonly aluminum sheet and carbon/glass laminates — pulling toward load bearing, flame retardancy or corrosion resistance at each end produces the aerospace, marine and rail-transit schools.

### 别名
Honeycomb panel, aluminum honeycomb panel, aramid paper honeycomb panel (by core material)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Honeycomb sandwich schematic: thin skins top and bottom around a hexagonal honeycomb core; skins act as flanges in bending and cell walls as webs in shear; at equal weight the bending stiffness approaches a thick solid plate, and the weak points are skin-core debonding and trapped water"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Sandwich: material at the faces</text><rect x="60" y="36" width="280" height="12" fill="var(--brand)"/><rect x="60" y="48" width="280" height="50" fill="var(--surface)" stroke="var(--border)"/><rect x="60" y="98" width="280" height="12" fill="var(--brand)"/><polygon points="120.5,67.5 120.5,78.5 130,84 139.5,78.5 139.5,67.5 130,62" fill="var(--bg-soft)" stroke="var(--border)"/><polygon points="175.5,67.5 175.5,78.5 185,84 194.5,78.5 194.5,67.5 185,62" fill="var(--bg-soft)" stroke="var(--border)"/><polygon points="230.5,67.5 230.5,78.5 240,84 249.5,78.5 249.5,67.5 240,62" fill="var(--bg-soft)" stroke="var(--border)"/><polygon points="285.5,67.5 285.5,78.5 295,84 304.5,78.5 304.5,67.5 295,62" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="130" text-anchor="middle" font-size="12" fill="var(--text-2)">Skin = flange in bending · Core = web in shear</text><text x="200" y="148" text-anchor="middle" font-size="12" fill="var(--text-2)">Core spreads skins — stiffness ≈ thick plate</text><text x="200" y="166" text-anchor="middle" font-size="12" fill="var(--text-3)">Weak spot: debonding · trapped water</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Continuous I-beam — aircraft floor, deck</text></svg>
```


### 一句话
Two thin skins are held apart by the honeycomb core to maximize the lever arm, and bending stiffness soars with the cube of thickness — the core does not bend, it only carries shear; the price is the skin-core interface, the fatal weak point, where debonding and water ingress are invisible.

### 演示注解
Figure note: the brand-colored strips top and bottom are the skins, the four hexagons in the middle the honeycomb core — a continuous version of the I-beam's flange and web.

### 正文分点
#### Why stiffness jumps
The bending stiffness of a beam is proportional to the cube of its thickness: two 1 mm skins separated by a 20 mm honeycomb core give a bending stiffness close to a 14 mm solid plate (about 1/4 of a 22 mm solid plate) at a fraction of the weight — the core carries almost no bending moment, it only holds the distance and takes shear.

In essence it makes the I-beam's "flange plus web" continuous: the skins are flanges in bending, the honeycomb walls are webs in shear.

Why the gap is so large: in a solid plate all the material sits in the middle, and the part near the neutral axis does almost no work; the sandwich moves the same material to the farthest top and bottom, so all of it carries tension and compression, leaving only thin cell walls in the middle. The price hides in the details: thin skins buckle locally on the compression side, so cells must be small enough to act as continuous support; a thick core raises the share of shear deformation in total deflection.

#### The material pairing sets the grade
Skins: aluminum sheet, carbon/glass laminates; cores: aluminum honeycomb (load-bearing, conductive, cheap) and aramid paper honeycomb (flame-retardant, the aerospace standard) — skins set stiffness, cores set shear and flame-retardant class.

Skins and cores must be read as a set: aluminum honeycomb bears load well, conducts and is cheap, but salt-spray resistance is only fair, so marine use needs surface treatment; aramid paper honeycomb is flame-retardant, insulating and corrosion-resistant and is standard in aircraft interiors, but the paper base absorbs moisture, shear modulus is a little lower and the price is higher. On the skin side, aluminum sheet is cheap and can be riveted, carbon laminates have the highest specific stiffness, and glass laminates are insulating and cheap. Getting the pairing wrong has concrete consequences: if core shear strength is insufficient, the strongest skin fails in shear first; if the core is too stiff and the skin too thin, failure becomes local skin buckling.

#### Inherent weaknesses of the structure
The skin-core interface is the weak point: after peel or impact debonding the part looks fine but load capacity drops sharply, and detection relies on tap tone and ultrasound; honeycomb cores are anisotropic with closed cells — water that gets in is hard to drain, and periodic moisture checks are a hard rule for aerospace parts; concentrated load points (bolt locations) need local potting or inserts.

The root cause is that "only the adhesive layer transmits load": skins and core are joined by one adhesive layer, so peel stress naturally concentrates at panel edges, fastener holes and impact points; once debonded, the appearance is completely normal while capacity falls a long way — hence detection relies on tap tone, ultrasonic C-scan and the like, and critical parts get periodic moisture checks. Water ingress is the second hidden line: cell cavities are closed to each other, condensate and seepage collect inside and cannot drain, aluminum honeycomb corrodes electrochemically with water and salt spray, and freezing at low temperature splits the cell walls.

#### Choosing cell size and density
The two basic parameters of a honeycomb core are "cell edge length" and "core density", and they decide almost all performance: a small cell gives the skin denser support and resists local buckling on the compression side, but the share of cell-wall material rises, density grows and cost goes up; a larger cell cuts weight, but the skin's buckling threshold and the core's shear strength both fall, so a heavier load buckles first.

In engineering practice, core height is usually set first from stiffness and space, then core density and cell size from shear load, and finally the skin's compression buckling is checked — the three are one linked account, change one and the other two must be recalculated. Cores also have a "core direction": depending on foil or paper orientation and splice direction, in-plane shear performance is not symmetric, and the cutting drawing must say so.

### 使用场景
**什么时候用**

- Aircraft floors and fairings, boat decks, high-speed rail interior panels, transport crates and display boards — panels dominated by out-of-plane bending
- Load-bearing cylinders and fairing sandwich panels for satellites and spacecraft — high specific stiffness first, small batches, complete inspection means

**什么时候不用**

- Faces with dense concentrated loads and many fasteners — insert cost runs away
- Cases with high sealing requirements that cannot be opened for inspection — risk of water in the cells
- Cabin panels that need frequent holes and lots of later equipment additions — every hole needs reinforcement, and cells collect dust and water

### 容易混淆
- vs **Foam sandwich structure**：Honeycomb has high in-plane shear modulus (good load bearing) but anisotropic closed cells that can take in water; foam cores give continuous support, insulation and resistance to local dents — "honeycomb for load bearing, foam for comfort and insulation".
- vs **Solid plate**：At equal weight the sandwich has several times the bending stiffness; but point loads and machinability are worse than solid.
- vs **Corrugated sandwich**：A corrugated core has ribs in one direction only, stiff along the crest and almost nothing across; honeycomb is a two-way hexagon, more balanced in both in-plane directions — "corrugated for one-way load, honeycomb when the load direction is uncertain".

### 选择题
When a sandwich panel bends, what is the main contribution of the honeycomb core?
- A. Carrying bending tension and compression
- B. Holding the two skins apart and carrying shear, maximizing the skin lever arm
- C. Raising skin strength
- D. Absorbing impact

答案: B

解析: Bending tension and compression are carried by the top and bottom skins; the core's job is shear resistance plus spacing — the cube-of-thickness effect is exactly where the sandwich's high specific stiffness comes from.

### 接下来学什么
- [[foam-sandwich]] —— the counterpart with continuous core support
- [[cfrp]] —— the usual skin material

### 来源
- The cube-of-thickness stiffness rule for honeycomb sandwiches is a general conclusion of composite mechanics (as of 2026-10)
- The flame-retardant behavior of aramid paper honeycomb is standard aerospace-interior industry practice
