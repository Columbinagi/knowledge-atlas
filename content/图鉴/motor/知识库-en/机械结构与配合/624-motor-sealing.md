## 624. Motor Sealing

- id: `motor-sealing`
- 主题: `t6`

### 你可能会说

> What are the lines of defence behind "waterproof"? Why is water in the bearing so fatal?

### 是什么
Motor sealing is three lines of defence: the shaft extension (lip seal / slinger), the spigot and end face (O-ring or sealant), and the terminal box (cable gland) — and the most dangerous end point of water ingress is the bearing cavity, where grease emulsifying turns a lubrication problem into a bearing write-off. It is laid out as three lines rather than one because water and moisture have three independent routes into the machine: crawling along the rotating shaft, seeping through the joint between end shield and frame, and running down the cable into the terminal box; seal only two and the third can still flood the bearing cavity.

### 别名
Protective sealing、Shaft and static seals、Waterproof structure、Seal arrangement

### 正文分点

#### What each line of defence does
The shaft extension is the only "moving" interface on the machine, so it needs a dynamic seal. A lip seal (rotary shaft lip seal) clamps onto the shaft through its garter spring, with a typical radial interference of 0.2–0.5 mm, and that contact band is what keeps water out; dimensions and tolerances follow GB/T 13871.1-2022 Sealing Elements — Elastomer Rotary Shaft Lip Seals — Part 1: Dimensions and Tolerances, which is identical to ISO 6194-1:2007. A slinger is a disc turning with the shaft that throws climbing water back out by centrifugal force — non-contact, no wear, preferred for large shafts or high speed. The spigot is the cylindrical fit where the end shield's outer diameter enters the frame bore; it is a static seal: an O-ring sits in a groove on the end shield OD and seals the joint by compression; O-ring sizes follow GB/T 3452.1-2005 Fluid Power — O-Rings — Part 1: Inside Diameters, Cross-Sections, Tolerances and Designation, and grooves follow GB/T 3452.3-2005 Fluid Power — O-Rings — Housing Dimensions. The terminal box is the cable entry: a gland clamps the cable sheath and a lid gasket seals the box — and that is where water usually gets in, not at the shaft seal.

#### Where the water goes: climbing and breathing
The rotating shaft drags a liquid film around itself, and water climbs along it by capillary action and surface tension; after shut-down the machine cools, creates a negative pressure and sucks moisture back through the gaps (the breathing effect). So a seal has to stop two kinds of water: spray from outside, and moisture drawn in while the machine cools. Once water passes the lip it runs down the end-shield cavity to the lowest point — the bearing cavity. Grease emulsifies, the oil film loses its load capacity, and within hundreds of hours to a few weeks the bearing shows pitting and spalling while noise and temperature climb together. Vertical mounting is worse: in V3 (shaft up) the lip faces the sky, water collects outside the lip and cannot drain — that is why vertical machines need a rain hood or water deflector on the upper end (orientation in [[horizontal-vs-vertical-mounting|Horizontal vs Vertical Mounting]]). The second route is the spigot joint: a missing or twisted O-ring, or a burr that cuts it, lets water seep straight to the bearing cavity and the winding ends.

#### Dimensional chain: seal seat and shaft, O-ring and groove
Lip-seal life is set by four interface quantities: shaft tolerance h11, housing bore H8 (typical fits, varying with maker), shaft surface Ra 0.2–0.8 μm, and shaft-to-bore coaxiality ≤ φ0.2 mm; shaft-extension runout ≤ 0.05 mm is a common acceptance line — exceed it and the lip wears on one side. Shaft hardness is typically ≥ 30 HRC, and 45–60 HRC is recommended in dusty environments. Spiral grinding marks on the shaft are a hidden trap: the lay direction pumps oil or water to one side, so the grinding direction must match the lip's return direction — otherwise you have fitted a tiny pump on the shaft. Speed limit comes from lip surface speed: nitrile (NBR) lip seals typically ≤ 12 m/s, fluoroelastomer (FKM) ≤ 20 m/s; beyond that lip temperature rises steeply and life collapses. On the O-ring side three numbers matter: 20%–30% compression, groove surface Ra ≤ 1.6 μm, and groove width about 1.1–1.2 times the O-ring cross-section; groove depth and width must be looked up in the standard or maker's catalogue, never filed by hand on site.

#### Selection trade-offs
Contact lip seal versus non-contact labyrinth or slinger: the former gives zero visible leakage at the cost of friction heat, a surface-speed limit and lip wear; the latter is nearly maintenance-free and wear-free but has a clearance — it stops water, not a pressure difference or dust. The rule of thumb: large shaft, high speed, hard to service → slinger plus labyrinth; low speed, strict leak-tightness, easy access → lip seal. Static sealing is the same story: an O-ring is removable and reusable but demands correct groove size and compression; sealant is cheap and fills irregular gaps but is not removable, its bead depends on the fitter, and it must be cleaned and re-applied after opening. There is also a hard conflict: higher IP means tighter sealing means worse heat rejection — taking a machine from IP55 to IP66 usually means derating or switching to water cooling (tiers in [[ip-ingress-protection|IP Ingress Protection]], circuits in [[ic-cooling-codes|IC Cooling Codes]]).

#### Assembly sequence and process traps
Before pressing a lip seal, grease the lip, chamfer the shaft end and wrap it in film or tape so the lip is not flipped by a keyway, thread or burr; press with a sleeve on the outer ring only, never through the lip; the lip must face the sealed medium — fitted backwards it works like a one-way valve. Before fitting an O-ring, deburr the groove, grease it and refuse any twist or over-stretch; tighten end-shield bolts diagonally in stages to the specified torque, never in one pass. For the terminal-box gland, thread the cable first, then tighten to the catalogue torque (M20 typically 2.5–3.5 N·m, varying with maker), and leave a downward drip loop before the cable enters the box, so water drips off instead of running into it. Sealant faces must be degreased and dry, the bead continuous and closed, never broken around bolt holes. After assembly, run an air-tightness or water-pressure check to the in-house procedure instead of waiting for the first site wash-down.

#### Failure criteria and site checks
Check electricity first: after wash-down or rain, let the machine stand 24 h and measure with a 500 V insulation tester for 1 min — below 1 MΩ is damp, below 0.5 MΩ must be stopped and dried (same criteria as the IP card). Then the grease: when it turns from translucent to milky and its penetration softens markedly, a water content above 0.5% is treated as water ingress (typical threshold, varying with grease type); bearing temperature 10 K above its historical value at the same duty, or crossing a 95 °C alarm, is the common sign of both water ingress and grease starvation. Then the parts: a polished lip, a slack spring or axial scratches on the lip mean a rough shaft or hard particles; an O-ring that stays flattened after removal (compression set >25%, measured to GB/T 7759.1-2015 Rubber, Vulcanized or Thermoplastic — Determination of Compression Set — Part 1: At Ambient or Elevated Temperatures) is aged; a cable that can be pulled more than 1 mm at the gland is not clamped. Check static before dynamic: terminal-box gland and spigot O-ring first, lip seal last — if the lip is intact, the water probably came through another door (failure chain in [[bearing-failure-analysis|Bearing Failure Analysis]]).

Boundary: this card covers where seals sit, where water goes, how to choose and how to judge; IP grading and test methods belong to [[ip-ingress-protection]], bearing failure mechanisms to [[bearing-failure-analysis]], rubber materials and moulding to t7, and spigot fits to [[spigot-fit-frame-end-bell|Spigot Fit]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Longitudinal section (schematic) of the shaft-extension end: water climbs the shaft toward the bearing cavity while the lip seal, spigot O-ring and terminal-box gland block the three routes">
  <defs>
    <pattern id="pShaft" patternUnits="userSpaceOnUse" width="8" height="8">
      <rect width="8" height="8" fill="var(--surface)"/>
      <path d="M0 8 L8 0" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="pShield" patternUnits="userSpaceOnUse" width="7" height="7">
      <rect width="7" height="7" fill="var(--surface)"/>
      <path d="M0 0 L7 7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="pFrame" patternUnits="userSpaceOnUse" width="11" height="11">
      <rect width="11" height="11" fill="var(--surface)"/>
      <path d="M0 0 L11 11" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="pBear" patternUnits="userSpaceOnUse" width="4" height="4">
      <rect width="4" height="4" fill="var(--surface)"/>
      <path d="M0 4 L4 0" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="36" y="106" width="304" height="28" fill="url(#pShaft)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="224" y="44" width="76" height="54" fill="url(#pShield)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="224" y="142" width="76" height="54" fill="url(#pShield)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="300" y="30" width="68" height="68" fill="url(#pFrame)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="300" y="142" width="68" height="68" fill="url(#pFrame)" stroke="var(--text-2)" stroke-width="1.6"/>
    <line x1="300" y1="44" x2="300" y2="98" stroke="var(--text-2)" stroke-width="2.4"/>
    <line x1="300" y1="142" x2="300" y2="196" stroke="var(--text-2)" stroke-width="2.4"/>

    <rect x="270" y="98" width="18" height="8" fill="none" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="2 2"/>
    <rect x="270" y="134" width="18" height="8" fill="none" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="2 2"/>
    <rect x="248" y="98" width="22" height="8" fill="url(#pBear)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="248" y="134" width="22" height="8" fill="url(#pBear)" stroke="var(--text-2)" stroke-width="1.2"/>

    <rect x="228" y="98" width="16" height="8" fill="var(--orange)"/>
    <rect x="228" y="134" width="16" height="8" fill="var(--orange)"/>
    <rect x="212" y="92" width="12" height="14" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="212" y="134" width="12" height="14" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1.2"/>

    <rect x="288" y="92" width="9" height="6" fill="var(--orange)"/>
    <rect x="288" y="142" width="9" height="6" fill="var(--orange)"/>

    <rect x="306" y="8" width="50" height="26" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="356" y="14" width="9" height="14" fill="var(--orange)"/>
    <line x1="365" y1="21" x2="386" y2="21" stroke="var(--gray-4)" stroke-width="3"/>

    <line x1="16" y1="120" x2="386" y2="120" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="12 3 2 3"/>

    <path d="M16 104 L206 104" fill="none" stroke="var(--orange)" stroke-width="1.3" stroke-dasharray="5 4"/>
    <path d="M210 104 l-9 -4 v8 z" fill="var(--orange)"/>

    <line x1="252" y1="20" x2="358" y2="21" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="296" y1="42" x2="292" y2="94" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="208" y1="52" x2="282" y2="102" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="100" y1="68" x2="120" y2="101" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="100" y1="166" x2="210" y2="147" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="100" y1="188" x2="230" y2="147" stroke="var(--gray-4)" stroke-width="1"/>

    <text x="140" y="16" fill="var(--text)">Terminal gland</text>
    <text x="212" y="40" fill="var(--text)">Spigot O-ring</text>
    <text x="120" y="46" fill="var(--text)">Bearing cavity</text>
    <text x="14" y="62" fill="var(--text)">Water (dashed)</text>
    <text x="48" y="170" fill="var(--text)">Slinger</text>
    <text x="48" y="194" fill="var(--text)">Lip seal</text>

    <text x="200" y="218" text-anchor="middle" fill="var(--text-2)">Section: water climbs the shaft, stopped by seal and O-ring</text>
  </g>
</svg>
```

### 一句话
Three seal doors in series, and the lip seal is the last one before the bearing cavity.

### 使用场景
**什么时候用**
- Reviewing sealing for humid, wash-down or outdoor duty
- Tracing a grease-emulsification bearing failure back to the three lines
- Planning seal replacement in the maintenance cycle

**什么时候不用**
- IP tier claims — the IP card
- Vertical-versus-horizontal layout — the mounting orientation card
- Rubber materials and moulding — the materials and processes volume

### 主线位置
当前: 3
标题: 拆解部件
说明: The execution layer of protection: where the three seals sit and where water enters

1. Know the three —— shaft, spigot face and terminal box
2. Follow the water —— climbs the shaft, ends in the bearing cavity
3. Choose the part —— speed, temperature, medium
4. Judge the failure —— damp, dripping, emulsified, polished

### 容易混淆
- vs **IP rating**：IP is the report card of enclosure capability; sealing is the actual handwriting on it — target versus implementation.
- vs **Shaft seal and static seal**：the lip seal is dynamic (speed-limited); the spigot O-ring is static — different selection logic.
- vs **Seal failure and bearing failure**：seal failure is the cause, bearing scrap is usually the effect — check the doors before changing the bearing.

### 选择题
A wash-down duty motor keeps emulsifying grease in the bearing cavity while the lip seal is intact. What should be checked first?
- A. Terminal-box gland clamping and spigot O-ring condition
- B. Change the bearing type
- C. Raise the winding insulation class
- D. Change the grease brand
答案: A
解析: With the lip intact, the other entries are the terminal box and the static joints — a loose gland or an aged O-ring are common entry points; a new bearing only treats the symptom.

### 接下来学什么
- [[ip-ingress-protection]] —— the tier the defence must reach
- [[bearing-failure-analysis]] —— what water leaves inside a bearing

### 来源
- GB/T 4208-2017 Degrees of Protection Provided by Enclosures (IP Code), Standardization Administration of China, 2017 (water-test tiers and their relation to sealing locations)
- IEC 60529:1989+AMD1:1999+AMD2:2013 Degrees of Protection Provided by Enclosures (IP Code), International Electrotechnical Commission, 2013
- GB/T 13871.1-2022 Sealing Elements — Elastomer Rotary Shaft Lip Seals — Part 1: Dimensions and Tolerances, State Administration for Market Regulation / Standardization Administration of China, 2022 (identical to ISO 6194-1:2007)
- GB/T 3452.1-2005 Fluid Power — O-Rings — Part 1: Inside Diameters, Cross-Sections, Tolerances and Designation, General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2005
- GB/T 3452.3-2005 Fluid Power — O-Rings — Housing Dimensions, General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2005
- GB/T 7759.1-2015 Rubber, Vulcanized or Thermoplastic — Determination of Compression Set — Part 1: At Ambient or Elevated Temperatures, General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015
