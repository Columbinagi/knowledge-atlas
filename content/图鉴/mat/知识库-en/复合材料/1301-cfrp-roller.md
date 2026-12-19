## 1301. Carbon Fiber Roller

- id: `cfrp-roller`
- 主题: `t5`
- 分类: `c20`

### 是什么
A carbon fiber roller is a hollow long roller wound from carbon fiber — the industry roller of high-speed lines with the double edge of high specific stiffness and low inertia: "spins fast, bends little". It is not a solid bar: a mandrel serves as the core, impregnated fiber is wound layer by layer to build wall thickness, and after curing it is demolded, then the shaft ends and end faces are machined, and finally a whole-body dynamic balance is done. On the winding lines of lithium battery, film, paper and printing it takes the roles of guide roller, tension roller and slitting roller — long span and fast rotation at the same time. The roller surface usually also takes a coating or metallization treatment to suit the friction, antistatic and cleaning needs of different films; the alignment of the shaft ends and bearing housings at both ends directly decides roller runout and machine vibration.

### 别名
Carbon fiber roller, CFRP roller, carbon fiber guide roller

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Carbon fiber roller, general relations"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Carbon fiber roller: high-speed industry roller</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Modulus above steel — deflection a fraction</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Hollow thin wall, low inertia — fast ramps</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Wound layup + whole-body balancing</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Axial thermal expansion near zero — steady tension</text></svg>
```


### 一句话
A wound hollow roller of high specific stiffness and low inertia, the industry roller of high-speed winding

### 演示注解
Figure note: specific modulus far above steel — at the same span the deflection is a fraction of it.

### 正文分点
#### The specific-stiffness account
The specific modulus of CFRP far exceeds steel and aluminum — at the same span and load the deflection is a fraction of theirs; lithium electrode sheets, film and paper run over the roller at high speed and high tension, and "a bent roller wrinkles the web" — stiffness directly decides product yield.
Specific stiffness is modulus divided by density: on this account CFRP sits far above steel and aluminum, so under the same deflection requirement the wall can be thinner and the dead weight lighter. Roller deflection is not just "bending" — it also drags the wrap angle, tension uniformity and thickness distribution across the web; the larger the span, the more visible this account becomes. When selecting a roller, first work out the span–load–allowable deflection set, then talk material grade.

#### Low inertia for higher speed
Hollow thin wall plus light material — the moment of inertia is only a fraction of a steel roller of the same size: start-stop and speed ramps are fast, the drive motor is smaller, and energy use is lower. "One grade lighter, one grade faster" is the general logic of high-speed lines.
Inertia accumulates with the square of radius, so gathering mass toward the axis is more direct than simply losing weight — a thin hollow wall is exactly that idea. Fast ramps mean less auxiliary time for roll changes and web threading, and line takt rises with it; but light has a price: the margin against knocks is smaller, and the momentary load at an emergency stop or foreign-object jam must be checked against the actual working condition.

#### Winding and balancing
Wet winding lays layers along the stress directions (hoop layers take external pressure, helical layers take bending and torsion), and after forming the roller gets a whole-body dynamic balance correction; the axial thermal expansion coefficient can be designed close to zero — tension does not drift with shop temperature, and "stability" is a premium property.
The winding angle and layer count follow the load spectrum: more helical layers in the main bending direction, while external pressure and centrifugal load go to hoop layers. A roller is a rotary part of large length-to-diameter ratio, so the balance grade must follow the top working speed — the higher the speed, the smaller the allowed residual unbalance; coaxiality, roundness and roller runout are reproduced directly on the web, and thin materials are especially sensitive to these.

#### Selection and shaft ends
Selection starts with three numbers: span, top speed and precision requirement — they decide wall thickness, layup and balance grade, and also decide the price grade. Thicker is not better: stiffness that is sufficient is enough, while extra thickness raises both inertia and cost, and the ramp account actually gets worse.
The shaft end is the other key: adhesive bonding is simple but transmits limited torque; interference fit transmits more torque but demands high machining precision; bolted joints are removable and suit on-site replacement, but need room for flange and fasteners. Choose among the three by torque, disassembly frequency and precision.
The roller surface fears knocks, so lifting, transport and roll changes all need dedicated cradles; once the surface is scratched, thin webs reproduce it on the film surface at once.

### 使用场景
**什么时候用**

- Lithium electrode winding and slitting — high speed, high tension, precision
- Paper / film / printing industry rollers — long span, lightweighting
- Guide rollers and tension rollers of high-speed slitters and rewinders — speed and tension precision both sensitive, and the lighter the roller the steadier

**什么时候不用**

- Heavy-duty press rollers — rigid contact force transmission goes to steel rollers
- Rough impact service — carbon fiber rollers fear knocks
- High-temperature drying cylinders and hot rollers — the resin matrix has a limited temperature ceiling and conducts heat far worse than metal

### 容易混淆
- vs **cfrp**：CFRP is the carbon fiber composite "material" (the body of sheet or tube); the roller is a "product" designed by laying layers along stress (a hollow long shaft member) — material properties fall into a concrete member only after connection, balance and sealing are handled.
- vs **rubber-roller**：the rubber roller transmits through the friction of its rubber cover (mostly flexible contact); the carbon fiber roller is a rigid lightweight roller (mostly stiffness and inertia) — one holds the web, the other holds up under high speed.
- vs **al-6061**：aluminum rollers are cheap, conduct heat well and machine easily, but have low specific stiffness and high inertia; a carbon fiber roller costs several times more and buys stiffness and ramping at high speed — aluminum for medium and low speed, carbon fiber for high speed and high precision.

### 选择题
Why do lithium battery winding processes use carbon fiber rollers instead of steel rollers?
- A. Carbon fiber rollers do not fear impact
- B. Carbon fiber rollers are cheaper
- C. Steel rollers cannot be made hollow
- D. CFRP specific modulus far exceeds steel (small deflection) and a hollow thin wall has low inertia (fast ramps) — "fast" and "steady" both won at once

答案: D

解析: Winding speed is high and tension precision is sensitive — the specific modulus of CFRP far exceeds steel, and at the same span the deflection is a fraction of it (the web does not wrinkle); a hollow thin wall of light material has a moment of inertia only a fraction of a steel roller, so ramps are fast and drive power is small. Both accounts of "fast and steady" are won.

### 接下来学什么
- [[cfrp]] —— the material body for comparison — CFRP carbon fiber composite
- [[rubber-roller]] —— the friction-drive comparison — rubber roller

### 来源
- General industry convention (as of 2026-11)
