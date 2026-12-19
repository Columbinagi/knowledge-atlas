## 1432. Plastic Lined Steel Pipe

- id: `lined-steel-pipe`
- 主题: `t5`
- 分类: `c21`

### 是什么
A plastic lined steel pipe is a two-layer composite pipe of "steel pipe + plastic liner pipe": the outer steel pipe is sized as a pressure pipe, and the bore is lined with a PE, PP-R or PVC plastic pipe so that the medium touches only the plastic layer. It is the division of "steel shell takes outside force, plastic prevents corrosion" — the steel pipe provides stiffness, pressure capacity and resistance to mechanical damage, while the plastic liner handles chemical corrosion resistance, anti-scaling and lower flow resistance. Unlike "coating the inside with plastic", lining means inserting a separate plastic pipe and then flanging it to fix, so the liner has thickness and can be formed on its own, giving more reliable corrosion and wear resistance. Common forms are fixed-length straight pipes with flange, groove or thread joints; fittings must be specially lined too, and the continuity of the liner often decides the life of the whole line more than the pipe itself does.

### 别名
Steel-plastic lined pipe, PE-lined steel pipe, lined composite pipe

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Plastic lined steel pipe: steel shell with a plastic liner, double protection for industrial fluids"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Lined steel: steel bears, plastic protects</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Steel shell + PE/PP-R liner</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Impact + corrosion: double protection</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Safe transfer of industrial fluids</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">CJ/T 136 related system (general)</text></svg>
```

### 一句话
The "double insurance" pipe for industrial water and chemical fluids.

### 演示注解
Figure note: steel pipe outside, PE/PP-R liner inside.

### 正文分点
#### Composite process of steel pipe + plastic liner
The process has two routes: cold-draw lining pulls a plastic pipe slightly larger than the steel bore down to a smaller diameter, pushes it in, and lets the plastic spring back against the wall; hot lining heats and softens the plastic pipe, inserts it into the steel pipe, then inflates it with compressed air or steam to fit, and it grips tight as it cools and shrinks. A liner that does not fit tight will bulge and let water in, so before lining the steel bore must be descaled and degreased, and after lining the pipe end is flanged so that the medium cannot creep from the end face between steel and plastic. The two keys of composite quality are "tight fit" and "flange seal": the first decides whether the liner collapses, the second whether corrosion starts from the gap at the pipe end. Every finished pipe must be checked for liner damage, wrinkling and debonding.

#### Engineering logic of double protection
Failure risks of an industrial line come in two kinds: mechanical (impact, crushing, settlement, external corrosion) and chemical (medium corrosion, scaling, electrochemistry). A pure plastic pipe fears the first, a pure steel pipe the second, and the lined steel pipe gives each risk its own layer: the steel pipe outside takes mechanical damage and support, the plastic layer inside takes medium corrosion. This "share by layer" idea is very practical on an industrial site — forklifts, tools and hard contact with supports in the workshop cannot hurt the plastic layer; however corrosive the medium, it only attacks the plastic surface. But "one layer fails, the other backs it up" has a premise: the liner must not break; once it is punctured or the flange cracks, the medium seeps into the steel-plastic interface and the steel corrodes faster than a bare pipe, so liner integrity must be checked on every pipe.

#### Application limits
The limits of a lined pipe are set jointly by what "steel" and "plastic" can each do. In temperature the plastic liner is the weak side: PE and PP-R each have their own service temperature range, beyond which they soften and deform, and the exact upper limit is per the product documents; in medium, strong acids and strongly oxidizing media attack PE and PP-R liners, so selection must be checked against the chemical resistance table of the liner material. Another often overlooked limit is connection: flange, groove and thread joints must use dedicated lined fittings, and after field cutting the end must be flanged or re-lined; once the liner continuity is broken at a joint, the whole line starts to corrode there. The life of a lined pipe therefore often depends not on the pipe body but on the number of joints and the quality of workmanship.

#### How to choose the liner material
The liner material is judged on three things: medium, temperature and cost. PE has a wide corrosion resistance, good toughness and a low price, the usual choice for water and general chemical fluids; PP-R endures slightly higher temperature and is a little stiffer, suitable for hotter water or process fluids; PVC resists corrosion but has low temperature resistance and high brittleness, mostly used for room-temperature corrosive media and drainage. The chemical resistance tables of the three differ: a medium that is fine on PE may not be fine on PVC — do not treat them all as "just plastic". The selection order is to fix temperature and medium, screen the usable materials, then compare fitting availability and cost; the liner material of fittings and flanges must match the pipe body, since a mix leaves a weak spot at the joint.

### 使用场景
**什么时候用**

- Chemical fluid transfer (other than strong acids and alkalis)
- Industrial circulating water pipes
- Compressed air pipes
- Piping systems such as industrial circulating and cooling water, at moderate temperature and needing corrosion resistance
- Corrosive medium lines above ground or buried, with a risk of mechanical impact

**什么时候不用**

- Strong acids (PE is attacked too)
- High temperature (>80°C)
- Temporary lines needing frequent dismantling and modification — the joint liner is hard to restore
- High-vacuum or strong negative-pressure systems — the liner may debond or collapse

### 容易混淆
- vs **psp-pipe**：PSP "steel wire mesh embedded in the PE wall (co-extruded as one)", lined steel pipe "a plastic pipe inserted into a steel pipe (mechanical lining)" — completely different processes.
- vs **pe100**：pure PE pipe "all plastic, no steel shell", lined steel pipe "still has a steel pipe outside to take mechanical damage" — safer when buried.
- vs **frp-pipe**：FRP pipe "all composite, corrosion resistant and light", lined steel pipe "steel shell + plastic liner, steadier in pressure and impact"; the former fears rigid point loads, the latter has steel as its bone.

### 选择题
What is the core engineering reason for choosing a plastic lined steel pipe instead of a pure PE pipe for industrial circulating water?
- A. The lined pipe is cheaper
- B. The lined pipe is lighter
- C. The industrial environment has "mechanical impact + UV + rodents" — a pure PE pipe is easily damaged; the steel shell takes mechanical damage and the plastic liner takes corrosion — "double protection"
- D. PE cannot carry water

答案: C

解析: The "mechanical risk" of an industrial environment is the fatal weakness of a pure plastic pipe — hit by a forklift, struck by a tool or bitten by a rat, it breaks; the steel shell is the "mechanical insurance" and the liner the "chemical insurance".

### 接下来学什么
- [[psp-pipe]] —— the steel wire pipe comparison
- [[pe100]] —— the pure PE pipe
- [[frp-pipe]] —— the FRP pipe comparison

### 来源
- CJ/T 136 plastic-lined composite steel pipe system (general)