## 010. Craft Knowledge Atlas Overview

- id: `overview`
- 主题: `t0`

### 你可能会说

> Are "stamping" and "blanking" the same thing? Start with the overview and sort out the process family tree.

### 是什么

The Craft Knowledge Atlas Overview is the entry card of the whole atlas: 166 cards organize 165 manufacturing processes into eight families by "how material becomes a part", one process per entry. This card explains what each family covers, the four questions every entry answers, and how a part travels across several families to be finished. It is not a manual for any single process but the catalogue logic of the whole atlas: which axis the families are cut along and why, then a measuring stick so every entry can be put back on the trunk in the right place.

### 别名

Overview、Atlas overview、User guide、Process family tree、Usage notes

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow: five stations — Casting, Forming, Machining, Joining, Finishing; five boxes linked left to right along a dotted track, topic names above or below with leader lines, the first station highlighted as the start">
  <text x="200" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text-2)">A part's five-station journey</text>
  <path d="M47 125 H351" stroke="var(--border)" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>
  <g stroke="var(--border)" stroke-width="1.2" fill="none" stroke-linecap="round">
    <path d="M47 96 V102"/>
    <path d="M123 148 V156"/>
    <path d="M199 96 V102"/>
    <path d="M275 148 V156"/>
    <path d="M351 96 V102"/>
  </g>
  <g font-size="13" font-weight="500" text-anchor="middle">
    <text x="47" y="92" fill="var(--text)">Casting</text>
    <text x="123" y="172" fill="var(--text-2)">Forming</text>
    <text x="199" y="92" fill="var(--text-2)">Machining</text>
    <text x="275" y="172" fill="var(--text-2)">Joining</text>
    <text x="351" y="92" fill="var(--text-2)">Finishing</text>
  </g>
  <rect x="13" y="97" width="68" height="56" rx="14" fill="var(--brand)" opacity=".07"/>
  <rect x="15.5" y="99.5" width="63" height="51" rx="12" fill="var(--brand)" opacity=".11"/>
  <g text-anchor="middle" font-size="12" font-weight="600">
    <rect x="18" y="102" width="58" height="46" rx="10" fill="var(--brand)"/>
    <text x="47" y="129" fill="var(--on-brand)">t02</text>
    <rect x="94" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="123" y="129" fill="var(--text-2)">t03</text>
    <rect x="170" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="199" y="129" fill="var(--text-2)">t04</text>
    <rect x="246" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="275" y="129" fill="var(--text-2)">t05</text>
    <rect x="322" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="351" y="129" fill="var(--text-2)">t09</text>
  </g>
  <g stroke="var(--text-3)" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M82 121 L86 125 L82 129"/>
    <path d="M158 121 L162 125 L158 129"/>
    <path d="M234 121 L238 125 L234 129"/>
    <path d="M310 121 L314 125 L310 129"/>
  </g>
  <text x="200" y="200" text-anchor="middle" font-size="12" fill="var(--text-3)">Plastics, additive and heat treatment cut in as needed</text>
</svg>
```

### 一句话

A part usually crosses several process families to finish: formed to a blank, cut to size, strengthened, joined, inspected and released. That five-station order is also the ordering rule of the eight families.

### 演示注解

The five boxes are the main line for a metal part; the other three families cut in as needed.

### 正文分点

#### What this atlas covers

165 process entries plus this overview, 166 cards in all. Every entry answers four questions: what it makes (shape capability, precision scale, surface state, suited volume, workable materials); what it cannot (read from boundary conditions — thin walls, tiny batches or brittle materials rule processes out); when to pick it (in the usage section, split into when to use and when not); and what failure looks like (porosity, shrinkage, cold shuts, burning, burrs and distortion each have a face). Surface treatment — anodizing, plating, spraying, blackening, passivation, phosphating — is skipped as a whole family; process parameters are given as magnitudes and directions of influence, never value tables; brands, prices and supplier recommendations are out entirely.

One entry per process is a granularity cut along capability boundaries: any route that must be compared side by side at selection time gets its own entry, while the same route with different parameters, tooling or shielding gas is folded into its parent entry. The 165 entries are therefore not the whole world of processes but the set of decision points that can answer the four questions independently and draw a clear line against their neighbours.

#### Why families follow material state

The eight families are split neither by industry nor by material but by the state the material is in at the moment of forming: liquid, solid under plastic flow, the portion being cut away, the interface between two parts to be joined, polymer melt, powder and wire piled layer by layer, microstructure in a solid-state transformation, and finishing which touches only the surface. The state decides how energy enters: casting fills and solidifies, forming rewrites shape with external force, machining turns the excess into chips by shear, joining bonds an interface by metallurgy or mechanics, and heat treatment shifts the microstructure and, by design, does not move the shape.

Splitting by state ties "what it can make" and "how it goes wrong" to one root: the flow of filling and solidifying sets a casting's freedom of shape and also its porosity and shrinkage; the path of plastic flow sets a forging's grain flow and also its laps and cracks; cutting heat and shear set dimensional stability and also burrs and residual stress. Splitting by material does not line up: the same aluminium can be cast, forged, extruded, welded or printed, and one casting line runs iron, aluminium and copper side by side.

Real seams remain between families: the border between liquid and solid is "was there a liquid phase during forming", and semi-solid forming rides the seam; additive spans metal and plastics and forms its own family by being layer-by-layer; heat treatment changes structure but not shape, so it only makes sense after forming and rough machining; finishing and inspection touch only the surface or only deliver a verdict — they are gates on the chain, not forming routes.

#### How to read it

Start from the material's state during forming to locate the family, then choose on three things: volume, precision, material. At high volume tooling amortizes, so prefer cavity-forming routes such as die casting, die forging and injection moulding; at low volume prefer flexible routes such as sand casting, open-die forging and general machining. When precision falls short, do not force a high-precision forming process: form with allowance and cut to finish, two tiers each doing what they do best. The most valuable part of each entry is "confusions" — the boundary against a near-neighbour process, and the commonest way a process gets mis-picked. After finishing a family, use the flashcards under "Self-test" in the top bar, one deck per family.

Volume and cost are a tooling amortisation question: cavity-forming routes put the money into moulds and fixtures, and the bigger the batch the thinner the fixed cost is spread; flexible routes carry no big mould, so they start cheap but cost more per unit. The two cost curves therefore cross; before the crossing pick flexible, after it pick cavity. Where the crossing sits depends on part size, tooling complexity and yield — this atlas gives the direction, not a quote.

Precision works the same way: every process has an economical precision, and forcing a forming route towards tighter tolerance loses yield faster than it saves machining time — the normal move is to form with allowance and let cutting or grinding take the last stretch. So judge a process together with surface state and material utilisation, not by a single tolerance.

#### Topic breakdown

Casting (t1, 17 cards: sand casting, die casting and investment casting — the source of castings), Forming (t2, 20: forging, stamping, rolling — billets and sheet metal), Machining (t3, 26: turning, milling, drilling, grinding and non-traditional processes), Joining (t4, 25: welding, brazing, riveting, adhesive bonding), Plastics and Composites (t5, 24: injection moulding, extrusion, winding, autoclave), Additive Manufacturing (t6, 11: FDM, SLM and other layer-by-layer routes), Heat Treatment (t7, 21: quenching, carburizing, induction hardening), Finishing and Inspection (t8, 21: deburring, shot peening, NDT, CMM).

The order follows a part's life: a blank first (the liquid and solid families), then refinement (machining), then assembly into a component (joining); plastics and composites and additive are two parallel material routes, heat treatment steps in between forming and finishing to change the microstructure, and finishing plus inspection close the gate. The sidebar topic order, the five stations in the diagram and the numbering blocks of the entries all follow the same logic.

#### Defects are a process's fingerprint

Defects are not random: each process's defect spectrum is written into its forming mechanism. Casting fears "not filling" and "not feeding", so porosity, shrinkage, cold shuts and misruns all trace back to flow and solidification shrinkage; forming fears material that will not flow and material that flows too hot, so laps, cracks and burning trace back to deformation temperature and strain; machining fears cutting too far, so burrs, tool marks, chatter and residual stress trace back to shear and cutting heat.

Joining, plastics, additive and heat treatment each have their own spectrum: welding concentrates in the melt pool and heat-affected zone, injection moulding in shrinkage and flow, additive between layers, heat treatment in transformation and stress. Use defects as clues, in reverse order: recognise the shape, locate the family, check that family's failure criteria, then go back to the process window and check the one parameter.

#### How a part travels the whole chain

Walk one automotive part through it (an illustrative route — the actual route follows the part and the process documents): an aluminium motor end cover. High-pressure die casting makes the blank ([[high-pressure-die-casting]]); the gate is sawed off and burrs removed ([[deburring]]); locating faces and the spigot are rough turned or milled ([[turning]], [[milling]]); a stress-relief or stabilising treatment follows as needed; then the bearing bore and spigot are finished ([[boring]]); last, CMM checks geometry, a leak test and NDT release it ([[cmm-measurement]], [[ndt-overview]]).

The chain keeps two accounts at once. The geometry account covers blank allowance, rough and finish separated, datums first, and balanced material removal to control distortion. The microstructure account covers homogenising, annealing, solution treatment and ageing, or quench and temper, and is responsible for strength and dimensional stability. Both go on one route sheet, and heat treatment usually sits after rough machining and before finishing — let stress out and structure settle first, then take the last cut.

A process chain is inheritance and correction: each station inherits the previous station's error, stress and surface state, can correct only part of it, and often introduces new error of its own. The later a station sits, the more it costs and the less it should move; rather than push every tolerance demand to the last cut, ask first which station can hold that tolerance economically.

#### Where to start

- [[sand-casting]] —— start from the most basic sand casting and walk the casting family along the numbering
- [[injection-molding]] —— switch to the plastics line: injection moulding is the workhorse
- [[ndt-overview]] —— the closing station: a map of the five NDT methods before release

### 使用场景

**什么时候用**

- Meeting a process name for the first time and wanting its essence and its neighbours' boundaries fast
- Choosing a forming route for a part at concept stage, browsing families against boundary conditions
- Self-testing your grasp of the boundaries between near-neighbour processes
- Laying out a process route for a part at concept stage: fix the blank route, then the refinement and inspection stations
- Judging process feasibility while reviewing a drawing: can the process hold this wall thickness, fillet, parting line and tolerance

**什么时候不用**

- Looking up specific parameter values (temperatures, pressures, speeds) — this atlas gives magnitudes; consult the material's handbooks or standards
- Procurement, quoting, supplier selection — brands and prices are out of scope
- Replacing a process specification or work instruction — the equipment, parameters and inspection frequency on the floor are set by the process documents
- Standing in for the individual process entries in this topic — the overview gives routes and ordering; each process's boundaries live in its own entry

### 容易混淆

- vs **A machining handbook**：handbooks are written as procedures and parameter tables, serving "how to run it"; this atlas is written as capability boundaries and selection logic, serving "should I pick it, and what goes wrong if I do". Complementary, not interchangeable.
- vs **A surface-treatment atlas**：anodizing, plating and spraying change the part's surface, not its shape — outside this atlas's forming scope; base-material state (hardened cases, casting skin) is mentioned only in passing.
- vs **A materials handbook**：materials handbooks answer "what properties does this material have"; this atlas answers "which processes can make it into what". The same steel plays different roles across the casting, forging, welding and heat-treatment entries.
- vs **A process specification or work instruction**：a specification fixes how this batch is run — equipment, parameters and inspection frequency are all inside; this atlas only answers which route to pick and where its boundaries are. The specification governs execution, the atlas governs the judgement.

### 选择题

Which family of this atlas holds processes that "force molten metal into a cavity under pressure and cool it into a part"?

- A. Casting
- B. Forming
- C. Machining
- D. Heat treatment

答案: A

解析: The criterion is the material's state and the energy route — molten metal filling a cavity belongs to casting (sand casting, die casting); forming works solid billets, machining removes excess material, and heat treatment never changes shape.

### 接下来学什么

- [[sand-casting]] —— start from the most basic sand casting and walk the casting family along the numbering
- [[injection-molding]] —— switch to the plastics line: injection moulding is the workhorse
- [[ndt-overview]] —— the closing station: a map of the five NDT methods
- [[high-pressure-die-casting]] —— the route automotive parts take most often: what die casting can and cannot do

### 来源

- This atlas's Content Specification and term manifest
