## 214. Eddy Current Loss

- id: `eddy-current-loss`
- 主题: `t2`

### 你可能会说

> Transformer and motor cores are both stacks of thin sheets — what is the physics behind "the thinner the sheet, the less electricity wasted"?

### 是什么
Put a solid block of iron in an alternating field and it soon becomes hot to the touch; replace the same-size iron with a stack of thin sheets separated by insulating varnish and the heating drops sharply. Same material, same field, only cut thinner — and the loss falls. The reason lies inside the core: alternating flux induces closed whirlpool currents in any conductor, called eddy currents, which heat the iron through its resistance. Thin sheets cut the large eddy loop, so energy is saved.

Analogy: think of laminations as slicing one big whirlpool into many small ones. Where the analogy fails: a whirlpool is fluid rotating, while an eddy is an induced current in a conductor; slicing does not physically break the flux, it only breaks the current loop.

### 别名
Eddy heating、Eddy-current component、Induced eddy loss、Iron-loss family member

### 正文分点

#### Compare a solid core with a stack
Same coil, same alternating field, only the core changes: the solid core heats heavily, the laminated one stays much cooler. There is only one variable — how thin the sheets are and whether they are insulated from each other. That comparison puts sheet thickness first among the loss drivers.

#### How eddies are born
Changing flux induces voltage in any conductor (see [[faraday-law|Faraday's Law]]). The core is a conductor, so alternating flux spins closed whirlpools of current inside it, heating through its resistance — eddy loss is essentially "the copper loss of a short-circuited transformer inside the core".

#### Why laminations work
Eddy loss grows roughly with the square of the loop area: a solid block lets loops cross the whole core, while a 0.5 mm sheet confines them within itself — halving thickness cuts loss to about a quarter. The insulating coating between sheets makes the slicing effective.

#### Frequency is the amplifier
Induced voltage follows the flux change rate, hence frequency: double the frequency, eddy voltage doubles and loss grows about fourfold (proportional to frequency squared). Write eddy-loss power as Pe in watts (W) and sheet thickness as d in millimetres (mm); roughly, Pe rises with thickness squared and frequency squared together. High-speed motors and high-frequency transformers are acutely sensitive to sheet thickness — thin is the ticket into the high-frequency world.

#### Two faces of eddy currents
In the core, eddies are a loss to suppress; but a metal disk spinning in a field feels Ampere force from its eddies (eddy braking, induction heating), and the induction motor's cage is the legitimate case of "induced current doing work" — same physics, different intent.

#### Orders of magnitude: how big is the eddy loss?
For a thin sheet with nearly uniform flux there is a classic estimate: p_e = π²·d²·f²·B²/(6ρ). Here d is sheet thickness (m), f frequency (Hz), B peak flux density (T), ρ core resistivity (Ω·m), and p_e comes out in W/m³. With d = 0.5 mm, f = 50 Hz, B = 1.5 T and ρ ≈ 5×10⁻⁷ Ω·m (a typical non-oriented silicon steel value; it varies with grade and temperature), p_e ≈ 4.6×10³ W/m³, or 0.6 W/kg at a density of 7.65×10³ kg/m³ (calculated value). At 0.35 mm the squared thickness ratio is (0.35/0.5)² ≈ 0.49, so p_e drops to about 2.3×10³ W/m³, or 0.3 W/kg.
The estimate has a condition attached: flux must be nearly uniform across the sheet, which means the sheet must be thinner than the skin depth. Skin depth δ = √(ρ/(π·f·μ₀·μr)); with ρ ≈ 5×10⁻⁷ Ω·m and μr ≈ 4000 (typical unsaturated value), δ ≈ 0.8 mm at 50 Hz — the same order as a 0.5 mm sheet — and about 0.28 mm at 400 Hz, where a 0.5 mm sheet is already too thick. That is exactly why high-frequency machines move to thinner sheets: to bring thickness back inside the skin depth. A strict calculation needs a skin-effect correction or the grade's loss curves; the p_e above is only an order-of-magnitude estimate.

#### What the standards fix: thickness and coating
On the material side, GB/T 2521.1-2016 "Cold-rolled electrical steel strip and sheet, fully processed — Part 1: Grain-non-oriented steel strip and sheet" specifies nominal thickness (commonly 0.35 mm and 0.50 mm) and specific total loss grades; surface insulation coatings have their own classification and insulation-resistance requirements, with the exact values in the standard text. On the machine side, eddy loss cannot be measured directly either: GB/T 1032-2023 "Test methods for three-phase asynchronous motors" runs a no-load test, subtracts stator copper loss and separates mechanical loss to obtain iron loss, then splits the two branches by loss separation at different frequencies (hysteresis approximately proportional to f, eddy approximately proportional to f²); IEC 60034-2-1:2014 "Rotating electrical machines — Part 2-1: Standard methods for determining losses and efficiency from tests" sets the test-method basis.
Keep the division of labour clear: GB/T 2521.1-2016 governs how sheet thickness is designated and what loss ceiling applies; GB/T 1032-2023 and IEC 60034-2-1:2014 govern how the machine is tested and how losses are split. Neither gives a field threshold for "how bad inter-sheet insulation must be to count as failed"; that judgement rests on factory values, trend data and teardown inspection.

#### Common variants (typology): from solid iron to amorphous ribbon
The same formula is applied with different thicknesses and materials to cut d² and ρ:

| Option | Sheet thickness (typical) | Suppression means | Usable frequency | Cost |
|---|---|---|---|---|
| Solid core | no lamination | none | DC, very low frequency | eddy loss is huge under AC, rarely used |
| Laminated core (non-oriented silicon steel) | 0.35 / 0.50 mm | inter-sheet insulating coating + stacking | mains to a few hundred Hz | punching and stacking labour, stacking factor about 0.95 |
| Thin high-grade silicon steel | 0.20–0.35 mm | thinner sheet + higher resistivity (Si, Al) | 400 Hz – 1 kHz | expensive, slightly lower saturation, burr-sensitive |
| Powder core | particle insulation, equivalent sheet thickness in µm | insulation between particles | hundreds of Hz – tens of kHz | low permeability, high cost, weak strength |
| Amorphous / nanocrystalline ribbon | order of 0.025 mm | very thin ribbon + high resistivity | mains – high-frequency transformers | brittle, hard to punch, lower saturation |

(Thicknesses and grades are typical orders of magnitude; see manufacturer data and the standard for actual values.)
Engineering meaning: thickness is not the only variable — ρ sits in the denominator and loop area in the numerator, and inter-sheet insulation matters just as much. So "thinner" helps, but past the process limit the next levers are silicon content, coating and structure; conversely, a low-frequency large machine is fine at 0.5 mm, and forcing 0.35 mm only adds cost.

#### Failure modes and field criteria
Abnormally rising eddy loss shows up in three observable ways:
- Broken inter-sheet insulation: local shorting lets the loop grow from "one sheet" to "one sheet plus its neighbour", so the effective thickness rises and loss climbs. Symptoms: no-load P0 above the same-model reference, local hot spots on the core (thermal camera), and in severe cases carbonised black coating between sheets. Criteria: P0 beyond the factory or same-batch reference (the percentage is set by maker and history, not by a standard threshold), plus thermal-camera localisation, plus teardown measurement of inter-sheet insulation resistance.
- Thick sheet at high frequency: as frequency rises without thinning the sheet, eddy loss grows with both f² and d². Symptoms: temperature rise over the limit (judged by the insulation-class limits in GB/T 755-2025 "Rotating electrical machines — Rating and performance"), falling efficiency, and a core hotter than the winding. Criteria: compare temperature rise with the design value at the same duty, and check whether no-load loss versus frequency has a slope close to the second power (eddy-dominated).
- Extra eddy currents in metal parts: magnet sleeves, pressure plates and end bells are inductively heated in the alternating field. Symptoms: magnet temperature high enough to risk irreversible demagnetisation (NdFeB grades and temperature behaviour are covered by GB/T 13560-2017 "Sintered neodymium iron boron permanent magnets"; the permissible temperature follows grade data and the maker's datasheet), distorted back-EMF waveform, falling efficiency. Criteria: thermal-camera magnet surface temperature, back-EMF waveform, efficiency trend.
Quick field order: first look at the slope of no-load loss versus frequency (near second power means eddy-dominated), then use a thermal camera to find hot spots (separating overall high flux from local insulation failure), and finally tear down to check the coating and insulation resistance.

Boundary: this card covers only how eddy currents arise in a core and how sheet thickness and frequency scale the loss; the hysteresis part belongs to [[hysteresis-loss]], and how a changing flux induces a voltage belongs to [[faraday-law]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Eddy-loss comparison diagram (orthographic comparison view, schematic, not to scale): in the solid core the eddy loops span the whole block, while in the laminated core each insulated sheet carries only a small loop; the inter-sheet insulation traps eddies within one sheet, and the bottom line notes that eddy loss scales with sheet thickness squared and frequency squared">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="40" y="56" width="120" height="96" fill="var(--surface)" stroke="var(--border)" stroke-width="2.2"/>
    <circle cx="100" cy="104" r="32" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <circle cx="100" cy="104" r="18" fill="none" stroke="var(--brand)" stroke-width="1.6"/>
    <text x="100" y="40" text-anchor="middle" fill="var(--brand)">Large eddies</text>
    <line x1="100" y1="44" x2="100" y2="70" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="100" y="172" text-anchor="middle" fill="var(--text-2)">Solid core</text>
    <line x1="128" y1="166" x2="104" y2="152" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="240" y="56" width="120" height="96" fill="var(--surface)" stroke="var(--border)" stroke-width="2.2"/>
    <line x1="240" y1="76" x2="360" y2="76" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="240" y1="94" x2="360" y2="94" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="240" y1="112" x2="360" y2="112" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="240" y1="130" x2="360" y2="130" stroke="var(--gray-4)" stroke-width="1.6"/>
    <ellipse cx="300" cy="66" rx="12" ry="5" fill="none" stroke="var(--brand)"/>
    <ellipse cx="300" cy="84" rx="12" ry="5" fill="none" stroke="var(--brand)"/>
    <ellipse cx="300" cy="102" rx="12" ry="5" fill="none" stroke="var(--brand)"/>
    <ellipse cx="300" cy="120" rx="12" ry="5" fill="none" stroke="var(--brand)"/>
    <ellipse cx="300" cy="138" rx="12" ry="5" fill="none" stroke="var(--brand)"/>
    <text x="300" y="40" text-anchor="middle" fill="var(--brand)">Small eddies</text>
    <line x1="300" y1="44" x2="300" y2="56" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="300" y="172" text-anchor="middle" fill="var(--text-2)">Laminated core</text>
    <line x1="328" y1="166" x2="304" y2="152" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="197" text-anchor="middle" fill="var(--text-2)">Eddy loss ∝ thickness² × frequency²</text>
    <text x="200" y="215" text-anchor="middle" fill="var(--text-3)">Inter-sheet insulation traps eddies per sheet</text>
  </g>
</svg>
```

### 一句话
Solid cores carry large eddies, laminated cores small ones: loss falls with sheet thickness squared.

### 使用场景
**什么时候用**
- Explaining why laminations, coatings and thin steel exist, especially at high frequency
- Naming the eddy branch when splitting iron loss and estimating its frequency growth
- Discussing extra heating of magnet sleeves and metal parts in alternating fields

**什么时候不用**
- Steady DC fields — no flux change means no eddies (true near the rotor magnets)
- Winding resistance heating — that is copper loss, not eddy
- Induction-motor torque production — the "positive use" case, owned by the rotating-field cards

### 主线位置
当前: 2
标题: Grasp the principles
说明: Eighth card: iron loss's second leg — how eddies form and how laminations defeat them, the core constraint of high-frequency design

1. Spawn eddies —— changing flux spins currents in conductors
2. Cage the loops —— laminations lock them inside one sheet
3. Multiply by frequency —— loss grows with frequency squared
4. Know the two faces —— loss in the core, force in a cage rotor

### 容易混淆
- vs **Hysteresis loss**：hysteresis grows with frequency and follows material; eddy grows with frequency squared and follows laminations and resistivity — different laws for the two legs.
- vs **Copper loss**：copper loss is I²R in the winding conductors; eddy loss is induced heating in the core and metal parts — entirely different homes.
- vs **Induction heating**：there eddies are deliberately amplified for heating; in motors they are a pest, suppressed by material and structure.

### 选择题
Replacing 0.5 mm laminations with 0.35 mm (all else equal), eddy loss becomes roughly what fraction?
- A. Basically unchanged
- B. About 0.8 times (a slight drop)
- C. Clearly lower, between 0.25 and 0.5 times
- D. It increases
答案: C
解析: Eddy loss falls roughly with the square of thickness: (0.35/0.5)² ≈ 0.49, i.e. about half; option B at 0.8 times is clearly too conservative, so C is right.

### 接下来学什么
- [[faraday-law]] —— eddy currents' parent: how flux change rates induce voltage
- [[lamination-thickness]] —— the engineering account of sheet choice, in t7
- [[iron-loss-in-pmsm]] —— t3 folds hysteresis and eddy into the machine's iron loss

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 5 "Electromagnetic Induction and Transients": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2521.1-2016 Cold-rolled electrical steel strip and sheet, fully processed — Part 1: Grain-non-oriented steel strip and sheet: Standards Press of China, 2016 (nominal thickness, specific total loss grades, surface insulation coating)
- GB/T 1032-2023 Test methods for three-phase asynchronous motors: Standards Press of China, 2023 (no-load test and iron-loss separation)
- IEC 60034-2-1:2014 Rotating electrical machines — Part 2-1: Standard methods for determining losses and efficiency from tests: International Electrotechnical Commission, 2014
- GB/T 755-2025 Rotating electrical machines — Rating and performance: Standards Press of China, 2025 (insulation classes and temperature-rise limits)
- GB/T 13560-2017 Sintered neodymium iron boron permanent magnets: Standards Press of China, 2017 (grades and temperature behaviour)
