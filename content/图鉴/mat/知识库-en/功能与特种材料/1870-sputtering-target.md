## 1870. Sputtering Target

- id: `sputtering-target`
- 主题: `t7`

### 是什么

Sputtering target is the source material in physical vapor deposition (PVD): a high-purity metal or ceramic is made into a plate or a cylinder and loaded into a vacuum chamber, argon ions under an electric field bombard the target face and knock atoms off the surface, and the atoms cross the plasma and deposit on the substrate as a film. It is a consumable — the film grows layer by layer onto the wafer or the glass and the target is eaten layer by layer, which is why it is called the ink cartridge of thin films. Its place in the material family is unusual: it is not a structural material but the source that decides a film's composition, purity and uniformity, with purity often taken to 5N–6N (99.999%–99.9999%) and impurities controlled at ppb level. Common forms are planar, rotary, rectangular and circular targets, most of which still need a copper backing plate welded on. In semiconductors, displays, glass and optical coating it is a consumable with a high unit price and a fixed target-change cycle, and purity, utilization and bonding quality together decide the coating cost.

### 别名

Sputtering target, coating target, PVD target

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Sputtering target: a high-purity target bombarded by argon ions to deposit a film"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Sputtering target: the film's ink cartridge</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">5N+ metal/ceramic · Ar⁺ bombardment</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">ppb-level purity — wafer yield floor</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">King of consumables for coating</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话

Argon ions bombard the target and knock atoms out to deposit as a film — the king of consumables for semiconductor and optical coating.

### 演示注解

Figure note: the boxed upper panel is the high-purity metal/ceramic target at 5N+, where argon ions bombard the face and the atoms fly off to form the film.

### 正文分点

#### The Process Hurdle of 5N Purity
5N means a purity of 99.999% and 6N means 99.9999%, the rest of the impurities being counted in parts per million and parts per billion. Impurities fall into two classes: metallic (iron, nickel, copper, sodium, potassium and so on) and gaseous (oxygen, nitrogen, carbon, hydrogen). A metallic impurity that enters the film becomes a deep-level defect, raising leakage and pulling yield down; alkali-metal ions also migrate in the gate oxide and are the class the process most dreads; gaseous impurities haze the film and let stress run loose. Composition analysis of the target is therefore checked lot by lot, with techniques such as glow-discharge mass spectrometry quantifying element by element, and an analysis report travelling with the goods. High-purity metals are purified step by step through electrolysis, zone melting and electron-beam melting, and ceramic targets through sintering high-purity powder — purity is built up along the whole process chain.

#### Race-Track Erosion and Target Utilization
The magnetic field of magnetron sputtering confines the plasma to a ring on the target face; the band where bombardment concentrates is eaten down first and takes on a race-track shape, so the target face wears a race-track crater. Once the crater is deep enough sputtering turns unstable and film thickness runs out of control, and the target can only be scrapped, so a planar target typically reaches only 30%–50% utilization and more than half of the high-purity material goes back to the furnace as scrap. A rotary target turns its tube past the magnet, so the whole circumference is bombarded in turn, utilization can be lifted to seven or eight tenths (a typical order) and target changes with their downtime are fewer. Utilization is spread straight into the coating cost: the more expensive the target (precious-metal targets most visibly), the more a rotary target and magnetic-field optimization are worth the investment.

#### The Bonding Technique (Backing Plate plus Solder)
The target has to be fixed to a copper backing plate and water-cooled, and that relies on bonding: the solder welds target blank and backing plate into one body that must conduct both heat and current and must not come apart under vacuum and thermal cycling. Two processes are common: indium bonding has a low melting point and a gentle process, suiting planar targets and most metal targets; diffusion bonding presses the two layers together in the solid state and gives better bond strength and heat resistance, suiting high power-density sputtering and rotary targets. What bonding fears most is a void in the solder layer — heat transfer is poor at a void, and local overheating melts the target face, cracks it or even drops the whole piece off. Bonded targets are therefore scanned ultrasonically and accepted on bond ratio, and the yield of this step often decides the cost of use more than the purity of the target itself.

#### Structure and Texture Control
Beyond purity, the grain size and texture of the target also affect the film. Fine, uniform grains make the sputter yield uniform, keep film thickness distribution controllable and leave the surface less prone to the pits and particles left where coarse grains are knocked out first. Texture means whether grain orientations are concentrated: different crystal planes sputter at different yields, so scattered orientations let deposition rate and film stress fluctuate while a concentrated texture is consistent — which is why target specifications state a grain-size and texture grade. The manufacturing route splits into melting and powder metallurgy: a melted target is pure and dense and suits aluminum, copper, titanium and similar metals; powder metallurgy (sintering, hot isostatic pressing) suits refractory metals and oxide ceramic targets, where density and oxygen content are the main control items.

### 使用场景

**什么时候用**

- Semiconductor metal interconnect (Al/Cu/Ti/W)
- Optical coating (ITO/Au/Ag)
- Decorative and hard coating
- Transparent conductive film and metal routing on display and touch panels — ITO targets paired with silver and copper targets
- Low-emissivity glass and architectural coating — silver, titanium and other targets as the functional layer
- Barrier and seed layers for power devices and advanced packaging — titanium and copper targets decide the coating quality

**什么时候不用**

- Purity demands are extremely high (5N–6N) — impurities directly affect film quality
- Target utilization is only 30%–50% (race-track erosion)
- Thick films or conformal coverage of deep holes are wanted — sputtering has weak throwing power and covers the bottom of a deep hole poorly, so a plating-type process is used instead

### 容易混淆

- vs **ITO**：ITO is the "target special case of transparent conductive film", sputtering target "the general consumable of all PVD coating" — a special case and a family.
- vs **Sintered Silver**：sintered silver "interconnects power modules", target "feeds coating" — different physical forms of a precious metal.
- vs **Evaporation material**：both are PVD source materials; evaporation heats the material so it sublimes, with strong directionality and poor step coverage; sputtering bombards with ion momentum and gives a dense film, good adhesion and steady composition control — the difference between "flying out when heated" and "knocked out".

### 选择题

Why does a sputtering target have a "5N+ purity requirement"?
- A. Impurity atoms are sputtered into the film and become defects — the process tolerates them only at ppb level, and this is the yield floor
- B. A low-purity target shatters
- C. A low-purity target sputters slowly
- D. Only a high-purity target conducts

答案: A

解析: impurity atoms in the target are sputtered into the film and become defects — semiconductor processes tolerate impurities only at ppb level; a target purity of 99.999%+ (5N) is the floor of wafer yield.

### 接下来学什么

- [[ito]] —— ITO target comparison
- [[sintered-silver]] —— sintered silver comparison

### 来源

- Industry consensus (as of 2026-10)
