## 702. Non-Oriented vs Oriented Steel

- id: `non-oriented-vs-oriented`
- 主题: `t7`

### 你可能会说

> Both are called silicon steel — why do motors use non-oriented while transformers use oriented? What happens if they are mixed up?

### 是什么
Non-oriented steel has randomly oriented grains with consistent magnetic properties in every direction, fitting motor cores whose flux direction keeps changing; oriented steel aligns the grains' easy-magnetization axis with the rolling direction, best along that direction only, and serves transformer cores with fixed flux paths.

### 别名
Isotropic silicon steel、Grain-oriented silicon steel、GO steel、NGO steel

### 正文分点
#### What grain orientation is
Silicon steel is produced by rolling, which elongates the grains. Oriented steel uses a special secondary-recrystallization step to line up the grains' easy axes with the rolling direction: high permeability and low loss along the rolling direction, markedly worse transverse. Non-oriented steel skips this alignment — grains are random and properties are near-isotropic.

#### Why motors must use non-oriented
Flux direction in a motor core changes constantly with the rotor: tooth flux reverses each cycle, yoke flux circulates. There is no fixed "good direction", so isotropy is the requirement; oriented steel would put transverse flux on the bad direction, worsening tooth loss and uniformity.

#### Why transformers use oriented
Transformer flux is fixed and flows along the core legs; aligning the rolling direction with the flux path harvests the best properties, with loss far below non-oriented. Wound cores and step-lap joints exist to keep flux always on the rolling direction.

#### Consequences of mixing them
Punching motor laminations from oriented steel gives uneven tooth and yoke properties and a worse loss distribution — and the material costs more: both expensive and worse. The reverse mistake makes a transformer core needlessly lossy. The field criteria are direct: no-load loss of a core built this way sits a step above the non-oriented design, and tooth-to-tooth temperature rise within one motor is uneven; on teardown the overheated zones show a directionality tied to the rolling direction. Procurement has one reliable safeguard — check the second letter of the grade: W = non-oriented, Q = oriented (the designation rules of GB/T 2521.1-2016 and GB/T 2521.2-2025).

#### Grains and texture: how a direction is manufactured
Oriented steel grows its grains to the centimetre scale by secondary recrystallization and aligns the easy axes into the Goss texture {110}<001> — that direction is the rolling direction; non-oriented steel keeps grains at a few tens of μm with random orientation. Larger grains and fewer grain boundaries let domains switch more easily, which is the root of oriented steel's low loss along rolling; the price is a directionality locked to rolling, with markedly worse transverse performance. "Oriented" is therefore not a higher precision but a bet placed on one direction.

#### The two families' numbers are not directly comparable
Loss digits in the grades use different bases: non-oriented is specified as P1.5/50 (specific total loss at 1.5 T, 50 Hz), oriented as P1.7/50 (at 1.7 T, 50 Hz). Example: 470 in 50W470 → P1.5/50 ≤ 4.70 W/kg; 120 in 30Q120 → P1.7/50 ≤ 1.20 W/kg. Different flux densities mean 4.70 and 1.20 cannot be ranked against each other; only a retest at the same B and f is comparable. Test methods: GB/T 3655-2022 (Epstein frame) and GB/T 13789-2022 (single-sheet tester).

#### Anisotropy: why data sheets carry two columns
Data sheets often list rolling direction (L) and transverse (T) separately: oriented steel's transverse permeability and loss are clearly worse than along rolling, the gap varying with grade and flux density; non-oriented steel shows a small but non-zero difference (residual rolling texture). Rotating a motor lamination carelessly, or mitre-jointing a transformer core, both run into this. The drawing must state the rolling direction relative to the flux path — linear and axial-flux machines are especially sensitive.

#### Standards and grade tiers
Non-oriented: GB/T 2521.1-2016, nominal thicknesses 0.35/0.50/0.65 mm; oriented: GB/T 2521.2-2025 (in force 2026-03-01, replacing the 2016 edition), nominal thicknesses 0.18/0.20/0.23/0.27/0.30/0.35 mm, with an adjusted grade table. High-induction oriented grades carry an extra letter (the G in 30QG120) for a higher flux-density tier. At equal thickness oriented costs much more and is more brittle — confirm the need for directionality before ordering.

#### Selection flow and criteria (six steps)
① Is the flux direction fixed? Fixed → oriented; changing → non-oriented. ② Which flux-density and frequency tier (P1.5/50 for non-oriented, P1.7/50 for oriented). ③ Is a directionality gain needed (fixed-path transformers: oriented; rotating/alternating motor flux: non-oriented). ④ Thickness by frequency — thinner for higher frequency. ⑤ Weigh the cost: oriented is pricier and more brittle, with tighter burr and annealing windows. ⑥ Write grade + governing standard + loss limit on the drawing, and let procurement catch mistakes by the grade letter.

#### Common variants (typology)
| Category | Typical grade band | Grains / texture | Loss basis | Flux directions | Main cost |
|---|---|---|---|---|---|
| Ordinary non-oriented | 50W470, 50W600, etc. | tens of μm, random | P1.5/50 | all directions | one loss tier above oriented |
| Low-loss non-oriented | 35W300, 35W250, etc. | random, higher purity | P1.5/50 | all directions | costlier, more brittle, burr-sensitive |
| Ordinary oriented | 30Q120, etc. | centimetre scale, Goss {110}<001> | P1.7/50 | rolling direction only | poor transverse, high price |
| High-induction oriented | 30QG120, etc. (G tier) | Goss, higher B | P1.7/50 | rolling direction only | costlier, narrower process windows |
| Thin oriented | 0.18/0.20/0.23 mm | Goss | P1.7/50 | rolling direction only | high-frequency transformers, high cost, hard flatness control |

#### How to use the standard clauses
Separate two things when using a standard: the grade table gives loss ceilings, not typical values; and oriented vs non-oriented use different loss bases (P1.7/50 vs P1.5/50). Write the drawing as three parts — grade + governing standard + loss limit, e.g. "30Q120, GB/T 2521.2-2025, P1.7/50 ≤ 1.20 W/kg". When citing a specific grade table, follow the standard text; if no public clause can be found, write "no public clause found" and accept to the purchase agreement.

Boundary: this card only covers grain-direction differences and which steel to choose; thickness and loss tier inside a grade belong to [[iron-loss-grade-naming|Iron Loss Grades and Designations]], thickness choice to [[lamination-thickness|Lamination Thickness]], coating and insulation to [[lamination-insulation-coating|Lamination Insulation Coating]], and why motor flux keeps turning to [[rotating-magnetic-field|Rotating Magnetic Field]]; design-side grade trade-offs belong to t8 Selection and Design Flow, and core-to-frame fits to t6 Mechanical Structure and Fits.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic top view (plan): left, non-oriented motor steel with randomly oriented grains on the rolled surface and flux able to run in four directions; right, oriented transformer steel with grains aligned along rolling and flux only along rolling">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="24" y="54" width="160" height="100" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <g stroke="var(--text-3)" stroke-width="2.2" stroke-linecap="round">
      <line x1="40" y1="80" x2="57" y2="86"/>
      <line x1="75" y1="76" x2="92" y2="72"/>
      <line x1="112" y1="82" x2="126" y2="94"/>
      <line x1="42" y1="124" x2="57" y2="114"/>
      <line x1="78" y1="122" x2="96" y2="126"/>
      <line x1="118" y1="130" x2="135" y2="120"/>
      <line x1="100" y1="92" x2="110" y2="107"/>
    </g>
    <g stroke="var(--brand)" stroke-width="1.8">
      <line x1="104" y1="104" x2="104" y2="72"/>
      <line x1="104" y1="104" x2="135" y2="104"/>
      <line x1="104" y1="104" x2="104" y2="135"/>
      <line x1="104" y1="104" x2="73" y2="104"/>
    </g>
    <g fill="var(--brand)">
      <path d="M104 64 l-5 9 h10 Z"/>
      <path d="M144 104 l-9 -4.5 v9 Z"/>
      <path d="M104 144 l-5 -9 h10 Z"/>
      <path d="M64 104 l9 -4.5 v9 Z"/>
    </g>
    <text x="24" y="46" font-size="13" fill="var(--text)">Non-oriented (motors)</text>
    <line x1="60" y1="50" x2="60" y2="56" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="24" y="172" font-size="12" fill="var(--text-2)">Flux runs all four ways</text>
    <line x1="72" y1="164" x2="104" y2="132" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="216" y="54" width="160" height="100" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <g stroke="var(--text-3)" stroke-width="2.2" stroke-linecap="round">
      <line x1="236" y1="80" x2="356" y2="80"/>
      <line x1="236" y1="88" x2="356" y2="88"/>
      <line x1="236" y1="116" x2="356" y2="116"/>
      <line x1="236" y1="124" x2="356" y2="124"/>
    </g>
    <line x1="236" y1="104" x2="344" y2="104" stroke="var(--brand)" stroke-width="1.8"/>
    <path d="M356 104 l-11 -5 v10 Z" fill="var(--brand)"/>
    <text x="216" y="46" font-size="13" fill="var(--text)">Oriented (transformers)</text>
    <line x1="250" y1="50" x2="250" y2="56" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="216" y="172" font-size="12" fill="var(--text-2)">Flux along rolling only</text>
    <line x1="250" y1="164" x2="300" y2="104" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="24" y="200" font-size="12" fill="var(--text-2)">Bars = grain direction · arrows = flux</text>
  </g>
</svg>
```

### 一句话
Motor flux runs every way — non-oriented; transformer flux runs along the core — oriented.

### 使用场景
**什么时候用**
- Confirming the category when selecting motor core material, so procurement never buys oriented by mistake
- Assessing direction sensitivity for special motors (axial-flux, linear machines)
- Understanding why steel data sheets show separate rolling/transverse columns

**什么时候不用**
- Selecting transformer core material — a different domain's selection problem
- Reading grades and loss tiers — see [[iron-loss-grade-naming|Iron Loss Grades and Designations]]
- Comparing ferrites or SMC for high frequency — outside lamination steel's scope

### 主线位置
当前: 4
标题: Learn the design
说明: The first fork in material selection: oriented vs non-oriented, then grade and thickness

1. Judge whether flux direction is fixed —— motor: non-oriented; transformer: oriented
2. State the isotropy requirement —— both stator and rotor laminations read as non-oriented
3. Move into grade selection —— via [[iron-loss-grade-naming|Iron Loss Grades]]
4. Record direction sensitivity on the drawing —— material callout consistent with later checks

### 容易混淆
- vs **Oriented steel**：not "a better silicon steel" but a direction-specialized one — superior along the rolling direction, far worse transverse, a liability in motors.
- vs **Non-oriented steel**：the other half of this card; the relation is "random vs aligned direction", not "bad vs good".
- vs **Amorphous / nanocrystalline ribbon**：lower loss but extremely thin and brittle with entirely different processing; used in transformers and special high-frequency devices, not yet common in regular motor laminations (as of 2025).

### 选择题
A buyer accidentally purchases oriented steel for motor stator laminations. What is the most likely symptom on the assembled motor?
- A. Winding insulation breaks down immediately
- B. Uneven tooth and yoke magnetic properties with a worsened loss distribution
- C. Saturation flux density rises sharply
- D. Stamping burrs disappear entirely
答案: B
解析: Transverse properties are poor; tooth flux reverses each cycle and yoke flux circulates, both hitting the bad direction — loss distribution deteriorates and the material costs more. A and D are unrelated to directionality and C does not hold.

### 接下来学什么
- [[iron-loss-grade-naming]] —— with the category fixed, thickness and loss tier inside the grade are the fine print
- [[rotating-magnetic-field]] —— why motor flux has no fixed direction, back to the rotating field

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. "Magnetic Circuits": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2521.2-2016 Cold-rolled Electrical Steel Strip and Sheet, Part 2: Grain-oriented steel strip and sheet, full process: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2016
- GB/T 2521.1-2016 Cold-rolled Electrical Steel Strip and Sheet, Part 1: Non-oriented grain steel strip and sheet, full process: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2016
- GB/T 2521.2-2025 Cold-rolled Electrical Steel Strip and Sheet, Part 2: Grain-oriented steel strip and sheet, full process: State Administration for Market Regulation, Standardization Administration of China, 2025 (in force 2026-03-01, replacing the 2016 edition)
- GB/T 3655-2022 Methods of measurement of the magnetic properties of electrical steel strip and sheet by means of an Epstein frame: State Administration for Market Regulation, Standardization Administration of China, 2022
- GB/T 13789-2022 Methods of measurement of the magnetic properties of electrical steel strip and sheet by means of a single sheet tester: State Administration for Market Regulation, Standardization Administration of China, 2022
