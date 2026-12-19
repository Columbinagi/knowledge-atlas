## 1856. Battery Aluminum Foil

- id: `battery-al-foil`
- 主题: `t7`

### 是什么
Battery aluminum foil is high-purity aluminum rolled thin into the cathode current collector of a lithium battery - "the electron highway of the cathode": 10–16 μm thick, with a roughened and carbon-coated surface so that active material adheres firmly and electrons conduct fast. Its real job is current collection: gathering the weak electronic conductivity between cathode active-material particles into a large current and delivering it to the external circuit, while itself taking almost no part in lithium storage. Aluminum is used because the cathode working potential is high (3–4.5 V), and aluminum forms a dense Al₂O₃ passivation film on its surface that protects it; copper would be oxidatively dissolved at this potential. The common form is coil stock, width matched to the coating line, in grades that are roughened or carbon-coated, single-sided or double-sided. Beyond lithium batteries, both the positive and negative electrodes of sodium-ion batteries can use aluminum foil - a natural cost advantage.

### 别名
Battery aluminum foil, cathode current collector, carbon-coated aluminum foil

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Battery aluminum foil: high-purity aluminum rolled into a cathode current collector, carbon-coated for adhesion"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Battery Al foil: the cathode's electron highway</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">High-purity Al 10–16 μm, roughened + carbon</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Stable at high cathode potential (Cu dissolves)</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Standard cathode current collector</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Common industry practice (as of 2026-10)</text></svg>
```

### 一句话
10–16 μm thick, surface treated to strengthen adhesion to the active material.

### 演示注解
Figure note: high-purity aluminum 10–16 μm · roughening and carbon coating strengthen adhesion.

### 正文分点
#### Rolling thin high-purity aluminum
The starting point of battery aluminum foil is aluminum ingot of 99.5% purity or above, rolled down through hot rolling, cold rolling and foil rolling in multiple passes to 10–16 μm. At this thickness the contest is not "thin" but "thin without defects": every micrometer removed narrows the rolling window a notch, and three indicators - plate shape, thickness deviation and pinholes - come under pressure at the same time. The purer the aluminum, the fewer impurity phases and the better the ductility, so it can be rolled thinner without cracking; but pure aluminum has low strength, and rolling to extreme thinness must balance tensile strength and elongation - too soft, the web wrinkles during coating; too brittle, the strip breaks at the rollers. By industry convention, tensile strength and elongation are sampled per batch as sensitive indicators of the rolling process. Plate shape and pinholes are also checked before coiling: a pinhole penetrates the coating and becomes an abnormal point of local current, and the thinner the foil the tighter the control.

#### Roughening and carbon coating strengthen bonding
Cathode slurry is an "ink" of active material, conductive agent and binder; coated on bare aluminum foil it relies mainly on van der Waals force, so adhesion is limited; during charge and discharge the active material repeatedly swells and shrinks and can peel off. Roughening first uses chemical or electrochemical means to create micro pits on the aluminum foil surface, replacing "flat contact" with "mechanical anchoring", so slurry bites into the pits and adhesion clearly improves. Carbon coating then brushes a thin water-based carbon slurry (conductive carbon black plus binder) on top, with single-side coat weight usually on the 1 g/m² order, as stated on the specification sheet. This layer does two things: increases specific surface area and strengthens bonding; and turns the point contact between foil and active material into surface contact, lowering interfacial contact resistance and interfacial heating. Carbon-coated aluminum foil therefore becomes the common choice for high-rate and long-cycle cells.

#### The copper vs aluminum potential match
In lithium-ion batteries the current collectors are not chosen at will: aluminum for the cathode and copper for the anode is a hard division set by the potential window. When the cathode de-lithiates, its potential rises to 3–4.5 V (vs Li/Li⁺); aluminum is stable across this range thanks to the surface Al₂O₃ passivation film and hardly dissolves; copper would oxidatively dissolve far below this potential, and if used on the cathode it would keep dissolving and contaminate the electrolyte. Conversely, when the anode potential drops below 1 V, aluminum alloys with lithium and powders after repeated insertion and extraction, so the anode can only be given to copper. The result: aluminum is cheap, light and abundant and takes the cathode side; copper is expensive and heavy and is used only on the anode end. If a design shows "copper on the cathode", suspect the object is mistaken.

#### Key indicators and acceptance
Selection of battery aluminum foil looks at five groups of indicators: thickness and thickness deviation decide the coating window and energy density; pinhole count decides insulation reliability; tensile strength and elongation decide whether the web breaks; surface roughness and carbon coat weight decide adhesion and contact resistance; and the flatness, burrs and cleanliness of coil stock decide coating yield. Thickness, pinholes and mechanical properties are sampled per coil and per batch, and contact resistance is sampled to verify the carbon-coating benefit. Two constraints apply in use: moisture and dust protection - once the surface absorbs moisture and oxidizes, both carbon coating and coating suffer; and coil-core compression protection - an extremely thin foil that takes a crease is scrap once unrolled. Thin-gauge development is the long-term direction, with products at the 8 μm level already being promoted, but the thinner it gets the higher the demands on rolling, coating and winding equipment - thickness numbers alone are not the whole story.

### 使用场景
**什么时候用**

- Cathode current collector of lithium batteries (LFP/NCM)
- Electrode of supercapacitors
- Carbon-coated aluminum foil (better adhesion and conduction)
- Positive and negative current collectors of sodium-ion batteries - aluminum does not alloy with sodium, so both sides can use it
- Dry-process electrodes and high-areal-capacity electrode sheets - the roughened carbon layer helps the powder layer adhere

**什么时候不用**

- Anodes (aluminum powders by lithium insertion at low potential)
- Ultra-high-rate charge and discharge - foil strength limits it
- Strongly alkaline electrolyte systems - the aluminum passivation film dissolves under alkaline conditions
- Extreme thin-gauge lines - below 8 μm pinhole and strip-break risk rises; evaluate per supplier capability

### 容易混淆
- vs **cu-foil**：Copper foil serves as the "anode current collector", aluminum foil as the "cathode current collector" - each side does its own job.
- vs **al-1050**：1050 pure aluminum is "general-purpose foil", battery aluminum foil is "dedicated high-purity + roughened and carbon-coated + extremely thin" - the battery-grade threshold.
- vs **etched foil (capacitor grade)**：Both are high-purity aluminum foil; etched foil uses electrochemical etching to open micropores and enlarge specific surface area for electrolytic capacitors; battery aluminum foil wants "thin, flat, low pinhole" plus carbon coating and does not pursue surface enlargement - the two have opposite purposes in surface treatment.

### 选择题
Why use aluminum rather than copper as the cathode current collector?
- A. Aluminum is lighter, mainly to reduce battery weight
- B. The cathode potential is high (3–4.5 V), and aluminum oxidizes into a stable passivation film in that range; copper would be oxidatively dissolved
- C. Aluminum has higher conductivity than copper
- D. Aluminum also dissolves at high potential, just more slowly

答案: B

解析: The cathode potential is high (3–4.5 V vs Li/Li⁺) - aluminum oxidizes to form a stable passivation film in this range; copper is oxidatively dissolved at cathode potential.

### 接下来学什么
- [[cu-foil]] —— the copper foil division contrast
- [[al-1050]] —— industrial pure aluminum extension

### 来源
- Common industry practice (as of 2026-10)
