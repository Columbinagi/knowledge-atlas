## 646. Shaft Extension and Key Fits

- id: `shaft-extension-key-fits`
- 主题: `t6`

### 你可能会说

> Should the extension diameter run h6 or js6 for the coupling? And which slot holds the key tight — shaft or hub?

### 是什么
Extension diameters commonly run h6/js6 (balancing ease of assembly against centering), with the key tight in the shaft slot and loose in the hub slot (N9 class) — keyway symmetry decides whether the hub mounts true, and side clearance decides whether keys roll. A wrong tier does not fail at once: it shows up as hard assembly, backlash hammering, and vibration creeping up after weeks of running.

### 别名
Extension tolerance、Keyway fits、Drive-end fits、Hub bore fits

### 正文分点
#### Extension diameter: standard j6 versus practice h6/js6
GB/T 756-2010《Rotating Electrical Machines — Cylindrical Shaft Extensions》Table 1 sets the extension diameter tolerance to j6, and the length E limit deviation to js14. Take a φ38 extension in an H7 hub bore (limit deviations per GB/T 1800.2-2020): j6 (+0.006/−0.010 mm) gives 0–0.035 mm clearance and at most 0.006 mm interference — a micro-transition, firm centering, light tapping to assemble; h6 (0/−0.016 mm) gives 0–0.041 mm, hand-push assembly, moderate centering; js6 (±0.008 mm) gives at most 0.033 mm clearance and at most 0.008 mm interference, best centering but needs a light press or tools. The tier trades teardown frequency, centering need and hub-bore machining capability: couplings that come apart often take h6, precision drives that must absorb a little eccentricity take js6, and standard motors follow the drawing's j6. Whatever the drawing calls out, machine and inspect to it — no shop-floor "fits by feel" rework.

#### Three fit groups of key and keyway
GB/T 1095-2003《Parallel Keys — Keyway Cross Sections》groups key fits by duty: loose (shaft slot H9, hub slot D10) for sliding guide fits; normal (shaft slot N9, hub slot JS9) for fixed drives — the motor extension's common group; tight (shaft slot P9, hub slot P9) for heavy or shock loads rarely dismantled. The logic: the key is a standard part (GB/T 1096-2003 parallel key, width h9, height h11, length h14), so only the slot deviations can change — choosing a group means choosing how hard the key is pinched. Normal-fit N9 makes the shaft slot slightly smaller than the key: the key taps in, turns with the shaft and never falls out; hub slot JS9 is symmetric and wider, so the hub slides on with a little side clearance and will not seize when hot.

#### Side clearance as a size chain: three tolerances together
Work it through for a 10×8 key with GB/T 1800.2-2020 deviations (key width h9 = 0/−0.036 mm):
- Shaft slot N9 (−0.004/−0.040 mm) against the key width: the theoretical range runs from 0.040 mm interference to 0.032 mm clearance; in practice the key taps into a light interference — that is the number behind "shaft slot tight".
- Hub slot JS9 (±0.018 mm) against the key width: theoretical range from 0.018 mm interference to 0.054 mm clearance — the number behind "hub slot loose" and the source of backlash.
- Top clearance: key height against slot depths t1 and t2 forms the third link; the key top never touches the hub slot bottom, leaving assembly margin.
Together the three links decide two things: too little side clearance means no assembly and seizure when hot; too much means every reversal first coasts through an angle, then hammers the key side — impact and fretting. Field criteria: the hub should slide on by hand to the stop, no audible "click" on reversal, and measured side clearance must not exceed the JS9 upper limit of 0.054 mm.

#### Symmetry: the hidden reason a hub mounts crooked
Keyway symmetry tolerance is selected per GB/T 1095-2003 from GB/T 1184-1996 grades 7–9 (tens of micrometres at a 10 mm key width; exact values from the standard table). Symmetry error e turns directly into hub eccentricity/tilt relative to the shaft: with e=0.05 mm and a 40 mm hub length the angular tilt is about e/L≈1.25×10⁻³ rad≈0.07°, which at a φ100 coupling face becomes a face deviation of the order of 0.1 mm (estimate). An alignment instrument measures "now"; a keyway position error is "born" — every remount may flip its direction, so when alignment repeatedly drifts, check keyway symmetry instead of endlessly shimming feet. Symmetry constrains slot position to the axis, circular runout constrains the rotating contour; one cannot stand in for the other.

#### Key length, chamfers and top clearance
Key length runs 0.8–0.9 times the hub bore length and slightly shorter than the extension, leaving entry margin; both ends are chamfered (GB/T 1096-2003) to guide assembly and keep the key head from scoring the bore. GB/T 756-2010 Table 7 pairs a D=38 extension with a 10×8 key and gives its limit deviations (key width 0/−0.022 mm, height 0/−0.090 mm in that style); note this is not always the same number as GB/T 1096-2003's h9 key width (0/−0.036 mm at 10 mm), so the drawing must fix which document governs — never half-copy each on the shop floor. Too short under-carries; too long bottoms in the hub or will not enter; too little top clearance makes the key top take the load first and roll the slot edge.

#### Assembly sequence and field criteria
Sequence: clean key and slots (burrs, oil) → measure slot width with plug gauges or an inside micrometer and key width with a micrometer, record the pair → tap the key into the shaft slot (no angled blows, no shims, no hammering the key top) → push or lightly press the hub on (no hammering) → measure coupling face/radial runout → run no-load 30 min and log bearing temperature and vibration → re-check under load.
Criteria: the hub should slide on by hand past two thirds; measured side clearance above 0.054 mm (JS9 upper limit) is out of tolerance; face runout above 0.05 mm points first to keyway symmetry and hub-bore squareness; a no-load rise above ambient +40 K, or vibration velocity doubling against the factory value, is judged against the limits of GB/T 10068-2020 and stops the machine for inspection.

#### Failure symptoms and criteria
Rolled key: key sides crushed, slot edges rolled up, key tilted in the slot; teardown shows key width crushed more than 5% or a visible step at the slot edge — root cause oversized side clearance plus shock load. Fretting: red-brown iron oxide powder and polished marks on the contact faces, with output-end noise and temperature rise; criterion is red powder reappearing at the same spot within 24 h while side clearance keeps growing. Sheared key: overload or insufficient key strength, fracture with a shear appearance at mid-key; criterion is transmitted torque above the key's allowable shear capacity (estimated from width × height × length and allowable stress per the design handbook). Coupling walk: large side clearance plus loose fasteners lets the hub crawl axially, showing up as alignment data that keeps changing. Every criterion is read together with drawings and technical agreements — any single number alone misleads.

#### Standard clauses in plain words
GB/T 756-2010 governs the "interface": extension diameter j6, length E js14, and the key size and deviations for each extension diameter (Table 7). GB/T 1095-2003 governs the "slot": keyway cross-section, width deviations of the three groups (H9/D10, N9/JS9, P9/P9), and symmetry per GB/T 1184. GB/T 1096-2003 governs the "key": parallel-key dimensions and tolerances (width h9, height h11, length h14). GB/T 1184-1996 governs "geometry": symmetry, parallelism and other tolerance values. GB/T 1800.2-2020 governs the "deviation tables": converting those codes into actual upper and lower deviations. GB/T 10068-2020 governs "acceptance": vibration limits. Six documents each own one link; the drawing names the codes, the shop follows the tables — that is a reproducible fit.

Boundary: this card covers only the common extension tiers, the key's three fit groups, the side-clearance chain and symmetry; key principle and failure forms belong to [[shaft-key|Shaft Key and Keyway]], the extension interface itself to [[shaft-extension]], the shaft body and its strength to [[motor-shaft]], the geometric tolerance system to [[geometric-tolerance-datums|Geometric Tolerances and Datums]], and alignment and couplings to [[alignment-and-coupling|Alignment and Coupling]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Shaft extension and key cross section: the hatched shaft in the centre, the hub ring outside it with a ring-shaped radial gap in between; at the top keyway the orange key sits between shaft slot and hub slot, its sides flush with the shaft slot, an exaggerated side clearance to the hub slot, and a top clearance under the hub slot bottom">
  <defs>
    <clipPath id="cShaft"><circle cx="150" cy="108" r="40"/></clipPath>
    <clipPath id="cHub">
      <path clip-rule="evenodd" d="M150,48 A60,60 0 1 1 149.9,48 Z M150,66 A42,42 0 1 1 149.9,66 Z M143,56 H157 V66.6 H143 Z"/>
    </clipPath>
    <clipPath id="cKey"><rect x="145" y="61" width="10" height="13"/></clipPath>
  </defs>
  <path fill-rule="evenodd" d="M150,48 A60,60 0 1 1 149.9,48 Z M150,66 A42,42 0 1 1 149.9,66 Z M143,56 H157 V66.6 H143 Z" fill="var(--surface)" stroke="none"/>
  <g clip-path="url(#cHub)" stroke="var(--gray-4)" stroke-width="0.8">
    <line x1="90" y1="51" x2="210" y2="51"/><line x1="90" y1="57" x2="210" y2="57"/>
    <line x1="90" y1="63" x2="210" y2="63"/><line x1="90" y1="69" x2="210" y2="69"/>
    <line x1="90" y1="75" x2="210" y2="75"/><line x1="90" y1="81" x2="210" y2="81"/>
    <line x1="90" y1="87" x2="210" y2="87"/><line x1="90" y1="93" x2="210" y2="93"/>
    <line x1="90" y1="99" x2="210" y2="99"/><line x1="90" y1="105" x2="210" y2="105"/>
    <line x1="90" y1="111" x2="210" y2="111"/><line x1="90" y1="117" x2="210" y2="117"/>
    <line x1="90" y1="123" x2="210" y2="123"/><line x1="90" y1="129" x2="210" y2="129"/>
    <line x1="90" y1="135" x2="210" y2="135"/><line x1="90" y1="141" x2="210" y2="141"/>
    <line x1="90" y1="147" x2="210" y2="147"/><line x1="90" y1="153" x2="210" y2="153"/>
    <line x1="90" y1="159" x2="210" y2="159"/><line x1="90" y1="165" x2="210" y2="165"/>
  </g>
  <circle cx="150" cy="108" r="60" fill="none" stroke="var(--text-2)" stroke-width="2"/>
  <path d="M157,66.6 A42,42 0 1 1 143,66.6" fill="none" stroke="var(--text-2)" stroke-width="2"/>
  <path d="M143,56 L157,56 M143,56 L143,66.6 M157,56 L157,66.6" fill="none" stroke="var(--text-2)" stroke-width="2"/>
  <circle cx="150" cy="108" r="40" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2"/>
  <g clip-path="url(#cShaft)" stroke="var(--gray-4)" stroke-width="0.9">
    <line x1="28" y1="150" x2="110" y2="68"/><line x1="36" y1="150" x2="118" y2="68"/>
    <line x1="44" y1="150" x2="126" y2="68"/><line x1="52" y1="150" x2="134" y2="68"/>
    <line x1="60" y1="150" x2="142" y2="68"/><line x1="68" y1="150" x2="150" y2="68"/>
    <line x1="76" y1="150" x2="158" y2="68"/><line x1="84" y1="150" x2="166" y2="68"/>
    <line x1="92" y1="150" x2="174" y2="68"/><line x1="100" y1="150" x2="182" y2="68"/>
    <line x1="108" y1="150" x2="190" y2="68"/><line x1="116" y1="150" x2="198" y2="68"/>
    <line x1="124" y1="150" x2="206" y2="68"/><line x1="132" y1="150" x2="214" y2="68"/>
    <line x1="140" y1="150" x2="222" y2="68"/><line x1="148" y1="150" x2="230" y2="68"/>
    <line x1="156" y1="150" x2="238" y2="68"/><line x1="164" y1="150" x2="246" y2="68"/>
    <line x1="172" y1="150" x2="254" y2="68"/><line x1="180" y1="150" x2="262" y2="68"/>
    <line x1="188" y1="150" x2="270" y2="68"/>
  </g>
  <rect x="145" y="61" width="10" height="13" fill="var(--orange)" fill-opacity="0.25" stroke="var(--text-2)" stroke-width="2"/>
  <g clip-path="url(#cKey)" stroke="var(--orange)" stroke-width="1">
    <line x1="147.5" y1="61" x2="147.5" y2="74"/><line x1="150" y1="61" x2="150" y2="74"/><line x1="152.5" y1="61" x2="152.5" y2="74"/>
  </g>
  <g font-size="13" fill="var(--text-2)">
    <text x="150" y="40" text-anchor="middle">Key</text>
    <line x1="150" y1="44" x2="150" y2="62" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="296" y="58">Hub</text>
    <line x1="292" y1="58" x2="203" y2="77" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="296" y="182">Shaft</text>
    <line x1="292" y1="178" x2="191" y2="110" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
  <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Flush sides drive, top gap, hub side clearance</text>
</svg>
```

### 一句话
Flush sides carry torque; the hub keeps top clearance for assembly.

### 使用场景
**什么时候用**
- Tolerance matching of coupling/gear hubs to the extension
- Hunting rolled keys, output jitter, and tilt-after-mounting
- Reviewing keyway machining (symmetry, chamfers)

**什么时候不用**
- Key principle and forms — the key card
- Extension standardization — the extension card
- Shaft strength — the shaft card

### 主线位置
当前: 4
标题: 学会设计
说明: Fit card three: the torque interface's dimensions plus geometry

1. Keep the extension tier —— h6/js6 by teardown and centering
2. Keep the key clearance —— tight on shaft, loose in hub, clearance against impact
3. Grab symmetry —— crooked slot, crooked hub, wasted alignment
4. Keep the details —— key shorter than bore, chamfers guide

### 容易混淆
- vs **Bearing inner-ring fits**：a hub is a removable torque member (transition/clearance-leaning); a bearing inner ring is an interference force carrier — different purposes, different tiers.
- vs **The key card**：that covers principle and failures; this card covers tolerances and matching — thing versus numbers.
- vs **Symmetry vs runout**：symmetry constrains the slot's position to the axis; runout constrains the rotating contour — tilt roots in position.

### 选择题
A coupling passes laser alignment at assembly, but weeks later vibration rises and re-checking shows misalignment. The prime suspect?
- A. Keyway symmetry beyond tolerance giving the hub an inherent tilt, broken open by running-in
- B. Loose bolts
- C. Motor overload
- D. Grid fluctuation
答案: A
解析: Alignment data captures the moment; a mis-located keyway gives the hub a birth tilt that re-appears after every remount — check keyway symmetry before re-aligning.

### 接下来学什么
- [[shaft-key]] —— the key's principle and failure forms
- [[geometric-tolerance-datums]] —— calling out and measuring symmetry

### 来源
- GB/T 756-2010 Rotating Electrical Machines — Cylindrical Shaft Extensions: Standardization Administration of China, 2010 (extension diameter j6, length E js14, Table 7 key sizes and deviations)
- GB/T 1095-2003 Parallel Keys — Keyway Cross Sections: Standardization Administration of China, 2003 (keyway sections, width deviations of loose/normal/tight groups, symmetry per GB/T 1184)
- GB/T 1096-2003 Parallel Keys — Types and Dimensions: Standardization Administration of China, 2003 (key width h9, height h11, length h14)
- GB/T 1184-1996 Geometrical Tolerances — Unspecified Tolerance Values: Standardization Administration of China, 1996 (selection and unspecified values for symmetry and other geometrical tolerances)
- GB/T 1800.2-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 2: Tables of Standard Tolerance Classes and Limit Deviations for Holes and Shafts: State Administration for Market Regulation, Standardization Administration of China, 2020 (limit deviations for H7, N9, JS9, h6, js6, j6, h9)
- GB/T 10068-2020 Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits of Vibration: State Administration for Market Regulation, Standardization Administration of China, 2020 (vibration acceptance limits)
