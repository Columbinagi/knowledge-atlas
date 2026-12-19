## 1920. Aluminum-Based Copper-Clad Laminate

- id: `mcpcb`
- 主题: `t7`

### 是什么
Aluminum-based copper-clad laminate is a heat-spreading substrate of three bonded layers — copper foil + thermal insulating layer + aluminum plate: “pour heat straight into metal”, the mainstream heat-spreading substrate for LEDs and power devices. Its place in the copper-clad laminate family is peculiar: FR-4 is “insulation first, load bearing along the way”, while the aluminum board is “heat spreading first, insulation along the way” — circuitry is still etched on copper foil as usual, but under the foil there is no thick resin plus glass fiber; instead a tens-to-a-hundred-plus-micrometer insulating layer filled with thermally conductive ceramic powder, and beneath that a whole aluminum plate acting as a heat sink. Heat travels from the chip pad through the thin insulating layer into the aluminum plate, and the large metal area spreads it out, so its thermal resistance is an order of magnitude lower than FR-4's. Common forms include single-sided, double-sided, and multilayer boards, plus upgraded copper-base and ceramic-base versions; the single-sided aluminum board is the cheapest and highest in volume, and LED lamp boards use it almost by default. The core conflict is always the same: the insulating layer must insulate and conduct heat, and the two metrics pull against each other.

### 别名
Aluminum board, MCPCB, metal-based copper-clad laminate

### 图解

```html

<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Aluminum-based copper-clad laminate diagram: copper foil, insulating layer, and aluminum plate bonded into a heat-spreading board"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Aluminum board: pouring heat into metal</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Copper foil circuit + thermally conductive layer + aluminum plate</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Insulating layer is the thermal bottleneck — fillers lift it</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Mainstream substrate for LEDs and power devices</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry common position (as of 2026-10)</text></svg>

```

### 一句话
The mainstream heat-spreading substrate for LEDs and power devices.

### 演示注解
Figure note: copper foil circuit + thermally conductive insulating layer + aluminum plate.

### 正文分点
#### The sandwich structure and heat path
The sandwich of copper foil circuit, epoxy insulating layer, and aluminum plate — heat runs from the copper foil through a thin 75–150 μm insulating layer into the aluminum plate and is dissipated. The heat path splits into four legs: chip to pad (interface material), pad to copper foil (copper conducts extremely well and counts as almost no resistance), copper foil to aluminum plate (the insulating layer, the largest leg), and aluminum plate to ambient (convection or enclosure). The weakest link on the whole chain is the insulating layer: it must withstand voltage per the product's safety class while lifting thermal conductivity from the resin level to the 2~3 W/(m·K) class, at the cost that thickness cannot be large. So the core of aluminum board design is “pick a thin insulating layer with enough conductivity” — every bit of thickness removed lowers thermal resistance a bit, but dielectric strength and process yield tighten with it.

#### The critical role of the thermally conductive insulating layer
The insulating layer is the “thermal bottleneck” of the whole heat-spreading chain — alumina or boron nitride fillers lift conductivity to 2–3 W/m·K. The method is to load thermally conductive ceramic powder into epoxy at high ratio: alumina is cheap, insulates well, and conducts moderately, making it the workhorse filler; boron nitride conducts better and has good dielectric properties, but is expensive and hard to disperse, so it goes mostly into premium grades. More filler means better conductivity, but too little resin loses adhesion and flexibility, the insulating layer turns brittle and dielectric strength falls — the formulation is a balance among “conductivity, insulation, processability”. The insulating layer has another identity as a structural adhesive: it must bond copper foil and aluminum plate firmly, and insufficient peel strength leads to delamination and blistering in later punching and reflow. So never judge an aluminum board by thermal conductivity alone.

#### The thermal resistance gap against FR-4
The junction temperature of a high-power LED directly sets its life and lumen depreciation — the substrate's thermal resistance is the first gate on the whole heat path. FR-4's glass fiber plus epoxy is a poor conductor, with conductivity only at the 0.3 W/(m·K) level, so heat can hardly spread within the board and must climb up through a small pad area; an aluminum board pours the same heat into aluminum of the 200 W/(m·K) level, spreads it sideways, and hands it to the whole back surface, cutting thermal resistance by an order of magnitude. That is why the same LED needs a heroic heat sink on FR-4 but may be fine on a single aluminum board. The gap comes not from the copper foil but from two structural differences: how thin the insulating layer is, and whether there is a metal heat-spreading layer. Conversely, the aluminum board's advantage holds only when the heat flow is normal to the board surface; lateral temperature leveling still depends on copper foil and layout design.

#### Process and structural forms
In manufacturing, the front end of an aluminum board is the copper-clad laminate process: thermally conductive bonding sheets, copper foil, and aluminum plate are laminated into a blank, then go through pattern transfer, etching, drilling, solder mask, and surface finish — the back end is almost the same as ordinary PCB, so it can borrow mature PCB lines, which is the key to low cost. Structural forms come in tiers: the single-sided aluminum board has circuitry on one foil side only and is the most common; double-sided and multilayer aluminum boards sandwich the aluminum plate in the middle or use it as a thermal core, giving more routing freedom at higher process cost; above them are copper-base boards (better conductivity, heavier) and ceramic-base boards (stronger insulation and dielectric strength, highest cost). In mechanical processing the aluminum plate can be punched, routed, drilled and tapped, and bent, and often serves directly as a structural part; bending needs generous fillets and radii to keep the insulating layer from cracking under tension.

### 使用场景
**什么时候用**

- LED lamp beads and driver substrates
- Power device heat-spreading substrates
- Automotive headlamps and stage lights
- Power modules and adapters (power devices mounted on the board, the aluminum plate spreading heat to the enclosure)
- Automotive electronics: LED headlamps, DC-DC and on-board charger power boards

**什么时候不用**

- High-frequency signal circuits — the aluminum layer brings impedance and eddy current problems
- Cases needing double-sided routing
- Digital circuits needing multilayer high-density routing and impedance control — aluminum boards have limited layer count and are not strong on dielectric performance

### 容易混淆
- vs **fr4**：FR-4's glass fiber resin is a poor thermal conductor, while MCPCB's aluminum base conducts and spreads heat directly — a full order of magnitude in heat-spreading class.
- vs **fccl**：FCCL is a flexible circuit base material that can bend, MCPCB is a rigid metal-based board that cannot — flexible versus rigid, signal versus heat spreading.
- vs **ceramic substrate (DBC/AMB)**：alumina and aluminum nitride ceramic substrates insulate and conduct better and tolerate higher temperature, suiting high power density IGBT/SiC modules; aluminum boards are cheap and can be large-area, suiting LEDs and small-to-medium power — “good enough” versus “high reliability, high power”.

### 选择题
Why does an aluminum board spread heat better than FR-4?
- A. FR-4 is too thin to hold heat while the thick aluminum plate holds more
- B. Heat crosses the thin conductive insulating layer and goes straight into the highly conductive aluminum plate, which spreads it away
- C. The aluminum plate reflects heat so it never enters the device
- D. FR-4 burns and generates heat, while aluminum does not burn

答案: B

解析: FR-4's glass fiber plus resin conducts only at the 0.3 W/m·K level, while MCPCB lets heat cross the thin conductive insulating layer and go straight into aluminum of 200 W/m·K, which spreads it away — a “thin insulation + thick metal” heat path design.

### 接下来学什么
- [[fr4]] —— FR-4 comparison
- [[fccl]] —— flexible board comparison

### 来源
- Industry common position (as of 2026-10)