## 1592. Tile Adhesive (C1/C2)

- id: `tile-adhesive`
- 主题: `t6`
- 分类: `c29`

### 是什么

Tile adhesive is a cement, graded sand and polymer additive (redispersible latex powder, cellulose ether, etc.) dry-mixed bonding mortar, ready for use after adding water — "the thin-bed method's dedicated food". It is not simply "cement with some glue water": the latex powder forms a flexible polymer film at the interface after the mortar loses water and hardens, upgrading mechanical interlocking to chemical bonding; the cellulose ether holds water and resists sliding, so facade tiles do not slide down. Products are graded by performance: C1 and C2 are the basic bond strength grades, T means anti-slip, E means extended open time, and S1 / S2 mean flexibility — when choosing an adhesive, first look at the tile's water absorption and size, then at the grade. The delivery form is bagged dry mix; on site only water is added, and no cement or sand should be added.

### 别名
Ceramic tile adhesive, dry-mixed tile adhesive, thin-bed mortar

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Tile adhesive schematic: left, thick-bed cement mortar 15-30 mm with red circles of hollowing; right, thin-bed 3-6 mm toothed trowel with full slurry and even bonding; latex powder forms a film several times stronger; C2T grade — choose by grade"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Tile adhesive: polymer-modified thin-bed</text><text x="200" y="38" text-anchor="middle" font-size="12" fill="var(--text-2)">Latex film: bond × several + deform; ether holds</text><rect x="24" y="50" width="150" height="12" fill="var(--bg-soft)" stroke="var(--border)"/><rect x="24" y="62" width="150" height="26" fill="var(--surface)" stroke="var(--border)"/><circle cx="70" cy="75" r="4" fill="var(--surface)" stroke="var(--red)"/><circle cx="120" cy="72" r="4" fill="var(--surface)" stroke="var(--red)"/><circle cx="150" cy="80" r="4" fill="var(--surface)" stroke="var(--red)"/><rect x="24" y="88" width="150" height="14" fill="var(--bg-soft)" stroke="var(--border)"/><text x="99" y="118" text-anchor="middle" font-size="12" fill="var(--orange)">Thick bed 15–30 mm, hollow</text><rect x="224" y="50" width="150" height="12" fill="var(--bg-soft)" stroke="var(--border)"/><path d="M224 70 L239 62 L254 70 L269 62 L284 70 L299 62 L314 70 L329 62 L344 70 L359 62 L374 70" fill="none" stroke="var(--brand)" stroke-width="2"/><line x1="224" y1="70" x2="374" y2="70" stroke="var(--brand)" stroke-width="2"/><rect x="224" y="70" width="150" height="14" fill="var(--bg-soft)" stroke="var(--border)"/><text x="299" y="118" text-anchor="middle" font-size="12" fill="var(--text-2)">Thin bed 3–6 mm, full slurry</text><text x="200" y="140" text-anchor="middle" font-size="12" fill="var(--text-2)">C1≥0.5 / C2≥1.0 MPa · T anti-slip · S1/S2 flex</text><text x="200" y="156" text-anchor="middle" font-size="12" fill="var(--text-3)">Glass tile / slab &lt;0.5%: bite fails, C2T + both sides</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Tiles bigger and heavier: full-bed thin is the rule</text></svg>
```

### 一句话
Cement + sand + redispersible latex powder, dry-mixed: the polymer film makes bond strength several times higher and absorbs deformation — thin-bed 3–6 mm full-slurry trowelling replaces thick bed, and glass-like rock slabs with near-zero water absorption can only be held by C2T polymer bonding.

### 演示注解
Figure note: the three red circles in the thick slurry layer on the left are hidden hollowing, and the teeth on the right are the comb pattern of full-slurry trowelling with even bonding and no cavities — thick and thin are two generations of tile-laying craft.

### 正文分点
#### "Polymer modification" is what separates it from cement mortar
Redispersible latex powder forms a flexible polymer film after the mortar hardens — bond strength several times higher than pure cement mortar, and able to accommodate the deformation difference between base and tile; cellulose ether holds water and resists sliding — "hold on + hang on + absorb deformation" in one.

The difference is not only in the recipe but in the way force is carried: cement mortar relies on slurry seeping into the tile back's micro-pores and forming mechanical anchoring after hardening, and the denser the tile the less it "bites"; tile adhesive relies on the polymer film forming chemical bonding between tile back and base, while the film itself is flexible and absorbs the small deformation difference. Anti-slip comes from the cellulose ether's water retention and thickening — the slurry does not sag, so the tile hangs on.

#### The C1/C2/T grading "order system"
C1 basic (≥0.5 MPa), C2 enhanced (≥1.0 MPa), plus T (anti-slip, facade tiles do not slide), plus E (extended open time), plus S1/S2 (flexibility, for large-slab deformation); glass tiles and large-size boards must use C2T or above — "choose the adhesive by grade" is the craft discipline.

This coding breaks "bond strength, anti-slip, open time, flexibility" into pickable properties instead of letting the site guess by experience. The selection logic is direct: indoor small tiles, C1 is enough; exterior walls, large boards and floor heating need C2 plus T; bases with large deformation or temperature difference add S1, S2. An insufficient grade cannot be made up by a thicker adhesive layer — the thicker the layer, the greater the shrinkage stress.

#### The industry logic of thin bed replacing thick bed
Traditional thick bed (cement mortar 15–30mm) relies on mechanical interlocking and has a high hollowing rate; thin bed (3–6mm full-slurry trowelling) bonds evenly, has few hollows and takes little space — tiles are getting bigger and heavier (rock slabs onto walls), and only polymer-modified thin bed can hold them.

The limit of thin bed is the base: the layer is thin, so flatness and strength must be achieved by the base first, otherwise hollows and falling off merely move from the adhesive layer to the base. The trowel comb pattern, the rubbing within open time, and the back-buttering of the tile decide the final bond — however high the material grade, poor craft wastes it. Base flatness is measured with a straightedge first; spots with large fall are levelled before laying.

#### Base and double-side trowelling
Half of thin-bed reliability is the adhesive, half is the base and the craft. The base must be solid, clean and flat: walls with sanding, hollowing or oil stains are treated first; high-absorption bases are dampened but no standing water. The adhesive is trowelled with a toothed trowel, notch depth chosen by tile size and base flatness, and the combs are drawn in one direction; when laying, the tile back is trowelled again with a thin layer (both sides), driving the air out — the key to preventing hollows and falling off in large boards and exterior wall tiles. Within open time the tile must be rubbed into place; once the adhesive skins over it cannot be laid — the most common failures on site are all skipping the double-side trowelling or forcing the tile past the open time.

### 使用场景
**什么时候用**

- Glass tiles, large boards, rock slabs onto walls — C2T1 or above, thin bed
- Exterior wall tiles, floor-heating floor tiles — deformation accommodation and durability
- Old wall renovation, thin levelling then tiling — thin bed takes little space and adds little load
- Kitchen and bathroom wet areas — waterproof first, then tile; polymer adhesive is compatible with the waterproof layer

**什么时候不用**

- High-absorption ceramic tile on interior walls — C1 or even cement mortar works
- Extra-heavy stone dry-hanging — switch to metal dry-hanging systems
- Old walls with insufficient strength or severe unevenness — repair and level first; do not make up with a thicker adhesive layer
- Long-term water immersion or high temperature (pools, flues) — choose the special model per product data

### 容易混淆
- vs **Mortar**：the divide between dedicated and general — ordinary cement mortar has low bond strength and no flexibility (mechanical interlocking only), tile adhesive is polymer-modified (chemical bonding + deformation accommodation); "tiling" has been handed over from mortar to tile adhesive.
- vs **JS Waterproof**：two cement-based polymer materials — the waterproof coating forms a film on the base, the tile adhesive bonds tile onto the waterproof film; "waterproof first, tile after" is the wet-area process, and the two are upstream and downstream, not competitors.
- vs **Tile Back Glue**：one is brushed on the tile back, the other trowelled on the wall — back glue is an interface agent that only strengthens the bond between tile back and adhesive, while tile adhesive is the bonding layer itself; back glue cannot replace tile adhesive, and the two are often used together.

### 选择题
For a large-size glass-like rock slab onto a wall, C2T tile adhesive with "both sides trowelled" is required. The core purpose is?
- A. To save material
- B. Whiter colour
- C. Faster construction
- D. The slab is heavy with near-zero water absorption — cement slurry cannot "bite" it, so polymer chemical bonding (C2) + anti-slip (T) + both-side full slurry to eliminate hollows is the only way, otherwise it falls off the wall

答案: D

解析: Glass tile / rock slab water absorption &lt;0.5% — the mechanical interlocking of traditional cement mortar fails; polymer-modified bonding + flexibility + anti-slip grade is the combination prepared for large boards in the "order system", and both-side trowelling ensures full slurry with no hollows — most falling-off accidents come from skipping these steps.

### 接下来学什么
- [[mortar]] —— the divide of ordinary mortar
- [[js-waterproof]] —— the upstream process of wet-area waterproofing

### 来源
- JC/T 547《Ceramic Wall and Floor Tile Adhesive》(C1/C2 grading system, general)
