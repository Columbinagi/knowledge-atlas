## 1502. Plywood

- id: `plywood`
- 主题: `t6`
- 分类: `c22`

### 是什么
Plywood is a panel product made by rotary-cutting veneer, laying adjacent layers at right angles to each other's grain, and hot-pressing an odd number of layers symmetrically —— cross-lamination cancels outright the anisotropy of wood, which is strong along the grain and weak across it. Together with fibreboard and particleboard it makes the three big panel families; the raw material is a log peeled in one continuous sheet on a rotary lathe, then dried, glued, laid up and hot-pressed into a board. The common face size is 1220×2440 mm (the trade's "four by eight"), thickness from a thin three to five millimetres up to a thick ten-plus, and by glue type it splits into interior, exterior and structural classes. Buying a board states not only thickness but layer count, face species and grade, glue type and formaldehyde class —— same thickness with these four differing is two different prices.

### 别名
Shutter board, multi-ply, ply, marine board (the boat grade)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Plywood: five veneer layers with adjacent grain turned 90 degrees, odd layers hot-pressed symmetrically, veneer along-grain strength an order above across, both directions levelled after cross-lamination"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Plywood: cross-lamination cancels anisotropy</text><rect x="110" y="32" width="120" height="15" rx="2" fill="var(--bg-soft)" stroke="var(--border)"/><line x1="122" y1="39" x2="218" y2="39" stroke="var(--border)" stroke-width="1"/><rect x="110" y="49" width="120" height="15" rx="2" fill="var(--surface)" stroke="var(--border)"/><line x1="134" y1="52" x2="134" y2="61" stroke="var(--border)" stroke-width="1"/><line x1="170" y1="52" x2="170" y2="61" stroke="var(--border)" stroke-width="1"/><line x1="206" y1="52" x2="206" y2="61" stroke="var(--border)" stroke-width="1"/><rect x="110" y="66" width="120" height="15" rx="2" fill="var(--bg-soft)" stroke="var(--border)"/><line x1="122" y1="73" x2="218" y2="73" stroke="var(--border)" stroke-width="1"/><rect x="110" y="83" width="120" height="15" rx="2" fill="var(--surface)" stroke="var(--border)"/><line x1="134" y1="86" x2="134" y2="95" stroke="var(--border)" stroke-width="1"/><line x1="170" y1="86" x2="170" y2="95" stroke="var(--border)" stroke-width="1"/><line x1="206" y1="86" x2="206" y2="95" stroke="var(--border)" stroke-width="1"/><rect x="110" y="100" width="120" height="15" rx="2" fill="var(--bg-soft)" stroke="var(--border)"/><line x1="122" y1="107" x2="218" y2="107" stroke="var(--border)" stroke-width="1"/><text x="102" y="43" text-anchor="end" font-size="12" fill="var(--text-2)">Face: along</text><text x="102" y="93" text-anchor="end" font-size="12" fill="var(--text-3)">Core: cross</text><text x="244" y="47" font-size="12" fill="var(--text-2)">Along-grain: tenfold</text><text x="244" y="64" font-size="12" fill="var(--text-2)">Layers turn 90°</text><text x="244" y="81" font-size="12" fill="var(--text-2)">Odd layers: symmetric</text><text x="244" y="98" font-size="12" fill="var(--text-3)">Even layers: must warp</text><text x="244" y="115" font-size="12" fill="var(--text-3)">More layers: dearer</text><rect x="14" y="128" width="372" height="42" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="146" text-anchor="middle" font-size="12" fill="var(--text-2)">Load direction = face grain</text><text x="200" y="163" text-anchor="middle" font-size="12" fill="var(--text-3)">UF fears water · PF weathers</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Cross-lamination evens both directions</text></svg>
```

### 一句话
Adjacent veneer layers turned 90° and an odd number pressed symmetrically: the tenfold along-across gap of a single veneer is levelled by cross-lamination, and strength and shrinkage match in both directions —— the main load direction is always the face grain.

### 演示注解
Figure note: five stacked layers alternate horizontal thin lines and short vertical strokes —— that is the 90° cross; the lines on the right state the trade-offs of symmetry, glue type and layer count.

### 正文分点

#### Cross-lamination is the whole soul
A single veneer's strength along the grain is an order of magnitude above across it; turn adjacent layers 90° and the board's strength and shrinkage level out in both directions —— at equal thickness its dimensional stability far exceeds a solid-wood glued panel. The mechanics are simple: bending is carried mainly by the faces farthest from the neutral axis, and the faces always run along their grain, so each direction gets a "main" layer on top; meanwhile each layer's shrinkage is restrained by the layers above and below, and the board will not cup one way. The main load direction is the face grain: the order must state which direction is the "length" direction, and laying it the wrong way halves the load capacity —— the site's commonest mistake, and the line most easily left off a drawing.

#### The odd-layer rule
The structure must be symmetric: an even number of layers leaves the two sides unbalanced and the board warps in hot-humid conditions. The rule governs more than the count —— face and back must be the same species and thickness, the core centred, and the whole board mirrored about the centre layer so that swelling and shrinking pull level up and down. 3/5/7/9 layers... the more layers the smaller the anisotropy and the dearer the board; concrete formwork usually uses 5–9 layers with a phenolic film facing, furniture and packaging more often 3–5 layer thin board. Layer count must be written on the order: the same thickness can be built with different counts, the fewer layers the cheaper, but the face is thinner and the sanding allowance small.

#### The glue type sets the use boundary
Urea-formaldehyde glue (interior class) fears water; phenol-formaldehyde glue (structural/exterior class) resists water and weather —— concrete formwork uses PF film-faced panels that turn dozens of times; the boat "marine board" uses weather-resistant glue plus a void-free core. Beyond these two big glue families there are melamine-modified glue (moisture-resistant, common for kitchen cabinets and flooring substrate) and the recent no-added-formaldehyde systems (MDI type), whose selling point is extremely low formaldehyde release at a higher price. Formaldehyde release class (E1/E0/ENF) follows the glue and is a hard purchasing index; bond strength must be tested in both dry and wet (after boiling) states —— dry data alone says nothing about water resistance.

#### Face veneer and appearance grading
Saying "three-ply" or "five-ply" is colloquial; the formal wording is "3-layer plywood" and "5-layer plywood"; most "multi-layer solid wood board" on the market is also plywood, only with thicker solid-wood face slices and friendlier marketing. Face species sets looks and price: poplar and birch are cheap and easy to machine, pine shows strong grain, lauan and okoume resist moisture better and are common for marine board and formwork. One board also has a face and a back —— the face grades higher with fewer permitted defects, the back tolerates more knots and patches; the order must say "which side faces out" before acceptance has a basis.

### 使用场景
**什么时候用**

- Concrete formwork, furniture carcasses, packing crates, boat hulls (marine board), flooring substrate
- Vehicle and boat interiors and wagon floors —— take the weather-resistant boat grade; ordinary interior board cannot stand condensation
- Instrument soundboxes and sports gear —— take the dedicated soundboard grade, whose veneer defect and moisture requirements are above ordinary board

**什么时候不用**

- Interior-class board for long-term wet locations —— the glue line opens
- Surfaces needing milled carving —— homogeneous MDF is the better fit
- Parts needing one-piece curved forming —— plywood is stiff and springs back, heat bending needs special tooling and process
- Formaldehyde-sensitive places such as children's rooms and medical spaces —— no-added-formaldehyde board first, ordinary UF board does not win

### 容易混淆
- vs **MDF medium density fibreboard**：Plywood keeps the layered wood grain, is strong along the grain and holds screws at the edge; MDF is homogeneous, millable and flat —— "plywood where load, density board where shape".
- vs **solid-wood particleboard**：The particleboard core is chips and its static bending strength and screw holding are below plywood —— load-bearing shelves take plywood.
- vs **blockboard (big-core board)**：Blockboard's core is strips of wood faced both sides with veneer, holds screws well but has gaps inside; plywood is continuous rotary veneer with no cavity between layers —— "blockboard for door jambs and window frames, plywood for load and damp-facing surfaces".

### 选择题
Why is the layer count of plywood almost always odd?
- A. Odd layers are cheaper
- B. A symmetric structure balances the swelling and shrinkage stresses on both sides —— an even count breaks the symmetry and the board must warp to one side
- C. Odd counts are stronger
- D. Even layers cannot be hot-pressed

答案: B

解析: Only a symmetric build balances swelling and shrinkage stresses; an even count breaks symmetry and the board must bow to one side —— a structural design issue, not a process preference.

### 接下来学什么
- [[mdf]] —— the homogeneous millable comparison
- [[hardwood-softwood]] —— its raw material

### 来源
- Adjacent layers at right angles and the odd-layer symmetry rule are common requirements of the Chinese and international plywood standards (GB/T 9846, general plywood scope)
- The glue-type to formaldehyde-class mapping is general panel-industry usage (as of 2026-10)
