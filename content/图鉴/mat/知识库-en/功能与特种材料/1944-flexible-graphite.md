## 1944. Flexible Graphite

- id: `flexible-graphite`
- 主题: `t7`

### 是什么
Flexible graphite is sheet formed by rolling expanded graphite — "a sealing gasket made from stone": it resists high temperature and corrosion and is compressible and resilient, filling the microscopic gaps in a flange face with its own elasticity to seal itself. Its raw material is natural flake graphite: first intercalation, then instant expansion at high temperature, and the layers are forced open into accordion-like worms, expanding in volume several hundred times; these worms are rolled into sheet, coil or ring without any binder, and that is the flexible graphite product. All graphite, no resin — that is what separates it from ordinary rubber gaskets: no ageing, no creep, no contamination of the medium. Common forms are sheet, gaskets, packing rings and metal-reinforced composite sheet; density, thickness and reinforcement are chosen by flange rating, medium and temperature, and even one grade has several density classes.

### 别名
Graphite sheet, expanded graphite sheet, flexible graphite sealing parts

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flexible graphite: expanded graphite rolled into sealing sheet"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Flexible graphite: a gasket made from stone</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Expanded flakes rolled into sheet</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Heat and corrosion resistant, resilient</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Mainstay for flange and valve sealing</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话
Heat and corrosion resistant, and compressible and resilient.

### 演示注解
Figure note: expanded flakes rolled into a compressible sheet.

### 正文分点
#### Where the intercalation-expansion structure comes from
Flexible graphite's softness is not innate; it is bought with a three-step process. Step one, intercalation: soak natural flake graphite in a strong acid and oxidizer system so the acid radicals enter between the graphite layers, making expandable graphite — a gap is wedged between the layers. Step two, expansion: feed the expandable graphite into a high-temperature furnace, the intercalated acid radicals decompose and gasify instantly, the layers are pushed open from inside by the gas, the volume grows several hundred times and the material becomes a fluffy worm-like graphite. Step three, rolling: without binder, the worms are pressed by roll pressure into a dense sheet, the layers flattened again and hooked into each other. Raw ore graphite is hard, brittle and has no resilience; after these three steps the material is still graphite, but its form has become an elastic sealing material — "change the form and the function changes entirely" is exactly this passage.

#### Sealing by compression and recovery
However finely machined, a flange face still has microscopic unevenness, and the gasket must fill the grooves. Flexible graphite seals by two things: compression — under bolt preload the gasket is thinned, the graphite worms rearrange and flatten the microscopic peaks; and recovery — the gasket stores elastic energy and, when the bolt shifts slightly from temperature change or stress relaxation, follows it back and stays in contact. The all-graphite structure has another advantage: the layers form labyrinthine paths, so gas leaking through must take a long detour and permeability is very low. Compression ratio and recovery ratio are the two core acceptance metrics for this class: too little compression cannot fill the grooves, too little recovery and the joint leaks as soon as the bolt loosens; common sheet compression is of the order of forty percent, and the exact value per grade follows the supplier's datasheet.

#### The weak spot in oxidizing environments
Flexible graphite's temperature ceiling must be stated per atmosphere. In inert atmosphere or vacuum, graphite is still stable above two thousand degrees Celsius, and that is the capital that lets it beat every rubber and plastic gasket; in air it is different — slow oxidation starts above about four hundred and fifty degrees Celsius, and the hotter and the stronger the airflow, the faster it oxidizes, ending as carbon dioxide that escapes, so the gasket thins and sealing fails. So "high temperature resistance" must come with an atmosphere condition: in oxygen-bearing hot service, calculate the oxidation life or switch to an oxidation-resistant impregnated grade (phosphate, borate and the like — mature industry practice). The medium side has boundaries too: graphite resists most acids, alkalis and solvents, but concentrated nitric acid, concentrated sulfuric acid, chromic acid and other strongly oxidizing media oxidize it outright, and such duty cannot rely on flexible graphite alone.

#### Reinforcement and density selection
Plain flexible graphite sheet has modest strength and cracks at the edges, so as pressure and temperature rise it needs a skeleton. There are three common reinforcements: metal wire mesh or thin sheet sandwiched between graphite layers, making a reinforced sheet for high pressure and high-temperature steam; graphite sheet laminated with a punched metal sheet whose teeth grip the graphite, balancing strength and resilience; and packing, graphite yarn braided into rings and reinforced with metal wire or carbon fiber, for pump and valve stuffing boxes. Density is the other selection knob: the denser it is pressed, the better the strength and tightness and the lower the permeability, but the worse the recovery; pressed looser, recovery and compression are good but strength is low and it leaks more easily. In engineering, pick the density class by flange rating, medium pressure and temperature, then decide whether to reinforce — denser is not always better.

### 使用场景
**什么时候用**

- Pipe flange sealing gaskets
- Pump and valve packing
- High-temperature furnace seals
- High-temperature flanges for steam, heat transfer oil and molten salt systems — beyond the range of rubber and PTFE, graphite is the standard choice
- Gaskets for heat exchangers and reactors — resists most acids, alkalis and solvents, and does not contaminate the medium

**什么时候不用**

- Strongly oxidizing media — graphite gets oxidized
- Flanges with high vibration or frequent dismantling — plain graphite sheet is weak and cracks at the edges; use a reinforced type or another construction
- Thin flanges with very little compression space — graphite needs some compression to build its recovery reserve, and sealing is unstable when space is short

### 容易混淆
- vs **graphite-film**：Graphite heat-spreading film conducts heat in a phone, flexible graphite seals pipe flanges — the same graphite sheet in different jobs.
- vs **ptfe**：PTFE gaskets resist corrosion but have limited temperature; flexible graphite holds far higher temperature in inert atmosphere — different temperature tiers.
- vs **expandable graphite**：Expandable graphite is the intercalated raw powder that has not yet expanded, which only foams into worms at high temperature; flexible graphite is the finished sheet rolled after expansion. One is raw material and the other a product — do not sell "expands in fire" as a property of flexible graphite.

### 选择题
Why is flexible graphite both soft and heat resistant?
- A. Graphite is soft because rubber is added
- B. Flexible graphite is made of plastic, so it is soft
- C. The accordion structure from intercalation and expansion can compress and recover — softness comes from structure, heat resistance from the nature of graphite
- D. Graphite is soft by nature, so it is simply pressed into sheet

答案: C

解析: After intercalation and expansion the flake graphite expands several hundred times in volume and is rolled into an accordion structure that compresses and recovers — softness comes from structure; graphite itself in inert atmosphere does not melt even at the 3000°C class — heat resistance comes from its nature.

### 接下来学什么
- [[graphite-film]] —— compare against graphite heat-spreading film
- [[ptfe]] —— compare against PTFE

### 来源
- Industry consensus (as of 2026-10)
