## 1190. Gas-sensing Ceramic

- id: `gas-sensor-ceramic`
- 主题: `t4`
- 分类: `c18`

### 是什么
A gas-sensing ceramic is a semiconductor ceramic whose resistance changes with the concentration of a target gas — tin oxide and zinc oxide are the representatives, adsorbed gas on the surface changes the conductance, the nose body of an "electronic nose". The device is a combination of sensitive body, heater and electrodes: a small chip or bead of porous semiconductor ceramic is sintered between electrodes, with a heater wire buried beneath or inside to hold the sensitive body at a working temperature of 200–400°C. The mechanism is surface chemistry: in clean air oxygen adsorbs on the surface and takes electrons away, leaving the body at high resistance; when a reducing gas arrives it reacts with the adsorbed oxygen and gives the electrons back, the resistance drops, and the change is converted into a concentration. Its strength is being cheap, sensitive and durable; its weakness is broad response — it answers many gases at once, and selectivity must come from doping and temperature tuning.

### 别名
Semiconductor gas-sensing ceramic, metal oxide gas sensor, SnO2 gas-sensing element

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Gas-sensing ceramic diagram: adsorbed oxygen on the surface captures electrons and gives high resistance; a reducing gas reacts with the adsorbed oxygen, releases electrons and lowers the resistance; heating to two to four hundred degrees doubles as a sensitivity and selectivity knob — the nose of a gas alarm"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Gas-sensing ceramic: gas becomes resistance</text><line x1="40" y1="112" x2="180" y2="112" stroke="var(--border)" stroke-width="2"/><text x="110" y="102" text-anchor="middle" font-size="12" fill="var(--text-3)">Sensing surface</text><circle cx="70" cy="100" r="5" fill="var(--orange)"/><circle cx="120" cy="100" r="5" fill="var(--orange)"/><circle cx="160" cy="100" r="5" fill="var(--orange)"/><text x="70" y="88" text-anchor="middle" font-size="12" fill="var(--orange)">O⁻ grabs e⁻</text><text x="110" y="134" text-anchor="middle" font-size="12" fill="var(--text-2)">Clean air: high R</text><line x1="196" y1="100" x2="222" y2="100" stroke="var(--border)" stroke-width="1.5"/><text x="209" y="90" text-anchor="middle" font-size="12" fill="var(--text-3)">Feed</text><text x="209" y="114" text-anchor="middle" font-size="12" fill="var(--text-3)">CO/CH4</text><line x1="240" y1="112" x2="376" y2="112" stroke="var(--border)" stroke-width="2"/><circle cx="270" cy="100" r="5" fill="var(--orange)"/><circle cx="330" cy="100" r="5" fill="var(--orange)"/><text x="300" y="88" text-anchor="middle" font-size="12" fill="var(--brand)">e⁻ released →</text><text x="308" y="134" text-anchor="middle" font-size="12" fill="var(--brand)">Target gas: R drops</text><text x="200" y="164" text-anchor="middle" font-size="12" fill="var(--text-2)">Heater required (200–400°C): temperature = rate + selectivity knob</text><text x="200" y="184" text-anchor="middle" font-size="12" fill="var(--text-3)">SnO2 is the all-round nose; ppb and no-cal go to EC/optical</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Home gas alarms and breathalyzers — the low-cost broad nose</text></svg>
```

### 一句话
Adsorbed oxygen on the surface captures electrons and raises resistance, a reducing gas reacts with that oxygen, releases electrons and lowers resistance — gas concentration is converted into a resistance change; heating to 200–400°C doubles as the sensitivity and selectivity knob, and gas alarms rely on it to smell.

### 演示注解
Figure note: the orange dots on the left surface are the electron-grabbing adsorbed oxygen at high resistance; after CO is fed in, the reaction on the right surface releases electrons and the resistance drops — three steps of the mechanism in one picture.

### 正文分点
#### The three-step mechanism of "adsorbed oxygen, reaction, resistance change"
Surface-adsorbed oxygen captures electrons and raises resistance; a reducing gas (CO, methane, alcohol) reacts with the adsorbed oxygen, releases electrons and lowers resistance — gas concentration is converted into a resistance change; heating to 200–400°C speeds the surface reaction, which is why such elements must come with a heater. Every step of the chain can be tuned: grain size and porosity decide how much surface there is, and finer means more sensitive; doping with precious metals catalyzes the surface reaction, adding Pt/Pd raises sensitivity and shortens response; working temperature sets the reaction rate and which gas dominates. The same SnO2, made with different grains and different catalysts, can differ several times over in performance.

#### Tin oxide is the "universal nostril"
SnO2 has a wide band gap and high surface activity — it responds to CO, natural gas, alcohol and hydrogen, and the household gas alarm and the breathalyzer are both built on it at bottom; selectivity is tuned by "doping plus working temperature" (adding Pt/Pd raises sensitivity, changing the temperature window changes the target). "Broad spectrum" cuts both ways: a household alarm wants exactly "smell any combustible gas and alarm", with no need to tell methane from propane; but to measure concentration or identify species, a single SnO2 is not enough and several differently doped elements must form an array with algorithmic recognition — the basic idea of the electronic nose. The other route is to change the material: ZnO and WO3 each have their preferences, and a better-matched system is chosen for a specific target.

#### Division of labor with other sensing ceramics
ZnO varistor (voltage protection), NTC/PTC thermistor (temperature measurement), gas sensor (gas identification) — the same family of metal oxide semiconductors splits by "what physical quantity it responds to"; the core variable of a gas sensor is the atmosphere, of a thermistor temperature, of a varistor voltage. Behind them is the same physics: carrier concentration is sensitive to external disturbance, and whether that disturbance is voltage, temperature or adsorbed gas makes a different device. That clue is practical for selection: do not use a gas sensor to measure temperature, since it is temperature sensitive but that is interference; do not expect a gas sensor to stop a surge, since it responds to chemical adsorption. Conversely, the biggest interference source for a gas sensor is exactly temperature and humidity.

#### Drift and calibration
The soft spot of a gas-sensing element is drift: the sensitive body works at high temperature for a long time, grains grow, carbon deposits or poisoning build up on the surface, and the baseline resistance creeps; change the humidity and the amount of adsorbed water changes too. What shows up is a reading that is lower year after year at the same concentration, or different morning and evening. Engineering therefore leaves room for calibration and compensation: factory calibration, periodic calibration with a standard gas, or compensation with temperature and humidity sensors. Household alarms are usually built as "maintenance-free, replace the whole unit at end of life", relying on a relaxed threshold and alarming rather than measuring; industrial and automotive use needs quantification and must accept periodic calibration. High-accuracy sites without calibration therefore move to electrochemical or optical solutions.

### 使用场景
**什么时候用**

- Household gas alarms, carbon monoxide alarms — low-cost broad-spectrum detection
- Vehicle cabin air quality, breathalyzers, chemical leak monitoring
- Combustion monitoring and leak detection in appliances and HVAC equipment (cost-sensitive mass production)

**什么时候不用**

- High-accuracy ppb-level trace detection — electrochemical or infrared optical sensors are more accurate
- Long-term no-calibration scenarios — gas-sensing elements drift and need periodic calibration
- Where the gas species or exact concentration must be resolved — a single element lacks selectivity and needs an array plus algorithms or a different principle

### 容易混淆
- vs **zno-varistor**：both are zinc oxide with opposite duties — a varistor responds to a voltage surge (lightning and surge protection), a gas-sensing ceramic responds to gas adsorption (alarm); same material family, entirely different mechanism and use.
- vs **ntc**：the difference between thermistor and gas sensor — NTC resistance changes with temperature (measures temperature), gas sensor resistance changes with gas concentration (measures atmosphere); both have heaters as standard, but one suffers temperature interference and the other works because of temperature.
- vs **catalytic bead**：two principles for detecting combustible gas — catalytic combustion burns the gas on a catalytic bead, releases heat and measures the resistance change, with stable output and a wide range, but it needs oxygen and is poisoned by sulfur compounds; the semiconductor gas sensor measures low-concentration leaks, cheap and sensitive, yet easily affected by humidity and drift.

### 选择题
A semiconductor gas-sensing element must be heated to 200–400°C while working, mainly because?
- A. To keep the element from frost cracking
- B. To speed the reaction between adsorbed surface oxygen and the target gas — at low temperature the surface reaction is slow, the response sluggish and the recovery slow; the working temperature also doubles as a "selectivity knob"
- C. To eliminate static charge
- D. To prevent oxidation

答案: B

解析: The essence of gas sensing is a surface chemical reaction — temperature is the reaction rate constant; different gases have different optimum response temperatures, so choosing the working temperature is an engineering means for both sensitivity and selectivity, and it is the main reason these oxide gas-sensing elements burn power.

### 接下来学什么
- [[zno-varistor]] —— the boundary of the varistor family
- [[ntc]] —— the comparison point of the thermistor family

### 来源
- Metal oxide gas-sensing mechanism is common industry practice (as of 2026-10)
