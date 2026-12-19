## 1820. Graphite Heat Spreader Film

- id: `graphite-film`
- 主题: `t7`

### 是什么
Graphite heat spreader film is an artificially graphitized film with high in-plane thermal conductivity——a two-dimensional heat highway at 700–1950 W/(m·K), and the workhorse patch for heat spreading in phones and laptops. It belongs to the spreading layer of thermal-management materials: it does not press heat from the chip into a heatsink (that is the job of thermal interface materials); it spreads the chip's point heat source across the plane and hands it to a vapor chamber or the enclosure. The material itself is layered graphite crystal——fast heat transfer through C–C covalent bonds within a layer and slow transfer across the weak interlayer bonding, so in-plane and through-plane values differ by two orders of magnitude. Common delivery forms are rolls and die-cut pieces, thickness mostly in the 17–40μm class, with optional adhesive backing and carrier films, and composite forms bonded to copper foil or vapor chambers.

### 别名
Artificial graphite sheet, graphite heat spreader, thermal diffusion graphite film

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Graphite heat spreader film: a chip point source spreads laterally through the ultra-high in-plane conduction of the graphite film and is then handed vertically to a vapor chamber and enclosure; in-plane 700–1950 W/(m·K) against only 5–10 through-plane, with the PI carbonization route giving tens of microns, foldability, and the need for insulation when touching circuitry"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Graphite film: spread, then carry</text><rect x="14" y="32" width="372" height="96" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><rect x="90" y="44" width="44" height="20" rx="4" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="112" y="58" text-anchor="middle" font-size="12" fill="var(--on-brand)">Hot spot</text><rect x="70" y="72" width="280" height="14" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="210" y="68" text-anchor="middle" font-size="12" fill="var(--text-2)">Graphite (tens of μm)</text><line x1="142" y1="79" x2="186" y2="79" stroke="var(--brand)" stroke-width="2"/><polygon points="186,76 193,79 186,82" fill="var(--brand)"/><line x1="202" y1="79" x2="252" y2="79" stroke="var(--brand)" stroke-width="2"/><polygon points="252,76 259,79 252,82" fill="var(--brand)"/><line x1="262" y1="79" x2="316" y2="79" stroke="var(--brand)" stroke-width="2"/><polygon points="316,76 323,79 316,82" fill="var(--brand)"/><line x1="340" y1="86" x2="340" y2="106" stroke="var(--border)" stroke-width="1.5"/><polygon points="337,106 340,113 343,106" fill="var(--border)"/><text x="340" y="122" text-anchor="middle" font-size="12" fill="var(--text-3)">VC / shell</text><text x="168" y="122" text-anchor="middle" font-size="12" fill="var(--text-2)">Spread into a plane——lateral vs vertical</text><rect x="14" y="140" width="372" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="200" y="153" text-anchor="middle" font-size="12" fill="var(--text-2)">In-plane 700–1950 W/(m·K) (2–5x copper), through-plane 5–10</text><text x="200" y="168" text-anchor="middle" font-size="12" fill="var(--text-3)">Strong in-layer, weak between——anisotropy fits spreading</text><text x="200" y="184" text-anchor="middle" font-size="12" fill="var(--text-3)">PI 2500–3000℃, die-cut, foldable——insulating needed</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">A 2D heat highway——the phone cooling workhorse</text></svg>
```

### 一句话
Fast heat transfer through covalent bonds within the layers and poor transfer across layers——in-plane 700–1950 W/(m·K) against only 5–10 through-plane is exactly the anisotropy that spreads a chip's point source into a plane before a vapor chamber carries it away vertically; tens of microns thin, foldable and die-cuttable, and it must be insulated wherever it touches circuitry.

### 演示注解
Figure note: the brand-colored chip is the point heat source, the three brand-colored arrows inside the film are heat spreading sideways, and the downward arrow on the right hands it to the vapor chamber; the two groups of numbers in the bar are the anisotropy of fast in-plane and slow through-plane conduction.

### 正文分点
#### Anisotropy: very high in-plane, lower through-plane
Within a graphite layer, C–C covalent bonds conduct heat extremely fast (700–1950 W/(m·K) in-plane, 2–5 times copper), while the weak interlayer bonding conducts poorly (5–10 through-plane)——the same film differs by two orders of magnitude between directions, an intrinsic property of layered crystals rather than a process defect. Engineering makes full use of that anisotropy: the film sits above the chip, heat first spreads in-plane over dozens of times the area, the heat flux density drops, and then a vapor chamber and enclosure take over. The in-plane conductivity is an effective value that varies with graphitization degree, density and thickness, so selection follows supplier type data; the through-plane value is not worth relying on, and thermal interface material is still needed to fill the gap between chip and film. The difference from copper foil is not which conducts better but which direction it conducts in.

#### The artificial route: carbonizing polyimide
PI film is first carbonized in an inert atmosphere and then graphitized at high temperature——the current type class is 2500–3000℃, with controllable thickness (17–40μm) and uniform properties; this is the mainstream artificial graphite film route, where performance depends on graphitization degree and furnace temperature plus tension control are the barriers. Another route is natural graphite (expanded graphite rolled) film: cheaper raw material but slightly worse purity and batch consistency, and uniformity is exactly why phone makers choose artificial. Beyond that are composite routes: graphite film bonded to copper foil or a vapor chamber, using metal to add through-plane conduction and mechanical strength and graphite to add in-plane spreading——what one film cannot do is handed to a stack.

#### The practical form: thin, foldable, insulated
Tens of microns thick, die-cut into odd shapes, foldable and routable——this is what lets it fit between a phone mainboard and the screen: assembly gaps are often only a few tenths of a millimeter, and die cutting plus adhesive backing makes mounting as simple as applying a label. But graphite itself conducts electricity, and pressing it directly onto circuits or pads would short them, so the side facing circuitry must carry an insulating adhesive layer or cover film, with adhesive thickness and peel force controlled per spec class. The other side sticks to the heat source or enclosure with pressure-sensitive adhesive, and bubbles or edge lifting raise interface thermal resistance, so mounting pressure and surface cleanliness both matter. Where structural strength or grounding is needed, a graphite-plus-copper-foil composite is used instead.

### 使用场景
**什么时候用**

- Heat spreading between chip and screen in phones and tablets, and battery-to-back-cover conduction or insulation
- Space-constrained cooling in laptops and 5G modules
- Flattening local hot spots on automotive center-stack and domain-controller boards——tight space without a bulky vapor chamber
- Ultra-thin devices such as wearables and AR glasses——the film is thinner than the structural gap

**什么时候不用**

- Contact conduction between chip and heatsink——that is the job of TIM (thermal interface material)
- Vertical cooling of high-power devices——heat pipes and VC vapor chambers
- Bare mounting spots that need electrical insulation but cannot take a cover film——graphite conducts; solve insulation first, then talk cooling
- Locations needing soldered grounding or structural load bearing——graphite film cannot be soldered and withstands neither tension nor compression

### 容易混淆
- vs **tim**：two roles in thermal management——TIM fills the microscopic gaps between chip and heatsink (through-plane conduction) and graphite film spreads hot spots across the plane (lateral diffusion); vertical transfer and lateral spreading are two sections of the thermal chain.
- vs **graphene**：both are layered carbon——graphite film is multilayer graphite (dozens to hundreds of layers, engineered for volume production) and graphene is single-layer (a research frontier); what is stuck inside a phone is graphite, not graphene——marketing wording is not materials science.
- vs **copper foil heat spreader**：both do in-plane diffusion, but copper is isotropic, solderable, groundable and tear-resistant while its in-plane conductivity is only a fraction of graphite film and it weighs more; graphite film wins on light, thin and fast in-plane, loses on conducting electricity, brittleness and no soldering——choose metal when grounding or load bearing is needed.

### 选择题
Phone cooling often pairs graphite film with a vapor chamber. Which step does the graphite film handle?
- A. Carrying heat from the chip to the enclosure (vertical conduction)
- B. Shielding signals
- C. Increasing battery capacity
- D. Spreading a point heat source quickly across the plane and erasing local hot spots——ultra-high in-plane conductivity exists exactly for this, after which the vapor chamber or enclosure handles vertical cooling

答案: D

解析: In a phone the chip is a point heat source——direct vertical transfer concentrates the hot spot; the graphite film's high in-plane conductivity first spreads the heat into a plane, and then the vapor chamber and enclosure carry it away vertically——spread first, carry away later is the standard two-stage thermal design.

### 接下来学什么
- [[tim]] —— the division at the vertical conduction interface
- [[graphene]] —— the boundary with single-layer carbon materials

### 来源
- Artificial graphite heat spreader film is common industry knowledge (as of 2026-10)
