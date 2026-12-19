## 478. Piano Wire

- id: `piano-wire`
- 主题: `t1`
- 分类: `c1`

### 是什么
Piano wire is a high-carbon lead-quenched cold-drawn spring wire —— carbon around 0.8%, patented and then cold-drawn to the 3000 MPa class of ultimate strength: the "strength drawn out on the wire" for precision springs, valve springs and piano strings, and the king of fine-diameter performance. Its process route is the opposite of ordinary spring steel: 65Mn and 55CrSi are first coiled into a spring and then quenched and tempered as a whole; piano wire is first drawn to ultimate strength, and after coiling only a low-temperature stress relief follows, with no overall quenching. The high-carbon composition of 0.75%–0.85% provides the base for cold-draw strengthening, the lead-bath isothermal treatment (patenting) turns the structure into fine-lamella sorbite, and then cold drawing with more than 80% reduction pushes strength all the way to the 3000 MPa class. The price is low ductility, sensitivity to surface defects, and a diameter that cannot be made coarse.

### 别名
Piano wire, high-carbon spring wire, piano string

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Piano wire schematic: lead-quenched cold-drawn high-strength fine wire"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Piano wire: strength by drawing</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Sorbite plus heavy cold draw</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Fine springs, piano strings</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Industry standard</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Piano wire: lead-quenched, cold-drawn fine wire</text></svg>
```

### 一句话
Lead quenching plus cold drawing to 3000 MPa —— for fine springs, the "strength king drawn out on the wire".

### 演示注解
Figure note: sorbite plus heavy-reduction cold drawing.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>C</b><small>Carbon 0.8%</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="2"><b>PD</b><small>Lead-bath sorbite</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="3"><b>Draw</b><small>Heavy cold draw</small></div>
</div>
```

1. C：Carbon 0.75%–0.85% —— the carbon base for cold-draw strengthening
2. PD：Patenting —— the isothermal lead bath that lays down fine pearlite
3. Reduction：80%+ cold-draw deformation —— the engine that raises strength through dislocation density

### 正文分点
#### Patenting Lays the Base
An isothermal lead bath at about 500°C (patenting) —— the result is fine-lamella sorbite, and the small lamella spacing is the structural base for the later cold-draw strengthening.

The key to patenting is isothermal: the wire comes out of the austenitizing temperature and goes straight into a lead bath at about 500°C (salt baths and fluidized beds serve as alternative media today), avoiding the coarse-lamella region of the pearlite transformation and obtaining sorbite with very fine lamella spacing. The finer the lamellae, the more uniform the deformation in later cold drawing and the larger the reduction the wire can take; if it cools too fast and martensite forms, the wire is too brittle to draw, and if it cools too slowly the lamellae are coarse and it breaks halfway. This step is the foundation of the whole process chain: the match between lead-bath temperature and line speed decides the microstructure, and also decides how fine the wire can be drawn later.

#### Cold Drawing Is the Strength Engine
A heavy cold-draw deformation with more than 80% reduction —— the pearlite lamellae are drawn thinner and longer, dislocation density soars, and strength climbs linearly with the reduction.

Cold drawing is not simply making the wire thinner: the reduction per pass must be controlled, the coarse-drawing stage may have intermediate annealing, and the last few heavy passes skip annealing so that dislocations keep multiplying and tangling and work hardening piles up strength. Strength and reduction are approximately linear, which is why the strength ceiling of piano wire is essentially the ceiling of "how fine it can be drawn" —— the finer the wire, the greater the total reduction and the higher the strength; beyond a certain coarseness the number of passes and the risk of breakage block the way.

#### The Boundaries of Fine Diameter
Low-temperature tempering after drawing sets the shape —— residual stresses are put in order, dimensions stay stable after coiling without springback or drift, and the tolerance of precision springs depends on this step.

Cold-drawn wire holds large residual stresses, and coiling it directly produces springback: the coil comes out larger than the mandrel, and the number of turns and the pitch are hard to control. Low-temperature tempering (far below the recrystallization temperature, only stress relaxation) brings the internal stress down, improves the elastic limit and dimensional stability together, and makes springback after coiling predictable and compensable. Precision spring makers often do one more stress-relief temper after coiling; the division of labor between the two tempers is: one settles the accounts inside the wire, the other settles the accounts of coil forming.

#### Strength Traded for Ductility
The 3000 MPa of piano wire is bought with ductility: the greater the cold-draw deformation, the higher the dislocation density and the higher the strength, but the less room is left for further deformation, and the number of bending and torsion cycles drops accordingly.

So spring design must not look only at tensile strength —— allowable stress is taken from the elastic limit and fatigue strength of the material, and the bending deformation during coiling must keep enough margin, or it cracks as it is coiled. Surface quality is especially fatal at this level: draw scratches, decarburized layers and inclusions are all fatigue sources, and on fine wire a defect of a few micrometers is enough to cut life by an order of magnitude. That is also why piano wire cares about ground and polished surface states —— at the same strength, only a clean-surfaced wire dares to go into high-cycle fatigue parts such as valve springs.

### 使用场景
**什么时候用**

- Precision small springs and valve springs
- Piano strings and instrument strings
- Brush wire and measuring tension wire
- Precision small springs for automotive and appliance use (injectors, clutches, micro switches)
- Instrument hairsprings and tension wires (needing high elasticity and low creep)

**什么时候不用**

- Coarse-diameter springs under heavy load —— with a large section the cold-draw strengthening is limited
- Springs in long-term high-temperature service —— cold-draw strengthening recovers and softens; switch to heat-resistant spring steel
- Spring parts that must be welded together —— high-carbon cold-drawn wire has poor weldability; switch to low-carbon spring steel or a non-welded design

### 容易混淆
- vs **65mn**：65Mn is a quench-and-temper spring steel (sections can be coarse), while piano wire hardens by cold drawing (fine diameter ≤6 mm) —— "quenched and tempered coarse spring" versus "cold-drawn fine spring".
- vs **55sicr**：55CrSi takes the oil-quench alloy route (medium and high temperature), while piano wire is plain carbon steel cold drawn (very high strength at room temperature) —— "alloy oil quench" versus "carbon steel cold draw".
- vs **304 stainless spring wire**：stainless spring wire resists corrosion and can be used in damp and food settings, but its strength is one or two classes lower; piano wire has the highest strength and must be protected from rust —— "corrosion resistance" versus "high strength" traded by environment.

### 选择题
Why can piano wire reach 3000 MPa?
- A. Piano wire relies on the lead bath plus cold drawing —— work hardening pushes strength to 3000 MPa
- B. Piano wire is quenched and then ground
- C. Piano wire is an alloy steel
- D. Piano wire can only make strings

答案: A

解析: Isothermal lead-bath treatment gives fine pearlite (sorbite), then heavy cold drawing —— the pearlite lamellae are drawn thinner and longer, dislocation density is extremely high, and work hardening pushes strength to the limit.

### 接下来学什么
- [[65mn]] —— 65Mn comparison
- [[55sicr]] —— 55CrSi comparison

### 来源
- Industry consensus (as of 2026-11)
