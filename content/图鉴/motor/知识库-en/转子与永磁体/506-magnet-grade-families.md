## 506. Magnet Grade Families

- id: `magnet-grade-families`
- 主题: `t5`

### 你可能会说

> The purchase order reads N35, N42SH, N38UH — how do I read these letter-number strings, and what happens if I pick the wrong heat class?

### 是什么
A NdFeB grade is "number + heat letter": the number tracks the energy-product magnitude (higher is stronger), the letter suffix (N/M/SH/UH/EH/AH) tracks maximum continuous working temperature — reading a grade means reading "how strong" and "how heat-proof" at once.

### 别名
Magnet specification、NdFeB grades、Heat classes、Magnetic performance tiers

### 正文分点
#### Reading the grade
A grade is a fixed-format abbreviation of "performance + heat". The number comes first: N35, N42, N52 — roughly the maximum energy product (BH)max (the most magnetic energy a magnet can supply per unit volume, see [[energy-product-bhmax|Energy Product]]) in kJ/m³ tiers; bigger number, stronger field per volume. The letters follow: N → M → H → SH → UH → EH, each standing for a higher intrinsic coercivity Hcj (resistance to demagnetization) and, in engineering, a higher maximum continuous working temperature. GB/T 13560-2017 "Sintered Neodymium-Iron-Boron Permanent Magnet Materials" classifies sintered NdFeB by intrinsic coercivity into the N, M, H, SH, UH, EH series and sets minimum values of Br, Hcb, Hcj and (BH)max for each — so a grade is not a vendor's trade name but a performance tier backed by a national standard. Example: N42SH = energy tier 42 + SH heat series.

#### The seesaw of strength and heat
Within one number tier, moving up the heat series costs two things:
- A little remanence. The mainstream way to raise Hcj is adding dysprosium (Dy), terbium (Tb) or doing grain-boundary diffusion; those heavy rare earths dilute the magnetization of the main phase, so Br is usually a little lower — 42SH has less Br than 42N (typical values, varying by maker).
- A clearly higher price. Heavy rare earths are scarce, so UH/EH tiers can cost noticeably more than an N tier of the same number (the multiple moves with the market; no fixed figure is quoted).
Conversely, a pure N-grade N52 has the highest energy product but a maximum working temperature of only about 80 ℃; above that the hot demag curve shrinks and the working point falls toward the knee more easily. Selection is therefore not "highest number" or "latest letter" but "enough heat class, then the highest practical number".

#### Family comparison: how the six series divide the work
Seen together, the six series form a ladder that trades strength for heat (the tiers below follow the common market convention; exact values per GB/T 13560-2017 and vendor datasheets):
- N: around 80 ℃, highest Br and cheapest — consumer products, fans, pumps with modest rise.
- M: around 100 ℃ — industrial motors and general automotive auxiliary motors.
- H: around 120 ℃ — automotive auxiliary drives with frequent short overloads.
- SH: around 150 ℃ — the common tier for traction motors, where rotor rise plus summer ambient lands.
- UH: around 180 ℃ — high power density traction, oil cooling or platforms with weaker thermal control.
- EH: around 200 ℃ — extreme duty, aviation and special machines, at the highest price.
These temperatures are engineering tiers "at a given working point", not unconditional: the more conservative the working point, the higher the temperature the same SH magnet survives; the more aggressive the point, the more likely it demagnetizes at 130 ℃. GB/T 13560-2017 defines its own measurement of "maximum operating temperature" (judged on cylindrical samples of a specified length-to-diameter ratio in the thermally demagnetized state); the exact clause follows the standard text.

#### How to set the heat class
Three steps:
1. Find the magnet's actual peak temperature: ambient plus rotor temperature rise, not the nameplate ambient; treat locked-rotor, short overload and summer hill climbs separately (temperature behavior in [[temperature-effects-on-magnets|Temperature Effects on Magnets]]).
2. Add a safety margin. A common rule of thumb is "at least 20 ℃ above the peak" (typical practice, not a standard mandate); the authoritative basis is the vendor's hot demag curve — if the curve is available, do not rely on a rule of thumb.
3. Pick the letter from the series, then the highest number within it that can actually be sourced.
Automotive traction commonly uses SH/UH because rotor rise plus summer ambient easily clears 120 ℃; that does not mean "automotive must be SH" — a small auxiliary motor may do fine on H or even M. The formal process entry is [[magnet-selection-in-design|Magnet Selection]] in topic 8.

#### Beyond the grade: dimensions and coating are also incoming-inspection items
The grade fixes magnetic performance only; whether the magnet fits the rotor also depends on size and coating:
- Size: length, width and thickness are per drawing, and thickness tolerance is often tightened to the ±0.05 mm order (typical, varying by maker and process). Annex A of GB/T 13560-2017 covers dimensional deviation of sintered blanks, while finished dimensions are still governed by the drawing — blank tolerances must not be used to accept finished magnets.
- Coating: NdFeB oxidizes easily, so surfaces get nickel, epoxy or zinc-aluminum coating, typically 10–20 μm thick (typical values). Coating thickness affects the real fit clearance in the slot and salt-spray life.
- Form: flatness of the large face and perpendicularity of the side to the base should be toleranced explicitly; where not specified, GB/T 1184-1996 "Geometrical Tolerances — Unspecified Tolerances of Form and Position" applies.

#### Failure and field criteria
Grade-related incidents are basically two kinds:
- Heat class chosen too low. Symptom: after a hot, heavy run the motor feels weak and does not recover on cooling; teardown shows local flux density on the magnet clearly below neighbouring poles. Criterion: the cold back-EMF stays below the factory value, and Hcj re-measured per GB/T 3217-2013 "Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties" falls below the minimum for the grade under GB/T 13560-2017 — that is irreversible demagnetization (mechanism in [[demag-curve-working-point|Demagnetization Curve and Working Point]]).
- Grade mix-up. Symptom: incoming Br looks normal, yet the motor demagnetizes abnormally in hot duty. Criterion: Br alone cannot expose a mix-up (Br differs only slightly between heat classes), so Hcj must be re-measured and mapped to a series tier — an Hcj landing one tier low means mixed or wrong material.
Conversely, if performance drops when hot but recovers on cooling, that is reversible temperature loss, not a wrong grade (the reversible/irreversible split is in [[temperature-effects-on-magnets|Temperature Effects on Magnets]]).

#### How to use the standard clauses
Two standards each own one segment: GB/T 13560-2017 rules "what a grade is, the minimum magnetic properties of each tier, and how blank dimensional deviation is specified"; GB/T 3217-2013 rules "how Br, Hcb, Hcj and (BH)max are measured". Use the former to check a grade on the drawing and the latter to produce data at incoming inspection; substituting a vendor brochure for the standard minima, or judging a heat class from Br alone, uses the wrong tool.

Boundary: this card covers only how to read a NdFeB grade, compare the six heat series and choose a heat class; the choice between material families belongs to [[magnet-material-families]], energy-product physics to [[energy-product-bhmax]], the quantitative effect of temperature to [[temperature-effects-on-magnets]], the formal selection flow to [[magnet-selection-in-design]], and the demag criteria to [[demag-curve-working-point]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Two-dimensional grade map (curve-type view): vertical axis is energy product, horizontal axis is heat class; N52 sits highest, N42 lower, and the same number 42 moved to the SH heat class sits lower and further right">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="60" y1="170" x2="366" y2="170" stroke="var(--border)" stroke-width="1.6"/>
    <line x1="60" y1="46" x2="60" y2="170" stroke="var(--border)" stroke-width="1.6"/>
    <path d="M60 38 L56 47 L64 47 Z" fill="var(--text-3)"/>
    <path d="M370 170 L361 166 L361 174 Z" fill="var(--text-3)"/>
    <text x="10" y="34" font-size="12" fill="var(--text-2)">Energy product ↑</text>
    <text x="370" y="188" font-size="12" text-anchor="end" fill="var(--text-2)">Heat class →</text>
    <line x1="136" y1="96" x2="292" y2="115" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 3"/>
    <path d="M300 116 L288 119 L290 111 Z" fill="var(--text-3)"/>
    <circle cx="110" cy="70" r="5" fill="var(--brand)"/>
    <circle cx="130" cy="95" r="5" fill="var(--brand)"/>
    <circle cx="300" cy="118" r="5" fill="var(--orange)"/>
    <text x="120" y="62" font-size="13" fill="var(--text-2)">N52</text>
    <line x1="119" y1="66" x2="114" y2="69" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="140" y="95" font-size="13" fill="var(--text-2)">N42</text>
    <line x1="138" y1="95" x2="136" y2="95" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="310" y="120" font-size="13" fill="var(--text-2)">N42SH</text>
    <line x1="308" y1="120" x2="306" y2="119" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="230" y="74" font-size="12" text-anchor="middle" fill="var(--text-3)">Same 42, SH class</text>
  </g>
</svg>
```

### 一句话
Number sets strength, letter sets heat; same number moves down and right.

### 使用场景
**什么时候用**
- Reading purchase orders, BOMs or magnet datasheets to confirm grades
- First-pass tier selection to bound the candidate range
- Checking the heat class when chasing a high-temperature demag issue

**什么时候不用**
- Numeric Br/Hc values — the remanence and coercivity card
- Working point and demag margin — the demag-curve card
- Magnetizing and sorting processes — the materials topic

### 主线位置
当前: 3
标题: 拆解部件
说明: The magnet's "ID card": numbers set strength, letters set heat

1. Learn to read —— N42SH = energy tier 42 + heat tier SH
2. Keep the seesaw —— higher heat class, slightly lower remanence, higher price
3. Set in three steps —— peak temperature, add margin, pick the letter
4. Tie to verification —— sample demag curves confirm the grade

### 容易混淆
- vs **Insulation class (F/H)**：F/H on insulation is the winding's heat class; SH/UH on magnets is the magnet's — two systems, two temperatures, never interchanged.
- vs **Remanence value**：the grade number tracks energy product, not remanence — related but different quantities (see the energy-product card).
- vs **Working limit vs Curie point**：the Curie point (three hundred-plus ℃) is where magnetism dies physically; the grade temperature is the engineering limit for performance — far below Curie.

### 选择题
A drive motor's rotor peaks at about 140 ℃ with a 20 ℃ margin. Which heat class is the priority?
- A. N (80 ℃ class)
- B. H (120 ℃ class)
- C. SH (150 ℃ class)
- D. Just take the highest energy product
答案: C
解析: 140 ℃ + 20 ℃ margin = 160 ℃ requirement; the SH class (around 150 ℃) is closest with headroom (final choice follows vendor temperature curves); H leaves no margin and A is clearly insufficient.

### 接下来学什么
- [[temperature-effects-on-magnets]] —— how temperature nibbles performance away
- [[magnet-selection-in-design]] —— the formal selection step in the design flow

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 2 "Performance and Selection of Permanent-Magnet Materials": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 13560-2017 《烧结钕铁硼永磁材料》Sintered Neodymium-Iron-Boron Permanent Magnet Materials: Standardization Administration of China, 2017