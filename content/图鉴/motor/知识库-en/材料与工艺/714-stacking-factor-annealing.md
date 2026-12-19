## 714. Stacking Factor and Annealing

- id: `stacking-factor-annealing`
- 主题: `t7`

### 你可能会说

> The design computes flux density on the net iron section, but the core also contains coatings and gaps — how is that accounted? And how much punching stress can annealing recover?

### 是什么
The stacking factor is the ratio of net steel thickness to total stack thickness (coatings, burrs and gaps take the rest), commonly about 0.94–0.97; stress-relief annealing recovers the magnetic degradation caused by punching work-hardening. Both are correction terms between design values and reality, directly affecting the accuracy of flux density, loss and temperature-rise estimates.

### 别名
Core stacking factor、Fill factor、Stress-relief annealing、Lamination annealing

### 正文分点
#### The stacking factor: numerator and denominator of one ratio
Design flux density assumes the net iron section, but real stacks contain coating thickness, burr gaps and pressing voids — the effective section shrinks. The stacking factor k = net steel thickness ÷ total stack thickness, which is also 1 minus the share of coating plus gaps. It is not a material parameter but the result of material and process together: the same grade can shift two or three percentage points with different coating thickness, burr and pressing.

There is a standard for the measurement basis: GB/T 19289-2019 (Methods of measurement of resistivity, density and stacking factor of electrical steel strip and sheet) derives the net iron volume from sample mass, density and dimensions, then compares it with the stacked envelope volume. That is more reliable than calipering the stack height and guessing — the mass method puts both gaps and coating into the denominator.

On magnitude, the common range is 0.94–0.97 (《电机学》 Electrical Machinery, 5th ed., Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2), while supplier data for thin coatings often quotes 0.95–0.98 (typical values, varying with grade, coating and sample state). A quick estimate: 0.35 mm sheet with 4 μm coating per side, where one interface contributes about 4 μm, gives a coating share near 4÷354 ≈ 1.1%; adding burr and gaps, k lands at 0.95–0.96 (estimated). The thinner the sheet, the less this one-percent-scale share can be ignored.

#### What moves it: coating, burr and pressing together
- Coating thickness: 3–10 μm is the common range (typical values, system-dependent). Thicker coating means better insulation and corrosion resistance but lower k — it eats directly into the effective iron share of the stack height.
- Burr height: punching burr props adjacent sheets apart and creates a local gap; above about 0.05 mm the burr not only lowers k but can pierce the coating and short sheets (shop-floor criterion; see [[stamping-process|Stamping Process and Dies]]).
- Pressing pressure: too little leaves gaps, lowers k and lets the core loosen in service; too much crushes the coating and damages insulation and k together. The empirical inter-sheet pressure is around 0.7–1 MPa (7–10 kgf/cm², typical value; see [[lamination-stacking-methods|Lamination Stacking Methods]]).
- Sheet shape and flatness: incoming waviness, dish and uneven shear edges stack as point contacts — the height passes but the net iron does not.

So k cannot simply be written as 0.95 on a drawing: it is fixed together with the coating system, burr control and pressing process, recorded in the process card, and re-measured on the prototype.

#### Recovering punching stress: how much annealing can save
Near the cutting edge the sheet is work-hardened; lattice distortion lowers local permeability and raises loss, with the degraded band usually a few millimetres to a dozen millimetres wide (depending on edge condition and material). Stress-relief annealing lets the grains recover and brings magnetism back near the grade level; this recovery route is a mature step for non-oriented electrical steel.

A typical window is 750–800 ℃ with a 1–2 h hold (typical values, varying with grade, coating and furnace). Temperature and atmosphere are the two red lines: too high a temperature mainly damages the coating and sheet shape (carbonised coating, sheets sticking, stack warping) — hotter is not better; poor atmosphere control (oxidising) oxidises the surface and destroys the coating, so the stack rusts and shorts after annealing. The coating itself must survive annealing: semi-organic heavy coatings (type H) withstand stress-relief annealing up to about 800 ℃, with interlaminar resistance dropping slightly afterwards (supplier technical data, typical values); plain organic coatings are unsuitable for high-temperature annealing.

One boundary must be clear: annealing recovers punching stress but not a laser cut's heat-affected zone — that damage is at microstructure level and annealing only improves it partly (see [[laser-cutting-prototypes|Laser Cutting and Prototypes]]). Also, the current GB/T 2521.1-2016 sets requirements on grade, thickness and surface insulation coating, but this card found no unified clause in that standard for the user's stress-relief annealing curve; the actual schedule follows the supplier's process card.

#### How the two corrections enter the account (worked example)
Two items are booked separately: section shrinkage (k) and performance degradation (annealing state).

Section: flux density B = Φ ÷ (k × geometric core section). Take a core with 100 mm geometric stack height and a design k of 0.95, so net iron is 95 mm; if the measured k is only 0.92, net iron is 92 mm, and at the same flux B is 95÷92 ≈ 3.3% higher. Iron loss scales roughly with B squared, so the combined eddy and hysteresis estimate rises about 6%–7% (estimated; material and duty dependent). That is where "three points of k, six points of loss" comes from.

Performance: material curves after punching and after annealing must be taken separately. Verification uses "measured k + the material curve in the actual state (annealed or not, matching the real process)", never ideal grade values — exactly the input requirement of [[magnetic-circuit-check|Magnetic Circuit Check]] and [[loss-efficiency-design|Loss and Efficiency Design]]. Record k, the annealing schedule and measured iron loss in the prototype report so production deviations have a traceable basis.

#### Common variants (typology)
| Type | Does the user still anneal? | Typical k | Annealing window and cost | Typical use |
|---|---|---|---|---|
| Fully processed non-oriented (covered by GB/T 2521.1-2016) | Mill-annealed; stress relief as needed | 0.95–0.98 (supplier typical) | 750–800 ℃ possible, coating must withstand it | General industrial motors, fans and pumps |
| Semi-processed non-oriented | Yes — user annealing develops the properties | 0.94–0.97 | Annealing is a mandatory step; energy and distortion sit with the user | Small motors, appliances, low-cost volume |
| Grain-oriented steel | Generally not user stress-relief annealed | 0.95–0.97 | Orientation is extremely stress/anneal sensitive; a careless anneal ruins it | Transformers mainly, motors rarely |
| Thick sheet (0.50/0.65 mm) | Same as base grade | k higher (smaller coating share) | Same window as base grade | Low frequency, high torque, industrial |
| Thin sheet (0.20/0.27/0.35 mm) | Same as base grade | k lower (larger coating and gap share) | Thin sheets warp more readily when overheated | High frequency, high speed, automotive |
| Laser-cut parts | Annealing only partly helps | Same as base grade | Heat-affected zone damage is irreversible | Prototypes, small batches |

Annealing methods also split into families: batch furnaces (bell or box) suit batches of sheets or whole cores, with slow heating and cooling and controllable distortion; continuous furnaces suit strip or single sheets, fast cycle but demanding on sheet shape and coating tolerance; bluing runs at lower temperature and is mainly for rust protection, not stress relief — do not confuse the two.

#### Failure modes and shop-floor criteria
- Low k: core length above the drawing limit after stacking, end sheets movable by hand; a measured k below 0.94 (shop-floor criterion for conventional 0.35–0.65 mm coating systems, grade-dependent) comes with high no-load current and loss and a rising temperature rise.
- Under-annealing: loss still clearly above the grade's guaranteed value (P1.5/50 guaranteed in GB/T 2521.1-2016), with a large difference between samples taken near the cut edge and away from it — punching stress was not removed.
- Over-annealing or bad atmosphere: oxidised and discoloured surface, flaking or carbonised coating, and interlaminar insulation resistance clearly down when measured per GB/T 2522-2026 (Methods of measurement of the coating insulation resistance and coating adhesion of electrical steel strip and sheet); in bad cases sheets stick, the stack warps and the pressed core length runs out of control.
- Whole-machine reconciliation: temperature rise is accepted per GB/T 755-2025 (Rotating electrical machines — Rating and performance), and looseness or warp is evaluated per GB/T 10068-2020 (Mechanical vibration of machines with shaft heights 56 mm and above — Measurement, evaluation and limits of vibration severity). When both run high, check k and the annealing state first, before changing the design.

#### How to use the standard clauses
Four standards cover four links: GB/T 2521.1-2016 governs incoming grade, nominal thickness (0.35/0.50/0.65 mm etc.) and surface insulation coating requirements — the material item in the denominator; GB/T 19289-2019 governs how k is measured — how the denominator is computed; GB/T 2522-2026 governs coating insulation resistance and adhesion, used to verify whether annealing damaged the coating; GB/T 755-2025 governs temperature rise and performance acceptance, the final reconciliation. When a drawing says "k = 0.95", ask three questions: which grade, which coating, what annealing state — miss one and the number is a guess.

Boundary: This card covers only how the two correction terms are defined and used; choosing the coating itself belongs to [[lamination-insulation-coating|Lamination Insulation Coating]], the two cut-edge routes belong to [[stamping-process|Stamping Process and Dies]] and [[laser-cutting-prototypes|Laser Cutting and Prototypes]], and annealing temperature curves and atmosphere control are heat-treatment engineering, not covered here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Magnified through-thickness section of a lamination stack: three steel sheets stacked along the thickness direction, orange insulation coating between sheets and one interface left as an unfilled gap; total height H dimensioned on the left, single-sheet thickness t on the right, and at the bottom k = net iron ÷ total height ≈ 0.95 with a note that coating and gap are exaggerated." width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="h714-sheet" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="90" y="45" width="200" height="40" fill="url(#h714-sheet)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="90" y="85" width="200" height="3" fill="var(--orange)" stroke="var(--orange)" stroke-width="1"/>
    <rect x="90" y="88" width="200" height="40" fill="url(#h714-sheet)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="90" y="128" width="200" height="4" fill="none" stroke="var(--gray-5)" stroke-width="1.2" stroke-dasharray="4 3"/>
    <rect x="90" y="132" width="200" height="40" fill="url(#h714-sheet)" stroke="var(--text-2)" stroke-width="2"/>
    <line x1="66" y1="45" x2="66" y2="172" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="61" y1="45" x2="71" y2="45" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="61" y1="172" x2="71" y2="172" stroke="var(--gray-4)" stroke-width="1.2"/>
    <text x="8" y="112" fill="var(--text)">Total H</text>
    <line x1="296" y1="45" x2="296" y2="85" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="291" y1="45" x2="301" y2="45" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="291" y1="85" x2="301" y2="85" stroke="var(--gray-4)" stroke-width="1.2"/>
    <text x="306" y="55" fill="var(--text)">Sheet t</text>
    <line x1="302" y1="57" x2="297" y2="57" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="306" y="80" fill="var(--text)">Coating</text>
    <line x1="302" y1="82" x2="292" y2="87" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="306" y="104" fill="var(--text)">Sheet</text>
    <line x1="302" y1="104" x2="292" y2="108" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="306" y="136" fill="var(--text)">Gap</text>
    <line x1="302" y1="136" x2="292" y2="130" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="90" y="200" font-size="12" fill="var(--text-2)">k = 120 ÷ 127 ≈ 0.95 (net iron ÷ total)</text>
    <text x="90" y="216" font-size="12" fill="var(--text-3)">Schematic: coating and gap exaggerated</text>
  </g>
</svg>
```

### 一句话

Only ~95% of the stack is iron; annealing brings punched loss back down.

### 使用场景
**什么时候用**
- Taking input data for magnetic and loss checks: confirm the k and material-state footing
- Chasing prototype efficiency or temperature-rise deviations: first check whether these were computed ideally
- Reviewing a core supplier's process (coating, burr, annealing steps present)

**什么时候不用**
- Choosing the coating system itself — see [[lamination-insulation-coating|Lamination Insulation Coating]]
- Controlling punching burrs — see [[stamping-process|Stamping Process and Dies]]
- Core structural stiffness as a whole — see [[lamination-stacking-methods|Lamination Stacking Methods]]

### 主线位置
当前: 4
标题: Learn the design
说明: Two correction terms between design and reality: section shrinkage and performance degradation both get accounted

1. Fix the k definition —— matched to coating, burr and pressing process
2. Plan the annealing step —— high grades and punched parts as needed
3. Verify with measured curves —— into [[magnetic-circuit-check|Magnetic Circuit Check]] and loss calculations
4. Check prototype deviations —— write k and annealing state into test reports

### 容易混淆
- vs **Slot fill factor**：stacking factor is the iron share of the core section; slot fill is the copper share of the slot — two different sections' fill ratios (see [[slot-fill-factor|Slot Fill Factor]]).
- vs **Annealing process itself**：this card covers annealing's role in the design account; temperature curves and atmosphere control belong to heat-treatment engineering.
- vs **Grade loss figure**：the grade states an ideal stress-free nominal; the measured value after punching and annealing is what verification should use (see [[iron-loss-grade-naming|Iron Loss Grades]]).

### 选择题
Prototype core loss measures clearly above the grade's nominal value. Which check comes first?
- A. Suspect the winding turn count
- B. Confirm the stacking factor and punching/annealing state — unify the material-data footing
- C. Switch to a higher grade immediately
- D. Thicken the magnets
答案: B
解析: Grade values are ideal nominal; punching stress, coating and gaps shrink the section and degrade performance, so measurements run high. Unify "measured k + annealed curves" before touching the design, otherwise the diagnosis points the wrong way.

### 接下来学什么
- [[magnetic-circuit-check]] —— how the stacking factor enters magnetic-circuit calculations
- [[lamination-insulation-coating]] —— how coating thickness couples with k

### 来源

- The definition k = net iron ÷ total stack height and the common 0.94–0.97 range follow the account in 《电机学》 Electrical Machinery (5th ed.), Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2, on effective core length and ferromagnetic materials; actual values should be measured.
- GB/T 2521.1-2016 Cold-rolled electrical steel delivered in the fully-processed state — Part 1: Grain non-oriented steel strip (sheet), General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2016 (grade, nominal thickness and surface insulation coating requirements).
- GB/T 19289-2019 Methods of measurement of resistivity, density and stacking factor of electrical steel strip and sheet, State Administration for Market Regulation & Standardization Administration of China, 2019 (stacking factor derived from sample mass, density and dimensions).
- GB/T 2522-2026 Methods of measurement of the coating insulation resistance and coating adhesion of electrical steel strip and sheet, State Administration for Market Regulation & Standardization Administration of China, 2026 (published 2026-04-30, effective 2026-11-01; inspection after annealing).
- GB/T 755-2025 Rotating electrical machines — Rating and performance, State Administration for Market Regulation & Standardization Administration of China, 2025 (temperature rise and performance acceptance).
- GB/T 10068-2020 Mechanical vibration of machines with shaft heights 56 mm and above — Measurement, evaluation and limits of vibration severity, State Administration for Market Regulation & Standardization Administration of China, 2020.
