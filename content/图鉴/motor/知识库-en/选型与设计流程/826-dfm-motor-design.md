## 826. DFM in Motor Design

- id: `dfm-motor-design`
- 主题: `t8`

### 你可能会说

> The design draws beautifully, but the shop says "we cannot make this" — what does DFM actually audit?

### 是什么
Design for Manufacturing (DFM) front-loads process constraints into design: slots stampable, flat wire insertable, magnets sinterable and magnetizable, fits assemblable; every "the process cannot do this" fixed at design costs a hundred times less than after production starts. Why it exists: process capability is finite, and if the design does not write the boundary down first, the boundary shows up on the production line as fallout and rework.

### 别名
Design for manufacturability、Process front-loading、DFM checklist、Producibility design

### 正文分点
#### Part by part against its process
DFM does not start with a checklist; it starts by writing each part family's process capability boundary as verifiable numbers. Laminations ask stamping (see [[stamping-process|Stamping Process and Dies]]): are the slot corner radii achievable, how narrow can a slot bridge go, what is the burr ceiling — stamped-part dimensional tolerances are graded by GB/T 13914-2013, with the specific grades and values per the standard text; too narrow a bridge costs die life and stack strength first, while over-limit burr shorts adjacent laminations and fails insulation withstand. End bells and housings ask die casting (see [[aluminum-end-bell-casting|Aluminum End Bell Casting]]): minimum wall thickness, draft angle, porosity-sensitive faces (sealing faces, threaded bosses); thin-to-thick transitions shrink, and porosity turns into leaks and stripped threads. Windings ask winding and insertion: slot-fill ceiling, flat-wire bend radius (see [[flat-wire-manufacturing|Flat Wire Manufacturing]]), end-winding axial length; too tight a bend cracks the enamel and inter-turn or withstand tests fail first. Magnets ask sintering and magnetizing (see [[magnet-manufacturing-overview|Magnet Manufacturing Overview]]): thickness tolerance capability, orientation, magnetizing-fixture interface.
These numbers must carry their basis: industry typical values (varying with equipment and supplier) are not a supplier's commitment; a commitment belongs in the incoming inspection agreement.

#### Can the tolerances be paid for? Compute Cpk first
Process capability is quantified by capability indices: Cp = T/(6σ), Cpk = min(USL−μ, μ−LSL)/(3σ), where T is the tolerance width and σ the process standard deviation. Use Cpk only when process data exists; without data, use the supplier's commitment or trial-lot data — never a supplier's best-ever level as production capability.
Worked example: magnet thickness 3.0 ± 0.05 mm (T = 0.10 mm), supplier-verified σ = 0.02 mm, centered → Cp = 0.10/(6×0.02) = 0.83, 3Cp = 2.5, which under the normal assumption means roughly 1.2–1.3% two-sided fallout. Automotive key characteristics commonly target Cpk ≥ 1.33 (typical value, varying with company and customer requirements); 0.83 is clearly short.
Four ways out, each with its price:
- Widen the tolerance to ±0.08 mm (T = 0.16 mm) → Cp = 1.33, just enough; only if function allows, because magnet thickness changes the air-gap flux density and the assembly stack, so the tolerance chain must be re-checked.
- Tighten the supplier: σ ≤ 0.0125 mm also reaches Cp = 1.33; the price is double-disc grinding and a higher part price.
- Design compensation: widen the tolerance instead to ±0.10 mm (T = 0.20 mm, Cp = 1.67), absorbing thickness variation with adhesive thickness, springs, or a floating structure; the price is structural complexity plus one more assembly and validation step.
- 100% sorting: keep only parts within ±0.05 mm — about 98.8% yield at σ = 0.02 mm, discarding 1.2%; the price is labor, traceability, and measurement error, plus mix-up prevention in production.
The DFM conclusion is not "design bends to a number"; it is to compute the tolerance–capability–cost triangle and take the cheapest corner.

#### Reverse through assembly
At design time, walk the [[motor-assembly-process|Motor Assembly Process]] sequence backwards: stator into housing → rotor into stator (air-gap centering) → end bells and bearings → wiring → test. Each step asks three things: do tools and hands reach in? Is inspection reachable? If it goes wrong, can it be taken apart?
Common unreachable cases: end-bell screws hidden behind a housing rib, a retaining-ring groove that cannot be loaded after assembly, a feeler gauge that cannot enter the air gap, an encoder cable routed from inside the end bell. Numbers belong in the process too: bearing heating for mounting is typically 80–100 °C and never above 120 °C (to avoid tempering; varies with bearing maker); end-bell bolts are tightened diagonally in 2–3 passes to the specified torque; the air gap is measured at 4 points on each end. Put these steps and tools on the assembly-sequence drawing and sign them off item by item on a DFA (Design for Assembly) checklist.

#### The gate mechanism: DFM is a gate, not goodwill
The DFM checklist hangs on the design review: every part, every process, every constraint needs "capability value — design value — verdict — evidence", risks closed, exceptions approved in writing with compensating measures. GB/T 19001-2016 §8.3 Design and Development provides the skeleton: §8.3.3 design inputs shall include functional and performance requirements, statutory and regulatory requirements, past design experience, and process feasibility; §8.3.4 requires design review, verification, and validation; §8.3.5 requires outputs traceable to inputs. The DFM checklist is §8.3.3/§8.3.4 made concrete for motor design.
Interface to product standards: the DFM-revised design must ultimately pass the type tests and inspection rules of GB/T 18488-2024 (specific items and limits per the standard text); if it cannot pass the tests, "manufacturable" has no closure.

#### Common variants (typology)
DFM approaches divide by where the data comes from, with different coverage and cost:
- Experience-based (checklist-driven): historical failures listed and checked one by one. Fast, nearly free; misses new processes and structures, highest risk of omission.
- Capability-based (Cpk/capability-curve driven): each key characteristic has process capability data and tolerances are back-calculated from Cpk ≥ 1.33. Quantified and auditable; needs data accumulation and supplier cooperation, slow at first.
- Simulation-based (forming/filling/winding simulation): stamping springback, die-casting fill and shrinkage, flat-wire bending simulated first. Safest for new structures; highest toolchain and lead-time cost.
- Platform-based (reuse of production parts/processes): cheapest; limited by the platform boundary, so new requirements (higher speed, higher slot fill) may not fit.
Real projects combine them: platform parts reused directly, new parts through capability-based DFM, key new processes backed by one simulation.

#### Failure modes and field criteria
- Tolerance beyond capability: the first article passes but lot-to-lot scatter is large, incoming reports disagree with measured values; fallout rises, rework and sorting stations appear, press-fit force fluctuates, Cpk sits below target (typically 1.33).
- Die-casting porosity: air-tightness test leaks, oil seepage at sealing faces; threaded holes strip or will not hold torque; porosity visible on X-ray or a section.
- Stamping burr: inter-lamination shorts after stacking, rising iron loss and local overheating; withstand test breakdown; burr height above the drawing or process-agreement ceiling (typically 0.02–0.05 mm, varying with die and material).
- Flat-wire bending: enamel cracking, inter-turn or withstand failure, partial discharge; bend radius below the process floor (typically 2–3× wire thickness, varying with equipment and wire).
- Unreachable assembly: tooling interference, screws that cannot be driven, an air gap that cannot be measured — the line stops and tooling is redesigned; these are cheapest to expose at prototype stage.
One-line criterion: a DFM failure is not "a design error" but "a mismatch between design assumptions and process capability"; watch lot fallout, rework rate, first-pass yield, and Cpk.

#### How to use the standard clauses
- GB/T 19001-2016 Quality management systems — Requirements, §8.3 Design and development: §8.3.3 design inputs, §8.3.4 design control, §8.3.5 design outputs — the DFM checklist only binds when it hangs on this process.
- GB/T 13914-2013 Dimensional tolerances for stampings: the basis for grades, codes, and values of stamped-part tolerances; select a grade when dimensioning (specific grades and values per the standard text).
- GB/T 4091-2001 Conventional control charts: the method source for process control and capability (identical to ISO 8258); compute and judge Cpk on its definitions.
- GB/T 1800.1-2020: the basis of tolerances, deviations, and fits — align the tolerance-zone definition before arguing whether a tolerance is affordable.
- GB/T 18488-2024 Electric propulsion motor systems for electric vehicles: system-level technical requirements and test methods; DFM acceptance must pass it (specific items per the standard text).
- Common misuse: taking a supplier's best level as production capability, using general tolerances to cover key characteristics, reviewing parts without reviewing assembly.

Boundary: this card covers only what DFM reviews; tolerance allocation belongs to [[tolerance-chain-design]], the review gate to [[design-review-process]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve chart (one view type: curve): the process distribution is wider than the design tolerance band, both tails fall outside the band, so process capability Cpk is insufficient">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="40" y1="170" x2="360" y2="170" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="140" y1="60" x2="140" y2="170" stroke="var(--green)" stroke-width="1.6"/>
    <line x1="260" y1="60" x2="260" y2="170" stroke="var(--green)" stroke-width="1.6"/>
    <path d="M128 168 C150 168,165 158,176 120 C186 90,190 70,200 70 C210 70,214 90,224 120 C235 158,250 168,272 168" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <line x1="144" y1="56" x2="256" y2="56" stroke="var(--green)" stroke-width="1.2"/>
    <path d="M140 56 l8 -3 v6 Z" fill="var(--green)"/>
    <path d="M260 56 l-8 -3 v6 Z" fill="var(--green)"/>
    <text x="200" y="46" text-anchor="middle" fill="var(--green)">Design band</text>
    <line x1="320" y1="100" x2="266" y2="168" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="390" y="96" text-anchor="end" fill="var(--text)">Process spread 6σ</text>
    <text x="360" y="190" text-anchor="end" font-size="12" fill="var(--text-2)">Deviation</text>
    <text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--text-3)">Curve wider than band: Cpk&lt;1 (schematic)</text>
  </g>
</svg>
```

### 一句话
A design tolerance band must fit inside the process capability curve; if it does not, expect rework.

### 使用场景
**什么时候用**
- Part-by-part DFM pass before freezing the concept
- Reviewing drawings against the checklist for process feasibility
- Back-tracing design-side process assumptions when production problems cluster

**什么时候不用**
- Learning a single process itself — the t7 process cards
- Allocating tolerances — see [[tolerance-chain-design|Tolerance Chain Design]]
- Review mechanics — see [[design-review-process|Design Review]]

### 主线位置
当前: 4
标题: Learn the design
说明: The design-process interface gate: feasibility is locked at the design stage

1. Ask the process part by part —— four part families, four constraint sets
2. Trade means for tolerances —— adjusters / datums / compensation
3. Walk assembly backwards —— sequence and tooling reach
4. Sign the checklist —— the review gate lands

### 容易混淆
- vs **DFM vs DFA (assembly)**：DFA covers assembly feasibility (hands and parts fit); DFM covers single-part process feasibility; motor design needs both, often merged into one DFX checklist.
- vs **Process review**：process review happens after drawings exist; DFM moves the same review to concept stage — different timing, different cost.
- vs **"Process yields to design"**：the correct direction is design respecting process limits while design means (adjusters, structure) expand what the process can reach.

### 选择题
A DFM check finds a magnet tolerance beyond the supplier's process capability. The correct handling?
- A. Ask the supplier to "overcome the difficulty"
- B. Use design means to reduce tolerance sensitivity (add adjusters / change the fit scheme) and revise tolerances to actual capability
- C. Release it and deal with it in production
- D. Delete the magnet
答案: B
解析: DFM's solution is "design means traded for tolerances": change structure or fit scheme to lower sensitivity and revise tolerances to real capability. A is unrealistic, C pushes the risk into production, D throws the baby out.

### 接下来学什么
- [[design-output-bom-drawings]] —— where DFM-passed outputs land
- [[design-review-process]] —— the review gate hosting DFM sign-off

### 来源
- GB/T 19001-2016 Quality Management Systems — Requirements §8.3 Design and Development: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2016
- GB/T 18488.1-2015 Electric Propulsion Motor Systems for Electric Vehicles — Part 1: Technical Specifications: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015
- GB/T 18488-2024 Electric Propulsion Motor Systems for Electric Vehicles: State Administration for Market Regulation / Standardization Administration of China, 2024 (published and implemented 2024-05-28)
- GB/T 13914-2013 Dimensional Tolerances for Stampings: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2013 (published 2013-06-09, implemented 2014-03-01)
- GB/T 4091-2001 Conventional Control Charts: State Bureau of Quality and Technical Supervision, 2001 (identical to ISO 8258)
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits: State Administration for Market Regulation / Standardization Administration of China, 2020
