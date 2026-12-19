## 1748. High Damping Alloy

- id: `damping-alloy`
- 主题: `t7`

### 是什么
High damping alloys are metals with exceptionally high internal friction - vibration energy is turned into heat and dissipated by the friction of internal interfaces and magnetic domains, so they are metals that damp themselves. In an ordinary metal, stress and strain stay essentially in step under load and vibration energy passes on almost unchanged; in a damping alloy there are movable microstructural features - graphite flakes, twin boundaries, domain walls, dislocations - so strain always lags half a beat and traces a fat stress-strain hysteresis loop, whose enclosed area is the energy dissipated per cycle. The measure is the loss factor (internal friction), which for damping alloys is usually one to two orders of magnitude above ordinary steel. Their value is not strength but letting the structure fall quiet by itself.

### 别名
High-damping alloy, vibration-damping alloy

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="High damping alloy: a fat stress-strain hysteresis loop means each cycle turns vibration into heat, while ordinary steel passes vibration on along a near-straight line; the three families are composite gray iron with graphite-flake friction, twinning Mn-Cu with twin-boundary loss and ferromagnetic Fe-Cr-Al with domain-wall loss; damping is one to two orders of magnitude above steel"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Damping alloy eats vibration</text><line x1="40" y1="44" x2="40" y2="150" stroke="var(--border)" stroke-width="1.5"/><line x1="40" y1="150" x2="190" y2="150" stroke="var(--border)" stroke-width="1.5"/><text x="30" y="52" text-anchor="middle" font-size="12" fill="var(--text-3)">Stress</text><text x="182" y="164" text-anchor="middle" font-size="12" fill="var(--text-3)">Strain</text><path d="M55 128 Q60 70 120 64 Q165 60 162 95 Q158 135 100 142 Q55 146 55 128 Z" fill="var(--brand)" fill-opacity="0.25" stroke="var(--brand)" stroke-width="1.5"/><path d="M50 146 Q120 100 185 70" stroke="var(--text-3)" fill="none" stroke-width="1.5" stroke-dasharray="5 3"/><text x="105" y="105" text-anchor="middle" font-size="12" fill="var(--brand)">Loop area = energy lost</text><text x="150" y="64" text-anchor="middle" font-size="12" fill="var(--text-3)">Steel: near-straight</text><rect x="206" y="44" width="180" height="34" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="296" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Composite · gray iron</text><text x="296" y="72" text-anchor="middle" font-size="12" fill="var(--text-3)">Graphite flakes brake</text><rect x="206" y="86" width="180" height="34" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="296" y="100" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Twinning · Mn-Cu</text><text x="296" y="114" text-anchor="middle" font-size="12" fill="var(--text-3)">Mobile twin boundaries</text><rect x="206" y="128" width="180" height="34" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="296" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Ferromagnetic · Fe-Cr-Al</text><text x="296" y="156" text-anchor="middle" font-size="12" fill="var(--text-3)">Domain walls dissipate</text><text x="200" y="178" text-anchor="middle" font-size="12" fill="var(--text-2)">Orders above steel: subs · beds · tracks</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Strong and damping rarely both: layer them</text></svg>
```

### 一句话
Vibration in a material is a stress-strain cycle - a high-loss material has a fat hysteresis loop and eats part of the vibration energy as heat every cycle; gray iron works through graphite-flake friction, Mn-Cu through twin boundaries and Fe-Cr-Al through domain walls, and all three routes give damping one to two orders of magnitude above ordinary steel.

### 演示注解
Figure note: the fat loop on the left is the damping alloy and the gray dashed line is ordinary steel, nearly straight - the area gap is the gap between eating vibration and passing it on; the three boxes on the right are the energy-dissipating mechanisms of the three families.

### 正文分点
#### Internal friction is the physical capital of damping
Vibration appears in a material as a stress-strain cycle - a high-loss material has a large hysteresis-loop area and eats part of the vibration energy as heat each cycle; damping ability is measured by the loss factor and sits one to two orders of magnitude above ordinary steel. By magnitude, ordinary structural steel usually has a loss factor of the order of one thousandth, while high damping alloys reach a few percent to a few tenths of a percent (typical magnitude). For the same part, steel rings long when struck while Mn-Cu sounds dull. The loss factor is not a constant: temperature, frequency and strain amplitude all affect it, so selection needs data at the working point.

#### Three families, three mechanisms
Composite type (gray iron - graphite flakes brake inside the matrix), twinning type (Mn-Cu - movable twin boundaries dissipate energy) and ferromagnetic type (Fe-Cr-Al - domain-wall motion dissipates energy): the mechanisms differ, and so do their applicable temperature and frequency ranges. The essence of the composite type is the interface between second phase and matrix: graphite flakes in gray iron act like stacks of brake pads, interface micro-sliding dissipates energy under vibration, cost is low and complex castings are possible; a machine-tool bed is the typical case. The twinning type relies on twin-boundary movement inside thermoelastic martensite, and the Mn-Cu system has an internal-friction peak near room temperature. The ferromagnetic type relies on domain-wall movement and must work below the Curie temperature.

#### The exchange law of strength and damping
Structures that give high damping (graphite, twins, movable interfaces) mostly also weaken strength - grades that are both strong and damping are rare; engineering commonly separates the jobs, using steel for the structure and alloy for a damping layer. A movable interface dissipates vibration but also offers an entry for plastic deformation and crack initiation, so strength, hardness and fatigue life each give something up. There are three common solutions: first, layered composites, with steel carrying the load and a damping layer bonded on the surface as a constrained damping structure; second, use the material where it stands, so a gray iron bed is both structure and damper; third, put the damping part on the vibration transmission path and trade a local replacement for overall noise reduction.

#### Temperature and frequency windows
Damping is not a fixed property of a material but a curve that varies with temperature, frequency and strain amplitude - selection must look at the working point. The internal-friction peak of twinning Mn-Cu usually sits near room temperature, and damping falls away from the peak temperature; the ferromagnetic type is limited by the Curie temperature, and as temperature rises and domain-wall activity weakens, damping drops with it. Frequency matters too: each internal-friction mechanism has its own response time, and too high or too low a frequency may leave the effective range. At small amplitude the response is nearly linear; once the amplitude is large enough the interfaces let go and damping grows instead. Testing commonly uses the cantilever-beam resonance method or the torsion-pendulum method.

### 使用场景
**什么时候用**

- Submarine propellers and piping (quieting), machine-tool beds (gray iron), precision instrument supports, subway vibration-damping track slabs
- Gearboxes, pump bodies and valve housings for noise reduction
- Vibration-isolating bases for precision machine tools and measuring instruments

**什么时候不用**

- Main load-bearing structural parts - strength is insufficient
- Very low frequency with large amplitude - rubber or viscoelastic dampers are more effective
- Positions above the damping peak or above the Curie point - damping ability decays sharply
- Load-bearing structures needing high specific strength and light weight - damping alloys lead in neither strength nor density

### 容易混淆
- vs **ordinary structural steel**：The order-of-magnitude gap in internal friction - steel passes vibration out, damping alloy eats it; strike the same bar and the length of the ring tells you which.
- vs **sponge-rubber**：The division of labor between temperature and load bearing - rubber damps strongly but fears heat, oil and aging, while damping alloy withstands temperature and aging but has a lower absolute damping coefficient; metal for harsh environments, rubber for comfortable damping.
- vs **viscoelastic damping coating**：The trade between application and heat resistance - coating sprays or sticks on easily and costs little, suiting thin-walled panels and retrofits of existing structures, but its heat and oil resistance is limited; damping alloy tolerates heat and aging and can carry load. Coating for high-frequency thin walls, alloy for load-bearing hot parts.

### 选择题
High damping alloy is used for submarine propellers. The direct tactical purpose is?
- A. To raise propulsion efficiency
- B. To resist seawater corrosion
- C. To reduce weight
- D. To suppress vibration and noise radiation - internal damping dissipates mechanical vibration on the spot and lowers the acoustic signature a sonar can detect

答案: D

解析: The natural enemy of submarine stealth is self-noise - propeller vibration radiates into the sea through the hull; high damping alloy dissipates the vibration energy inside the material itself, and quiet is the whole reason it exists.

### 接下来学什么
- [[ht250]] —— the representative of composite damping (gray iron)
- [[sponge-rubber]] —— the contrast with rubber damping

### 来源
- The internal-friction mechanism and the three-family classification are common industry practice in metal physics and vibration-damping materials (as of 2026-10)