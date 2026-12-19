## 1280. Si3N4 AMB Substrate

- id: `amb-substrate`
- 主题: `t4`
- 分类: `c18`

### 是什么
A silicon nitride AMB substrate is a power module substrate in which copper layers are brazed directly onto silicon nitride ceramic with an active braze filler — the ceramic insulates, the copper carries current, and it is the heat and life workhorse of the SiC era. It is the three-layer sandwich of a power module: the upper and lower copper layers are etched into circuits and pads, the silicon nitride ceramic in the middle provides insulation and withstand voltage, and a micron-scale brazing reaction layer welds the two together. AMB stands for active metal brazing; the key is that an active element in the filler (commonly titanium) reacts with the ceramic surface and forms a chemical bond, so there is no need for the oxide layer DBC first grows on the ceramic. The common form is a whole copper-clad substrate, etched to the module layout and then assembled with dies and a heat sink.

### 别名
AMB substrate, active metal brazed substrate, Si3N4 copper-clad substrate

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="AMB substrate system (general)"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Si3N4 AMB substrate: the SiC-era heat workhorse</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">AgCuTi active braze — copper on ceramic</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Toughness of Si3N4 doubles cycling life</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Thick copper carries current, spreads heat</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Toughness beats conductivity in reliability</text></svg>
```

### 一句话
An active braze that bonds copper onto tough silicon nitride — a power module substrate.

### 演示注解
Figure note: AgCuTi active braze — copper bonded straight onto the ceramic.

### 正文分点
#### The AMB process: bonding with an active filler
AMB (active metal brazing) uses a silver-copper filler containing titanium in a single vacuum-furnace cycle — titanium reacts with the ceramic surface to form a bonding layer and the copper foil grows directly on the silicon nitride, with no oxide interlayer as in DBC. It tolerates a wider range of substrates and allows thicker copper. The sequence is: clean the ceramic sheet, screen-print the filler, place the copper foil, heat up and braze under vacuum or protective atmosphere, and after cooling etch the copper and apply a surface finish. The vacuum cannot be skipped — the active element fears oxygen, and residual oxygen in the furnace oxidizes it first so the interface never bonds. Temperature and holding time set the thickness of the reaction layer: too thin and the bond is weak, too thick and brittle phases multiply and thermal cycling resistance falls instead. After brazing, ultrasonic scanning checks bond quality, interface voids being the main defect.

#### Why silicon nitride
In hot-cold cycling a power module repeatedly stretches and compresses the substrate, and the cracking resistance of the substrate material decides module life — the fracture toughness of silicon nitride is several times that of alumina (high toughness is its signature), and life under the same cycling duty is multiplied; trading toughness for life is the first reason SiC modules choose it. The mechanism is not complicated: the CTE difference between copper and ceramic turns into stress as temperature changes, the more brittle the ceramic the more easily cracks start at the corners and the braze layer, and once a crack runs through, insulation fails. The elongated-columnar grain structure of silicon nitride is like a built-in fiber skeleton: a crack must detour and branch to advance, hence the high fracture toughness. Its strength and flexural strength also exceed alumina, so the same substrate thickness carries higher mechanical and thermal stress.

#### Thick copper: current and heat together
The current density of SiC modules is high — AMB can make copper layers of more than three tenths of a millimeter (thick copper in DBC tends to crack), getting current carrying and heat spreading at once. The thermal conductivity of silicon nitride is about ninety watts per meter-kelvin, not top class but enough with thick copper — the positioning of adequate heat spreading with life maxed out. Thick copper brings three benefits: a large cross-section and strong current capacity, lateral spreading that opens out the die hot spot, and high heat capacity that slows the temperature rise of a short overload; the price is that the expansion mismatch between copper and ceramic is magnified and etching precision and flatness get harder. So how thick the copper can be is one of the core process metrics of AMB, and the thickness is set from current, switching frequency and cooling structure together — thicker is not automatically better.

#### How the two routes divide the work
The old route for power substrates is DBC, direct bond copper: a copper foil is bonded to the surface of alumina or aluminum nitride through the copper-oxygen eutectic reaction, a mature process at low cost and the mainstay of conventional modules. AMB differs in how it bonds and what it bonds: an active filler can weld ceramics that are hard to wet such as silicon nitride, the copper can be thicker and the bond layer better at thermal cycling, at the price of a silver-bearing filler and an expensive vacuum brazing step. The choice logic is clear — alumina substrates with medium-current modules are fine on DBC, and only silicon nitride substrates, high current and wide-temperature-range cycling in SiC modules justify AMB. The two routes are not substitutes but a layering by power density and reliability budget.

### 使用场景
**什么时候用**

- IGBT and SiC power modules — high-reliability packaging for automotive and photovoltaic inverters
- High-current modules — thick copper carries current and spreads heat at once
- Power modules for rail transit and grid — long life ahead of cost

**什么时候不用**

- Consumer low-power circuits — alumina substrates and FR-4 are more economical
- Where high thermal conductivity comes first and reliability demand is ordinary — aluminum nitride spreads heat better
- Substrates needing fine-line signal routing — that is not the job of a power substrate

### 容易混淆
- vs **alumina-substrate**：An alumina substrate is cheap and high-volume (thick-film circuits and conventional modules), while AMB silicon nitride is born for high-reliability power modules (toughness for life) — the line between volume workhorse and high-reliability choice.
- vs **si3n4**：Silicon nitride is the ceramic material itself (the raw material of bearing balls and cutting tools), an AMB substrate is the assembly with copper brazed on (the heat carrier of a power module) — material and part differ by one brazing step.
- vs **ltcc**：LTCC is a low-temperature co-fired multilayer ceramic substrate handling the routing of RF, microwave and miniaturized circuits; AMB is an active-brazed copper-clad power substrate handling high current and heat — both ceramic substrates, one for signals and one for power.

### 选择题
Why do SiC power modules choose silicon nitride AMB rather than the cheaper alumina substrate?
- A. Alumina conducts heat better
- B. SiC modules swing junction temperature hard and the substrate must take many thermal cycles — the fracture toughness of silicon nitride is several times that of alumina, so life is multiplied; toughness is the scarce item
- C. AMB substrates are lighter
- D. Alumina cannot be a substrate

答案: B

解析: SiC switches at high frequency with violent junction temperature swings, so the substrate takes many hot-cold cycles — the fracture toughness of silicon nitride is several times that of alumina and thermal cycling life is multiplied. In power modules, toughness is scarcer than thermal conductivity.

### 接下来学什么
- [[alumina-substrate]] —— Volume substrate cross-reference — alumina circuit substrate
- [[si3n4]] —— Material itself cross-reference — tough bearing ceramic silicon nitride

### 来源
- Industry general practice (as of 2026-11)
