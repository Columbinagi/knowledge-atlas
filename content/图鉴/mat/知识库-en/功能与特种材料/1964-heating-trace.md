## 1964. Electric Heat Tracing Cable

- id: `heating-trace`
- 主题: `t7`

### 是什么
An electric heat tracing cable is a special cable that gives a pipe "body-hugging heating" — "a heated coat for pipes afraid of freezing". The typical construction is two parallel busbars sandwiching a conductive heating core, wrapped outside in turn by an insulating layer, a metal braid shield and an outer sheath; when energized the core heats, the heat passes through the pipe wall to the medium inside, and the insulation layer locks the heat in. By heating core there are two families: a self-regulating tape's core is a PTC conductive polymer composite that adjusts power automatically with temperature; a constant wattage tape's core is a nickel-chromium resistance wire with fixed output power that needs external temperature control. Maintain temperatures commonly sit in the tens of degrees Celsius, high-temperature types reach a hundred degrees or more; forms are mainly flat tape and round cable, delivered by power, voltage, sheath material and explosion-proof rating.

### 别名
Heat tracing tape, tracing cable, self-regulating heat trace

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Electric heat tracing cable: PTC self-regulating pipe tracing"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Heat tracing cable: a heated coat for pipes</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">PTC core adjusts power itself</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Colder means hotter, hotter means cooler</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Electrical anti-freeze and temperature keeping</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话
A self-regulating tape's core adjusts power automatically with temperature.

### 演示注解
Figure note: the PTC core adjusts power itself.

### 正文分点
#### PTC core self-regulating
The self-regulating tape's core is a PTC polymer composite: conductive particles such as carbon black are dispersed in a polymer matrix, the particles build paths, and current makes it heat. As temperature rises the polymer expands, particle contacts are pulled apart, resistance rises and power falls; as temperature falls it contracts, paths recover and power climbs again — the material is its own sensor, with no extra thermostat needed as a fallback. So a cold pipe section automatically gets more heat and a hot section less, and temperature naturally evens out along a long line. The rated knee temperature is where power starts to drop steeply, and the maintain temperature usually sits near it; the cost is a large starting current — cold resistance is low and the current in the first moments can be several times the steady value, so breaker selection and circuit length must be reckoned on the manufacturer's starting-current data.

#### Constant wattage versus self-regulating
Constant wattage takes another road: the heating core is a nickel-chromium alloy resistance wire whose resistance barely changes with temperature, so power per unit length is fixed and output depends only on whether it is energized. It has no "retire when hot" ability of its own and must be paired with a thermostat or loop overtemperature protection; damaged insulation or overlapping tape both risk overheating. Its strengths are high power and long single circuits, so it fits long transmission pipelines and high maintain temperatures. Selection is usually split by pipe layout: short pipe runs with many fittings, mixed routing and on-site cutting choose self-regulating tape; long lines, high maintain temperature and large power demand choose constant wattage or series constant wattage, with thermostats and alarms. The two routes have different installation taboos — do not mix them.

#### Installation and protection points
Installation is either laid flat or wrapped: on straight runs the tape is laid flat along the pipe wall and fixed with heat-resistant tape or ties, then covered with aluminium foil tape to spread the heat; valves, flanges and elbows lose a lot of heat, so they get extra wrapping by fitting circumference. Insulation is half of this system — tracing power is sized on the heat loss at maintain temperature, and if the insulation is damp or too thin, no amount of power will hold the temperature. The electrical end needs proper cold-lead termination, end sealing and grounding: self-regulating tape may cross and overlap, constant wattage tape must never overlap; hazardous areas require the metal braid shield and grounding per explosion-proof rules. Measure insulation resistance before energizing, and after installation do a no-load test run and then watch the heat-up curve — do not throw full load at it first.

#### Selection and power sizing
Sizing means three calculations. The first is maintain temperature: the lowest temperature the medium needs to stay unfrozen and uncondensed, plus safety margin, plus allowance for insulation ageing. The second is heat loss: the lowest ambient temperature, pipe diameter and insulation thickness decide heat loss per metre of pipe, and the tape's rated power is chosen against it — rated power is usually calibrated at a specific ambient temperature, so cold environments need the manufacturer's curve. The third is circuit length and starting current: the length of one self-regulating circuit is limited by starting current and voltage drop, and too long means weak power at the far end and difficult protection. With the three done, choose sheath material and explosion-proof rating — do not pick a model first and then bend the numbers to it.

### 使用场景
**什么时候用**

- Freeze protection for fire-fighting water pipes and instrument lines
- Temperature keeping on chemical pipes
- Roof eave snow melting
- Tracing and anti-condensation for tank farms, valves and flanges — fittings lose much heat, so wrapped sections are sized separately
- Temperature keeping on lines carrying high-pour-point media (heavy oil, bitumen types)

**什么时候不用**

- Long distance with large heat load — steam tracing is more economical
- Process loops needing precise constant temperature — self-regulating tape is proportional control with limited accuracy; use constant wattage tape with a thermostat
- Bare tape without explosion-proof construction in flammable gas atmospheres — choose a model with braid shield and explosion-proof certification

### 容易混淆
- vs **pcm**：PCM regulates temperature passively by absorbing and releasing latent heat, the heat tracing cable supplies heat actively by current — different energy sources.
- vs **mica-tape**：Mica tape is passive protection with fire-resistant insulation, the heat tracing cable actively heats and holds temperature — a division of labour among electrical functional materials.
- vs **nicr8020**：Nichrome alloy is the bare heating-wire material for heating elements, the heat tracing cable is the finished tape with insulation and shielding — a constant wattage core is nichrome, but bare wire cannot be stuck on a pipe; it needs insulation, shielding and a sheath to become a cable.

### 选择题
Why does a self-regulating heat trace run "colder means hotter, hotter means cooler"?
- A. The PTC polymer expands and contracts with heat, changing the conductive paths — resistance varies with temperature, which is power regulation
- B. There is a temperature sensor inside switching it on and off
- C. The tape cuts power automatically at intervals
- D. It is adjusted by an external thermostat knob

答案: A

解析: The core is a PTC polymer conductive composite — temperature rises, volume expands, conductive paths break, resistance grows, power falls automatically; temperature drops, it contracts, paths recover, power climbs — the material is its own sensor.

### 接下来学什么
- [[pcm]] —— compare against phase change materials
- [[mica-tape]] —— compare against mica tape

### 来源
- Industry consensus (as of 2026-10)
