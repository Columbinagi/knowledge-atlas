## 386. Thermostat Bimetal

- id: `thermostat-bimetal`
- 主题: `t1`
- 分类: `c6`

### 是什么
Thermostat bimetal is a composite strip roll-bonded from two metals with different coefficients of thermal expansion — heated, it bends toward the low-expansion side, a thermo-mechanical transducer that turns temperature into displacement and has acted in thermostats and circuit-breaker trips for a century. It belongs to functional composites: the active layer is a high-expansion manganese-nickel-copper alloy and the passive layer a low-expansion iron-nickel Invar-type alloy, the two hot roll-bonded into one strip with a metallurgical interface that does not delaminate. When temperature changes, the two layers want to stretch by different lengths, the interface forces them to stay equal, and the excess strain can only bend the whole strip — the deflection is proportional to the difference in expansion coefficients times the temperature change, and that ratio is the core index, the specific deflection K. It is supplied as composite strip, blanked and bent into straight, U-shaped or dished pieces, passive, maintenance-free, with actuation counts in the millions.

### 别名
Bimetal strip, thermostatic bimetal, 5J series composite material

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Thermostat bimetal: a high-expansion Mn-Ni-Cu layer roll-bonded to a low-expansion Invar-type Fe-Ni layer, heating makes the layers stretch unequally and the strip bends toward the low-expansion side; the specific deflection K is the core index; the century-old actuator of thermostats, breaker trips and lamp starters, passive and maintenance-free"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Thermostat bimetal: a strip that turns heat into motion</text><rect x="30" y="44" width="180" height="12" fill="var(--brand)"/><text x="120" y="52" text-anchor="middle" font-size="12" fill="var(--on-brand)">High-expansion layer (Mn-Ni-Cu)</text><rect x="30" y="56" width="180" height="12" fill="var(--bg-soft)" stroke="var(--border)"/><path d="M30 78 Q120 130 210 78" stroke="var(--orange)" stroke-width="4" fill="none"/><text x="127.8" y="146" text-anchor="middle" font-size="12" fill="var(--orange)">Bends to the low-expansion side (deflection ∝ K × ΔT)</text><rect x="240" y="44" width="144" height="52" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="312" y="62" text-anchor="middle" font-size="12" fill="var(--text-2)">Specific deflection K</text><text x="312" y="80" text-anchor="middle" font-size="12" fill="var(--text-3)">Curvature gain per degree and mm</text><rect x="14" y="160" width="372" height="24" rx="6" fill="var(--brand)"/><text x="200" y="176" text-anchor="middle" font-size="12" fill="var(--on-brand)">Thermostats · breaker trips · car gauges · starters</text><text x="200" y="202" text-anchor="middle" font-size="12" fill="var(--text-3)">Passive, maintenance-free, millions of cycles — king of mechanical thermal actuators</text><text x="200" y="218" text-anchor="middle" font-size="12" fill="var(--text-3)">GB/T 4461 clad metal material system (general)</text></svg>
```

### 一句话
A high-expansion layer and a low-expansion layer roll-bonded into one: when heated the two stretch unevenly and the whole strip bends — a passive actuator that turns temperature straight into mechanical displacement.

### 演示注解
Figure note: the colored band is the high-expansion layer and the gray band the low-expansion layer, and the orange arc is the bend that uneven stretching produces; the right box defines the core parameter K.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Active layer</b><small>High expansion: Mn-Ni-Cu</small></div>
<div class="dk-arr">+</div>
<div class="dk-stage" data-ap="2"><b>Passive layer</b><small>Low expansion: Invar-type Fe-Ni</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="3"><b>Roll bonding</b><small>Hot roll-bonded into one strip</small></div>
</div>
```

1. Active layer (Mn-Ni-Cu)：large expansion coefficient (about 20×10⁻⁶/K) — the throttle of the bend
2. Passive layer (Fe-Ni Invar type)：expansion coefficient close to zero — the wall of the bend
3. Roll bonding (hot roll bonding)：metallurgical bonding with no interface delamination — the floor of reliability

### 正文分点
#### Bending Mechanics of Uneven Stretching
Under the same temperature change the two metals stretch by different amounts (the Δα×ΔT difference), yet the interface forces them to equal length — the excess strain can only be released as a bend of the whole strip; the curvature is proportional to the difference in expansion coefficients times the temperature change, and that is the physical meaning of the specific deflection K. Unpacked, K is set by three things: the expansion difference of the pair, the thickness ratio of the layers (usually close to equal thickness for the highest bending efficiency), and the elastic modulus of the composite. A large K means more bending and higher sensitivity for the same temperature rise, but also higher bending stress, so fatigue and stability over repeated actuation must be checked together. When designing the actuation temperature, use K to compute the displacement first, then match contact gap and lever ratio to put the temperature threshold onto real structural dimensions.

#### The Counterweight Role of Invar Alloy
The passive layer uses the low-expansion Invar principle (the anomalous thermal expansion of iron-nickel alloys) — another application of the 4J36 family; without a low-expansion side a bimetal strip would merely be a metal that expands when hot, and with it the strip becomes a temperature-difference lever. The essence of the Invar effect is that magnetostriction near the Curie temperature cancels the normal thermal expansion, so the passive layer does not fail to expand, it expands very little; composition and heat treatment set the flat range of its expansion curve. The active layer is the opposite: the Mn-Ni-Cu system has a high expansion coefficient and a fairly high resistivity too, so it senses ambient temperature and can also heat itself by current in direct-heated elements. One layer high, one low — the difference is the lever, and K is the scale on it.

#### A Century of the Passive Actuator
It needs no supply, depends on no electronics, and actuates millions of times without failing — the on-off of a thermostat, the overload trip of a breaker, the flashing of a starter all rely on it; after electronic sensors spread, it still stands guard in safety duties that must act even with the power off. The reason is a different reliability logic: an electronic scheme needs a supply, a chip and software, and failure in any link can disable the protection; a bimetal strip relies only on the expansion difference of two metals, with simple and predictable failure modes. Its weak points are equally clear: the actuation point is affected by ambient temperature and self-heating, response speed is limited by mass and heat transfer, and accuracy is lower than electronic sensing — so precise measurement is left to resistance thermometers and thermocouples, while actuation and protection stay with it.

### 使用场景
**什么时候用**

- Thermostats and thermostatic controls (irons, water heaters)
- Overload trip mechanisms of circuit breakers, automotive coolant and oil gauges
- Thermostats and overheat protectors for heating and appliances (irons, water heaters, fan heaters)
- Thermal relays, motor overload protection and thermal trips of miniature breakers (direct heated, driven by the current heating itself)

**什么时候不用**

- Digital measurement that needs an electrical signal — resistance thermometers or thermocouples
- Response to high-frequency temperature swings — speed is limited by mass
- Volume products whose actuation point must be closely matched part to part with high repeatability — a mechanical actuation point needs calibration per piece, and electronic control is cheaper

### 容易混淆
- vs **4j36**：one is a material and the other a way to use it — 4J36 is the low-expansion alloy itself, thermostat bimetal is the actuator-grade material composited from high and low expansion; Invar is the origin of the passive layer.
- vs **ntc**：bimetal gives mechanical actuation, NTC gives an electrical signal — for actuation force pick bimetal, for digitalization pick NTC; in thermal control systems the two are often paired.
- vs **niti-sma (shape memory alloy)**：two thermally driven metal routes — bimetal bends by the expansion difference of two layers, with small displacement and small force, continuously reversible and cheap; shape memory alloy works by martensitic transformation with far larger strain and output force and a switching action, but it is expensive and demands tight fatigue and temperature windows. For continuous micro displacement pick bimetal, for large stroke and large force pick shape memory alloy.

### 选择题
Why do circuit-breaker overload trips still insist on thermostat bimetal instead of a thermistor plus an electromagnet?
- A. The bimetal strip is more sensitive
- B. Overload protection must act even with the supply lost and must not fail with simple parts — passive mechanical bimetal tripping is reliable over millions of cycles, matching the safety philosophy of protective devices
- C. A thermistor does not measure temperature
- D. The bimetal strip costs half as much

答案: B

解析: The reliability logic of protective devices is that simpler is more reliable — passive mechanical action depends on no supply and no chip, and that is the moat of thermostat bimetal in safety parts.

### 接下来学什么
- [[4j36]] —— origin material of the passive layer
- [[niti-sma]] —— the higher-end thermally driven metal
- [[damping-alloy]] —— another member of the functional metal family

### 来源
- GB/T 4461《热双金属带材》(general)
