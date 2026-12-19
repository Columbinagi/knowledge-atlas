## 1732. Terfenol-D Magnetostrictive Material

- id: `terfenol-d`
- 主题: `t7`

### 是什么
Terfenol-D is a terbium-dysprosium-iron (Tb-Dy-Fe) intermetallic compound made of three elements — terbium (Tb), dysprosium (Dy) and iron (Fe) — formally named after them, and its industrial grade is usually written as Tb0.3Dy0.7Fe2 and the like; it is the representative of giant magnetostrictive materials (GMM). Magnetostriction means that in a magnetic field the magnetic domains turn and the crystal lattice deforms with them, so the bar macroscopically lengthens or shortens; Terfenol-D's strain is about two orders of magnitude above traditional nickel-based material, it moves when current is applied and returns when current is cut, with no gears and no friction, which earns it the name "magnetic muscle". Its output force is large, its response fast and its positioning repeatable, but the polycrystalline bar is brittle and the heavy rare earths make it expensive, so engineering use needs a preload stress and a bias field to work stably — a material that is very capable and demanding to serve.

### 别名
Terbium-dysprosium-iron, giant magnetostrictive material (GMM)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Terfenol-D magnetostrictive material schematic: a current-driven field aligns the magnetic domains and cumulative lattice deformation becomes macroscopic elongation, the strain about two orders of magnitude above nickel; the voice of low-frequency high-power sonar transducers, brittle and costly so it needs preload protection, yielding high frequency to piezoelectric ceramics"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Terfenol-D: magnetic muscle</text><rect x="20" y="44" width="110" height="22" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><line x1="35" y1="55" x2="43" y2="49" stroke="var(--text-3)" stroke-width="1.5"/><line x1="60" y1="49" x2="68" y2="57" stroke="var(--text-3)" stroke-width="1.5"/><line x1="90" y1="55" x2="98" y2="49" stroke="var(--text-3)" stroke-width="1.5"/><text x="75" y="84" text-anchor="middle" font-size="12" fill="var(--text-3)">Off: random, original</text><text x="160" y="40" text-anchor="middle" font-size="12" fill="var(--text-2)">Coil on · field</text><line x1="140" y1="55" x2="180" y2="55" stroke="var(--border)" stroke-width="1.5"/><polygon points="178,50 178,60 186,55" fill="var(--border)"/><rect x="190" y="44" width="170" height="22" fill="var(--brand)"/><line x1="205" y1="55" x2="225" y2="55" stroke="var(--on-brand)" stroke-width="1.5"/><line x1="237" y1="55" x2="257" y2="55" stroke="var(--on-brand)" stroke-width="1.5"/><line x1="269" y1="55" x2="289" y2="55" stroke="var(--on-brand)" stroke-width="1.5"/><line x1="301" y1="55" x2="321" y2="55" stroke="var(--on-brand)" stroke-width="1.5"/><line x1="333" y1="55" x2="345" y2="55" stroke="var(--on-brand)" stroke-width="1.5"/><text x="275" y="84" text-anchor="middle" font-size="12" fill="var(--brand)">On: aligned, bar extends</text><text x="200" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Magnetostriction strain comparison</text><text x="84" y="126" text-anchor="end" font-size="12" fill="var(--text-3)">Ni</text><rect x="90" y="116" width="16" height="12" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="112" y="126" text-anchor="start" font-size="12" fill="var(--text-3)">1×</text><text x="84" y="144" text-anchor="end" font-size="12" fill="var(--text-2)">Terfenol-D</text><rect x="90" y="134" width="160" height="12" fill="var(--brand)"/><text x="256" y="144" text-anchor="start" font-size="12" fill="var(--brand)">≈100× (two orders)</text><text x="200" y="166" text-anchor="middle" font-size="12" fill="var(--text-2)">Sonar's voice; ultrasonic machining, precision valve</text><text x="200" y="182" text-anchor="middle" font-size="12" fill="var(--text-3)">Brittle, costly: preload the rod; HF goes to piezo</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Frictionless electric muscle — magnet low, piezo high</text></svg>
```

### 一句话
Current in a field aligns the magnetic domains and cumulative lattice deformation becomes macroscopic elongation — the strain is about two orders of magnitude above nickel, and cutting the current returns the bar, so it is a frictionless electronic muscle; low-frequency high-power sonar uses it as its voice, at the price of rare-earth cost and a brittle bar.

### 演示注解
Figure note: the two bars on the top row are the current-on/current-off contrast — random arrows become aligned arrows and the bar stretches with them; the two strain bars in the middle show the two-orders-of-magnitude gap at a glance, and the bottom row gives the applications and the weak points.

### 正文分点
#### Magnetostriction, the amplified version
The physical basis of magnetostriction is the magnetic domain: the material holds many domains whose magnetization directions differ and whose shapes are slightly distorted; an applied field turns the domains into one direction and the whole lattice elongates. Terfenol-D made this effect engineering-usable — under a suitable preload the polycrystalline bar reaches a strain of about 1000 ppm (around one part in a thousand), about two orders of magnitude above the few dozen ppm of nickel; a bar a hundred millimeters long extends a few tenths of a millimeter, small displacement but large force and a response as fast as the millisecond class. It has no gears and no friction pair, moves when current is applied and returns when current is cut, and repeat positioning is controlled by the field, so it suits precision actuation rather than long-stroke driving.

#### Sonar is where it made its name
Sonar is where Terfenol-D made its name: low-frequency sound travels far in water, and low-frequency high-power transmission needs a large-volume, large-amplitude transducer — the magnetostrictive bar beats piezoelectric ceramics in the low band, so it is used in ship sonar and ocean survey. It is also used in ultrasonic machining, fuel injectors, precision valves and active vibration dampers: the common point of these cases is a small stroke (the micron class), a large output force and no demand for very high frequency response. The division of labour with piezoelectric ceramics is clear — piezo wins on high frequency, small power and precision displacement, magnetostriction wins on low frequency, high power and heavy load, and "magnetics for low, electrics for high" is the industry's selection rule.

#### Brittleness and cost are two bills
Both bills are real. The first is price: Terfenol-D contains terbium and dysprosium, two heavy rare earths with scarce reserves and expensive separation, so its unit price per kilogram is far above ordinary structural steel and piezoelectric ceramics, and a project with large consumption must cost it first. The second is brittleness: the polycrystalline bar is an intermetallic compound, very brittle at room temperature and low in tensile strength, so a preload stress must be applied or it will be pulled apart in a strong field — the device therefore needs preload springs and a magnetic circuit, a more complex structure than a piezo stack. Magnetostriction is also temperature-sensitive, and thermal drift must be compensated by a bias field and closed-loop control — "large strain is for sale, peace of mind is not".

#### How to select, how to substitute
Selection looks at three coordinates first: how much displacement, which frequency band, how much cost is acceptable. Micron-class displacement with low-frequency large output suggests magnetostriction; high frequency with small displacement suggests piezo; a centimeter-class long stroke should go straight to a solenoid or a motor, not be forced out of a functional material. The most often cited substitution is Galfenol (iron-gallium alloy): its strain is one grade lower (a few hundred ppm), but it contains no heavy rare earth, is cheaper, and can be rolled, welded and is tough, so it can be made into thin sheet and composite structures — "take terbium-dysprosium-iron for extreme strain, take iron-gallium for processability and cost".

### 使用场景
**什么时候用**

- Low-frequency high-power sonar transducers, fuel injector and precision valve actuation, active vibration-damping actuators
- Precision micro-displacement stages and optical mirror actuation — no gap, no friction, suited to nanometer-class positioning
- Active vibration control and vibration energy harvesting — the effect is reversible, so it also generates and senses under load

**什么时候不用**

- High-frequency precision drive — piezoelectric ceramics have the better frequency response
- Cost-sensitive high-volume actuation — a motor solution is cheaper
- Drive that needs a long stroke — it gives only micron-class displacement, and the stroke must be amplified by a mechanism

### 容易混淆
- vs **PZT piezoelectric ceramic**：two transduction routes, magnetic drive and electric drive — Terfenol-D wins on low frequency and high power, piezo on high frequency and precision; "magnetics for low, electrics for high".
- vs **Nickel (the ancestor of magnetostriction)**：the strain differs by two orders of magnitude — nickel has largely withdrawn from precision transduction and survives only in cheap ultrasonic cases.
- vs **Galfenol (iron-gallium alloy)**：both are magnetostrictive, and iron-gallium is one grade lower in strain (a few hundred ppm) but has no heavy rare earth, is processable and weldable and tough; "extreme strain takes terbium-dysprosium-iron, cheap and processable takes iron-gallium".

### 选择题
A low-frequency high-power sonar transducer chooses Terfenol-D rather than piezoelectric ceramics. The key consideration is?
- A. Terfenol-D is cheaper
- B. Terfenol-D is harder
- C. The magnetic field is more environmentally friendly
- D. Higher energy density and power capacity in the low band — the magnetostrictive vibrator wins on large displacement at low frequency

答案: D

解析: Transducer selection looks at band times power — piezoelectric material has small displacement and excels at high frequency; Terfenol-D has large strain and pushes out high-power sound at low frequency, which is exactly what long-distance sonar needs.

### 接下来学什么
- [[pzt]] —— the piezoelectric-route counterpart
- [[niti-sma]] —— another class of functional material that "moves"

### 来源
- The strain magnitude of magnetostriction and the sonar application are the common position of the functional materials industry (as of 2026-10)
