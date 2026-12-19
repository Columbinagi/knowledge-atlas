## 844. Cost Awareness

- id: `cost-awareness-design`
- 主题: `t8`

### 你可能会说

> What can design actually "save"? Why is it said that the big cost share is locked long before production?

### 是什么
Cost awareness is not price squeezing; it is knowing "where each design decision spends": material tiers, tolerance grades, process routes, platform redundancy — most product cost is fixed at the design stage, and only the small change remains for production. This atlas carries no prices or market figures; only the direction and magnitude of cost-relevant decisions. Why it exists: in a motor the shadow of cost falls mostly on four drawing-borne decisions — material, tolerance, process and platform — not on the quotation; a quote moves the water level's ripples, the drawing sets the level.

### 别名
Cost-conscious design、Design economics、Cost awareness、Design-to-cost

### 正文分点
#### Where cost comes from
Design-side cost sits in five buckets, each with a movable design handle:
1. Material tier — magnet family and grade, steel grade and thickness, bearing class, magnet-wire specification (see [[magnet-selection-in-design|Magnet Selection]] and [[iron-loss-grade-naming|Iron Loss Grades]]). Magnitude: materials typically make up around half of a drive motor's BOM (typical value, varying with maker and power class; no specific prices quoted).
2. Tolerance grade — every tight tolerance buys gauges, extra operations and extra inspection; the most easily overlooked hidden cost (see [[tolerance-chain-design|Tolerance Chain Design]]).
3. Process route — die casting vs machining, die-cast aluminium vs copper-bar rotor, welding vs bolting (see [[frame-casting-processes|Frame Casting and Die Casting]]).
4. Platform redundancy — shared parts buy development-cost dilution at the price of overweight and oversize (see [[platform-design-motors|Platform Design]]).
5. Development and tooling — one-off mould, fixture and test cost, spread over annual volume; the lower the volume, the heavier this bucket (see the amortization example below).
Two items do not belong to the design account: purchasing negotiation (commercial spread on the same drawing) and logistics/overhead allocation (they follow the plant and supply chain) — a designer should not treat these as their cost lever.

#### Locked at design
Engineering-experience footing: roughly 70%–80% of final cost is fixed by concept and detail design. That ratio is an industry rule of thumb, varies widely between products and is not used here as a standard figure; but the judgment it points to is solid — at review, first ask "could this decision be changed later?" Magnet grade, frame material and tolerance allocation are decisions that, once changed, move a mould, a fixture or a supply chain. After production starts only edges can be shaved: packaging, a secondary supplier, compressed labour hours. The designer's cost lever far exceeds the buyer's negotiation lever.

#### A worked example: one tolerance grade up, how much more
Take a φ80 bearing-seat fit dimension. Standard tolerances per GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits:
- IT8: tolerance zone 46 μm;
- IT7: zone 30 μm, 35% narrower than IT8 (30/46≈0.65);
- IT6: zone 19 μm, a further ~37% narrower than IT7 (19/30≈0.63).
Process cost: IT8 is reachable by fine turning; IT7 usually needs grinding; IT6 needs fine grinding or honing — one to two extra operations, with unit labour time up 20%–50% by typical values (varying with maker and batch). Gauging moves from calipers/micrometers to an air gauge or CMM, and inspection hours plus equipment depreciation rise with it.
The criterion is not "can we hold it" but "does the function need the remaining 27 μm" (46−19 μm): if the bearing outer ring is a transition fit and clearance is removed by end-cap preload, IT8 suffices; only precision spindles or high-speed regions chase IT6. Paying process money for precision nobody needs is the commonest waste on the design side (see [[tolerance-chain-design|Tolerance Chain Design]]).

#### Unspecified tolerances are also a line item
If every dimension on the drawing carries a tolerance, every dimension must be measured. Declaring "unspecified tolerances to class m" in the title block per GB/T 1804-2000 General Tolerances — Tolerances for Linear and Angular Dimensions without Individual Tolerance Indications lets non-fitting dimensions fall back to sampling or visual check, cutting drawing and inspection hours together. The price is shop-floor freedom: class m allows ±0.3 mm in the 30–120 mm range (standard table prevails); if a dimension actually carries a functional constraint but is left unmarked, you get the classic dispute of "drawing passes, assembly won't fit". So the scope of "unspecified" must be written down (see [[design-output-bom-drawings|Design Outputs]]).

#### The trade-off order
Cut cost in ascending order of change radius: ① change parameters, not specifications (slot-pole, turns and wire gauge inside the electromagnetic design — see [[slot-pole-combination|Slot-Pole Combination]] and [[turns-and-wire-sizing|Turns and Wire Sizing]]); ② change process, not material (same grade, different route); ③ change platform configuration, not tooling (borrow existing platform parts); ④ only then move material tier and tolerance grade — the last two demand re-verification of temperature rise, life and fits. Reverse the order and the savings are eaten by re-validation and tooling changes.
Footing: meet functional and reliability floors first, then spend on performance surplus; whether "one magnet tier up for 0.5% efficiency" is worth it must be judged on the machine's whole-life account (energy saved by efficiency, maintenance saved by reliability), not on the motor's unit price — a wrong footing guarantees a wrong verdict.
How to account for a material downgrade (example): magnet N42→N38, remanence about 1.30 T→1.24 T (typical values, varying with maker). At constant torque, current scales with 1/B → current rises about 5%; copper loss scales with I² → about 10%, and temperature rise follows. Criterion: does the temperature rise stay under the limit for the insulation class (judged by the temperature-rise limits of GB/T 755-2025 Rotating Electrical Machines — Rating and Performance; class F is commonly of the order of 105 K by the resistance method, exact figures and methods being those in the standard text). The 155 ℃ hot spot of class F is the thermal-class ceiling (GB/T 11021-2014 Electrical Insulation — Thermal Classification and Designation), not an allowable temperature rise — the two figures are constantly confused. The downgrade saves magnet money and pays in efficiency and temperature-rise margin; the account must include both.

#### Common variants (typology)
All aiming at "lower cost", but different routes carry different prices:

| Variant | What it gains on cost | What it costs |
|---|---|---|
| Cast-iron frame (HT200/HT250) | Cheap material, good damping, low noise and vibration | Heavy, many machining operations, cooling relies on external air path |
| Aluminium die-cast frame (ADC12 etc.) | Light, complex water jackets possible, low unit price at volume | High mould cost (hundreds of thousands of RMB, typical), heavy amortization at low volume, less damping than cast iron |
| welded steel-plate frame | No large mould cost, flexible at low volume | Weld quality and distortion control, poorer appearance and consistency |
| Platform shared parts | Tooling/development cost diluted, mature supply chain | Performance surplus per model (volume, weight, cost redundancy) |
| Custom dedicated parts | Dimensions and performance fit exactly | Tooling and validation carried by one model, long lead time |
| Standard parts (bearings/keys/fasteners) | Off-the-shelf, cheap, replaceable | Dimensions constrained by standards, layout must give way |
| Unspecified tolerances to class m | Fewer drawing and inspection hours | Wide shop-floor freedom; an unmarked functional dimension causes disputes |

Tooling amortization example: one die-casting mould at RMB 500,000 (illustrative, varying with maker and press) → 25 RMB/unit at 20,000 units/year; 250 RMB/unit at 2,000 units/year — a 225 RMB/unit difference. That is why "platform vs custom" must be computed on annual volume (see [[platform-design-motors|Platform Design]]).

#### Failure and field criteria
- Material downgraded too far: temperature rise over limit (judged per GB/T 755-2025), efficiency down, magnet operating point approaching the demagnetization knee. Criterion: temperature-rise test result, plus no-load back-EMF deviation from the design value.
- Tolerance too tight: line yield drops, lead time stretches, suppliers add surcharges. Criterion: a dimension whose defect rate stays above 2%–3% (shop-floor rule of thumb) sends you back to the tolerance chain to check whether "design need" and "process capability" were conflated.
- Tolerance too loose: fits work loose, air-gap unevenness (above 10% carries a risk of rotor rub), vibration and noise rise. Criterion: measured air-gap deviation and vibration values (see [[tolerance-chain-design|Tolerance Chain Design]]).
- Platform redundancy: per-model amortization climbs, volume and weight exceed the need. Criterion: when mould cost/annual volume exceeds on the order of 5%–10% of the unit target cost, switch to custom or change process.
- Unspecified tolerance on a functional dimension: assembly won't fit or fits too loosely while the drawing "passes" — the criterion is first-pass assembly yield and field rework records.

#### How to talk cost
No prices, no market forecasts here: only direction and magnitude, expressed as questions — "would tightening this tolerance significantly raise process cost?", "is this material tier necessary for this design?" The test of "necessary" comes from function and standards (temperature rise, life, fits), never from the quotation.

#### How to use the standard clauses
GB/T 1800.1-2020 supplies tolerance-zone definitions and values (the input for cost differences); GB/T 1804-2000 supplies unspecified-tolerance classes (governing drawing marking and inspection scope); GB/T 755-2025 supplies temperature-rise limits (the acceptance criterion after a material downgrade); GB/T 11021-2014 supplies thermal classes (which class 155 ℃ belongs to). Cost itself has no national standard: material prices, labour rates and tooling costs are commercial data and are not carried here (no public clause found); use vendor quotations and internal labour norms.

Boundary: this card covers only which design decisions move cost, in what direction and by what order of magnitude; the tolerance-chain calculation is [[tolerance-chain-design]], process capability and manufacturability are [[dfm-motor-design|Design for Manufacturing]], the platform account is [[platform-design-motors]], and actual prices or market data are not carried here (not public).

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cost influence falls stage by stage (chart view): the design-stage bar is tallest because materials, tolerances and process routes are fixed there, prototype is much lower, and production only a short stub; a dashed line joins the bar tops to show the falling trend, meaning little cost room remains after production starts">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="60" y1="176" x2="372" y2="176" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="80" y="56" width="76" height="120" rx="4" fill="var(--brand)" fill-opacity=".16" stroke="var(--brand)" stroke-width="2.2"/>
    <rect x="182" y="116" width="76" height="60" rx="4" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="284" y="150" width="76" height="26" rx="4" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="118" y="44" text-anchor="middle" fill="var(--text)">Design</text>
    <text x="220" y="104" text-anchor="middle" fill="var(--text)">Prototype</text>
    <text x="322" y="138" text-anchor="middle" fill="var(--text)">Production</text>
    <polyline points="118,52 220,112 322,146" fill="none" stroke="var(--gray-5)" stroke-width="1.4" stroke-dasharray="6 4"/>
    <text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--text-3)">The big share is locked at design; only edges remain</text>
  </g>
</svg>
```

### 一句话
The big cost share is locked at design; production only shaves edges.

### 演示注解

Figure note: chart view — cost influence falling from design to production.

### 使用场景
**什么时候用**
- Weighing "is the performance surplus worth it" at concept stage
- Asking "is it necessary" when reviewing tolerances and material tiers
- Explaining to non-design roles which decisions are immovable

**什么时候不用**
- Looking up prices or market data — not carried here (not public / not applicable)
- Platform accounting — see [[platform-design-motors|Platform Design]]
- Choosing process routes — the t7 process cards

### 主线位置
当前: 4
标题: Learn the design
说明: The design chain's economic dimension: cost is the shadow of design decisions, following every drawing

1. Know the four sources —— materials / tolerances / routes / redundancy
2. Know the timing —— design locks the big share
3. Trade on the machine account —— whole-life footing
4. Express as criteria —— direction and magnitude, no prices

### 容易混淆
- vs **Cost down**：cost-down shaves water from an already-fixed cost after production starts; cost awareness is not pouring water in before it sets — different timing, different means.
- vs **Cheap vs cheaply made**：downgrading material saves today and may repay in temperature rise, life and reliability — judge on the machine account, not the unit price.
- vs **Value engineering**：VE is the systematic function/cost method — a structured tool of cost awareness; this card covers the awareness and footing, the method belongs to methodology texts.

### 选择题
A proposal claims "one magnet tier up gives 0.5% efficiency (order of magnitude)". The correct judgment footing?
- A. Unit cost rises, so reject
- B. The machine's whole-life account: efficiency gains + reliability impact against the cost increment
- C. A nicer efficiency number is enough
- D. The pricier magnet is always better
答案: B
解析: The footing is the machine's whole-life account (operating energy saved + reliability impact vs the cost increment). A sees only the unit, C sees only the metric, D sees nothing — all lack the right account.

### 接下来学什么
- [[case-c-prototype-iteration]] —— the last stop of the design loop
- [[how-to-use-this-atlas]] —— a closing look at the whole route

### 来源
- Modern Permanent Magnet Motor Theory and Design (1st ed. 1997; 2016 reprint), Ch. 2 "Properties and selection of permanent magnet materials": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits: State Administration for Market Regulation / Standardization Administration of China, 2020
- GB/T 1804-2000 General Tolerances — Tolerances for Linear and Angular Dimensions without Individual Tolerance Indications：State Bureau of Quality and Technical Supervision, 2000
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance：State Administration for Market Regulation / Standardization Administration of China, 2025
- GB/T 11021-2014 Electrical Insulation — Thermal Classification and Designation：General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2014
