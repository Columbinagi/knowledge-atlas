## 1279. Ceramic Heat Storage Ball

- id: `heat-storage-ball`
- 主题: `t4`
- 分类: `c28`

### 是什么
A ceramic heat storage ball is a small thermal battery in the regenerator of a regenerative thermal oxidizer — exhaust gas comes in and takes up heat, fresh air comes in and releases it, and a valve reversal completes one relay of heat. It is the core heat-storage medium of an RTO: ceramic balls are dumped into a bed, the exhaust gas first passes through the hot bed and is preheated, then enters the combustion chamber and is oxidized, and the hot clean gas then passes through another cold bed and stores its heat there; when the valve reverses, the two beds swap roles and the heat is carried back and forth. The two premises for choosing it are high-temperature resistance and thermal shock resistance — surviving repeated hot-cold cycling without cracking is what holds up long-term reversal. Besides spheres there are modified shapes such as short rings and saddles, the material is mainly high-alumina and mullite, and the ball diameter is matched to the furnace type and resistance.

### 别名
Heat storage ball, RTO ceramic ball, heat storage medium

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="RTO heat storage ball system (general)"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Ceramic heat storage ball: a small battery</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Exhaust in stores heat, air out releases</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Heat capacity × conductivity; cycling life</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Ball size matched to reversal period</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Stores heat — not a mass-transfer packing</text></svg>
```

### 一句话
A small thermal battery in the RTO regenerator, relaying heat uptake and release with each reversal.

### 演示注解
Figure note: exhaust in takes up heat, fresh air in releases it, reversal relays it.

### 正文分点
#### Storing heat is not mass transfer
Random packing such as Raschig and Pall rings exists to bring gas and liquid into thorough contact for mass transfer and reaction; a heat storage ball exists to take up, hold and release heat — high heat capacity, high thermal conductivity and surviving repeated hot-cold cycling without cracking are the real business. The two look geometrically similar but the selection logic is wholly different. Mass-transfer packing is compared on effective surface area per unit volume and pressure drop; a heat-storage medium is compared on stored heat per unit volume, how fast heat is exchanged and cycling life. In the thermal account of a regenerator bed, the bulk density and specific heat of the balls decide how much heat a given volume can hold, the ball diameter and gas velocity decide whether the heat can be fully charged and fully discharged before the reversal, and the height of a packing layer is instead set by the number of transfer units. The metrics do not overlap, so the two cannot be swapped.

#### Matching ball diameter to reversal period
Small balls store heat fast (large surface area, short heat penetration distance) but offer high gas resistance and trap dust and clog easily — ball diameter and reversal period must be matched in design, with a reversal every few tens of seconds: reverse too fast and the heat is not fully stored, too slow and the balls are saturated and the release decays. Balancing resistance against storage efficiency is the core selection account. Heat exchange runs as gas sweeps the surface and heat then travels toward the ball center; the larger the ball, the slower the center follows a hot-cold change and the thinner the effective storage layer, while the smaller the ball, the higher the resistance of the same bed and the higher the fan energy. The reversal period must fall in the window where the bed is essentially charged and discharged but not yet saturated; in engineering it is computed from air volume, bed height and ball diameter and then trimmed during commissioning. The other cost of small balls is that they clog more readily with dust and condensate in the exhaust, so the ash-cleaning interval is shorter.

#### Material and duty
The RTO runs at eight hundred to one thousand one hundred degrees with hot-cold cycling at every reversal — high-alumina and mullite balls resist thermal shock and oxidation, and every reversal is a thermal-shock test; the main maintenance items in service are dust buildup and clogging, with periodic reverse blowing and inspection standard practice. Material choice turns on three things: the temperature rating must cover the furnace temperature with margin, thermal expansion must be low and thermal shock resistance good, and the ball must not be attacked by acid or alkali components in the exhaust at high temperature. High-alumina balls carry more alumina and rank a grade higher in temperature and corrosion resistance; mullite balls are better in thermal shock stability, and the two are traded off by duty. Exhaust composition decides life — gas containing alkali metals and halogens attacks the ball surface, so the material must be checked against the actual medium rather than against temperature alone.

#### Balls versus honeycomb
Balls are not the only RTO heat-storage medium: dumped balls, honeycomb ceramic blocks and structured corrugated sheets are all in use. The ball bed is cheap, tolerant of blockage and easy to load, and does not clog fatally when the exhaust carries dust or condensate; its weakness is high resistance for the same heat-exchange area and a heavy bed, so fan energy is high. Honeycomb and structured media have straight channels, low resistance and a large heat-exchange area per unit volume, suiting large air volume and clean exhaust, but they clog easily, suffer local overheating and demand careful loading. The basic order of selection is to look at how clean the exhaust is first, then compare resistance and footprint, and finally work out investment and replacement cost — the ball bed holds its ground where the duty is dirty, small and has to last.

### 使用场景
**什么时候用**

- RTO regenerative thermal oxidizers — the heat-recovery core of organic exhaust treatment
- High-temperature air preheating and hot blast stoves — the general choice for reversing regenerator duty
- Organic exhaust treatment carrying dust or condensate — a dumped ball bed tolerates fouling and can be replaced locally

**什么时候不用**

- Scrubbing towers needing gas-liquid contact — that is the mass-transfer home ground of random packing
- Ball mill grinding duty — grinding media need hardness and wear metrics
- Clean exhaust at large air volume and ultra-low pressure drop — honeycomb or structured media offer lower resistance

### 容易混淆
- vs **ceramic-random-packing**：Random packing pursues specific surface area for gas-liquid mass-transfer contact, a heat storage ball pursues heat capacity and conductivity for taking up, holding and releasing heat — similar geometry, wholly different mission and metrics.
- vs **alumina-grinding-ball**：A grinding ball works by being a hard abrasive (the media in a mill jar), a heat storage ball works by storing heat (the medium in a regenerator) — both ceramic balls, one a hammer and one a battery.
- vs **honeycomb-substrate**：A honeycomb substrate is a reactor skeleton of straight channels with catalyst coated on the walls, a heat storage ball is a medium dumped into a bed to store heat — both ceramic internals, one for catalytic reaction and one for moving heat.

### 选择题
A ceramic heat storage ball looks like ceramic random packing; where do the core selection metrics differ?
- A. Random packing handles gas-liquid mass-transfer contact and a heat storage ball handles heat uptake and release — one is judged on surface area, the other on heat capacity and thermal shock resistance; different missions
- B. The two can be swapped freely
- C. A heat storage ball is just a rounder packing
- D. Packing is cheaper so everything switches to packing

答案: A

解析: Random packing is judged by specific surface area and open fraction (gas-liquid contact and mass-transfer efficiency), a heat storage ball by heat capacity, conductivity and thermal shock resistance (the uptake-release cycling life) — one handles contact and one handles stored heat, and the metric sets barely overlap.

### 接下来学什么
- [[ceramic-random-packing]] —— Mass-transfer role cross-reference — ceramic random packing
- [[alumina-grinding-ball]] —— Grinding media cross-reference — alumina grinding ball

### 来源
- Industry general practice (as of 2026-11)
