## 482. Iron-Base PM Part

- id: `pm-iron`
- 主题: `t1`
- 分类: `c27`

### 是什么
Iron-base PM parts are structural parts made by pressing and sintering iron powder —— the answer to "one-shot forming, no machining" for oil-impregnated bearings and sintered gears: the porosity is both a lubricant reservoir and the soft spot, with density and properties classified by process. The process chain has four steps: powder mixing (iron powder plus alloying elements such as graphite and copper), pressing (compacted into a dense body in a die), sintering (1100°C class in a protective atmosphere, atomic diffusion between particles and neck growth joining them into one body), and post-treatment (sizing, oil impregnation, repressing and resintering, or infiltration). It excels at parts that are small to medium sized, complex in shape, and large in batch: the die cost is amortized once and the per-piece cost is far below machining; porosity then conveniently provides oil-impregnated self-lubrication and damping. Density and oil content are the two metrics the whole process chain lands on.

### 别名
PM parts, sintered iron-base parts, oil-impregnated bearings

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Iron-base PM schematic: oil-impregnated bearings and sintered gears"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">PM parts: sintered parts with built-in lubrication</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Iron powder pressed and sintered, porous and oil-filled</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Oil-impregnated bearings and sintered gears</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Industry standard</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Iron-base PM schematic: oil-impregnated bearings and sintered gears</text></svg>
```

### 一句话
Iron powder pressed and sintered —— the no-machining structural part that lets an oil-impregnated bearing "lubricate itself".

### 演示注解
Figure note: iron powder pressed and sintered, porosity holds oil.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Fe</b><small>Iron powder matrix</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="2"><b>Porosity</b><small>15-25% controllable</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="3"><b>Oil</b><small>Impregnated lubricant reservoir</small></div>
</div>
```

1. Fe：Atomized iron powder plus graphite and copper additions —— a pearlite matrix after sintering
2. Porosity：Interconnected pores —— the structural base of oil-impregnated self-lubrication
3. Oil：Impregnated storage —— the lubrication cycle of oozing while running and re-absorbing at rest

### 正文分点
#### Porosity Is a Double-Edged Sword
Porosity of 15%–25% is controllable —— a trade-off between oil-impregnated self-lubrication and strength: more porosity stores more oil and lowers strength, so the ratio is back-calculated from the service load.

Porosity is a "design variable" of PM rather than a defect: interconnected pores become an oil reservoir after impregnation, temperature rise while running lets the oil ooze out and it is re-absorbed at rest, so sliding bearings can go long stretches maintenance-free; porosity also absorbs vibration and noise, which benefits bushings and damping parts.

But it is also a stress concentrator: stress concentrates at the sharp corners of pore walls, fatigue cracks start from pores, and tensile strength, impact toughness and density are directly linked. So one process can make two kinds of parts —— oil-impregnated bearings deliberately keep porosity (they want lubrication), while gears and connecting rods seek high density (they want strength), and the trade-off in between is set by service conditions.

#### The Pressing and Sintering Flow
Iron powder mixed with graphite and copper powder —— cold pressed at 400–800 MPa into shape, then sintered at 1100°C class, where necks between particles shrink and connect them into one body.

Powder mixing is the starting point of the recipe: iron powder provides the matrix, graphite is the carbon source (forming pearlite after sintering, raising strength and wear resistance), copper powder forms a liquid phase during sintering, fills pores and promotes diffusion, and nickel or molybdenum can be added to improve hardenability.

Pressing happens in a die, and the pressure sets the green density (typically the 6.2–6.8 g/cm³ class), which in turn sets the shrinkage after sintering and the final dimensions —— so the compact dimensions must compensate for the sintering shrinkage. Sintering runs in a protective atmosphere (dissociated ammonia, nitrogen-hydrogen mixtures) at a temperature below the melting point, connecting particles by atomic diffusion.

#### Density and Property Classification
Repressing and resintering plus copper infiltration —— density is lifted to the 7.2 g/cm³ class, properties approach those of forged steel, and the strength lost to porosity is bought back.

Property classification follows density: ordinary sintered parts sit in the 6.2–6.8 g/cm³ class for low-load bushings and structural parts; repressing and resintering lifts density above 7.0 g/cm³, with clear gains in strength and fatigue; copper infiltration (copper liquid seeps into the interconnected pores during sintering) can reach the 7.2 g/cm³ class, close to the quenched-and-tempered level of medium carbon steel.

Beyond that come powder forging and hot isostatic pressing: the sintered blank is heated and forged into shape, porosity is essentially eliminated, density approaches the theoretical value, and properties match forged steel —— but the cost goes up as well. So "PM" is not one property level but a spectrum of density and cost.

#### What Shapes It Can and Cannot Make
The strengths and weaknesses of PM are both decided by "pressing": the die's upper and lower punches apply pressure along the axial direction, so the part must be able to eject axially.

What it can do: axial through features or step changes, gear tooth forms, multi-hole oil-impregnated structures, bushings with keyways and splines —— shape is formed in one shot, saving a great deal of machining. What it cannot do: side holes, transverse grooves, undercuts, external threads, which "cannot be pulled out" along the pressing direction; abrupt wall-thickness changes cause different compression ratios in different regions and uneven density, and after sintering, distortion and scattered properties.

So the design rule is "think of shape along the pressing direction": arrange functional features on the axis as far as possible, and leave machining allowance for subsequent cutting where necessary; for single pieces, very large parts or extreme shapes, the die cost cannot be amortized and one should go back to casting or machining.

### 使用场景
**什么时候用**

- Oil-impregnated sliding bearings and bushings
- Small and medium sintered gears and cams
- Filters and damping elements
- Oil-impregnated bearings for automotive oil pumps and appliance motors
- Low-load transmission gears and sprockets (one-shot forming, no machining)

**什么时候不用**

- High-load primary load-bearing parts —— porosity is a fatigue source
- Sealed-cavity parts —— interconnected pores leak; infiltrate to seal the pores or switch to casting
- Single pieces, small batches and very large parts —— the die cost cannot be amortized; machining or casting is more economical

### 容易混淆
- vs **dt4**：DT4 is a melted electromagnetic pure iron (dense soft magnetic), while PM parts are porous sintered parts (self-lubricating bearings) —— "dense melted" versus "porous sintered".
- vs **high-chrome-iron**：High-chromium cast iron is cast for wear resistance (large parts), while PM is sintered into shape (small parts, no machining, can hold oil) —— "casting" and "sintering", two routes.
- vs **powder forging parts**：Powder forging re-heats and forges the sintered blank into shape with porosity essentially eliminated (properties match forged steel), while sintered parts keep porosity (self-lubrication, low cost) —— "dense forging" and "porous sintering", two routes.

### 选择题
Why do oil-impregnated bearings "lubricate themselves"?
- A. PM parts are made by casting
- B. Powder parts are stronger than forged steel
- C. PM is iron powder pressing plus high-temperature sintering —— the pores can be impregnated with oil for self-lubrication
- D. Powder parts cannot contain graphite

答案: C

解析: Sintering leaves 15%–25% interconnected porosity —— after oil impregnation it becomes a lubricant reservoir; temperature rise while running lets the oil ooze out to lubricate, and it is re-absorbed at rest: the wear rate is an order of magnitude lower than in dense parts.

### 接下来学什么
- [[dt4]] —— DT4 comparison
- [[high-chrome-iron]] —— high-chromium cast iron comparison

### 来源
- Industry consensus (as of 2026-11)
