## 1448. Quartz Fiber

- id: `quartz-fiber`
- 主题: `t5`
- 分类: `c20`

### 是什么
Quartz fiber is a wave-transmitting fiber drawn from high-purity silicon dioxide — "the transparent window of a radome": dielectric constant 3.78 with very low loss, the wave-transmitting workhorse of missile radomes and antenna windows, with stable dielectric performance at high temperature. The raw material is quartz rod or high-purity quartz sand, melted at high temperature and drawn into filament, with silicon dioxide purity above 99.9% and impurities (especially alkali metals) pressed to the very low level — impurities push dielectric loss up. It is the "functional" branch of inorganic fiber: mechanical properties are not outstanding, and the value is in the electromagnetic-plus-thermal combination. Common forms are continuous yarn, cloth, chopped fiber and needle mat, mostly combined with low-dielectric resin or quartz glass matrix into radomes, antenna windows and heat-blocking wave-transmitting parts. Its temperature resistance plus dielectric performance make it hard to replace where "transmit waves and take heat" are both required.

### 别名
Quartz fiber, high-purity silica fiber

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Quartz fiber: wave-transmitting composite fiber"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Quartz fiber: radome window</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Low dielectric, low loss</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Missile antenna windows</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">3.78 dielectric, very low loss</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Quartz fiber: wave transmitting</text></svg>
```

### 一句话
Dielectric 3.78 and very low loss — the wave-transmitting workhorse of a radome that "sees the enemy".

### 演示注解
Figure note: low dielectric and low loss.

### 正文分点
#### The dielectric account of wave transmission
SiO2 purity above 99.9% — dielectric constant as low as 3.78 and loss tangent in the 0.0001 grade, so the hard specs of wave transmission are all met. The dielectric constant decides the propagation speed of the electromagnetic wave in the material and the reflection ratio, and the loss tangent decides how much energy is absorbed in passing; the smaller both figures, the more "transparent" the radome is to the radar signal. The advantage of quartz fiber is that both are low, and vary gently with temperature. But the dielectric of a radome is not the fiber's business alone: resin content, porosity and water content all pull the dielectric constant up, so a wave-transmitting part must use low-dielectric resin, control cure quality and be sealed against moisture. Design usually calculates thickness by the dielectric of "fiber + resin" as a whole, chasing the best transmittance in a given frequency band. Dielectric must be measured on the cured product with the resin content given; test-piece data cannot be carried over directly.

#### No deviation at high temperature
1100°C high temperature and the dielectric performance is still stable — the high-temperature window of a hypersonic radome re-entering the atmosphere holds. In high-speed flight the leading edge of the radome is aerodynamically heated, and at that temperature most organic materials have long decomposed, their dielectric performance drifting with them; quartz fiber is an inorganic oxide with a good temperature base, and only a suitable matrix brings that stability out. Engineering also looks at thermal expansion and thermal shock: the radome goes from ground to altitude through sudden cold and heat, and the expansion of fiber and matrix must match, or the interface cracks and the dielectric changes with it. So the all-quartz system (quartz fiber plus quartz glass matrix) is favored in some high-Mach applications, at the cost of difficult processing and high price. Thermal-shock damage of a quartz part usually starts at the interface, not in the fiber itself.

#### The asset of silicon dioxide
Combined with quartz glass matrix — the matching of the all-quartz system, with thermal expansion and dielectric performance consistent and no "two families" at the interface. The thing composites fear most is "two families": the larger the difference in thermal expansion, modulus and dielectric between fiber and matrix, the more likely the interface fails in thermal cycling. Quartz fiber and quartz glass are both silicon dioxide, close in chemical and physical nature, so after sintering or impregnating the interface bonds well and performance is uniform, and the dielectric design is predictable. The threshold of this route is in processing — quartz glass densifies at high temperature and shrinks a lot, so layup and impregnation must be controlled finely, and yield and cost are both unfriendly. It serves extreme conditions, not ordinary structural parts; the all-quartz system's dielectric design is "cleaner", with one less interfacial variable.

#### Dielectric performance also depends on resin
Quartz fiber is only half of a wave-transmitting system; the other half is the matrix resin, and the wrong resin eats the low-dielectric advantage of the fiber. Wave-transmitting parts commonly use low-dielectric epoxy, cyanate ester, polyimide and silicone resin, judged likewise by dielectric constant and loss; the resin also bonds the fiber, transfers load and blocks moisture. Formulations should use little polar filler and flame retardant, which usually push dielectric loss up; cure must be complete, since residual polar groups absorb water, and water is the great enemy of dielectric performance. In processing, resin content must be kept within the upper limit — resin-rich zones are not only heavy but also high in dielectric. So the radome drawing must state the resin system and the resin content range besides the fiber grade. The temperature resistance of the resin must also match the fiber, or the matrix decomposes first at high temperature.

### 使用场景
**什么时候用**

- Missile radomes and antenna windows
- Wave-transmitting composite structural parts
- High-temperature dielectric windows
- Radomes and window parts that must transmit waves and resist heat at the same time — the combined demand at high Mach
- Antenna housings whose dielectric must stay stable with temperature — dielectric drift directly affects aiming accuracy

**什么时候不用**

- Ordinary structural reinforcement — glass fiber is far cheaper
- Ordinary reinforcement dominated by mechanical load bearing — quartz fiber strength is not superior, glass or carbon fiber is more suitable
- Cost-sensitive civil wave-transmitting parts — high-silica glass fiber is a grade cheaper, and its dielectric can be evaluated first

### 容易混淆
- vs **sic-fiber**：silicon-carbide fiber is high-temperature-resistant reinforcement (ceramic-matrix composite), quartz fiber is wave-transmitting specialization (dielectric function) — "temperature-resistant reinforcement" versus "wave transmission".
- vs **basalt-fiber**：basalt fiber is general reinforcement (mechanics first), quartz fiber is wave-transmitting specialization (dielectrics first) — "structural reinforcement" versus "wave-transmitting function".
- vs **high-silica glass fiber**：both are silicon-dioxide-based wave-transmitting fibers — high-silica glass fiber is a grade lower in purity and cheaper, with dielectric and temperature performance slightly behind; quartz fiber is better in purity and dielectrics, used on high-demand radomes — "good enough" versus "the best".

### 选择题
Why must a radome use quartz fiber?
- A. Quartz fiber has the highest strength
- B. Dielectric constant and loss are the lowest of all fibers — the radar wave passes almost without loss, and wave transmission is its mission
- C. Quartz fiber does not transmit waves
- D. Quartz fiber is carbon fiber

答案: B

解析: The radar wave must "penetrate" the radome — high-dielectric materials reflect and absorb microwaves; quartz fiber has a low dielectric constant and a very small loss tangent, so the signal passes almost without loss.

### 接下来学什么
- [[sic-fiber]] —— the basalt fiber comparison
- [[basalt-fiber]] —— the quartz glass comparison

### 来源
- General industry practice (as of 2026-11)