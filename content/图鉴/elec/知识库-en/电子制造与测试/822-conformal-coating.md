## 822. Conformal Coating

- id: `conformal-coating`
- 主题: `t8`

### 你可能会说

> That translucent "protective paint" over the boards — what exactly is it defending against?
### 是什么
Conformal coating (covering a finished PCBA with a thin translucent protective film to guard against moisture, salt fog, mold and other environmental attack) is the "outer garment" of electronics in harsh environments. It solves this: condensation, salt fog and dust form corrosion or leakage paths between solder joints and traces; vehicle controllers face humidity cycling and chemical media for years, and a bare board cannot hold up. It is a process rather than a material: cleaning, masking, application, curing and inspection form one chain — lose one link and the film's protection is discounted.
### 别名
Conformal coating、Protective lacquer spraying、Three-proof coating、Board protective film

### 正文分点
#### Principle
Coating principle and process chain: coating selection (acrylic — easy to repair; polyurethane — abrasion and solvent resistant; silicone — wide temperature range and flexible, chosen per environment) → application method (spraying — the volume mainline; dipping — uniform across the board; brushing — repair) → curing (air dry, heat cure, UV cure — a line-cycle trade-off). Key no-go zones: connector contact faces, heatsink mounting holes, test points, button contacts — these must be masked (the film blocks electrical contact and thermal seating); masking and de-masking are the main labor cost of the step.

The film works not because it is "completely impermeable" but because it separates the board surface from liquid water and lowers the moisture permeation rate. The failure chemistry is water film + ionic contamination + bias all present at once: water spreads over solder mask and flux residue into a conductive film, ions migrate under bias, and dendrites grow or insulation resistance is dragged down ([[corrosion-protection]]). The polymer still absorbs moisture, but the board surface therefore stays on the dry side, with migration rates orders of magnitude lower — that is the physics behind why "a thin layer" works.

Vehicle duty is harsher: inside the housing the controller cycles day and night, the housing "breathes" moisture in, water condenses on the board at low temperature, and bias is present as soon as power is applied — moisture and bias arrive together; salt fog and car-wash chemicals seep in along connector and harness paths. Sealing stops water from getting in; coating stops the water that got in from landing on the board. The two lines of defense cannot replace each other ([[corrosion-protection]]).

#### What it does
Environmental protection (moisture / salt fog / mold — leakage protection under low-temperature condensation matters most), insulation reinforcement (leakage paths between traces blocked), minor mechanical cushioning (slight vibration and abrasion — secondary). It does not carry structural duty: it does not seal the housing, does not replace potting's dielectric withstand and mechanical protection, and is not a thermal interface (the film is a thermal resistance).

#### Key metrics or failure modes
Four anchors: film thickness (too thin under-protects, too thick brings stress and heat problems — tens of micrometers dry film is the common order), coverage completeness (bubbles, pinholes, misses — edges and component undersides are weak spots), masking accuracy (missed mask = electrical failure, over-mask = protection gap), adhesion and cure degree (under-cured film peels later). Typical failure scenes: "controller leaks and malfunctions in condensation" — missed coating or thin film, with edges and corners as hotspots; "connector contact resistance rises after coating" — the contact face was mis-coated (masking failure), and contaminated contact faces are hard to repair.

Write the basis down: film thickness judged at measurement points against spec limits, coverage confirmed item by item against the no-go list, adhesion judged by test grade — all against the product coating specification.

#### Coating systems and selection
Main systems split by resin; selection starts with three questions — how harsh the environment is, whether rework is needed, how severe the thermal cycling is:
- Acrylic: fast film formation, easy rework, low cost; moderate temperature and chemical resistance, suited to cabin boards with frequent rework.
- Polyurethane: abrasion and chemical resistance, strong adhesion; rework needs a dedicated stripper, suited to wet zones and chassis controllers.
- Silicone: wide temperature range, stays soft at low temperature, low thermal-cycle stress; low surface energy, its silicone oil migrates and contaminates bonds and contacts.
- Epoxy: best hardness and barrier; rigid, cracks under thermal cycling, nearly unreworkable — for modules that will never be reworked.
- Parylene: vacuum-deposited, thin and dense, few pinholes; high equipment and masking cost — for high-reliability or ultra-thin cases.

More important than the datasheet is compatibility: with no-clean flux residue, connector plastics and sealants (silicone systems migrate and contaminate), and whether the cure reaches shadowed areas. Screen systems by the environmental profile, narrow by rework needs, then fix the process by line cycle time.

#### Process chain and process window
Coating is not "spraying one layer": clean → dry → mask → apply → cure → inspect → de-mask, and every stage has a window.
- Cleaning: flux residue, hand sweat and dust sealed under the film are worse than no coating — the film locks contaminants and moisture in together; cleanliness is assessed by ionic contamination and judged against the product specification ([[smt-assembly]]).
- Drying: bake the board before coating to drive absorbed moisture out of the laminate and parts; moisture under the film expands during cure or thermal cycling and causes blistering and peeling; the bake is limited by moisture-sensitive devices.
- Masking: plugs, tapes and fixtures seal the no-go zones; poor seating lets coating seep, stripping too early strings, too late leaves adhesive — de-masking is usually done while the film is semi-cured.
- Application: spraying is the volume mainline, with viscosity and atomization controlling thickness; dipping is uniform across the board, brushing is only for touch-up and rework. Board edges, steps and component bases thin out from surface tension and often need a second pass.
- Curing: air, heat, UV or moisture cure depending on the system; UV cure cannot reach shadowed areas, so a secondary moisture or heat cure is mandatory, otherwise the film is only "nominally cured"; heat cure must control the ramp to avoid solvent escape and blistering.

Order is constrained too: coating goes after all soldering, cleaning and ICT (test points must stay accessible) and before final assembly and potting; a coated board never goes through a full reflow again — the film has limited heat resistance, and a second reflow blisters, discolors or even chars it.

#### Film thickness, coverage, inspection and defect criteria
Film thickness is a gate metric, and more is not better. The industry order is tens of micrometers (this card uses 25–75 μm as an illustration; the product specification governs): too thin cannot seal pinholes and edges, too thick raises thermal-cycle stress, cracks easily and adds thermal resistance. A passing flat area does not mean the component bases and board edges pass.

Inspection has three layers: coverage (UV tracer lamp plus visual check for misses, bubbles, craters), thickness (gauge or a coupon travelling with the board, sampled at measurement points), and performance (adhesion, insulation resistance and dielectric withstand). List the blind spots and confirm each: board edges, connector bases, device sides and undersides, around thermal surfaces, around screw holes.

Defects fall into four classes: coverage (pinholes, bubbles, craters, misses, thin edges — mostly from surface contamination or spray parameters), adhesion and cure (peeling, delamination, cracking — mostly from under-cure, moisture under the film or thermal-cycle stress), masking (coating in no-go zones and adhesive residue, the former an electrical failure), and process contamination (silicone migration, stripper residue, tape adhesive transfer).

Criteria reduce to measurable items: thickness below the lower limit, adhesion below grade, insulation resistance or appearance failing after damp heat / thermal cycling / salt fog, film found in no-go zones. Two field chains: leakage in condensation points to pinholes at edges and corners; rising contact resistance after coating points to masking failure ([[field-failure-analysis]]).

#### Rework, stripping and recoating
The film turns "replace one component" into "strip first, rework, then recoat": local stripping (chemical stripper, heat or mechanical scraping, per system) → clean residue → dry → rework soldering → clean again → mask → touch up → cure → re-inspect. Stripper residue must be washed off, adhesion at the overlap must be confirmed, the number of rework cycles is capped, and the board re-passes the relevant tests ([[yield-rework]]).

#### Design fit and common combinations
Manufacturability is fixed at layout and structure stage: the no-go list (connector contact faces, test points, thermal surfaces and thermal interfaces, screw holes and press-fit holes) goes into the drawing and the coating specification; geometry must leave the spray gun a path — the lee side and undersides of tall components are easy to miss, and sharp edges thin the film; surfaces must be compatible — solder mask is not a protective layer, and its surface energy and cleanliness directly affect adhesion, while PCB surface finish changes wetting too ([[pcb-fabrication]]); upstream and downstream must line up — press-fit holes must stay coating-free ([[press-fit-and-tht]]), and potting and structural bonding require no silicone contamination ([[connector-technology]]). Cleaning and coating on the same line, masking fixtures at the same revision as the product, and coating scheduled after test and before final assembly are the three rules that land it.

#### When not to use it
Sealed housings with a benign environment where structural protection already suffices (coating is cost redundancy); boards needing frequent rework (the film makes rework harder — chemical stripping or local heating); boards whose test points must stay accessible long term (ICT is unreachable after coating); cases where heat is sunk straight through the board surface (the film is extra thermal resistance, and thermal interfaces must be masked); this card covers the "surface protective film" step.

#### Boundary: what this card covers
This card covers only the coating step: coating systems, process chain and window, film thickness and inspection, defects and failure criteria, rework and design fit. Corrosion mechanisms and the division of the three protection layers belong to [[corrosion-protection]]; connector plating and sealing to [[connector-technology]]; cleaning and flux residue to [[smt-assembly]], PCB surface finish to [[pcb-fabrication]]; test points to [[ict-testing]]; rework and yield to [[yield-rework]]; reliability test criteria to [[reliability-testing]]; field failure tracing to [[field-failure-analysis]]; manufacturing ESD control to [[esd-manufacturing-control]]; the order of the whole manufacturing chain to [[pcba-flow]].
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Conformal coating: a translucent film over the PCBA against moisture, salt fog and mold; film thickness and masking no-go zones flagged — connector faces and test points must be masked">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Conformal coating: a "moisture garment" for the PCBA</text>
  <rect x="60" y="46" width="280" height="58" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="66" y="52" width="268" height="46" rx="5" fill="var(--surface)" stroke="var(--brand)" stroke-dasharray="5 3"/>
  <text x="200" y="70" font-size="12" fill="var(--text-2)" text-anchor="middle">Coating film (translucent · tens of micrometers)</text>
  <text x="200" y="88" font-size="12" fill="var(--text-2)" text-anchor="middle">moisture · salt fog · mold</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="100" y="112" width="90" height="30" rx="5" fill="var(--surface)" stroke="var(--orange)"/>
    <text font-size="12" x="145" y="131" text-anchor="middle">connector contact</text>
    <rect x="210" y="112" width="90" height="30" rx="5" fill="var(--surface)" stroke="var(--orange)"/>
    <text font-size="12" x="255" y="117" text-anchor="middle">test points / contacts</text>
  </g>
  <text x="200" y="158" font-size="12" fill="var(--text-2)" text-anchor="middle">no-go zones must be masked: mis-coating = contact failure</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="168" width="160" height="30" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="155.1" y="187" text-anchor="middle">thickness: thin under-protects · thick stresses</text>
    <rect x="206" y="168" width="160" height="30" rx="6" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="284.5" y="173" text-anchor="middle">weak spots: edges · part undersides</text>
  </g>
  <text x="254.1" y="214" font-size="12" fill="var(--text-2)" text-anchor="middle">by environment: acrylic reworkable · polyurethane tough · silicone wide-range</text>
</svg>
```

### 一句话
A tens-of-micrometer translucent film defends against moisture, salt fog and mold — film thickness and the masking no-go zones are the two keys, and coating a connector or test point by mistake means electrical failure.
### 使用场景
**什么时候用**
- Protection planning for controllers in harsh environments (humidity cycling, salt fog, condensation)
- Countermeasures for "leakage malfunctions" and "corrosion failures"
- Setting film-thickness and masking specifications for the coating process
- Coating system selection (acrylic, polyurethane, silicone, epoxy, parylene)
- Root-cause and rework judgement for pinholes, bubbles, craters and peeling

**什么时候不用**
- Sealed enclosures with benign environments (cost redundancy)
- High-frequency rework boards (the film slows rework)
- Boards whose test points must stay accessible (ICT unreachable after coating)
- Cases where heat is sunk straight through the board surface (the film is extra thermal resistance)
### 主线位置
当前: 2
标题: Electronics manufacturing chain: bare board to delivery
说明: Coating follows soldering, adding a protective layer to the board surface

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **Coating versus potting**：coating is a "surface film" (tens of micrometers, reworkable), potting is "full embedment" (millimeters, not reworkable) — protection level and repairability trade off.
- vs **Coating versus masking**：coating "adds the film", masking "keeps it off where it must not go" — two halves of one step, and masking errors usually cost more than misses.
- vs **Moisture versus condensation**：moisture guards "ambient humidity", condensation guards "water forming on the board after temperature swings" — condensation is the harsher vehicle scenario and the film is the main defense.
- vs **Coating versus solder mask**：the solder mask is a permanent insulating layer formed during PCB fabrication, conformal coating is a protective film added after assembly — one is "part of the board", the other is "protection added by a process".
### 选择题
After coating, a controller shows "higher connector contact resistance and occasional communication drops". The likeliest cause?
- A. Slightly thick film causing overall stress
- B. Masking failure — the connector contact face was mis-coated; the film blocks electrical contact and is hard to strip cleanly
- C. Curing temperature too high
- D. A coating-lot issue
答案: B
解析: "Higher contact resistance" points straight at a covered contact face — masking failure is the classic electrical failure of coating; film on contact faces is nearly impossible to remove cleanly, so error-proofing centers on masking fixtures.

### 接下来学什么
- [[corrosion-protection]] —— the corrosion mechanisms the film must block
- [[field-failure-analysis]] —— tracing coating defects from the field
- [[esd-manufacturing-control]] —— another environment-class manufacturing control
- [[connector-technology]] —— the contact interface inside the masking no-go zones
- [[yield-rework]] —— rework limits and flow after coating
- [[reliability-testing]] —— test verification of coating reliability
- [[pcba-flow]] —— where coating sits in the manufacturing chain
### 来源
- Conformal coating process textbook (name reference)
- IPC coating-related standards (name reference)
