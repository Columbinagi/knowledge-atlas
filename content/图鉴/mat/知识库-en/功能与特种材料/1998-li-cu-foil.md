## 1998. Battery Copper Foil

- id: `li-cu-foil`
- 主题: `t7`

### 是什么
Lithium-battery copper foil is the current collector of the lithium-ion cell anode, and the dedicated grade is the ultra-thin copper foil made by electrodeposition — thickness has been pressed from 8 μm in the early mainstream down to 6 μm, and now heads for 4.5 μm. Its role is an "electron highway": the anode active material (graphite or silicon-carbon) is coated on both of its faces, lithium ions move in and out of the electrolyte on charge and discharge, and the electrons have to be gathered by this copper foil into the tab. The collector itself stores no lithium and contributes no capacity, so the thinner it is, the more active material fits into the same volume and energy density rises straight away — this is the only reason the whole industry chases thinning. It is also a foil with two different faces: the matte face that meets the active layer is rough, and the other, shiny face is smooth; roughness, tensile strength and elongation are all hard numbers in the specification.

### 别名
Anode copper foil, battery copper foil, power copper foil

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Battery copper foil: ultra-thin electrodeposited anode collector with carbon coating"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Battery copper foil: electron highway</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">4.5–8 μm ultra-thin copper foil</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Matte side bonds · C coat</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Standard Li-ion anode collector</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-11)</text></svg>
```

### 一句话
4.5–8 μm ultra-thin electrodeposited copper foil dedicated to the anode current collector; the balance of strength and thinning is the core process conflict.

### 演示注解
Figure note: 4.5–8 μm ultra-thin electrodeposited copper foil.

### 正文分点

#### Why copper
The anode works at a very low potential (close to 0 V against lithium metal). In that potential window copper neither alloys with lithium nor is reduced and decomposed — it is chemically stable; and copper conductivity is second only to silver among the metals, so resistive loss is small. On the cathode side it reverses completely: the cathode potential is high, copper oxidizes and dissolves at that potential, so the cathode collector can only be aluminum — aluminum grows a dense oxide film and passivates at high cathode potential. This is "the potential window decides the division of the two sides": copper guards the anode, aluminum guards the cathode, and neither can take the other's post. For the same reason, putting copper foil on the cathode or aluminum foil on the anode is a beginner's error in cell design, and the consequences are copper dissolution and aluminum-lithium alloying respectively.

#### The conflict between thinning and strength
The thinner the foil, the weaker the load-carrying capacity per unit cross-section: tensile strength and elongation both fall, and the risk of web breakage rises in every step — coating, roll pressing, winding and slitting. The strength of 6 μm foil already has to be held by grain structure and impurity control, and 4.5 μm squeezes the process window much narrower. There are two answers: micro-alloying, adding a very small amount of other elements to copper to refine the grains and raise strength; and annealing structure control, letting grain size and texture bring strength and elongation to spec at the same time. Elongation is the hidden metric — a foil that is too brittle cracks at the winding corners, a foil that is too soft wrinkles under tension. So thinning is not simply making the foil thinner, but a whole balance of strength, elongation and surface.

#### Matte face and carbon coating
Electrodeposited copper foil is born with two different faces: the face that touched the cathode drum (shiny face) is smooth as a mirror, and the deposition-grown face (matte face) is a rough nodular structure piled up from copper grains. The matte face is prepared for the active layer — the rough surface bites the active material, enlarges the bonding area and lowers interfacial resistance; when peel strength is insufficient the electrode sheet sheds powder during cycling. Carbon-coated copper foil covers the matte face with another nanoscale carbon layer (a conductive carbon black type slurry), with two jobs: further lowering the contact resistance between active layer and copper foil, and buffering the volume change during charge and discharge to reduce wrinkling and powder shedding — especially important for high-expansion materials such as silicon-carbon anodes. The carbon layer is very thin but does take a little thickness and adds cost; it is an option that trades cost for cycle life.

#### The boundary with composite copper foil
Composite copper foil (a PET or PP polymer film plated with copper on both sides) replaces the copper in the middle with polymer, and weight can drop by about half, which in theory favors energy density; but the polymer conducts neither electricity nor heat, so current-carrying capability and heat dissipation are both limited, the plating is thin and the sheet resistance is high, and it loses in high-current charge-discharge and fast-charging scenes; tab welding and process compatibility also have to be redone. The current mainstream in mass production is still plain copper foil, and composite foil lands first in low-rate, cost-sensitive storage and some consumer scenes. The two routes are not substitutes but a division of labor by "energy density gain" versus "current-carrying, safety and cost". Which foil to use is judged on rate requirement, cycle life and manufacturing cost, not on the thickness number alone.

### 使用场景
**什么时候用**

- Anode current collector of lithium-ion cells (graphite and silicon-carbon anodes alike)
- Thinning schemes for high-energy-density cells (the move from 6 μm to 4.5 μm)
- Carbon-coated copper foil (lower contact resistance and buffer anode expansion)
- The 8 μm grade for storage and consumer cells —— cost and yield first

**什么时候不用**

- Cathode current collector (high cathode potential oxidizes and dissolves copper —— that is the post of aluminum foil)
- Anode of sodium-ion cells (sodium does not alloy with aluminum, so the anode can use cheaper aluminum foil directly)
- Ultra-thin high-rate fast-charging cells —— sheet resistance and web breakage risk are high, so the process window must be verified first

### 容易混淆
- vs **cu-foil**：Both are electrodeposited copper foil, and the use fixes the form —— PCB copper foil (8–35 μm) is judged on etch precision and peel strength, lithium-battery copper foil (4.5–8 μm) on the balance of tensile and elongation; one serves circuit patterns, the other serves electrode winding.
- vs **battery-al-foil**：The two sides of the collector divide the work —— aluminum foil carries the cathode (aluminum passivates and stays stable at high potential), copper foil carries the anode (copper is not oxidized at low potential); the potential window decides who stands on which side, and neither replaces the other.
- vs **rolled copper foil**：Both are copper foil, formed by different routes —— rolled copper foil rolls a copper ingot thinner again and again, grains drawn out along the rolling direction and resistant to bending, suited to flexible circuits; electrodeposited foil is grown by electrodeposition, costs less, comes in wider webs and has a naturally rough matte face, and is the lithium-battery mainstream. "Rolled out" versus "grown" — cost and structure both differ.

### 选择题
Why does lithium-battery copper foil push so hard toward 4.5 μm?
- A. The thinner the foil, the lower the resistance for electrons and the better the conduction
- B. The collector stores no energy, so thinning turns dead weight into active material and lifts energy density straight away
- C. The thinner the copper foil, the less it wrinkles during processing
- D. 4.5 μm is the physical limit thickness that copper can be rolled to

答案: B

解析: The collector takes no part in the energy-storage reaction —— the thickness and weight saved by thinning are all exchanged for active material, and energy density rises straight away; the price is that tensile strength falls with thickness and the web breakage risk rises in winding and roll pressing, so strength has to be pulled back to the safe line by high-strength alloying and annealing structure control.

### 接下来学什么

- [[cu-foil]] —— PCB electrodeposited copper foil comparison —— same source, different fate
- [[battery-al-foil]] —— cathode collector division —— the potential window boundary

### 来源
- Industry consensus (as of 2026-11)
