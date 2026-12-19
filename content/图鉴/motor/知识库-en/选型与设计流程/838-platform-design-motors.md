## 838. Platform Design

- id: `platform-design-motors`
- 主题: `t8`

### 你可能会说

> What does a motor family share, and what varies per tier? Is "platforming" a saving or a redundancy bill?

### 是什么
Platform design lets a product family share a skeleton: the same frame and end bells, windings and magnets swapped per power tier, cooling interfaces per variant; the shared-parts account runs both ways — tooling saved versus redundancy carried. Why it deserves its own card: platforming is not about making parts as similar as possible but about separating the interfaces that must match from the performance layers that may differ — get that split wrong and the saved tooling money is paid back in the worst tier's checks.

### 别名
Series design、Modular platform、Common-part strategy、Product-family design

### 正文分点
#### How the shared layer is drawn
The first step is not "share as many parts as possible" but splitting parts into three layers: platform parts (frame, end bells, bearings, terminal box, mounting interface), series parts (shaft, rotor, cooling sleeve grouped within a frame), and dedicated parts (winding, magnets unique to a tier). The test is not "can it be shared" but "can the worst tier still pass its checks" — a platform part means one drawing and one set of tooling covering the whole family, so it must be designed for the most demanding tier's load and thermal envelope.
Sharing depth has three levels: interface only (shallowest — usually just centre height, foot hole spacing and [[mounting-flange|Mounting Flange]] register), frame and end bells (the level with the biggest tooling gain), and shaft and bearings as well (deepest). Each deeper level saves more dies, fixtures and spares but widens the envelope of the worst tier; when "some tier gives up local optimum for compatibility" costs more than it saves, the boundary stops there. The mounting interface is the family's face and must be identical across tiers; it is governed by the frame/flange number system of GB/T 4772.1-2025 — the standard assigns output power grades to frame numbers, one frame covers a limited range, and overpacking tiers calls for a new frame number (exact assignment per the standard).

#### What the varying layer changes
Four knobs open power tiers within one frame: stack length (stator/rotor core length), turns and wire gauge, magnet grade and thickness, and cooling method. Their damage to sharing differs completely: stack length only changes the number of laminations, so the lamination die is still shared (provided the slot-pole combination is unchanged); turns/gauge only changes the winding program, so the winder and fixtures are still shared; magnets require redoing the rotor magnetic circuit and demagnetization check; cooling changes frame ducts or the air path and usually kills frame sharing outright.
So a platform should open tiers mainly with stack length plus turns/gauge, leaving magnets and cooling to the cross-platform varying layer. If two tiers exceed a power ratio of about 1.5×, stack and turns alone run into end leakage reactance, axial stiffness and critical speed — same frame with a longer rotor shifts the first critical speed with span and mass and may drop it into the operating range; change frame size rather than stretch the platform. A larger span is not better: span and "how much the varying layer can cover" are a hard pair of constraints.

#### Interface contract and tolerance chain
Platform drawings must be written as contracts: not one tier's dimensions but the interface dimensions and tolerances every tier must meet. Take a 112M frame: centre height 112 mm is the frame-defining dimension; foot hole spacing, flange register, shaft extension and keyway must be unique across the platform, and derivative tiers may only change dimensions unrelated to the interface.
Run the tolerance chain at its worst case: shared end-bell bearing bore φ62 H7 (+0.030/0), shared shaft journal φ30 k6 (+0.015/+0.002 mm per the deviation tables of GB/T 1800.1-2020), bearing inner-ring single-plane mean bore deviation typically 0/−10 μm (per bearing catalogue) — maximum interference 0.015−(−0.010)=0.025 mm, minimum 0.002−0=0.002 mm, i.e. a 0.002–0.025 mm interference band. This band is the shared contract: any tier that changes the journal or the bearing grade must recompute the chain, not just check that one tier assembles. Form errors (coaxiality, face runout) eat part of the effective interference; verify per the fit practice of GB/T 1800.1-2020 plus geometric tolerances, never by nominal sizes alone.

#### The shared-part verification envelope: a worked example
The most under-estimated step in a platform decision is feeding the worst tier into the shared parts' checks. Take a platform sharing a 112M frame, forced air cooling, end bells and 6206 bearings, with a 5.5 kW low tier and an 11 kW high tier at 1500 r/min.
Thermal: the low tier's measured total loss is 400 W (copper 200 + iron 150 + mechanical 50) at a 55 K winding rise, so cooling conductance G=400/55≈7.27 W/K. The F class rise limit per GB/T 755-2025 is 105 K; with a 10% internal margin the allowable rise is 94.5 K, i.e. allowable loss 94.5×7.27≈687 W. If the high tier keeps the same stack, slot shape and fill, doubled torque needs doubled current and copper loss goes ×4 (200→800 W), iron and mechanical unchanged, total 1,000 W, predicted rise 55×1,000/400=137.5 K > 105 K — fail.
Both exits cost something: (a) double the stack and re-match turns for flux density so torque per amp doubles: current unchanged, copper about 2× (400 W), iron about 2× (300 W), mechanical 50 W, total 750 W, rise 55×750/400≈103 K, margin (105−103)/105≈1.9% — inside the 0–10% conditional band, still not a pass; (b) forced air or liquid cooling raising G from 7.27 to 10 W/K: 1,000 W → 100 K, margin 4.8%, still short; reaching 94.5 K needs G≥10.6 W/K (+46%). Conclusion: on one air-cooled frame with the same stack, a power span up to about 1.5× passes (8.25 kW tier: copper 200×1.5²=450 W, total 650 W, rise 89.4 K, margin 14.9%); at 2× you must change cooling or frame — that is the thermal criterion for the platform boundary.
Bearings: 6206 has a dynamic rating C≈19.5 kN (typical, varies by maker). Low tier radial load about 1,000 N at 1500 r/min: L10h=(C/P)³×10⁶/(60n)=(19.5)³×10⁶/(60×1500)≈41,000 h, meeting the 20,000–40,000 h target. The high tier's longer, heavier rotor and higher unbalanced magnetic pull raise radial load about 1.35× to 1,350 N: L10h=(19,500/1,350)³×10⁶/90,000≈16,700 h, below 20,000×1.2=24,000 h (safety factor 1.2) — fail. The required rating is C_req=1,350×(24,000×60×1500/10⁶)^(1/3)≈22.0 kN, so 6206 is insufficient and 6207 is needed (C≈25.5 kN, typical). But 6207 has a 72 mm OD, so the end-bell bearing bore grows from φ62 to φ72 — the shared end bell breaks at this tier: either a dedicated end-bell die for the top tier or derate the top tier to a 1.5× span. This is exactly where the shared gain meets the redundancy price.

#### The two-sided account: gain and price
Gain is the amortization of tooling, fixtures, spares and management. One end-bell die costs about CNY 300k, with 20k units per tier per year: three tiers sharing one die → CNY 300k over 60k units = CNY 5/unit; three separate dies → CNY 900k over 60k units = CNY 15/unit; a CNY 10/unit difference, CNY 600k/year at 60k units, recovering the extra die cost in about a year (engineering example; varies with volume and quotes). Sharing also cuts spare-part variety, simplifies supplier management and reuses quality consistency across tiers.
Price is the non-optimal design each tier carries: a shared end bell accepting 6206 instead of 6207 (top tier L10h 16,700 h, missing the target), a shared frame carrying more cooling margin than the low tier needs (55 K rise means cooling capacity "wasted" on the low tier), a shared lamination accepting one slot-pole combination (a better one unavailable). Write it as an inequality: platform gain (amortized tooling + spares + verification, CNY/year) > redundancy price (derating loss + extra cooling + extra verification + secondary tooling from split end bells/shafts). Convert both to annual volume; when gain < price, narrow the boundary rather than force a "full platform".

#### Decision timing and freeze points
The platform boundary belongs to the concept stage: GB/T 19001-2016 8.3.2 "Design and development planning" requires planning design stages, reviews, verification and interface management, and the platform boundary is one of those interface constraints. There are two freeze points: before the frame/end-bell dies are cut, and before the lamination die is cut. Once cut, changing the shared layer scraps tooling; platforming after production means re-tooling the family and re-verifying every tier — the costliest timing.
A workable cadence: fix the tier table first (which powers, what span), then freeze interfaces (mounting dimensions, bearing seats, terminal box position), then leave the varying layer alive (winding, magnets, stack length configured per tier). Leaving the varying layer open is not incomplete design but necessary redundancy — it lets later derivatives avoid touching shared parts.

#### Failure symptoms and field criteria
- Top-tier overheating: with the same cooling and frame, the top tier exceeds F class 105 K (hotspot 155 °C) while the low tier is fine; criterion: top/low rise ratio > 1.5 at the same duty, meaning the envelope was computed for the low tier and the platform span is out of bounds.
- Early bearing spalling: the shared bearing was chosen for the low-tier load, so the top tier's L10h is short; field: raceway spalling within 1–2 years, cage wear, +10 K rise versus the batch; criterion: L10h < 24,000 h or abnormal life scatter within the platform.
- End-bell outer-ring creep/cracking: forcing 6206 to the top tier lets interference plus temperature rise make the outer ring creep; bearing bore measured oversize by >0.02 mm with noise and rising vibration; criterion: bore oversize plus creep marks.
- Mounting interface mismatch: a derivative flange register or hole spacing off by 0.1–0.2 mm, unable to assemble or forced assembly ruining coaxiality, vibration above GB/T 10068-2020 limits; criterion: radial vibration velocity RMS over limit and reproducible on a second unit.
- Spare mixing: same-looking tiers with different windings; a wrong replacement gives an EMF/drive mismatch, overcurrent protection or loss of field-weakening control; criterion: current/EMF after replacement does not match the nameplate tier.

#### How to use the standard clauses
- GB/T 4772.1-2025 Rotating electrical machines — Dimensions and output series — Part 1: Frame numbers and flange numbers assigns output power grades to frame numbers; check the tier table against it and change frame number rather than overpacking (exact assignment per the standard).
- GB/T 19001-2016 Quality management systems — Requirements, 8.3.2 "Design and development planning" requires planning design stages, reviews, verification and interfaces; the platform boundary is an interface constraint here.
- GB/T 18488-2024 Electric propulsion motor systems for electric vehicles gives system-level requirements and tests; every tier is verified independently — sharing exempts none.
- GB/T 755-2025 Rotating electrical machines — Rating and performance gives temperature-rise limits and performance guarantees; the F class 105 K here follows it, while EV temperature and endurance requirements follow GB/T 18488-2024.
- GB/T 6391-2010 Rolling bearings — Dynamic load ratings and rating life gives the L10h (C/P)³ method and rating definitions; the bearing envelope uses it.
- GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft centre heights 56 mm and above — Measurement, evaluation and limits gives vibration acceptance limits; shared frame/bearing differences end up here.
- GB/T 1800.1-2020 Geometrical product specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits gives journal and bearing-seat fits; platform interface contracts follow it.

#### Common variants (typology)
| Type | Sharing depth | Varying layer | Suitable span | Main price |
|---|---|---|---|---|
| Full platform | frame + end bells + shaft + bearings shared, only winding/magnets vary | turns/gauge, magnet grade | ≤1.5× | top-tier thermal/bearing envelope tight; largest redundancy |
| Modular platform | frame + mounting interface shared, end bells/shaft/bearings grouped per tier | stack length, winding, bell group | 1.5–3× | secondary tooling, more spare groups |
| Derivative custom | only mounting interface and terminal box shared | frame, end bells, shaft all change | >3× | little tooling gain, close to bespoke |
| Bespoke | nothing shared, each tier optimal | all | — | tooling/spares/verification duplicated, high management cost |
The platform has one hidden constraint: the slot-pole combination must be uniform. Same slot-pole shares the lamination die and winding tooling; otherwise the platform only shares the enclosure — if one tier changes slot-pole (say, to cut cogging torque), the lamination die splits and the tooling gain shrinks at once. Cooling is the same: an air-cooled platform adding a liquid-cooled tier changes frame ducts and breaks frame sharing; a liquid-cooled platform doing an air-cooled tier can keep the frame and change only the cooling sleeve.
Platform vs custom is decided by two numbers, not by fashion: annual volume per tier and tier span. Below about 5,000 units/year per tier, die amortization is limited and the gain comes mainly from spares and management, which may not cover redundancy; above a 2–3× span one frame cannot hold it, and forcing a platform makes the top tier a permanently "almost good enough" design.

Boundary: this card covers only how the shared and varying layers are drawn, how the shared-part envelope is checked and how the two-sided account is run; the frame-size system itself is [[frame-size-designation|Frame Size Designation]], the full cost account is [[cost-awareness-design|Cost Awareness]], winding design is [[turns-and-wire-sizing|Turns and Wire Sizing]], magnets are [[magnet-selection-in-design|Magnet Selection]], the thermal check is [[thermal-check-design|Thermal Check]], bearing life is [[bearing-life-design|Bearing Life]] and critical speed is [[critical-speed-check|Critical Speed]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Platform structure (flow view): one shared layer at the bottom (frame, end bells, bearings, mounting interfaces) branches up into three power tiers — tier A changes only the winding, tier B only the magnets, tier C only the cooling; the less that varies, the more the platform gains">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="96" y1="150" x2="96" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="200" y1="150" x2="200" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="304" y1="150" x2="304" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="52" y="84" width="88" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="156" y="84" width="88" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="260" y="84" width="88" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="96" y="108" text-anchor="middle" fill="var(--text)">A winding</text>
    <text x="200" y="108" text-anchor="middle" fill="var(--text)">B magnets</text>
    <text x="304" y="108" text-anchor="middle" fill="var(--text)">C cooling</text>
    <rect x="40" y="150" width="320" height="40" rx="6" fill="var(--brand)" fill-opacity=".12" stroke="var(--brand)" stroke-width="2.2"/>
    <text x="200" y="175" text-anchor="middle" fill="var(--text)">Shared: frame · bells · bearings · interfaces</text>
    <text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Sharing saves tooling; tiers carry redundancy</text>
  </g>
</svg>
```

### 一句话
Shared base under three tiers; the less that varies, the more it pays.

### 演示注解

Figure note: flow view — shared layer branching into three power tiers.

### 使用场景
**什么时候用**
- Setting platform boundaries when a family is chartered
- Interrogating supplier "series" proposals about shared vs varying layers
- Deciding "on-platform or standalone" for a derivative model

**什么时候不用**
- A single-product project — platforming gains do not exist; do not platform for platform's sake
- The frame-size system itself — see [[frame-size-designation|Frame Size Designation]]
- Cost thinking — see [[cost-awareness-design|Cost Awareness]]

### 主线位置
当前: 4
标题: Learn the design
说明: The design chain's amplifier: platform decisions shape a whole family's cost structure

1. Fix the shared layer —— frame / bells / interfaces
2. Fix the varying layer —— turns / magnets / cooling
3. Run both accounts —— tooling gain vs redundancy price
4. Lock the boundary at concept —— post-production platforming is the costliest

### 容易混淆
- vs **Modularity**：modularity emphasizes swappable standard units; platforming emphasizes a shared base with bounded variation — often combined, differently focused.
- vs **Common parts**：common parts are convenient reuse; platform parts are designed to a sharing contract — constrained by the series from the drawing stage on.
- vs **Series vs derating**：tiers on one platform are not simply "big motor, light load" — every tier still gets its own thermal, mechanical and life checks; sharing exempts nothing.

### 选择题
The biggest hidden cost of a platform scheme?
- A. More drawings
- B. Some tiers carry non-optimal redundant designs (compromised for sharing)
- C. More suppliers
- D. No BOM possible
答案: B
解析: The platform's gain comes from sharing, and its price is each tier giving up local optimum for compatibility — say, a suboptimal bearing layout to share one end bell; this is the core trade of the platform boundary.

### 接下来学什么
- [[cost-awareness-design]] —— the platform account inside the cost account
- [[design-review-process]] —— where the platform boundary is locked

### 来源
- GB/T 19001-2016 Quality management systems — Requirements, 8.3.2 "Design and development planning": General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2016
- GB/T 18488-2024 Electric propulsion motor systems for electric vehicles: State Administration for Market Regulation / Standardization Administration of China, issued and effective 2024-05-28
- GB/T 4772.1-2025 Rotating electrical machines — Dimensions and output series — Part 1: Frame numbers and flange numbers: State Administration for Market Regulation / Standardization Administration of China, 2025
- GB/T 755-2025 Rotating electrical machines — Rating and performance: State Administration for Market Regulation / Standardization Administration of China, 2025
- GB/T 6391-2010 Rolling bearings — Dynamic load ratings and rating life: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2010
- GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft centre heights 56 mm and above — Measurement, evaluation and limits: State Administration for Market Regulation / Standardization Administration of China, 2020
- GB/T 1800.1-2020 Geometrical product specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits: State Administration for Market Regulation / Standardization Administration of China, 2020
