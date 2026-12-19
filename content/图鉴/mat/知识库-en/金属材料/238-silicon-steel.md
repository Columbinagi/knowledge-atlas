## 238. Silicon Steel (electrical steel)

- id: `silicon-steel`
- 主题: `t1`
- 分类: `c1`

### 是什么
Silicon steel, also called electrical steel, is a low-carbon steel sheet containing 0.5–4.5% silicon, made specifically for the cores of motors and transformers. Its job is not to carry load but to conduct flux: it is magnetized and demagnetized again and again in an alternating field, leading flux from one component to another. The core role of the silicon addition is to raise resistivity and press eddy currents down; together with thin gauges and an interlamination insulating coating, the two losses of a core — hysteresis loss and eddy-current loss — can be brought down to a level acceptable in engineering. By grain orientation it divides into two classes: grain-oriented silicon steel has grains lined up along the rolling direction, with strongly directional magnetic properties, supplied for cases such as transformers where the flux direction is fixed; non-oriented silicon steel is isotropic, supplied for cases such as motors and generators where the flux rotates. Delivery is commonly a cold-rolled fully processed sheet, with thickness mainly on the order of a few tenths of a millimeter, and grades classified by core loss.

### 别名
Electrical steel, silicon steel sheet, grain-oriented / non-oriented silicon steel

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Silicon steel schematic: silicon plus thin gauge plus interlamination insulation hold eddy-current loss down; grain-oriented silicon steel aligns grains and domains for the static field of transformers, while non-oriented steel is isotropic for the rotating field of motors"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Silicon steel: two bills, two orientations</text><rect x="40" y="34" width="320" height="9" fill="var(--bg-soft)" stroke="var(--border)"/><rect x="40" y="47" width="320" height="9" fill="var(--bg-soft)" stroke="var(--border)"/><rect x="40" y="60" width="320" height="9" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="86" text-anchor="middle" font-size="12" fill="var(--text-3)">Silicon + thin gauge + insulation hold eddy loss down</text><rect x="24" y="98" width="172" height="66" fill="var(--surface)" stroke="var(--border)"/><text x="110" y="116" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Oriented · transformers</text><line x1="44" y1="136" x2="80" y2="136" stroke="var(--brand)" stroke-width="1.5"/><line x1="90" y1="136" x2="126" y2="136" stroke="var(--brand)" stroke-width="1.5"/><line x1="136" y1="136" x2="172" y2="136" stroke="var(--brand)" stroke-width="1.5"/><text x="110" y="154" text-anchor="middle" font-size="12" fill="var(--text-3)">Fixed flux · best along roll</text><rect x="204" y="98" width="172" height="66" fill="var(--surface)" stroke="var(--border)"/><text x="290" y="116" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Non-oriented · motors</text><line x1="226" y1="140" x2="246" y2="128" stroke="var(--brand)" stroke-width="1.5"/><line x1="266" y1="144" x2="282" y2="126" stroke="var(--brand)" stroke-width="1.5"/><line x1="304" y1="128" x2="324" y2="142" stroke="var(--brand)" stroke-width="1.5"/><line x1="336" y1="128" x2="354" y2="140" stroke="var(--brand)" stroke-width="1.5"/><text x="290" y="154" text-anchor="middle" font-size="12" fill="var(--text-3)">Rotating flux · isotropic</text><rect x="14" y="172" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="188" text-anchor="middle" font-size="12" fill="var(--text-2)">Grades by core loss: W30, W47... lower is better — a hard buy spec</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--brand)">In every kilowatt-hour made and moved — silicon is a tug of war</text></svg>
```

### 一句话
Silicon steel saves a core two kinds of electricity bill — hysteresis loss and eddy-current loss: silicon raises resistivity, thin gauge and interlamination insulation hold the eddy currents down; oriented steel has its grains aligned for transformers (flux fixed along the rolling direction), non-oriented is isotropic for the rotating flux of motors — the application decides the structure.

### 演示注解
Figure note: the three thin sheets with gaps at the top are the laminated core of thin gauge plus insulation; the two panels below contrast the domain arrows — one row all pointing the same way is oriented, spreading in every direction is non-oriented, matching transformers and motors respectively.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Fe</b><small>The iron matrix — the star of magnetization</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>Si</b><small>Silicon 0.5–4.5% — resistivity up, eddy loss down</small></div>
</div>
```

1. Fe (Iron base)：the soft-magnetic matrix — the source of high permeability and saturation flux density
2. Si (Silicon 0.5–4.5%)：resistivity up by an order of magnitude — eddy-current loss falls sharply and magnetostriction shrinks

### 正文分点
#### Two Losses, Two Kinds of Steel
A core in an alternating field has two losses. Hysteresis loss comes from the area enclosed by the magnetization curve — the harder a material is to magnetize and demagnetize, the more energy is burnt for nothing each cycle; eddy-current loss is the circulating current induced inside the steel sheet by the alternating flux, heated per Joule's law, and the higher the frequency and the thicker the sheet, the worse it gets. The countermeasures split into three: silicon raises resistivity so the eddy currents shrink; rolling the sheet thinner shortens the eddy-current path (eddy-current loss falls roughly with the square of thickness); an insulating coating between sheets separates the laminations from each other. The division of oriented and non-oriented steel lies here too: the flux of a transformer runs in a fixed direction along the core limb, and the grains of grain-oriented silicon steel are lined up along the rolling direction, so hysteresis loss is low; the flux of a motor rotates and every direction gets used, so only non-oriented steel will do.

#### The Two Faces of Silicon
Silicon is the main ingredient of this recipe, but more is not better. Each addition of silicon raises resistivity, lowers eddy-current loss and shrinks magnetostriction (one source of transformer noise); near 4.5% the steel is already brittle and hard, cold rolling tends to crack it and blanking burrs grow, so workability clearly worsens — that is why industrial grades usually hold silicon around 3% up to within 4.5% and then dig for performance through process. Grain-oriented silicon steel also needs inhibitors to control grain growth: a small addition of aluminium and nitrogen forms fine precipitates that pin the grains during annealing, so that the grains along the rolling direction grow preferentially — that is the route of high-permeability grain-oriented steel (HiB), with higher permeability and lower core loss but a very narrow process window.

#### Core Loss Grade Is the Commercial Grade
A silicon steel grade is essentially a loss report card: the maximum core loss per kilogram (W/kg) at the specified flux density and 50 Hz is written as a number, and the smaller the number the less electricity it wastes. A grade often carries both thickness and core loss, and which of the numbers corresponds to which item differs between makers and standard versions — at ordering, the definition in the document governs. At purchase core loss is the hard indicator, because the energy-efficiency class of a transformer or motor converts directly from it: at the same temperature rise and the same output, moving one grade lower in core loss brings no-load loss down, and the electricity saved over the years covers the price difference of the material. Permeability is the other half — a high-permeability grade lets the core section shrink, saving copper and iron, so low core loss and high permeability must be discussed together and never by one number alone.

### 使用场景
**什么时候用**

- Transformer cores (oriented), stators and rotors of motors and generators (non-oriented), ballasts and instrument transformers
- Distribution and power transformer cores — the flux runs in a fixed direction along the core limb, and oriented steel plays its advantage along the rolling direction
- Drive motors of new energy vehicles and industrial motors — high non-oriented grades, thin gauge to press high-frequency core loss

**什么时候不用**

- High-frequency switching power supplies — ferrite and amorphous alloy have lower high-frequency loss
- Severely corrosive environments — silicon steel needs coating protection

### 容易混淆
- vs **q235**：the difference between ordinary carbon steel and a functional steel — Q235 is managed for mechanics and not for magnetic properties; the steelmaking, rolling and coating of silicon steel all serve magnetic properties, and the price is a tier higher.
- vs **permalloy**：a division between power and sensitivity — silicon steel for high-power cores (high saturation flux density), permalloy for small-signal magnetic shielding (extremely high permeability).
- vs **amorphous-alloy**：grains versus no grains — amorphous alloy has no grains, higher resistivity and lower core loss, but slightly lower saturation flux density, thin and brittle strip and high cost; the two compete head-on in distribution transformers, while large power transformers and motors still mainly use silicon steel.

### 选择题
Why do transformer cores use oriented silicon steel while motors use non-oriented?
- A. Oriented steel is cheaper
- B. Oriented steel does not fit in a motor
- C. The transformer flux direction is fixed (along the core limb) — the best magnetic properties along the rolling direction of oriented steel line up exactly; the motor flux rotates and needs isotropy
- D. Non-oriented steel does not conduct

答案: C

解析: Grain orientation makes the domains along the rolling direction the smoothest — a transformer with a static field takes that dividend for free; a motor with a rotating field would have directional dead spots if it used oriented steel, so peak performance is sacrificed for uniformity.

### 接下来学什么
- [[amorphous-alloy]] —— the amorphous core contrast
- [[permalloy]] —— the high-permeability route contrast

### 来源
- GB/T 2521.1-2016《全工艺冷轧电工钢 第 1 部分：晶粒无取向钢带（片）》(general)
- Core-loss classification and the oriented versus non-oriented division are general industry practice for electrical steel (as of 2026-10)
