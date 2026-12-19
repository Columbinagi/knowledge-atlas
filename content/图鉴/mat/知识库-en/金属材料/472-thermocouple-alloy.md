## 472. NiCr-NiSi Thermocouple Alloy

- id: `thermocouple-alloy`
- 主题: `t1`
- 分类: `c6`

### 是什么
K-type thermocouple alloy is the classic thermometry combination of a NiCr positive leg and a NiSi negative leg —— the Seebeck coefficient difference is large and linear: the workhorse of industrial thermometry from -200°C to 1100°C, same family as the resistance-heating alloys but with the opposite goal (it wants electromotive force, not heat). The "K" is a grade number: two nickel-base alloy wires of different composition are welded into a junction at one end, and when the hot end and the cold end differ in temperature the loop develops a millivolt signal corresponding to the temperature difference; the positive leg is NiCr 10 (NiCr10), the negative leg is NiSi 3 (NiSi3), and the EMF comes from the difference in the work function of the electrons in these two solid solutions. It is cheap, linear, and oxidation-resistant up to a thousand degrees, the most used grade in thermocouples; its weakness is medium accuracy and slow drift in long-term high-temperature service, so it is mostly used for industrial process thermometry rather than precision metering.

### 别名
K-type thermocouple wire, NiCr-NiSi, thermocouple K

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="NiCr-NiSi thermocouple schematic: industrial thermocouple wire"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">K-type thermocouple wire: workhorse of industrial thermometry</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">NiCr positive + NiSi negative</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">-200 to 1100°C</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Industry standard</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">NiCr-NiSi thermocouple schematic: industrial thermocouple wire</text></svg>
```

### 一句话
NiCr versus NiSi —— the industrial thermocouple wire that wants EMF, not heat.

### 演示注解
Figure note: NiCr positive + NiSi negative.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>NiCr10</b><small>Positive</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="2"><b>NiSi3</b><small>Negative</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="3"><b>μV</b><small>Thermoelectric potential</small></div>
</div>
```

1. NiCr10：Positive leg of NiCr10 —— the thermoelectric potential and the oxidation resistance
2. NiSi3：Negative leg of NiSi3 —— composition tuned for potential and good linearity
3. 41 μV/°C：Seebeck coefficient grade —— about 41 microvolts per degree

### 正文分点
#### The Seebeck Effect Formula
The thermocouple voltage comes from the Seebeck effect: under the same temperature gradient, electrons in different alloys diffuse at different speeds, and a potential difference builds up at the junction —— the greater the composition difference between the two wires, the more stable that difference and the better the signal.

Positive leg NiCr10 —— chromium raises the Seebeck potential, and the NiCr solid solution resists oxidation so the signal does not drift in high-temperature flue gas for long periods; chromium is held at the 10% grade, the compromise between "enough potential" and "stable structure". Negative leg NiSi3 paired against the positive leg, the two Seebeck coefficients add up with one positive and one negative, and the loop gives about 41 microvolts per degree of readable signal. The recipe is designed not for one wire but for the pair over a wide temperature range.

#### Oxidation Resistance of the Wire
The wire has to spend months in high-temperature flue gas, furnace chambers and pipes; oxidation resistance is its lifetime.

Negative leg NiSi3 —— silicon tunes the potential to match the positive leg, and magnesium-aluminium micro-adjustments suppress drift; silicon helps form a dense oxide film on nickel that keeps oxygen at the surface. The soft spot of a K-type couple is also oxidation: the chromium of the positive leg oxidizes selectively in lean-oxygen or reducing atmospheres, and once chromium runs the Seebeck coefficient shifts and readings slowly fall —— that is the drift. So the atmosphere must be checked first: it lasts in oxidizing atmospheres, but reducing, sulphur-bearing or vacuum conditions need a protective tube, or a more resistant couple type.

#### The Linear Industrial Account
The EMF-temperature relation is close to linear —— easy to convert by table, friendly to gauge calibration, and industrial thermometry cares most about that linearity and stability.

The actual calibration table is not a strictly straight line: the low-temperature slope is a little low, the middle is flat, and it bends again near the upper limit; in engineering the whole curve is made into a table, or the gauge fits a polynomial, with the error held inside the tolerance of the table. Another benefit of good linearity is interchangeability: for the same grade a wire from any maker reads the same on any gauge, which makes the K-type the default support of instrument makers. For higher accuracy go to standard couples or resistance thermometers, but cost and response speed are another account.

#### Cold End and Assembly
The thermocouple measures the difference between the hot end and the cold end, not absolute temperature: the terminals at the gauge are the cold end, and when its temperature changes the reading changes with it, so cold-end compensation is a must —— modern gauges build in a temperature sensor to add the cold-end temperature back, and early ones used an ice bottle or a compensating lead.

Assembly is the other half of the work: the two wires are welded into one point at the hot end (butt weld or twisted weld), the weld must be small and round, avoiding short circuits and thermal inertia; outside go insulating beads, a protective tube and a terminal box; the protective tube decides the corrosion and temperature limits, and the insulation resistance decides whether the signal leaks. Sheathed couples press the wire, insulation powder and metal sleeve into one piece —— thin, bendable and fast to respond, the common form in pipes and cramped spaces.

### 使用场景
**什么时候用**

- -200°C to 1100°C industrial thermometry
- Furnace and pipe temperature sensing
- Assembled couple with a sheathed protective tube
- Continuous temperature monitoring in oxidizing furnace kilns (heat treatment furnaces, annealing lines)
- Remote temperature signal transmission with compensating leads (local gauge cabinet display)

**什么时候不用**

- Long-term use in reducing atmospheres —— the chromium of the positive leg oxidizes first and drifts
- Continuous thermometry above 1100°C —— switch to type B, type S and other noble-metal couples
- Metering that needs higher accuracy —— switch to standard couples or platinum resistance thermometers

### 容易混淆
- vs **nicr8020**：the NiCr resistance-heating alloy wants to generate heat (high resistivity), the K-type positive leg NiCr wants thermoelectric potential —— same family, opposite goals.
- vs **constantan**：copper-constantan couples are sensitive at low temperature (the -200°C range), the K-type is the main force in the middle and high range —— a division of the thermometry range.
- vs **N-type**：the N-type is an improved version of the K-type —— silicon added to the positive leg and magnesium to the negative, with less long-term high-temperature drift; the K-type is cheap and general, the N-type is one grade more expensive and used in long-term high-temperature metering and furnace kilns.

### 选择题
Why does the K-type couple use NiCr versus NiSi?
- A. K-type thermocouple wire is a heating wire
- B. The K-type couple is a thermometry thermocouple —— the EMF across the two legs of NiCr and NiSi is the signal
- C. The K-type couple measures temperature by resistance
- D. The K-type couple can only measure low temperature

答案: B

解析: The difference between the two legs produces enough Seebeck EMF (41 μV/°C grade) and each resists oxidation —— the nickel-base alloys do not drift in high temperature, and the EMF-temperature relation is linear.

### 接下来学什么
- [[nicr8020]] —— NiCr resistance-heating alloy comparison
- [[constantan]] —— constantan comparison

### 来源
- Industry consensus (as of 2026-11)
