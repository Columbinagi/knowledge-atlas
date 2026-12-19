## 1724. Synthetic Diamond

- id: `synthetic-diamond`
- 主题: `t7`

### 是什么
Synthetic diamond is man-made cubic diamond — the material-science ceiling for hardness, heat conduction and optical transparency; industry carries it under two faces, abrasive tools and power-device heat sinks, while the gem-grade product is called lab-grown diamond. Its properties are almost the ceiling in any material table: hardness about the 10000 HV class, thermal conductivity 1000–2200 W/(m·K), band gap 5.5 eV, transparent from ultraviolet to far infrared — hard, heat-conducting and also insulating and transparent, a combination that is rare among materials. Industry carries two faces: abrasive grades as micron powder and fine grit (saw blades, grinding tools, polishing), and device grades as single crystal, polycrystalline thick film and coating (heat sinks, optical windows, tools). Gem-grade lab-grown diamond is the same material as industrial diamond, differing only in grade and destination.

### 别名
Synthetic diamond, industrial diamond, lab-grown diamond, CVD diamond / HPHT diamond (by process)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Synthetic diamond schematic: hardness about 10000 HV and thermal conductivity 1000–2200 W/(m·K), five times copper; the fatal weak spot is that iron-group elements catalyze graphitization of the surface, so cutting steel wears it away fast — steel is cut with cubic boron nitride — and above 700°C in air it also oxidizes"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Diamond: ceiling and weak spots</text><text x="100" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Ceiling</text><text x="20" y="64" text-anchor="start" font-size="12" fill="var(--text-2)">Diamond</text><rect x="70" y="54" width="110" height="13" fill="var(--brand)"/><text x="76" y="64" text-anchor="start" font-size="12" fill="var(--on-brand)">Heat 1000–2200</text><text x="20" y="84" text-anchor="start" font-size="12" fill="var(--text-3)">Copper</text><rect x="70" y="74" width="26" height="13" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="102" y="84" text-anchor="start" font-size="12" fill="var(--text-3)">≈ 1/5</text><text x="20" y="108" text-anchor="start" font-size="12" fill="var(--text-2)">Hardness</text><rect x="70" y="98" width="110" height="13" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="76" y="108" text-anchor="start" font-size="12" fill="var(--text-3)">≈ 10000 HV</text><rect x="226" y="54" width="140" height="24" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="296" y="69" text-anchor="middle" font-size="12" fill="var(--text-2)">Diamond tool cuts steel</text><line x1="296" y1="78" x2="296" y2="86" stroke="var(--border)" stroke-width="1.5"/><polygon points="292,84 300,84 296,92" fill="var(--border)"/><rect x="226" y="94" width="140" height="24" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="296" y="109" text-anchor="middle" font-size="12" fill="var(--text-2)">Iron catalysis → graphite</text><line x1="296" y1="118" x2="296" y2="126" stroke="var(--border)" stroke-width="1.5"/><polygon points="292,124 300,124 296,132" fill="var(--border)"/><rect x="226" y="134" width="140" height="24" rx="6" fill="var(--bg-soft)" stroke="var(--red)" stroke-width="1"/><text x="296" y="149" text-anchor="middle" font-size="12" fill="var(--red)">Hardness collapses · fast wear</text><text x="296" y="172" text-anchor="middle" font-size="12" fill="var(--brand)">For steel use CBN</text><text x="200" y="186" text-anchor="middle" font-size="12" fill="var(--text-3)">Weak spot 2: 700°C air oxidation; GaN sinks, optics</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Non-ferrous, heat sink, lab diamond — iron & air no-go</text></svg>
```

### 一句话
Hardness about 10000 HV, thermal conductivity 1000–2200 W/(m·K) (five times copper) — the single crystal has no rival on the property table; but iron-group elements catalyze graphitization of the diamond surface, so cutting steel wears it away fast — diamond cuts non-ferrous, CBN cuts steel — plus the red line that it oxidizes at 700°C in air.

### 演示注解
Figure note: the three bars on the left are the ceiling (the long brand-colored bar is the heat-conduction champion); the three-step chain on the right is exactly how cutting steel goes wrong, and the red box at its tail with the note to use CBN for steel is the first piece of common sense in the industry.

### 正文分点
#### Two process routes, two worlds
HPHT (high pressure high temperature, cubic press): tens of thousands of atmospheres plus 1500°C convert graphite directly, with large abrasive-grade output and low cost — China's output is around ninety percent of the world, the base of saw blades and grinding tools.
CVD (chemical vapor deposition): a plasma decomposes a carbon-bearing gas and grows layer by layer — it can grow large single crystals and polycrystalline thick-film wafers, and electronic heat sinks, optical windows and lab-grown diamond all take this route.
The two routes also differ in impurities: HPHT often carries metal catalyst inclusions and is magnetic, while CVD is purer and can be doped with boron into a p-type semiconductor, though thick growth tends to crack. When selecting, HPHT or CVD often decides performance more than whether it is diamond at all.

#### The property ceiling and two fatal weak spots
Hardness about the 10000 HV class, thermal conductivity 1000–2200 W/(m·K) (first among all materials, five times copper), band gap 5.5 eV — the single crystal has no rival on the property table.
Weak spot one: affinity with iron-group elements — when cutting steel, iron catalyzes graphitization of the diamond surface and wear runs away, so diamond tools cutting steel is layman talk, and steel is cut with cubic boron nitride; weak spot two: oxidation in air above 700°C.
It is at once an electrical insulator and a good conductor of heat, and that combination is exactly what power devices dream of; brittle with cleavage planes is the other face — poor impact resistance, so tool design keeps a sharp edge and a yielding body instead of relying on bulk hardness. Mechanistically, iron-group elements do not blunt the diamond; they catalyze it back into graphite at cutting temperature, a phase-change failure.

#### The application map
Abrasives and saw blades (the industrial base), ultraprecision tools (machining ceramics, glass, composites and non-ferrous metals), laser windows and optical parts, diamond heat sinks for GaN power devices (thermal conductivity 1000+ W/m·K breaks the heat bottleneck), lab-grown diamond (HPHT/CVD, told apart from natural stone by fluorescence and inclusions with instruments).
Abrasives and tools are the industrial base: micron powder makes lapping paste and polishing slurry, grit makes saw blades, grinding wheels and diamond wire saws — slicing photovoltaic silicon wafers, sapphire and glass relies almost entirely on wire saws. Ultraprecision tools use single-crystal diamond to machine non-ferrous metals, optical plastics and infrared crystals, turning a mirror surface directly. Infrared windows, laser windows and heat sinks for high-power devices are on this same line.

#### Grades and substitutes
First separate the use, then talk grade: abrasives look at grit size (mesh or micron), strength and whether they are coated (nickel or copper coating improves retention); tools look at single-crystal integrity, impurities and edge quality; heat sinks and optics look at the thick film's conductivity, transparency and defect density. One grade lower and price and life differ a lot, so do not judge by the word diamond alone. Substitutes are clear too: steel is cut with CBN because it does not fear iron; for cemented carbide, ceramics and glass, diamond remains the first choice; where a tool must take higher temperature or larger size, CBN and ceramic tools each have their place.

### 使用场景
**什么时候用**

- Cutting and grinding of ceramics, glass, composites and non-ferrous metals, heat sinks for high-power devices, optical windows
- Wire-saw slicing and lapping of photovoltaic silicon wafers, sapphire and glass
- Insulating heat-spreading substrates for semiconductor and RF devices (both heat-conducting and insulating)

**什么时候不用**

- Cutting iron and steel — iron-group affinity wears it, use CBN
- Above 700°C in an oxygen-bearing environment — oxidation failure
- Tools or dies with heavy impact load — high brittleness, edges chip easily

### 容易混淆
- vs **Cubic boron nitride CBN**：hardness slightly below diamond but it does not fear iron — diamond cuts non-ferrous and CBN cuts steel is the basic division in superhard tools.
- vs **Natural diamond**：same physical properties, different origin — HPHT lab-grown diamond is already hard to tell by eye and needs fluorescence and inclusion instruments; identification relies on a laboratory, not on eyesight.
- vs **Diamond-like carbon (DLC)**：DLC is an amorphous carbon film containing sp³ bonds, with decent hardness and wear resistance but below diamond, only micron thick and also poor in heat conduction — choose DLC for thin-film wear resistance and diamond for heat conduction and optics.

### 选择题
Diamond tools wear away fast when cutting steel. Why?
- A. Steel is too hard
- B. The steel chip temperature is low
- C. Diamond conducts heat poorly
- D. Iron-group elements catalyze graphitization of the diamond surface — hardness collapses at cutting temperature; it is a phase change, not a hardness shortfall

答案: D

解析: Under iron catalysis diamond turns straight back into graphite (the stable phase of carbon) at cutting temperature — not a hardness shortfall but a phase change; switch to CBN for steel, the first piece of common sense in the superhard tool industry.

### 接下来学什么
- [[sic]] —— the ceramic reference for hardness and heat resistance
- [[si3n4]] —— the other half of structural ceramic tools

### 来源
- Thermal conductivity 1000–2200 W/(m·K), oxidation in air at about 700°C and iron-catalyzed graphitization are the common position of the superhard materials industry (as of 2026-10)
- The two process routes HPHT and CVD and the classification of lab-grown diamond are the current industry position
