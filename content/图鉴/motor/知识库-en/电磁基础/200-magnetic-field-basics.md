## 200. Magnetic Field Basics

- id: `magnetic-field-basics`
- 主题: `t2`

### 你可能会说

> A magnet pulls iron filings right through a sheet of paper. What exactly is a "magnetic field"? It is invisible and intangible — how can you say where it is and how strong it is?

### 是什么
A magnetic field is a "force field" in the space around a magnet or a current-carrying wire: put another magnet or a current-carrying wire into it, and that object feels a force. Field lines are the field's map — the tangent at each point shows the direction, and line density shows the strength.

### 别名
Magnetic field、Lines of force (older term)、Field-line picture、Magnetic field image

### 正文分点

#### Two experiments first
First: dip a bar magnet into iron filings and lift it out — the filings stand up and form bristly arcs around the poles, densest at the pole faces and sparser farther away. Second: in 1820 Oersted found that a compass needle deflects beside a current-carrying wire; switch the current off and the needle returns to north-south. Both experiments say the same thing: around a magnet and around a current there is an invisible action that can push or pull something through the air.

#### Drawing the field as lines
The field is invisible, but it can be drawn. The rules: field lines leave the N pole, cross the outside space to the S pole, then return through the magnet body to the N pole — always closed, never broken. The tangent at each point is the field direction there; denser lines mean a stronger field. So "how strong and which way" becomes "where are the lines dense, and where do they point".

Field lines are not real threads; they are a family of drawn contours. At some density they cannot be drawn any closer, but the field itself fills space continuously.

#### Why field lines must close
Closure is not a drawing convention but a constraint of the field itself: a magnetic field has no "magnetic charge" to start or end on (no magnetic monopole has been found), so the total flux through any closed surface is always zero, ∮B·dA = 0. This is called magnetic flux continuity. Its direct consequence: picture a bundle of flux as a "flux tube" that exchanges no flux through its walls; then the same tube carries the same Φ through every cross-section, and when the section shrinks, B must rise inversely with area: B₁A₁ = B₂A₂.

A motor's stator teeth are narrower than the yoke, so as flux squeezes from yoke into tooth B rises, and the teeth saturate first — the design intuition "narrow section, high flux density" comes straight from flux continuity. If field lines really could break, flux could vanish or appear from nowhere and every conservation check in a motor's magnetic circuit would fail.

#### Two symbols: B and Φ
Magnetic flux density (also called magnetic induction) B, in tesla (T). In plain words, "how strong the field is at this point and which way it points" — drawn as the density and arrows of the field lines. In unit terms, 1 T = 1 Wb/m² = 1 N/(A·m) = 1 kg/(s²·A); the quantity names, symbols and units follow GB/T 3102.5-1993 *Quantities and Units — Electricity and Magnetism*. Older sources use the CGS unit gauss (Gs), and 1 T = 10⁴ Gs — four orders of magnitude apart, the easiest place to slip when copying data.

Magnetic flux Φ, in webers (Wb). It does not describe a point; it describes "how many field lines pass through a surface" — drawn as the number of lines crossing the rectangle. Strictly it is a surface integral, Φ = ∫B·dA; only when the field is uniform and perpendicular to a plane does it reduce to Φ = B × area. Φ is a scalar but carries a sign fixed by the surface normal: viewed from the other side of the same area, its sign flips.

A quick calculation: with B = 1.0 T in the air gap and an effective pole area A = 0.01 m², Φ = 1.0 × 0.01 = 0.01 Wb. Squeeze all of that 0.01 Wb into a tooth whose cross-section is only 0.005 m² and the tooth sees B = 0.01 ÷ 0.005 = 2.0 T — already at the order of silicon steel's saturation density (typically around 2.0 T, depending on grade), so the tooth saturates. This is the "trade area for flux density" calculation, and the reason magnetic-circuit design starts with cross-sections.

These are the only two new symbols in this card. Their difference is "point" versus "surface": B asks about one point, Φ asks about a surface. The next card, [[magnetic-circuit-concept|Magnetic Circuit Concept]], connects Φ to a route.

#### Order of magnitude: from the earth's field to a motor air gap
Measured with the same ruler, different objects differ by orders of magnitude. A few anchors keep absurd numbers from fooling you (typical values unless stated): the earth's field about 5×10⁻⁵ T; a loudspeaker gap about 1 T; an ordinary induction motor's air-gap flux density 0.8–1.0 T; the surface remanence of a NdFeB magnet 1.2–1.45 T (depending on grade and temperature); the saturation density of non-oriented silicon steel about 2.0 T (depending on grade); an MRI main field 1.5–3 T.

Motor air-gap flux density is held at 0.8–1.0 T not because more is impossible, but because beyond that the iron saturates, iron loss rises as B², and the copper has to grow. In design, "is the flux density enough" starts with this band, then looks at the material grade and the cooling.

#### Measuring the field and failure criteria
Neither B nor Φ can be read directly; both are measured indirectly through effects: a Hall probe for B (tesla meter), a search coil for dΦ/dt, or a force measurement. When measuring air-gap flux density the probe must sit against the surface, with its sensitive axis perpendicular to the field lines; the reading is an average over the probe's active area — tilt it a few tens of degrees and the reading drops noticeably.

Field criteria (typical, varying with manufacturer and frame size; the actual limits are the manufacturer's documents):
- With 4–8 points evenly spaced around the circumference, a spread between maximum and minimum air-gap flux density above 5% of the mean points to rotor eccentricity, uneven air gap or local demagnetization;
- A whole-machine air-gap flux density more than 10% below design, together with a rising no-load current and more current at the same torque, suggests irreversible magnet demagnetization or the wrong core material;
- Iron filings or debris trapped in the gap short-circuit the field locally: torque ripple, abnormal noise and local heating, with debris and rub marks visible on strip-down.

There is a second layer on the complete machine: less flux means the back-EMF falls in proportion (see [[faraday-law|Faraday's Law]]), so the controller needs more current for the same torque, and copper loss and temperature rise follow. That is why "low flux density" usually shows up first in temperature rise and current, not on a field meter.

#### Common variants (typology)
By field source there are three families, with completely different engineering trade-offs.

Permanent-magnet field: NdFeB or ferrite supplies the air-gap B directly, with no excitation current — high efficiency, small size; the price is that B falls with temperature (NdFeB remanence temperature coefficient about -0.11%/°C, typical) and overcurrent or overheating can demagnetize it irreversibly. Magnet materials and operating points belong to [[ferromagnetic-materials]] and [[demagnetization-curve-and-working-point]].

Electrically excited field: a field winding carries DC to build the field, so B can be adjusted continuously through the excitation current — suited to synchronous machines and to applications needing voltage control; the price is extra excitation power, rotor heating, and an excitation supply plus slip rings (or an exciter).

Hybrid excitation: permanent magnets do most of the work and a small excitation current trims for temperature and load; the structure is complex and costly, mostly used where the speed range is wide.

By time behaviour: in a steady field (permanent magnet, DC excitation) B does not change with time and shows up only as force and stored energy; in an alternating field (AC windings) B varies sinusoidally in time, which is what produces induced voltage and iron loss — that layer belongs to [[faraday-law|Faraday's Law]] and [[hysteresis-loss|Hysteresis Loss]]. The measurement methods also differ: steady fields use Hall probes or fluxmeters, alternating fields more often a search coil and an oscilloscope.

#### Where the analogy breaks
Thinking of field lines as "streamlines in water" is useful: density like speed, direction like flow. But three things fail. Water is matter; a streamline is the envelope of water-particle velocities, while a magnetic field is not matter flowing — field lines are only a sketch of the field. Water is stopped by a container wall, while field lines must keep closing inside the magnet; they have no "source" and no "end". Water flow can be caught in a bucket and weighed; flux can only be measured indirectly through its effects (force, induced voltage).

Boundary: this card builds only the picture of "field" and "field lines", plus the definitions and orders of magnitude of B and Φ; the difference between B and H and material permeability belong to [[flux-density-and-permeability]], magnetic-circuit calculation to [[magnetic-circuit-concept]], and the quantitative field–torque relation to t3.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Magnetic field and field lines schematic (field-line distribution and flux through an area, chart view): a bar magnet on the left with closed field lines around it; on the right parallel field lines cross an area, and the number of lines through it is the flux">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <rect x="58" y="96" width="44" height="26" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="2.2"/>
  <rect x="102" y="96" width="44" height="26" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="2.2"/>
  <text x="80" y="113" text-anchor="middle" fill="var(--on-brand)">N pole</text>
  <text x="124" y="113" text-anchor="middle" fill="var(--on-brand)">S pole</text>
  <g fill="none" stroke="var(--brand)" stroke-width="1.6">
    <path d="M58 96 C 34 56, 170 56, 146 96"/>
    <path d="M66 96 C 50 68, 154 68, 138 96"/>
    <path d="M58 122 C 34 162, 170 162, 146 122"/>
    <path d="M66 122 C 50 150, 154 150, 138 122"/>
  </g>
  <path d="M96 62 l9 4 -9 4 Z" fill="var(--brand)"/>
  <path d="M96 148 l9 4 -9 4 Z" fill="var(--brand)"/>
  <text x="148" y="44" text-anchor="end" fill="var(--text-2)">Field line</text>
  <line x1="148" y1="48" x2="126" y2="64" stroke="var(--gray-4)" stroke-width="1"/>
  <rect x="288" y="54" width="62" height="92" fill="none" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <g stroke="var(--brand)" stroke-width="1.6">
    <line x1="222" y1="62" x2="376" y2="62"/>
    <line x1="222" y1="78" x2="376" y2="78"/>
    <line x1="222" y1="94" x2="376" y2="94"/>
    <line x1="222" y1="110" x2="376" y2="110"/>
    <line x1="222" y1="126" x2="376" y2="126"/>
    <line x1="222" y1="142" x2="376" y2="142"/>
  </g>
  <g fill="var(--brand)">
    <path d="M376 58 l9 4 -9 4 Z"/>
    <path d="M376 74 l9 4 -9 4 Z"/>
    <path d="M376 90 l9 4 -9 4 Z"/>
    <path d="M376 106 l9 4 -9 4 Z"/>
    <path d="M376 122 l9 4 -9 4 Z"/>
    <path d="M376 138 l9 4 -9 4 Z"/>
  </g>
  <text x="222" y="40" fill="var(--text-2)">B (line density)</text>
  <text x="356" y="50" fill="var(--text-2)">Area</text>
  <line x1="354" y1="54" x2="344" y2="62" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="318" y="172" text-anchor="middle" fill="var(--text-2)">Flux Φ</text>
  <line x1="318" y1="160" x2="318" y2="146" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="196" text-anchor="middle" font-size="12" fill="var(--text-3)">Outer loops only; the inside-magnet return is omitted</text>
  <text x="210" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Φ = B × perpendicular area</text>
  </g>
</svg>
```

### 一句话
Field lines: N out, S in; dense=strong; crossing count is flux Φ.

### 演示注解

Figure note: chart view — field-line distribution and the area they cross.

### 使用场景
**什么时候用**
- Meeting electromagnetism for the first time and needing an image of "what a field looks like"
- Reading motor sections to see why flux crowds into the gap and the iron
- Setting up the vocabulary before magnetic circuits and flux density

**什么时候不用**
- Actual numbers are needed — go to [[flux-density-and-permeability|Flux Density and Permeability]]
- Circuit voltage and current questions — that is circuitry, not fields
- Engineering magnet-material selection — see [[ferromagnetic-materials|Ferromagnetic Materials]] first

### 主线位置
当前: 2
标题: Grasp the principles
说明: First card of electromagnetic basics: drawing "magnetism" as a picture, the whole topic starts here

1. Run the experiments —— filings line up, the needle deflects
2. Draw the picture —— field-line direction and density
3. Split point from surface —— B asks a point, Φ asks a surface
4. Know the limit —— a field is not water; lines are only a sketch

### 容易混淆
- vs **"Lines of force" (older term)**：the older term means the same as field lines; modern texts use field lines, stressing that they describe a field, not "force".
- vs **Electric field lines**：electric field lines start and end on charges and can terminate; magnetic lines always close — the signature of the two fields' different nature.
- vs **Flux Φ**：B describes the strength and direction at a point (a vector); Φ counts the lines through a surface (a scalar); turn the surface 90° and B is unchanged while Φ falls to zero.

### 选择题
A probe surface sits in a magnet's field. The magnet stays still; the surface turns from "perpendicular to the field lines" to "parallel to them". What happens to the flux through it?
- A. Unchanged
- B. Falls to zero
- C. Doubles
- D. Rises then falls
答案: B
解析: See "Two symbols: B and Φ": Φ counts the lines through the surface; when the surface is parallel to the lines none cross it, so Φ = 0, while the local B is unchanged. The question separates "B at a point" from "Φ through a surface".

### 接下来学什么
- [[magnetic-circuit-concept]] —— putting flux onto a route
- [[flux-density-and-permeability]] —— B, H and material permeability
- [[ampere-law-and-mmf]] —— how current builds a field

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 4 "Steady Magnetic Field" §4.1 and §4.4 (Gauss's law for magnetism): Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits" §1.1: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 3102.5-1993《电学和磁学的量和单位》Quantities and Units — Electricity and Magnetism：国家技术监督局，1993，中国标准出版社
- GB/T 2900.25-2008《电工术语 旋转电机》Electrotechnical Terminology — Rotating Electrical Machines：中华人民共和国国家质量监督检验检疫总局、中国国家标准化管理委员会，2008，中国标准出版社
