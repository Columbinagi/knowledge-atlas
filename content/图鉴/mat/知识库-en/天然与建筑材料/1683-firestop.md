## 1683. Firestop Materials

- id: `firestop`
- 主题: `t6`
- 分类: `c31`

### 是什么
Firestop materials are passive fire protection materials filled in the openings where cables and pipes cross walls and floors — at ordinary times it is a sealing filler in the opening, and in a fire it swells and chars into foam, plugging the gap between the opening and the services and stopping flame and hot smoke from spreading through the opening into the next fire compartment. What it solves is the most easily overlooked gap in building fire protection: walls and floors have their fire resistance, but once a pipe or cable opening is left open, the compartment is like a hole in the wall, and smoke and fire climb fast through shafts and cable trays. Firestop is not stuffing something into the hole but a system: opening size and penetrating object type decide which components are used and how they are combined, and the finished opening must be restored to the same fire resistance as the wall it penetrates.

### 别名
Firestop mortar, fire sealing compound, fire collar, firestop assembly

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="GB 23864 firestop system (general)"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Firestop: passive fire plug for openings</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Elastic at rest; swells in fire</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Cable and pipe penetrations: vertical chimney</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Seals the opening to the wall's fire rating</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Wall is fine only if the opening is sealed</text></svg>
```

### 一句话
A passive fire plug that swells to seal wall penetrations, cutting fire and smoke off from the passage.

### 演示注解
Figure note: elastic at rest, swelling several times in fire.

### 正文分点
#### What firestop seals against
Vertical shafts, pipe wells and wall penetrations are the "chimneys" of vertical fire spread — hot smoke carries fire from a lower opening into the shaft, the height difference between floors forms a draught, and the spread is far faster than horizontal; once the cable sheath burns through, fire keeps climbing along trays and cables. What firestop must do is reconnect the compartment break at the opening: the fire resistance after sealing must match the wall penetrated, so that the break is continuous. Acceptance looks at two indexes — integrity and insulation: the former requires that fire and smoke cannot pass through the seal, the latter that the temperature rise on the unexposed side stays within the limit; a seal that plugs only the visible hole and leaves a through gap fails integrity.

#### The two-state swelling mechanism
The core of an intumescent firestop is "sealed tight at ordinary times, swelling open in fire". Flexible organic fillers and fire sealing compounds contain expandable fillers (such as expandable graphite), and on heating the layered structure expands along the thickness, swelling several to tens of times, filling the gap and forming a charred insulating layer; a fire collar is a metal shell lined with intumescent material, fitted over a plastic pipe — it does not affect the pipe at ordinary times, and in a fire the plastic pipe softens and collapses while the collar swells and crushes the pipe mouth gap, stopping fire from climbing inside the pipe. The two-state difficulty lies in design: at rest it must stay tight against the thermal expansion and contraction and vibration of cables without bruising them; in fire it must swell out, so the seal cannot be made too dead and rigid — which is why rigid cement mortar is often judged non-compliant.

#### Component-based selection
Real projects rarely use a single material but combine components by penetrating object. A large opening is backed with fire boards and internally filled with fire packs or mineral wool, stacked dense to form the insulating layer; the gap between cable and opening wall is embedded with firestop mortar and sealed with fire sealing compound at the edges; plastic drainage pipes and wall sleeves get fire collars; large-section penetrations such as air ducts and busbar trunks also need heat dissipation and support. Selection is based on penetrating object type, opening size, combustibility of the penetrants, whether inspection access is needed, and the fire rating the design requires — the sealing systems offered by manufacturers all come with test reports and construction details, and following them is more reliable than improvising on site.

#### Common installation gaps
Firestop failure is mostly not a material problem but a construction detail: sealing only one side of the opening so the other side looks sealed while the middle is hollow; stuffing not dense and leaving a through gap so smoke goes first; later cable additions pierce the seal and it is not restored, and nobody rechecks at acceptance; the fire collar not tight against the hole rim of the floor or wall, so after the pipe collapses the collar hangs in the air and cannot seal the annular gap; different materials and pipe diameters mixed in one opening all treated with one method. Engineering practice puts firestop into the concealed-work acceptance and inspection ledger: seal locations are marked, any change must restore the original state, and important locations are checked by sampling and opening up.

### 使用场景
**什么时候用**

- Cable tray and pipe penetrations through floors and fire walls — mandatory sealing locations
- Plastic drainage pipes with fire collars — still seal the annular gap after the pipe melts through
- Cable trays, busbar trunks and cable bundles crossing walls and floors — large openings with many gaps, needing combined sealing
- Shafts (power, telecommunication, water and heating) sealed floor by floor — cutting the vertical chimney

**什么时候不用**

- Live openings opened often for inspection — the seal is designed as "permanent sealing"
- Heat insulation of high-temperature equipment — firestop seals fire, not heat, a different condition
- Inspection openings that are opened daily and take cables in and out frequently — choose a removable seal, not a permanent one

### 容易混淆
- vs **intumescent paint**：Fire-retardant paint protects "the structural surface" (swelling insulation on steel beams to keep load capacity), while firestop seals "the opening gap" (swelling to close the gap around penetrating services) — one is surface and one is opening, complementary in passive fire protection.
- vs **fire-glass**：Fire glass guards "the daylight opening" (fire rating of glass partitions and windows), while firestop fills "the pipe penetration" (a hidden seal with no opening) — the transparent opening and the hidden opening each has its own solution.
- vs **silicone sealant**：Ordinary silicone sealant does waterproofing, weather resistance and elastic sealing, and in fire it softens, flows and even burns, so it cannot replace fire sealing compound; the selling point of fire sealing compound is swelling into char on heat and a fire rating tested accordingly — "sealing" and "firestop" are two different certification systems.

### 选择题
Why does a cable penetration through a floor use an intumescent seal instead of being packed full of rigid cement mortar?
- A. Cement mortar is cheaper and better
- B. The intumescent seal is for appearance
- C. Cement does not burn, so it is the most fireproof
- D. A rigid seal cracks as cables expand and shrink with heat and vibrate, letting smoke through — the intumescent seal stays elastic at rest and swells to close the gap in fire, reliable in both states

答案: D

解析: Cables expand and shrink with heat and vibrate; a rigid seal cracks in service and forms a path for smoke and fire; the intumescent seal stays elastic at rest and swells several times in fire to close the gap —— "sealed at rest, swelling in fire", reliable in both states.

### 接下来学什么
- [[intumescent-paint]] —— surface layer comparison: intumescent coating for steel
- [[fire-glass]] —— transparent opening comparison: fire-rated architectural glass

### 来源
- GB 23864 firestop materials standard system (general)

