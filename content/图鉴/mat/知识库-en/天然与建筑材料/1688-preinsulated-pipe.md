## 1688. Preinsulated District Heating Pipe

- id: `preinsulated-pipe`
- 主题: `t6`
- 分类: `c30`

### 是什么
Preinsulated directly-buried insulating pipe is a heating pipe that composites the working steel pipe, the rigid polyurethane foam insulation layer and the high-density polyethylene outer protective pipe into one in the factory — the steel pipe carries hot water, the polyurethane insulates, the outer pipe resists soil and water, and the three layers are coaxially nested, commonly called a pipe-in-pipe. It is not the same as doing insulation on site: the insulation layer is injected by a foaming machine in the factory and shaped by a mold, with stable closed-cell rate and thickness, and on site only the joints are welded, patched and then buried directly in the soil. Urban district heating networks use it in large quantities because direct burial saves land, saves investment, has low heat loss and a short schedule compared with pipe-trench installation; the cost is that inspection and repair are difficult after burying, so the quality of joints and anti-corrosion decides the life of the whole network.

### 别名
Directly-buried insulating pipe, preinsulated pipe, pipe-in-pipe

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Preinsulated pipe: three-layer structure, direct burial"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Preinsulated pipe: the three-layer armor</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Steel pipe + PU foam + HDPE casing</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Insulation, load bearing, waterproofing</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Mainstream of urban district heating</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Joint work decides the lifespan</text></svg>
```

### 一句话
Steel pipe + polyurethane + high-density polyethylene three-layer insulating pipe, the mainstream of urban district heating direct burial.

### 演示注解
Figure note: working steel pipe + polyurethane + HDPE outer casing.

### 正文分点
#### Each layer of the three-layer structure does its own job
The three layers each have a clear division of labor: the working steel pipe bears pressure and conveys heat, with material and wall thickness selected by medium temperature, pressure and design code; the rigid polyurethane foam in the middle both insulates and bears load, keeping the steel pipe apart from the soil and propping the outer pipe under soil pressure; the outermost high-density polyethylene outer pipe resists soil, water and chemical corrosion, forming a continuous outer waterproofing. The benefit of factory production is stable quality — foaming is done under controlled conditions, with insulation thickness, density and closed-cell rate controllable; on site only joints are made, reducing the variables of site foaming quality.

#### The dual duty of the polyurethane layer
Polyurethane in a directly-buried pipe is not just in the role of insulation wool; it must do two things at once: insulate and carry soil. The thermal conductivity of rigid closed-cell foam is of the 0.03 W/(m·K) grade, the cells are closed and water cannot get in, so the water absorption rate is low; if the closed-cell rate is insufficient, the foam opens and absorbs water, and insulation performance falls off a cliff, so the closed-cell rate is a hard acceptance index, and the insulation thickness and foam density are also controlled by specification grades. The other side is mechanics: burial depth, covering soil and vehicle load all end up pressing on the insulation layer and the outer pipe, so the foam must have enough compressive strength to neither collapse nor deform the outer pipe under long-term soil pressure.

#### The tasks of the outer protective pipe
The high-density polyethylene outer protective pipe is the raincoat of this pipe system, with three tasks: blocking groundwater and moisture in the soil, resisting soil stress and chemical corrosion, and protecting the insulation layer from being scratched during transport, lowering and backfilling. Before leaving the factory it must pass an electric spark leak test, needle holes checked one by one; when welding joints on site, the patch of the outer pipe is likewise a weak point — the construction quality of heat shrinkable tape and electrofusion sleeve directly decides whether water seeps in at the joint. Once the outer pipe is damaged, the insulation layer soaks, thermal conductivity rises, the steel pipe starts external corrosion, and finally the whole pipe section fails.

#### Joints and service life
The joint is the most problem-prone place of the whole line: after the working steel pipe is welded it must be inspected and anti-corroded, then foamed on site, then covered with heat shrinkable tape or electrofusion sleeve to seal the outer pipe, and several processes are all done in the trench, heavily affected by weather and operation. The design idea of non-compensated direct burial is to let the pipe expand and contract under soil friction constraint, absorbing displacement by the deformation of the pipe itself and by bends, reducing compensators and anchor blocks, so the system is simpler and cheaper, but it demands a lot from backfill, covering soil and preheating (or cold installation). The overall life of the network can reach the thirty-year grade, on the premise that anti-corrosion, joints and insulation all hold without a broken link.

#### Direct-burial installation conditions
Direct burial is not just digging a trench and putting the pipe in. The trench bottom must be laid with a sand cushion and the pipe surroundings filled with sand, and the backfill soil must not contain stones or construction waste, or the outer pipe will be punctured; the burial depth must meet the frost line and ground load requirements, and sections with high groundwater level need dewatering or anti-floating measures; warning tape and markers are set above the pipe as required, and spacing is kept from other pipelines and structures. Non-compensated direct burial also relies on soil friction to constrain the pipe, and the density and friction properties of the backfill soil directly affect the force on the pipe, which is why direct-burial design needs structural engineers to participate.

### 使用场景
**什么时候用**

- Urban district heating networks (non-compensated direct burial design)
- District cooling and industrial heat pipelines
- Laying along urban roads where open trenching is not allowed

**什么时候不用**

- Overhead sections (rock wool with protective shell is more economical)
- High-temperature steam direct burial where the medium temperature exceeds the polyurethane range (use the steel-cased steel composite structure)
- Sections needing frequent inspection or with many branches —— many direct-burial joints and high inspection cost
- Sections with high groundwater level and strong soil corrosivity where waterproofing cannot be done —— outer protection and anti-corrosion must be solved first

### 容易混淆
- vs **rubber-insulation**：Rubber-plastic insulation material (1554) is a flexible insulation layer wrapped outside the pipe (for air-conditioning water pipes), while the preinsulated directly-buried pipe is a factory-integrated load-bearing pipe system —— a quilt put on afterwards vs a coat built in at the factory.
- vs **rock-wool**：Rock wool (1552) is fiber insulation with an outer shell for overhead pipes, while the polyurethane closed-cell foam of the directly-buried pipe sits between the working pipe and the outer pipe —— direct burial requires the insulation layer to double as a structural layer, and rock wool fails once it absorbs water.
- vs **foam-glass**：Foam glass is a closed-cell inorganic insulation material, non-combustible, water-resistant and temperature-resistant, but brittle and expensive, mostly used in deep cold and fireproof parts; the standard core material of directly-buried heating pipes is polyurethane foam, winning in forming process, cost and compressive strength —— "block insulation" and "foam-formed pipe" are not the same route.

### 选择题
Why is polyurethane foam chosen for the insulation layer of a directly-buried insulating pipe rather than rock wool?
- A. Because polyurethane is much cheaper than rock wool
- B. Because polyurethane has a higher fire rating
- C. Polyurethane closed-cell foam has low thermal conductivity and extremely low water absorption, and can also act as a structural layer under soil pressure —— direct burial requires the insulation layer to both insulate and carry soil
- D. Because rock wool cannot be purchased for direct-burial sections

答案: C

解析: Under direct burial the insulation layer must bear soil load, groundwater and heat loss at the same time —— polyurethane closed-cell foam has a thermal conductivity of about the 0.03 W/(m·K) grade, extremely low water absorption thanks to the closed-cell structure, and compressive strength sufficient to share the soil pressure; rock wool fibers fail in insulation once they absorb water —— fine overhead, unqualified for direct burial.

### 接下来学什么
- [[rubber-insulation]] —— flexible insulation comparison: rubber-plastic insulation material
- [[rock-wool]] —— overhead insulation comparison: rock wool

### 来源
- GB/T 29047 high-density polyethylene outer protective pipe rigid polyurethane foam preinsulated directly-buried insulating pipe and fittings

