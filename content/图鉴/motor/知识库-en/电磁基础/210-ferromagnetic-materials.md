## 210. Ferromagnetic Materials

- id: `ferromagnetic-materials`
- 主题: `t2`

### 你可能会说

> Why does the same lump of iron amplify a field thousands of times, and why does the motor core insist on "iron with silicon added"?

### 是什么
Two samples on the bench: one soft iron, one NdFeB magnet. Soft iron is pulled toward a magnet and loses almost all its magnetism when the magnet leaves; the magnet holds a nail for years without any current. Why is one switchable and the other permanent? The difference lies in a crowd of tiny magnets inside the material — the domains. In soft iron the domains start scattered, line up under an external field and scatter again when it is removed; in a hard magnet the domains are "frozen" in one direction, so the magnetism persists.

Analogy: think of domains as a crowd of tiny compass needles that all swing round when the field calls the roll. Where the analogy fails: compass needles are free-turning objects, while domains are collective orientations of atomic moments that grow or shrink by domain-wall motion — not every tiny magnet turning as a whole.

### 别名
Ferromagnetics、Magnetic materials、Silicon steel (core use)、Soft magnetic materials

### 正文分点

#### Domains: microscopic magnets
Inside a ferromagnetic material the volume splits into countless domains, each with atomic moments pointing one way — countless tiny magnets. With no field they scatter and the object shows no net magnetism; under an external field the domains rotate and walls move, producing a large added field — the origin of a relative permeability μr in the thousands. μr is dimensionless, meaning "how many times the material's permeability exceeds vacuum".

#### Three quantities: how M, J and μr connect
The magnetization M (A/m) is the total magnetic moment per unit volume — macroscopically, "how much extra field the material itself contributes"; its flux-density form is the magnetic polarization J = μ0M (T). Hence B = μ0H + J, and the relative permeability is μr = B/(μ0H) = 1 + J/(μ0H). Mind the units: H and M are both A/m, B and J are both T, μr is dimensionless, and μ0 = 1.257×10⁻⁶ H/m is the bridge from A/m to T. The formula also says something important: μr is not a fixed material constant. It is constant only in the linear segment where J is proportional to μ0H; as H grows, J tops out at its saturation value — for silicon steel Js ≈ 2.0 T, so Ms = Js/μ0 ≈ 1.6×10⁶ A/m (calculated) — and beyond that μr falls steadily toward 1.

#### How wall motion sets μr and Hc
Domains are separated by walls roughly 10² nm thick (typical, varying with material). Under an external field the domains whose moments already point closer to the field grow by wall motion and "eat" their neighbours; the domains do not each turn round as a whole. So μr depends on how freely the walls can move: an intact lattice, few impurities and low internal stress let walls glide — high μr, low Hc; dislocations, inclusions, grain boundaries, punching stress and interstitial carbon or nitrogen pin the walls — μr drops, Hc rises. That is why μi and Hc run in opposite directions within one material: they are two faces of the same thing, how easily walls move. Turning of whole domains (rotational magnetization) dominates only in strong fields near saturation; do not confuse the two mechanisms.

#### Soft versus hard
Soft magnetic materials (silicon steel, pure iron, soft ferrites) magnetize and demagnetize easily — good as "the road"; hard magnetic materials (NdFeB, hard ferrites) hold their magnetization for years — good as "the source". The motor splits the jobs: soft for the core, hard for the magnets, with magnet details in t5. The dividing line is quantitative: GB/T 21219-2023, Magnetic materials — Classification, defines soft magnetic materials as coercivity Hc ≤ 1000 A/m and permanent (hard) magnetic materials as Hc > 1000 A/m. That is a classification convention, not a quality ranking — 1000 A/m is simply where "can be magnetized back and forth" separates from "stays magnetized once magnetized". Motor cores not only sit on the soft side, they sit far from the line: per Table 2 of GB/T 6983-2022, Magnetic iron, grade DT4a has Hc ≤ 80 A/m and a maximum permeability of at least 0.0088 H/m (about 7000 times vacuum), while the top grade DT4C reaches Hc ≤ 32 A/m; NdFeB sits at 10⁵–10⁶ A/m (typical values, varying with grade and temperature). The measurement routes split too: soft magnetic properties are measured on closed-circuit samples, while the coercivity of hard magnets is measured in an open magnetic circuit per GB/T 13888-2024 (covering 0.2 A/m–160 kA/m).

#### Key magnitudes: more than "thousands of times"
Unmarked figures are typical values, varying with grade, process and temperature:
- μr: non-oriented silicon steel in the unsaturated linear segment is about 2000–8000; electrical pure iron is higher (DT4a maximum permeability 0.0088 H/m, ÷ μ0 ≈ 7000); permalloy reaches the 10⁵ order; soft ferrites usually a few hundred to a few thousand; all three collapse to about 1 once saturated.
- Hc: silicon steel in the tens of A/m, electrical pure iron 32–80 A/m by grade, hard magnets above 1000 A/m by the classification line, NdFeB up to the 10⁶ A/m order.
- Bs: about 2.0 T for Fe-3%Si, 2.1–2.15 T for pure iron. This is the ceiling that no amount of field can push through — harder than μr.
- ρ: about 0.1 μΩ·m for pure iron, 0.45–0.50 μΩ·m for 3%Si steel — a factor of 4–5, exactly the factor by which eddy loss differs.
Remember the dimensions: μr dimensionless, H and M in A/m, B and J in T. The same digits in a different unit can be off by 10⁶ — the most common transcription error.

#### Silicon steel: why add silicon
Adding about 1 to 3 percent silicon raises resistivity, chokes eddy loss, lowers hysteresis loss and improves the magnetization behavior; the price is brittleness and slightly lower saturation density. Motor punchings use non-oriented steel; transformers prefer oriented steel (direction-dependent conduction) — grades and loss numbers belong to t7. Do the arithmetic: raising resistivity from about 0.1 μΩ·m for pure iron to about 0.45–0.50 μΩ·m for 3%Si steel cuts eddy loss roughly to 1/4–1/5 at the same frequency and B, since eddy loss is inversely proportional to resistivity. The price: Bs falls from 2.1 to about 2.0 T (about 5 percent), so the core area must grow about 5 percent for the same flux, and the material becomes brittle, wears the punching dies faster and demands more careful annealing and coating. So more silicon is not better: above 3 percent resistivity keeps rising but Bs keeps falling and the strip cracks in the press; the engineering window stops at 1–3.5 percent (about 3 percent for grain-oriented steel). This is the card's central trade-off — cutting loss and keeping Bs pull in opposite directions, and silicon content is a point on that curve, not a sign of progress.

#### Air and non-magnetic parts
Air, aluminum, copper and insulation have μr ≈ 1 and barely conduct flux — in the circuit they act as "barriers". The gap is an unavoidable barrier; flux barriers (SynRM and IPM rotors) are deliberate ones; slot insulation stops eddy loops from closing. Flux conduction and electric conduction are two different dimensions — keep them apart.

#### Failure modes and field criteria
When material or process drifts off normal, the electromagnetic quantities show it first; temperature follows.
- Core overheating and burnt insulation: falling μr pushes the magnetizing current up, iron loss rises with B², and teeth and yoke corners heat first. What to measure: no-load current I0 and no-load loss P0 (the no-load test of GB/T 1032-2023); what you see: I0 30–50 percent above design and P0 above the guaranteed value; how to judge: check the temperature rise against the GB/T 755-2025 limit table (roughly 80/105/125 K for classes B/F/H), then look for discoloured slot insulation and burn marks between laminations on teardown.
- Inter-sheet insulation failure: burrs, damaged coating or a shorted stack turn the eddy loop from "one sheet" into "a stack of sheets", and local eddy current explodes. Criterion: P0 clearly high while the winding DC resistance is normal, the core locally blue or black, and inter-sheet insulation resistance down.
- Wrong material or a process that lowers μr: punching stress, bad annealing or mixed stock all cut μr and raise Hc. How to judge: re-measure sample sheets per GB/T 3655-2022 (Epstein frame) or GB/T 13789-2022 (single sheet tester) and compare with the grade's guaranteed values; loss rising within 5–10 mm of a punched edge is normal (typical), but a whole sheet 10–20 percent above the sample means the process needs checking.

#### How to use the standard clauses
- GB/T 9637-2001, Electrotechnical terminology — Magnetic materials and components, owns the terms: domain, domain wall, coercivity and permeability are defined there, so do not invent wording in a design note.
- GB/T 21219-2023, Magnetic materials — Classification, owns the dividing line: soft Hc ≤ 1000 A/m, hard Hc > 1000 A/m.
- GB/T 6983-2022, Magnetic iron, owns the pure-iron grades and guaranteed values: Table 2 gives Hc, maximum permeability and the B values; check the table instead of writing "pure iron has μr of ten thousand" from memory.
- GB/T 13888-2024 owns open-circuit coercivity measurement for hard magnets; soft magnetic properties are measured per GB/T 3655-2022 and GB/T 13789-2022.
- A standard prescribes how to define, how to measure and what is guaranteed — never which material your motor should use. Selection is a design trade-off, and that is not in the standard.
Grades and loss numbers (50W470 and the like) belong to t7; this card gives classification and magnitudes only.

#### Common variants (typology)
All "magnetic", but five things get mixed up in conversation; the boundaries are:
- Ferromagnetic: iron, cobalt, nickel and their alloys, with parallel moments inside each domain and μr in the thousands and above; both motor cores and magnet blocks are in this family.
- Ferrimagnetic: ferrites, where two sublattices have antiparallel but unequal moments so a net moment remains; μr of a few hundred to a few thousand and extremely high resistivity, good at high frequency, used both as soft cores and as hard magnets.
- Paramagnetic / diamagnetic: μr differs from 1 only in the 10⁻⁵–10⁻⁶ range (aluminum, copper, air, water) and is treated as μr ≈ 1 in engineering — the "air" of the magnetic circuit.
- Soft versus hard: not two elements but the two ends of one family — low/high Hc, high/low μr, narrow/wide hysteresis loop; the same iron leans soft after annealing and hard after quenching plus precipitation (Alnico, for instance).
- Silicon steel versus electrical pure iron versus soft ferrite: low-frequency high-power cores take silicon steel (loss against Bs), DC circuits that need very high μr take pure iron or permalloy, and high frequency takes ferrite (high resistivity, small eddy loss, but Bs only of the 0.3–0.5 T order — typical).

Boundary: this card covers only the domain mechanism, the soft/hard classification line and the magnitudes; the algorithms of hysteresis and eddy loss belong to [[hysteresis-loss]] and [[eddy-current-loss]], segment-by-segment circuit calculation to [[magnetic-circuit-concept]], steel grades, laminations and annealing to t7 ([[iron-loss-grade-naming]]), and magnet families and operating points to t5 ([[magnet-material-families]], [[demag-curve-working-point]]). This topic covers general electromagnetic mechanisms only; structures and control strategies live in t1/t3 and are not expanded here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow view: three stages of magnetization — unmagnetized domains point randomly and the material shows no net magnetism; in a weak field domain walls move so domains aligned with the field grow and others shrink; in a strong field the domains align and approach saturation; three stage labels plus magnitude notes for μr (hundreds to thousands) and B (up to about 2 T)">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <text x="200" y="28" text-anchor="middle" font-size="13" fill="var(--text)">Flow: three stages (schematic)</text>
    <rect x="18" y="58" width="104" height="96" fill="var(--surface)" stroke="var(--border)" stroke-width="1.8"/>
    <rect x="148" y="58" width="104" height="96" fill="var(--surface)" stroke="var(--border)" stroke-width="1.8"/>
    <rect x="278" y="58" width="104" height="96" fill="var(--surface)" stroke="var(--border)" stroke-width="1.8"/>
      <g transform="translate(44 82) rotate(25)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--gray-4)"/></g>
      <g transform="translate(70 82) rotate(130)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--gray-4)"/></g>
      <g transform="translate(96 82) rotate(205)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--gray-4)"/></g>
      <g transform="translate(44 122) rotate(75)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--gray-4)"/></g>
      <g transform="translate(70 122) rotate(160)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--gray-4)"/></g>
      <g transform="translate(96 122) rotate(300)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--gray-4)"/></g>
      <g transform="translate(174 82) rotate(0)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--orange)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--orange)"/></g>
      <g transform="translate(200 82) rotate(0)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--orange)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--orange)"/></g>
      <g transform="translate(226 82) rotate(0)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--orange)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--orange)"/></g>
      <g transform="translate(174 122) rotate(60)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--gray-4)"/></g>
      <g transform="translate(200 122) rotate(150)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--gray-4)"/></g>
      <g transform="translate(226 122) rotate(230)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--gray-4)"/></g>
      <g transform="translate(304 82) rotate(0)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--orange)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--orange)"/></g>
      <g transform="translate(330 82) rotate(0)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--orange)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--orange)"/></g>
      <g transform="translate(356 82) rotate(0)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--orange)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--orange)"/></g>
      <g transform="translate(304 122) rotate(0)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--orange)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--orange)"/></g>
      <g transform="translate(330 122) rotate(0)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--orange)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--orange)"/></g>
      <g transform="translate(356 122) rotate(0)"><line x1="-7" y1="0" x2="2" y2="0" stroke="var(--orange)" stroke-width="1.8"/><path d="M2 -3.5 L7 0 L2 3.5 Z" fill="var(--orange)"/></g>
    <line x1="124" y1="106" x2="142" y2="106" stroke="var(--brand)" stroke-width="2"/>
    <path d="M142 102 L148 106 L142 110 Z" fill="var(--brand)"/>
    <line x1="254" y1="106" x2="272" y2="106" stroke="var(--brand)" stroke-width="2"/>
    <path d="M272 102 L278 106 L272 110 Z" fill="var(--brand)"/>
    <text x="70" y="174" text-anchor="middle" fill="var(--text-2)">H=0: random</text>
    <text x="200" y="174" text-anchor="middle" fill="var(--text-2)">Walls move</text>
    <text x="330" y="174" text-anchor="middle" fill="var(--text-2)">Saturated</text>
    <text x="200" y="202" text-anchor="middle" fill="var(--text-2)">μr hundreds to thousands; B up to about 2 T (schematic)</text>
  </g>
</svg>
```

### 一句话
Random domains align under a field: the material amplifies it thousands of times.

### 使用场景
**什么时候用**
- Seeing why permeability "belongs to the material" and why saturation happens
- Splitting core materials (soft) from magnet materials (hard)
- Material groundwork before core selection, flux barriers and eddy loss

**什么时候不用**
- Permanent-magnet properties and selection — straight to the t5 magnet series
- Specific steel grades and loss numbers — the t7 silicon-steel cards
- Conductor choice (copper, aluminum) — conduction, not permeability

### 主线位置
当前: 2
标题: Grasp the principles
说明: Sixth card: the microscopic mechanism (domains) behind the magnetization curve, and the soft/hard split of materials

1. See domains —— tiny magnets lining up is the essence of flux conduction
2. Split soft and hard —— soft as the road, hard as the source
3. Meet silicon steel —— silicon cuts loss, at the price of brittleness and slightly lower saturation
4. Meet barriers —— air and flux barriers as roadblocks in the circuit

### 容易混淆
- vs **Soft magnetic materials**：soft means easily magnetized and demagnetized (silicon steel, pure iron) — a subfamily; ferromagnetic is the umbrella term, and motor cores are soft.
- vs **Conductors**：copper and aluminum conduct electricity but not flux, silicon steel conducts flux with high resistivity — "good electrical conductors are often magnetic barriers"; keep the two dimensions apart.
- vs **Ferrites**：ferrites serve as hard magnets (magnet blocks) and soft cores (high frequency); motor cores stay with silicon steel, and soft ferrites enter only at high frequency.

### 选择题
Insulating coating between motor core punchings has the most direct purpose of what?
- A. Preventing rust
- B. Blocking inter-sheet conduction paths, confining eddy currents to one sheet and cutting eddy loss
- C. Raising permeability
- D. Tightening the stack
答案: B
解析: Eddy loss depends on the size of the conducting loop; inter-sheet insulation confines the loop to a single punching, slashing the loss — the physical reason the laminated structure exists.

### 接下来学什么
- [[hysteresis-loss]] —— the other bill of domain flipping: hysteresis loss
- [[eddy-current-loss]] —— eddy currents and laminations in detail
- [[magnet-material-families]] —— the t5 card on the three hard-magnet families

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 6 "Magnetic Media": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 9637-2001《电工术语 磁性材料与元件》Electrotechnical terminology — Magnetic materials and components：国家质量监督检验检疫总局，2001
- GB/T 21219-2023《磁性材料 分类》Magnetic materials — Classification：国家市场监督管理总局、国家标准化管理委员会，2023
- GB/T 6983-2022《电磁纯铁》Magnetic iron：国家市场监督管理总局、国家标准化管理委员会，2022
- GB/T 13888-2024《在开磁路中测量磁性材料矫顽力(至160kA/m)的方法》Methods of Measurement of the Coercivity of Magnetic Materials in an Open Magnetic Circuit (up to 160 kA/m)：国家市场监督管理总局、国家标准化管理委员会，2024
- GB/T 3655-2022《用爱泼斯坦方圈测量电工钢带(片)磁性能的方法》Methods of Measurement of the Magnetic Properties of Electrical Steel Strip and Sheet by Means of an Epstein Frame：国家市场监督管理总局、国家标准化管理委员会，2022
- GB/T 13789-2022《用单片测试仪测量电工钢带(片)磁性能的方法》Methods of Measurement of the Magnetic Properties of Electrical Steel Strip and Sheet by Means of a Single Sheet Tester：国家市场监督管理总局、国家标准化管理委员会，2022
- GB/T 1032-2023《三相异步电动机试验方法》Test Methods for Three-Phase Asynchronous Motors：国家市场监督管理总局、国家标准化管理委员会，2023
- GB/T 755-2025《旋转电机 定额与性能》Rotating Electrical Machines — Rating and Performance：国家市场监督管理总局、国家标准化管理委员会，2025
