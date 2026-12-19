## 526. Magnet Retention Methods

- id: `magnet-retention-methods`
- 主题: `t5`

### 你可能会说

> Once the magnet is on, what holds it? Bonding, binding, sleeves — which method for which duty?

### 是什么
Four mainstream magnet fixing methods: bonding (surface-first), binding tape, metal sleeves, and slot embedding (interior's natural fix) — chosen across three dimensions: centrifugal force from speed, temperature, and maintainability.

### 别名
Magnet fastening、Magnet mounting、Bonding/binding/sleeving、Magnet retention

### 正文分点
#### Portraits of the four
Bonding: structural adhesive fixes magnets straight to the core — the surface topology's first pick; simple with no added gap, but leaning on adhesive heat and aging, usually with slot shoulders against shear slip. Binding: glass or carbon fiber tape hoops the ring tight — reliable at speed but occupying radial space. Sleeve: a thin metal or alloy shell pressed over the magnets — strongest, at the price of gap space and eddy loss. Slot embedding: interior magnets caged by the core, naturally fixed — a dab of adhesive only against axial walk.

#### Three criteria
Speed: centrifugal acceleration a = ω²r grows with the square of speed — a φ200 mm rotor at 15000 r/min sees a ≈ 25000 g and about 157 m/s at the rim (computed); at that magnitude adhesive alone is out of the running. Temperature: adhesive strength and modulus fade when hot, with long-term service commonly 120–180 ℃ (typical, varying by adhesive); sleeves and embedding are insensitive, but a metal sleeve expands with heat and eats part of the interference. Maintainability: bonded and bound rotors are effectively one-shot; embedded magnets can be replaced, while a sleeve must come off as a whole ring. Weight the three by duty — no single winner.

#### Three fixing accounts
Bonding: a 30 mm × 10 mm magnet of about 6.75 g needs roughly 1.7 kN of centripetal restraint at r=100 mm and 15000 r/min (the arithmetic is in [[interior-pm-rotor-structure|Interior PM Rotor Structure]]); over a 300 mm² bond area the mean shear stress is ≈ 1.7 kN ÷ 300 mm² ≈ 5.7 MPa. Structural adhesives commonly show 15–30 MPa lap-shear strength (typical, varying by supplier and cure), a static factor of 3–5; but peel, creep and thermal knock-down apply, so engineering practice takes 2–3 — the arithmetic reason bonding holds only low-to-mid speed.
Sleeve: the sleeve must supply a radial contact pressure p ≈ 5.7 MPa; hoop stress in a thin wall σ ≈ p·r/t, so at r=100 mm a 1 mm wall carries about 567 MPa and a 2 mm wall about 283 MPa. Carbon-fibre hoop allowables sit at the 1300–1500 MPa level (typical, then knocked down by a 1.5 safety factor), metal (titanium) sleeves yield at the 800–900 MPa level — hence the typical 1–3 mm sleeve wall (varying with rotor diameter, speed and material).
Binding: fibre tape supplies the same contact pressure through winding pretension, with a typical 1–3 mm layer; it fails by broken filaments and then a whole-ring collapse, without the yield warning a metal sleeve gives — so the broken-filament criterion must be strict.

#### Interference and tolerances
Carbon-fibre sleeves on magnets commonly run 0.1–0.3 mm interference (typical for a φ100 mm class rotor, varying with diameter and material); metal sleeves use an H7/u6 class interference fit, whose code and limit deviations are looked up in GB/T 1800.1-2020's ISO system rather than hand-written as "0.1 mm interference". Too little interference: the sleeve creeps on the magnet, fretting wear starts and the balancing state drifts. Too much: hoop stress in the sleeve or compressive stress in the magnet exceeds limits and can crack the magnet. Axial location is a separate account: end plates with screws or retaining rings clamp the magnets axially, and bonded designs usually add slot shoulders against circumferential slip.

#### Temperature and thermal expansion
The adhesive's weak point is temperature: long-term service commonly 120–180 ℃ (typical), and near or above the glass transition the modulus drops, creep accelerates, and thermal cycling plus moisture speed aging — a bonded design must compute magnet temperature, not just room-temperature shear strength. The sleeve's weak point is thermal expansion: aluminium expands at about 23×10⁻⁶/K and steel at about 11×10⁻⁶/K (typical material values), so a hot metal sleeve "relaxes" and the cold interference must be re-checked at the maximum working temperature; a carbon-fibre sleeve expands very little along the fibre and is temperature-insensitive, but conducts heat poorly, making rotor heat harder to remove. Magnet temperature limits and the machine's temperature-rise basis follow the limit system of GB/T 755-2025; if the adhesive layer also provides insulation, its thermal class is expressed by GB/T 11021-2014's class system (the structural adhesive's long-term service temperature still comes from the supplier's TDS).

#### Assembly cautions
Bonding surfaces are sensitive to cleanliness and roughness — one oily fingerprint plants a future delamination; bond-line thickness commonly 0.05–0.2 mm (typical process value), too thin starves the joint and too thick lowers shear strength. Binding tension and cure decide hoop force, and insufficient tension equals no binding at all; sleeve press fits control interference — too little lets it creep, too much cracks magnets. Details in topic 7 assembly. After assembly comes dynamic balancing (see [[rotor-balancing|Rotor Balancing]]); sleeve or binding eccentricity turns straight into vibration, so check coaxiality before balancing.

#### Common variants (typology)
Four radial methods and three axial ones, usually combined in practice:
- Bonding + slot shoulders: the baseline for low-to-mid-speed surface designs; magnets sit in milled shallow slots, shoulders block circumferential slip and the adhesive carries only the radial load.
- Bonding + fibre binding: the most common mid-to-high-speed surface design; adhesive locates, binding carries centrifugal force — two layers of insurance.
- Bonding + metal or carbon-fibre sleeve: high-speed surface designs, the sleeve hoops the whole ring for the highest strength; metal sleeves bring eddy loss and carbon-fibre sleeves conduct heat poorly.
- Slot embedding + dabbing/potting: interior magnets are held naturally; adhesive only stops axial walk, and potting adds heat paths and damping.
Axial fixing: end plates with screws (reliable, removable), retaining rings/circlips (compact, non-removable), dabbing/potting (fewest parts, hardest to rework).
The selection order is "topology first, radial second, axial third": topology (surface/interior) bounds the option set, the radial method sets the speed ceiling, and the axial method sets maintainability.

#### Failure shapes
Bond failure → magnet walks axially or circumferentially → abnormal gap → stator strike; binding rupture → magnet scatter (catastrophic); sleeve creep → eccentric vibration. Field criteria: on teardown, look for scribe lines offset from their original position, discoloured or charred adhesive, broken or whitened filaments, and relative-displacement wear marks between sleeve and magnet; on the running machine, listen for low-speed rattle, watch back-EMF fluctuation and rising vibration velocity r.m.s. (judged by GB/T 10068-2020, limits per the standard text). Any broken filament or through-crack in a sleeve means scrap — no local repair. These chains live in [[rotor-failure-modes|Rotor Failure Modes]] — choosing a fixing method is essentially buying insurance against them.

#### How to use the standards
- GB/T 7124-2008 Adhesives — Determination of tensile lap-shear strength of rigid-to-rigid bonded assemblies covers the test method for bond shear strength: use it to accept an adhesive, but it tests a standard specimen, not the in-rotor bond (surface prep, bond-line thickness and cure all take their cut).
- GB/T 1800.1-2020 Geometrical product specifications (GPS) — Linear size tolerances ISO code system — Part 1: Basis of tolerances, deviations and fits covers interference-fit codes and limit deviations: sleeve-to-magnet and core-to-shaft fits are all expressed with it.
- GB/T 755-2025 Rotating electrical machines — Rating and performance covers temperature rise and rating: the temperature ceilings for adhesive and magnets end up in the machine's temperature-rise limits.
- GB/T 10068-2020 Mechanical vibration of machines with shaft centre heights of 56 mm and above — measurement, evaluation and limits covers vibration evaluation: sleeve creep and magnet eccentricity are judged by it.
- GB/T 11021-2014 Electrical insulation — Thermal classification covers insulation thermal classes: use its language only when the adhesive layer also insulates.
Five standards, five jobs: material strength → 7124, fits → 1800.1, temperature → 755 (insulation → 11021), vibration → 10068. None of them tells you "adhesive or sleeve for this rotor" — that comes from the three accounts.

Boundary: this card covers only the trade-offs, the quantitative accounts and the applicable duty of the four retention methods; surface and interior topologies belong to [[surface-pm-rotor-structure]] and [[interior-pm-rotor-structure]], bonding, tension and interference details to t7, failure chains to [[rotor-failure-modes]], balancing to [[rotor-balancing]], and magnet materials plus temperature behaviour to the magnet-physics chain (from 504).

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Local cross-sections of four magnet retention methods: bonding, fibre binding, metal sleeve and slot embedding from left to right; the iron core is hatched, magnets are orange arcs, the bond line is a thin green arc, the binding and sleeve are translucent green and purple, and the embedded magnet keeps assembly clearance on both sides; speed rises to the right">
  <defs>
    <pattern id="h526" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <path d="M20 190 A40 40 0 0 1 100 190 L80 190 A20 20 0 0 0 40 190 Z" fill="url(#h526)" stroke="var(--text-2)" stroke-width="1.4"/>
    <path d="M19.5 190 A40.5 40.5 0 0 1 100.5 190" fill="none" stroke="var(--green)" stroke-width="1.6"/>
    <path d="M13 190 A47 47 0 0 1 107 190 L100 190 A40 40 0 0 0 20 190 Z" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1"/>
    <line x1="60" y1="198" x2="60" y2="150" stroke="var(--gray-4)" stroke-width="1"/>

    <path d="M110 190 A40 40 0 0 1 190 190 L170 190 A20 20 0 0 0 130 190 Z" fill="url(#h526)" stroke="var(--text-2)" stroke-width="1.4"/>
    <path d="M103 190 A47 47 0 0 1 197 190 L190 190 A40 40 0 0 0 110 190 Z" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1"/>
    <path d="M97 190 A53 53 0 0 1 203 190 L197 190 A47 47 0 0 0 103 190 Z" fill="var(--green)" fill-opacity=".4" stroke="var(--green)" stroke-width="1.2"/>
    <line x1="150" y1="198" x2="150" y2="140" stroke="var(--gray-4)" stroke-width="1"/>

    <path d="M200 190 A40 40 0 0 1 280 190 L260 190 A20 20 0 0 0 220 190 Z" fill="url(#h526)" stroke="var(--text-2)" stroke-width="1.4"/>
    <path d="M193 190 A47 47 0 0 1 287 190 L280 190 A40 40 0 0 0 200 190 Z" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1"/>
    <path d="M186 190 A54 54 0 0 1 294 190 L287 190 A47 47 0 0 0 193 190 Z" fill="var(--purple)" fill-opacity=".35" stroke="var(--purple)" stroke-width="1.2"/>
    <line x1="240" y1="198" x2="240" y2="139" stroke="var(--gray-4)" stroke-width="1"/>

    <path d="M285 190 A45 45 0 0 1 375 190 L350 190 A20 20 0 0 0 310 190 Z" fill="url(#h526)" stroke="var(--text-2)" stroke-width="1.4"/>
    <path d="M287 190 A43 43 0 0 1 373 190 L362 190 A32 32 0 0 0 298 190 Z" fill="var(--surface)"/>
    <path d="M289 190 A41 41 0 0 1 371 190 L364 190 A34 34 0 0 0 296 190 Z" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1"/>
    <path d="M285 190 A45 45 0 0 1 375 190 L373 190 A43 43 0 0 0 287 190 Z" fill="url(#h526)" stroke="var(--text-2)" stroke-width="1.2"/>
    <line x1="330" y1="198" x2="330" y2="152" stroke="var(--gray-4)" stroke-width="1"/>

    <text x="60" y="205" text-anchor="middle" fill="var(--text)">Bonded</text>
    <text x="150" y="205" text-anchor="middle" fill="var(--text)">Binding</text>
    <text x="240" y="205" text-anchor="middle" fill="var(--text)">Sleeve</text>
    <text x="330" y="205" text-anchor="middle" fill="var(--text)">Embedded</text>
    <text x="196" y="220" font-size="12" text-anchor="middle" fill="var(--text-3)">Local cross-section: speed rises to the right, force ∝ n²</text>
  </g>
</svg>
```

### 一句话
Glue, binding and sleeve escalate with speed; embedded magnets are held by iron.

### 使用场景
**什么时候用**
- Fixing the retention scheme alongside topology selection
- Pricing and risk-assessing fixing structures for high-speed proposals
- Tracing magnet-walk failures back to the scheme choice

**什么时候不用**
- Magnet material and grade — the magnet physics chain
- Adhesive and binding process details — the materials topic
- Topology comparison itself — the 500 overview

### 主线位置
当前: 3
标题: 拆解部件
说明: The bridge from topology to reliability: fixing decides high-speed life or death

1. Name the four —— bonding, binding, sleeve, embedding
2. Keep the criteria —— speed squared, temperature insensitivity, maintainability
3. Know the pits —— cleanliness, tension, interference fit
4. Link the failure chain —— fixing failure is where walk and strike begin

### 容易混淆
- vs **Rotor topology**：topology (surface/interior) bounds the fixing options; the method is the concrete choice beneath — topology first, method second.
- vs **Sleeve vs binding**：a sleeve is a metal shell (strong, gap-costly, eddy-prone); binding is fiber tape (light but limited) — different speed regimes.
- vs **Dab vs structural adhesive**：interior dabbing only stops axial walk; surface structural adhesive carries all shear — utterly different duties.

### 选择题
A 15000 r/min surface-mounted drive prototype uses structural adhesive alone — no binding, no sleeve. The biggest risk?
- A. Magnet demagnetization
- B. Bond failure and magnet scatter under high-speed centrifugal load
- C. Excessive cost
- D. Poor back-EMF waveform
答案: B
解析: Centrifugal acceleration grows with the square of speed, making adhesive alone unreliable at that magnitude — binding or a sleeve is mandatory; demag and waveform are unrelated to fixing.

### 接下来学什么
- [[rotor-balancing]] —— balancing after the magnets are on
- [[rotor-failure-modes]] —— where fixing failure sits in the accident chain

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure of PM synchronous motors): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 7124-2008《胶粘剂 拉伸剪切强度的测定(刚性材料对刚性材料)》Adhesives — Determination of tensile lap-shear strength of rigid-to-rigid bonded assemblies: AQSIQ/SAC, 2008 (issued 2008-06-04, effective 2008-12-01, replaces GB/T 7124-1986; test method for lap-shear strength of adhesive bonds)
- GB/T 1800.1-2020《产品几何技术规范(GPS) 线性尺寸公差ISO代号体系 第1部分：公差、偏差和配合的基础》Geometrical product specifications (GPS) — Linear size tolerances ISO code system — Part 1: Basis of tolerances, deviations and fits: SAMR/SAC, 2020 (interference-fit codes and limit deviations)
- GB/T 755-2025《旋转电机 定额与性能》Rotating electrical machines — Rating and performance: SAMR/SAC, 2025 (temperature-rise limits and rating)
- GB/T 10068-2020《轴中心高为 56 mm 及以上电机的机械振动 振动的测量、评定及限值》Mechanical vibration of machines with shaft centre heights of 56 mm and above — measurement, evaluation and limits: SAMR/SAC, 2020 (vibration measurement, evaluation and limits)
- GB/T 11021-2014《电气绝缘 耐热性和表示方法》Electrical insulation — Thermal classification: AQSIQ/SAC, 2014 (insulation thermal-class system)