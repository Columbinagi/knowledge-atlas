## 1430. PSP Pipe

- id: `psp-pipe`
- 主题: `t5`
- 分类: `c21`

### 是什么
A PSP (steel-wire reinforced plastic) pipe is a composite pressure pipe co-extruded from a high-strength steel wire mesh plus inner and outer PE layers: the middle layer of crossed, helically wound steel wires forms a mesh skeleton that carries the hoop stress from the internal pressure, while the two PE layers encase the wires and take care of sealing and corrosion resistance. Its position is "steel strength, PE corrosion resistance": a pure plastic pipe can only raise its pressure class by adding wall thickness, whereas PSP lets the steel share the pressure load, so the wall can be far thinner at the same pressure class. Common forms are fixed-length straight pipes and coilable long lengths; joints are electrofusion or hot-melt, and the piping system is basically interchangeable with PE pipe. Note that it is a "structural composite", not a "liner composite" — the steel wire and the PE are co-extruded into one body, not a plastic pipe pushed into a steel pipe.

### 别名
PSP pipe, steel wire composite pipe, steel-skeleton PE pipe

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="PSP pipe: steel wire wound and PE co-extruded, thin wall, high pressure"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">PSP: steel bears, PE seals</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Steel wire mesh + inner/outer PE</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Half wall at same pressure · high flow</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">High-pressure water and chemical upgrade</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">CJ/T 189 related system (general)</text></svg>
```

### 一句话
The high-pressure upgrade for municipal water and chemical piping.

### 演示注解
Figure note: steel wire mesh wound, with PE co-extruded inside and out.

### 正文分点
#### Wound steel wire + three-layer PE co-extrusion
In production the inner PE pipe is extruded first, then high-strength steel wires are cross-wound over it at a set angle to form a mesh skeleton, and finally the outer PE is extruded to encase the wires as a whole; the three layers fuse into one in the die. The wires run in crossed helices, so when the pipe is pressurized the hoop stress is mainly taken by the steel, while the PE layer does not fight with its own strength but seals and passes the pressure on to the wires. This division puts every layer where it counts: steel is strong and used sparingly, PE resists corrosion, has low friction and resists scaling on the bore. Note that the wires must not be exposed: once the outer PE is damaged and water gets in, the wires rust and pressure capacity falls, so protecting the outer layer in transport, installation and backfill is a key control point for this pipe.

#### The mechanics of the half-thinner wall
The wall thickness of a pressure pipe is set by material strength: for the same diameter and the same pressure, the stronger the material, the thinner the wall needed. The tensile strength of high-strength steel wire is about 50 times that of PE; putting the wire into the wall as a mesh buys very high pressure capacity from very little section, so at the same pressure class the PSP wall is about half that of PE100. The thin wall pays three ways: less material and lower weight; a narrower trench, less earthwork and less backfill; a smaller outside diameter, so more pipes fit in one trench or through a casing. The cost is weaker resistance to external pressure and local damage — backfill material and compaction must be controlled to the code, or the thin wall is easily dented flat.

#### Trenchless pipe pulling
Trenchless construction (horizontal directional drilling, pipe pulling) passes a pipe under a river, a road or a building without opening the ground. Such methods fear two things: a pipe too heavy to pull, and damage by scratching during pull-back. PSP has a thin wall and low self-weight, so a pipe section of the same length is clearly lighter than a pure PE pipe of the same pressure class — less pull-back drag and lower rig load; it is flexible, can be coiled for transport and pulled back a long distance in one run, with fewer intermediate joints. During the pull, the outer PE is the only outer protection layer; before pull-back check the pipe-end seal, the pulling-head connection and the bore quality to avoid scratches. Keep the joints of the pulled section above ground or in the working pit as far as possible — the fewer underground joints, the better; this matters more to the success rate than the pipe itself.

#### Temperature and medium limits
The weakness of PSP is the PE layer: PE is a thermoplastic whose strength falls and creep speeds up as temperature rises, so the piping has a defined service temperature range, and hot media (hot water, steam, some hot process fluids) cannot be used directly — the exact upper temperature is set by the product and design documents. Medium compatibility must also be checked against the chemical resistance table for PE: most acid, alkali and salt solutions are fine, while strongly oxidizing media and some organic solvents attack PE, and no steel layer can save the inner layer. The selection order is to fix the three limits — temperature + medium + pressure — first, then come back to diameter and pressure class; where the limits are unclear, choose a plastic-lined steel or a metal pipe rather than forcing a plastic composite pipe to carry the load.

### 使用场景
**什么时候用**

- Municipal water mains
- Chemical fluid transfer
- Trenchless pipe pulling
- Long-distance high-pressure water trunk lines — thin wall at the same pressure, long sections, few joints
- Emergency water pipe needing coiled transport and fast laying

**什么时候不用**

- Gravity drainage — HDPE corrugated pipe
- Hot media — PE has limited temperature resistance
- Strongly oxidizing media — the PE inner layer cannot take it
- Workshop runs exposed and often hit by machinery — the thin wall has limited external pressure resistance

### 容易混淆
- vs **pe100**：PE100 "pure plastic, pressure carried by wall thickness", PSP "steel carries pressure, thin wall" — half the wall at the same pressure class.
- vs **di-pipe**：ductile iron pipe "rigid pressure bearing", PSP "flexible pressure bearing, coilable"; the installation method differs.
- vs **alu-plastic-pipe**：aluminum-plastic pipe is a small-diameter flexible pipe "with an aluminum tube between plastic layers", PSP is a large-diameter pressure pipe "with a steel wire mesh skeleton" — home hot and cold water versus municipal and industrial transfer, not the same diameter and pressure class.

### 选择题
What is the biggest design gain when a municipal water main switches from PE100 to a PSP steel-wire pipe?
- A. PSP is cheaper
- B. Half the wall thickness at the same pressure class — a narrower trench, less material, a larger hydraulic radius (more flow)
- C. PSP is more corrosion resistant
- D. PE100 corrodes

答案: B

解析: The wall thickness of a pressure pipe is set by material strength — the steel layer doubles the pressure capacity, and halving the wall pays back in trench earthwork, material cost and hydraulic efficiency.

### 接下来学什么
- [[pe100]] —— the pure PE pipe
- [[di-pipe]] —— ductile iron pipe
- [[lined-steel-pipe]] —— the plastic-lined pipe

### 来源
- CJ/T 189 steel-wire-skeleton plastic composite pipe system (general)