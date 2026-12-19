## 470. Constantan

- id: `constantan`
- 主题: `t1`
- 分类: `c6`

### 是什么
Constantan is a resistance alloy based mainly on copper and nickel; the usual ratio is about 55% copper and 45% nickel (hence the alias CuNi40), with a little manganese, iron and the like to trim the temperature coefficient. It belongs to the family of precision resistance alloys: near room temperature the resistance temperature coefficient is trimmed to almost zero (typically the ±10 ppm/°C class), so over a few tens of degrees the resistance value barely moves; resistivity is about 0.49 μΩ·m, more than twenty times that of pure copper, so a few millimeters of fine wire already gives a usable resistance. It has three faces: the resistance body of precision resistors and shunts, the sensitive grid of strain gages, and the negative leg of copper-constantan thermocouples. The division of labor with manganin is industry practice: manganin has a small thermoelectric potential against copper and suits standard resistors, where parasitic thermal EMF is a nuisance; constantan has higher resistivity and a stable strain gage factor, so it suits strain gages and temperature measurement better. Delivery form is wire, strip and foil, supplied in the annealed soft state.

### 别名
Constantan, CuNi40

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Constantan schematic: Cu-Ni precision resistor and strain gage material"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Constantan: resistance alloy with zero drift</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Cu-Ni halves cancel drift</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Standard resistors, strain gages</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Industry standard</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Constantan: precision Cu-Ni resistor and strain gage material</text></svg>
```

### 一句话
Half copper, half nickel, zero drift —— the alloy of "stays the same" for standard resistors and strain gages.

### 演示注解
Figure note: half copper and half nickel make the drift cross zero.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Cu</b><small>Cu 55%</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="2"><b>Ni</b><small>Ni 45%</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="3"><b>α</b><small>Drift near zero</small></div>
</div>
```

1. Cu55：Copper as the base —— carrier of conduction and workability
2. Ni45：Nickel —— pulls the resistance temperature coefficient to zero
3. α：Temperature coefficient ±10 ppm/°C —— the identity card of a precision resistor

### 正文分点
#### The Zero-Temperature-Coefficient Recipe Point
The resistance temperature coefficient describes how much the resistance changes when the temperature moves by one degree. Pure copper has a positive coefficient, so resistance rises as temperature rises; nickel is positive too, but near a particular copper-nickel ratio the coefficient crosses zero: around about 55% copper and 45% nickel the positive and negative contributions cancel, the curve passes through zero, and a little manganese and iron then flatten the crossing point so the coefficient settles into the ±10 ppm/°C class. That means a 50°C temperature change moves resistance by less than about a thousandth, which is good enough for measurement and standard instruments. The recipe point is narrow: a bit more nickel or a bit more manganese pushes the coefficient positive or negative, so constantan grades specify both a composition range and a coefficient class, and both must be written on an order —— one name alone is not enough.

#### The Core of a Strain Gage
A strain gage measures the small deformation of a part under load: a metal grid is bonded to the surface, the part deforms, the grid stretches with it, its resistance changes, and the circuit reads the strain. Grid wire must meet three requirements: resistivity high enough that a few millimeters of fine wire reaches several hundred ohms, a strain gage factor that is stable and close to constant so strain and resistance change stay linear, and a low temperature coefficient so that ambient temperature does not leak into the strain signal. Constantan satisfies all three: resistivity about 0.49 μΩ·m (about 29 times that of copper), a gage factor near 2 and stable, and a temperature coefficient already trimmed near zero. Foil strain gages etch constantan foil into a grid shape and then add a backing and leads, and that is the most common construction today. Bonding technique, adhesive layers and temperature compensation matter just as much to accuracy; the material is only one link.

#### The Other Identity: A Thermocouple Leg
Two different metals joined into a loop develop a thermoelectric potential when their junctions sit at different temperatures, and thermocouples measure temperature on that principle. Constantan has a relatively large thermoelectric potential against copper: in precision resistors that is a defect —— uneven temperatures in the circuit produce parasitic EMF that disturbs microvolt signals —— but in thermometry it becomes an advantage: the copper-constantan thermocouple (type T) is sensitive in the low-temperature range, around the 40 μV/°C level near room temperature, and handles cryogenic temperatures from a few kelvin to one or two hundred kelvin well, with good drift and stability. It also pairs with iron and with nickel-chromium as type J and type E thermocouples, and type E has the highest sensitivity among common thermocouples. The price is that constantan oxidizes noticeably above 400°C and its long-term stability drops, so the high-temperature range switches to nickel-chromium / nickel-silicon alloys; that is exactly why constantan's thermometry territory is mainly low and medium temperature.

#### Division of Labor with Manganin
Manganin and constantan are often mentioned together because both are copper-base precision resistance alloys with a coefficient near zero, but the division of labor is clear. Manganin is a copper-manganese-nickel system, its coefficient is pressed just as low, and its thermoelectric potential against copper is small, so in standard resistors and shunts the parasitic EMF from temperature differences between terminals and body is small and the measurement is cleaner; its resistivity is a little lower than constantan's and its long-term stability is good, which suits references and precision shunts. Constantan's edge is higher resistivity, better workability and a good strain gage factor, which suits strain gage grids and thermocouple negative legs. Choose by asking the use first: standard resistors that fear thermal EMF and want long-term stability go to manganin; strain measurement and thermocouple pairing go to constantan. Neither suits high-power heating elements —— that is nickel-chromium territory.

### 使用场景
**什么时候用**

- Precision resistors and shunts
- Strain gage grids
- Copper-constantan thermocouple negative leg
Low-temperature measurement and sensor circuits needing low drift (type T thermocouples)
Foil strain gages to be etched into a grid shape and sensor elastic bodies

**什么时候不用**

- High-power resistors —— under self-heating the alloy cost is not worth it
Above 400°C for thermometry or heating elements —— oxidation and stability rule it out; switch to nickel-chromium
Structural parts in strongly corrosive media —— constantan is a functional alloy, not for load bearing or corrosion protection

### 容易混淆
- vs **t2-copper**：T2 copper is high-conductivity (current flows and heat rises fast), while constantan is high-resistivity (stable, controllable dissipation) —— "conduction limit" versus "resistance stability".
- vs **thermocouple-alloy**：the positive leg of a type K couple is nickel-chromium (thermoelectric potential as signal), while constantan is often the negative partner —— within the thermocouple family the split is by polarity.
- vs **nicr8020**：NiCr80/20 is a resistance-heating alloy (high resistivity, high-temperature oxidation resistance, used for heating wire), while constantan is a precision resistance alloy (coefficient near zero, used for measurement and strain) —— "heating" versus "measuring" resistance materials.

### 选择题
Why is constantan suited to strain gages?
- A. Constantan is a half-copper half-nickel alloy —— its resistance temperature coefficient is near zero, so temperature swings do not disturb the strain signal, and its strain gage factor is stable
- B. Constantan is a pure nickel wire
- C. Constantan gets more resistive the hotter it is
- D. Constantan is a semiconductor

答案: A

解析: With half copper and half nickel the resistance temperature coefficient approaches zero —— temperature swings do not disturb the strain signal; at the same time the resistance strain gage factor is stable and micro-strain reads out linearly.

### 接下来学什么
- [[t2-copper]] —— pure copper comparison
- [[thermocouple-alloy]] —— thermocouple alloy comparison

### 来源
- Industry consensus (as of 2026-11)
