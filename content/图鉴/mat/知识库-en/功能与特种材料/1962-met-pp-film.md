## 1962. Metallized Polypropylene Film

- id: `met-pp-film`
- 主题: `t7`

### 是什么
Metallized polypropylene film is a composite made by vacuum-evaporating aluminium onto a polypropylene film surface — the "capacitor's built-in plate": tens of nanometres of aluminium are deposited on the film, which is wound into a capacitor; the base film is only a few micrometres thick, thin enough to pass light yet still conducting normally, and the aluminium layer is both the plate and a "sacrificial fuse". It belongs to the "metallized film" branch of film capacitor materials and follows a different route from foil capacitors (aluminium foil plus film) — a foil type's plate is aluminium foil tens of micrometres thick, while metallized film builds the plate directly on the dielectric, so the roll is the capacitor element. Two core features: first, self-healing — when a weak point in the dielectric breaks down, the nanometre aluminium layer at the breakdown point is vaporized by the arc and the short-circuit point isolates itself, the capacitor keeps working; second, small size and low loss — no separate aluminium foil, so the same capacitance takes clearly less volume. Delivery form is film in rolls, commonly single-side and double-side coating with edge margin specifications.

### 别名
Metallized film, aluminium-coated PP film, film capacitor dielectric

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Metallized polypropylene film: aluminium-coated film, self-healing capacitor"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Metallized PP film: the capacitor's own plates</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Tens of nanometres of evaporated aluminium</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Weak point breaks down, aluminium evaporates — self-healing</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">The mainstream AC capacitor dielectric</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话
Tens of nanometres of aluminium are evaporated onto the film, then wound into a film capacitor.

### 演示注解
Figure note: tens of nanometres of evaporated aluminium.

### 正文分点
#### Nanoscale evaporated aluminium plates
Evaporation happens in a vacuum chamber: the polypropylene film leaves the unwinding roll, passes over a heated aluminium evaporation source, aluminium atoms fly straight at the film surface at low pressure, condense into a uniform thin layer, and the film is rewound. Film speed, evaporation power and chamber vacuum together decide the aluminium thickness, characterized in the process by "sheet resistance" — lower sheet resistance means a thicker aluminium layer and stronger current-carrying capability; higher sheet resistance means smaller self-healing energy and easier self-healing. A few millimetres of "edge margin" must be left at the film edge: this ring is not coated, and after winding the two ends are staggered so that two non-shorting end faces can form; margin width bears directly on withstand voltage — too narrow creeps, too wide wastes capacitance. A thin aluminium layer also means limited current-carrying capability: high-current cases need multiple elements in parallel or a foil structure, which is the root of its division of labour with aluminium electrolytic capacitors.

#### The physics of self-healing
Self-healing is quick: the dielectric inevitably has pinholes, impurities or weak points, and when voltage is applied the field concentrates there, breakdown comes first and forms a conductive channel, and the capacitor short-circuits instantly; the short-circuit current raises a local arc around the breakdown point, instantly vaporizing the nearby nanometre aluminium layer, burning a metal-free isolation zone a few micrometres to tens of micrometres wide, the conductive channel is cut and the capacitor recovers its insulation. The whole process completes in milliseconds and the capacitance lost is a tiny area. Self-healing capability depends on aluminium thickness, sheet resistance and circuit conditions: too thick a layer cannot be burned away and self-healing fails; too much self-healing energy may also damage adjacent dielectric. For safety, metallized film can also be made as a grid pattern or a "safety film" with fuse patterns, confining a big fault to one small cell.

#### End-face sprayed metal contact
The wound element needs electrode contact at both ends: a metal layer is sprayed on the end faces (the industry calls it sprayed metal, in practice often zinc or a zinc-tin alloy), and the sprayed layer contacts the aluminium end faces of every film layer, putting dozens of plate layers in parallel. This step decides the capacitor's equivalent series resistance and loss — high contact resistance means more heating under ripple current and a shorter life. End faces must be prepared before spraying: margin control so the aluminium layer shows evenly, roughening if needed, and the sprayed layer must be dense and firmly bonded to the film layers; after spraying come lead attachment, impregnation and encapsulation. Winding itself also matters: too slack and the element is loose with uneven end faces, too tight and the film layers are compressed with rising dielectric loss. So with the same coated film, different capacitor makers' process skill yields notably different loss and life.

#### Dielectric behaviour and life
Polypropylene is the foundation of this system: it is a non-polar polymer with very low dielectric loss that rises slowly as frequency climbs, suited to AC filtering, resonance and pulse applications; it has high insulation resistance and low water absorption, and does not carbonize easily on breakdown, which together with self-healing makes it safe to build the plate thin. The weak point is temperature resistance: polypropylene's long-term working temperature generally reaches the 105°C class, and near the softening point mechanical and dielectric properties fall together, so film capacitors stay away from heat sources and need cooling. Life is strongly tied to temperature and voltage; the industry commonly estimates with the rule "life roughly halves for each 8-10°C rise", to which voltage and ripple-current derating must still be added. When selecting, look at the three tables for rated voltage, ripple current and maximum temperature; that is more reliable than capacitance alone.

### 使用场景
**什么时候用**

- AC filtering and compensation capacitors
- Photovoltaic and energy-storage conversion
- Appliance motor capacitors
- DC-link capacitors for on-board chargers and drive inverters
- Filtering and snubber capacitors in wind and PV converters — low dielectric loss, little heating at high frequency

**什么时候不用**

- Very large energy storage — aluminium electrolytic capacitors still win
- Long-term operation above polypropylene's temperature ceiling — commonly the 105°C class
- Small-capacitance high-frequency bypass needing surface-mount reflow — ceramic capacitors fit better

### 容易混淆
- vs **bopet**：Both are biaxially oriented films — BOPET often serves insulation and base film, metallized PP serves the AC capacitor dielectric (low loss).
- vs **al-1050**：An aluminium capacitor's plate is foil tens of micrometres thick; a metallized film's plate is only tens of nanometres — the thin plate buys the self-healing capability.
- vs **Foil film capacitor**：A foil type uses aluminium foil tens of micrometres thick as its plate, strong against pulse current but with no self-healing; a metallized film's plate is only tens of nanometres and can self-heal, with weaker current-carrying capability — "thick foil takes shocks, thin film heals itself".

### 选择题
What exactly is "self-healing" in a metallized film capacitor?
- A. A fuse inside the capacitor opens and reconnects automatically
- B. The thicker the aluminium layer, the easier self-healing is
- C. Self-healing relies on the outer insulating varnish
- D. The nanometre aluminium plate at the breakdown point is vaporized by the arc — the short-circuit point clears itself, that is self-healing

答案: D

解析: The instant a weak point in the dielectric breaks down, the nanometre aluminium plate at that point is "burned off" by the arc — the short-circuit point isolates itself and clears, the capacitor keeps working; thick aluminium foil cannot be burned away so it has no self-healing.

### 接下来学什么
- [[bopet]] —— compare against BOPET
- [[al-1050]] —— compare against aluminium foil

### 来源
- Industry consensus (as of 2026-10)
