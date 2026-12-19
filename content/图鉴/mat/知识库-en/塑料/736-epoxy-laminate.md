## 736. Epoxy Glass Cloth Laminate

- id: `epoxy-laminate`
- 主题: `t2`
- 分类: `c10`

### 是什么
Epoxy glass cloth laminate is a rigid insulating board made by impregnating glass cloth with epoxy resin, stacking several plies and pressing them under heat and pressure; the trade commonly calls it by a 3240-class grade. It belongs to the thermosetting laminate family: the glass cloth is like rebar, supplying tensile and flexural strength and dimensional stability; the epoxy is like concrete, bonding the plies into one body and supplying dielectric strength and moisture resistance. Boards come in thicknesses from a fraction of a millimetre to tens of millimetres and can be sawn, milled, drilled and punched into switchgear barriers, motor slot wedges and transformer clamps — parts that must insulate and carry load at the same time. It shares one process family with copper-clad laminate: add copper foil and it becomes a circuit substrate, leave the copper off and it is an electrical insulating structural part.

### 别名
3240 epoxy board, epoxy glass board, electrical insulation board

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Epoxy glass cloth laminate diagram: glass cloth impregnated with epoxy and hot pressed in plies — glass gives strength, epoxy gives insulation and bonding; high dielectric strength, moisture and heat resistant (class F, 155°C); no copper cladding = insulating structural part; against FR-4 it splits between insulation part and circuit substrate; against phenolic cloth board it splits between damp-hot and dry duty"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Epoxy Glass Board: The Structural Part</text><rect x="40" y="40" width="320" height="70" rx="6" fill="var(--surface)" stroke="var(--border)"/><line x1="40" y1="55" x2="360" y2="55" stroke="var(--brand)" stroke-width="1.5"/><line x1="40" y1="70" x2="360" y2="70" stroke="var(--brand)" stroke-width="1.5"/><line x1="40" y1="85" x2="360" y2="85" stroke="var(--brand)" stroke-width="1.5"/><line x1="40" y1="100" x2="360" y2="100" stroke="var(--brand)" stroke-width="1.5"/><text x="200" y="125" text-anchor="middle" font-size="12" fill="var(--text-3)">Glass cloth × epoxy, hot pressed — rebar in concrete</text><rect x="18" y="140" width="164" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="100" y="160" text-anchor="middle" font-size="12" fill="var(--text-2)">High dielectric strength</text><text x="100" y="178" text-anchor="middle" font-size="12" fill="var(--text-3)">Damp-proof class F 155°C</text><rect x="218" y="140" width="164" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="300" y="160" text-anchor="middle" font-size="12" fill="var(--text-2)">Machines well</text><text x="300" y="178" text-anchor="middle" font-size="12" fill="var(--text-3)">Drill · mill · punch</text><rect x="14" y="198" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="213" text-anchor="middle" font-size="12" fill="var(--on-brand)">Switchgear barriers · motor wedges · transformer clamps</text></svg>
```

### 一句话
Glass cloth impregnated with epoxy and hot pressed in layers: high dielectric strength that also takes machining — the electrical board carrying both insulation and structure in switchgear and motors.

### 演示注解
Figure note: the section lines alternate glass cloth plies with epoxy — the rebar-in-concrete logic of a composite; the bottom row gives the four application classes.

### 正文分点
#### The Dual Post of Insulation and Structure
Insulating materials carry a familiar trade-off: ceramics and mica insulate well but are brittle and hard to machine; phenolic paper board is cheap and easy to machine but ordinary in strength and moisture resistance; bare glass cloth does not conduct, yet cannot be made into a dense board. Epoxy glass laminate compounds the two — the glass cloth takes tensile stress and bending load, the epoxy passes stress to the fibers and seals the voids. So the same board can serve as busbar support and phase barrier structural parts and still meet creepage and dielectric strength requirements. The motor slot wedge is typical: it sits in the core slot mouth holding the winding down, so it must take the clamping force and electromagnetic vibration and must not conduct — exactly the dual post it is qualified for.

#### The Engineering Meaning of Class F Heat Resistance
Electrical insulating materials are graded by heat class A, E, B, F, H and so on, and class F corresponds to a 155°C long-term service temperature. This is not a threshold at which the material fails at 155°C but a class assessed by life: running long term at that temperature, the material must still hold its specified mechanical and dielectric properties. Epoxy glass laminate usually lands in class F, covering the winding temperature rise of most small and medium motors and appliances; a class B (130°C) phenolic paper board is not enough in a motor with a high temperature rise. When choosing, match ambient temperature plus the self-heating rise to the class; running beyond the class accelerates resin ageing, dielectric properties fall first and delamination and cracking follow.

#### Blood Tie with FR-4
FR-4 and 3240-class electrical board are indeed kin: both are glass cloth impregnated with epoxy and hot pressed in plies, and the glass cloth specification, curing process and flame-retardant system are all shared. The difference is the duty definition: FR-4 faces printed circuits, demanding copper peel strength, a stable dielectric constant and thickness tolerance, and is assessed under the copper-clad laminate system; 3240 faces insulation structures, assessed on dielectric strength, moisture resistance and mechanical strength, with no need to optimise for etching and drilling. So FR-4 without copper is close to an electrical board in material terms, yet the selection rules and supply systems of the two cannot be swapped — one is priced as a circuit board, the other as an electrical material.

#### Choosing and Machining the Board
Selection starts from three things: thickness and sheet size (structural stiffness and creepage distance both ride on it), heat class (is F enough), and service environment (dry or damp, clean or contaminated, arcing or not). Boards are supplied in thickness classes, and machined parts carry tolerances and edge treatment on the drawing. Machinability is this material's strong point: sawing, edge milling, drilling and punching all work, with carbide drills and moderate feed, or the glass fibers fray and the hole edges delaminate. A machined part loses insulation resistance after taking up moisture, so damp hot service needs edge sealing or dipping; laminate also fears long ultraviolet exposure and arc erosion, and outdoor or switch arc-quenching locations need a dedicated tracking-resistant board.

### 使用场景
**什么时候用**

- Switchgear busbar supports and phase barriers
- Motor slot wedges, end bindings and transformer clamps
- Insulating structural parts that need machining into shape (drilled, milled slots, profiled barriers) — cut straight from board, no tooling needed
- Insulation pads and stays for dry-type transformers and reactors (within the class F rise)

**什么时候不用**

- Copper-clad circuitry — FR-4/copper-clad laminate
- Where arc tracking resistance must be very high — a dedicated tracking-resistant board
- High-frequency, low-loss sensitive duty — a PTFE-based or dedicated high-frequency laminate
- Bare parts exposed to long outdoor ultraviolet — the resin ages fast and needs extra protection

### 容易混淆
- vs **fr4**：same material, different post — FR-4 carries copper foil for a PCB, 3240 without copper serves insulation structure; the watershed is copper or no copper.
- vs **phenolic-laminate**：two generations of insulating board (bakelite board) — phenolic paper or cloth board is cheap but weak in hot damp, epoxy glass laminate is high in moisture and heat resistance; damp tropical sites and high-reliability duty choose epoxy.
- vs **ep**：the form gap between resin and board — epoxy resin can be cast and bonded, but a casting is brittle and cracks easily; a laminate is reinforced with glass cloth and is a band higher in strength and impact — casting against laminate as two forms.

### 选择题
Why does a high-voltage switchgear busbar support use epoxy glass laminate rather than phenolic paper board?
- A. Epoxy board is lighter
- B. Phenolic cannot be machined
- C. Condensation and high humidity inside the cabinet — phenolic paper board drops sharply in insulation resistance after taking up moisture, while the moisture resistance of epoxy glass laminate keeps the insulation margin valid in damp hot service
- D. Epoxy board is transparent

答案: C

解析: The hidden exam in electrical insulation selection is keeping insulation resistance in damp hot service — the moisture resistance of epoxy glass laminate is exactly the structural reason it replaces phenolic paper board.

### 接下来学什么
- [[fr4]] —— copper-clad sibling
- [[phenolic-laminate]] —— previous-generation insulation board
- [[ep]] —— the resin itself

### 来源
- GB/T 1303 series 《电气用热固性树脂工业硬质层压板》(general)
