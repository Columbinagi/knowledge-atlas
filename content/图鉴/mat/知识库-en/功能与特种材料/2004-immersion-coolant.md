## 2004. Immersion Cooling Fluid

- id: `immersion-coolant`
- 主题: `t7`

### 是什么
Data center immersion cooling fluid is the dielectric liquid in which a whole server is immersed to exchange heat. Conventional air cooling relies on fans to hand heat to air, and air has small specific heat, transfers heat poorly, and still needs air ducts; cold-plate liquid cooling presses a cold plate onto the chip, but a metal wall still sits in between. Immersion goes one step further: the liquid is electrically insulating, so it can touch the motherboard, chip pins and cables directly, and heat leaves the chip surface straight into the liquid, with ducts, fans and the cascade of thermal interfaces all removed together. What it solves is the heat dissipation bottleneck of high power density racks; the price is that the room form, the operations process and material compatibility all have to be redone. By heat exchange type it splits into single phase and two phase; by chemical composition into fluorochemical liquid and synthetic oil.

### 别名
Immersion liquid cooling working fluid, dielectric coolant, fluorochemical liquid

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Immersion cooling fluid: whole-system dielectric bath and two-phase boiling"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Immersion cooling: the whole rack in a bath</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Servers immersed in dielectric liquid</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Single-phase loop · two-phase boiling</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Specific heat a thousand times air</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Fluorochemical and synthetic oil routes</text></svg>
```

### 一句话
A dielectric fluorochemical or synthetic oil working fluid, the heat carrier of whole-system immersion.

### 演示注解
Figure note: servers immersed directly in dielectric liquid.

### 正文分点

#### Logic of immersion heat transfer
The bottleneck of air cooling is air: small specific heat, poor thermal conductivity, and heat must first go from the chip to the heatsink and then be blown to the air by fans, with several interfaces in between. Cold-plate liquid cooling brings a water-based working fluid next to the chip, but a metal wall still separates them. Immersion soaks the whole machine in dielectric liquid, so the liquid touches the chip, PCB and memory module surfaces directly, and the interface thermal resistance is only the boundary layer on the liquid side; the liquid's specific heat and density are far above air, so the same flow carries far more heat. Fans, ducts and the room's precision air conditioners can then all be dropped, and the rack power density can move up one step.

#### Single-phase and two-phase routes
Single-phase immersion: the liquid is pumped through the servers, rises a few degrees to a dozen degrees after absorbing heat, then flows to a heat exchanger and hands the heat to external water or air, the liquid staying liquid all along. Two-phase immersion: a low-boiling-point fluorochemical liquid is chosen; once the chip surface temperature passes the boiling point the liquid boils and vaporizes, carrying away a large amount of heat by latent heat of vaporization, and the vapour rises, meets the condenser tubes, liquefies again and flows back. Two phase has a high heat transfer coefficient and a more uniform temperature, but asks more of boiling point, pressure and seal management —— a little leak means a little less working fluid. The choice between the two routes depends on power density and operating capability.

#### Fluorochemical versus synthetic oil
The fluorochemical liquid is a fluorocarbon compound with high dielectric strength, chemical inertness and low surface tension; it can creep into crevices and leaves no residue after evaporation, and is compatible with most plastics, rubbers and metals. Its drawbacks are a high price and, for some categories, environmental regulation. Synthetic oil mostly means polyalphaolefin or silicone oil; it is cheap, and specific heat and viscosity can be picked by grade, but at long-term high temperature it needs protection from oxidation and viscosity drift, and attention to swelling of seals and cable jackets. The choice is not a comparison of data sheets: operating habits, leak handling, safety class and whole-life cost are computed together, and no option wins at everything.

#### Material compatibility is the hidden threshold
The coolant soaks PCB, solder joints, cable jackets, connector plastics and rubber seals year after year. Swelling deforms seals until they fail, extraction pulls plasticizers and flame retardants out of plastics, and migration may deposit additives on the chip or board surface; any one of these out of spec ages the whole machine early. Selection therefore cannot look only at dielectric strength and viscosity: a full material compatibility verification is required —— sample coupons of the materials actually used, soaked long-term at the specified temperature, with mass, volume, dimension and mechanical property changes measured. The work is long and sample-heavy, and it is a more hidden threshold than the heat transfer parameters.

#### Thermophysical metrics
Selection starts with specific heat and density: their product is the heat-carrying capacity per unit volume, which sets how much heat the same flow can remove. Then viscosity: low viscosity saves pumping work and gives a uniform flow field, high viscosity thickens the boundary layer and worsens heat transfer. Two-phase routes also look at boiling point and latent heat of vaporization, and the boiling point directly sets the chip temperature ceiling. Beyond that come dielectric strength and volume resistivity, the first gate for insulation; flash point, fire point and toxicity set the safety class. The metrics often constrain each other, so selection is a balance among power density, energy consumption and safety.

### 使用场景
**什么时候用**

- Single-phase immersion cooling of AI servers and high power density racks
- Two-phase immersion cooling of mining machines and edge compute (low-boiling-point fluorochemical)
- Deployments sensitive to noise and energy where fans must go
- High power density AI training racks —— air cooling and cold plates are both near their limits
- Rooms with waste heat recovery demand —— the liquid is hot and concentrated, so recovery is easier
**什么时候不用**

- Ordinary low-power rooms (the retrofit and operating threshold of immersion is far above air cooling; it does not pay unless compute density is high)
- Non-dielectric liquids touching live parts (water-based working fluids must rely on isolation plates or microchannels and cannot flood the whole machine)
- Existing servers dropped straight into the tank —— seals and plastics have not been soak-verified, and the risk is uncontrollable
- Rooms with frequent plug-in maintenance —— opening lids, pulling boards and dripping liquid mean operating habits must change

### 容易混淆
- vs **liquid-metal**：Liquid metal (1718) uses metallic thermal conductivity as chip-level TIM and loop working fluid, but it conducts electricity and cannot touch electronics; the immersion coolant must be electrically insulating —— "must conduct" versus "must never conduct" is the fundamental divide.
- vs **heat-pipe**：The heat pipe (1900) is a closed phase-change loop carrying heat point to point; the immersion coolant is an open whole-machine working fluid and the whole machine soaks in it —— one works at component level, the other at rack level.
- vs **cold-plate coolant**：Cold-plate coolants are mostly water-based glycol, separated by a metal cold plate and not required to be insulating; the immersion coolant floods the whole machine, and dielectric strength is the first threshold.

### 选择题
Why does immersion coolant selection put dielectric strength as the first threshold?
- A. To reduce the evaporation loss of the liquid
- B. The liquid touches the motherboard and chip pins directly; insufficient insulation means short circuits and leakage
- C. To keep the coolant from freezing in a low-temperature environment
- D. Dielectric strength is proportional to specific heat, so a better dielectric also transfers heat better

答案: B

解析: In immersion the liquid touches the motherboard and chip pins at zero distance —— insufficient dielectric strength equals soaking the server in a conductor; both fluorochemical liquids and synthetic oils take high dielectric strength as the first metric, and material compatibility with plastics, rubbers and metals is the second metric right behind it.

### 接下来学什么
- [[liquid-metal]] —— the "must conduct" control group —— liquid metal
- [[heat-pipe]] —— point-to-point phase-change loop —— the heat pipe

### 来源
- Industry consensus (as of 2026-11)
