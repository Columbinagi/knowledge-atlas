## 430. Snap Fit

- id: `snap-fit`
- 主题: `t4`

### 你可能会说

> Plastic housings without screws — press the hook, hear the click.

### 是什么
A snap fit interlocks a hooked boss into a groove through elastic deflection and spring-back — tool-free, fastener-free, the default joint in plastics design. Retention comes from two sources: geometric blocking between hook and groove shoulder, and the elastic pressure the cantilever maintains; the first decides whether it can come apart, the second how readily it works loose. The same geometry makes a permanent catch or a serviceable catch, differing only in return angle and assembled preload.

### 别名
Snap-fit assembly, clip joint, elastic snap, snap hook; cantilever snap, annular snap, U-shaped snap, torsional snap, ball-and-socket snap (by structure).

### 正文分点
#### Principle
The part carries an elastic cantilever (or annular lip); on assembly the cantilever deflects, slides past the groove edge, and springs back once past — hook and groove interlocked. Joint force comes from plastic's elasticity: deflection allowed in assembly (insertion force), restricted in service (separation force). Three design parameters: the cantilever's "root stress" (never past the material's yield on assembly, or it whitens and cracks on the first snap), the "insertion-to-separation force ratio" (the lead face sets insertion, the return face sets separation; a gentler face lowers force), and "hook retention". "Plastic's elasticity IS the fastening force" is the whole physics.

The cantilever is a beam fixed at one end: the deflection δ needed for assembly comes from bending, and the peak root strain is about ε ≈ 1.5·t·δ/L² (t root thickness, L cantilever length). Longer and thinner drops the root strain; a short, thick hook forced on hard whitens and cracks at the root first. Plastics are designed by strain: exceed it and the material yields, exceed it repeatedly and it fatigues and cracks.

The spring force needed is P ≈ E·w·t²·ε/(6L); pushing past the lead face adds friction, so insertion force W ≈ P·(μ+tanα)/(1−μtanα), where α is the lead angle from the sliding direction. The smaller α, the gentler the ramp and the lower the force — but the longer the assembly stroke; for separation, swap α for the return angle α′. At μ·tanα′ ≥ 1 the denominator collapses and the joint self-locks — for μ ≈ 0.3 that is a return angle of about 73° (calculated value).

Retention has a second source: once the hook springs back, its back face and the groove shoulder form a geometric block — the more vertical the shoulder, the closer retention comes to "blocking" rather than "pressing", independent of spring force. Good design leaves the cantilever nearly free after assembly; a preloaded snap that keeps pressing the groove wall loses retention to stress relaxation — the mechanical root of hot loosening.

#### What it makes
Tool-free plastic assembly: appliance housings, automotive interior clips (hundreds per car), battery boxes, toys, electronic covers, caps (annular snaps — the beverage cap is the biggest application). Assembly cost near zero (press to fit, seconds on the line), no loosening issue (plastic does not vibrate loose, unlike threads), designable as reusable or permanent. Strength is limited (creep and temperature bite — hooks creep loose hot), and repeated cycles wear the hook tip (finite reuse). "Cheap and fast" versus "temperature- and creep-sensitive" are its two faces.

The typical pattern is clips first, screws last: clips hold the panel located and free both hands, screws then clamp the load — interior door panels and appliance covers all use this pair.

Locating and sealing are separate jobs: snaps locate and resist pull-off; gas- or water-tight interfaces need their own gasket, O-ring, or welding; where strength and sealing are both required, snaps give way to ultrasonic or hot-plate welding.

#### Snap design is "assembly engineering moved forward"
Snap fits design "how it assembles" into the part's shape: no tools, no extra parts, the assembly direction uniquely set by hook geometry — poka-yoke (cannot assemble backwards) comes free. The price: mold complexity (undercuts need lifters or forced de-molding) and design calculation (a cantilever is a small beam problem). The best spokesmodel of "Design for Assembly" — understand snaps and you understand how plastic design serves assembly.

Design runs backwards: fix the material and allowable strain first, then size the cantilever for the deflection, compute insertion and separation force from hook depth and angles, then check the mold can be built, trial-mold and trial-assemble. Changing one cantilever changes the mold — design cost must be spent before roughing.

#### Key parameters and typical magnitudes
The usual parameters side by side give a feel for the design (industry design convention and typical magnitudes below; material data sheets, drawings, and technical agreements govern):
- Allowable strain: a discount on the material's strain at break — about 60–70% for one-time assembly, 40–50% for repeated cycles (indicative).
- Length-to-thickness ratio: L/t of 5 or more for a constant-section cantilever; tapered beams can be shorter and save space (typical design convention).
- Hook depth: commonly 0.5–2 mm (indicative), and it must exceed the accumulated tolerance of the two parts' dimensional chain, or the snap false-latches.
- Lead angle and return angle: lead angle commonly around 30°, return angle 45°–90° depending on required removability (typical design convention).
- Root radius and draft: root radius 0.25–0.5× wall thickness (indicative), draft angle 0.5°–1° (indicative).
- Friction coefficient: unlubricated plastic-on-plastic around 0.2–0.4 (typical magnitude), dropping to the 0.1 range when lubricated.

The parameters pull against each other: deeper hooks raise deflection and insertion force, longer cantilevers cut strain but take space. Tuning is a trade made after the allowable-strain line is held.

#### Materials and selection
Material choice starts with strain at break, then modulus and creep class. PP and PE have high strain at break and low modulus — the most bendable; ABS and PC/ABS are tough and dimensionally stable — the workhorses for appliances and interiors; PA is tough but absorbs moisture, shifting dimensions and modulus; POM has low friction and good spring-back for repeated open-close catches; PC is notch-sensitive, so its root radius must be generous; PS is brittle and rarely used for snaps.

Glass-filled grades need care: glass raises modulus and slashes strain at break (common reinforced grades are only a few percent, indicative), so the same deflection may overshoot root strain outright; a weld line at the cantilever root discounts strength further, and neat-resin experience does not transfer.

Temperature rewrites life through creep: near the heat deflection temperature creep climbs steeply and the retention of a permanently preloaded hook keeps falling; hot stations need a higher creep class or a structure that relies on geometric blocking with little preload. In residual-stress zones PC/ABS also suffers environmental stress cracking from cleaners and oils — and the snap root is exactly where stress and a notch coexist.

#### Process window and mold realization
The undercut decides how the mold opens: lifters and slides release undercuts but add cost and limit ejection space; forced de-molding squeezes the hook out on the part's own elasticity — only for high-toughness resins like PP and PE; too deep an undercut just tears. Hard resins (PC, glass-filled) use lifters or slides.

Forming details decide the mechanics: the parting line must not fall on the hook's mating face or tip (flash would change hook depth and insertion force), and weld lines must not fall on the cantilever root; taper the cantilever thick at the root and thin at the tip, let the gate feed melt along the cantilever, and in glass-filled resins let flow orientation align fibers with the load.

Residual stress and ejection damage are two defects the part leaves the mold with: low mold temperature, high packing, and uneven cooling lock stress into the root; ejector pins on a cantilever or prying the hook during ejection leaves microcracks before assembly. Manual press force at assembly must stay in a human-factors comfort range (indicative); beyond it, switch to a press tool and control stroke and speed.

#### Typical defects
Assembly whitening/cracking: root stress over limit (too much deflection or too small a root radius), plastic stress-whitening or cracking. Loosening: retention short or high-temperature creep — coming apart in service, the common source of interior squeaks. Hook-tip wear: repeated cycles flatten the return angle. Gaps after assembly: uneven clip distribution or part warp, seams showing. Most snap defects trace to "stress and deflection" — cantilever length, root radius, hook depth, three geometric quantities.

More insidious is the false latch: the hook stops before fully clearing the groove edge — it looks seated, retention is actually zero, and the whole piece drops off in transit or vibration; the check is separation-force sampling plus assembly-stroke monitoring.

Sorting by failure location helps: root (whitening, fracture, fatigue) points to strain and radius; hook tip (flattening) points to cycling and wear; shoulder (loosening, squeaks) points to hook depth and creep; the whole joint (gaps, steps) points to layout and molding warp.

#### Inspection and acceptance
Acceptance cannot stop at appearance: record the insertion force–displacement curve at assembly — crossing the groove edge should show a clear force drop (the "click" spring-back); no drop or an abnormal peak means a false latch or interference. Sample separation force after assembly, hot and cold — plastic's modulus and toughness change with temperature, and passing at room temperature is not passing hot or cold.

Life testing scales with the application: repeated open-close cycles for serviceable snaps, measuring separation-force decay and hook-tip wear; temperature cycling, damp heat, and vibration squeak for interiors; drawings, material data sheets, and technical agreements govern.

#### Boundary
This card covers only snap fits in thermoplastic parts: the mechanics, parameters, materials, molding realization, and assembly acceptance of cantilever, annular, U-shaped, torsional, and ball-and-socket forms. Metal spring clips and wire catches are another family; forming the body belongs to [[injection-molding]], removable load-bearing joints to [[threaded-fasteners]], dimensional interlocking to [[interference-fit]], and permanent joints to [[riveting]], [[adhesive-bonding]], and [[ultrasonic-welding]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Snap fit: the upper part's elastic hook presses into the lower part's groove, deflecting to pass and springing back interlocked">
  <path d="M150 60 h100 v44 h-30 q-20 0 -20 -16 q0 -12 12 -12 h-42 q-20 0 -20 16 v12 Z" fill="var(--brand)" opacity="0.75"/>
  <path d="M180 88 h40 v20 h-40 Z" fill="var(--orange)" opacity="0.7"/>
  <rect x="140" y="112" width="120" height="52" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="180" y="112" width="40" height="16" fill="var(--surface)" stroke="var(--border)"/>
  <path d="M200 26 v20 M192 38 l8 8 8 -8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="258" y="30">Assembly ↓</text>
    <text font-size="12" x="262" y="78">Hook (deflects)</text>
    <text font-size="12" x="60" y="140">Groove (springs back)</text>
    <text font-size="12" x="56.8" y="221.4">Hot creep drains the spring — leave retention margin</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="270" y1="74" x2="224" y2="82"/>
    <line x1="80" y1="136" x2="176" y2="120"/>
  </g>
</svg>
```

### 一句话
The hook gives way and springs back interlocked — plastics assembly's default answer; success rides on root strain, life on creep margin.

### 使用场景
**什么时候用**
- Volume tool-free plastic assembly: appliances, interiors, electronics, packaging
- Poka-yoke assembly wanted (one direction only)
- Mixed with screws: clips locate, screws clamp
- Locate first, fasten later: clips hold position, hands free for screws
- Housings that must be serviceable or recyclable
- Single-use or low-cycle packaging and consumables: caps, blister packs

**什么时候不用**
- Hot environments (creep loosens) — threaded inserts instead
- Primary load-bearing structure — plastic clips cannot carry it
- High-cycle disassembly (frequent service) — hook-tip wear decays retention
- Interfaces that must be gas- or water-tight — snaps only locate
- Loop tolerances too wide for the hook depth to absorb — false latch
- Brittle or high-glass grades with low strain at break — the root cracks on the first press
- Torque or shear transfer — snaps only resist pull-off and locate

### 主线位置
当前: 1
标题: Snap fit factors
说明: Three design parameters: root stress, force ratio, retention

1. Hook and groove design —— cantilever length, root radius, hook depth computed
2. Mold realization —— undercuts via lifters or forced de-molding
3. Trial assembly —— measure insertion and separation force curves
4. Stress check —— no whitening at the root in the assembled state
5. Environment test —— retention after hot/cold cycling

### 容易混淆
- vs **Interference Fit**：elastic interlock vs dimensional — snaps ride the hook's elastic deflection (reusability designable); interference rides dimensional squeeze (metal parts, concentric); "plastics snap, metals interfere". The difference is material domain and reuse design.
- vs **Threaded Fastening**：elastic hook vs thread pair — snaps need no tools but are weak and temperature-sensitive; threads are reliable and adjustable but need tools and locking; interiors snap, structures screw. The difference is strength class and assembly cost.
- vs **Riveting**：reversible vs permanent — snaps can be designed reusable (open and close repeatedly); rivets are upset dead; "openable goes snap, permanent goes rivet". The difference is removability and material domain.
- vs **Ultrasonic Welding**：removable elastic latch vs permanent joint — snaps need no equipment and can be reassembled, but both strength and sealing are low; ultrasonic welding needs a welder and a weld-line design, never comes apart, and can seal. Serviceable covers go snap, sealed and strong joints go welding.

### 选择题
A snap-assembled plastic housing develops gaps and squeaks in summer heat. The likeliest mechanism?
- A. The clips melted in the sun
- B. Plastic creeps under sustained hot stress — hook retention decays over time and assembly stress relaxes until the interlock fails
- C. The clearances were too perfect
- D. Thread locking failed
答案: B
解析: Plastic creep is snap fitting's inherent risk — heat accelerates it, and the hook's spring force drains with time; the counters are lower assembly stress, bigger retention margin, or screws; there are no threads in a snap fit (D), and "too perfect" is no mechanism (C).

### 接下来学什么
- [[injection-molding]] —— the snap's birthplace
- [[threaded-fasteners]] —— the load-bearing alternative: threaded fastening
- [[interference-fit]] —— the dimensional version of elastic interlock: interference fit
- [[ultrasonic-welding]] —— the permanent alternative for sealing and strength
