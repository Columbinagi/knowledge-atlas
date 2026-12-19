## 500. Rotor Overview

- id: `rotor-overview`
- 主题: `t5`

### 你可能会说

> Isn't the rotor just "the thing in the middle that spins"? What does its design actually decide for the whole machine?

### 是什么
The rotor is the rotating part of the machine — the assembly of core, magnets and shaft — holding its own field and turning in step with the stator's rotating field: the rotor's topology decides three big things, flux linkage ψf, salience and the mechanical speed limit; without it the stator would be just a stationary set of coils and no torque could be produced.

### 别名
Rotating member、Rotor assembly colloquially、Rotor stack、Shaft-magnet assembly

### 正文分点
#### What the rotor holds
In a PMSM the rotor carries the field on itself: magnets fixed to the core, spinning with the shaft. The stator's winding makes a rotating field and the magnet-armed rotor is dragged along in synchronism — its whole job is keeping that field accurate and stable, ψf here is the flux linkage the rotor magnet itself creates — plainly, the field the rotor carries with it; its calculation belongs to [[air-gap-flux-and-psi-f|Air-Gap Flux and Flux Linkage]].

#### Three major topologies
Surface-mounted: magnet blocks glued on the bore — simple, low salience, common in servos. Interior: magnets buried in slots — strong, salient, the automotive mainstream. Line-start: magnets with a cage — starts on the grid, for efficient industrial motors. Structures live in [[surface-pm-rotor-structure|Surface PM Rotor Structure]] and [[interior-pm-rotor-structure|Interior PM Rotor Structure]].

#### The three decisions
Performance: magnet quantity and placement set ψf and torque density (physics chain at [[magnet-material-families|Magnet Material Families]]). Speed limit: centrifugal load is carried by the core and fixing — that sets the ceiling. Dynamic quality: salience, cogging, vibration and noise all live on the rotor. The stator lives in its own topic; this one owns the rotor side.

#### The reading route of this topic
First the topologies (500–502), then magnet physics from zero (504–514), then the structure chain (516–530), closing with balancing, line-start and failure (532–538). Every card starts from "what you see when you open it" or "what it decides".

#### What a rotor is made of
A rotor is not one part but six functional layers on a single shaft: the shaft (torque and centring), the core (magnetic skeleton and load path), the magnets (field source), the fixing parts (sleeve, banding, end plates, retaining rings — they alone carry centrifugal load), balance features (weight holes and correction masses) and interface parts (bearing seats, resolver target, fan). The assembly sequence is essentially fixed: shaft → core press (shrink fit or key) → finish-turn the OD → insert magnets → cure → dynamic balance → magnetize → fit bearings and resolver. Two steps cannot be swapped: balance before magnetizing, because a magnetized rotor pulls chips onto the air-gap faces and any later machining is both dangerous and inaccurate; no cutting after magnetizing either, to avoid demagnetization and magnetic debris (a typical process order, it varies by maker). Details per part: the core goes to [[rotor-laminated-core|Rotor Laminated Core]], retention to [[magnet-retention-methods|Magnet Retention Methods]], balancing to [[rotor-balancing|Rotor Balancing]].

#### Key dimensions and numbers
Air gap δ: 0.3–1.0 mm is common for small industrial motors and 0.5–0.8 mm for automotive traction motors (typical values, varying with maker and frame size). A smaller gap means lower reluctance and more torque from the same magnets; the price is that the gap must also absorb assembly eccentricity, bearing clearance and centrifugal growth — use it all up and you get rubbing. Rotor OD D and speed n set the surface speed v=πDn/60: a φ200 mm rotor at 12000 r/min runs at about 126 m/s with a centripetal acceleration around 1.6×10⁴ g (calculated, a=v²/r). At that level the first constraint on a high-speed rotor is often not the magnetic circuit but how the magnets stay attached. Critical speed matters too: the first bending critical is usually kept with 20% or more margin (a common design requirement, per customer specification), otherwise vibration grows as the machine passes through it.

#### Design trade-offs: two routes and their costs
Surface-mounted pushes the hard problem onto the fixing hardware: magnets glued to the core OD give high magnet utilization, a short process chain and good magnet cooling, and Ld≈Lq keeps the control model simple; the cost is that centrifugal load sits entirely on the adhesive layer plus a sleeve or banding, and field-weakening speed range is poor. Interior pushes it onto the punching and the magnetic circuit: magnets buried in slots are held by the core, enabling salience and flux concentration and a wide field-weakening range; the cost is more leakage, thin bridges that must pass a strength check, and a longer process chain. In one line: surface buys simplicity plus magnet efficiency, interior buys strength plus speed range.

#### Failure modes and field criteria
Magnet fly-off and rubbing is the classic high-speed surface failure: the adhesive layer shears or the sleeve loosens, a magnet is thrown out and strikes the stator bore. The symptom is a sudden metallic noise at speed with vibration and current jumping together; on teardown there are magnet fragments in the air gap and circumferential score marks on the stator bore. The criteria are exactly those two — foreign matter in the gap plus bore scoring — backed up by abnormal back-EMF and phase resistance. Imbalance-driven vibration shows mainly at 1× frequency and peaks as the machine passes a critical speed; the whole machine is judged against GB/T 10068-2020 and fails if it exceeds the limit. Demagnetization shows as more current for the same torque, faster temperature rise and a lower open-circuit back-EMF; the industry commonly screens at 5% below the batch's ex-works value (per maker specification), and teardown shows discoloured magnet faces with demagnetization concentrated at the gap-side, hottest region.

#### How to use the standard clauses
Three things about a rotor are actually covered by national standards: temperature rise, vibration and interfaces. The magnet temperature ceiling comes from its grade, and the machine's temperature rise is checked under the rating and temperature-rise clauses of GB/T 755-2025 Rotating electrical machines — Rating and performance; vibration is measured and judged per GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits (limits are graded by frame size and mounting, so take the numbers from the standard text); frame size and shaft extension follow GB/T 4772.1-2025 Rotating electrical machines — Dimension and output rating — Part 1: Frame numbers and flange numbers, and the rotor OD can only take values inside that envelope. Standards fix the acceptance yardstick; they do not choose the topology for you.

#### Common variants (typology)
Beyond the three topologies a rotor can be split along four more axes. Flux path: radial (flux crosses the gap along a radius, the common case) versus tangential flux concentration (two magnets with like poles facing each other, flux gathered in the iron before crossing the gap, so the gap flux density can exceed the magnets' own Br; the cost is more iron and more leakage). Rotor position: inner rotor versus outer rotor (the rotor wraps the stator, used in direct-drive fans and hub motors; high inertia, poor heat removal). Magnet form: monolithic versus segmented (segmentation breaks the eddy-current loops inside the magnet and cuts eddy loss, at the cost of part count and location accuracy). Magnet layers: single versus double (a double V raises the salience ratio and demagnetization withstand, with a more complex punching and narrower bridges). However many variants there are, the same three questions remain: how much flux linkage, how much salience, and at what speed the structure holds together.

Boundary: this card gives only the rotor's job, its parts and the map of the three main topologies; the punching and its holes belong to [[rotor-laminated-core|Rotor Laminated Core]], magnet physics starts at [[magnet-material-families|Magnet Material Families]], surface and interior details belong to [[surface-pm-rotor-structure|Surface PM Rotor Structure]] and [[interior-pm-rotor-structure|Interior PM Rotor Structure]], and balancing and failure to [[rotor-balancing|Rotor Balancing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three rotor cross-sections (cross-section view): surface-mounted magnets on the rotor surface, interior magnets buried in core slots, and line-start magnets with cage bars">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="66" cy="88" r="44" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="66" cy="88" r="40" fill="none" stroke="var(--orange)" stroke-width="9" stroke-dasharray="40 211.3"/>
    <circle cx="66" cy="88" r="40" fill="none" stroke="var(--orange)" stroke-width="9" stroke-dasharray="40 211.3" stroke-dashoffset="-125.7"/>
    <circle cx="66" cy="88" r="40" fill="none" stroke="var(--purple)" stroke-width="9" stroke-dasharray="40 211.3" stroke-dashoffset="-62.8"/>
    <circle cx="66" cy="88" r="40" fill="none" stroke="var(--purple)" stroke-width="9" stroke-dasharray="40 211.3" stroke-dashoffset="-188.5"/>
    <circle cx="66" cy="88" r="26" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="66" cy="88" r="8" fill="var(--gray-4)"/>
    <text x="66" y="158" font-size="13" text-anchor="middle" fill="var(--text-2)">Surface</text>
    <line x1="66" y1="146" x2="66" y2="133" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="66" y="179" font-size="12" text-anchor="middle" fill="var(--text-3)">magnets on bore</text>
    <circle cx="200" cy="88" r="44" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="194" y="60" width="12" height="10" fill="var(--purple)"/>
    <rect x="194" y="106" width="12" height="10" fill="var(--purple)"/>
    <rect x="174" y="83" width="10" height="10" fill="var(--purple)"/>
    <rect x="216" y="83" width="10" height="10" fill="var(--purple)"/>
    <circle cx="200" cy="88" r="26" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="200" cy="88" r="8" fill="var(--gray-4)"/>
    <text x="200" y="158" font-size="13" text-anchor="middle" fill="var(--text-2)">Interior</text>
    <line x1="200" y1="146" x2="200" y2="133" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="179" font-size="12" text-anchor="middle" fill="var(--text-3)">magnets in slots</text>
    <circle cx="334" cy="88" r="44" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <g fill="var(--green)">
      <circle cx="334" cy="50" r="4.5"/>
      <circle cx="367" cy="69" r="4.5"/>
      <circle cx="367" cy="107" r="4.5"/>
      <circle cx="334" cy="126" r="4.5"/>
      <circle cx="301" cy="107" r="4.5"/>
      <circle cx="301" cy="69" r="4.5"/>
    </g>
    <rect x="328" y="62" width="12" height="12" fill="var(--orange)"/>
    <rect x="328" y="102" width="12" height="12" fill="var(--purple)"/>
    <circle cx="334" cy="88" r="26" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="334" cy="88" r="8" fill="var(--gray-4)"/>
    <text x="334" y="158" font-size="13" text-anchor="middle" fill="var(--text-2)">Line-start</text>
    <line x1="334" y1="146" x2="334" y2="133" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="334" y="179" font-size="12" text-anchor="middle" fill="var(--text-3)">magnets + cage</text>
  </g>
</svg>
```

### 一句话
Three layouts: magnets on the bore, buried in slots, or with cage bars.

### 演示注解

Figure note: cross-section view — cross-sections of three rotor build-ups.

### 使用场景
**什么时候用**
- Entering rotor design for the first time and needing the topology map
- Before comparing surface versus interior proposals
- Introducing the rotor's parts and reading order to a team

**什么时候不用**
- Deep detail on one topology — go to its structure card
- Magnet physics itself — start from the material-families card
- Stator questions — the stator and windings topic

### 主线位置
当前: 3
标题: 拆解部件
说明: The rotor topic's map card: know the topologies, set the route, then go deep

1. Know the job —— the rotor holds the field and spins in step
2. Name three topologies —— surface, interior, line-start
3. Keep the three decisions —— ψf, speed ceiling, dynamic quality
4. Follow the route —— topologies, then magnet physics, then structure and failure

### 容易混淆
- vs **Stator**：the stator stands still making the rotating field; the rotor spins, dragged by its magnets — partners with opposite roles.
- vs **Induction rotor (t1)**：the cage rotor's field is induced with slip; the PM rotor carries its own field and runs strictly in synchronism — the field's origin differs fundamentally.
- vs **Armature (colloquial)**：old textbooks call any torque-making part the armature; in shop talk the rotor is simply the spinning member — don't force the old term.

### 选择题
An automotive drive motor demands mechanical reliability at high speed plus high power density. Which topology is the first choice?
- A. Surface-mounted rotor
- B. Interior rotor
- C. A wound-field DC rotor
- D. Any of them freely
答案: B
解析: The interior topology lets the core carry centrifugal load (high speed limit) and its salience adds reluctance torque for density; surface fixing structures struggle at speed, so interior dominates automotive drives.

### 接下来学什么
- [[surface-pm-rotor-structure]] —— the surface topology's structure and fixing
- [[interior-pm-rotor-structure]] —— the automotive mainstream in detail

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
