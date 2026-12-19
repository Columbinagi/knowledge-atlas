## 412. Single-Layer Winding

- id: `single-layer-winding`
- 主题: `t4`

### 你可能会说

> Old small motors carry only one bundle of wire per slot and wind fast — what does this easy layout give up?

### 是什么
A single-layer winding puts one coil side per slot with no layer split — the whole slot goes to conductors; it saves process and insulation at the cost of a pitch locked by the connection pattern and a crowded, crossing end region. It exists for one reason: on small, cost-sensitive machines, trade the least insulation and process for the highest slot utilisation.

### 别名
Single-layer insertion、One-layer winding、Single-layer chain winding、Single-layer criss-cross

### 正文分点
#### What you see on teardown
Each slot cross-section holds one conductor bundle and no inter-layer sheet — what is dropped is the layer-to-layer sheet, not the slot liner to ground; the liner still goes in, commonly 0.2–0.3 mm composite paper in random-wound small motors (typical value, varies with maker and voltage class; materials belong to [[slot-and-phase-insulation|Slot and Phase Insulation]]). End turns cross and weave through each other rather than stacking in two tidy layers. Chain, criss-cross and concentric are the three common single-layer variants: different end shapes, always one layer inside the slot. On teardown look at the slot first: one group of sides per slot and no transverse insulating barrier inside.

#### What is saved
With no inter-layer sheet, the same slot holds more copper: the sheet plus the process gap between the two layers typically eats 0.3–0.5 mm of slot height (estimate, depends on the insulation build) — a few percent of slot area, so the fill factor runs higher than double layer (quantified in [[slot-fill-factor|Slot Fill Factor]]). Insertion has no layer-flipping or side-lifting step either, so hand and semi-automatic winding are fast; chain coils are all the same size, one winding die suffices. For small, cost-sensitive motors with loose waveform demands these savings often decide for single layer outright — in textbook terms, random-wound machines below 10 kW are its home ground.

#### What is lost
With one side per slot the pitch is locked jointly by the phase belt and the connection pattern: shortening it is not a matter of editing one pitch number but of switching the whole end scheme (chain↔criss-cross↔concentric), and slot layout, winding die and insertion order change with it (pitch choice itself belongs to [[coil-pitch|Coil Pitch]]). One harmonic weapon is gone (compare [[double-layer-winding|Double-Layer Winding]]). Crossing ends bring two more consequences: forming and tying are harder, and the axial end length usually grows rather than shrinks; the small phase-to-phase clearance at crossings is the classic insulation weak point. Finally, a single-layer slot has one coil side, so the coil count is only half of double layer and each coil needs twice the turns for the same series turns — heavier coils to wind and insert.

#### Common variants (typology)
The three variants are not a style choice but the engineering answer to "what q is, how the ends are laid":
- Chain: constant pitch, one loop inside the next, for q=2. The standard example is a 4-pole 24-slot machine: q=2, pole pitch τ=6 slots, y=5 (one slot short, 150° electrical), coils connected as 2–7, 8–13, 14–19, 20–1; the pitch is always odd and all coils are identical.
- Criss-cross: large and small coils alternate, for odd q. Example, 4-pole 36-slot: q=3, large coil y=9 (2–11), small coils y=8 (1–9, 10–18); short end connections, less copper and insulation.
- Concentric: nested coils of unequal pitch, for 2-pole machines with large q. Example, 2-pole 24-slot: q=4, large coil y=11, small coil y=9; easy insertion, few stacked end layers, good cooling, but awkward winding and long ends.
Order of choice: q first fixes the shape, then end space and labour decide. What the three share is one layer in the slot — the ends change, not the slot.

#### Dimension chain: from slot area to end length
The chain has two segments. In the slot: slot area minus the liner build gives the usable area, filled with conductors up to the fill limit; with no inter-layer sheet the usable slot height is 0.3–0.5 mm more than a double-layer design on the same core (estimate). At the ends: the straight part is set by core length, total axial length = core length + overhang at both ends; single-layer ends must cross the neighbouring coil ends, so the overhang usually runs larger and the frame must be sized by the ends, not the core. The two segments couple at fill: extra copper in the slot raises loss density and temperature rise, a longer end raises windage and axial size — single layer is not simply "cheaper", it moves margin from insulation to space.

#### How to use the standards
- GB/T 2900.25-2008 Electrotechnical terminology — Rotating electrical machines: pitch, pole pitch and slot liner terminology follow it; align definitions before writing a specification so "single layer" cannot mean layers in the slot on one drawing and layers at the end on another.
- GB/T 1032-2023 Test methods for three-phase induction motors: DC resistance, insulation resistance, the impulse-voltage turn-insulation test and the power-frequency withstand voltage test are all in it — the weak point of a single-layer winding is the end crossing, and these tests are what catch it at the factory and in repair (test voltages and criteria per the standard's own clauses).
- GB/T 755-2025 Rotating electrical machines — Rating and performance: temperature-rise limits are graded by insulation class; single layer gives the slot more copper, so check the rise margin against it instead of trusting a good fill number.
- GB/T 14711-2025 General safety requirements for small and medium rotating electrical machines: insulation resistance and dielectric strength are the safety floor; the standard requires both, with the actual limits in its own text.

#### Failure and field criteria
The typical single-layer failure is not inter-layer breakdown (there is no inter-layer sheet) but phase-to-phase short at the end crossings and ground breakdown at the slot mouth. Symptom: one phase draws more current, local overheating, smoke or tripping; on teardown the paper at a crossing is worn through with blackened or even fused copper, or the liner at the slot mouth is scored by insertion and tracking starts there. Field order: (1) megohmmeter insulation resistance clearly below sister machines is suspect; (2) three-phase DC resistance unbalance above ±5% (shop rule of thumb; GB/T 1032-2023 specifies the measurement method but no universal limit, and limits vary by maker); (3) impulse test waveform differs from the reference (a GB/T 1032-2023 test item), meaning a turn or phase short already exists; (4) power-frequency withstand voltage breakdown locates the phase. Finally use the teardown mark to tell crossing from slot mouth — do not decide on resistance alone.

#### Where it fits
Single layer is common in fractional-horsepower motors, fan and pump drives, and older line-fed machines. Designs with explicit back-EMF sinusoidal, low-noise or flat-wire requirements go double layer directly. This card covers layout only; quantified discounts live in [[winding-factor|Winding Factor]].

Boundary: this card only covers the one-layer-per-slot layout and its three end variants. Insulation materials and processes belong to [[slot-and-phase-insulation]], pitch selection belongs to [[coil-pitch]], fill-factor quantification belongs to [[slot-fill-factor]], and the direct layer-count comparison belongs to [[double-layer-winding]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Stator slot cross-section, cut perpendicular to the shaft: one bundle and only a slot liner on the left; top and bottom coil sides with layer insulation between them on the right; gray hatch for iron and dense hatch for copper, cavity left blank">
  <defs>
    <pattern id="hatch-412-fe" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-412-cu" width="5" height="5" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--brand)" stroke-width="1.2"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="34" y="176" width="132" height="28" fill="url(#hatch-412-fe)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="40" y="52" width="30" height="124" fill="url(#hatch-412-fe)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="130" y="52" width="30" height="124" fill="url(#hatch-412-fe)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M70 52 V176 H130 V52" fill="none" stroke="var(--text-2)" stroke-width="2.4"/>
    <path d="M74 58 V172 H126 V58" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
    <rect x="79" y="64" width="42" height="102" fill="url(#hatch-412-cu)" stroke="var(--brand)" stroke-width="1.6"/>
    <rect x="234" y="176" width="132" height="28" fill="url(#hatch-412-fe)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="240" y="52" width="30" height="124" fill="url(#hatch-412-fe)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="330" y="52" width="30" height="124" fill="url(#hatch-412-fe)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M270 52 V176 H330 V52" fill="none" stroke="var(--text-2)" stroke-width="2.4"/>
    <path d="M274 58 V172 H326 V58" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
    <rect x="279" y="64" width="42" height="40" fill="url(#hatch-412-cu)" stroke="var(--brand)" stroke-width="1.6"/>
    <rect x="279" y="120" width="42" height="46" fill="url(#hatch-412-cu)" stroke="var(--brand)" stroke-width="1.6"/>
    <line x1="279" y1="110" x2="321" y2="110" stroke="var(--orange)" stroke-width="2"/>
    <line x1="279" y1="114" x2="321" y2="114" stroke="var(--orange)" stroke-width="2"/>
    <text x="100" y="22" text-anchor="middle" fill="var(--text)">Single: one bundle</text>
    <text x="300" y="22" text-anchor="middle" fill="var(--text)">Double: two layers</text>
    <text x="100" y="42" text-anchor="middle" font-size="12" fill="var(--text-2)">Slot liner</text>
    <text x="296" y="42" text-anchor="middle" font-size="12" fill="var(--text-2)">Layer insulation</text>
    <text x="200" y="219" text-anchor="middle" font-size="12" fill="var(--text-3)">Section view: dense = copper, gray = iron</text>
    <line x1="100" y1="46" x2="74" y2="58" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M296 46 V57 H322 V111" fill="none" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
One bundle saves insulation; two layers buy pitch freedom

### 使用场景
**什么时候用**
- Assessing small or cost-sensitive proposals: check single layer first
- Identifying winding style when repairing old motors, judging a rewind plan
- Quantifying fill and labor differences against the double-layer option

**什么时候不用**
- Explicit back-EMF or noise targets — move into the double-layer route
- Hairpin and automated-line proposals — double layer is their base
- Numeric harmonic attenuation — the winding-factor and harmonics cards

### 主线位置
当前: 3
标题: 拆解部件
说明: One layer per slot: fill and process saved, pitch freedom handed over

1. See the single layer —— one bundle per slot, no inter-layer sheet
2. Keep the savings —— higher fill, faster insertion, less insulation
3. Keep the losses —— locked pitch, crossing ends hard to form
4. Draw the boundary —— waveform-sensitive designs go double layer

### 容易混淆
- vs **Double-layer winding**：single layer saves insulation and steps per slot; double layer trades them for free pitch and tidy ends — the direct rival on the same slot area.
- vs **Concentrated winding**：tooth-wound concentrated windings often appear single-layer, but "single layer" counts layers in a slot while "concentrated" says where the coil is wound.
- vs **Concentric winding**：concentric is one end-turn shape within single-layer windings (nested coils), not a category parallel to it.

### 选择题
A fan motor has no waveform requirement and chases minimum cost. On the same core, what is the main advantage of single layer over double layer?
- A. More sinusoidal back-EMF
- B. Higher slot fill and fewer insertion steps
- C. End turns are always shorter
- D. Stronger harmonic suppression
答案: B
解析: Single layer drops the inter-layer sheet and the layer-flipping step, winning fill and labor; its waveform and suppression are weaker and crossing ends usually run longer.

### 接下来学什么
- [[double-layer-winding]] —— see both sides of the trade side by side
- [[slot-fill-factor]] —— where the single-layer fill advantage is quantified

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.3 "Three-phase single-layer windings": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. 1997 (2016 reprint), Ch. 6 on winding form selection: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 2900.25-2008 Electrotechnical Terminology — Rotating Electrical Machines, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008 (IEC 60050-411:1996, IDT; pitch, pole pitch and slot liner terms)
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors, State Administration for Market Regulation and Standardization Administration of China, 2023 (DC resistance, insulation resistance, impulse-voltage turn-insulation test, power-frequency withstand voltage test)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (temperature-rise limits graded by insulation class)
- GB/T 14711-2025 General Safety Requirements for Small and Medium Rotating Electrical Machines, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2013 (insulation resistance and dielectric strength requirements)
