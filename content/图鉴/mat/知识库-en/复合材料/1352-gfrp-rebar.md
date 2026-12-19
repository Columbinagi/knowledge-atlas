## 1352. GFRP Rebar

- id: `gfrp-rebar`
- 主题: `t5`
- 分类: `c20`

### 是什么
GFRP rebar is a pultruded glass fiber reinforced polymer bar, commonly called glass rebar — the rebar that does not rust. Continuous glass fiber is impregnated with resin and pultruded into a rod, then the surface is made into a ribbed or sand-coated bond shape, used to replace ordinary steel rebar in concrete. It solves the disease root of steel corrosion: chloride ion (marine works, de-icing salt) and carbonation destroy the passive protection of concrete, and the swelling rust splits the concrete. GFRP rebar contains no metal, chloride has no door into it, and it is especially suited to corrosion-dominated durability design such as coastal pile foundations, salt-contaminated soil bases and de-icing salt bridge decks. The price is elastic modulus only a quarter to a fifth of steel's, with no yield plateau, so switching rebar means redoing the structural design, not equal-strength translation. Common forms are straight bars and factory pre-formed stirrups.

### 别名
Glass rebar, fiber reinforced polymer bar, FRP rebar (glass fiber type)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="GFRP rebar schematic: rust swelling on steel rebar in concrete creates a crack that climbs to the surface, while a GFRP bar with no metal gives chloride no door and stays sound; but its modulus is only a quarter and it has no yield plateau, so design must recompute"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">GFRP rebar: the non-rusting rebar</text><rect x="24" y="44" width="160" height="70" fill="var(--surface)" stroke="var(--border)"/><line x1="36" y1="96" x2="172" y2="96" stroke="var(--text-3)" stroke-width="4"/><circle cx="60" cy="96" r="3" fill="var(--orange)"/><circle cx="110" cy="96" r="3" fill="var(--orange)"/><circle cx="150" cy="96" r="3" fill="var(--orange)"/><path d="M110 92 l-4 -14 l6 -12 l-4 -14" fill="none" stroke="var(--orange)" stroke-width="1.3"/><text x="104" y="130" text-anchor="middle" font-size="12" fill="var(--orange)">Steel rusts and cracks</text><rect x="216" y="44" width="160" height="70" fill="var(--surface)" stroke="var(--border)"/><line x1="228" y1="96" x2="368" y2="96" stroke="var(--brand)" stroke-width="4"/><line x1="252" y1="92" x2="252" y2="100" stroke="var(--brand)" stroke-width="1.5"/><line x1="282" y1="92" x2="282" y2="100" stroke="var(--brand)" stroke-width="1.5"/><line x1="312" y1="92" x2="312" y2="100" stroke="var(--brand)" stroke-width="1.5"/><line x1="342" y1="92" x2="342" y2="100" stroke="var(--brand)" stroke-width="1.5"/><text x="296" y="130" text-anchor="middle" font-size="12" fill="var(--brand)">Chloride has no door — no rust</text><text x="200" y="152" text-anchor="middle" font-size="12" fill="var(--text-2)">Modulus a quarter · no yield — redesign</text><text x="200" y="168" text-anchor="middle" font-size="12" fill="var(--text-3)">Density a quarter · non-magnetic (MRI)</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Corrosion-dominated sites: switch rebar</text></svg>
```

### 一句话
No metal, no rust: chloride has no door into GFRP rebar, so seaside pile foundations and de-icing salt bridge decks bypass the disease root of rust-swelling and cracking; but modulus is a quarter of steel's and the break is brittle without yield — switching rebar is system redesign, not equal-strength translation.

### 演示注解
Figure note: the orange dots on the grey thick bar at left are rust, and the crack climbs to the surface with the swelling force; the brand-colored ribbed bar at right is GFRP, intact and crack-free.

### 正文分点
#### Never rusting is the only selling point, and the job definition
The biggest driver of concrete structure failure is rust-swelling and cracking of steel rebar: chloride seeps in, the rebar rusts and expands, the protective layer is split, and the crack accelerates corrosion. GFRP rebar has no metal, chloride does not corrode it, and seaside pile foundations, tunnels, chemical plant floors and de-icing salt bridge decks use it to bypass the disease root of rust; that is also its job definition — not a stronger rebar, but the rebar that puts durability up in corrosion-dominated scenarios. The switch is not free: elastic modulus is only a quarter to a fifth of steel's, deflection and crack width grow at the same reinforcement ratio, and design must recompute the reinforcement ratio and cover layer, sometimes enlarging the section or adding auxiliary support. Its value is counted over the whole life cycle, not per ton of unit price.

#### High in tension, weak in compression, no yield
GFRP rebar's axial tensile strength equals or even exceeds steel's, but the stress-strain curve is straight to break: no yield plateau, a brittle break, and the safety factor is taken quite differently from steel structures — one cannot count on unloading after yield. Compression and shear are markedly weaker — fiber is aligned along the axis and the transverse direction relies on resin, so under compression it buckles easily and under shear the fiber-resin interface fails first, which is why it serves mainly as tensile rebar while compression zones and shear stirrups are either not used or designed to special detailing. There is also a hidden difference in thermal expansion: along the fiber it is close to concrete, across it differs a lot, and the interface stress under temperature change must be assessed. High in tension, weak in compression, no yield is a constraint that must be written into the design file.

#### Light weight and electromagnetic neutrality
GFRP rebar has a density of about 2 g/cm³, a quarter of steel's, so at the same reinforcement ratio the member weighs less, and lifting, transport and foundation load are all lighter — real construction dividend for precast members and offshore large parts. More distinctive is non-magnetism: it does not conduct magnetic flux or generate eddy current, and magnetic observatory stations, hospital MRI rooms and subway platform induction plates use it to avoid metal rebar disturbing the field or the imaging. Electromagnetic neutrality is a door steel cannot open, and the reason such special buildings choose it rather than stainless rebar. Light weight and insulation bring one more gain: there is no electrochemical corrosion circuit, no galvanic cell forms in contact with metal, though connection and anchorage still need the non-metal system.

#### Anchorage and detailing
GFRP rebar cannot copy steel detailing: it cannot be bent on site, so stirrups and bent bars must be factory pre-formed with a bend radius per the material's allowance; laps do not rely on hooks but on sufficient bond length — ribbed, sand-coated or wound bars carry force by mechanical interlock and friction, and lap length is much longer than steel's; end anchorage uses bonded anchors or bearing plates, and it cannot be welded, nor spot-welded into a mesh like steel. The design file must state no welding, no site bending, anchorage length per the material system, and the site briefing must say it separately. The trouble in many rebar-switching projects is not the material but the steel detailing habit carried over.

### 使用场景
**什么时候用**

- Marine wharfs, salt-contaminated soil foundations, de-icing salt road sections — corrosion-dominated durability design
- Special structures needing electromagnetic neutrality (MRI, magnetic observatory stations)
- Sewage treatment tanks, chemical plant floors in acid-alkali and chloride environments — durability before unit price

**什么时候不用**

- Conventional seismic frames — no yield plateau conflicts with seismic ductility demand
- Compression- or shear-dominated members sensitive to cost — steel rebar is cheap and mature
- Projects needing welded mesh or site-bent cages — GFRP cannot be welded and should not be site-bent

### 容易混淆
- vs **hrb400**：Two generations of rebar — HRB400 steel has a yield plateau, high elastic modulus and a mature code system; GFRP rebar does not rust and is non-magnetic but brittle without ductility and low in modulus; switch rebar only where corrosion dominates.
- vs **pc-strand**：Prestressing and ordinary rebar split — steel strand is a high-strength prestressing system, while GFRP rebar is currently used mainly for ordinary reinforcement replacement; prestressed GFRP exists but anchors and relaxation are special topics.
- vs **stainless-rebar**：Both resist corrosion — stainless steel rebar keeps steel's modulus and ductility, welds and bends, but is expensive and still metal; GFRP rebar is lighter, non-magnetic and insulating, but brittle without yield and low in modulus; ductility goes to stainless, electromagnetic neutrality goes to GFRP.

### 选择题
When a coastal wharf pile foundation switches steel rebar to GFRP rebar, what must design reconsider?
- A. Elastic modulus only a quarter of steel's and no yield plateau — deflection, crack width and ductility design must be recomputed, not replaced at equal strength
- B. GFRP rebar is not strong enough
- C. GFRP rebar rusts
- D. Concrete grade must be lowered

答案: A

解析: Switching rebar is not equal-strength translation but system redesign: low modulus means more deformation, no yield means poor ductility — codes compensate by raising the reinforcement ratio and safety factor; what is bought is durability, the no-rust trait that pays back in marine environments.

### 接下来学什么
- [[hrb400]] —— the contrast of conventional steel rebar
- [[gfrp]] —— the boundary of the glass fiber composite itself

### 来源
- GB/T 26743 and other structural engineering fiber reinforced polymer rebar standard systems (general)
