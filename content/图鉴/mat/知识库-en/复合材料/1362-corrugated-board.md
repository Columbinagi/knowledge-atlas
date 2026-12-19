## 1362. Corrugated Board

- id: `corrugated-board`
- 主题: `t5`
- 分类: `c21`

### 是什么
Corrugated board is a sandwich of a fluted medium glued between two liners — "an I-beam made of paper", the absolute mainstay of global logistics packaging and a super-scale sandwich composite. Its structural logic matches a steel beam: the two liners sit farthest from the neutral axis and take bending tension and compression, while the fluted medium holds them apart and takes shear, buying a remarkable section moment of inertia from very little paper. Flute profile (A/B/C/E/F) sets flute height and count, mapping to cushioning, printability and compression strength; the number of walls (single, double, triple) sets the load class. The board fears water and long-term compression, and its battlefield is one-time transport packaging, not long-term load-bearing structure. Ordering picks flute and wall count by contents weight and stacking tiers.

### 别名
Corrugated fiberboard, fluted board, corrugated carton board

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Corrugated board schematic: a fluted medium stands between two liners like upright I-beams; with flutes upright the box carries stacking load, laid flat it crushes, so flute direction is the first variable of box compression strength, and the recycling loop is the most mature"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Corrugated board: paper I-beam</text><rect x="30" y="44" width="180" height="10" fill="var(--surface)" stroke="var(--border)"/><path d="M30 82 q11 -28 22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0" fill="none" stroke="var(--brand)" stroke-width="1.5"/><rect x="30" y="110" width="180" height="10" fill="var(--surface)" stroke="var(--border)"/><text x="220" y="54" font-size="12" fill="var(--text-3)">Liner</text><text x="220" y="86" font-size="12" fill="var(--text-3)">Flute</text><text x="220" y="118" font-size="12" fill="var(--text-3)">Liner</text><text x="312" y="40" text-anchor="middle" font-size="12" fill="var(--text-2)">Flute = variable one</text><path d="M300 52 q-14 8 0 16 t0 16 t0 16" fill="none" stroke="var(--brand)" stroke-width="1.5"/><text x="318" y="86" font-size="12" fill="var(--brand)">Upright: ok</text><path d="M268 128 q14 -10 28 0 t28 0" fill="none" stroke="var(--border)" stroke-width="1.5"/><text x="318" y="132" font-size="12" fill="var(--orange)">Fallen: flat</text><text x="312" y="158" text-anchor="middle" font-size="12" fill="var(--text-3)">Recycling loop mature</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Flute type = spec language</text></svg>
```

### 一句话
The fluted medium turns flat paper into countless upright "I-beams": with flutes upright the edge compression strength is highest, and laid flat the box crushes — flute direction and flute profile are the first variable of box compression, more important than paper grammage.

### 演示注解
Figure note: at left the cut-away shows two liners sandwiching a brand-colored wave medium; at right two small icons contrast flutes upright against flutes laid flat.

### 正文分点
#### Structural wisdom of the flute as an I-beam
The fluted medium turns the paper's flat inertia into section inertia — bending stiffness rises several times while weight grows only a little; flute profile (A/B/C/E/F) sets flute height and density: A flute is thick and cushions well, B flute is thin and prints well, BC or EB double wall balances both — "flute profile is the spec language".

Flat board bends at the slightest compression, because bending capacity depends on the section moment of inertia and thin paper has very little; corrugating presses the medium into waves and glues it to the liners, in effect standing a row of webs between two liners, so section depth grows from paper thickness to board thickness and inertia grows with the square of depth.

So flute profile is not just thick or thin: flute height sets the cushioning stroke, flute take-up sets medium consumption per unit area, and the two together fix price and performance class.

#### Directionality is the structural truth of board
Bending and edge compression strength along the flute direction are far above the cross direction — a box's flutes must align with the stacking load direction; the ring crush test of the raw paper plus flute profile plus wall count decide burst and edge crush — box compression value is a calculable engineering quantity.

Along the flutes the medium is a row of continuous beams; across them the beams lie down and resist almost nothing. Stacking pressure travels vertically through the box, and with flutes upright the beams stand and bend, so compression value can climb.

The calculation path is clear too: ring crush sets the paper's base, flute profile and wall count give the geometric contribution, then box shape, hand holes and printing discount it. Flute direction is easier to overlook than grammage yet is often the direct cause of a crushed box.

#### The closed-loop champion of recycling
Corrugated board has a high recovery rate and its recycled pulp runs through several generations — the most mature packaging material in the fiber recycling chain; the short fibers lost each cycle cut strength, compensated by furnish ratio and chemical aids.

Old boxes are collected, baled, hauled to the mill, repulped, cleaned and made into new medium and liner. Each cycle shortens the fiber a little and the sheet comes out weaker, so recycled pulp is blended with virgin pulp at a set ratio.

The loop's boundary is contamination: boxes soaked with oil, wax or water-repellent coatings spoil recycled pulp quality — "recyclable" is conditional on sorting and cleaning.

#### Moisture and strength decay
Board strength is extremely sensitive to moisture content: when fiber takes up water, hydrogen bonds are occupied by water molecules and stiffness and ring crush both fall. A damp box is rarely "broken" but "soft" — it slowly collapses under stacking.

So wet environments need separate treatment: higher sizing for moisture-resistant board, surface film or a water-repellent coating, or simply switching the packaging design to plastic returnable crates; in cold chain, fresh produce and sea freight this often matters more than choosing a flute.

The other side is time: long-term stacking creeps, so the design compression value must carry a safety factor, and warehouse stack height and storage duration are taken as the worst case.

### 使用场景
**什么时候用**

- Transport packaging, e-commerce cartons, fresh produce totes — high volume, low cost, printable
- Furniture inner packing, dividers, pallet replacement (heavy-duty corrugated)
- Cold chain and fresh produce handling — needs moisture-resistant board or film; ordinary corrugated cannot take condensation

**什么时候不用**

- Storage in high humidity — moisture flattens flutes, so moisture-proof treatment or plastic crates
- High-end gift box display faces — white card or grey board has better texture
- Long-term outdoor or damp warehousing — fiber strength decays after moisture uptake, and plastic returnable crates are steadier

### 容易混淆
- vs **honeycomb**：The sandwich "wave versus cell" — honeycomb core is more isotropic and stiffer (heavy pallets, aerospace sandwich), corrugated core is cheap and high-speed mass producible (consumer packaging); the two extremes of performance ceiling and cost floor.
- vs **particleboard**：The line between paper and wood furniture board — particleboard bears load as cabinet body, corrugated board serves packaging and light furniture inner packing; heavy-duty corrugated furniture is a cheap quick-assembly special case, not the mainstream.
- vs **paper-honeycomb**：Both are paper-based sandwich, with different core form — corrugated core is a continuous wave, strong along the flute and weak across it, winning on high-speed production and cost; paper honeycomb core is a hexagonal upright core, more even in all directions, winning on heavy load and light weight.

### 选择题
Stacked cartons require the "flute direction" to align with the load direction; what is the structural principle?
- A. A traditional habit of carton plants
- B. The fluted medium makes the section moment of inertia along the flute far larger than across it — stacking pressure travels vertically through the box, and with flutes upright the edge compression strength is highest, so the box can hold the stack
- C. Printing needs it
- D. Moisture protection requires it

答案: B

解析: Sandwich stiffness comes from the geometry of the core — corrugating turns the medium into countless upright I-beams; laid flat, those "beams" lie down and stiffness collapses, so the stack crushes the box; flute direction is the first variable of box compression performance, more important than paper grammage.

### 接下来学什么
- [[honeycomb]] —— the contrast of honeycomb sandwich
- [[particleboard]] —— the boundary of wood-based board

### 来源
- GB/T 6544 and other corrugated board standard systems (general)
