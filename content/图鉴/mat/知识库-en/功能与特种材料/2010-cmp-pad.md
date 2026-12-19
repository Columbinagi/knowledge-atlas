## 2010. CMP Polishing Pad

- id: `cmp-pad`
- 主题: `t7`

### 是什么
The CMP polishing pad is the polyurethane microporous pad that carries the mechanical friction in wafer chemical mechanical planarization (CMP) —— the slurry does the softening and the pad does the levelling, and neither works without the other. CMP is the step in advanced processes that grinds the wafer surface to global flatness: every wiring layer must be levelled before lithography can continue, and the pad acts as the mechanical hand at this step, holding the slurry in its microvoids and delivering it to the wafer surface, then grinding the softened material away evenly. It is a disc with microvoids and grooves, whose hardness, compressibility and surface texture are design variables customized for planarization, classed by hardness into hard and soft pads. It is a consumable replaced at high frequency, with life managed by the pad-conditioning cycle.

### 别名
Polishing pad, polyurethane polishing pad, CMP grinding pad

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="CMP polishing pad: microvoid structure, grooves and pressure cycles"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">CMP pad: the mechanical hand of planarization</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Polyurethane voids carry slurry</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Pore rate and grooves set uniformity</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Chemical softening + mechanical removal</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Standard consumable for global planarization</text></svg>
```

### 一句话
A polyurethane microporous polishing pad, the mechanical carrier of wafer planarization.

### 演示注解
Figure note: polyurethane microvoids hold the slurry.

### 正文分点

#### The two roles in CMP
The chemistry in the slurry first softens the easy-to-grind layer on the wafer surface (oxidation, complexing, dissolution), and the pad under pressure and rotation grinds the softened layer away —— chemical softening makes mechanical removal gentle, which is the very meaning of chemical mechanical planarization. The division of labour is clear: without chemistry, pure mechanical abrasion scratches and damages the underlying layer; without mechanics, the reaction products are not removed and the rate is far too slow. The pad carries the pressure transfer and the friction work: it spreads the down force evenly over every point of the wafer and at the same time brushes the slurry into the pattern gaps. This is also where CMP is hard —— the removal rate must be uniform across the whole wafer, with no fast-slow difference between edge and centre, between dense and sparse pattern zones.

#### Microvoid structure is the core design
The surface microvoids hold, deliver and take in the slurry: a low open-pore rate makes the liquid film uneven and the removal rate wobble, while too high a rate leaves the pad surface with insufficient support —— the void parameters must be tuned to the film layer type and the process window. The voids are made by the polyurethane foaming process, and pore diameter, open-pore rate and pore wall strength constrain each other: fine dense pores hold liquid well but give little room for debris and clog easily; large pores deliver liquid freely but cut contact area and support. The surface also has two design classes, porous and grooved: pores handle the micro liquid supply and grooves handle the macro flow and debris removal, and the pairing of the two sets the within-wafer uniformity. The polishing pad is therefore not one soft sheet but a designed fluid and mechanical structure.

#### Compression recovery and grooves
The pad must spring back after each pressure cycle (compression recovery), otherwise planarization performance drifts with time; the surface grooves distribute the slurry along paths, and hard pad with fine grooves, soft pad with coarse grooves is the usual pairing. A pressure cycle is the wafer being pressed down and lifted again as it rotates on the pad: if the pad does not spring back enough after being pressed down, the actual contact pressure and removal rate change cycle after cycle, and within-wafer uniformity degrades with them. The groove direction (concentric circles, mesh, spiral), width and depth also affect liquid flow and debris removal —— too narrow a groove clogs, too wide cuts the effective contact area. Hardness and compressibility are therefore a pair of parameters to balance.

#### Conditioning and life
The pad surface gets glazed by debris and the removal rate decays, so a diamond conditioning disc periodically refreshes the pad face —— conditioning cycles and life management of the pad are the daily routine of line stability. Conditioning at once removes the debris and slurry residue blocking the voids and re-roughens the pad surface so the voids show again and win back their liquid-holding ability; too light conditioning dulls the surface and the rate drops fast, too heavy consumes the pad faster and shortens life. Lines usually build a life model on use time and conditioning count, together with rate monitoring, to decide the replacement point. Pad, slurry and conditioning disc are three continuously consumed items, which is also why consumables take a high share of the CMP cost structure.

#### Choosing hard or soft pad
By body hardness and structure the polishing pad splits into hard and soft classes: the hard pad holds its shape well and can maintain the wafer's global flatness, suited to interlayer dielectric and shallow trench isolation planarization; the soft pad conforms well and suits metal layers and easily scratched surfaces, but holds shape weakly and leans more on the underlayer for planarization efficiency. Lines often use a stacked scheme: an upper soft pad conforming to the wafer and a lower hard pad providing support, balancing uniformity and efficiency. Selection looks at film layer type, pattern density and process window —— there is no universally best pad, only a pad matched to the process, and the process document is the authority.

### 使用场景
**什么时候用**

- Global wafer planarization (interlayer levelling of multi-layer wiring)
- Removal of metal layers (copper, tungsten) and shallow trench isolation
- Thinning polish of advanced packaging and power device wafers
- Layer planarization of advanced packaging and three-dimensional integration —— redistribution layers and dielectric layers alike must be levelled layer by layer

**什么时候不用**

- General optical cold working polish (that is the occasion of pitch or polyester polishing laps, and the working conditions are completely different)
- Use as a general pad material (the CMP pad is customized for the wafer process and means nothing outside the rotating, pressurized regime)
- Pure mechanical grinding or deburring —— without the chemical softening partner the advantage of the CMP pad does not hold, and a grinding wheel or belt suits better

### 容易混淆
- vs **cmp-slurry**：The slurry (1970) is the chemical side (softening and complexing the surface), the pad is the mechanical side (carrying pressure and friction) —— chemical softening plus mechanical removal together make CMP, and either alone does not hold.
- vs **pur**：Polyurethane (552) is the general material family, while this card is its highly engineered form —— microvoid structure, open-pore rate and compression modulus are design variables customized for planarization.
- vs **grinding-wheel**：The grinding wheel is a rigid abrasive tool with abrasive grits bonded in a binder, cutting for form and stock removal; the CMP pad is an elastic carrier surface, with the abrasive loose in the slurry, cutting for nanometre-level surface flatness —— one cuts material off, the other rubs it flat.

### 选择题
What role do the surface microvoids of the polishing pad play in CMP?
- A. The microvoids store and deliver slurry to the wafer surface and hold debris —— the open-pore rate and pore size distribution directly set removal rate uniformity
- B. The microvoids keep the pad from melting at high rotation speed
- C. The microvoids are only a weight-saving design
- D. The microvoids increase friction and grind the wafer faster

答案: A

解析: The slurry must be carried to every point of the wafer by the pad's microvoids, and the debris needs somewhere to stay temporarily, otherwise the surface is scratched —— the open-pore rate and pore size distribution of the voids therefore directly set the removal rate and within-wafer uniformity; the polyurethane body only provides elastic support and pressure transfer.

### 接下来学什么
- [[cmp-slurry]] —— the chemical partner —— polishing slurry
- [[pur]] —— the polyurethane material family —— general comparison

### 来源
- Industry consensus (as of 2026-11)
