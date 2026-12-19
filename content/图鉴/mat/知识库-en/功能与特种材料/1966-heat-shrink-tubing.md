## 1966. Heat Shrink Tubing

- id: `heat-shrink-tubing`
- 主题: `t7`

### 是什么

Heat shrink tubing is a polymer tube that is radiation-crosslinked first and then expanded and set to shape — heating it returns it to its birth size. Its memory comes from crosslinking: the extruded tube blank is irradiated with an electron beam or a cobalt source, which crosslinks polyethylene and other molecular chains into a three-dimensional network; the tube is then heated, softened and blown up to several times its original bore, and the expanded state is frozen in by the network. In use it is slipped over a joint or a terminal and heated with a hot air gun or an oven to the shrink temperature; the elasticity of the network pulls the tube back to its original small size and clamps it tightly around the protected part. The base material is mainly crosslinked polyethylene, with polyolefin, fluoroplastic and elastomer grades as well; specifications are graded by shrink ratio, wall thickness, whether it is adhesive-lined and by temperature class, and the color can double as a harness identifier.

### 别名

Heat shrink tube, shrink sleeve, heat-shrink sleeve

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Heat shrink tubing: radiation crosslink then shrink to clamp the joint"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Heat shrink tubing: back to its birth size</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Crosslinked + expansion memory</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Shrinks seamless and tight</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Joint insulation and sealing</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话

Heating makes it shrink and clamp a joint tight to form insulation protection.

### 演示注解

Figure note: radiation crosslinking + expansion memory.

### 正文分点

#### Shape memory from radiation crosslinking

The physical nature of shape memory is a crosslinked network plus frozen orientation. Ordinary polyethylene melts and flows when heated, but once crosslinked, chemical bonds tie the molecular chains into a three-dimensional network, so heating can only set the chain segments in motion, not make the whole material flow — it becomes an infusible elastomer. When the tube blank is expanded, the molecular chains are pulled straight and oriented around the circumference, and after cooling that deformation is locked in by the elasticity of the network; heating again into the softening or melting range lets the chain segments move again, the orientation is released and the tube recovers. Shrinking is returning to the remembered size, not melting tight, so with enough temperature and time the tube keeps shrinking all the way to the design size; with too little heat it shrinks only halfway and the wall becomes uneven — which is exactly why a hot air gun has to be rotated to heat evenly.

#### Shrink ratio and wall thickness

The shrink ratio is the ratio of the expanded inner diameter to the fully recovered inner diameter, with 2:1, 3:1 and 4:1 as the common grades: a 2:1 tube has a thicker wall and higher dielectric strength and suits joints on ordinary wire sizes; 3:1 and 4:1 shrink harder and are used to step down from a small terminal to a large harness or to cover a reducing joint — the larger the shrink, the thinner the wall is spread, so the actual wall after covering must be checked against the recovered wall thickness the maker gives. The selection sequence is maximum outer diameter of the protected part × shrink ratio ≥ expanded inner diameter, then check that the recovered inner diameter is smaller than the smallest protected outer diameter with an interference left over; also check whether the recovered wall thickness satisfies withstand voltage and abrasion. Better to take one size up with a sufficient wall than to stare only at the bore.

#### Adhesive-lined and waterproof types

An adhesive-lined tube carries a ring of hot-melt adhesive (commonly EVA) on its inner wall; when heated and shrunk the adhesive melts first and is squeezed by the tube wall into the gaps of the joint, and after cooling it forms a sealing filler — this layer is what actually keeps water out. A plain tube only relies on the wall hugging the surface, and water creeps in along the gaps of the harness; for outdoor, buried, automotive harness grommet and connector-tail use, an adhesive-lined type is generally required. Telling them apart is easy: the inner wall is glossy with a ring of adhesive, and after heating a bead of adhesive squeezes out at the ends. During installation the adhesive must be fully melted and flowing, until adhesive is seen at the end; an adhesive-lined tube that was not shrunk properly takes in water more easily than one without adhesive. The temperature resistance of the adhesive and what it bonds to must match the service environment, and high-temperature uses need the matching adhesive grade.

#### Temperature resistance and aging

The temperature figures of heat shrink tubing fall into three grades: continuous service temperature (the 125°C grade is common for radiation-crosslinked polyethylene), shrink temperature (about the 90–125°C grade, and a hot air gun usually has to go above one hundred degrees Celsius before the tube moves) and short-time temperature resistance (the peak during soldering or baking). For selection the continuous temperature must be above the highest temperature of the protected location with margin, since long high temperature keeps oxidizing the tube and makes it hard and brittle. For outdoor and strong-UV locations choose black or a weather-resistant compound; the color is for marking and also affects heat absorption. Flame-retardant grades go inside cabinets and where harnesses pass through, and the flammability class is accepted per project requirements. One more point that is easily overlooked: during shrinking the tube also recovers a few percent lengthwise, so cut lengths need an allowance, or the cover turns out short.

### 使用场景

**什么时候用**

- Wire joint insulation
- Harness marking and bundling
- Connector sealing (adhesive-lined type)
- Waterproof sealing of automotive harness grommets, connector tails and outdoor joints (adhesive-lined type)
- Cable end caps and spare cable sealing —— moisture and dust protection

**什么时候不用**

- Locations that flex dynamically —— the tube hardens after shrinking and cracks easily
- Joints that need repeated opening and inspection —— heat shrink is one-shot, so inspection means cutting it off and fitting a new one
- Locations long immersed in oil or exposed to strong solvents —— the adhesive layer and tube wall swell and fail

### 容易混淆

- vs **PVC**：Tape wrapping depends on craft and leaves seams, while heat shrink tubing shrinks into a seamless one-piece cover —— different protection levels.
- vs **heating-trace**：A heating trace conducts and heats when powered, heat shrink tubing shrinks and sets when heated —— both are radiation-crosslinked polymers.
- vs **pof-shrink**：Both names carry shrink, but the uses are far apart —— heat shrink tubing is thick-walled tube stock that clamps a joint for insulation and sealing; POF shrink film is a thin-walled packaging film that wraps goods for bundling, and wall thickness and use are not in the same league.

### 选择题

Why does heat shrink tubing shrink when it is heated?
- A. Heating makes the plastic melt, flow and tighten
- B. Elastic memory of the radiation-crosslinked network —— the expanded state is remembered, and heating pulls it back to its original size
- C. Heat shrink tubing shrinks when cold and expands when heated
- D. It shrinks because the moisture evaporates

答案: B

解析: The extruded tube is crosslinked by an electron beam into a three-dimensional network and then heated, expanded and set —— it remembers the expanded state; when heated again the elastic memory of the crosslinked network pulls it back to the original small size.

### 接下来学什么

- [[pvc]] —— PVC comparison
- [[heating-trace]] —— heating trace tape comparison

### 来源

- Industry consensus (as of 2026-10)
