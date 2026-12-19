## 708. Stamping Process and Dies

- id: `stamping-process`
- 主题: `t7`

### 你可能会说

> Why does volume production always punch laminations with a progressive die? How bad are burrs and punching stress for a motor, really?

### 是什么
Stamping is the mainstream lamination process: a progressive die chains pilot holes, slotting and blanking into one line, producing one sheet per stroke. Efficiency and consistency come at the cost of die investment; burrs and punching stress are its two quality killers.

### 别名
Punching process、Progressive stamping、Blanking and slotting、Die punching

### 正文分点
#### How a progressive die works
Coil stock feeds at a fixed pitch; one progressive die performs in sequence: positioning and pilot holes → slot punching → shaft hole / interlock forms → blanking the single sheet. One stroke, one sheet, tens to hundreds per minute, extremely low unit cost. A die typically has 3–6 stations (typical, varies with geometry and die maker); pilot pins enter the already-pierced locating holes before the next stroke, and that is what holds pitch and slot positions. The price is weeks of die development and high tooling cost that only volume can amortize.

#### Why burrs are the killer
A punched edge runs, from outside in, through roll-over, burnished band, fracture band and burr: too much clearance widens the fracture band and pulls the burr up; too little causes secondary shearing, which also raises the burr and wears the die edge fast. Cutting clearance is commonly 5%–10% of sheet thickness (typical, varies with material and accuracy).
Burr height is graded by GB/T 33217-2016, Burr height of stamping parts: the standard bands the limit by tensile strength, machining-accuracy level and sheet thickness, and the values are in its tables — a drawing that says "burr height not greater than X" should cite that standard and select the band by thickness, not just say "deburr". Once a burr exceeds the interlaminar coating (only micrometres thick), stacking bridges adjacent sheets and interlaminar shorts start there, with local eddy heating and core burn marks (the coating side belongs to [[lamination-insulation-coating|Lamination Insulation Coating]]). A common shop-floor criterion is a burr no greater than 0.05 mm (company practice, adjusted to product and coating thickness), with burr-height trend monitoring die wear.

#### Unspecified tolerances and how to dimension the drawing
Dimensions on a stamped sheet that are not individually toleranced — slot positions, outside diameter, shaft hole — follow GB/T 15055-2021, Permissible deviations for dimensions without individual tolerance for stamping parts; the standard assigns deviations to linear and angular dimensions by grade, and the grade codes and values are in the standard text, so the drawing should name the grade in its technical requirements. Critical dimensions cannot rely on unspecified tolerances: shaft-hole diameter, slot positions and outside diameter must be dimensioned individually. For geometry, GB/T 1184-1996, Geometrical tolerances for features without individual tolerance indications, covers only straightness, flatness, perpendicularity, symmetry and circular run-out — coaxiality is not included, so the coaxiality of shaft hole to outside diameter must be called out, otherwise the eccentricity is left to stacking and assembly.

#### Punching stress
Material near the cutting edge is work-hardened: local permeability drops and iron loss rises. High-silicon, high grades are more sensitive. Stress-relief annealing restores most of it (see [[stacking-factor-annealing|Stacking Factor and Annealing]]), but the process chain must reserve that step; burrs and oil must also be cleaned before annealing, or the interlaminar short points survive it.

#### Die wear and regrinding criteria
Edge wear is gradual: burr height rises, punching force rises and the burnished band shrinks — all in the same direction. The regrinding criterion is the burr trend: when consecutive samples exceed the drawing limit, or approach it and do not fall back after a touch-up, stop and regrind; after regrinding, re-confirm burr, outside diameter and slot position on the first part. Edge material and hardness follow the die maker's recommendation (cold-work die steel; edge hardness commonly HRC58–62, typical, varies with steel and heat treatment). Sampling lot size and acceptance for burr and appearance can follow GB/T 2828.1-2012, Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection.

#### When not to stamp
Prototypes and small batches use laser cutting (see [[laser-cutting-prototypes|Laser Cutting and Prototypes]]); ultra-thin or exotic shapes may go to etching; very large diameters can exceed die and press capability. Stamping fits: frozen design, large volume, stable geometry.

#### Common variants (typology)
| Process | Tooling investment | Rate | Burr and consistency | Typical use |
|---|---|---|---|---|
| Progressive die | High; weeks of development | High; one sheet per stroke | Burr grows with edge wear; best sheet-to-sheet consistency | Frozen high-volume parts with stable geometry |
| Compound die | Medium-high | Medium-high; a full sheet per stroke | One locating step; good slot-to-outside concentricity | Medium-large volume, tight accuracy |
| Single-operation dies | Low | Low; several dies in sequence | Repeated locating, accumulated error | Small batches, trial builds |
| Laser cutting | No die | Slow per part, slower in volume | No punching burr, but a heat-affected zone | Prototypes, small batches, exotic shapes |
| Etching | No die, needs artwork | Low | No burr, high accuracy; not for thick stock | Ultra-thin, exotic small parts |

Note: rates and investment are engineering rules of thumb, varying with equipment, geometry and volume; one geometry can combine processes, and the boundary is batch size and design stability.

#### Failure symptoms and field criteria
Burr bridging: high iron loss and local overheating, even burn marks, after stacking; criteria are sampled burr height above limit before stacking, or iron loss above design with local hot spots after.
Pitch error or worn pilot pins: slot positions misalign between sheets, slots do not line up after stacking and winding gets hard; criteria are slot position beyond drawing tolerance, or visible slot misalignment in the stack.
Slug pulling: slugs are dragged out and trapped between sheets, leaving local bumps and gaps after stacking; criteria are press marks on the sheet and local stack-height excess.
Punching stress: iron loss above the grade's nominal; the criterion is iron loss before vs after annealing on the same grade (recovery belongs to [[stacking-factor-annealing|Stacking Factor and Annealing]]).

Boundary: this card covers only the stamping route, its process window and two quality killers; how stamped sheets are stacked into a core belongs to [[lamination-stacking-methods|Lamination Stacking Methods]], recovering punching stress by annealing to [[stacking-factor-annealing|Stacking Factor and Annealing]], small-batch prototypes to [[laser-cutting-prototypes|Laser Cutting and Prototypes]], and how burrs bridge layers plus coating selection to [[lamination-insulation-coating|Lamination Insulation Coating]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Process (progressive-die sequence): coil stock feeds from the left at a fixed pitch through three stations — pierce, slots, blank — one sheet per stroke, and the blanked sheet with slots and a central shaft hole comes out at the right. Schematic, not to scale.">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="16" y="104" width="330" height="16" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <path d="M24 112 L40 112" stroke="var(--brand)" stroke-width="2"/>
    <path d="M36 107 L43 112 L36 117 Z" fill="var(--brand)"/>
    <rect x="48" y="52" width="84" height="40" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="158" y="52" width="84" height="40" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="268" y="52" width="84" height="40" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="90" y="77" text-anchor="middle" fill="var(--text)">Pierce</text>
    <text x="200" y="77" text-anchor="middle" fill="var(--text)">Slots</text>
    <text x="310" y="77" text-anchor="middle" fill="var(--text)">Blank</text>
    <path d="M85 96 L95 96 L90 104 Z" fill="var(--brand)"/>
    <path d="M195 96 L205 96 L200 104 Z" fill="var(--brand)"/>
    <path d="M305 96 L315 96 L310 104 Z" fill="var(--brand)"/>
    <circle cx="84" cy="112" r="2.5" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1"/>
    <circle cx="96" cy="112" r="2.5" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1"/>
    <rect x="186" y="106.5" width="4" height="11" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1"/>
    <rect x="194" y="106.5" width="4" height="11" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1"/>
    <rect x="202" y="106.5" width="4" height="11" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1"/>
    <rect x="210" y="106.5" width="4" height="11" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1"/>
    <line x1="310" y1="120" x2="310" y2="136" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 3"/>
    <rect x="282" y="136" width="56" height="56" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="310" cy="164" r="10" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/>
    <rect x="296" y="141" width="5" height="9" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1"/>
    <rect x="303" y="141" width="5" height="9" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1"/>
    <rect x="296" y="178" width="5" height="9" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1"/>
    <rect x="303" y="178" width="5" height="9" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1"/>
    <text x="252" y="154" text-anchor="end" fill="var(--text)">Sheet</text>
    <line x1="254" y1="150" x2="282" y2="150" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="16" y="212" font-size="12" fill="var(--text-3)">Process: coil feed → pierce → slots → blank</text>
  </g>
</svg>
```

### 一句话

One coil feed, three stations, one stroke: holes, slots, then the sheet.

### 使用场景
**什么时候用**
- Frozen design in volume production: stable geometry, large batches, unit-cost sensitive
- Production cores needing consistency (burr, sheet weight, slot tolerances)
- Assessing manufacturability of high-grade thin steel

**什么时候不用**
- Prototypes and small batches — laser cutting is faster and cheaper, see [[laser-cutting-prototypes|Laser Cutting and Prototypes]]
- Geometry still iterating — every slot change means die work
- Studying the mechanism of punching's effect on magnetism — see [[stacking-factor-annealing|Stacking Factor and Annealing]]

### 主线位置
当前: 4
标题: Learn the design
说明: The backbone of the core process chain: slot design must know stamping's constraints from the start

1. Design slot shapes —— stampable: sharp corners and narrow webs have process limits
2. Set the burr limit —— written on the drawing, matched to coating thickness
3. Plan the annealing step —— high grades reserve stress-relief annealing in the chain
4. Verify in volume —— sample burr height and iron loss to monitor die wear

### 容易混淆
- vs **Laser cutting**：no die, fast turnaround, but heat-affected and slow per part; stamping needs dies, runs fast and consistent — the boundary is batch size and design stability.
- vs **Etching**：chemically milled sheets for ultra-thin, exotic small parts with high accuracy and low volume; regular motor laminations do not rely on it.
- vs **Die design itself**：this card covers route and quality killers; die structure (station layout, clearance) is the die engineer's specialty, not expanded here.

### 选择题
Production sampling shows burr height steadily increasing. The most likely cause and most direct consequence?
- A. Material got softer; stacking factor rises
- B. Die edges worn; burrs bridge adjacent sheets, causing interlaminar shorts
- C. Coating got thicker; hysteresis loss rises
- D. Coil too narrow; slots become shallower
答案: B
解析: Burr growth with die wear is a regular phenomenon; once burrs exceed coating thickness they bridge sheets and create interlaminar short points with local eddy heating. The correct response is monitoring burr height and regrinding/changing dies in time.

### 接下来学什么
- [[lamination-stacking-methods]] —— how punched sheets become a core: riveting, welding, gluing
- [[stacking-factor-annealing]] —— how punching stress recovers and how the stacking factor is accounted

### 来源

- Process terminology and progressive-die station layout follow the textbook Stamping Process and Die Design (《冲压工艺与模具设计》), China Machine Press; edition and ISBN are not public, and no quantitative values are quoted here.
- GB/T 2521.1-2016 Cold-rolled non-oriented electrical steel strip and sheet — Part 1: General requirements, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2016.
- Burr height limits and die-replacement criteria are set by individual motor makers’ internal standards; no unified public standard exists, so the values are not public.
- GB/T 33217-2016 Burr Height of Stamping Parts: AQSIQ, SAC, 2016 (issued 2016-12-13, effective 2017-07-01; graded burr-height limits by tensile strength, machining-accuracy level and sheet thickness; the values are in the standard tables, so this card only paraphrases the grading approach).
- GB/T 15055-2021 Permissible Deviations for Dimensions without Individual Tolerance for Stamping Parts: SAMR, SAC, 2021 (issued 2021-10-11, effective 2022-05-01; tolerance grades and deviations for linear and angular dimensions).
- GB/T 1184-1996 Geometrical Tolerances for Features without Individual Tolerance Indications: State Bureau of Technical Supervision, 1996 (covers only straightness, flatness, perpendicularity, symmetry and circular run-out).
- GB/T 2828.1-2012 Sampling Procedures for Inspection by Attributes — Part 1: Sampling Schemes Indexed by Acceptance Quality Limit (AQL) for Lot-by-Lot Inspection: AQSIQ, SAC, 2012 (issued 2012-11-05, effective 2013-02-15).
