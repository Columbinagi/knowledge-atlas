## 1738. SiC Substrate

- id: `sic-substrate`
- 主题: `t7`

### 是什么
A SiC substrate is a slice of SiC single crystal grown by physical vapour transport — the base of wide-bandgap power semiconductors, beating silicon across high voltage, high temperature and high frequency, and the hidden hand behind the electric drive and charging pile of a new-energy vehicle. It is the first layer of the third-generation semiconductor foundation: the substrate is cut and polished, then a SiC film a few to a few dozen micrometers thick is grown epitaxially, and only then does device design begin; the substrate sets lattice quality and defect density, the epi sets withstand voltage and doping. The mainstream polytype is 4H-SiC, with 150 mm (6 inch) the mainstream diameter and 200 mm (8 inch) ramping; by conductivity there is the conductive type (power devices) and the semi-insulating type (RF GaN epitaxy), which the order must state. Delivery form divides into substrate wafers and epi wafers — the one sells lattice, the other sells epitaxial structure.

### 别名
SiC single-crystal substrate, third-generation semiconductor substrate

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Silicon carbide substrate schematic: a bandgap about three times that of silicon brings three dividends — high withstand voltage (a ten-times-thinner layer), high temperature (junction above 200°C) and low switching loss — for smaller drives and longer range; PVT growth at 2300°C is hard and the substrate takes nearly half the device cost; it shares a name with polycrystalline SiC ceramic but not a fate"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">SiC substrate: three wide-gap dividends</text><text x="20" y="42" text-anchor="start" font-size="13" font-weight="700" fill="var(--text-2)">Bandgap (eV)</text><text x="20" y="62" text-anchor="start" font-size="12" fill="var(--text-3)">Si</text><rect x="50" y="52" width="40" height="12" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="96" y="62" text-anchor="start" font-size="12" fill="var(--text-3)">1.1</text><text x="20" y="80" text-anchor="start" font-size="12" fill="var(--text-3)">GaAs</text><rect x="50" y="70" width="50" height="12" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="106" y="80" text-anchor="start" font-size="12" fill="var(--text-3)">1.4</text><text x="20" y="98" text-anchor="start" font-size="12" fill="var(--text-2)">SiC</text><rect x="50" y="88" width="115" height="12" fill="var(--brand)"/><text x="171" y="98" text-anchor="start" font-size="12" fill="var(--brand)">≈ 3×</text><rect x="220" y="46" width="160" height="24" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="300" y="62" text-anchor="middle" font-size="12" fill="var(--text-2)">Voltage: 10× thinner</text><rect x="220" y="78" width="160" height="24" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="300" y="94" text-anchor="middle" font-size="12" fill="var(--text-2)">Heat: junction 200°C+</text><rect x="220" y="110" width="160" height="24" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="300" y="126" text-anchor="middle" font-size="12" fill="var(--on-brand)">Low loss → higher efficiency</text><text x="300" y="152" text-anchor="middle" font-size="12" fill="var(--brand)">Smaller · farther · faster</text><text x="200" y="172" text-anchor="middle" font-size="12" fill="var(--text-3)">PVT 2300°C sublimation: slow growth, half the cost</text><text x="200" y="186" text-anchor="middle" font-size="12" fill="var(--text-3)">Poly SiC ceramic vs single-crystal: kiln vs fab</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">The hidden hand of 800V drives and chargers — go SiC</text></svg>
```

### 一句话
A bandgap about three times that of silicon buys three dividends at once — high withstand voltage (a ten-times-thinner voltage-holding layer), high temperature (junction temperature above 200°C) and low switching loss — and smaller drives, longer range and faster charging all grow from this one line; the price is PVT growth at 2300°C being hard, with the substrate taking nearly half the device cost.

### 演示注解
Figure note: the three bandgap rows in the left column give the order of magnitude of "wide"; the three dividend boxes on the right summarise downward into a brand-colored conclusion row; the two bottom rows state the difficulty of crystal growth and the distinction from the ceramic of the same name.

### 正文分点
#### Three dividends of a wide bandgap
The bandgap is about three times that of silicon — high withstand voltage (the voltage-holding layer is thinner by an order of magnitude for the same rating), high temperature (usable with junction temperature above 200°C) and low switching loss — "smaller drives, longer range, faster charging" all grow from this one line. Putting numbers on it is more direct: silicon's bandgap is about 1.1 eV and 4H-SiC about 3.2 eV (typical magnitude); the critical breakdown field is about ten times that of silicon, so a device of the same rating can have a voltage-holding layer an order of magnitude thinner and its on-resistance falls with it. Thermal conductivity is about three times that of silicon, so heat removal can lose weight; the price is reliability gates such as the gate-oxide interface and the electromagnetic interference of fast switching.

#### How hard PVT crystal growth is
At the 2300°C magnitude silicon powder and carbon powder sublime and recrystallise — growth is slow, defect control hard and yield ramps slowly, and a SiC substrate takes nearly half the device cost — "expensive substrate" is industry consensus and the focus of cost reduction. PVT heats SiC powder in a sealed crucible to sublimate it and lets the vapour recrystallise on a seed crystal along a temperature gradient; growth rate is typically only a few tenths of a millimeter per hour, and one run takes days to a week. The hard part is polytype control: SiC has more than two hundred polytypes, and 4H and 6H growing together is scrap; add micropipes, dislocations and inclusions, and defect density directly decides back-end yield.

#### Two different worlds from ceramic SiC
Polycrystalline SiC ceramic is a structural wear part, and a single-crystal SiC substrate is a semiconductor base — same name, completely different route and use; the substrate also needs epitaxy before a device exists. Ceramic goes the powder-metallurgy route: powder with sintering aids, pressed to shape and sintered at high temperature, hard, wear- and corrosion-resistant, common in seal rings, bearings and heat-exchanger tubes. The substrate goes the single-crystal route: sublimate growth, cut, grind, polish, then into the epi furnace, all inside the wafer-fab system. The consequence of confusing them is direct: guessing the substrate price from a ceramic quote underestimates it by an order of magnitude, and applying the temperature rating to a device junction temperature is another matter entirely.

#### Polytype and specs
Power devices almost all use 4H-SiC — wider bandgap, little anisotropy, higher mobility; 6H was the early route, and 3C cubic SiC is still in research. The conductive substrate is nitrogen-doped to n type with low resistivity, for MOSFETs and Schottky diodes; the semi-insulating one uses vanadium doping or a high-purity process with extremely high resistivity and is the base of GaN RF epitaxy. Specs must state four items: diameter, polytype, conduction type and surface state. Substrate thickness is usually at the few-hundred-micrometer magnitude; epi thickness and doping follow the device voltage class — a few micrometers for low voltage, ten to a few dozen micrometers for high voltage (typical magnitude), as the device design document dictates.

### 使用场景
**什么时候用**

- Traction inverters and OBCs of electric vehicles, power modules of photovoltaics and charging piles, rail transit converters
- Power modules of PV string inverters and storage converters — both efficiency and volume are sensitive
- High-frequency high-efficiency conversion for data-centre and telecom supplies

**什么时候不用**

- Low-voltage small-power cases — silicon MOS still holds the cost advantage
- RF millimeter wave — GaN/GaAs fit better
- Cost-extremely-sensitive low-voltage consumer supplies — mature silicon solutions still have an overwhelming cost advantage
- Cases needing very low noise and high-precision analog — the switching interference of a wide-bandgap device is an extra burden

### 容易混淆
- vs **mono-si**：the two ends of withstand voltage and cost — silicon MOS monopolises the mature low-voltage market, and SiC crushes efficiency above the 650V high-voltage region; "high voltage and high speed switch to SiC".
- vs **SiC ceramic**：same name, different fate — ceramic is polycrystalline powder sintering (structural wear resistance), the substrate is single-crystal growth (semiconductor); one goes into a kiln, the other into a wafer fab.
- vs **GaN**：both third-generation semiconductors with a division of labour — GaN excels at high frequency and low-to-medium voltage (fast charging, RF, data-centre supplies), SiC at high voltage and high power (drives, photovoltaics, grids); "low voltage and high frequency find GaN, high voltage and high power find SiC".

### 选择题
An 800V platform's traction inverter switches to SiC MOS. The first link of the benefit chain is?
- A. SiC is cheaper
- B. SiC is corrosion-resistant
- C. The wide bandgap brings low switching loss — system efficiency rises and the same battery gives longer range
- D. Crystal growth is easier

答案: C

解析: At the 800V high-voltage platform switching loss is magnified — a SiC device switches fast with low loss, and the efficiency gain turns into range and heat-removal margin; the substrate actually costs more and crystal growth is harder, both being reverse options.

### 接下来学什么
- [[mono-si]] —— the contrast with the silicon-based substrate
- [[sic]] —— the contrast with the polycrystalline ceramic of the same name

### 来源
- GB/T 41795 and the related silicon carbide single-crystal substrate standard system (general)
- PVT growth and wide-bandgap performance are the common position of the third-generation semiconductor industry (as of 2026-10)
