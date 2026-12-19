## 710. Laser Cutting and Prototypes

- id: `laser-cutting-prototypes`
- 主题: `t7`

### 你可能会说

> The prototype core was laser-cut and the measured efficiency looks off — can laser-cut and punched data be compared directly?

### 是什么
Laser cutting slices lamination outlines directly with a beam — no dies, instant revisions — making it the fast lane for prototype and small-batch cores; the heat-affected zone degrades edge magnetism and damages edge insulation, so laser-cut loss measurements usually run slightly above punched parts, and any comparison must state the process.

### 别名
Laser profiling、Laser blanking、Prototype core cutting、Dieless cutting

### 正文分点
#### Where it is fast
Revising a slot shape means editing the cutting program; cores arrive within days. Dies take weeks and real money (typically 4–8 weeks, varying with die complexity and station count — an engineering rule of thumb). During the prototype phase the geometry still iterates, and laser's "no die, cut as changed" matches the design-verification rhythm: per-part cutting costs more than stamping, but with no die to amortize, a few dozen pieces come out cheaper — that is the dividing line between laser and stamping, not "laser is more advanced".

#### Where the cost is: three things at the cut edge
The beam's cut is locally hot: rapid heating and cooling create a heat-affected zone (HAZ) — degraded local magnetism and higher loss; edges carry dross and micro-burrs; the interlaminar coating is destroyed along the cut, so interlaminar shorting risk exceeds stamping. HAZ width is commonly tens of micrometres to a few tenths of a millimetre (typical, varying with power, speed and thickness). Thin sheets suffer more: the same HAZ is spread over less iron and the cut edge is a larger share of the sheet width, so the loss increase grows. Stacked together, a laser-cut prototype's iron loss typically runs a few percent above a punched part (order-of-magnitude reference; rely on measurement).

#### How cut quality is accepted
GB/T 18462-2025 Performance specification for laser processing machines — metal cutting applies to laser vertical cutting of metal from 0.1 mm to 60 mm and specifies cutting performance, specimen requirements and test methods; prototype acceptance can use it to agree cutting quality and test practice.
ISO 9013:2017 Thermal cutting — Classification of thermal cuts — Geometrical product specification and quality tolerances classifies thermal cuts into quality classes 1–5 (1 best) by cut perpendicularity, surface roughness and dross; its laser range starts at 0.5 mm thickness, so the 0.20–0.35 mm thin gauges common in this project fall below that lower limit and grading must follow GB/T 18462-2025 or an agreed supplier specification — the ISO 9013 class numbers cannot simply be applied.
The acceptance document must state four things: kerf width, cut perpendicularity, dross height and HAZ width (HAZ may be checked by metallographic sampling), together with the standard and class used.

#### How the coating and HAZ degrade
The cut burns away the interlaminar coating, so after stacking the layer insulation fails first along the cut edge and eddy currents cross between sheets, heating locally (mechanism: [[lamination-insulation-coating|Lamination Insulation Coating]]); HAZ structure and stress changes are not the geometric problem a burr is, and annealing cannot fully recover them (see [[stacking-factor-annealing|Stacking Factor and Annealing]]). A laser part's higher loss therefore has three stacked causes — coating, HAZ and dross — and a report must separate them rather than shrug with "laser parts are a bit worse".

#### How to compare data
Prototype (laser) vs production (stamped) efficiency comparisons must state the process state; the rigorous approach compares like with like (laser vs laser, stamped vs stamped) or applies a loss correction. A public review gives orders of magnitude: for 0.2 mm non-oriented steel (NO20) cut by laser versus punching/EDM and compared at 50 Hz and 1.5 T, laser parts showed total loss about 22% and 53% above the comparison processes; the narrower the strip, the larger the cut share and the bigger the loss increase — 15×2, 10×3 and 6×5 mm strips showed roughly +5.33%, +10.34% and +24.51%. These are research figures varying with material, cut length and test conditions — not standard values and not design inputs. The report must also state grade, thickness and annealing state, or the comparison means nothing. Reporting practice: [[efficiency-map-test|Efficiency Map Test]].

#### Failure symptoms and field criteria
Dross at the cut edge: molten dross sticks to the lower cut edge, leaving hard spots and local gaps after stacking, with uneven stack height; criteria are dross height above the agreed limit, or local bumps after stacking.
Excessive HAZ: high iron loss and local overheating, up to burn marks on the core surface; criteria are an iron-loss gap to a punched part of the same grade beyond expectation, or a metallographic HAZ width above the agreed value.
Burnt coating: interlaminar shorts near the cut and local core heating; criteria are abnormal coating colour on both sides of the cut, low interlayer resistance, or abnormal iron loss after stacking.
Kerf and profile deviation: uneven air gap and misplaced slots, affecting winding and vibration; criteria are kerf width or profile dimensions outside the drawing tolerance.

#### Common variants (typology)
| Process | Tooling | Per-part speed | Edge state | Typical use |
|---|---|---|---|---|
| Fibre laser cutting | No die; edit the program | Fast; thin sheets nest many-up | HAZ, dross, burnt coating | Prototypes, small batches, exotic shapes |
| Ultrafast (picosecond) laser | No die; high equipment cost | Slow | Small HAZ (near cold working), high edge quality | High-grade thin samples, loss-sensitive small batches |
| Stamping | High die investment | Very fast; one sheet per stroke | Work-hardening plus burr | Frozen volume production ([[stamping-process|Stamping Process and Dies]]) |
| Wire EDM | No die; needs threading | Very slow | No HAZ, high accuracy | Precision small batches, gauge verification |
| Etching | Artwork tooling | Slow | No burr, no HAZ; not for thick stock | Very thin, exotic small parts |

Note: speed, edge state and equipment cost are engineering rules of thumb varying with power, assist gas, material and thickness; one part may combine processes (laser roughing, wire EDM on critical dimensions).

Boundary: this card covers only where laser cutting sits in prototyping, what its cut edge costs and how to read its data; the economics and quality killers of volume stamping belong to [[stamping-process|Stamping Process and Dies]], thickness selection to [[lamination-thickness|Lamination Thickness Selection]], why a damaged edge coating causes interlaminar shorts to [[lamination-insulation-coating|Lamination Insulation Coating]], and why a laser HAZ cannot be annealed away to [[stacking-factor-annealing|Stacking Factor and Annealing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section (local, perpendicular to the sheet at the cut edge, thickness exaggerated): a laser beam enters the thin sheet from above, an orange heat-affected zone forms inside the cut edge, the edge coating is burnt away and dross hangs below. Schematic, not to scale.">
  <defs>
    <pattern id="h710en" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-5)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="50" y="90" width="200" height="36" fill="url(#h710en)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="206" y="90" width="44" height="36" fill="var(--orange)" opacity="0.35"/>
    <line x1="206" y1="90" x2="206" y2="126" stroke="var(--orange)" stroke-width="1.2" stroke-dasharray="5 3"/>
    <line x1="50" y1="90" x2="206" y2="90" stroke="var(--green)" stroke-width="2"/>
    <line x1="206" y1="90" x2="250" y2="90" stroke="var(--orange)" stroke-width="2" stroke-dasharray="4 3"/>
    <line x1="50" y1="126" x2="206" y2="126" stroke="var(--green)" stroke-width="2"/>
    <line x1="206" y1="126" x2="250" y2="126" stroke="var(--orange)" stroke-width="2" stroke-dasharray="4 3"/>
    <rect x="250" y="90" width="8" height="36" fill="var(--surface)" stroke="var(--gray-5)" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="250" y1="86" x2="250" y2="130" stroke="var(--text)" stroke-width="2.5"/>
    <path d="M246 128 Q250 138 254 128 Z" fill="var(--orange)" opacity="0.6"/>
    <line x1="250" y1="40" x2="250" y2="80" stroke="var(--orange)" stroke-width="2" stroke-dasharray="5 3"/>
    <path d="M244 80 L256 80 L250 92 Z" fill="var(--orange)"/>
    <line x1="50" y1="90" x2="30" y2="90" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="50" y1="126" x2="30" y2="126" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="36" y1="90" x2="36" y2="126" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M33 90 L39 90 L36 96 Z" fill="var(--gray-4)"/>
    <path d="M33 126 L39 126 L36 120 Z" fill="var(--gray-4)"/>
    <text x="16" y="80" fill="var(--text-2)">t = 0.20–0.65 mm</text>
    <text x="150" y="56" fill="var(--text)">Burnt coating</text>
    <line x1="240" y1="60" x2="230" y2="90" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="150" y="78" fill="var(--text)">HAZ</text>
    <line x1="170" y1="82" x2="228" y2="96" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="330" y="100" fill="var(--text)">Kerf</text>
    <line x1="328" y1="100" x2="250" y2="100" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="330" y="150" fill="var(--text)">Dross</text>
    <line x1="328" y1="148" x2="252" y2="133" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="16" y="212" font-size="12" fill="var(--text-3)">Cross-section (thickness exaggerated): orange = HAZ</text>
  </g>
</svg>
```

### 一句话

No die, fast cuts — but every cut edge carries a heat-affected zone.

### 使用场景
**什么时候用**
- Prototype and small-batch cores: geometry iterating, physical parts needed fast
- Verification focused on geometry and assembly feasibility
- Single exotic sheets or teardown replicas

**什么时候不用**
- Volume production — cost and consistency lose to stamping, see [[stamping-process|Stamping Process and Dies]]
- Direct use as a stamped-part stand-in for precise loss benchmarking — must state the process and keep margin
- Very large batches where die economics dominate — back to the stamping chain

### 主线位置
当前: 4
标题: Learn the design
说明: Prototype lane and production lane stay separate: laser buys speed, stamping buys cost and stability

1. Prototype cutting —— cut on every revision; verify geometry and assembly first
2. Test with margin —— read loss data as laser-state, not stamped-state
3. Freeze, then stamp —— once geometry freezes, open dies and return to [[stamping-process|Stamping Process and Dies]]
4. Data comparability —— reports state process status to avoid misjudging the design

### 容易混淆
- vs **Punched parts**：both can meet geometric accuracy; the difference is edge state (heat-affected vs work-hardened) and economics (no die vs amortized die).
- vs **Wire EDM**：higher precision and no heat-affected zone but slower and costlier; used for precision small batches or gauge verification, while laser is the mainstream prototype fast lane.
- vs **Design error**：an efficiency miss must first be split into "design issue" vs "process state" — laser parts' higher iron loss is a process phenomenon, not proof the electromagnetic design is wrong (see [[efficiency-map-test|Efficiency Map Test]]).

### 选择题
A laser-cut prototype measures iron loss about 5% above prediction (order of magnitude). The most reasonable next step?
- A. Immediately discard the electromagnetic design and restart
- B. Check the process state: account for laser HAZ vs stamping before judging a real overage
- C. Add magnet grade to raise flux density
- D. Switch all laminations to 0.20 mm
答案: B
解析: The laser cut's heat-affected zone and coating damage raise iron loss a few percent over stamped parts; interpret the data with the process state before blaming the design. A, C and D are overreactions before the cause is split.

### 接下来学什么
- [[stamping-process]] —— the production lane after design freeze: progressive die efficiency and quality killers
- [[efficiency-map-test]] —— how the efficiency map report records process state

### 来源

- Heat-affected zone, dross and micro-burrs at a laser-cut edge follow the general account in industrial laser-processing textbooks; edition and ISBN are not public and no cutting parameters are quoted.
- The iron-loss gap between laser-cut and punched parts varies with material and cut length and differs shop to shop; no unified public figure exists, so the values are not public and this card says only "a few percent".
- GB/T 18462-2025 Laser processing machinery — Performance specification for metal cutting: SAMR, SAC, 2025 (laser vertical cutting of metal 0.1–60 mm; cutting performance, specimen requirements and test methods).
- ISO 9013:2017 Thermal cutting — Classification of thermal cuts — Geometrical product specification and quality tolerances: ISO, 2017 (quality classes 1–5; laser range 0.5–32 mm, so the 0.20–0.35 mm thin gauges here sit below its lower limit).
- The 22%/53% and strip-width +5.33%/+10.34%/+24.51% figures in the body come from the public review A comprehensive review of electrical steel cutting techniques for electric machine cores: insights from PMa-SynRel motor case studies (ScienceDirect, PII S2590123026037011); single-study figures, not standard values.
