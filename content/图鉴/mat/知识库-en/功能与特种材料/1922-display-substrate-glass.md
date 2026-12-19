## 1922. Display Substrate Glass

- id: `display-substrate-glass`
- 主题: `t7`

### 是什么
Display substrate glass is an alkali-free aluminosilicate glass — “no alkali metals allowed in the glass”: the carrier for TFT arrays, a precision glass with both thermal expansion and sodium ions under tight control. It is the “foundation” of a display panel: the array process coats, photolithographs, and etches layer upon layer on the glass surface to build millions of transistors, so the glass's flatness, thermal expansion, and cleanliness directly decide whether pixels can align. The formulation is based on silicon dioxide, aluminum oxide, and boron oxide, with alkali metal content pressed to the ppm level — not for cost but for electronic reasons: sodium ions migrate into the semiconductor layer under electric field and high temperature and bias transistor characteristics. Forming uses the overflow downdraw method, in which molten glass overflows both sides of a trough and fuses into a sheet at the root; neither large face ever touches a solid mold, so the pristine surface is smooth enough to skip polishing. Common thicknesses are in the 0.4~0.7 mm class, and sizes follow the generation line — larger is cheaper per panel.

### 别名
TFT glass, alkali-free glass, substrate glass

### 图解

```html

<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Display substrate glass diagram: alkali-free aluminosilicate carrying the TFT array"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Substrate glass: the alkali-free carrier</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">The TFT array grows on the glass surface</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Alkali ion migration ruins the transistors</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Alkali-free aluminosilicate · overflow forming</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry common position (as of 2026-10)</text></svg>

```

### 一句话
The carrier for TFT arrays, a precision glass with both thermal expansion and sodium ions under tight control.

### 演示注解
Figure note: the TFT array grows on the glass surface.

### 正文分点
#### The electronics reason for zero alkali
Na⁺ migration causes TFT characteristic drift and screen defects — pressing alkali content to the ppm level is a survival floor that cannot be conceded. The mechanism is not complicated: the TFT semiconductor layer (amorphous silicon early on, oxide semiconductors now) is extremely sensitive to trace impurities; sodium and potassium in the glass migrate toward the interface under coating high temperature and gate field, shifting the threshold voltage and showing up as image sticking, uneven brightness, or even dead pixels. Substrate glass therefore adds no alkali metals by formulation, and raw materials and processes must both guard against introduction; ordinary soda-lime glass is cheap with a low softening point but has high alkali content and can only serve architecture and daily use, never a TFT line. The industry calls this family “alkali-free”, but the actual control target is not absolute zero — it is a very low ppm-level limit, checked against the composition report batch by batch, and it is a must-check item in procurement.

#### The pristine surface from the overflow downdraw
The overflow downdraw method forms the sheet without either glass surface ever touching a solid mold, so the pristine surface can be coated directly and polishing is skipped. Molten glass overflows both sides of a heat-resistant trough, the two streams fuse at the trough bottom, and the sheet is drawn downward with thickness set by draw speed and flow. Both large faces are “free surfaces” during forming, so roughness and flatness are good by nature; compared with the float process (glass floating on molten tin) and the slot downdraw, the overflow method gives surface quality better suited to display grade, though sheet width is limited by trough length, so very large sizes need generation-line scale equipment. After forming the sheet is annealed to relieve internal stress, cut, edge-ground, cleaned, and inspected; scratches, bubbles, and stones all get amplified into defects in later coating and photolithography, so appearance is graded by class.

#### Thermal expansion and pixel alignment
The coefficient of thermal expansion must match the temperature of every process precisely — after high-temperature steps the pixels must not shift and layer-to-layer overlay must not drift. The array process coats, photolithographs, and etches repeatedly, each step heating and cooling; if the glass's expansion differs too much from the film materials, dimensions change on cooling and micrometer-level overlay accuracy is lost at once. Display substrate glass holds its expansion at the few ppm/K level and raises the strain point so the glass can survive coating temperatures without softening or deforming — glass dimensions stay predictable after many steps. Dimensional stability also depends on the glass's thermal history: the same formulation annealed differently shrinks differently, so high-generation and LTPS lines set separate requirements on thermal shrinkage, and the grade must be chosen against the line's process when purchasing.

#### Thickness, size, and generation lines
Thickness is the first selection tier: flat-panel displays commonly use 0.4~0.7 mm, while thin and flexible routes go toward 0.1~0.3 mm; thinner is harder to make, and larger is harder to keep flat. Size is tied to the generation line: the generation number roughly corresponds to a substrate size class, and higher generations can cut large TV panels — the more panels from one large sheet, the lower the cost per panel, which is the fundamental reason panel makers compete on generation lines. As glass gets larger, handling, cleaning, and coating equipment must scale with it, and sag and warp under its own weight get harder to control. For the user, selecting substrate glass means checking thickness, size class, thermal shrinkage, and appearance grade together; for the material maker, stably producing large, low-defect sheets is the real capability.

### 使用场景
**什么时候用**

- TFT-LCD array substrates
- OLED carrier plates
- Glass-based packaging carrier boards
- Large TV and monitor panels (the higher the generation, the more panels cut from one sheet)
- Small and medium panels on LTPS and oxide backplanes (tighter thermal shrinkage and flatness requirements)

**什么时候不用**

- Architecture and vehicle windows — flatness and alkali requirements are completely different
- Small special cases needing extremely low expansion or very high heat resistance — quartz glass fits better, but it is expensive and small
- Flexible rollable form factors — rigid substrate glass cannot bend; switch to UTG or polymer substrates

### 容易混淆
- vs **pv-glass**：PV glass must transmit light and weather the outdoors as a module cover, substrate glass must be flat and alkali-free as a TFT carrier — one sits outside the cell, the other inside the pixel.
- vs **cover-glass**：substrate glass carries circuitry inside the screen, cover glass takes scratches and drops outside — an inside/outside division.
- vs **quartz-glass**：quartz glass is purer, more heat resistant, and lower in expansion, but hard to melt, small in size, and expensive, mostly used in optics and semiconductors; display substrate glass is the “large size, mass-producible” compromise, holding cost down through formulation and overflow forming.

### 选择题
Why must substrate glass be “alkali-free”?
- A. Alkali yellows the glass and hurts light transmission
- B. Alkali makes the glass brittle and easy to break
- C. Alkali metal ions migrate under electric field and contaminate the TFT layer, causing characteristic drift
- D. Alkali raises the refractive index and distorts the image

答案: C

解析: Alkali metal ions (Na⁺/K⁺) migrate under electric field — they contaminate the TFT semiconductor layer and cause threshold voltage drift; the alkali-free formulation presses alkali content to the ppm level.

### 接下来学什么
- [[pv-glass]] —— PV glass comparison
- [[cover-glass]] —— cover glass comparison

### 来源
- Industry common position (as of 2026-10)