## 1444. FRP Boat Hull

- id: `frp-boat`
- 主题: `t5`
- 分类: `c20`

### 是什么
An FRP boat hull is a hull molded by hand lay-up or vacuum infusion of glass fiber — "one-piece molding, no weld seam and no rust": the absolute mainstream of fishing boats, yachts and patrol boats, and dock-free maintenance is its crushing advantage over steel boats. It is the largest glass fiber reinforced plastic (GRP) product on water: resin binds glass fiber into one body, and the hull, deck and bulkhead can be molded in one shot with few weld seams and fasteners, the shape following the lines. Common forms range from dinghies to dozens-of-meters yachts, mostly single skin with frames, some cored; the surface relies on a gel coat for gloss and water resistance. Its strength is corrosion resistance and integrality, its weakness that stiffness and weight both stack up through thickness, so a large scale is less economical than steel. Orders are usually packaged as "boat type + resin system + gel coat color", not by material grade.

### 别名
Glass-steel boat, FRP hull, GRP hull

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="FRP boat hull: hand lay-up and vacuum infusion shell"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">FRP boat: dock-free hull</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">One-piece, no rust</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Fishing boat mainstream</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">No rust: dock-free hull mainstream</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">FRP hull: lay-up and infusion</text></svg>
```

### 一句话
One-piece molding, no rust — the dock-free hull mainstream for fishing boats and yachts.

### 演示注解
Figure note: one-piece molding, no rust and no rot.

### 正文分点
#### Two routes of molding process
Hand lay-up (small boats) and vacuum infusion (yachts) are the two process routes — porosity and strength are graded, and infusion gives higher fiber content and a denser hull. Hand lay-up opens the mold, then lays cloth layer by layer, brushes resin and rolls out air: equipment cost is low and it fits small batches and complex shapes, but the resin ratio is set by hand, bubbles and uneven thickness are unavoidable, and strength scatter is large. Vacuum infusion draws the laid fiber mat tight with a vacuum bag and lets resin seep in under pressure difference: fiber content goes up, porosity goes down, and strength and fatigue life at the same wall thickness are better, at the cost of expensive tooling. Big boatyards also have resin transfer molding and spray-up; the process route must be chosen together with boat length, batch and appearance requirement. Small yards usually start with hand lay-up and switch to infusion for series production.

#### The dividend of the gel coat layer
The gel coat keeps gloss and blocks water — surface friction drag and appearance are both served, and it is the "skin" of the hull. It is the thick resin layer sprayed on the mold surface and cured integral with the hull; color and gloss are set at the design stage, so no extra painting after molding. It works on three levels: it holds water outside the laminate, since glass-steel itself fears long soaking and water vapor reaching the fiber interface causes blistering and whitening; it gives a smooth surface, and water friction drag correlates directly with surface state; it hides the fiber texture and process flaws underneath. The gel coat fears knocks and UV, so a scrape at berthing must be touched up promptly with the same resin and pigment, or the color difference shows. Gel coat thickness and spray passes follow the appearance grade — too thin and it shows through, too thick and it cracks.

#### Repairability of impact damage
Damage is repaired on the spot with the same resin — no dock needed, and a small wound can be back in the water the same day, keeping maintenance flexible and the boat out of the yard. The repair logic of glass-steel is close to "bonding + layup": grind the damaged area into a slope, clean it and dry it thoroughly, then lay glass cloth back per the original layup, brush the same resin system, cure, sand and re-gel-coat. A small boat can be done at the seaside, and a large one only needs a shelter in the yard. This is completely different from the steel boat's "cut out the plate and weld a new one", and it is the practical reason fishing boats favor glass-steel. Note that large-area delamination and damage at the frame connection cannot be judged from the surface alone: the continuity of frames and bulkhead must be checked after repair, not just whether the gel coat is flat.

#### Wall thickness and stiffeners
The stiffness of glass-steel does not come from the material but from structure — glass fiber modulus is limited, so the hull can only raise the section moment of inertia through wall thickness, stiffeners and frames. The common practice is to thicken in zones: the bottom shell and the areas connected to the keel get the thickest layup, above the waterline it thins; transverse ribs and longitudinal girders with bulkheads brace it, and a cored structure can be used where a core separates two skins so that stiffness at the same weight is much higher. Design must avoid large flat panels — a flat panel under water pressure drums and shakes, and stiffeners, flanges or curvature all improve it. Wall-thickness zoning and frame layout are the core of the hull drawing, and changing one point usually moves weight and center of gravity. The core must be water-resistant and pressure-resistant, and the bonding of skin to core is the key to success or failure.

### 使用场景
**什么时候用**

- Fishing boats, yachts and patrol boats
- Hull and superstructure
- Lightweight structure of high-speed craft
- Small and medium passenger boats and workboats on inland waters and the coast — one-piece molding and simple maintenance, feasible even in small batches
- Harbor craft and pilot boats that berth frequently and get knocked — a small wound is repaired on the spot, with no dock time to wait for

**什么时候不用**

- Very large ships — economy of stiffness and scale is below steel
- Exposed areas under long high temperature or strong UV — resin and gel coat age fast, and separate protection is needed
- Very large-span deck structures needing extreme stiffness — thickening for stiffness is uneconomical, and steel structure is more direct

### 容易混淆
- vs **frp-tank**：the FRP tank is a vertical container (media storage), the hull is a hydrodynamic structure (shape and strength) — "container" versus "hydrodynamic structure".
- vs **frp-stack**：the stack is a vertical exhaust tower (static load), the hull is a hydrodynamic structure (wave and impact dynamic load) — "tower" versus "boat".
- vs **steel boat**：a steel boat is cheap, weldable, impact-resistant and can be built large, but needs rust removal and docking; glass-steel is rust-free, molded as one body and repaired on the spot, yet stiffness and scale come from stacked thickness — "the maintenance account" and "the scale account" are counted separately.

### 选择题
Why is a glass-steel boat "dock-free"?
- A. A glass-steel boat rusts
- B. A glass-steel boat is heavier than a steel boat
- C. Glass-steel cannot be repaired
- D. The resin matrix does not rust or corrode — dock-free and low maintenance; a steel boat is docked once every three years while glass-steel goes ten years without a knife

答案: D

解析: The resin matrix does not rust or corrode — marine growth is handled with eco-friendly paint; a steel boat is docked every three years for rust removal and plate replacement, while glass-steel goes ten years without a knife.

### 接下来学什么
- [[frp-tank]] —— the FRP tank comparison
- [[frp-stack]] —— the steel comparison

### 来源
- General industry practice (as of 2026-11)