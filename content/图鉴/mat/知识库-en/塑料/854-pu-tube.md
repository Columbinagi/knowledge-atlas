## 854. PU Pneumatic Tubing

- id: `pu-tube`
- 主题: `t2`
- 分类: `c11`

### 是什么
PU pneumatic tubing is flexible air tubing extruded from thermoplastic polyurethane (TPU), the thin tube most often seen in factory automation air circuits. It puts "elasticity" and "flex resistance" together: the wall is thin yet springs back, so when pushed into a push-in fitting the tube end expands and, released, grips the barb again — airtight and repeatedly pluggable at once; repeated bending and moving with a robot arm do not easily flatten or crack it. The common formula is polyester-type TPU — its balance of oil and hydrolysis resistance suits compressed air carrying oil mist better than the polyether type, and the "blue tubing" heard on shop floors is mostly this class. Sizes are graded by outside diameter, with 4–16 mm the common range, matching the standard-part system of push-in fittings, valve islands and cylinders. Its pressure range is the low-pressure pneumatic class; it must not be taken for hydraulics. When selecting, quote three numbers to the supplier — outside diameter, inside diameter and wall thickness — with colour and hardness graded separately; it is a consumable part, with life assessed by flex cycles and pressure class.

### 别名
Pneumatic tubing, TPU air tube, PU tubing

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="PU pneumatic tubing: cylinder and valve line"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">PU tube: the blue blood vessel of air</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Elastic memory: smooth plugging</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Automation line air circuits</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Smooth plugging, a hundred thousand flexes</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">PU pneumatic tubing: cylinder and valve line</text></svg>
```

### 一句话
The blue blood vessel of the air line — a pneumatic connection that plugs smoothly and survives a hundred thousand flexes.

### 演示注解
Figure note: elastic memory makes plugging smooth.

### 正文分点
#### The selection logic of the polyester type
TPU divides into polyester and polyether systems: the polyester type's ester groups give stronger polar interaction, with good oil, abrasion and tear resistance, but weaker hydrolysis resistance; the polyether type's ether links resist hydrolysis well and stay pliant when cold, with slightly less oil and heat resistance. Shop compressed air generally carries oil mist, and the polyester type tolerates oil better, which makes it the mainstream choice for pneumatic tubing. But "weaker hydrolysis resistance" is a real short board: under high heat and humidity, long soaking in water, or frequent contact with water-soluble cutting fluid, the polyester type hydrolyses and degrades, going soft and tacky. So selection must ask about the medium: for a pure air line or an oil-mist line choose the polyester type; for damp, moisture-heavy or frequently washed places look at the polyether type or a composite structure. Equipment makers often keep both on the shelf and swap per site medium. When the site medium is unclear, start with the polyester type.

#### Sizes and the push-in fitting system
Outside diameter 4–16 mm is the common range, combined with inside diameter and wall thickness, and selection looks at the fitting first: push-in fittings recognise the tube by outside diameter and seal by O-ring and barb, so outside diameter tolerance and roundness matter more than inside diameter. Cutting the tube and plugging it in on the spot assumes a cut that is square, vertical and burr-free — use a dedicated tube cutter rather than a utility knife, because a slanted cut leaks and a burr cuts the O-ring. Line design also needs clamps and drag chains: fix the static run with clamps at set spacing, and route the moving run through a drag chain with bending allowance to spare. Do not choose tube size by "it fits"; calculate by flow: too small a bore and too long a run bring pressure drop and the cylinder moves slower, so size the inside diameter back from flow and response time. Overlong runs need the pressure drop calculated, and if needed one size up — do not force it by raising the pressure.

#### The flexibility of a small bend radius
A small minimum bend radius is PU tubing's core advantage over nylon and steel tube: in tight spaces it can follow the structure, and wrapped over a robot joint it moves without flattening or losing air. But "it can bend" is not "bend it anywhere": repeated bending concentrated at one point fatigues and cracks it, and the correct practice is to spread the bend over a longer arc, never tighter than the nominal minimum bend radius, with a spring guard or an elbow where needed. Dynamic applications (drag chains, robots) need a grade with a higher flex life, and assembly should avoid tension and twist — twist shears the tube at the fitting and is a common source of leaks. Temperature also affects flexibility: cold makes it stiff and the bend radius larger, heat accelerates ageing, so outdoor and cold-store cases need their own check. A pressure-hold leak check after assembly saves trouble.

#### The trade-offs against PA and PE tube
Pneumatic lines also commonly use nylon (PA) tube and polyethylene (PE) tube, and the choice logic is "flexibility or pressure and heat". PA tube is stiff, one step higher in pressure and heat resistance, suited to fixed runs and higher pressure, but hard, with a large bend radius, and repeated bending easily stress-cracks it; PE tube is cheap and chemically resistant but has poor rebound and low pressure resistance; PU tube wins on flexibility and elastic memory, and fits moving runs and repeated plugging best. Rubber hose (for example fibre-braided hose) addresses higher pressure, heat and abrasion, at higher price and weight. The selection order is usually: fix pressure and medium first, then whether the run must move, then price last — put PU tube on an over-pressure or high-heat job and it does not leak at first but bulges or ages later. When prices are close, choose by medium and by the need to move.

### 使用场景
**什么时候用**

- Air connections for cylinders and solenoid valves
- Vacuum suction cup lines
- Automation lines and robot air circuits
- Dense piping inside control cabinets — many bends, tight space, frequent rewiring
- Robot end effectors and suction cup circuits — moving runs with flex resistance

**什么时候不用**

- High-pressure hydraulics — the domain of wire-braided hose
- Hot environments (near ovens, hot runners) — TPU's heat resistance is limited
- Long immersion or high-humidity condensation — hydrolysis risk for the polyester type

### 容易混淆
- vs **hydraulic-hose**：hydraulic hose is wire-braided and carries high pressure (oil / 25 MPa+), PU tube has a thin wall and carries low-pressure air (0.8–1 MPa) — "hydraulic high pressure" versus "pneumatic low pressure".
- vs **tpu**：TPU (554) is the elastomer resin itself, PU tube is the extruded product form — "resin" versus "tube".
- vs **pa12**：nylon tube is one step higher in pressure and heat resistance and stiffer, suiting fixed runs; PU tube is more flexible with better rebound, suiting moving runs and repeated plugging — "rigid fixed" versus "flexible pneumatic".

### 选择题
Why does PU tube plug in smoothly?
- A. PU tube carries high-pressure hydraulics
- B. PU tube is a vulcanised rubber part
- C. PU tube cannot bend
- D. Good elastic memory — the tube end expands then springs back to grip the barb, so airtightness and plugging both come

答案: D

解析: PU has good elastic memory — the tube end expands and springs back to grip the fitting barb, so airtightness and repeat plugging come together; abrasion and flex life are long.

### 接下来学什么
- [[hydraulic-hose]] —— hydraulic hose comparison
- [[tpu]] —— TPU comparison

### 来源
- Industry-general scope (as of 2026-11)
