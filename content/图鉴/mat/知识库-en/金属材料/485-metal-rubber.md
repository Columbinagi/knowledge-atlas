## 485. Metal Rubber

- id: `metal-rubber`
- 主题: `t1`
- 分类: `c27`

### 是什么
Metal rubber is a metal elastic body made by winding stainless steel wire into a spring shape, pressing it into a pre-formed shape, and sintering the interwoven contact points —— the damping feel of rubber, the heat resistance of metal, and the metal answer for wide-temperature-range vibration damping. It belongs to "metal-based porous elastic materials": fine metal wire is wound into springs, pressed at a designed density, and vacuum-sintered so the crossing points bond into a porous, elastic part that dissipates energy through inter-wire friction. It is neither foam nor rubber: foam metal relies on cell-wall crushing, usually one-shot; metal rubber relies on wire mesh sliding friction, and it can spring back. Common forms are damping pads, bushings, isolator cores and sealing rings; the material is mostly stainless steel wire, and wire diameter, density and node strength decide stiffness and damping.

### 别名
Metal rubber damper, wire mesh elastic body, steel wire mesh damping parts

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Metal rubber schematic: wide temperature range damping"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Metal rubber: wide-temperature-range vibration damping</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Fine wire wound spring plus sintered points</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Wire mesh elastic body</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Industry standard</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Metal rubber schematic: wide temperature range damping</text></svg>
```

### 一句话
Stainless steel wire mesh wound and sintered into an elastic body, wide-temperature-range dry-friction vibration damping.

### 演示注解
Figure note: fine wire wound plus sintered points.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Stainless steel wire</b><small>Fine wire 0.1 mm class — elastic skeleton</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="2"><b>Winding</b><small>Pre-formed winding and pressing</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="3"><b>Sintering</b><small>Sintered points — elasticity and damping retained</small></div>
</div>
```

1. Stainless steel wire：An elastic, corrosion-resistant body —— the wire diameter decides stiffness and damping class
2. Winding：Shape and density pressed as designed —— decides the load direction and stiffness curve
3. Sintering：Nodes welded but not locked —— spring back by the wire mesh, energy consumption by sliding

### 正文分点
#### The Wire Mesh Winding and Node Sintering
Fine stainless steel wire is wound into a spring body, pressed to density to pre-form, and vacuum-sintered so the inter-wire crossings are fixed —— in the "tangled wire mesh", compression makes the wires slide and rub and consume energy, and unloading relies on the elasticity of the mesh. Wire diameter, density and node strength set the performance.

Wire diameter decides the flexibility of a single wire and the number of nodes; density decides porosity and the number of contact points; sintering strength decides whether the nodes will wear through first under cyclic load. Tuned together, they give the stiffness curve you want: softer means lower density or finer wire, harder means the reverse.

#### Dry-Friction Damping Is the Mechanism
Rubber damping relies on molecular-chain internal loss (a temperature-dependent viscoelasticity), while metal rubber relies on wire-mesh dry friction (temperature-independent sliding energy loss) —— no low-temperature embrittlement, no aging, no vacuum outgassing, and it works from minus two hundred degrees to five hundred degrees.

That mechanism brings two benefits: damping does not first harden and then soften with temperature as rubber does; and in vacuum and irradiation environments there is no polymer to volatilize, which suits aerospace and vacuum equipment. The cost is that the damping curve depends strongly on pre-load and amplitude, so the design must set the working point in a stable range.

#### Porosity Is a By-Product
The interconnected pores can be oil-impregnated for self-lubrication, can filter, and can absorb sound —— but the main job is vibration damping: aeroengine pipe supports, spacecraft wide-temperature-range dampers, vacuum isolators. The positioning is "damping first, porosity second".

Porosity is usually kept at the six-to-eight-tenths level (industry convention): more porosity makes the mesh easier to compress and increases damping, but reduces load-bearing and stiffness; less porosity is the reverse. When it becomes a sealing ring, porosity must store oil and the mesh must spring back into contact; when it is a filter, the hole structure decides filtration accuracy and flow resistance. Different functions require the same process with different parameters.

#### Selection and Substitution
Selection starts from the working condition: only when the temperature goes beyond the rubber comfort zone, or there is vacuum or irradiation, or long maintenance-free life is required, does metal rubber come into play. For ordinary room-temperature damping, rubber parts are cheaper and the damping design is more mature; for high-frequency precision isolation, the high-frequency behaviour of wire-mesh friction needs dedicated design and testing, and cannot be assumed.

When ordering, three curves are more useful than a grade: the compression stiffness curve, the damping-versus-amplitude curve, and the allowable pre-load and stroke. Also state the load direction and mounting method —— metal rubber stiffness is anisotropic, the difference between the pressing direction and the transverse direction is large, and mounting it backwards changes the performance.

### 使用场景
**什么时候用**

- Aeroengine pipes and spacecraft payload damping —— wide-temperature-range working conditions
- Vacuum and cryogenic equipment isolation —— rubber embrittles and fails
- Maintenance-free long-life isolation bushings —— no polymer, no aging, no volatilization

**什么时候不用**

- Ordinary room-temperature damping —— rubber parts are cheap and mature; metal rubber has no cost performance
- High-frequency precision isolation —— wire-mesh friction high-frequency behaviour needs dedicated design
- Low-frequency large-displacement isolation —— wire-mesh stroke is limited; rubber or hydraulic dampers fit better

### 容易混淆
- vs **anti-vibration**： Rubber vibration dampers are the cost-performance king of room-temperature damping —— molecular-chain internal loss; metal rubber relies on wire-mesh dry friction, independent of viscoelasticity —— the places the temperature cannot reach (cryogenic or high temperature) are its home ground.
- vs **aluminum-foam**： Foamed aluminium is the lightweight energy-absorbing representative of porous metal (mostly cell-wall crushing); metal rubber is a wire-mesh elastic body (restorable vibration damping) —— both are porous metals, one sacrifices itself to absorb energy, the other springs back again and again.
- vs **sponge-rubber**： Sponge rubber is a foamed elastic body —— cheap at room temperature, good springback, but heat-aging, low-temperature hardening and vacuum volatilization; metal rubber is a sintered wire mesh —— expensive but wide-temperature-range and long-life. Both are porous elastic bodies; one wins on room-temperature cost performance, the other on extreme conditions.

### 选择题
Why does metal rubber still damp vibrations at liquid-nitrogen cryogenic temperatures?
- A. Metal rubber conducts heat well
- B. Rubber relies on molecular-chain viscoelasticity and fails by low-temperature glass transition; metal rubber relies on wire-mesh dry-friction sliding —— the mechanism is temperature-independent and still dissipates energy at cryogenic temperatures
- C. Liquid nitrogen hardens rubber but metal rubber is metal so it never freezes
- D. Metal rubber is cheaper

答案: B

解析: Rubber relies on molecular-chain viscoelastic internal loss —— low-temperature glass transition makes it fail directly; metal rubber damping comes from dry-friction sliding between the wires, and the mechanism is temperature-independent —— it still slides and dissipates energy at minus two hundred degrees; the wide temperature range is what the mechanism gives.

### 接下来学什么
- [[anti-vibration]] —— rubber route comparison, vibration isolation rubber parts
- [[aluminum-foam]] —— porous metal comparison, foamed aluminium

### 来源
- Industry consensus (as of 2026-11)
