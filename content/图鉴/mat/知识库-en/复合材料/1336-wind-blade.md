## 1336. Wind Turbine Blade

- id: `wind-blade`
- 主题: `t5`
- 分类: `c21`

### 是什么
A wind turbine blade is the wind-catching part of a wind turbine generator, and the flagship of "composites make the largest parts" — a cantilever beam tens of meters long that passes wind load back to the hub through a glass-fiber sandwich structure. The section is an airfoil and the body has three main pieces: the spar carries bending along the span, the skins close the aerodynamic shape and take torsion, and the core (balsa or PVC foam) keeps the upper and lower skins apart, trading thickness for bending stiffness. Large blades usually use pultruded glass-fiber planks for the spar, and swap in carbon fiber locally where higher stiffness is needed; the root is made as a thick cylinder and joined to the hub with embedded studs or drilled-and-glued inserts. Vacuum infusion or prepreg curing is the common manufacturing route, with lengths from tens of meters to the hundred-meter class.

### 别名
Wind turbine blade, rotor blade

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Wind turbine blade schematic: glass-fiber skins close the airfoil section, the spar carries bending, and balsa or foam core holds the skins apart so thickness cubed buys stiffness; fatigue cracking at the trailing edge is the real killer"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Wind blade: sandwich spans tens of meters</text><path d="M34 90 Q 90 46 190 46 Q 320 48 366 90 Q 320 132 190 132 Q 90 132 34 90 Z" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><rect x="120" y="54" width="34" height="74" fill="var(--brand)"/><line x1="137" y1="42" x2="137" y2="52" stroke="var(--border)" stroke-width="1"/><text x="137" y="38" text-anchor="middle" font-size="12" fill="var(--text-2)">Spar</text><ellipse cx="72" cy="90" rx="28" ry="26" fill="var(--bg-soft)" stroke="var(--border)"/><text x="72" y="94" text-anchor="middle" font-size="12" fill="var(--text-3)">Core</text><ellipse cx="262" cy="90" rx="58" ry="30" fill="var(--bg-soft)" stroke="var(--border)"/><line x1="330" y1="40" x2="330" y2="50" stroke="var(--border)" stroke-width="1"/><text x="322" y="36" font-size="12" fill="var(--text-3)">Skin (GFRP)</text><text x="200" y="158" text-anchor="middle" font-size="12" fill="var(--text-2)">Core spaces skins — thickness cubed = stiffness</text><text x="200" y="174" text-anchor="middle" font-size="12" fill="var(--orange)">Real killer: fatigue — edge crack, spar debond</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Carbon spar, glass shell — largest composite part</text></svg>
```

### 一句话
The airfoil section is a three-piece kit: the spar carries bending, the skins form the shape, and the core spaces the skins apart to trade thickness cubed for stiffness — the "carbon in the spar, glass in the shell" mix lets a cantilever tens of meters long survive two decades and hundreds of millions of wind-load cycles.

### 演示注解
Figure note: in the long oval section, the brand-colored bar is the spar, the two pale ellipses are balsa/foam core, and the outer ring is the glass-fiber skin.

### 正文分点
#### Sandwich structure spans tens of meters
The blade section is a sandwich of "spar (carbon or pultruded glass planks) + skins (glass fabric) + core (balsa/PVC foam)" — the core keeps the upper and lower skins apart and trades section depth for stiffness, which is what lets a cantilever tens of meters long hold up. Bending stiffness grows with the square of the distance from skin to neutral axis; two thin skins separated by a light core gain bending capacity several times over for little added weight. The core itself carries almost no load: its job is to hold the skins up, transfer shear and suppress local skin buckling, so the bond line between core and skin must be continuous and dense — dry bonds and debonds are the blade's inborn defects. Core density is chosen by zone: low-density foam is lighter but has low compression and shear strength, suited to thin-wall zones, while balsa is stronger and goes where loads are high.

#### Why fiberglass, not carbon fiber
A blade is measured in square meters — carbon fiber costs far more and only goes into very long spars; glass fiber carries the skins and shell on cost-performance; "carbon in the spar, glass in the shell" is today's mainstream. The arithmetic is simple: skins and shell are laid up by area, a blade tens of meters long easily has hundreds of square meters of surface, and carbon fiber costs several times glass, so an all-carbon blade cannot carry the cost; most of the shell is governed by stiffness and buckling resistance, where glass fabric is enough, and the only place that really needs high modulus is the spar, that single backbone. Material follows load: spar caps are laid unidirectionally along the span, and the longer the blade, the more the spar moves to pultruded carbon planks while the shell stays glass. Process is a reason too: glass fabric drapes well and suits vacuum infusion, while carbon layup demands tighter defect control.

#### Fatigue is the real killer
A blade must live through hundreds of millions of wind-load cycles over two decades — the failure mode is not one overload break but fatigue accumulation: trailing-edge cracks and spar debonds; fatigue design margins and defect control (wrinkles, dry bonds) are the core know-how of a blade plant. Wind-load amplitude is modest but the cycle count is enormous, so the material is damaged step by step under tension-compression reversal and life is designed by cycle count. The weakest point is often not the spar but the trailing edge: the bond width is limited, the edge opens and closes repeatedly under aerodynamic load, and a bubble or under-bond at the interface lets a crack start there. Wrinkles are another classic defect — fibers kink inside the layup and stiffness jumps locally, becoming a fatigue crack origin, so blade plants list wrinkle size as a release criterion. Inspection relies on ultrasound and tap testing, and the trailing edge is re-checked periodically in service.

#### Root-to-hub connection
The root is where blade load concentrates: the bending moment of the whole cantilever turns into shear and tension here and passes to the hub bearing through a ring of bolts. Two routes are common — embedded threaded inserts, where metal sleeves are buried in the root layup and load transfers through the composite wrapped around them; and drilled-and-glued inserts, where holes are drilled in the root wall, structural adhesive is injected and bolt sleeves are fitted. The root section must be a thick, solid cylinder with layup thickness tapering along the axis so the concentrated load spreads out; bolt preload and hole-position accuracy directly decide joint life. Bolt fatigue verification and flange flatness must follow the turbine maker's interface documents — one blade drawing cannot show whether the joint works.

### 使用场景
**什么时候用**

- Blades for onshore and offshore wind turbine generators — the extreme application of sandwich composites
- Long blades for high-capacity turbines — the longer the blade, the more the specific strength and designability of composites pay off
- Turbines that need lower suspended mass at the tower top — cutting blade weight directly reduces hub and tower loads

**什么时候不用**

- The structure itself has no "do not use" — but recycling is the industry pain point: thermoset resin is hard to dismantle, and glass-fiber recovery and re-use is a research direction
- Turbines in icing or strong-typhoon regions need separate assessment — icing changes the airfoil and adds load, so anti-icing and reinforcement designs are required
- Very small rotors for small-batch trials — mold amortization is high, and wooden or injection-molded small blades are cheaper

### 容易混淆
- vs **Hull sandwich structure**：Both are sandwiches — a blade chases extreme fatigue life and an aerodynamic shape (high mold accuracy), while a hull cares more about watertightness and impact resistance.
- vs **CFRP pultruded plank**：A pultruded plank is a semi-finished part for the blade spar, not the blade itself — the spar is one backbone of the blade.
- vs **Helicopter rotor blade**：Both are cantilever airfoil parts — a rotor spins fast and is designed around flap and lag hinges, with denser fatigue cycles per part; a wind blade is far larger and slower, and its bottleneck is fatigue under gravity and wind load plus large-scale manufacturing.

### 选择题
Why do wind turbine blades use a sandwich structure (skins + core) instead of solid composite?
- A. Solid composite is not strong enough
- B. The core has high strength
- C. Half of the reason a sandwich is cheaper is process
- D. Bending stiffness is proportional to thickness cubed — the core spaces the skins apart, trading very little weight for enormous stiffness

答案: D

解析: The failure mode of a long cantilever is bending — stiffness goes with material modulus times thickness cubed; put two thin skins apart with a light core and doubled thickness multiplies stiffness while weight barely changes, which is the classic mechanics of a sandwich.

### 接下来学什么
- [[gfrp]] —— the main material of skins and shell
- [[honeycomb]] —— the aviation version of the sandwich idea

### 来源
- GB/T 25383 and related wind turbine and blade standards (general)
- Sandwich sections and fatigue failure modes are common industry practice (as of 2026-10)
