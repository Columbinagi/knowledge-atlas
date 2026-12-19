## 1710. Thermoelectric Material

- id: `thermoelectric`
- 主题: `t7`

### 是什么
A thermoelectric material is a semiconductor that turns a temperature difference directly into electricity (the Seebeck effect) and, conversely, uses electricity to move heat away (the Peltier effect) — a solid-state heat engine with no moving parts, on which laser temperature-control coolers and deep-space probe power supplies both depend. It burns nothing and compresses nothing; carriers simply carry heat from one end to the other, so it responds fast, does not vibrate and is reversible: the same piece of hardware switches from cooling to heating when the current reverses. The price is low conversion efficiency — power generation and cooling both sit in the single-digit percentage range, which dooms it to the niche jobs nothing else can reach. In engineering it splits by temperature band into three families: bismuth telluride, lead telluride and silicon germanium.

### 别名
Thermoelectric material, TE material, Bi2Te3 family, cooler-pellet material

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Thermoelectric: P and N semiconductor legs sit between a cold plate and a hot plate — a temperature difference generates power directly (Seebeck), and a current moves heat the other way (Peltier); the ZT figure is squeezed by the triangle of Seebeck, conductivity and thermal conductivity, with three families: bismuth telluride at room temperature, lead telluride at mid temperature, silicon germanium at high temperature"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Thermoelectric: heat ↔ power, both ways</text><rect x="30" y="22" width="28" height="13" rx="3" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="44" y="32" text-anchor="middle" font-size="12" fill="var(--text-2)">I</text><path d="M70 51 L44 51 L44 35" stroke="var(--border)" fill="none" stroke-width="1.5"/><rect x="70" y="44" width="110" height="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="125" y="54" text-anchor="middle" font-size="12" fill="var(--text-2)">Cold side · heat in</text><rect x="84" y="58" width="28" height="44" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="98" y="84" text-anchor="middle" font-size="12" fill="var(--on-brand)">P</text><rect x="138" y="58" width="28" height="44" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="152" y="84" text-anchor="middle" font-size="12" fill="var(--text-2)">N</text><rect x="70" y="102" width="110" height="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="125" y="112" text-anchor="middle" font-size="12" fill="var(--text-2)">Hot side · heat out</text><line x1="125" y1="96" x2="125" y2="68" stroke="var(--orange)" stroke-width="2"/><polygon points="121,72 129,72 125,63" fill="var(--orange)"/><text x="110" y="70" text-anchor="end" font-size="12" fill="var(--orange)">Moves heat</text><rect x="210" y="40" width="176" height="34" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="298" y="55" text-anchor="middle" font-size="12" fill="var(--text-2)">Power · Seebeck: T diff → voltage</text><text x="298" y="69" text-anchor="middle" font-size="12" fill="var(--text-3)">Waste heat · deep-space RTG</text><rect x="210" y="84" width="176" height="34" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="298" y="99" text-anchor="middle" font-size="12" fill="var(--text-2)">Cooling · Peltier: moves heat</text><text x="298" y="113" text-anchor="middle" font-size="12" fill="var(--text-3)">Laser hold · car fridge</text><text x="200" y="146" text-anchor="middle" font-size="12" fill="var(--text-2)">ZT = S²σT/κ: high Seebeck and σ, low κ</text><text x="200" y="163" text-anchor="middle" font-size="12" fill="var(--text-3)">Three bands, three families: Bi2Te3 · PbTe · SiGe</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">No parts · 0.01°C control — low efficiency, no rival</text></svg>
```

### 一句话
P and N semiconductor legs sit between a cold plate and a hot plate: a temperature difference generates power directly (Seebeck), a current moves heat the other way (Peltier) — the same device changes role with the current direction; the ZT index is pinned by the triangle of Seebeck, conductivity and thermal conductivity, and though efficiency is only in the single digits it buys no moving parts and control to the 0.01°C level.

### 演示注解
Figure note: in the device cross-section on the left the orange arrows are the direction heat is carried and the I at the top is the current input; the two boxes on the right give the two postures of the same device, and the bottom line sets out ZT and the three temperature-band families.

### 正文分点
#### One Formula Settles All Trade-offs
ZT = S²σT/κ is the only index worth watching: the Seebeck coefficient S gives the generated voltage, the electrical conductivity σ lets current flow, and the smaller the thermal conductivity κ the harder it is for heat to short-circuit between the two ends — the three parameters fight one another in numerator and denominator, and this is the "triangle contradiction" of thermoelectrics. The real breakthrough point is lattice thermal conductivity: nanostructuring, phonon scattering and multiphase composites all press κ down, and lifting ZT from 1 to the 1.5–2 class has taken three decades of accumulation. The efficiency ceiling is nonetheless low: conversion efficiency on both the generation and the cooling side is only 5–8%, and the same temperature difference handed to a compressor and a Rankine cycle comes out an order of magnitude higher — so thermoelectrics never competes on efficiency but on "nothing else gets in".

#### Three Temperature Bands, Three Families
Material families split by temperature band and do not substitute for one another. At room temperature Bi2Te3 dominates outright: CPU coolers, car refrigerators and laser temperature control all depend on it. In the mid band come the PbTe lead tellurides, the mainstay of industrial waste-heat recovery, but they contain lead, which limits them environmentally and on cost. The high band is SiGe silicon-germanium alloy: the radioisotope thermoelectric generators on Voyager and deep-space probes have run on it for decades, precisely because it has no moving parts and needs no maintenance. Hand bismuth telluride a heat source of several hundred degrees Celsius and the material itself degrades first — choose the temperature band first, not the grade.

#### How It Lands
The value of a thermoelectric part is "no moving parts, no refrigerant, millisecond response, temperature control accurate to 0.01°C" — low efficiency, but where nothing else is available it is the home ground: laser constant temperature, heating and cooling of DNA amplification instruments, point temperature control on fibre and optical modules, local constant temperature in precision instruments; on the generation side, deep-space RTG and demonstrative recovery of industrial waste heat. Power per unit is small in these uses, but they demand long unattended operation, zero vibration and zero maintenance, which lands exactly on the strength. Conversely, compressors and resistance heaters still dominate their own fields: for high-power cooling or large-temperature-difference generation, the efficiency and cost account does not pass.

#### How to Select, and the Industrial Reality
Selection asks four questions first: how large the heat flow is (which sets device area and stage count), how large the temperature difference is (which sets the material family), the allowed power draw and heat rejection (a cooler itself must reject heat, and if the hot side cannot be held down the rest is wasted), and life and temperature cycling. Industrially, the bismuth telluride route is mature but tellurium resources are limited and cost is sensitive to volume; efficiency gains come more from structural optimisation and interface processes than from a new grade; flexible wearable thermoelectrics are a recent hotspot, most still at demonstration stage. Laboratory samples with a handsome ZT are plentiful; materials that can be made into reliable devices are few — trust a device datasheet over a paper curve.

### 使用场景
**什么时候用**

- Precision point temperature control (lasers, optical devices), waste-heat generation without a power supply, deep-space RTG
- Constant temperature and heating/cooling control for lasers, DNA amplification instruments and optical modules
- Maintenance-free power for deep-space probes and remote unmanned stations (radioisotope thermoelectric generators)
- Wearable and flexible thermoelectrics, tiny-temperature-difference energy harvesting (demonstration and R&D stage)

**什么时候不用**

- High-power cooling or large-temperature-difference generation — efficiency and cost both fail
- Household refrigeration that needs a high COP — the compressor dominates

### 容易混淆
- vs **Compressor refrigeration**：an order of magnitude less efficient, but no vibration, no CFCs and accurate to the second decimal place — the division of labour in small and precision duties.
- vs **Resistance heating wire**：a heating wire is pure dissipative heat; a thermoelectric device is a reversible effect — the same device goes from cooling to heating when the current direction is reversed.
- vs **Thermocouple temperature measurement**：a thermocouple and a thermoelectric device are the same Seebeck effect, but a thermocouple takes only a millivolt signal to measure temperature and moves no heat; a thermoelectric device is after power and heat flow — "measuring" and "using" are two things.

### 选择题
Laser-diode temperature control generally uses a thermoelectric cooler (TEC) rather than a small compressor; the decisive reason is?
- A. No vibration, millisecond response, temperature accuracy to 0.01°C
- B. Higher efficiency
- C. Cheaper
- D. More power

答案: A

解析: laser wavelength is extremely sensitive to temperature, and both vibration and temperature ripple are fatal; a TEC has no moving parts, responds fast and closes the loop to the millikelvin level — its low efficiency does not matter at small power.

### 接下来学什么
- [[superconductor]] —— another pole of the electrical-loss problem
- [[pcm]] —— the passive peak-shaving thermal-management partner

### 来源
- ZT of about 1.5–2 and cooling efficiency of 5–8% are common figures in the thermoelectric field (as of 2026-10)
- Bi2Te3 dominating the room-temperature band and SiGe in deep space are industry consensus (RTG example: Voyager)
