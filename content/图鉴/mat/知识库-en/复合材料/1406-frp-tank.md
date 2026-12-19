## 1406. FRP Storage Tank

- id: `frp-tank`
- 主题: `t5`
- 分类: `c20`

### 是什么
FRP storage tank is a vertical or horizontal large vessel made with synthetic resin as the matrix and glass fiber as reinforcement by the filament winding process — `the strength of steel plus the corrosion resistance of plastics`, the corrosion king among chemical storage tanks and water-treatment tanks.

It is a thermosetting composite product, not a simple plastic drum: the structural layer carries hoop and axial stress with continuous glass fiber, and the liner layer uses a resin-rich formulation to isolate the medium; only with this division of labor come strength and sealing at large volume.

Common forms are vertical flat-bottom tanks, horizontal tanks and custom tanks with nozzles and manholes, with volumes from a few cubic meters to over a hundred cubic meters; resin and layup are chosen by medium and load, and delivery is mostly in one piece, lifted into place on site.

### 别名
FRP tank, glass-steel tank, wound storage tank

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="FRP storage tank schematic: a filament-wound vertical tank, corrosion-resistant liner plus load-bearing structural layer; the mainstay of chemical acid-base tanks and water treatment"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">FRP tank: the corrosion king</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Filament wound · liner + structure</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Uniform resistance · no peel-off</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Chemical tanks and water treatment</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">FRP storage tank systems (general)</text></svg>
```

### 一句话
The corrosion king among chemical storage tanks and water-treatment tanks.

### 演示注解
Figure note: filament winding · liner + structural layer + outer layer.

### 正文分点
#### Winding Process and Mechanical Design
Filament winding (FW) winds resin-impregnated continuous glass fiber onto a mandrel at a set angle and tension, then cures and demolds. Layup is allocated by stress direction: the hoop stress from internal pressure is carried by hoop winding, the axial stress is reinforced by helical winding, and the ratio of the two is fixed by design calculation.

The tank wall thickness is not guessed but back-calculated from design pressure, diameter and allowable stress by the `hoop stress formula`, then converted into the number of winding layers. Stress concentrates near heads, nozzles and supports, where local thickening or reinforcement is needed — that is why tanks of the same volume differ so much in wall thickness and weight.

The advantage of winding is continuous fiber and high strength utilization; the disadvantage is that shapes are limited to bodies of revolution, so square boxes and irregular parts need hand lay-up or compression molding.

#### Division of Labor between Corrosion Layer and Structural Layer
The tank wall works in three layers: the liner (corrosion layer) 0.5–3mm, a formulation rich in resin and poor in glass fiber that contacts the medium directly and is responsible for `no leak, no corrosion`; the structural layer (load-bearing layer) carries load with multiple wound glass layers and is responsible for `no crack, no bulge`; the outer protective layer adds a UV-resistant additive to block sunlight and wind-blown sand.

The liner is the life bottleneck of the whole tank: once a pinhole or crack appears, the medium seeps into the structural layer and strength falls with it. So works inspection is an electric spark or visual check of liner pinholes, done tank by tank rather than by sampling.

When selecting material people often ask `is this tank resistant`, but what they really ask is whether the liner resin is resistant — for the same medium, different resin grades fit different concentration and temperature ranges.

#### Application Boundary
It best suits liquid storage and transfer near ambient temperature and ambient pressure, such as acids, alkalis, salt solutions, water-treatment chemicals and sewage. In this range the advantage of `uniform corrosion resistance with no weld seam` is greatest and installation is simplest.

Beyond the boundary choose carefully: when pressure is on the high side (say above 0.6 MPa) or temperature on the high side (say above 80°C), a metal tank or a lined tank is safer, because the long-term strength and temperature resistance of resin are limited and thermal deformation and creep multiply the risk.

The design document usually also limits medium concentration, specific gravity and whether negative pressure is allowed — these are not ceremonial clauses but the premises that decide wall thickness, resin and reinforcement method. An old tank whose medium or temperature has changed cannot simply keep its old operating parameters.

#### Resin Selection and Medium Matching
Which resin the liner uses basically decides what the tank can hold. Three grades are common: orthophthalic/isophthalic unsaturated polyester is low in cost and resists ordinary acids, alkalis and neutral salts; vinyl ester is better in corrosion resistance and toughness and is the mainstay for chemical media; bisphenol A epoxy is common in high-demand cases or when composited with metal and carbon fiber.

Selection is not about who resists more, but about putting medium type, concentration, temperature and whether solvents or oxidizers are present side by side and checking each against the maker's corrosion table — beyond the listed range write `not published` and run an immersion test, never decide by experience.

The structural layer and the liner normally share a matrix or a compatible system; changing resin requires re-checking cure shrinkage and interlayer bonding, or the liner may be `corrosion resistant` yet delaminate first.

### 使用场景
**什么时候用**

- Chemical acid and alkali storage tanks
- Water-treatment chemical tanks
- Underground/above-ground oil-water separation tanks
- Storage and transfer where the medium is acid, alkali or salt solution and temperature and pressure are within the resin's applicable range (select per the corrosion table)
- Outdoor tanks needing long life and low maintenance (the outer layer resists UV aging)

**什么时候不用**

- High-pressure vessels — COPV
- High-temperature media — metal tanks
- Media containing strong solvents or oxidizers beyond the maker's corrosion table — run an immersion verification first
- Conditions needing frequent cleaning or bearing negative pressure — verify by special design, a general tank cannot be assumed usable

### 容易混淆
- vs **frp-pipe**：both FRP — the pipe does `linear transfer`, the tank does `container storage`; the division of `pipe` and `tank` forms.
- vs **frp-septic-tank**：the septic tank is a `small buried sewage tank`, the storage tank is a `large industrial vessel`; scale and standard differ.
- vs **rubber-lined carbon steel tank**：the lined tank resists corrosion by the integrity of the rubber layer; once the layer breaks, the medium attacks the steel substrate directly and corrosion runs inward from the break; the FRP tank resists corrosion through the whole wall thickness with no `one membrane` weak point, but is weaker than a steel shell in impact and compression.

### 选择题
Chemical hydrochloric acid tanks choose FRP rather than rubber-lined carbon steel tanks: what is the materials basis?
- A. FRP is lighter
- B. Carbon steel cannot be used
- C. FRP is cheaper
- D. FRP is uniformly acid resistant through the whole wall — a rubber-lined tank corrodes the carbon steel substrate as soon as the rubber layer is damaged, while FRP resists through the whole wall thickness with no `weak layer`

答案: D

解析: The corrosion resistance of a rubber-lined tank depends on the integrity of the rubber layer — any pinhole means failure; the FRP resin matrix resists acid through the whole wall thickness, `uniform protection` with no weak point.

### 接下来学什么
- [[frp-pipe]] —— pipe form contrast
- [[frp-septic-tank]] —— small tank contrast
- [[composite-manhole]] —— manhole cover contrast

### 来源
- Industry general convention (as of 2026-11)
