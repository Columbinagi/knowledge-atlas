## 574. PETG Glycol-Modified PET Copolyester

- id: `petg`
- 主题: `t2`
- 分类: `c7`

### 是什么
PETG is the copolymerized version of PET (polyethylene terephthalate): a second monomer such as 1,4-cyclohexanedimethanol is introduced during polymerization to scramble the otherwise regular chain segments, crystallization ability is strongly suppressed, and the part stays amorphous after cooling — so thick walls are also clear and do not haze. Its toughness and chemical resistance are better than PET: it withstands dilute acids, bases and most cleaners, and its stress-cracking tendency is low; the processing window is wide, and injection molding, extrusion, thermoforming and blow molding all work. The weakness is heat resistance: glass transition temperature is on the order of 80 °C, and hot water and high-temperature sterilization are beyond it. Packaging, thermoformed blister packs and 3D printing filament are its main battlefields, with clear sheet and bottles the most common forms. Grades differ by modification level: injection molding, extrusion, blow molding and high-flow grades.

### 别名
Modified PET, Copolyester, GPET

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="PETG schematic: a foreign comonomer in the chain blocks crystallization almost completely, so the part stays amorphous, clear and tough, with low stress-crack tendency, good layer bonding and Tg around 80 degrees, but heat resistance is limited"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">PETG: copolymer blocks crystals</text><rect x="14" y="34" width="180" height="110" rx="8" fill="var(--surface)" stroke="var(--border)"/><text x="104" y="52" text-anchor="middle" font-size="12" fill="var(--text-2)">Comonomer inserted in chain</text><line x1="34" y1="80" x2="66" y2="80" stroke="var(--brand)" stroke-width="2.5"/><rect x="66" y="72" width="20" height="16" rx="3" fill="var(--orange)"/><line x1="86" y1="80" x2="118" y2="80" stroke="var(--brand)" stroke-width="2.5"/><rect x="118" y="72" width="20" height="16" rx="3" fill="var(--orange)"/><line x1="138" y1="80" x2="170" y2="80" stroke="var(--brand)" stroke-width="2.5"/><text x="104" y="108" text-anchor="middle" font-size="12" fill="var(--text-3)">Orange blocks: no lattice</text><text x="104" y="128" text-anchor="middle" font-size="12" fill="var(--text-3)">No crystallization → clear</text><text x="220" y="52" font-size="12" fill="var(--text-2)">Thick walls clear · tougher</text><text x="212.2" y="74" font-size="12" fill="var(--text-2)">Cleaners · low stress-crack</text><text x="220" y="96" font-size="12" fill="var(--text-2)">Layer bond · 3D filament</text><text x="220" y="120" font-size="12" fill="var(--orange)">Tg ~80 °C: hot water fails</text><text x="219.4" y="140" font-size="12" fill="var(--text-3)">PC for heat · EVOH barrier</text><text x="220" y="160" font-size="12" fill="var(--text-3)">Bottle · blister · label</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Drops: PETG · optics: PMMA — clarity costs heat</text></svg>
```

### 一句话
The comonomer inserts into PET's regular chain like a foreign body: crystallization is pressed to almost zero, the part stays amorphous and clear and is tougher still — thick walls do not haze and layer bonding is good, at the cost of a heat ceiling of Tg about 80 °C.

### 演示注解
Figure note: the two orange blocks on the backbone in the left box are the comonomers that break regularity, so the chain cannot pack into a lattice; the right side runs from the clarity payoff to the heat boundary in the orange line, telling the whole 'same origin, different fate' story in one diagram.

### 正文分点
#### The Beauty of Copolymerization: Suppressing Crystallization
PET's chain segments are regular and crystallize fast; when a thick-wall part is injection molded, the skin and the core cool at different rates, the degree of crystallinity is inconsistent, and the part hazes white under light and also tends to embrittle. Insert a second monomer into the chain and the segments can no longer pack into a neat lattice; the crystallization rate is pressed to almost zero — the part stays amorphous, clarity returns, and toughness improves. The 'modification' here is chemical copolymerization, not an additive: the comonomer ratio sets glass transition temperature, toughness and flow, and grades cannot be freely substituted. Part of the heat or barrier performance can be recovered by multilayer composites or crystallization treatment on PETG, but that is no longer the same material.

#### Chemical Resistance and Toughness: Where It Beats PMMA
The amorphous structure plus widened chain spacing makes PETG's stress-cracking tendency clearly lower than brittle clear materials such as PS and PMMA: bottles for cosmetics and cleaners do not crack easily even after long contact with surfactants. Dilute acids, bases and most cleaners are its strong suit, but strong alkali, ketones and some solvents must still be avoided. Choosing it for 3D printing means good layer bonding, low warpage and no brittleness; choosing it for thermoformed blisters means good toughness, no easy brittle cracking, and it can be recycled by re-melting. Medical and food-contact uses need the corresponding compliant grades — do not use general-purpose grades directly. Containers also require checking chemical resistance and migration against the contents, not selecting by clarity alone.

#### The Heat Ceiling Is Low
Glass transition temperature is on the order of 80 °C — the soft spot of any amorphous material: once past that point, modulus and dimensional stability fall fast, and hot water, steam sterilization and microwave heating are all unsuitable. PET resists heat better because it can crystallize; PC is one or two tiers higher in heat resistance at the cost of price and processing demands. PETG's positioning is to lead on four points — clarity, toughness, chemical resistance, easy processing — and to yield on heat: for heat-resistant clear parts, switch to PC, glass or crystalline PET. Establish the upper service temperature first and discuss clarity and cost second; the reverse order causes rework. The heat limit must be checked against actual service conditions — do not take a datasheet's short-term temperature as the long-term service temperature.

#### Forming and Secondary Processing
Drying before injection molding and extrusion is mandatory: ester groups hydrolyze at high temperature in the presence of water, parts yellow and embrittle and clarity drops, and poor drying is the most common source of rejects in clear parts. Mold temperature and cooling must be uniform; thick walls with high internal stress easily crack during secondary processing or assembly, and annealing to relieve stress may be necessary. Secondary processing is its strength: ultrasonic welding, hot-plate welding and solvent bonding all work, and thermoforming and blow molding are easy; surfaces can be printed and laminated, but scratch resistance is below PMMA, so appearance parts need a hard coat or protective film. Control regrind ratio: repeated heat history lowers clarity and toughness together, and clear parts especially should use little regrind.

### 使用场景
**什么时候用**

- Cosmetic and food packaging, thermoformed blisters, 3D printing filament, label film
Cosmetic bottles, food containers and beverage bottles (food contact requires compliant grades)
Thermoformed blisters, folded boxes, label film and heat-shrink film
3D printing filament (desktop-grade filament)
Medical packaging blisters (check grade compliance)

**什么时候不用**

- Heat-resistant clear parts — choose PC or glass
- High barrier requirements (oxygen-sensitive food) — high-barrier structures such as EVOH
Clear parts needing resistance above 100 °C or hot-water sterilization — the heat ceiling is not enough
Long-term outdoor exposure — weathering is average; outdoor parts need special grades or a protective layer
High scratch-resistant optical surfaces — PMMA is harder

### 容易混淆
- vs **PET**：same origin, different fate — PET crystallizes fast and suits blow-molded bottles and fibers, while PETG suppresses crystallization by copolymerization in exchange for clarity and toughness.
- vs **PMMA**：PETG is tough, chemically resistant and thermally weldable; PMMA is hard, slightly higher in light transmission and more brittle — 'fear of breakage picks PETG, optical surfaces pick PMMA'.
- vs **PC**：both clear and tough; PC is one or two tiers higher in heat resistance and strength, more expensive and demands more processing; PETG is cheaper, easy to form and more chemically resistant — 'room-temperature clear packaging picks PETG, heat-resistant structural clear parts pick PC'.

### 选择题
Why does a thick-wall clear PETG part not haze the way PET does?
- A. The comonomer breaks chain regularity, crystallization is suppressed, and the part stays amorphous and clear
- B. PETG contains no benzene rings
- C. PETG has lower density
- D. PETG has a higher melting point

答案: A

解析: Crystalline regions scatter light and cause haze; copolymerization keeps the segments from packing regularly and crystallization almost does not happen — the amorphous state is naturally clear. PET's haziness is exactly the result of fast crystallization.

### 接下来学什么
- [[pet]] —— the same origin on the crystallization route, for contrast
- [[pc]] —— the premium tier of heat-resistant clarity

### 来源
- ISO 1043-1 (plastic abbreviation code PETG)
- The mechanism of copolymerization suppressing crystallization is a common convention in the polyester industry (as of 2026-10)
