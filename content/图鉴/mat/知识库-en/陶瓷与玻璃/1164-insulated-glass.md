## 1164. Insulated Glass Unit (IGU)

- id: `insulated-glass`
- 主题: `t4`
- 分类: `c19`

### 是什么
An insulated glass unit is a cavity assembly of two (or more) panes + an aluminum spacer + desiccant + sealant — the standard fitting for an energy-saving building window that "insulates with a layer of air".
It is not a glass material but a component: glass panes, spacer frame, desiccant and sealant are assembled at the factory into a unit that can no longer be taken apart, then set into a window frame or curtain wall.
The key to understanding it is thermal engineering: glass itself conducts heat readily, and what actually works is the dry, still air in the middle, pinning down conduction and convection together; the glass's job is to lock the air in and carry the wind load.
The common specification is double glazing with one cavity; high-performance needs use triple glazing with two cavities, an argon fill or a Low-E pane; cavity thickness and sealing structure set its insulation ceiling and its service life.

### 别名
Double glazing / triple glazing two-cavity, insulated window glass, IGU

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Insulated glass diagram: two panes plus an aluminum spacer and desiccant trap a still air gap of a dozen-odd mm that suppresses convection; too thick a gap starts internal convection, a failed seal fogs the inside face for good, and the upgrade path stacks argon fill, Low-E and triple glazing"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Insulated glass: it insulates air, not glass</text><rect x="130" y="40" width="14" height="118" fill="var(--surface)" stroke="var(--border)"/><rect x="256" y="40" width="14" height="118" fill="var(--surface)" stroke="var(--border)"/><rect x="188" y="56" width="24" height="86" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="104" text-anchor="middle" font-size="12" fill="var(--text-3)">Spacer</text><text x="200" y="118" text-anchor="middle" font-size="12" fill="var(--text-3)">+desiccant</text><text x="200" y="34" text-anchor="middle" font-size="12" fill="var(--brand)">Still air gap (~a dozen mm)</text><text x="200" y="176" text-anchor="middle" font-size="12" fill="var(--text-2)">Too thick → convection; a dozen mm is the balance</text><text x="200" y="190" text-anchor="middle" font-size="12" fill="var(--orange)">Seal fails → inner fog, cannot wipe; double seal is key</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Whole-window U halved — argon, Low-E, triple glazing</text></svg>
```

### 一句话
Dry air conducts little and a cavity of a dozen-odd mm pins convection down as well — "what it insulates is the air, not the glass"; an aluminum spacer filled with desiccant and a double seal are the weak points, and upgrades stack argon fill, Low-E and triple glazing.

### 演示注解
Figure note: two vertical panes clamp the cavity, the narrow strip in the middle is the aluminum spacer filled with desiccant, and the orange line names seal failure, the commonest fault.

### 正文分点
#### The essence of insulation is a still air layer
Dry air conducts little — the cavity between two panes pins convection down as well (a dozen-odd mm is just right), and the whole-window U-value drops by about half; "what it insulates is the air, not the glass" is its first principle.
Each of the three heat paths has its counter: conduction is held down by the low conductivity of air, convection by a narrow cavity, radiation by a Low-E coating. Too thin a cavity means a short conduction path and limited insulation; too thick and the air inside begins to circulate, so convective transfer rises instead — a dozen-odd mm is that balance point.
So thicker glass is not warmer and a thicker cavity is not better; the ceiling of a single cavity is roughly fixed by that layer of air.

#### Spacer and seal are the weak point
The aluminum spacer is filled with desiccant to absorb moisture — once the seal fails, water vapor enters the cavity and the inside face fogs in a way that cannot be wiped off; the double seal (butyl + polysulfide/silicone) is the industry structure, and failures always start at the seal.
The two seals divide the work: the inner butyl layer has a very low water-vapor transmission rate and is the main moisture barrier; the outer polysulfide or silicone carries structural strength and weather resistance, bonding the two panes into one body that resists wind load and thermal movement.
Once the outer bead cracks and the inner layer ages, water vapor seeps into the cavity, the desiccant saturates, and the inner surface of the glass condenses — that fog sits inside the cavity, the user cannot wipe it, and the whole unit has to be replaced.
The dew point measures how good the seal is; dryness at assembly, bead thickness and coating continuity all have to be controlled in the factory.

#### The three-part upgrade path
Argon fill (lower conductivity), a Low-E coating (reflects infrared), triple glazing with two cavities (one more air layer) — energy performance stacks along these three; "IGU + Low-E" is the default combination for energy-saving windows.
The three do not pay back equally: Low-E suppresses radiative transfer most obviously and is usually the first step; argon fill lowers gas conduction a little further in an existing cavity, a limited gain at low cost; triple glazing pushes weight, profile and hardware requirements up together and is mostly used in severe cold regions or passive houses.
The order can follow climate zone: the south cares about shading, and a solar-control Low-E with a single cavity is enough; the north cares about insulation, so a high-transmission Low-E plus argon, and going colder still moves to triple glazing.
The common precondition is an effective seal — if the bead fails first, no expensive coating stack holds.

#### Cavity and fill gas
What goes into the cavity and how thick the cavity is are two parameters often confused. Air is the cheapest fill; argon conducts less but demands a better seal and a proper filling process, otherwise the argon leaks out over a few years and performance quietly falls back to the level of air.
Cavity thickness is set by the thermal design, and a dozen-odd mm is the common step; beyond a certain thickness convective transfer rises, the gain stops growing, and the whole window only gets thicker and heavier.
Practice also uses a warm-edge spacer instead of a plain aluminum one — aluminum conducts fast, forms a thermal bridge at the edge and condenses the glass edge in winter; a warm-edge spacer uses a lower-conductivity material for the frame and weakens that cold bridge.

### 使用场景
**什么时候用**

- Exterior windows of homes and public buildings, curtain wall glass (mandatory under energy codes)
- Exterior windows in cold and hot-summer-cold-winter zones — the main lever for whole-window heat transfer and condensation control
- Curtain walls of commercial buildings with heating or air conditioning and sensitivity to energy use

**什么时候不用**

- Interior partitions that do not need thermal separation — single glazing is enough
- Extreme cold with high performance needs — vacuum glass or triple glazing with more cavities
- Retrofit of old windows sensitive to weight — a double unit is heavier than a single pane, and the hardware has to be checked

### 容易混淆
- vs **Tempered Glass**：one is a safety process and the other an energy-saving structure — tempering governs strength, the IGU governs insulation, and the outer pane is often simply tempered glass assembled into the unit.
- vs **Low-E Glass**：the partner in a structural upgrade — Low-E is a coated functional pane that has to sit inside the IGU cavity to be both transparent and insulating; a coating without the cavity discounts the insulation.
- vs **Laminated Glass**：one is an insulating structure with air or gas in the middle, the other a safety structure with a PVB interlayer — lamination keeps shards from flying and resists intrusion, the IGU keeps heat in; real exterior windows often combine them as a laminated + insulating unit.

### 选择题
An IGU air layer has an optimum thickness (of the order of a dozen-odd mm) rather than being better the thicker it is — why?
- A. A very thick cavity starts internal convection — convective transfer carries heat away and cancels the low-conductivity gain
- B. Too thick looks bad
- C. Too thick breaks easily
- D. Too thick costs more

答案: A

解析: The enemy of gas insulation is convection — a thin cavity cannot start it, a thick one lets the gas circulate and transfer heat; a dozen-odd mm is the balance between suppressing convection and using low conductivity, a classic result of thermal design.

### 接下来学什么
- [[low-e-glass]] —— the partner coating
- [[vacuum-glass]] —— the more extreme insulating form

### 来源
- GB/T 11944《中空玻璃》
- Cavity thickness and the double-seal structure follow the common industry convention for insulating glass (as of 2026-10)
