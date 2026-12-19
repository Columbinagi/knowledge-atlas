## 302. Surface-Mounted PM Rotor

- id: `surface-mounted-pm-rotor`
- 主题: `t3`

### 你可能会说

> I opened a small servo motor: the rotor carries a ring of shiny tiles glued onto its outer surface, wrapped in a black band. Why glue magnets outside instead of burying them in the core?

### 是什么

A surface-mounted PM rotor glues tile-shaped magnets onto the core's outer surface, then holds them with a banding band or a sleeve against centrifugal force. Seen from the stator, the magnet permeability is close to air, the magnet thickness counts as part of the effective gap, and the inter-pole space is air too. So whatever angle the rotor sits at, the flux must cross a similar layer of "almost air" — the two axes' inductances come out nearly equal, with no salience and no reluctance torque. All torque comes from the product of magnet flux linkage and q-axis current.

### 别名
SPM、Surface PM rotor、Glued-magnet rotor、Surface-mounted rotor

### 正文分点

#### First look: tiles on the outer surface
The magnets are arc-shaped tiles, glued one after another around the rotor's outer surface, N and S alternating. A fibreglass band or a metal sleeve presses them onto the core; high-speed rotors often use carbon fibre. The magnet's outer face looks straight into the air gap, so from the stator the gap appears uniform.

#### Why the two paths are symmetric
Along the magnetization direction, flux must first cross the magnet itself; toward the inter-pole direction, flux crosses the air between poles. Magnet permeability is only a little above air, so neither path escapes a layer of "almost air". The two paths are similarly hard to pass, so the two inductances are similar: the direct-axis inductance Ld, in henries (H), is in plain words "the coefficient for how much flux linkage the winding builds per ampere along the magnet direction"; the quadrature-axis inductance Lq, in henries (H), is the same coefficient "across the magnet direction". For a surface machine the result is Ld≈Lq.

#### Torque keeps only one term
Ld≈Lq drives the reluctance-torque term to zero, leaving torque set only by the product of magnet flux linkage and q-axis current. Double the current amplitude and torque nearly doubles, with no salience detour — one reason servos and direct drives favour surface machines: one less variable to control. The full equation is in [[torque-equation-psi-f-times-iq]]; this card does not repeat it.

#### The price: magnets exposed to the gap
Magnets rely on adhesive and a sleeve, and the faster the rotor the thicker the sleeve; a metal sleeve also carries eddy currents in the alternating field and shaves efficiency. With magnets facing the gap, demagnetization margin depends on grade and thickness. Both sleeve and magnets add to the effective gap: a larger gap needs more ampere-turns for the same flux density.

#### Where the analogy breaks
"Puts a uniform coat on the core" only helps you remember the shape. A coat merely covers; the magnets actually change the effective gap, and the sleeve is not just a shell — it conducts and heats up. The coat picture explains neither.


#### Dimension chain: magnet, adhesive, sleeve, gap
A surface rotor has a radial chain that can be subtracted item by item: stator bore → air gap → sleeve → adhesive → magnet → rotor core OD. Typical values (varying with manufacturer and frame size):

- single-sided gap 0.5–0.8 mm, down to 0.3 mm on small servos;
- sleeve or banding thickness 0.3–1.0 mm (carbon fibre, stainless steel and fibreglass differ widely);
- adhesive layer 0.05–0.15 mm;
- magnet thickness 2–4 mm.

Geometry: stator bore − rotor core OD = 2×(gap + sleeve + adhesive + magnet thickness). Magnetically, write the effective gap as g_eff = g + adhesive + sleeve + hm/μr, where hm is the magnet thickness and μr the magnet recoil permeability, about 1.05 for NdFeB.

With Br = 1.3 T, hm = 3 mm and g = 0.6 mm: with no sleeve, Bg = Br·hm/(hm + μr·g) = 1.3×3/(3 + 1.05×0.6) ≈ 1.07 T; adding a 0.5 mm stainless sleeve gives Bg ≈ 1.3×3/(3 + 1.05×1.1) ≈ 0.94 T, about 12% lower. The thicker the sleeve and the larger the gap, the lower the gap flux density from the same magnet — sleeve strength and torque density are traded directly here.

Tolerances sit on the same chain: magnet thickness, adhesive, sleeve wall and core OD size/roundness stack into a single-sided gap deviation of the order of ±0.1 mm; an uneven gap produces unbalanced magnetic pull, seen as vibration, noise and stronger cogging. Size tolerances follow GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits, and general tolerances follow GB/T 1804-2000 General Tolerances — Tolerances for Linear and Angular Dimensions without Individual Tolerance Indications.

#### A worked example: magnet thickness becomes a torque constant
Take an 8-pole (p = 4) surface servo with design flux linkage ψf = 0.055 Wb (typical 0.05–0.15 Wb). Torque constant Kt = 1.5·p·ψf = 1.5×4×0.055 = 0.33 N·m/A; with iq = 150 A, torque T = 0.33×150 = 49.5 N·m.

At 1000 r/min: ωe = 2π·p·n/60 = 2π×4×1000/60 ≈ 419 rad/s, back-EMF E = ωe·ψf/√2 ≈ 419×0.055/1.414 ≈ 16.3 V, i.e. Ke ≈ 16 V/krpm (typical 10–30 V/krpm).

Thinning the magnet from 3 mm to 2 mm: the Bg ratio is [2/(2+1.05×0.6)]/[3/(3+1.05×0.6)] = 0.760/0.826 ≈ 0.92, so ψf and Kt drop by about 8%. Holding 49.5 N·m then takes about 163 A instead of 150 A (+8.7%), and copper loss rises by about 18% (I²). That is the efficiency price of "one layer less magnet".

#### Magnet grade and demagnetisation margin
Surface magnets face the gap at a high operating point, so demagnetisation is set by temperature plus reverse field. Grades follow GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets: common grades have Br of order 1.2–1.4 T (typical, varying with grade and supplier); suffixes such as H, SH and UH denote different maximum working temperatures, with the exact classes and temperature coefficients per the standard text and supplier data. Magnetic test methods follow GB/T 3217-2013 Methods of Measurement of Magnetic Properties of Permanent Magnetic (Hard Magnetic) Materials.

In practice the demag margin is checked with two numbers: the knee of the demagnetisation curve at the design working temperature must stay above the worst-case reverse field; the reverse field under short circuit and field weakening is checked per [[short-circuit-demag-protection]] and [[magnet-temperature-risk]]. The criterion is in the failure section below.

#### Standards and acceptance basis
Three layers of standards apply to a surface rotor:
- Materials: GB/T 13560-2017 covers grades and properties; GB/T 3217-2013 covers magnetic test methods.
- Machine tests: the Chapter 6 no-load test of GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors includes no-load back-EMF measurement (the standard applies to line-start three-phase PM synchronous motors; inverter-fed machines may refer to it), and it is the basis for judging "are the magnets still good"; GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines covers general synchronous-machine tests; automotive systems follow GB/T 18488-2024 Drive Motor System for Electric Vehicles.
- Rating and temperature rise: GB/T 755-2025 Rotating Electrical Machines — Rating and Performance; converter-fed loss and efficiency follow GB/T 32877-2022 Specific Test Methods for Determining Losses and Efficiency of Converter-Fed AC Motors.

No public standard clause was found for sleeve strength, magnet bonding strength or overspeed testing; follow supplier data and rotor overspeed tests (common engineering practice).

#### Common variants (typology)
All called "surface-mounted", the magnet shape and retention method still branch:

| Variant | What you get | What you pay |
|---|---|---|
| Arc-tile (breadloaf) magnets | Standard laminations, low cost, can be segmented | Air between poles, leakage; many adhesive joints |
| One-piece ring magnet | Simple assembly, uniform gap flux, no adhesive joints | Costly ring magnetising and grinding; one solid conductor means high eddy-current loss |
| Inset surface magnet | Magnet sits in a shallow pocket: good centrifugal retention and location | Laminations need pockets, complex tooling; a slight salience appears |
| Carbon-fibre sleeve | Light, strong, low eddy-current loss | High cost, poor thermal conduction |
| Stainless-steel / titanium sleeve | Heat- and wear-resistant, can be thin | Conductive, so eddy-current loss and heating are visible |
| Fibreglass banding | Cheap and easy to apply | Limited temperature and strength, so speed is capped |

Magnetisation also shapes the gap flux: radial magnetisation is the most common; parallel magnetisation aligns the magnetisation throughout the magnet; a Halbach array turns the magnet segments so the gap flux is higher and the yoke can be thinner, at the price of complex magnet processing and assembly (common engineering practice; no standard clause found).

#### Failure modes and on-site criteria
- Sleeve cracks or banding breakage: mostly overspeed or thermal ageing. Criterion: a through-crack or exposed magnet found by visual inspection or dye penetrant; action: stop the machine and repeat the rotor overspeed and balancing checks.
- Magnet debonding: adhesive ageing under heat and humidity, showing up as a sudden back-EMF change and rubbing noise. Criterion: hollow sound on tap test or ultrasonic inspection; on teardown inspect the adhesive layer.
- Demagnetisation: at the same speed and temperature the no-load back-EMF falls more than 5% below its initial value, and the current for the same torque rises. Measurement follows Chapter 6 of GB/T 22669-2008; action in [[magnet-temperature-risk]].
- Sleeve eddy-current overheating: a metal sleeve heats in the alternating field, showing up as a higher temperature rise at the same operating point and lower efficiency; judge against the temperature-rise limits of GB/T 755-2025; if exceeded, derate or switch to a carbon-fibre sleeve.

Boundary: this card covers only the magnetic-circuit consequences of a surface rotor (Ld≈Lq, torque down to one term); the full torque equation belongs to [[torque-equation-psi-f-times-iq]], and magnet retention and sleeves belong to t5; test methods for demagnetisation and short circuits belong to t9.
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Surface-mounted rotor cross-section, cut perpendicular to the shaft axis: the rotor core is hatched, four tile magnets are glued on its outer surface, N orange and S purple alternating with air between poles, a banding layer surrounds them, and a uniform air gap sits outside; the caption notes the two inductances are nearly equal">
    <defs>
    <pattern id="hatch-302-r" width="5" height="5" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="150" cy="112" r="67.2" fill="none" stroke="var(--red)" stroke-width="5.6" stroke-opacity=".18"/>
  <circle cx="150" cy="112" r="63" fill="none" stroke="var(--green)" stroke-width="3"/>
  <circle cx="150" cy="112" r="46.5" fill="url(#hatch-302-r)" stroke="var(--gray-4)" stroke-width="1.2"/>
  <path d="M119.03 67.76 A 54 54 0 0 1 180.97 67.76" fill="none" stroke="var(--orange)" stroke-width="15"/>
  <path d="M180.97 156.24 A 54 54 0 0 1 119.03 156.24" fill="none" stroke="var(--orange)" stroke-width="15"/>
  <path d="M194.24 81.03 A 54 54 0 0 1 194.24 142.97" fill="none" stroke="var(--purple)" stroke-width="15"/>
  <path d="M105.76 142.97 A 54 54 0 0 1 105.76 81.03" fill="none" stroke="var(--purple)" stroke-width="15"/>
  <circle cx="150" cy="112" r="15" fill="var(--text-3)" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="150" y="116" text-anchor="middle" fill="var(--bg)">shaft</text>
  <text x="150" y="63" text-anchor="middle" fill="var(--on-brand)">N</text>
  <text x="204" y="116" text-anchor="middle" fill="var(--on-brand)">S</text>
  <text x="8" y="40" fill="var(--green)">Band / sleeve</text>
  <line x1="96" y1="44" x2="108" y2="64" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="8" y="128" fill="var(--text-2)">Rotor core</text>
  <line x1="92" y1="124" x2="114" y2="132" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="236" y="52" fill="var(--orange)">Magnet N (surface)</text>
  <line x1="232" y1="48" x2="172" y2="62" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="236" y="104" fill="var(--purple)">Magnet S</text>
  <line x1="232" y1="100" x2="206" y2="106" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="236" y="168" fill="var(--red)">Air gap (uniform)</text>
  <line x1="232" y1="164" x2="212" y2="140" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="200" text-anchor="middle" fill="var(--text-2)">N/S tiles alternate; both paths cross almost air</text>
  <text x="200" y="216" text-anchor="middle" fill="var(--text-3)">Ld ≈ Lq: no salience, no reluctance torque</text>
  </g>
</svg>
```

### 一句话
Four N/S tile magnets on the rotor surface, a band outside, iron inside

### 使用场景
**什么时候用**
- Servos and direct drives that want intuitive control and high linkage use
- Assessing strength and demag risk when magnets are exposed
- Writing the surface-versus-interior trade-off in a proposal

**什么时候不用**
- Automotive drives needing reluctance torque and high-speed strength — interior fits better
- Magnet retention and sleeve selection — t5's structure cards
- Wide field-weakening demands — near-zero salience leaves little to gain

### 主线位置
当前: 2
标题: Grasp the principles
说明: Second body-structure card: the "purest" PMSM form, where the torque equation shrinks to one term

1. Meet the structure —— tile magnets on the surface, held by a band
2. Verify symmetry —— both paths cross almost air, Ld≈Lq
3. Read the torque —— no reluctance term, just linkage and q-axis current
4. Compare interior —— strength versus reluctance torque

### 容易混淆
- vs **Interior PM rotor (IPM)**：surface magnets sit on the core with Ld≈Lq and no reluctance torque; interior magnets are buried with Ld＜Lq and an extra reluctance term.
- vs **Brushed PM DC machines**：both use permanent magnets, but the surface PMSM has three-phase windings and electronic commutation — no brushes or commutator.
- vs **The sleeve**：a mechanical retainer; a metal sleeve also carries eddy-current loss in the alternating field. It is not the magnet, and it does not change the "surface-mounted" topology.

### 选择题
In a surface-mounted PMSM, what is the relation between Ld and Lq, and what follows from it?
- A. Ld≈Lq, no reluctance torque, torque nearly proportional to q-axis current
- B. Ld＜Lq, with a large reluctance-torque share
- C. Ld＞Lq, giving negative reluctance torque
- D. Ld and Lq are unrelated; torque follows the magnets alone
答案: A
解析: Surface magnets make both the d and q paths cross a layer of almost air (the magnet or the inter-pole air), so the effective gaps are close, Ld≈Lq; the reluctance term vanishes and torque follows linkage times q-axis current.

### 接下来学什么
- [[interior-pm-rotor-salience]] —— where salience comes from once magnets are buried
- [[air-gap-flux-and-psi-f]] —— how gap flux is converted into linkage
- [[torque-equation-psi-f-times-iq]] —— upgrading "one term" into the full equation

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure of PM synchronous motors): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets, Standardization Administration of China, 2017 (issued 2017-10-14, effective 2018-05-01; grades and magnetic properties)
- GB/T 3217-2013 Methods of Measurement of Magnetic Properties of Permanent Magnetic (Hard Magnetic) Materials, Standardization Administration of China, 2013 (demagnetisation curves and magnetic parameters)
- GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors, Standardization Administration of China, 2008 (Chapter 6 no-load test includes no-load back-EMF measurement; applies to line-start three-phase PM synchronous motors, inverter-fed machines may refer to it)
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines, Standardization Administration of China, 2021 (general synchronous-machine tests)
- GB/T 18488-2024 Drive Motor System for Electric Vehicles, Standardization Administration of China, 2024 (automotive drive motor systems)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, Standardization Administration of China, 2025 (ratings, temperature rise and guaranteed performance)
- GB/T 32877-2022 Specific Test Methods for Determining Losses and Efficiency of Converter-Fed AC Motors, Standardization Administration of China, 2022 (loss and efficiency under converter supply)
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits, Standardization Administration of China, 2020 (size tolerance codes)
- GB/T 1804-2000 General Tolerances — Tolerances for Linear and Angular Dimensions without Individual Tolerance Indications, Standardization Administration of China, 2000 (unindicated tolerances)
