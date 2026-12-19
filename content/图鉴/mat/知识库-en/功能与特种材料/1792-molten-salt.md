## 1792. Molten Salt Heat Storage Material

- id: `molten-salt`
- 主题: `t7`

### 是什么
Molten salt heat storage material is a mixed nitrate melt of sodium nitrate and potassium nitrate - putting the daytime sun into a tank of salt, and the sensible heat storage workhorse of solar thermal plants and of thermal power flexibility retrofit. At room temperature it is a white crystalline salt, and heated above its freezing point it becomes a clear liquid, storing heat as it heats up and releasing it as it cools; it works at atmospheric pressure up to the 565°C order and needs no high-pressure vessel, which is its core advantage over high-temperature water and heat transfer oil. The mainstream is binary nitrate (sodium and potassium at roughly 6:4), and there are also ternary formulations with lithium nitrate added to improve low-temperature behavior; hotter scenes consider chloride or carbonate systems, but corrosion is stronger and engineering maturity a grade lower. Its heat storage density is not high, and it wins on being cheap, abundant and non-flammable.

### 别名
Solar Salt (60% sodium nitrate + 40% potassium nitrate), binary molten salt

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Molten salt heat storage: by day the solar field charges heat into the hot tank and at night the tank makes steam for power, generating around the clock; a sodium potassium 6:4 mix lowers the freezing point to the 220 C order with liquid service to 565 C - freezing is an accident requiring trace heating; cheap big-tank sensible heat needs no pressure vessel and also serves coal power peaking"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Molten salt: sun in a tank</text><circle cx="40" cy="48" r="10" fill="var(--orange)"/><text x="40" y="74" text-anchor="middle" font-size="12" fill="var(--text-3)">Solar heat</text><line x1="52" y1="52" x2="92" y2="56" stroke="var(--orange)" stroke-width="1.5"/><polygon points="90,52 100,57 90,63" fill="var(--orange)"/><text x="76" y="42" text-anchor="middle" font-size="12" fill="var(--orange)">Charge heat</text><rect x="100" y="40" width="60" height="44" rx="4" fill="var(--brand)"/><text x="130" y="66" text-anchor="middle" font-size="12" fill="var(--on-brand)">Hot tank</text><rect x="100" y="100" width="60" height="44" rx="4" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="130" y="126" text-anchor="middle" font-size="12" fill="var(--text-2)">Cold tank</text><rect x="200" y="60" width="90" height="34" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="245" y="81" text-anchor="middle" font-size="12" fill="var(--text-2)">Steam to power</text><text x="245" y="50" text-anchor="middle" font-size="12" fill="var(--brand)">24h generation</text><line x1="162" y1="62" x2="194" y2="70" stroke="var(--border)" stroke-width="1.5"/><polygon points="192,65 200,72 190,75" fill="var(--border)"/><line x1="200" y1="98" x2="166" y2="106" stroke="var(--border)" stroke-width="1.5"/><polygon points="168,101 160,107 170,111" fill="var(--border)"/><rect x="40" y="162" width="300" height="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><rect x="130" y="162" width="170" height="14" fill="var(--brand)"/><text x="48" y="173" text-anchor="end" font-size="12" fill="var(--text-2)">Liquid window</text><text x="130" y="190" text-anchor="middle" font-size="12" fill="var(--red)">220C freeze = accident</text><text x="300" y="190" text-anchor="middle" font-size="12" fill="var(--text-3)">565C</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Cheap big-tank sensible heat</text></svg>
```

### 一句话
Lift one degree and store one share of heat with no phase change at all - cheap big-tank sensible heat storage; a sodium potassium 6:4 mix pushes the freezing point down to the 220°C order and liquid service at atmospheric pressure reaches 565°C, so charging the field by day and making steam at night is the capital of 24-hour generation; freezing is an accident, so trace heating and insulation are running discipline.

### 演示注解
Figure note: the upper row is the day-night cycle of sun to hot tank to power to cold tank, with orange arrows charging and gray arrows doing work and returning; the liquid window bar below marks the 220°C lifeline and the 565°C ceiling.

### 正文分点
#### The simple arithmetic of sensible heat storage
The salt is heated up and gives heat back as it cools - lift one degree and store one share of heat, with no phase change at all; a liquid service window on the 565°C order and a low unit cost are why cheap big-tank storage became standard in solar thermal plants.

The price is low heat storage density: the same heat needs several times the salt, compensated by bigger tanks and wider spans, so the economics depend on the scale effect of the bigger the tank the better, and small systems cannot amortize the fixed cost of tanks, pumps and trace heating. The other price is that temperature cannot rise for free: the ceiling is set by nitrate thermal stability, and beyond it decomposition starts, giving off gas and corrosive species.

#### Mixed salt lowers the freezing point
Pure nitrates freeze high - a sodium potassium mix at roughly 6:4 brings the freezing point down to the 220°C order; freezing is an accident, a frozen plug in the piping, and it is the top operating risk, so trace heating and overnight insulation are running discipline.

The mixing ratio is not arbitrary: the freezing point varies with composition and is lowest near the eutectic point; drift the ratio and the freezing point climbs, thinning the anti-freeze margin. Freeze protection comes as a set: electric trace heating on pipes and valves, tank insulation with bottom heaters, and draining or warm circulation on shutdown. Operation must also watch for freezing point drift - the salt decomposes at high temperature over time and absorbs impurities, moving both the freezing point and the corrosiveness.

#### The battery role in a solar thermal plant
By day the solar field concentrates heat into the molten salt, and at night the salt boiler raises steam for power - 24-hour generation rests on this tank of salt; thermal plants replace part of their coal firing with molten salt for peaking, and storage retrofit is extending into the existing fleet.

The system is two tanks and one loop: the cold tank holds low-temperature salt and the hot tank holds high-temperature salt; charging heats cold salt through the receiver into the hot tank, and discharging sends hot salt through a heat exchanger to make steam and back to the cold tank. Bigger tanks and wider spans store more electricity; the storage duration of a solar thermal plant is commonly quoted in hours, essentially the ratio of hot tank capacity to generation power. The watershed between the two accounting lines is duration: for an evening peak of a few hours, PV with batteries is more efficient, while across a day-night cycle or longer the marginal cost of a hot tank is lower.

#### Tank materials and operating maintenance
Molten salt does not burn or explode, but it is picky about materials: high-temperature nitrate oxidizes and corrodes carbon steel, so hot tanks and hot piping usually use stainless steel or a protective lining while cold sections can use low-alloy steel; weld quality and thermal stress decide tank life, and heating and cooling follow slow procedures.

The system also handles a few things: venting and moisture - water in the salt vaporizes as it heats and causes pressure swings; pumps and valves - a high-temperature molten salt pump must resist heat and particle wear; freeze-plug emergencies - once frozen, heat the sections in turn to melt it and never force the pump. These operating details define the barrier: the material is cheap and the hard part is running a high-temperature heat system steadily for years.

### 使用场景
**什么时候用**

- Tower and trough solar thermal plant storage, thermal power flexibility storage retrofit, industrial waste heat recovery and large storage tanks
- Industrial steam substitution - chemical, food and other sites needing steady steam

**什么时候不用**

- Small distributed storage - tank and trace heating costs do not pay off
- Low-temperature storage below the freezing point - choose water, heat transfer oil or a phase change material
- Scenes needing fast response and high energy density - molten salt heats slowly with low storage density, and a battery suits better

### 容易混淆
- vs **pcm phase change material**：Two storage routes, sensible and latent - a PCM absorbs and releases heat through phase change (high volumetric capacity at constant temperature) and molten salt stores sensible heat over a span (cheap and large-scale); precision at small capacity, rough scale at large capacity.
- vs **li-electrolyte**：The divide of heat storage and electricity storage - molten salt stores heat and an electrolyte carries electricity; a solar thermal plant is a thermodynamic generation route, a separate technology tree from PV plus batteries.
- vs **heat transfer oil**：Both are solar thermal transfer and storage media - oil freezes low, pumps at room temperature and starts fast, but its high-temperature ceiling is clearly below molten salt, it cokes easily and costs more; salt reaches higher and is cheaper, at the price of trace heating against freezing - the trade of easy start against a high ceiling.

### 选择题
The most critical physical reason a solar thermal plant uses molten salt rather than water as the storage medium is?
- A. Salt is cheaper
- B. At atmospheric pressure the liquid ceiling of water is only 100°C (higher needs pressurization) while molten salt works as a liquid to 565°C near atmospheric pressure - high-temperature storage needs no pressure vessel
- C. Salt conducts heat faster
- D. Water would evaporate away

答案: B

解析: The working temperature against pressure penalty of a storage medium is the engineering knot - high-temperature water requires a pressure vessel, losing on both cost and safety; molten salt has a wide liquid window near atmospheric pressure, which is where the cost-effective answer for high-temperature storage comes from.

### 接下来学什么
- [[pcm]] —— the contrast of the latent heat route
- [[thermoelectric]] —— another route from heat to electricity

### 来源
- GB/T 34352 and related molten salt storage standard system (general)
- Binary salt ratios and freezing point orders are general industry practice (as of 2026-10)
