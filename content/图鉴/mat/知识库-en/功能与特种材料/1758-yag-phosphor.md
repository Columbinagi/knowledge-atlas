## 1758. YAG:Ce Phosphor

- id: `yag-phosphor`
- 主题: `t7`

### 是什么
YAG:Ce is a cerium-activated yttrium aluminum garnet phosphor - a blue chip excites yellow light, which mixes with the remaining blue into white, the core recipe of the lighting revolution in which blue LED plus yellow phosphor gives white light. Its host is yttrium aluminum garnet, doped with a little cerium as the luminescent center: cerium absorbs blue light and makes a transition, emitting broadband yellow at lower energy. This down-conversion of absorbing short wavelengths and emitting long ones turns an InGaN chip that can only emit blue into a white light source. Industrially it is the phosphor used in the largest volume in white LED packages, in the forms of powder and sintered ceramic plate; evaluation looks at excitation and emission spectra, conversion efficiency, color coordinates, and resistance to thermal quenching and to light decay - brighter is not better, what matters is whether the white it mixes meets the requirement.

### 别名
Cerium-doped yttrium aluminum garnet, LED yellow phosphor

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="YAG:Ce phosphor: part of the blue from the LED chip passes through the phosphor layer and part is absorbed by cerium ions and converted to yellow, so blue and yellow mix into white; coating weight sets colour temperature and rendering, red powder adds the red end, and resistance to thermal quenching and light decay are the thresholds"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">YAG:Ce: blue plus yellow is white</text><rect x="90" y="126" width="220" height="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><rect x="180" y="108" width="40" height="18" fill="var(--brand)"/><text x="166" y="122" text-anchor="end" font-size="12" fill="var(--text-2)">Blue LED chip</text><rect x="120" y="94" width="160" height="14" fill="var(--orange)"/><text x="288" y="103" text-anchor="start" font-size="12" fill="var(--orange)">YAG:Ce phosphor</text><line x1="190" y1="106" x2="190" y2="64" stroke="var(--brand)" stroke-width="1.5"/><line x1="210" y1="106" x2="210" y2="64" stroke="var(--brand)" stroke-width="1.5"/><polygon points="186,66 194,66 190,58" fill="var(--brand)"/><polygon points="206,66 214,66 210,58" fill="var(--brand)"/><line x1="140" y1="94" x2="122" y2="62" stroke="var(--orange)" stroke-width="1.5"/><line x1="260" y1="94" x2="278" y2="62" stroke="var(--orange)" stroke-width="1.5"/><text x="110" y="66" text-anchor="end" font-size="12" fill="var(--orange)">Yellow light</text><text x="332" y="80" text-anchor="middle" font-size="12" fill="var(--text-2)">White = blue + yellow</text><rect x="150" y="150" width="22" height="14" fill="var(--brand)"/><text x="180" y="162" text-anchor="middle" font-size="12" fill="var(--text-2)">+</text><rect x="190" y="150" width="22" height="14" fill="var(--orange)"/><text x="220" y="162" text-anchor="middle" font-size="12" fill="var(--text-2)">=</text><rect x="230" y="150" width="22" height="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="264" y="162" text-anchor="start" font-size="12" fill="var(--text-3)">Mixed in the material</text><text x="200" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">Coating sets CCT and CRI: red powder adds red</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">One powder rewrote lighting: blue plus yellow</text></svg>
```

### 一句话
An InGaN chip only emits blue - the YAG:Ce in the package absorbs part of that blue and emits broadband yellow at lower energy, and the remaining blue mixes with the yellow in the material to form white; coating weight sets CCT and CRI, red phosphor adds the red end for a full spectrum, and resistance to thermal quenching and light decay are the industrial thresholds.

### 演示注解
Figure note: in the cross-section the blue arrow runs straight up through the phosphor layer while the orange diagonal arrow is the yellow coming out of the powder, and the row at the right gives the mixing equation; the three color blocks below replay blue plus yellow equals white.

### 正文分点
#### One powder rewrote lighting history
The industrial key behind the 2014 Nobel Prize - an InGaN blue chip coated with YAG:Ce: part of the blue is absorbed by cerium ions and the transition emits broadband yellow, and blue mixed with yellow is white. The route is simple by design: one chip, one powder and one coating step give white light, without the three light sources and three current channels of RGB three-chip mixing; the absorption band of cerium also falls right in the blue, so conversion loss is controllable. Without it, white LEDs would still be taking the long way round - either trichromatic mixing or UV excitation, both of which lose on cost and efficacy. One powder rewrote lighting history says exactly this: the easiest white route carried the LED from indicator lamps into every household.

#### CCT and CRI are tuned by the powder
The excitation spectrum of the powder, its particle size and the coating weight set the warmth and the color rendering index of the white light - thick coating eats more blue and raises the yellow share, giving a lower, warmer CCT; thin coating runs cool and blue. Poor rendering was the early criticism of YAG white light: the yellow band is broad but the red end is still weak, so red objects do not show; adding red powder (a nitride red) fills the red end, and the full spectrum comes from there. Color tuning is daily work in packaging plants: from one batch of powder a small change in ratio and coating weight produces another CCT bin, so batch consistency matters more than any single-batch figure - lighting products are sold by CCT bin, and that rests on this powder plus coating formulation management.

#### Heat and light resistance is the industrial threshold
Chips run at over a hundred degrees Celsius and take blue radiation for years, so the phosphor must resist thermal quenching and light decay. Thermal quenching is the loss of emission efficiency as temperature rises: host and doping design decide how fast it falls, and power devices pay for this item most. Light decay is efficiency loss under long blue bombardment and depends on crystal integrity and surface treatment. The ceramic phosphor plate (the powder sintered into ceramic) came about for exactly this, and power devices use its tough version - a ceramic sheet conducts heat well, withstands blue bombardment and can be made thin and even, suiting high power density sources. Powder and ceramic plate are two product forms of one material; which to choose depends on power and packaging process.

#### From powder to lamp: the packaging process
Phosphor never stands alone in a package: it is mixed into a slurry with silicone or a glass carrier, dispensed into the lead frame or coated on the chip and then cured. Three process parameters decide the result: the powder-to-silicone ratio (more powder means more yellow and a lower CCT, but too thick a slurry dispenses poorly), coating thickness and its uniformity (uneven coating shows as color blotches on the lamp), and the cure and bake profile (which affects light transmission and aging of the silicone). White LED CCT binning is essentially the combined management of powder batch and coating weight. The ceramic plate takes another route: the powder is sintered into dense ceramic, sliced and bonded to the chip, which skips dispensing and buys better conduction and consistency at the cost of less freedom in shape and CCT adjustment than dispensing.

### 使用场景
**什么时候用**

- White LED packaging (lighting, backlight), vehicle lamps and display light sources, ceramic phosphor plates
- White light sources for general and commercial lighting - the route with the best balance of cost, efficacy and rendering

**什么时候不用**

- Where pure single-color light is needed - phosphor is broadband, so laser display and narrow-band needs take other routes
- Where there is no blue excitation source - the powder does not emit by itself
- Narrow-band single-color needs (laser display, spectrometers) - phosphor is broadband and cannot be filtered to a pure color

### 容易混淆
- vs **fluorescent lamp phosphor**：The excitation source differs - fluorescent lamps are excited by mercury vapor UV, LED phosphors by a blue chip; the boundary between the UV era and the blue era.
- vs **quantum dot materials**：Both are light conversion - quantum dots have narrow FWHM and a wide gamut but are still catching up on stability and cost; YAG:Ce is the tough, cheap veteran.
- vs **nitride red phosphor**：A partner, not a rival - YAG:Ce gives yellow and the red powder fills the red end, and the two are often blended to a spectral target; using red powder alone brings its own excitation efficiency and stability account.

### 选择题
Where does the white of a white LED come from?
- A. Part of the blue from the chip is absorbed by YAG:Ce and converted to yellow, and blue mixed with yellow forms white
- B. The chip emits white directly
- C. Three chips are mixed
- D. The phosphor carries white of its own

答案: A

解析: An InGaN chip only emits blue - the cerium-doped garnet in the package absorbs part of it and emits yellow at lower energy, and the remaining blue mixes with the yellow into white; blue plus yellow equals white is mixing at the material level.

### 接下来学什么
- [[nd-yag]] —— the laser sibling of the same doped YAG
- [[oled-material]] —— the contrast with the emissive route

### 来源
- GB/T 23595 series 《LED用稀土荧光粉试验方法》 (test methods for rare earth phosphors for LEDs, general)
- Blue-excited white light mechanisms are common LED packaging practice (as of 2026-10)