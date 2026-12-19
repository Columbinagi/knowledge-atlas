## 1446. Pitch-Based Carbon Fiber

- id: `pitch-cf`
- 主题: `t5`
- 分类: `c20`

### 是什么
A pitch-based carbon fiber is a fiber made by spinning and carbonizing mesophase pitch — a carbon fiber branch of "high modulus and high thermal conduction": modulus up to 900 GPa (3 times that of PAN-based) and thermal conductivity 1000 W/mK, dedicated to space-grade heat-conducting parts and high-modulus structural parts. The raw material is coal tar pitch or petroleum pitch, refined to mesophase (liquid-crystal) pitch, then spun, infusibilized, carbonized and graphitized. Compared with PAN-based fiber, its graphite layers are highly oriented along the fiber axis, so modulus and thermal conductivity stand at the top of carbon fiber, while tensile strength is unremarkable and compressive strength is a short board. Common forms are continuous fiber, chopped fiber and fabric; output is small and the price high, mostly used in performance-first applications such as satellites, heat-conducting structures and high-precision supports. The grades are often set by modulus and thermal conductivity, and one production line can pull fibers of different grades.

### 别名
Pitch carbon fiber, pitch CF, mesophase pitch fiber

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Pitch-based carbon fiber: high-modulus high-conduction fiber"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Pitch fiber: high modulus branch</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Mesophase graphite layers</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Satellites and conduction</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">900 GPa, 1000 W/mK conduction</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Pitch-based carbon fiber</text></svg>
```

### 一句话
Modulus 900 GPa and conduction 1000 — the "high modulus, high conduction" branch of carbon fiber.

### 演示注解
Figure note: mesophase-oriented graphite layers.

### 正文分点
#### Liquid crystal orientation is the key
Mesophase (liquid-crystal) spinning means molecular chains are pre-oriented along the axis, and after carbonization the graphite layers stack in order along the axis, which is the root of high modulus. Ordinary pitch is isotropic and messy, and direct spinning and carbonizing gives mediocre fiber; after thermal condensation pitch forms mesophase spheres, and these discotic molecules line up along the spinning direction in shear flow, so the fiber comes out with orientation built in. The subsequent infusibilization and carbonization "freeze" this orientation, and graphitization grows the layers into long-range order. The higher the orientation, the better the axial modulus and conduction — at the cost of the transverse and compressive directions, and the anisotropy is pushed to the extreme, so design must work along the fiber direction. The higher the mesophase content, the worse the spinnability and the narrower the process window.

#### The ceiling of modulus
Modulus 600–900 GPa — nearly rigid along the axis, about 3 times the modulus of PAN-based carbon fiber. In engineering, "high modulus" means less deformation at the same cross-section: satellite antenna reflectors, optical bench supports and the scale bars of precision instruments fear small displacement from heat and load most, and here high-modulus fiber pays better than thickening the structure. It also pushes the natural frequency of a structure up, away from the vibration-sensitive range. But high modulus is not high strength — its tensile strength is below the high-end PAN grades, its compressive strength is lower still, and bending- or compression-loaded members must be treated with care. Before choosing it, ask: is this thing "must not deform" or "must not break"? The former is its battlefield, and uses must be kept clear.

#### A by-product of heat conduction
Axial conduction 1000 W/mK — about 2.5 times that of copper, a space-grade material for "structural conduction integration". Heat in highly oriented graphite layers is carried by phonons relaying along the layers, so conduction and modulus share the same origin: better orientation raises both together. The engineering value is to combine "load bearing" and "heat dissipation" into one part: the power-device base plate on a satellite, the conducting bracket of antennas and electronics, use it as structure while piping heat to a sink, saving a metal conducting layer and also weight and interface thermal resistance. Conduction is an axial figure, two orders of magnitude lower transversely, and the layup direction must follow the heat flow, otherwise the effect is largely lost. It also reduces thermal stress: low thermal expansion, little warping when bonded to electronics.

#### From pitch to fiber
The pitch-based route is shorter than the PAN-based one, but no step is easy. The raw material must be refined to remove impurities and fractions unsuited to mesophase; then thermal condensation forms the mesophase, where temperature and time decide the mesophase content and spinnability. Spinning is mostly melt spinning, with the spinneret and drawing conditions setting fiber orientation and diameter. The pitch fiber must be infusibilized: heated slowly in an oxidizing atmosphere so the molecules crosslink, or it melts the moment it enters the carbonization furnace. Then come carbonization and graphitization; the higher the temperature, the more complete the graphite layers and the better the modulus and conduction. The whole chain is sensitive to raw-material batch, which is one reason it has small output and a high price. The graphitization furnace's temperature and residence time are the last gate, deciding which modulus grade is reached.

### 使用场景
**什么时候用**

- Satellite antennas and high-modulus structural parts
- Structural conduction integrated parts
- High-precision supports and reflector backing plates
- Precision loaded structures extremely sensitive to thermal deformation — satellite brackets, optical bench scale bars
- Electronic mounting boards that must bear load and conduct heat away — saves a metal conducting layer

**什么时候不用**

- Ordinary structural parts — PAN-based is more cost-effective
- Load-bearing parts dominated by compression or bending — compressive strength is its short board, choose PAN-based instead
- Cost-sensitive civil structures — at the same stiffness requirement PAN-based is cheaper

### 容易混淆
- vs **cfrp**：CFRP takes PAN-based carbon fiber as the main body (strength route), pitch-based goes the high-modulus high-conduction route — "the strength school" versus "the modulus-and-conduction school".
- vs **graphite-film**：graphite heat film is artificial graphite sheet (phone heat spreading), pitch carbon fiber is continuous fiber (structure + conduction) — "sheet" versus "fiber".
- vs **cfc**：carbon/carbon composite is a bulk material of "carbon fiber + carbon matrix", and pitch-based carbon fiber is only the reinforcing fiber form in it — "fiber" versus "bulk material", do not treat the two as the same thing.

### 选择题
Why is pitch-based "high modulus and high conduction"?
- A. Mesophase liquid crystal orientation — graphite layers are highly ordered along the axis after carbonization, and modulus and conduction both jump together
- B. Pitch carbon fiber has the highest strength
- C. Pitch carbon fiber is the same as PAN-based
- D. Pitch carbon fiber does not conduct heat

答案: A

解析: The liquid crystal orientation of mesophase pitch — graphite layers are highly oriented along the fiber axis after carbonization, so axial modulus and conduction both jump; the price is low compressive strength.

### 接下来学什么
- [[cfrp]] —— the CFRP comparison
- [[graphite-film]] —— the graphite heat film comparison

### 来源
- General industry practice (as of 2026-11)