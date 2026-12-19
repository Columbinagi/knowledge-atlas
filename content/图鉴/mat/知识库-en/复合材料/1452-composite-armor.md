## 1452. Ceramic Composite Armor

- id: `composite-armor`
- 主题: `t5`
- 分类: `c21`

### 是什么
Ceramic composite armor is a laminated system of "ceramic face plate + fiber backing plate" — "a hard face eats kinetic energy, a soft base catches fragments": unlike a single ballistic plate, an armor system is designed as a whole with face plate, backing plate and adhesive layer, the mainstay of armored vehicles and naval craft. It gives "hard" and "tough" to two materials: the face plate uses high-hardness ceramic such as aluminum oxide and silicon carbide, in charge of shattering and blunting the penetrator; the backing plate uses laminated aramid or ultra-high-molecular-weight polyethylene fiber, in charge of catching ceramic fragments and residual projectile and of spreading the kinetic energy out. The system also includes confinement frames, adhesive layers and dividing seams — any link falling short drops the protection. Common forms are armor modules welded or bolted to the vehicle body or hull, configured by zone and threat direction. The design goal of the system is to let every layer work in the load mode it is best at.

### 别名
Ceramic armor system, composite armor

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Ceramic composite armor: laminated protection system"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Armor: face + backing system</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Hard face blunts, soft base catches</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Vehicle and craft protection</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Shattering confined per cell</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Ceramic armor: laminated system</text></svg>
```

### 一句话
A hard face eats kinetic energy and a soft base catches fragments — the "face + backing" whole-system battle of armor.

### 演示注解
Figure note: hard face blunts, soft base catches.

### 正文分点
#### The tactical division of the two layers
Aluminum-oxide or silicon-carbide face plate plus aramid or UHMWPE fiber backing plate — material graded by platform budget and protection level. The physical basis of the division is the complementarity of hardness and toughness: ceramic hardness far exceeds that of the penetrator, so at the instant of impact it shaves and blunts the penetrator while itself shattering into a conical zone that spreads the point load into an area; the backing plate then absorbs energy through large deformation, the fibers stretching, breaking and pulling out layer by layer, turning residual kinetic energy into fracture work and friction heat. So ceramic shattering is a design expectation, not a quality problem. Material is ordered by threat level and platform budget: aluminum oxide is cheap and heavy, suited to large volume; silicon carbide sits in the middle for hardness and density and is the common grade for vehicle armor; boron carbide is lighter and dearer, used where weight is sensitive. Face plate thickness and backing layer count must match — adding to one side alone has limited effect.

#### The adhesive layer is a hidden role
Ceramic face plate with compartmentalized confinement — the shattering of ceramic after impact is confined within one cell and does not spread, so "one shot, one cell" does not chain into the neighboring protection zone. Ceramic is brittle, and its pulverized cone expands all around after impact; without confinement the ceramic of neighboring zones cracks along, and the next shot lands in the same failed patch. So armor pieces the ceramic into small blocks or cuts slots into a whole plate, then locks each block with confinement frames and the adhesive layer, keeping the damage inside the cell. The adhesive layer's other task is to join face plate and backing plate into one body so the shock wave and fragments can pass; it must resist temperature, aging and impact peeling, and the coating and curing quality directly decides whether the interface fails first. Smaller cells mean better multi-hit protection, at the cost of more seams and higher weight and process cost.

#### The details of the confinement layer
Areal density is the golden figure of armor — the lighter the better at the same protection level, and the platform's mobility and fuel burn hang on it. Areal density is mass per unit area: for the same stop against the same projectile, a lower-areal-density solution carries less weight and takes less payload. The account must include the backing plate: if the face plate switches to a lighter ceramic, part of the backing layer count may have to come back — "the lightest ceramic" is not "the lightest armor". The confinement layer exists to keep the ceramic's shattering shut, yet must not be too heavy — a steel frame is solid but presses on weight, a fiber composite frame is light but stiffness and connection need separate design. Engineering usually trades off among protection level, areal density and cost, setting the grade by platform role. Once the weight budget is fixed, face plate and backing plate divide it inside that box.

#### The account against homogeneous steel
Homogeneous steel armor is cheap, weldable, multi-hit resistant and field-repairable, the old baseline of armor; the value of ceramic composite armor is trading lighter weight for the same protection. Steel has high density, so stopping a high-velocity projectile means stacking thickness, and both weight and center of gravity get tight; composite armor relies on ceramic shattering the projectile and fiber absorbing energy, so areal density comes down at the same protection, letting a vehicle carry more fuel and ammunition and a naval craft save weight for the superstructure. The price is high cost, complex process, module replacement after impact, and a multi-hit and oblique-penetration adaptability that still depends on design. So real armored vehicles are mostly hybrid: composite armor on vital and facing surfaces, steel elsewhere. The exact mix depends on the threat spectrum the platform faces and the acceptable weight ceiling.

### 使用场景
**什么时候用**

- Protection of armored vehicles and naval craft
- Lightweight armor for unmanned platforms
- Add-on protection of vital zones
- Zoned protection of facing surfaces and vital compartments of a vehicle — modules configured by threat direction
- Lightweight protection of superstructures and key compartments of a naval craft — where center of gravity and stability are sensitive

**什么时候不用**

- General large-area protection — homogeneous steel armor still has the cost advantage
- Existing steel structures needing field welding and modification — composite armor modules need dedicated interfaces and installation space
- Large-area coverage with a limited budget and low protection requirement — homogeneous steel has an obvious unit-price advantage

### 容易混淆
- vs **ballistic-plate**：the ballistic plate is a soldier-level item (an insert plate that can be swapped), ceramic composite armor is a platform-level system (large areas of vehicles and craft) — "soldier" versus "platform".
- vs **b4c-armor**：boron-carbide armor stresses the ceramic face plate material itself, composite armor stresses system design (face + backing + confinement) — "face plate material" versus "system engineering".
- vs **homogeneous steel armor**：steel armor is cheap, weldable, multi-hit resistant and field-repairable, but clearly heavier at the same protection level; composite armor is light and can be zoned by threat, yet costly and module-replaced after impact — "weight" versus "cost and maintenance".

### 选择题
How do the "face plate + backing plate" divide the work?
- A. Composite armor is all steel plate
- B. Composite armor has no adhesive layer
- C. Composite armor is not light
- D. Composite armor is a ceramic face plate plus fiber backing plate — each layer does its own strong suit

答案: D

解析: The ceramic face plate shatters and blunts the penetrator (first layer consumption), the fiber backing plate stretches and deforms to catch the fragment energy (second layer absorption) — each material does its own strong suit.

### 接下来学什么
- [[ballistic-plate]] —— the ballistic plate comparison
- [[b4c-armor]] —— the boron carbide armor comparison

### 来源
- General industry practice (as of 2026-11)