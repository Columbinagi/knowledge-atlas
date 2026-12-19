## 378. Single Crystal Superalloy

- id: `single-crystal-superalloy`
- 主题: `t1`
- 分类: `c1`

### 是什么
A single crystal superalloy is that class of nickel base superalloy where "a whole blade is one single grain" — directional solidification grows a single orientation grain out of a grain selector, with the blade axis aligned to the [001] dendrite direction. It is a cast nickel base superalloy, with a γ matrix (a face centered cubic nickel solid solution) and strengthening from the precipitation of large amounts of the γ′ phase (ordered phases such as Ni3Al), and it is the main material for high pressure turbine blades and nozzle guide vanes in advanced aero engines. With no grain boundaries there is no weakest link for high temperature creep, and the working temperature rises another 30–50°C over directionally solidified columnar crystals — the cornerstone of turbine inlet temperature in advanced engines. It is delivered as a precision casting blank with ceramic core internal cavities, followed by solution treatment and aging plus coating, and it is never forged.

### 别名
Single crystal blade alloy, single crystal nickel base alloy, SC superalloy

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Single crystal superalloy at a glance: a grain selector takes one orientation out of the columnar grains and grows it through the whole blade — removing transverse grain boundaries multiplies creep life and pushes the melting point usage toward 0.85; the [001] orientation runs along the blade axis; hollow film cooling plus a thermal barrier coating lets turbine inlet temperature of the 1700 degree class exceed the alloy melting point"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Single crystal blade: one grain, higher heat</text><rect x="18" y="40" width="164" height="66" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="100" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">Conventional: many grains</text><circle cx="70" cy="84" r="9" fill="var(--text-3)" opacity="0.7"/><circle cx="95" cy="78" r="8" fill="var(--text-3)" opacity="0.5"/><circle cx="120" cy="88" r="9" fill="var(--text-3)" opacity="0.6"/><text x="100" y="100" text-anchor="middle" font-size="12" fill="var(--red)">Boundaries: creep fast lane</text><rect x="218" y="40" width="164" height="66" rx="6" fill="var(--brand)" stroke="var(--brand)"/><text x="300" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-brand)">Single crystal: one grain</text><text x="300" y="80" text-anchor="middle" font-size="12" fill="var(--on-brand)">One orientation grown</text><text x="300" y="95" text-anchor="middle" font-size="12" fill="var(--on-brand)">No boundaries · long life</text><line x1="182" y1="73" x2="216" y2="73" stroke="var(--border)" stroke-width="1.5"/><text x="200" y="130" text-anchor="middle" font-size="12" fill="var(--text-3)">[001] axis aligned with load — anisotropy as a design asset</text><rect x="14" y="148" width="372" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="165" text-anchor="middle" font-size="12" fill="var(--text-2)">High pressure turbine blades · vanes · SC generations</text><text x="200" y="194" text-anchor="middle" font-size="12" fill="var(--brand)">Inlet 1700°C above melting point — film cooling and TBC</text><text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Six figure price per blade — saved cooling air pays it back</text></svg>
```

### 一句话
The grain selector lets the blade grow from a single grain: grain boundaries, the fast lane of creep, are wiped out — the working temperature rises another step over directionally solidified columnar crystals, and this is the end point material of the aero engine "hotter" race.

### 演示注解
Figure note: the left box shows the boundary fast lane of many grains, the right box the highlighted single crystal growth; the middle line names the orientation design, and the bottom row explains the cooling combination that keeps the turbine inlet above the melting point.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Selector</b><small>Spiral selector picks one orientation</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>Directional growth</b><small>Gradient pulls one whole crystal</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="3"><b>Solution + aging</b><small>Cuboidal γ′ strengthening phase</small></div>
</div>
```

1. Selector (spiral grain selector)：lets only one grain of the right orientation "through the gate"
2. Directional growth (Bridgman method)：unidirectional solidification under a high temperature gradient, one grain for the whole blade
3. Solution and aging (heat treatment)：the γ′ (Ni3Al) cuboidal strengthening phase in regular array — the other pillar of creep strength

### 正文分点
#### Grain Boundaries Are the Weak Point
High temperature creep cracks initiate and grow along grain boundaries — the strength ceiling of conventional polycrystal blades is locked by them. At high temperature a grain boundary is both a fast path for atomic diffusion and a concentration site for void nucleation and boundary sliding, and a blade under centrifugal stress over long service usually fractures from a transverse boundary first. Once the single crystal removes every boundary, the alloy can drop the boundary strengthening elements (boron and hafnium) and raise the incipient melting temperature, lifting the working temperature by 30–50°C in one move — the extreme case of "structure decides properties". The price is that properties become anisotropic: creep strength is highest along [001] and weaker transversely, so design must align the principal stress direction with the crystal orientation.

#### The Evolution Logic of Three Generations
First generation (the PWA1480 class) → second generation (the CMSX-4 class, with about 3% rhenium) → third generation (higher rhenium content): each generation lifts the temperature by roughly another 25–30°C — rhenium is the "temperature currency" of solid solution strengthening and structural stability, and it is where the bulk of a single crystal alloy's price sits. Rhenium atoms diffuse slowly in the γ matrix and can hold back γ′ coarsening and dislocation climb; but too much precipitates rhenium rich topologically close packed (TCP) phases and actually hurts toughness, so past the third generation the composition window grows ever narrower. Rhenium is a scarce metal, single crystal blades cost in the hundreds of thousands, and yield is another major cost — stray grains, recrystallization and dimensional deviation all scrap a whole blade.

#### The Conspiracy With Cooling Technology
The single crystal blade body cannot withstand 1700°C class gas on its own — the blade is made hollow with internal cooling air, film cooling holes on the surface blow cold air out to "shield the body", and a thermal barrier ceramic coating is applied outside: material plus structure plus coating in a trio let the alloy serve above its melting point. The cooling air comes from the compressor and consumes part of the compression work, so "saving cooling air" is "saving fuel": the single crystal lifts the alloy's temperature capacity so that the cooling design finally has margin to cut the air flow. The thermal barrier coating is commonly zirconia based, using low conductivity to press the metal substrate temperature down, at the price of spalling — bond strength and spray process control are the key.

### 使用场景
**什么时候用**

- High pressure turbine blades and nozzle guide vanes of advanced aero engines
- Hot section blades of heavy duty gas turbines
- Hot section rotating parts of aero and gas turbines where long creep life comes first — when cooling and coatings are already at their limits, the single crystal is the last "material card"
- Small batch, high value added cases that can accept a hundred-thousand level unit cost and a long precision casting cycle

**什么时候不用**

- Non hot section load-bearing parts — polycrystal alloys are far cheaper
- Low cost civil engines — directionally solidified columnar alloys offer better value
- Hot section parts needing welding, repair welding or rework — a single crystal recrystallizes after welding and the rework window is extremely narrow

### 容易混淆
- vs **gh4169**：the division between polycrystal disks and single crystal blades — GH4169 serves disks and shafts (polycrystal, forgeable, the 650°C class), the single crystal serves blades (cast single crystal, the 1100°C class); in one engine each holds a stretch of the temperature spectrum.
- vs **directionally solidified columnar alloy (DS)**：DS removes transverse boundaries but keeps longitudinal ones — the single crystal is its next step, one class more expensive and about 30°C hotter; low cost civil engines often stop at DS.
- vs **equiaxed cast alloy**：the bottom step of the cast blade spectrum — polycrystal equiaxed, cheap, uniform in all directions, used at the cold end or in low stress hot sections; DS removes transverse boundaries and the single crystal then removes longitudinal ones, so temperature capacity climbs step by step and so does price, and choosing the step is asking "is the temperature margin worth the money".

### 选择题
A single crystal blade costs several times a directionally solidified columnar blade — where does the "temperature increment" it buys come from?
- A. Higher aluminum content
- B. Removing grain boundaries lets the alloy drop boundary strengthening elements and raise the incipient melting temperature, so creep life under the same stress is markedly longer — equivalent to a working temperature lift of 30–50°C
- C. The surface is smoother
- D. Lower density

答案: B

解析: Grain boundaries are the weak link of high temperature creep; the single crystal not only removes them but frees the composition design (no more boron or other boundary strengtheners), so incipient melting temperature and high temperature strength rise together — this is a temperature dividend at the structural level.

### 接下来学什么
- [[gh4169]] —— the polycrystal disk alloy of the same engine
- [[ablative-material]] —— the other extreme of one-shot thermal protection
- [[sic-substrate]] —— the high temperature ceramic family comparison

### 来源
- Industry general wording (as of 2026-10)
