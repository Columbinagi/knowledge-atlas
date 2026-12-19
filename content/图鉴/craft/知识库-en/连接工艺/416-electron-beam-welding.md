## 416. Electron Beam Welding (EBW)

- id: `electron-beam-welding`
- 主题: `t4`

### 你可能会说

> A thick wall needs a depth-to-width ratio of dozens — vacuum and the electron beam.

### 是什么
Electron Beam Welding melts metal with a high-energy electron beam accelerated in vacuum — depth and energy density at the ceiling of welding; the premium choice for thick precision parts and reactive metals. It carries energy with electrons rather than photons: reflective metals such as copper and aluminum face none of the laser's absorptivity hurdle, but the whole part must enter a vacuum chamber — "vacuum" is both its physical precondition and its big cost item.

### 别名
EB welding、Electron beam welding、Vacuum EB welding

### 正文分点
#### Principle
The gun heats and emits electrons in vacuum, a high-voltage field accelerates them near light speed, and magnetic lenses focus them into an ultra-fine high-energy beam — striking metal, kinetic energy becomes heat instantly, at densities orders above an arc; metal vaporizes into a keyhole (the same mechanism as laser welding), the beam tracks the joint and melt solidifies behind into a deep narrow weld (depth-to-width to dozens-to-one). Vacuum is standard kit: the beam transmits only in vacuum, and vacuum provides top-tier protection (no oxygen or nitrogen). Vacuum + energy density + fine beam = deep penetration, low distortion, high purity.

Vacuum is the beam's physical precondition, not one optional shielding atmosphere: electrons are light and charged, so a collision with an air molecule scatters them, the spot smears and the energy spreads thin — deep penetration never happens. Energy transfer is by impact, not absorption, so copper or aluminum's reflectivity only troubles lasers; the beam moves across the work by deflection coils, with no moving parts and near-instant response.

The energy sum simplifies: beam power is accelerating voltage times beam current, and penetration broadly rises with power and falls with travel speed (a simplified rule, process qualification governs); the vacuum system is two-staged, a harder vacuum on the gun side and a coarser work chamber (typical magnitudes, subject to the machine).

#### What it makes
Thick deep welds and reactive-metal precision: aero-engine turbine disks and impellers, titanium structures, reactor parts, transmission gear assemblies (gears keeping precision after welding), bimetal saw-blade strip welded continuously. Thickness from tenths of a millimeter to hundreds — single-pass depth is the greatest of any welding process (hundred-millimeter class). Quality: vacuum-pure welds, extremely narrow HAZ, distortion small enough that precision parts go straight into service. The price: chamber size and pump-down cap throughput (each part loaded and evacuated for minutes to tens of minutes), extremely dear equipment. "Vacuum bought with quality" is its economic structure.

Product profiles split in two: one is the thick load-bearing part welded through in a single pass (nuclear components, gas-turbine rotors, thick-wall vessels) — no wide groove, no repeated back-gouging; the other is the precision assembly that must not distort (transmission gears and shafts, bimetal engine valves, sealed sensors) — narrow weld, low heat input, straight to assembly. Automotive and electrification uses include e-drive and transmission gear-shaft assemblies, vacuum-tight sensor and power-device packages, copper/aluminum conductive parts and dissimilar transition joints.

Three questions decide whether to use it: is the section so thick that arc welding is uneconomic, is the precision so tight that post-weld machining is unwanted, is the material oxidation-averse or purity-critical — two out of three earns the vacuum chamber's cost.

#### Non-vacuum EB: the compromise variant
To escape the chamber's throughput bind, engineers developed partial-vacuum and atmospheric EB (with shielding shrouds) — trading penetration and protection for tempo. But mainstream high-end work (aerospace, nuclear) keeps full vacuum: there, "weld reliability" outranks tempo by far. Read this trade chain and you see why EB holds the high end and skips the general market.

Compromise comes in three grades: partial vacuum shrinks the chamber to the joint, medium vacuum lowers the vacuum demand for shorter pump-down, atmospheric EB extracts the beam by differential pumping and adds a shielding-gas shroud. The lower the vacuum, the heavier the electron scattering, the larger the spot, the worse the penetration and protection — a monotonic trade-off with no free grade.

#### Process window and key parameters
The window is bounded by linked variables: accelerating voltage (setting electron energy and penetration, typically tens of kilovolts up to over a hundred, typical magnitudes), beam current (power density), travel speed, focus current (focal position relative to the surface), working distance, beam oscillation and vacuum level. Penetration broadly rises with power and falls with speed; but power density matters more than total power — a sharper focus and a smaller spot give deeper penetration and a narrower HAZ, at the cost of fit-up tolerance.

Focus is the most direct shaping handle: with the focus at or slightly below the surface (negative defocus) energy concentrates and penetration peaks, common for thick full-penetration work; raising the focus (positive defocus) enlarges the spot and lowers power density, suiting thin parts and burn-through control. Beam oscillation (circular, sinusoidal and other modes) stirs the pool, steadies the keyhole root and suppresses spiking and porosity, done by magnetic field in milliseconds.

A narrow window is the common trait of high-energy beams: a parameter drift means lack of penetration, or slump, spiking or porosity — so the parameters for one material, one thickness and one joint are locked and recorded, and rechecked when the material batch or surface state changes.

#### Joint, fit-up and tooling
Joints are mostly square-butt: EB pierces in one pass without a groove, and thick plate often pairs straight edges with a locating step (a rebate) that holds alignment and root shape; T, corner and lap joints also weld, but the beam must point at the faying surface. Edge quality sets the gap: burrs, roll-off and waviness on sheared edges make the gap breathe, and a beam escaping through it means lack of fusion or slump — precision parts use milled or ground edges and are clamped tight.

The beam is charged particles, and magnetism is its enemy: residual magnetism in the part or fixture deflects the beam, so parts are demagnetized before welding and fixtures avoid strongly magnetic materials. Vacuum adds hygiene demands: oil, rust, plating and coating outgas in vacuum, slowing pump-down and carrying gas into the pool; low-boiling platings such as zinc and cadmium even evaporate, fouling the vacuum and changing weld composition.

The cycle is four stages — load, evacuate, weld, inspect — and repair means evacuating again; on safety there is one fundamental difference: electrons striking metal generate bremsstrahlung X-rays, so the chamber itself is the shield, with door interlocks and dose monitoring mandatory.

#### Materials and metallurgy
The material range is wide: carbon and low-alloy steels, stainless, titanium and its alloys, nickel superalloys, copper and aluminum, refractory metals and dissimilar combinations — vacuum eliminates oxygen and nitrogen, so reactive metals get high-purity welds without a trailing shield.

Vacuum brings two metallurgical costs. First, low-boiling elements evaporate: zinc-, magnesium- or manganese-bearing materials lose alloying elements from the vacuum pool and the composition deviates — allow composition compensation or avoid the material. Second, cooling is extremely fast: low heat input and a narrow HAZ mean a high cooling rate, so high-carbon-equivalent steels may harden into brittle structures, raising cold-cracking and delayed-cracking risk; counter with preheat, post-weld heat treatment or a lower-carbon-equivalent grade. Dissimilar joints gain from vacuum's oxide-free interface — steel-copper, steel-nickel, titanium-aluminum and similar pairs make transition joints — but the interface still forms intermetallics, so the reaction layer is kept thin and verified by metallography and mechanical tests.

#### Typical defects
Porosity: beam parameter mismatch or gassy material — internal pinholes. Spike defects: an unstable keyhole root, pointed voids at the weld bottom. Lack of fusion: beam offset or insufficient power. Slump: beam too strong, over-melting through. EB inspection is X-ray-led (deep weld internals), and the parameter window is narrower than arc welding — rigorous weld qualification is high-end standard kit.

Three more: cracks — cold cracks in highly restrained joints, high-carbon-equivalent material or thick deep-penetration welds, often appearing some time after welding, controlled by preheat, post-weld heat treatment and delayed inspection; root defects — lack of penetration, root concavity or burn-through beads, invisible from the surface, found only by X-ray or ultrasound; beam offset and mismatch — residual-magnetism deflection or poor aim leaves penetration off the faying surface. Acceptance follows the product's technical conditions and procedure qualification.

Inspection is X-ray-led, with ultrasound added on thick critical parts, helium leak testing on gas-tight parts and metallographic sections for process validation; repair means pumping down again — "getting it right first time" is an economic requirement here.

#### Boundary: what this card does not cover
This card covers vacuum EB welding itself: principle, process window, joint and tooling, materials and metallurgy, defects and inspection. The other high-energy beam in open air belongs to [[laser-welding]]; arc-intensified deep penetration to [[plasma-arc-welding]]; solid-state precision joining without melting to [[diffusion-welding]]; the same beam used for layer-by-layer additive work to [[ebm]]; heat treatment under vacuum to [[vacuum-heat-treatment]]; defect inspection methods and acceptance to [[ndt-overview]] (X-ray in detail at [[radiographic-testing]]).

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="EB welding: the gun's high-energy electron beam strikes the work inside the vacuum chamber, melting a deep narrow weld">
  <rect x="60" y="14" width="280" height="182" rx="6" fill="none" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="7 5"/>
  <rect x="176" y="30" width="48" height="34" rx="4" fill="var(--brand)" opacity="0.85"/>
  <line x1="200" y1="64" x2="200" y2="122" stroke="var(--brand)" stroke-width="2.4"/>
  <rect x="88" y="122" width="224" height="52" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M186 122 L200 172 L214 122 Z" fill="var(--orange)" opacity="0.85"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="238" y="48">Electron gun</text>
    <text font-size="12" x="242" y="102">High-energy beam</text>
    <text font-size="12" x="70" y="34">Vacuum chamber</text>
    <text font-size="12" x="248" y="196">Deep narrow weld</text>
    <text font-size="12" x="10.6" y="221.4">The depth and density ceiling: thick walls, reactive metals</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="256" y1="44" x2="226" y2="56"/>
    <line x1="262" y1="190" x2="220" y2="172"/>
  </g>
</svg>
```

### 一句话
A high-energy electron beam in vacuum drives a deep seam through metal — the penetration ceiling, thick precision parts' choice.

### 使用场景
**什么时候用**
- Aerospace and nuclear thick precision: turbine disks, titanium structures
- Volume precision assemblies: transmission gear welding, saw-blade strip
- Reactive metals (titanium, zirconium) and hard alloys wanting pure welds
- Parts welded once and only finish-machined afterwards: gears, shafts, sealed sensors

**什么时候不用**
- Sites and large structures — the chamber will not take them
- Small batches and one-offs — equipment and vacuum-cycle costs will not pay
- Field repair — arc welding's ground
- Thin-sheet volume work where tempo rules — laser or resistance welding is faster and cheaper
- Zinc/cadmium plating, stubborn oil or high-outgassing materials — vacuum hygiene and element loss are not worth it

### 主线位置
当前: 1
标题: EB welding flow
说明: Pump-down is the gate every part passes

1. Load the chamber —— workpiece in, located and clamped
2. Evacuate —— chamber pumped to working vacuum
3. Aim the beam —— beam on the joint, focused
4. Weld —— the beam tracks the path, melting deep
5. Vent and remove —— backfill, open, X-ray inspect

### 容易混淆
- vs **Laser Welding**：the two beams face off — EB: vacuum, high energy efficiency, deeper single pass; laser: open environment, flexible, no chamber; "precision thick parts go vacuum EB, production lines go laser". The difference is environment, depth and throughput structure.
- vs **TIG (Arc)**：beam vs arc — EB's density runs orders higher, narrow welds, low distortion, hundred-millimeter plate; arc welding flexes cheaply with wide welds. The difference is energy magnitude and application domain.
- vs **Plasma Arc Welding**：both deep-penetrating fusion — plasma welds in gas (flexible); EB's vacuum keyhole digs deeper; plasma is arc intensified, EB is another physical world. The difference is energy source and depth ceiling.
- vs **Diffusion Welding**：both join high-purity parts in vacuum — diffusion welding uses heat and pressure for atomic diffusion, no melting, no weld and no HAZ; EB is fusion welding, with a weld and a narrow HAZ.

### 选择题
EB welding must run in vacuum — what is the biggest process gain this "trouble" buys?
- A. The beam looks better
- B. The beam only transmits stably in vacuum (gas scatters it), and the vacuum gives the pool zero oxidation — high energy density and pure protection in one move
- C. Vacuum makes the equipment cheaper
- D. Vacuum makes the welder safer
答案: B
解析: Vacuum is the beam's physical precondition (air molecules scatter electrons out of focus) and the source of its quality edge (no oxidative contamination) — "transmission need" and "protection gain" merge in vacuum; the chamber is the cost's biggest item (C wrong).

### 接下来学什么
- [[laser-welding]] —— the open-environment high-energy beam: laser welding
- [[diffusion-welding]] —— precision joining's solid-state answer: diffusion welding
- [[radiographic-testing]] —— how to see inside a deep-penetration weld: radiographic testing
- [[ebm]] —— the same electron beam used additively: electron beam melting
