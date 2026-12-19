## 1890. Sintered Silver

- id: `sintered-silver`
- 主题: `t7`

### 是什么

Sintered silver is a die-interconnect material that sinters nano or submicron silver particles (supplied as silver paste, preform film or dry film) into a porous silver layer at 200–250°C, with or without pressure. It does not rely on "melt and resolidify": nanoparticles carry high surface energy, and atomic diffusion with neck growth joins the particles into one body, after which the melting point of the silver layer returns to the 962°C of pure silver. Its defining feature is "low-temperature processing, high-temperature service" — the processing temperature stays below what the chip and package can take, while the service temperature far exceeds solder. Common forms are silver paste (printing, dispensing, jetting), preformed silver film and silver paste, mainly used for die attach in SiC power modules, LEDs and high-reliability packages; it is the next-generation interconnect for solder.

### 别名

Silver sintering, low-temperature sintered silver, SLT

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Sintered silver: low-temperature sintering of nano silver for SiC die attach"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Sintered silver: cold sinter, hot service</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Nano silver at 200°C → 962°C again</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Next generation of power-module die attach</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Power modules and high-reliability packaging</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry-standard practice (as of 2026-10)</text></svg>
```

### 一句话

The next-generation interconnect for die attach in power modules.

### 演示注解

Figure note: nano silver sinters at 200°C → melting point back to 962°C.

### 正文分点

#### The paradox resolved: cold processing, hot service
The melting point of nano silver (20–50 nm) drops to the 200°C level through the size effect, so it sinters at low temperature. Solder goes the melt-and-reflow way: SAC305 melts at 217°C, service temperature after reflow is usually held at the 150°C level, yet SiC and GaN power chips can reach junction temperatures above 200°C, where the solder layer creeps, fatigues and even risks remelting. Sintered silver takes another road: low temperature sinters the particles into a whole, the particles merge into large grains, the size effect disappears, and the melting point returns to 962°C. Processing temperature is thus pressed inside what the chip can bear, while service temperature is set by pure silver — that is the paradox resolved, and the root reason it is favoured in power modules.

#### Size-dependent melting-point depression of nanoparticles
After sintering the particles merge into larger ones and the melting point returns to pure silver's 962°C — a SiC module works at 250°C without worry. The physical root of the depression is surface energy: the smaller the particle, the higher the share of surface atoms, the higher the system energy and the stronger the driving force for atomic diffusion, so marked sintering happens far below the bulk melting point without melting at all. The process runs roughly in three stages: particle contact, neck formation and growth, then pore shrinkage and grain growth. A joint of high strength and high thermal conductivity needs enough temperature, time and pressure to bring porosity down to the design value, but pores cannot be removed completely — a sintered silver layer is porous by nature. That same driving force means it fears "early ageing": storage at room temperature slowly sinters it, so silver paste is kept cold and used within its shelf life.

#### Thermal and electrical conduction: porous vs dense
Sintered silver conducts heat at 200–250 W/(m·K) (solder 50) — the key to SiC chip heat removal. Conduction is pure-metal grade too, with resistivity close to bulk silver, so it suits high currents. The porous structure is not a defect but a design variable: porosity lowers the modulus and lets the layer absorb the stress from thermal-expansion mismatch between chip and substrate, so under thermal cycling it actually resists fatigue cracking better than a solder layer; the price is that porosity cuts both thermal conduction and strength. The process target is therefore not "as dense as possible" but a porosity held at the balance point of strength, conduction and thermal-cycling resistance. The industry usually accepts on porosity, shear strength and thermal resistance together; looking only at conductivity misjudges it.

#### Process routes and reliability
Two mainstream processes. Pressure sintering adds several MPa up to tens of MPa at 200–250°C: density is high and reliability good, but the equipment is expensive, the cycle slow, and thin chips carry stress risk. Pressureless sintering leans on the paste formulation and atmosphere with little or no pressure: it suits large areas and thin chips, at slightly lower density. The flow is print or dispense into a film, dry and burn out the binder, then sinter in nitrogen or air; chip and substrate surfaces need a solderable silver or gold finish. Reliability is verified by shear strength, thermal cycling (the -40~200°C range), high-temperature storage, power cycling and interface voids. Cost is tens of times tin paste, plus silver-price swings, so today it concentrates on SiC power modules, RF and high-reliability packaging.

### 使用场景

**什么时候用**

- Die attach in power modules (IGBT/SiC)
- High-reliability electronic packaging
- High-conductivity interconnect for LED chips
- SiC/GaN power modules and power devices in vehicle inverters and charging piles — high junction temperature, high reliability
- High-conductivity attach for RF, microwave and optoelectronic devices — low thermal resistance and a clean interface required

**什么时候不用**

- A complex process (pressure + temperature + atmosphere)
- Silver is expensive — cost is tens of times tin paste
- Large-area, low-cost consumer-electronics attach — silver price and process cost cannot be spread thin
- Thin and large chips that are pressure-sensitive — assess the stress risk of pressure sintering first, and switch to pressureless when needed

### 容易混淆

- vs **sac305**：SAC305 "solder melts and reflows (230°C)", sintered silver "low-temperature pressure sintering (200–250°C) with far higher heat resistance than solder" — two generations of interconnect.
- vs **conductive-adhesive**：conductive adhesive "polymer conduction (lower reliability)", sintered silver "pure-metal interconnect (high reliability)" — the soft and hard ends of electronic interconnect.
- vs **silver braze**：silver brazing filler (Ag-Cu-Zn and the like) forms a brazed joint by melting at high temperature, with a processing temperature of 600°C or more; sintered silver sinters at low temperature and never melts in the process — one is high-temperature processing, the other low-temperature, and sintered silver cannot take repeated high-temperature steps afterwards or it keeps sintering and oxidizing.

### 选择题

Why can sintered silver "replace solder and take more heat"?
- A. Silver conducts heat tens of times better than tin, so good heat removal makes it heat-resistant
- B. Silver does not oxidize and stays stable long term
- C. Solder's 217°C melting point cannot hold up to SiC duty above 200°C; nano silver sintered at 200–250°C returns to a melting point of 962°C — cold processing, hot service
- D. The sintered layer is elastic and absorbs thermal stress

答案: C

解析: Solder melts at 217°C (service ceiling after reflow 150°C) — a SiC chip working above 200°C exceeds the solder limit; nano silver sinters at 200–250°C (below the chip limit) but returns to a melting point of 962°C — the paradox resolved of cold processing and hot service.

### 接下来学什么

- [[sac305]] — solder comparison
- [[conductive-adhesive]] — conductive adhesive comparison

### 来源

- Industry-standard practice (as of 2026-10)
