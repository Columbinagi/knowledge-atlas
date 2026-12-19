## 734. Motor Assembly Process

- id: `motor-assembly-process`
- 主题: `t7`

### 你可能会说

> Which hands does a motor pass through from parts to finished machine? And why must the end-bell bolts be tightened diagonally in stages?

### 是什么
Motor assembly is a sequence chain: press the core into the frame → fit the bearings → insert the rotor → seat the end bells on the spigot → tighten diagonally in stages → wiring and marking → final inspection. Order and fitting technique decide fit quality; any misstep lands in the final vibration and noise. Assembly is not piling parts together but cashing in the fits the design specified on the line; get the order wrong and the dimension chain will not close.

### 别名
Final assembly process、Assembly flow、Whole-machine assembly、Assembly line

### 正文分点
#### The main chain
Stator core pressed into the frame (press or thermal fit) → bearings fitted to shaft and end bells (heating the inner ring is standard, see [[bearing-fits-inner-outer|Bearing Fits]]) → rotor inserted into the stator (air-gap centered, magnets and windings protected) → end bells seated (spigot guides) → bolts tightened diagonally in stages → wiring, marking, checks.

#### Press vs thermal fitting
Interference fits go two ways: room-temperature press (controlled speed, lubrication and force monitoring) or thermal fitting (heat the enclosing part, slide on, shrink tight). Bearings must never be hammered directly on the inner ring (raceway damage) — heated fitting is standard; assembly technique feeds directly into bearing life.

#### Alignment and tightening
End-bell bolts must go diagonally, in stages, to final torque: tightening one bolt fully first loads one side of the spigot, and bearing side-loading plus uneven air gap follow. A skewed spigot is the top source of "assembly-manufactured vibration" (see [[spigot-fit-frame-end-bell|Spigot Fit: Frame and End Bell]] and [[motor-vibration|Motor Vibration]]).

#### The last gate before shipping
Insulation/hi-pot and trial rotation are the outgoing gates (see [[test-overview|Test Overview]]); assembly defects (skew, dents, debris) found at the test end cost teardown and rework — in-process self-checks are the cheapest quality gate.

#### Key parameters and assembly window (L3)
Every interference pair needs three things written down in the process document: interference, fitting method, monitored quantity. Interference comes from the fit codes and limit deviations of GB/T 1800.1-2020 (bearing inner ring to shaft commonly uses a transition or interference fit, chosen per the bearing catalog and design). During pressing, monitor the force-displacement curve; stop if the peak deviates more than ±10% from the theoretical value or drops abruptly (typical plant rule). Thermal-fit temperatures follow the maker's catalog: bearings 80–120 ℃ and never above 120 ℃, sealed bearings lower still, to avoid grease loss and seal deformation. For bolt preload, back-calculate torque from the target preload with T=F·d·K from GB/T 16823.2-1997 (T in N·m, d the nominal thread diameter, K the friction coefficient, about 0.2 for dry steel, typical); tighten diagonally in 2–3 stages at 50%→80%→100% of final torque (typical process), crosswise at every stage. Air-gap uniformity is commonly held to ±5%–±10% of the mean gap (typical plant standard); spigot-to-bearing-seat coaxiality example φ0.03–0.05 mm.

#### Why the order cannot be arbitrary (dimension chain and distortion)
The air-gap dimension chain runs: frame spigot → stator bore → rotor OD → shaft → bearing → end-bell bearing seat → end-bell spigot, and every clearance or interference accumulates along it. Seat the bell before inserting the rotor and the spigot lead-in dents the rotor; tighten one bell fully before seating the other and the flange is pulled into one-sided contact, the spigot axis skews, the outer ring follows, and clearance shrinks on one side while growing on the other — that is how "one-shot tightening" manufactures vibration. The correct order centres on the spigot and tightens diagonally in stages so the flange faces seat parallel; pressing follows the same logic, the part pressed first becomes the datum for the next, and reversing the order forces hand fitting. After assembly, dial-indicate the end-bell face runout and the air gap: the last step that closes the dimension chain on measurement.

#### Failure modes and shop-floor criteria
(1) Skewed spigot: end-bell face runout out of tolerance, bearing side-loaded, vibration and noise rise; the criterion is dial-indicated face runout beyond 0.05 mm on the drawing (example), or air-gap unevenness beyond the plant standard — tear down and re-assemble. (2) Bearing press damage: a spike in the force-displacement curve, roughness or noise when turned by hand, brinelling on the raceway — replace the bearing; hammering the inner ring is a direct violation. (3) Missing or under-torqued bolts: flange gaps, leakage, loosening in service; verify with a torque wrench, paint marking or bolt elongation. (4) Debris and dents: winding insulation damage that breaks down in the hi-pot test; gate per the dielectric test of GB/T 14711-2025. (5) Overheated thermal fit: grease loss and seal deformation, early bearing failure; a heating record above 120 ℃ for a bearing is a violation. (6) Uneven air gap: rubbing, current imbalance, vibration; measure with a feeler gauge or dial indicator, and rework beyond ±10% of the mean gap (typical plant standard).

#### Common variants (typology)
One assembly chain splits by automation level and station layout:
- Manual station vs semi-automatic vs automatic line: manual is flexible but slow, with quality resting on torque wrenches and records; semi-automatic uses servo presses and nutrunners with stored process data; an automatic line is fast and fully traceable but capital-intensive and slow to change over.
- Vertical vs horizontal assembly: vertical drops the rotor into the stator, using gravity and a lead-in for centring, and suits small-medium machines; horizontal insertion needs guide tooling and dent protection, and suits large frames and flow lines.
- Press vs thermal fit vs shrink fit: pressing is simple and fast but risks galling and damage; thermal fitting grips reliably with little damage to the fit face but needs temperature control and oxidation protection; shrink fitting (liquid nitrogen) serves large interference or parts that cannot be heated, at higher cost and safety burden.
- One-piece end bell vs split bearing cover: one-piece seats in a single pass with fewer parts; split allows bearing preload adjustment and service at the cost of an extra mating face.
- Single-station assembly vs flow line: single stations suit small batches and many variants; flow lines suit high volume, with takt set by the slowest station.

#### How to use the standard clauses
GB/T 1800.1-2020 supplies fit codes and limit deviations, the source of interference; GB/T 16823.2-1997 supplies the force-torque relation and typical tightening methods, but the actual torque must be back-calculated from preload by the plant process and verified by test; GB/T 755-2025 covers machine performance and test verdicts, not assembly torque; GB/T 10068-2020 covers vibration measurement and limits; GB/T 197-2018 covers thread tolerances that govern bolt-to-tapped-hole fit; GB/T 14711-2025 covers safety and dielectric tests. A work instruction must state all five items — tightening order, stages, final torque, press-force window and thermal-fit temperature; miss one and the floor improvises.

Boundary: This card covers only the order of the assembly chain, the two interference-fit techniques (press and thermal), and the diagonal-staged tightening rule; spigot and bearing fit tolerances belong to [[spigot-fit-frame-end-bell|Spigot Fit: Frame and End Bell]] and [[bearing-fits-inner-outer|Bearing Fits]], the static part-to-part relationships to [[assembly-relationships|Assembly Relationships]], outgoing inspection items to [[test-overview|Test Overview]], and how assembly defects show up as vibration to [[motor-vibration|Motor Vibration]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Five assembly stations in order (flow view): core pressed into frame, bearings fitted, rotor into stator, end bell seated, then four bolts tightened diagonally in stages; arrows mark the order." width="100%" xmlns="http://www.w3.org/2000/svg">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="12" y="54" width="56" height="64" rx="4" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="18" y="64" width="44" height="44" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="26" y="72" width="28" height="28" fill="var(--brand)" opacity="0.45" stroke="var(--brand)" stroke-width="1.6"/>

    <rect x="84" y="54" width="56" height="64" rx="4" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="112" cy="86" r="15" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="112" cy="86" r="5" fill="var(--brand)"/>

    <rect x="156" y="54" width="56" height="64" rx="4" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="184" cy="86" r="16" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="179" y="62" width="10" height="8" fill="var(--brand)"/>
    <rect x="196" y="82" width="8" height="10" fill="var(--brand)"/>
    <rect x="179" y="102" width="10" height="8" fill="var(--brand)"/>
    <rect x="166" y="82" width="8" height="10" fill="var(--brand)"/>

    <rect x="228" y="54" width="56" height="64" rx="4" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="232" y="62" width="48" height="44" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="240" y="100" width="32" height="8" fill="var(--gray-5)"/>
    <circle cx="256" cy="80" r="9" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/>

    <rect x="300" y="54" width="56" height="64" rx="4" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="304" y="58" width="48" height="56" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <line x1="312" y1="66" x2="344" y2="106" stroke="var(--brand)" stroke-width="1.6"/>
    <line x1="344" y1="66" x2="312" y2="106" stroke="var(--brand)" stroke-width="1.6"/>
    <circle cx="312" cy="66" r="3.5" fill="var(--brand)"/>
    <circle cx="344" cy="66" r="3.5" fill="var(--brand)"/>
    <circle cx="312" cy="106" r="3.5" fill="var(--brand)"/>
    <circle cx="344" cy="106" r="3.5" fill="var(--brand)"/>

    <line x1="68" y1="86" x2="80" y2="86" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M84 86 l-7 -4.5 v9 Z" fill="var(--brand)"/>
    <line x1="140" y1="86" x2="152" y2="86" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M156 86 l-7 -4.5 v9 Z" fill="var(--brand)"/>
    <line x1="212" y1="86" x2="224" y2="86" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M228 86 l-7 -4.5 v9 Z" fill="var(--brand)"/>
    <line x1="284" y1="86" x2="296" y2="86" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M300 86 l-7 -4.5 v9 Z" fill="var(--brand)"/>

    <text x="40" y="44" text-anchor="middle" fill="var(--text)">Core</text>
    <text x="112" y="44" text-anchor="middle" fill="var(--text)">Bearing</text>
    <text x="184" y="44" text-anchor="middle" fill="var(--text)">Rotor</text>
    <text x="256" y="44" text-anchor="middle" fill="var(--text)">Bell</text>
    <text x="328" y="44" text-anchor="middle" fill="var(--text)">Torque</text>
    <line x1="40" y1="48" x2="40" y2="54" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="112" y1="48" x2="112" y2="54" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="184" y1="48" x2="184" y2="54" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="256" y1="48" x2="256" y2="54" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="328" y1="48" x2="328" y2="54" stroke="var(--gray-4)" stroke-width="1"/>

    <text x="20" y="186" font-size="12" fill="var(--text-2)">One-shot tightening → skew → bearing load → vibration</text>
  </g>
</svg>
```

### 一句话

Five stations in order: the spigot centres, bolts go diagonal in stages.

### 演示注解

Figure note: flow view — the five assembly stations in order.

### 使用场景
**什么时候用**
- Writing assembly work instructions or reviewing line plans
- Tracing vibration/noise anomalies back to assembly technique (tightening order, press records)
- Designing for assembly (spigot lead-in, press travel, heating stations)

**什么时候不用**
- Spigot and bearing fit tolerances themselves — the t6 fit cards ([[spigot-fit-frame-end-bell|Spigot Fit]], [[bearing-fits-inner-outer|Bearing Fits]])
- The exploded structure — see [[motor-exploded-view|Motor Exploded View]]
- Outgoing inspection items — see [[test-overview|Test Overview]]

### 主线位置
当前: 4
标题: Learn the design
说明: Assembly closes the DFM loop: every fit the design gives needs an executable assembly technique

1. Lay the main chain —— six stations in order with line layout
2. Choose press or thermal fitting —— one method per interference pair
3. Set the tightening spec —— diagonal, staged, torque values
4. Self-check in process —— key steps recorded so problems never reach the whole machine

### 容易混淆
- vs **Assembly relationships (structure card)**：that card covers the static "what locates what, in what order"; this card covers "how it is done and controlled" on the line (see [[assembly-relationships|Assembly Relationships]]).
- vs **Bearing fitting details**：this card gives route and principles; heating temperature and press force values follow bearing-maker catalogs and process documents.
- vs **Outgoing inspection**：final testing belongs to the test topic (see [[test-overview|Test Overview]]); in-process self-checks are the line's interception, complementary to it.

### 选择题
The correct way to tighten end-bell bolts?
- A. One bolt to final torque, then the next in sequence
- B. Diagonally crosswise, increasing in stages to final torque
- C. Any order, as long as all are tight at the end
- D. Half torque only
答案: B
解析: Diagonal staged tightening loads the spigot evenly and keeps the flange faces parallel; one-shot or random order skews the spigot, side-loads the bearing and unevens the air gap — a classic assembly-born vibration source.

### 接下来学什么
- [[test-overview]] —— the outgoing inspection list after assembly
- [[motor-vibration]] —— how assembly defects surface as excess vibration

### 来源

- 《电机学》Electrical Machinery (5th ed.), Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2 (air-gap uniformity versus running performance and vibration).
- GB/T 755-2019 Rotating electrical machines — Rating and performance, State Administration for Market Regulation & Standardization Administration of China, 2019 (machine performance requirements and test verdicts; replaced by GB/T 755-2025, kept for edition history).
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation & Standardization Administration of China, 2025 (replaces GB/T 755-2019; machine performance requirements and test verdicts, not assembly torque).
- GB/T 1800.1-2020 Geometrical product specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits, State Administration for Market Regulation & Standardization Administration of China, 2020 (fit codes and limit deviations, the source of interference).
- GB/T 16823.2-1997 General rules for tightening of threaded fasteners, State Bureau of Technical Supervision, 1997 (force-torque relation T=F·d·K and typical tightening methods; actual torque still needs back-calculation from preload by the plant process and verification).
- GB/T 197-2018 General Purpose Metric Screw Threads — Tolerances, State Administration for Market Regulation & Standardization Administration of China, 2018 (thread tolerance fit between bolts and tapped holes).
- GB/T 14711-2025 General Safety Requirements for Small and Medium Rotating Electrical Machines, State Administration for Market Regulation & Standardization Administration of China, 2025 (safety and dielectric test requirements).

Tightening stage counts and torque values, press force and thermal-fit temperatures are set by each plant's process documents and in-house standards and are not unified publicly (not disclosed).
