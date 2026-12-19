## 1986. Three-Way Catalyst

- id: `three-way-catalyst`
- 主题: `t7`

### 是什么

A three-way catalyst is the precious-metal cleaner of gasoline exhaust, that is, "carbon monoxide plus hydrocarbons plus nitrogen oxides cleaned in one pass": platinum, palladium and rhodium coatings carried on a cordierite honeycomb, converting three pollutants at once into carbon dioxide, water and nitrogen gas, and it is the core part of exhaust emission compliance. It is thermal catalysis, not electrocatalysis: exhaust heat brings the catalyst into its working window and the reaction follows. Two core features: the three precious metals divide the work, palladium mainly oxidizes and rhodium mainly reduces; and closed-loop control with an oxygen sensor must hold the air-fuel ratio near the stoichiometric value for conversion to stay high. It does not change the engine itself, yet it is the gate that decides whether emission rules pass; product form is a converter assembly —— honeycomb substrate, coating, shell and heat shielding, matched by vehicle model and displacement.

### 别名

Three-way catalytic converter, TWC, catalytic converter

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Three-way catalyst: precious-metal exhaust cleanup"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Three-way catalyst: all three at once</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Pt, Pd, Rh treat all three at once</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Gasoline exhaust core</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Pt/Pd/Rh cleaner for all three pollutants</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Three-way catalyst: precious-metal exhaust cleanup</text></svg>
```

### 一句话

The one-pass cleanup of exhaust —— the precious-metal cleaner that treats three pollutants at once.

### 演示注解

Figure note: platinum, palladium and rhodium clean three pollutants together.

### 正文分点

#### The division of platinum, palladium and rhodium

The three-way catalyst divides the work among three precious metals: palladium mainly oxidizes, burning carbon monoxide and hydrocarbons into carbon dioxide and water; rhodium mainly reduces, turning nitrogen oxides back into nitrogen gas; platinum helps at both ends, promoting oxidation and joining the reduction of nitrogen oxides. Each metal has its post, oxidation and reduction cooperate, the division is clear and does not clash. They are not solid blocks of metal but nanoparticles dispersed on a high-surface-area alumina washcoat —— the finer the particle and the larger the exposed area, the less precious metal is needed for the same effect. The price is sintering at high temperature: particles grow, activity slowly decays, and that is the main cause of catalyst ageing; the ratio follows regulation and engine calibration, not a fixed recipe.

#### The window of air-fuel ratio

The three-way catalyst has a harsh precondition: exhaust must sit near the stoichiometric air-fuel ratio, about 14.7 to 1 for a gasoline engine. Rich, oxygen is short and carbon monoxide and hydrocarbons do not burn clean; lean, oxygen is in excess and nitrogen oxides are not reduced enough. Only inside the window do all three pollutants hold high conversion at once, so real-time closed-loop control by an oxygen sensor is standard —— it reads the oxygen in the exhaust, the control unit trims injection on that reading, and the ratio is held in the window. Real-time trim is the key; the window is narrow but the control is precise. Outside the window conversion falls off a cliff, so "three-way" was never one component but a system of converter, oxygen sensor and calibration; a sensor that ages or slows flags emissions first.

#### The oxygen-storage buffer of ceria-zirconia

Engine load keeps changing, so the air-fuel ratio cannot stay pinned at 14.7, it always swings. The ceria-zirconia solid solution is there to shave that swing: with oxygen to spare, trivalent cerium is oxidized to tetravalent and oxygen is stored in the lattice; with oxygen short it is released again and joins the oxidation reactions. Storage and release are in dynamic balance, and the fluctuation is the failure risk —— once stored capacity falls, emissions outside the window get worse at once. So the ceria-zirconia recipe, surface area and ageing resistance are the focus of washcoat design; high-temperature sintering decays the storage capacity, which is also a key variable of durability calibration; after ageing the surface collapses and storage and catalysis degrade together. Storage capacity is usually judged by fresh versus aged comparison, and how fast it decays is the durability gap.

#### Light-off and ageing

A catalyst does not work the moment the engine starts: the substrate is cold at cold start, reaction rate is nearly zero, and the exhaust has to heat it to the light-off temperature —— for a gasoline engine usually in the 250–350°C range, exact value per calibration —— before conversion climbs high. So the converter sits as close to the exhaust manifold as it can, shortening the heat-up path; early practice added secondary air, now electrically heated catalysts and other aids. Ageing comes from two sides: high temperature sinters the precious-metal particles and collapses the washcoat surface; sulfur, phosphorus and lead poison the active sites. That is one reason gasoline must be unleaded and engine oil phosphorus controlled; the stricter the rules, the more light-off and aged conversion matter in design.

### 使用场景

**什么时候用**

- Gasoline vehicle exhaust cleanup
- Motorcycle and small-engine emissions
- OBD emission monitoring
- Aftertreatment of gasoline hybrids —— frequent engine start-stop demands more of light-off and oxygen storage
- Natural gas, alcohol and other spark-ignition engines —— re-calibrate the air-fuel window to the fuel

**什么时候不用**

- Diesel vehicles —— a DPF + SCR system is needed
- Leaded gasoline or high-sulfur fuel —— the catalyst poisons and fails quickly
- Small two-stroke engines —— oil burns with the charge and carbon blocks the active sites

### 容易混淆

- vs **honeycomb-substrate**：The honeycomb substrate is the straight-through ceramic body that carries the coating, the three-way catalyst is the system of substrate + precious-metal coating + oxygen sensor —— "substrate" and "catalyst system".
- vs **ptc-catalyst**：The platinum-carbon catalyst is electrocatalysis for hydrogen fuel cells (an electrode), the three-way catalyst is thermal catalysis of exhaust (cleanup) —— "electrocatalysis" and "thermal catalysis".
- vs **diesel aftertreatment (DPF + SCR)**：The three-way catalyst suits only gasoline engines at stoichiometric ratio and converts three pollutants at once on precious metals; a diesel runs lean, so nitrogen oxides need SCR with urea and particulates need a DPF —— "the gasoline three-way" and "the diesel pair".

### 选择题

What does "three-way" mean?
- A. A three-way catalyst only removes particles
- B. A three-way catalyst is used on diesel vehicles
- C. A three-way catalyst needs no oxygen sensor
- D. A three-way catalyst oxidizes CO/HC and reduces NOx —— three pollutants in one pass

答案: D

解析: CO (oxidized to CO2), HC (oxidized to water and CO2), NOx (reduced to N2) —— three pollutants converted once on the Pt/Pd/Rh surface, most efficient near an air-fuel ratio of 14.7.

### 接下来学什么

- [[honeycomb-substrate]] —— honeycomb substrate comparison
- [[ptc-catalyst]] —— platinum-carbon catalyst comparison

### 来源

- Industry consensus (as of 2026-11)
