## 1840. Ablative Thermal Protection Material

- id: `ablative-material`
- 主题: `t7`

### 是什么
An ablative thermal protection material works on the principle of sacrificing itself to carry heat away - a phenolic resin / carbon fiber system, the protective suit for atmospheric re-entry. It usually consists of a resin matrix, a fiber reinforcement and fillers: the phenolic decomposes on heating, absorbs heat and leaves a carbon skeleton; the fiber and fillers decide the strength and thermal conductivity of the char layer, while microballoons and light fillers press the density down. Opposite to the thinking of heat-resistant materials, it does not aim at no deformation and no burn-off; rather, consuming the material layer by layer is written into the design - a re-entry capsule ablating away a few centimeters is normal working condition. Forms are tiles, castings, molded parts and honeycomb-filled parts, chosen by heat flux, heat enthalpy and shape.

### 别名
Ablative material, thermal protection system (TPS), charring ablative layer

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Ablative thermal protection material: aerodynamic heat strikes the outer surface; the section is layered into char layer, pyrolysis zone and virgin material; pyrolysis gas bleeds outward and cools, the char layer radiates heat away, and surface spallation carries heat off, absorbing it layer by layer; a re-entry capsule burning off a few centimeters is normal working condition"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Ablation: sacrifice itself to carry heat away</text><rect x="14" y="32" width="372" height="100" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="26" y="46" text-anchor="start" font-size="12" fill="var(--red)">Aero heat</text><line x1="20" y1="58" x2="40" y2="58" stroke="var(--red)" stroke-width="2"/><polygon points="40,55 47,58 40,61" fill="var(--red)"/><line x1="20" y1="106" x2="40" y2="106" stroke="var(--red)" stroke-width="2"/><polygon points="40,103 47,106 40,109" fill="var(--red)"/><rect x="48" y="44" width="70" height="84" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="83" y="90" text-anchor="middle" font-size="12" fill="var(--on-brand)">Char layer</text><rect x="118" y="44" width="70" height="84" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 3"/><text x="153" y="90" text-anchor="middle" font-size="12" fill="var(--text-2)">Pyrolysis</text><rect x="188" y="44" width="190" height="84" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="283" y="90" text-anchor="middle" font-size="12" fill="var(--text-2)">Virgin material (phenolic)</text><line x1="160" y1="64" x2="122" y2="64" stroke="var(--on-brand)" stroke-width="1.5"/><polygon points="122,61 115,64 122,67" fill="var(--on-brand)"/><line x1="160" y1="116" x2="122" y2="116" stroke="var(--on-brand)" stroke-width="1.5"/><polygon points="122,113 115,116 122,119" fill="var(--on-brand)"/><text x="196" y="124" text-anchor="start" font-size="12" fill="var(--on-brand)">Pyrolysis gas bleeds out</text><text x="200" y="148" text-anchor="middle" font-size="12" fill="var(--text-2)">Absorb → bleed → radiate → spall: heat removed layer by layer</text><text x="200" y="166" text-anchor="middle" font-size="12" fill="var(--text-3)">Char: radiator and structure; recession rate is the design index</text><text x="200" y="184" text-anchor="middle" font-size="12" fill="var(--text-3)">By heat flux: microballoon, C/phenolic, PICA; cm burn normal</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Irreversibly consumed to move energy: safety traded for material</text></svg>
```

### 一句话
It does not hold high temperature off but burns a layer away on purpose - resin pyrolysis absorbs heat, pyrolysis gas bleeds and cools, the char layer radiates, and surface spallation carries heat off; multiple mechanisms keep thousands of degrees of aerodynamic heat outside the structure, and char thickness and recession rate are the core design indexes.

### 演示注解
Figure note: the red arrows are the aerodynamic heat striking in; the section has three layers - the char layer in brand color, the dashed pyrolysis zone and the virgin material, and the arrows pointing left are pyrolysis gas bleeding outward; the line below is the four-step heat absorption chain.

### 正文分点
#### The counter-intuitive philosophy of sacrificial cooling
Not holding high temperature off but burning a layer away on purpose - resin pyrolysis absorbs heat, pyrolysis gas bleeds and cools, the char layer radiates heat away, and surface sublimation and spallation carry heat off - multiple absorption mechanisms stack and keep thousands of degrees of aerodynamic heat outside the structure; the material continuously disappearing is its designed working state. The account can be broken down: resin decomposition is chemical heat absorption, pyrolysis gas bleeds out through the char layer and carries heat with it, the char surface runs hot and radiates into the air, and the outermost layer is sheared off by the flow as spallation. Four paths work at once, and the higher the heat flux the faster the consumption, yet the structure temperature at the back face is always held within the allowed range - this is the engineering trade of material for a temperature gradient.

#### The char layer is the working frame
The phenolic resin leaves a carbon skeleton after pyrolysis - it both radiates heat away and serves as a structural layer, while the virgin material inside continues to absorb heat and pyrolyze; char thickness and recession rate are the core design indexes - a re-entry capsule ablating away a few centimeters is a normal phenomenon. The char layer is the only structure doing work in this war of consumption: it must be thick enough to insulate, strong enough not to be blown away by the flow, and rough enough on the surface to radiate; too dense and it conducts, too loose and it spalls. Recession rate compresses the relation of heat flux, material and time into one number - design calculates the total recession along the severest heat flux curve and then multiplies a safety margin for thickness; measuring recession and surface morphology after a flight test is the first-hand evidence for validating formulation and process.

#### The formulation family of phenolic plus filler
Phenolic resin matrix plus glass fiber / carbon fiber / silicone rubber / microballoon fillers - low-density ablatives (filled phenolic plus hollow microballoons) serve deep-space low speed, carbon/phenolic serves high heat flux; PICA (phenolic-impregnated carbon fiber carbon felt) is the new-generation low-density representative, and the heat shield of the Orion capsule uses a filled ablative such as Avcoat - heat flux and heat enthalpy decide the formulation. Three variables pick the formulation: the higher the heat flux, the more a spallation-resistant system such as carbon/phenolic is needed; the larger the heat enthalpy (the longer the heating time), the more a low-conductivity, low-density system that trades thickness for time; for a complex shape that must fit closely, choose a castable or moldable filled system. Density ranges from a few tenths to the order of 1.5 g/cm³, and the lighter it is the more launch mass is saved, but strength and spallation resistance get tighter.

### 使用场景
**什么时候用**

- Crewed re-entry capsules, missile re-entry warheads, probe re-entry capsules
- Nozzle throat liners of solid rocket motors (carbon/phenolic)
- Leading edges and nose cones of hypersonic vehicles - short-time high-heat-flux locations
- Nozzle exit cones of solid rocket motors - the sacrificial layer under gas wash

**什么时候不用**

- Reusable space-shuttle type thermal protection - ceramic tiles or metallic thermal protection
- Low heat flux, long cruise - insulation (aerogel) is more economical
- Parts needing repeated reuse - ablation is a one-time consumption, and refurbishing a layer costs a lot
- Long-service surfaces with aerodynamic shape accuracy requirements - recession changes the shape

### 容易混淆
- vs **cfc**：Both carbon-based, with opposite duties - C/C composite is the repeatedly used structural part (brake discs, nozzles), an ablative is the one-time sacrificial layer; reusable and deliberately burned are two views of life.
- vs **aerogel**：Two defense lines of insulation and ablation - aerogel holds out slowly on low conductivity (low temperature, long time), an ablative blocks fast by phase-change heat absorption (high temperature, short time); a re-entry vehicle uses both layers.
- vs **gh4169**：Heat resistance and heat protection are two approaches - a superalloy serves repeatedly below a thousand degrees on its own strength and oxidation resistance, which is holding; an ablative consumes thousands of degrees of heat flux by decomposition, bleeding, radiation and spallation, which is burning. Engine hot ends take the alloy, re-entry heat shields take the ablative, and the two do not swap.

### 选择题
When a re-entry capsule comes back and its surface reaches thousands of degrees, in the mechanism by which the ablative layer protects by burning, the most core heat absorption step is?
- A. The material melts and absorbs heat
- B. Resin pyrolysis absorbs heat plus pyrolysis gas bleed and convective cooling plus char layer radiation plus surface spallation carrying heat away - multiple mechanisms stack, and every burned layer carries the heat away with it
- C. The ablative layer reflects heat
- D. Cooling inside the structure

答案: B

解析: The essence of ablative thermal protection is irreversibly consuming material to transport energy - the pyrolysis chemical reaction absorbs heat, the gas flow carries sensible heat away, and radiation sends heat into the air; this is the engineering philosophy of trading material for safety, and together with the reusable insulation tile it forms the two main schools of thermal protection.

### 接下来学什么
- [[cfc]] —— the counterpart of reusable thermal structure material
- [[aerogel]] —— the boundary of the insulation route

### 来源
- Ablative thermal protection material systems are common industry practice (as of 2026-10)
