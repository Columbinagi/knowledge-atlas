## 620. Laser Cladding

- id: `laser-cladding`
- 主题: `t6`

### 你可能会说

> A worn, out-of-tolerance crankshaft journal — laser cladding grows it back.

### 是什么
Laser cladding melts the substrate's surface layer together with synchronously fed alloy powder under a laser, solidifying into a metallurgically bonded coating — "growing a new alloy layer" on the part surface, the additive means of repair and surface strengthening. Its essence is a controlled local melt: only a thin layer of the substrate melts together with the powder into one pool, and on solidification the coating and the substrate become a single body rather than a shell stuck on.

### 别名
Laser deposition、Laser overlay welding、Laser repair (shop colloquial)、The repair application of laser DED (same family)、3D printing、Laser Metal Deposition (LMD)

### 正文分点
#### Principle
The laser beam opens a moving melt pool on the substrate surface while the powder nozzle blows alloy powder synchronously into the pool — powder and a thin layer of the substrate surface melt together and solidify as the spot moves, forming a coating metallurgically bonded (not mechanically attached) to the substrate. Track-by-track scanning and layer-by-layer lapping can build functional layers of several millimeters or more, and even directly rebuild missing material. The key metric is dilution: the deeper the substrate melts, the more substrate elements mix into the coating and dilute its properties — laser cladding's signature is concentrated heat input and low dilution, keeping the coating near its design composition; this is the watershed from arc hardfacing.

Dilution has two definitions: by cross-section it is the substrate area melted into the coating as a share of "coating area + melted area"; by composition it is back-calculated from the content of the same element in powder and substrate. The industry treats around 5% as the typical magnitude for laser cladding (indicative); arc hardfacing commonly runs 10%–30% (indicative), an order of magnitude more, and the coating's ability to hold its composition drops a tier. Suppressing dilution is a coupled parameter set: lower power density, higher scan speed, higher feed rate, evening out the spot energy — all of them make "more powder, less substrate melting" true at the same time.

Solidification structure sets the performance baseline. The pool goes from liquid to solid in milliseconds, with cooling rates from thousands to hundreds of thousands of degrees per second (indicative): grains are fine, segregation small, supersaturated solid solution and metastable phases are easily retained, so hardness and corrosion resistance come out high; the price is high internal stress and crack sensitivity. Near the fusion line lies the epitaxial growth band of planar—cellular—columnar crystals, where substrate grains continue outward and join the coating as one body — that is what "metallurgical bonding" looks like under the microscope.

#### Powder feed, spot and process window
A cladding system has five parts: the laser (fiber lasers are commonest, from hundreds of watts to several kilowatts; wide-band cladding uses diode lasers), the motion system (robot or machine tool), the coaxial powder head, the powder feeder and carrier gas, and shielding and cooling (local gas shroud, water-cooled optics). Laser-powder coupling is the first threshold: the powder-stream focus must coincide with the laser focus near the substrate surface, with the powder spot slightly smaller than the laser spot; too large a defocus blows the powder apart and drops utilization.

Powder is mostly gas-atomized spherical powder, commonly 45–150 μm in particle size (indicative), and must flow well with low oxygen content — damp powder shows up directly as porosity. The melt pool is the second threshold: too fast and the powder has no time to melt, leaving interlayer lack of fusion; too slow or too much power and the pool grows larger and deeper, raising dilution; multilayer builds also need interpass temperature control, since stored heat enlarges later pools and drifts dilution.

Half of a repair's process discipline comes before cladding: inspect for cracks first, then machine away the fatigue layer and cracked zones (a crack left under the coating keeps growing), preheat to suppress cracking (for high-carbon steels and high-hardness coatings, commonly 200–400 °C, indicative), stress-relieve after cladding (commonly 500–650 °C hold then slow cool, indicative), and finally machine to size.

#### Key parameters and typical magnitudes
Cladding has no universal parameter table; parameters follow the machine, powder and part, but the window magnitudes are checkable: laser power commonly 0.5–4 kW (indicative), spot 1–6 mm (indicative; wide-band can reach the teens of millimeters), scan speed 200–1000 mm/min (indicative), feed rate 10–50 g/min (indicative), single-track layer thickness 0.3–1.5 mm (indicative), overlap 30%–50% (indicative).

Outcome metrics: dilution commonly held around 5% (indicative), HAZ in the fraction-of-a-millimeter range (indicative), coaxial-feed powder utilization about 60–80% (indicative); coating hardness depends on the material — nickel-base self-fluxing alloy plus tungsten carbide can reach HRC 55–65, cobalt-base Stellite types about HRC 40–45 (both indicative); porosity is rated by area fraction, with common acceptance lines around 1% (indicative); leave 0.2–0.5 mm of machining allowance after cladding (indicative). All of the above are typical magnitudes or indicative values; the equipment manual, procedure qualification and drawing technical agreement govern.

#### Choosing the coating material
The selection order is "wear mechanism → service temperature → impact and corrosion → machinability afterwards", not "the harder the better". Nickel-base self-fluxing alloys (Ni60 types) deoxidize and slag themselves, process well, and balance wear and corrosion resistance, but their high-temperature strength is limited and they dislike iron dilution from the substrate; cobalt-base alloys (Stellite types) have good red hardness and thermal-shock resistance and resist adhesive wear, used on valve sealing faces and hot-forging dies, but cost more and can mostly only be ground; iron-base alloys are cheap, match steel substrates in thermal expansion and tolerate dilution, and are common for shaft and roll repair; carbide composites (tungsten-carbide particles in a nickel- or cobalt-base binder) resist abrasive wear best, common on mining tools, but are brittle and crack-sensitive. The hard constraint is thermal-expansion match — too large a mismatch tears and spalls. Grades and compositions follow the powder supplier's datasheet and procedure qualification.

#### What it makes
Wear repair of precious parts: crankshaft journals, mold cavity faces, impeller seal faces, mill rolls — one repair costs far less than replacement, and remanufacturing treats it as a core means. Surface functional strengthening: wear- and corrosion-resistant alloy layers on cheap substrates (cobalt-base, nickel-base self-fluxing, carbide composite powders), lifting local performance a tier. Dimensional recovery and remanufacturing (out-of-tolerance parts built back to size). Gradient transition layers (coating composition ramps layer by layer, easing thermal mismatch). Controllable coating thickness, small HAZ, low overall distortion — thin-wall and precision parts qualify too.

Magnitudes: a single layer is 0.3–1.5 mm (indicative), multilayer builds reach several millimeters up to the teens (indicative); other objects include hydraulic rods, continuous-casting rolls and blades. The economics are that repair clearly costs less than a new part and lead time is shorter — provided the substrate is repairable.

#### Cladding's family relation to additive manufacturing
Laser cladding and Directed Energy Deposition (DED) are two names in one technical family: adding a layer to a worn part is cladding (repair semantics), building a whole component layer by layer is DED (manufacturing semantics); the machine principle is the same "energy field + synchronous powder feed", and process-window design (power, feed rate, scan speed matching) is fully homologous. So reading cladding then DED, or the reverse, only swaps the use-case view. In recent years defect repair of printed parts (local powder addition and remelting) has drawn the two names closer on the shop floor.

Shops also sort by layer count: cladding means a surface layer of one to a few passes, DED means building structure over dozens or hundreds of layers — a usage habit, not two kinds of machine; acceptance differs too: cladding reads bonding, dilution and cracks, while DED additionally reads dimensional accuracy and internal density.

#### Typical defects
Cracks: thermal expansion mismatch between coating and substrate, or a brittle coating (high-hardness alloys) tearing on solidification — high carbon-equivalent coatings are especially sensitive (preheating, transition layers, post-heat stress relief are the standard countermeasures). Excess dilution: power too high or speed too slow dilutes the coating with substrate elements; hardness and wear resistance miss spec (metallography of the cross-section reads the fusion line and composition gradient). Porosity: damp powder or missing shielding gas. Interlayer lack of fusion: lapping rate or interlayer power mismatched, leaving interfaces inside multilayer coatings. Routine acceptance: "dye penetrant or ultrasonic for cracks, metallography for bonding and dilution, hardness for coating performance".

Three more types. Spalling: poor pre-cleaning or too-low dilution leaves lack of fusion and slag at the interface, and the coating cracks along the bond line under bending. Unmelted particles: laser-powder coupling is off, metallography shows spherical powder left in the coating, and wear resistance drops instead. HAZ softening: the substrate is tempered below its original hardness, and high-strength steel parts must be re-checked for substrate hardness. Countermeasures run "crack first, porosity second, shape third": cracks by preheating, transition layers and post-heat; porosity by dry powder and shielding gas; distortion by low heat input and symmetric paths.

#### Boundaries: what this card covers
This card covers only laser cladding's principle, process window, material selection and defect criteria. The manufacturing view of the same family goes to [[ded]], large arc-built parts to [[waam]], precision small powder-bed parts to [[slm]], arc hardfacing to [[hardfacing]], and transformation hardening without added material to [[laser-hardening]]; stress relief goes to [[stress-relief-annealing]], peening-induced compressive stress to [[shot-peening]], and inspection to [[penetrant-testing]], [[ultrasonic-testing]] and [[metallographic-analysis]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Laser cladding: the laser forms a moving melt pool on the substrate while synchronously fed alloy powder bonds metallurgically into a low-dilution coating">
  <g transform="rotate(12 196 62)">
    <rect x="172" y="30" width="48" height="40" rx="4" fill="var(--brand)" opacity="0.8"/>
  </g>
  <path d="M200 66 L194 138" stroke="var(--brand)" stroke-width="2" stroke-dasharray="5 4"/>
  <g fill="var(--orange)" opacity="0.9">
    <circle cx="192" cy="90" r="1.8"/><circle cx="200" cy="98" r="1.8"/><circle cx="190" cy="106" r="1.8"/><circle cx="202" cy="114" r="1.8"/>
  </g>
  <path d="M186 120 L202 120 L194 142 Z" fill="var(--orange)" opacity="0.85"/>
  <rect x="90" y="146" width="230" height="38" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M120 146 h130 v10 h-130 Z" fill="var(--orange)" opacity="0.9"/>
  <ellipse cx="185" cy="148" rx="18" ry="7" fill="var(--orange)" opacity="0.9"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="240" y="38">Laser + powder feed</text>
    <text font-size="12" x="240" y="100">Powder into the pool</text>
    <text font-size="12" x="126" y="136">Cladding layer</text>
    <text font-size="12" x="106" y="204">Substrate (surface melted)</text>
    <text font-size="12" x="60" y="221.4">Low dilution holds the coating: remanufacturing</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="256" y1="34" x2="224" y2="52"/>
    <line x1="250" y1="96" x2="214" y2="114"/>
  </g>
</svg>
```

### 一句话
The laser melts the substrate surface together with alloy powder into a metallurgical coating — the repair art of "growing a new surface".

### 使用场景
**什么时候用**
- Wear and tolerance repair of precious parts (crankshafts, molds, impellers, rolls — remanufacturing)
- Local wear/corrosion strengthening layers on cheap substrates
- Surface additive work on thin-wall precision parts (small HAZ, low distortion)
- Repair parts whose dimensional chain allows build-up and whose substrate has no through-cracks
- Gradient coatings: a tough base layer and a wear-resistant top layer, easing thermal mismatch

**什么时候不用**
- Large-area, cost-sensitive surface coverage — thermal spraying is more economical
- Structures extremely sensitive to cracking with no way to preheat
- Fatigue applications demanding shot-peening-grade compressive stress (claddings usually carry tension)
- Old parts with through-cracks or unknown material/heat-treatment history
- Cases where a high-hardness coating cannot be ground or EDM'd afterwards

### 主线位置
当前: 1
标题: Laser cladding flow
说明: Powder into the pool; a metallurgical layer builds

1. Surface prep —— degrease and derust, machine coating allowance where needed
2. Calibrate feed —— dry the powder, tune feed rate and laser-powder coupling
3. Cladding scan —— laser pool + synchronous powder, track by track
4. Build multilayers —— control dilution and stress between layers to target thickness
5. Inspect and machine —— penetrant/ultrasonic for defects, machine to size

### 容易混淆
- vs **Directed Energy Deposition (DED)**：same family, two names — machine principle and process design are homologous; "cladding" is the industry's word for repair and functional layers, "DED" is additive's word for building components; the difference is use-case view and industry context, not technology.
- vs **Laser Hardening**：cladding vs transformation — hardening changes structure without adding material (surface hardening); cladding grows a new alloy layer (changing composition and dimensions, able to rebuild geometry). The difference is whether material is added.
- vs **Hardfacing (arc)**：heat source and dilution — hardfacing runs high heat input, high dilution, large distortion (its strength is thick layers at low cost); cladding runs low heat input, low dilution, well-preserved coating properties. The difference is heat-source class and coating purity.
- vs **Thermal Spraying**：bonding mechanism — thermal spraying relies on semi-melted particles striking the substrate to form mechanical interlocking and local adhesion (porous coating, zero dilution, bonding a tier lower); cladding melts a thin substrate layer as well, forming true metallurgical bonding; choose cladding for bond strength, thermal spraying for large area at low cost.

### 选择题
An imported crankshaft journal is worn out of tolerance. Why choose laser cladding over machining down and replacing, or over arc hardfacing?
- A. The laser cladding layer is softer than the substrate
- B. The crankshaft is a precious, precision-machined part — cladding's low heat input means low distortion, low dilution preserves coating properties, and only light finish machining follows the size build-up; replacement is dear, and hardfacing brings both distortion and dilution
- C. Cladding needs no powder
- D. Hardfacing cannot weld shaft parts
答案: B
解析: Repair's three hard constraints are "little distortion, preserved coating properties, small machining allowance" — laser cladding hits all three; replacement costs far more than repair (and presumes the dimensional chain allows machining down), and hardfacing's high heat input brings distortion and high dilution (the contrast option). Cladding must feed alloy powder (C wrong), and hardfacing handles shafts perfectly well (D wrong).

### 接下来学什么
- [[ded]] —— the manufacturing view of the same family: directed energy deposition
- [[laser-hardening]] —— another branch of the laser family: transformation hardening
- [[hardfacing]] —— the division-of-labor rival for large-area repair: hardfacing
- [[slm]] —— the other pole of precision small parts: the division of labor with laser cladding
- [[metallographic-analysis]] —— how to judge the bond line and dilution by metallography
