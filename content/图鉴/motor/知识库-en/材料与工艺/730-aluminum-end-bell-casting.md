## 730. Aluminum End Bell Casting

- id: `aluminum-end-bell-casting`
- 主题: `t7`

### 你可能会说

> After machining, porosity shows up on the spigot face and a whole batch is scrapped — why do die-cast end-bell pores keep surfacing on the critical faces?

### 是什么
End bells are typically aluminum die castings: thin-walled, carrying the bearing seat and spigot, usually with ribs and mounting lugs, die cast in one shot with mating faces machined afterwards; porosity and distortion are its two quality gates — and pores surface exactly on the spigot and bearing seat after machining. Die casting instead of machining the whole bell buys one-shot forming of complex faces and diluted tooling cost at volume; the price is that porosity and distortion must be held down by the process window and the machining sequence.

### 别名
End-bell casting、Aluminum end cap、Die-cast end bell、End-bell blank process

### 正文分点
#### Why die casting
The end bell's shape is complex (spigot, bearing seat, ribs, bolt bosses, seat protrusions), thin-walled and produced in volume — die casting forms it in one shot at highest efficiency; machining reserves only the mating faces (spigot, bearing seat, end face). Structure-process matching: see [[end-bell|End Bell]].

#### Where porosity comes from
Die casting fills fast, entrapping gas as pores; thick-thin transitions and last-filled regions are hot spots. Pores hide under the skin until machining removes the surface — landing exactly on the spigot and bearing seat where density is mandatory, which is the "found after machining" mechanism. Control lies in filling parameters, venting and gate design; critical-face positions must be predicted at die design.

#### Distortion and post-machining
Die-casting residual stress and aging distortion affect spigot accuracy; mating faces must carry machining allowance and a stabilization step (common practice: rough machine → age → finish machine), otherwise the spigot drifts after assembly.

#### The bearing seat
The bearing seat's dimensional and geometric accuracy directly sets bearing clearance and vibration (see [[bearing-fits-inner-outer|Bearing Fits]] and [[motor-vibration|Motor Vibration]]); finish-boring the seat using the spigot and end face as datums is the common route.

#### Key dimensions and process window (L3)
The end-bell casting size chain has two legs: the blank leg is governed by the CT grades of GB/T 6414-2017, the machined leg by drawing tolerances. Small and medium die castings commonly run CT6–CT8 (typical process capability, varying with supplier and size band; look up the tabulated tolerance values in the standard); mating faces carry 0.3–0.5 mm per side machining allowance (typical). Process window: melt pour 650–700 ℃, die temperature 180–250 ℃ (typical, depending on alloy and part); too-cold dies invite cold shuts and short fills, too-hot dies invite soldering and shrinkage porosity. Example critical dimensions: spigot φ100 H7, bearing seat φ62 H7, end-face and spigot runout 0.02–0.05 mm (example drawing requirements, not standard limits). Wall thickness 3–5 mm is stable; local sections below 2.5 mm need a dedicated filling review.

#### How internal defects are graded (standard clause)
GB/T 15114-2023 Aluminum Alloy Die Castings grades internal defects by critical, important and general zones (Table 3): porosity is split into A1–A4 acceptance levels and cold shuts into B1–B4; defect classification is in Annex C, the definition of hole-defect diameter in Annex F, and internal-defect requirements in normative Annex G. Which level applies to which zone, and the actual hole-diameter limits, follow Table 3 of the standard text. A critical zone is a sealing face, bearing seat or spigot — a face where a single pore means leakage or outer-ring creep. At contract stage the drawing or technical agreement must state which zones count as critical and which level is allowed; otherwise the supplier grades to general zones and the buyer to critical zones, and the dispute has no resolution. Lot inspection follows the counting sampling plans of GB/T 2828.1-2012; the AQL and inspection level come from the product standard or agreement. Not found in public clauses: the national standard gives no unified maximum pore diameter or allowed number of pores per face for spigots and bearing seats.

#### Machining and inspection sequence
Typical sequence: die cast → trim gates/flash → stress relief (aging) → rough-machine end face/spigot → age → finish-machine spigot and bearing seat → deburr and clean → CMM and runout → leak test → surface treatment. Keep datums consistent: machine the end face and spigot first, then bore the bearing seat from them to hold coaxiality; using the as-cast OD as a datum drags casting deviation into the seat. Measure the first piece only after the die reaches thermal equilibrium — dimensions can shift by roughly 0.05 mm between cold and stable die (typical), so a cold-die first piece passing does not prove the batch. Leak test per the product specification: 20–30 kPa test pressure and less than 5 mL/min leakage are common (industry typical; no unified public national clause, use the plant standard or agreement).

#### Failure modes and shop-floor criteria
(1) Spigot or sealing-face porosity: pinholes and craters appear after machining, then leaks, water ingress or oil seepage after assembly; the criterion is a defect in a critical zone exceeding the agreed level (GB/T 15114-2023 Table 3); sealing faces generally allow no impregnation or weld repair (typical plant rule). (2) Bearing-seat porosity or shrinkage: after press-fit the outer ring creeps, noise rises and vibration increases; tear-down shows creep marks on the fit face or an oversize bore. (3) Distortion: spigot end-face runout exceeds limit, loading the bearing off-center and raising vibration and noise; dial-indicate the face or spigot and repair or scrap beyond 0.02–0.05 mm (example). (4) Cold shuts or short fills: visible or on X-ray, not allowed in critical zones, and show up as combined strength and leak-tightness deficiency.

#### Common variants (typology)
End bells in the same family fall into four blank routes; selection starts from volume and sealing demand:
- High-pressure die casting vs gravity casting: die casting is fast, thin-walled and dimensionally consistent for high volume; gravity casting is denser and cheaper tooling for small batches and large parts, at the cost of wall thickness and productivity.
- High-pressure die casting vs low-pressure or squeeze casting: high-pressure fills fast with higher gas porosity risk; low-pressure/squeeze fills calmly and gives higher density for leak-tight bells, at slower cycle and higher cost.
- One-piece bell vs split bell with a separate bearing cover: one-piece is stiffer with fewer parts and holds coaxiality in one setup; split allows bearing preload adjustment and service, but adds a mating face and bolts.
- Aluminum die casting vs cast-iron end bell: aluminum is light and dissipates heat well; cast iron offers damping and stiffness and remains used in heavy-duty cases, with an obvious weight penalty.
- Variants with a seal groove, encoder seat or terminal box change only local structure; the porosity-critical zones remain the spigot, bearing seat and sealing face.

#### How to use the standard clauses
Put each standard in its place: material and internal-defect grading → GB/T 15114-2023; blank dimensional tolerance grades and machining allowance → GB/T 6414-2017; unspecified geometrical tolerances → GB/T 1184-1996; fit tolerance codes (H7 etc.) → GB/T 1800.1-2020; sampling inspection → GB/T 2828.1-2012. Do not treat the CT grades of GB/T 6414 as finished-machined tolerances — they govern the blank only; nor treat Table 3 of 15114 as a drawing acceptance limit without first agreeing the critical zones.

Boundary: This card covers only the end bell's die-cast blank route, where porosity and distortion come from and how they are controlled, and how the machining sequence is ordered; the end bell's structural function and fits belong to [[end-bell|End Bell]], spigot fit tolerances to [[spigot-fit-frame-end-bell|Spigot Fit: Frame and End Bell]], bearing-seat accuracy versus clearance to [[bearing-fits-inner-outer|Bearing Fits]], and frame blank selection to [[frame-casting-processes|Frame Casting and Die Casting]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Porosity in a die-cast end bell: left, blank section with hatched aluminum and orange pores beneath a dense skin straddling the dashed cut plane; right, machined section with pores opened as craters on the spigot face." width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="hatch730" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="7" height="7" fill="var(--surface)"/>
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-5)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="40" y="58" width="130" height="92" fill="url(#hatch730)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="40" y="58" width="130" height="10" fill="var(--gray-4)" opacity="0.55"/>
    <line x1="40" y1="76" x2="170" y2="76" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="6 4"/>
    <circle cx="67" cy="79" r="5" fill="var(--orange)"/>
    <circle cx="95" cy="81" r="4" fill="var(--orange)"/>
    <circle cx="119" cy="80" r="3.5" fill="var(--orange)"/>
    <text x="44" y="44" fill="var(--text)">Die-cast blank</text>
    <line x1="54" y1="48" x2="54" y2="58" stroke="var(--gray-4)" stroke-width="1"/>

    <rect x="230" y="76" width="130" height="74" fill="url(#hatch730)" stroke="var(--border)" stroke-width="1.6"/>
    <path d="M62 76 a5 5 0 0 0 10 0 Z" fill="var(--orange)" transform="translate(175.5 0)"/>
    <path d="M91 76 a4 4 0 0 0 8 0 Z" fill="var(--orange)" transform="translate(175.5 0)"/>
    <path d="M115 76 a3.5 3.5 0 0 0 7 0 Z" fill="var(--orange)" transform="translate(175.5 0)"/>
    <text x="240" y="44" fill="var(--text)">After machining</text>
    <line x1="250" y1="48" x2="250" y2="76" stroke="var(--gray-4)" stroke-width="1"/>

    <text x="40" y="170" font-size="12" fill="var(--text-2)">Hatch = aluminum section; dashed = allowance</text>
    <text x="40" y="194" font-size="12" fill="var(--text-2)">Orange = pores: cut below the skin, the face opens</text>
  </g>
</svg>
```

### 一句话

Pores hide under the skin; machining opens them on the spigot face.

### 使用场景
**什么时候用**
- Reviewing end-bell blank routes and machining-allowance setups
- Tracing spigot/bearing-seat porosity scrap to die-casting factors
- Planning the machining route (rough → age → finish)

**什么时候不用**
- The end bell's structural function — see [[end-bell|End Bell]]
- Spigot fit tolerances — see [[spigot-fit-frame-end-bell|Spigot Fit: Frame and End Bell]]
- Frame blank selection — see [[frame-casting-processes|Frame Casting and Die Casting]]

### 主线位置
当前: 4
标题: Learn the design
说明: The end bell is the classic "shape by casting, precision by machining" part: the two steps are designed as one

1. Set the blank route —— die casting as default, allowance on critical faces
2. Predict pore locations —— die design coordinates gates and venting
3. Order the machining —— rough → age → finish stabilizes the spigot
4. Finish-bore the seat —— spigot face as datum for coaxiality

### 容易混淆
- vs **The end-bell structure card**：that covers function and fits; this covers blank process and quality gates — two views of one part.
- vs **Gravity-cast end bells**：sand or permanent-mold gravity casting follows different density routes; small batches may use gravity casting while volume end bells favor die casting.
- vs **Fully machined end bells**：turned/milled from bar or blank, no porosity risk but costly — small batches and high-demand cases.

### 选择题
A batch of end bells shows porosity on the spigot face after finish machining, forcing scrap. The most effective prevention?
- A. Raise the machining spindle speed
- B. Optimize die filling and venting, and predict critical-face positions at die design
- C. Use a bigger end bell
- D. Drop the aging step to shorten the cycle
答案: B
解析: Porosity is a product of entrapped gas during die filling, preventable only on the process side (filling parameters, venting, gates) and die design (keeping critical faces away from last-filled regions). A is unrelated, C does not solve it, D amplifies distortion risk.

### 接下来学什么
- [[spigot-fit-frame-end-bell]] —— where end-bell precision lands: the spigot fit
- [[bearing-fits-inner-outer]] —— how bearing-seat accuracy shapes bearing clearance

### 来源

- GB/T 15114-2009 Aluminium alloy die castings, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2009 (dimensional tolerances, porosity and surface quality).
- GB/T 6414-2017 Castings — Dimensional tolerances, geometrical tolerances and machining allowances, same authorities, 2017 (tolerance grades and allowance determination, identical to ISO 8062-3); per-plant porosity rejection limits, inspection levels and the concrete criterion for a critical face are set by in-house standards and not unified publicly (not disclosed).
- GB/T 15114-2023 Aluminum Alloy Die Castings, State Administration for Market Regulation & Standardization Administration of China, 2023 (replaces GB/T 15114-2009; internal defects graded by critical/important/general zone, porosity A1–A4 and cold shuts B1–B4 in Table 3 and normative Annex G).
- GB/T 2828.1-2012 Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2012 (counting sampling plans and AQL indexing for die-cast lot inspection).
