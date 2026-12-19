## 700. Electrical Steel Overview

- id: `electrical-steel-overview`
- 主题: `t7`

### 你可能会说

> That "50W470" in the core-material field of the drawing — what is it? Why must the core be this steel and not ordinary plate?

### 是什么
Electrical steel is a low-carbon silicon-iron alloy sheet designed for magnetic circuits: added silicon raises resistivity and cuts iron loss, and the steel is rolled into 0.2–0.65 mm thin sheets with interlaminar insulation, stacked to form the stator and rotor cores of a motor.

### 别名
Silicon steel、Lamination steel、Motor steel、Core steel

### 正文分点
#### Why silicon
Silicon does three jobs in iron, and the first matters most: it raises resistivity. Pure iron is about 0.10 μΩ·m, 3% Si non-oriented steel about 0.45 μΩ·m — over four times higher (typical values, varying with composition and process). Eddy loss is inversely proportional to resistivity, so a few-fold rise cuts it to a fraction. Second, silicon narrows the hysteresis loop and lowers hysteresis loss. Third, the side effect: it makes the steel brittle and drops saturation flux density from about 2.16 T for pure iron to roughly 2.0 T at 3% Si (typical values). Motor non-oriented grades usually sit at 2%–3% Si by mass; beyond that the magnetic gain flattens while the brittleness penalty climbs steeply. A 6.5% Si thin strip reaches about 0.82 μΩ·m but is too brittle for ordinary stamping and is only supplied in small volumes by special processes (typical values, vary by supplier).

#### Why thin sheets
Eddy loss is roughly proportional to thickness squared. Moving from 0.50 mm to 0.35 mm scales the eddy component by (0.35/0.50)² ≈ 0.49 — about half; at 0.20 mm only about (0.20/0.50)² = 0.16 remains, which is why thickness is the first knob on iron loss. Three costs rise together: sheet count, stamping passes and stacking labour; and the thinner the sheet, the larger the share of volume taken by the interlaminar coating, so the stacking factor falls. The national standard covers only the nominal thicknesses 0.35/0.50/0.65 mm for non-oriented electrical steel (GB/T 2521.1-2016 scope), so the 0.27 mm and 0.20 mm thin gauges common in motors are not in its grade table and are supplied to mill enterprise standards or purchase agreements — the drawing's material field must name the governing standard, not just a grade.

#### It sets the design starting point
The core's magnetization curve, loss level and stamping behavior are all fixed by the grade; choosing a grade means choosing the "flux-density ceiling" and the "loss level" before any magnetic-circuit or loss calculation begins. How to read a grade: see [[iron-loss-grade-naming|Iron Loss Grades and Designations]].

#### A sheet has three layers
A finished electrical-steel sheet is not a plain piece of iron: the core layer is low-carbon silicon-iron with 2%–3% Si, each face carries an insulating coating (3–8 μm per side, typical values, varying with supplier and coating type), and the coating surface must also meet adhesion, corrosion-resistance and flatness requirements. Density is about 7.6–7.65 kg/dm³ (typical). Flatness (waviness, camber) and thickness uniformity are product properties too — the thinner the sheet, the more these two affect the magnetic performance of the finished stack.

#### The material bill for one core: five numbers
Material selection has to look at five numbers at once; missing one can sink the design: nominal thickness (0.35/0.50/0.65 mm have national grades; 0.27/0.20 mm go to mill standards) sets the eddy component; P1.5/50 iron loss (W/kg) sets temperature rise and efficiency; B50 flux density (of the order of 1.6 T, typical, varying by grade) sets the core section needed for a given torque; stacking factor (mill standard ≥95%, measured typically 0.95–0.97) sets the effective core length; hardness and burr sensitivity set die life and inter-sheet short-circuit risk. Get any one of the five wrong and the magnetic-circuit and thermal calculations that follow are void.

#### Standards: each one covers one link
GB/T 2521.1-2016 covers non-oriented grades and their magnetic limits; GB/T 2521.2-2025 covers oriented grades (in force from 2026-03-01, replacing the 2016 edition); GB/T 3655-2022 (Epstein frame) and GB/T 13789-2022 (single-sheet tester) cover how magnetic properties are measured; GB/T 19289-2019 covers resistivity, density and stacking-factor measurement; GB/T 2522 covers coating insulation resistance and adhesion testing; GB/T 2828.1-2012 covers the AQL basis for incoming sampling. Before trusting a number in a table, ask: is it a standard limit, a mill typical value, or this batch's measurement? The three are not interchangeable.

#### Incoming inspection: five checks
① Match the grade and the governing standard — 50W470's magnetic properties are accepted to GB/T 2521.1-2016, not to a supplier's brand name; ② check the mill certificate's P1.5/50 against 4.70 W/kg (the 470 in the grade is the ceiling) and against the purchase agreement; ③ inspect the surface: uniform coating, no rust spots, no scratches; ④ measure burr: above 0.05 mm is treated as a risk of piercing the interlaminar insulation and rejected; ⑤ sample to the GB/T 2828.1-2012 AQL plan and retest magnetics to GB/T 3655-2022 or GB/T 13789-2022.

#### Process window and typical deviations
Stress-relief annealing after stamping: 750–800 °C is the usual window (typical values, varying with supplier and coating type). Too low or too short → stamping stress is not relieved and iron loss stays high; too hot or a wrong atmosphere → coating degrades or sheets stick together. Coating is 3–8 μm per side (typical): too thin gives low insulation resistance and easy short circuits between sheets, too thick pulls the stacking factor down. Hold the stacking factor at 0.95–0.97; below 0.95, check thickness tolerance and flatness.

#### Common variants (typology)
| Dimension | Types | Traits and cost |
|---|---|---|
| Grain orientation | Non-oriented / oriented | Motors use non-oriented (isotropic); oriented is best along one direction and serves transformers |
| Nominal thickness | 0.65 / 0.50 / 0.35 / 0.27 / 0.20 mm | Thinner cuts the eddy component; sheet count, stamping passes, stacking labour and cost all rise, and 0.27 mm and below are mostly mill-standard |
| Silicon content | 2%–3% (standard) / 6.5% (high-Si thin strip) | High resistivity and low loss; brittle, hard to stamp, expensive — 6.5% Si only in special small batches |
| Metallurgical route | Continuous casting and rolling (standard) / double rolling for thin gauge | Thin gauge gets better flatness and thickness uniformity at higher cost |
| Surface state | With insulating coating / uncoated (coated later in-house) | The coating sets interlaminar insulation and stacking factor; in-house coating adds a process step |
| Application | Motor cores / transformer cores | Within one standards system, oriented and non-oriented are separate product lines; grades are not interchangeable |

#### Failure modes and field criteria
Coating damage, rust or burr above 0.05 mm → interlaminar short circuit → circulating eddy currents → rising iron loss and local overheating (criteria: temperature rise high for the same duty, no-load loss a step above the historical batch, burn marks or rust visible on teardown); mixed grades stacked together → scattered loss within a batch and local under-fluxing; poor annealing → high iron loss after stamping that does not recover against the pre-anneal baseline; poor flatness in thin gauge → misaligned stack ends and a stacking factor below 0.95.

#### How to use the standard clauses
Write the drawing's material field in three parts — grade + governing standard + key limit, e.g. "50W470, GB/T 2521.1-2016, P1.5/50 ≤ 4.70 W/kg". For coating insulation resistance, the standard gives the test method and a classification requirement; the actual limit is set by the standard text or the purchase agreement. If no public clause can be found, write "no public clause found" and accept to the agreement — do not invent a number.

Boundary: this card only covers what electrical steel is, why it is shaped that way and how to check incoming material; grade reading and the loss-tier system belong to [[iron-loss-grade-naming|Iron Loss Grades and Designations]], the grain mechanism behind oriented vs non-oriented to [[non-oriented-vs-oriented|Non-Oriented vs Oriented Steel]], thickness choice to [[lamination-thickness|Lamination Thickness]], stamping and dies to [[stamping-process|Stamping Process and Dies]], stacking factor and annealing to [[stacking-factor-annealing|Stacking Factor and Annealing]], coating process to [[lamination-insulation-coating|Lamination Insulation Coating]] and the physics of eddy loss to [[eddy-current-loss|Eddy Current Loss]]; design-side grade trade-offs belong to t8 Selection and Design Flow, and core-to-frame fits to t6 Mechanical Structure and Fits.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Axonometric (exploded): five electrical-steel sheets stacked into a core, each sheet's top face shown as the orange insulating coating and its edge as the silicon-steel body, with exaggerated gaps to show the interlaminar coating; schematic, not to scale">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <polygon points="48,100 62,92 272,92 258,100" fill="var(--orange)" stroke="var(--gray-4)" stroke-width="0.8"/>
    <rect x="48" y="100" width="210" height="6" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <polygon points="48,118 62,110 272,110 258,118" fill="var(--orange)" stroke="var(--gray-4)" stroke-width="0.8"/>
    <rect x="48" y="118" width="210" height="6" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <polygon points="48,136 62,128 272,128 258,136" fill="var(--orange)" stroke="var(--gray-4)" stroke-width="0.8"/>
    <rect x="48" y="136" width="210" height="6" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <polygon points="48,154 62,146 272,146 258,154" fill="var(--orange)" stroke="var(--gray-4)" stroke-width="0.8"/>
    <rect x="48" y="154" width="210" height="6" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <polygon points="48,172 62,164 272,164 258,172" fill="var(--orange)" stroke="var(--gray-4)" stroke-width="0.8"/>
    <rect x="48" y="172" width="210" height="6" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <text x="278" y="70" font-size="13" fill="var(--text)">Coating 3–8 μm</text>
    <line x1="295" y1="76" x2="264" y2="94" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="300" y="130" font-size="13" fill="var(--text)">Stacked core</text>
    <line x1="298" y1="132" x2="266" y2="130" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="16" y="205" font-size="13" fill="var(--text)">Steel body 0.35 mm</text>
    <line x1="80" y1="191" x2="80" y2="178" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="170" y="212" font-size="12" fill="var(--text-2)">Coating blocks eddy loops</text>
  </g>
</svg>
```

### 一句话
One sheet is coated steel; stacked sheets make the core.

### 使用场景
**什么时候用**
- Selecting core material for a stator/rotor and needing the physics and process constraints behind grades
- Deciding whether a high-speed motor should move to thinner, higher-grade steel
- Reading a test report and judging whether an iron-loss anomaly is material or process

**什么时候不用**
- Looking up a full property table for one grade — consult the steel data sheet; this card carries no tables
- Caring about magnets or winding wire — see [[magnet-manufacturing-overview|Magnet Manufacturing Overview]] and [[magnet-wire-overview|Magnet Wire]]
- Studying die design itself — that is [[stamping-process|Stamping Process and Dies]]

### 主线位置
当前: 4
标题: Learn the design
说明: Material is a design input: picking the grade sets the flux-density ceiling and loss baseline

1. Fix frequency and flux range —— determines which thickness and grade tier
2. Read the grade for its loss level —— using the reading rules of [[iron-loss-grade-naming|Iron Loss Grades]]
3. Select with process constraints —— stampability, brittleness, cost together
4. Feed measured data into checks —— magnetic, loss and thermal calculations all consume it

### 容易混淆
- vs **Structural steel**：structural grades (Q235 and similar) chase strength and low cost with no magnetic optimization — as a core they would overheat; silicon content, thickness and coating all serve the magnetic circuit.
- vs **Oriented steel**：grain-oriented steel is best along one direction and serves transformers; motor flux rotates with the rotor, so non-oriented isotropic steel is used — see [[non-oriented-vs-oriented|Non-Oriented vs Oriented Steel]].
- vs **Soft magnetic composite (SMC)**：SMC is insulated powder compacted into 3-D magnetic paths with no interlaminar loops, suiting complex small motors; laminations remain the mainstream for 2-D flux paths — different arenas.

### 选择题
A high-speed motor changes its stator laminations from 0.50 mm to 0.27 mm. What is the main intent?
- A. Raise saturation flux density
- B. Reduce eddy-current loss
- C. Reduce hysteresis loss
- D. Improve stamping efficiency
答案: B
解析: Eddy loss scales roughly with thickness squared, so thinner pays off immediately; hysteresis loss is set mainly by composition, saturation drops slightly with more silicon, and stamping efficiency actually worsens — only B is the goal.

### 接下来学什么
- [[iron-loss-grade-naming]] —— thickness and loss tier are coded into the grade; reading it is step one
- [[eddy-current-loss]] —— the physics of why thin sheets save eddy loss, back in the basics topic

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. "Magnetic Circuits": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2521.1-2016 Cold-rolled Electrical Steel Strip and Sheet, Part 1: Non-oriented grain steel strip and sheet, full process: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2016
- GB/T 2521.2-2025 Cold-rolled Electrical Steel Strip and Sheet, Part 2: Grain-oriented steel strip and sheet, full process: State Administration for Market Regulation, Standardization Administration of China, 2025 (in force 2026-03-01, replacing the 2016 edition)
- GB/T 3655-2022 Methods of measurement of the magnetic properties of electrical steel strip and sheet by means of an Epstein frame: State Administration for Market Regulation, Standardization Administration of China, 2022
- GB/T 13789-2022 Methods of measurement of the magnetic properties of electrical steel strip and sheet by means of a single sheet tester: State Administration for Market Regulation, Standardization Administration of China, 2022
- GB/T 19289-2019 Methods of measurement of resistivity, density and stacking factor of electrical steel strip and sheet: State Administration for Market Regulation, Standardization Administration of China, 2019
- GB/T 2522 Methods of test for the insulation resistance and adhesion of coatings on electrical steel strip and sheet (current edition/year as published in the standard text)
- GB/T 2828.1-2012 Sampling procedures for inspection by attributes, Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2012
