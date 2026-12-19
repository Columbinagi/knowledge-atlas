## 836. Mechanical Property Testing

- id: `mechanical-testing`
- 主题: `t8`

### 你可能会说

> Hardness passed, so all is well? Criticals still pull a test bar — real yield and tensile numbers.

### 是什么
Mechanical Property Testing is the family that measures strength, ductility and toughness directly on standard specimens — tensile tests pull out yield, tensile strength and elongation; impact tests knock out toughness — material acceptance and heat-treatment quality's direct criteria; card 828's "indirect versus direct" line — the direct party is this.

What it returns is not a verdict but a set of numbers you can recompute: yield sets the design allowable, tensile strength draws the load ceiling, elongation and reduction of area hold the ductility reserve, and impact energy answers whether the steel dares to serve cold and under impact. Mechanical testing pulls and snaps specimens, trading one destruction for the hardest evidence there is.

### 别名
Mechanical testing、Physical property testing、Tensile and impact testing

### 正文分点
#### Principle
Tensile test: a standard dumbbell bar is gripped and pulled at constant rate to fracture, the force-elongation curve recorded throughout — the elastic segment rising straight (unload and it recovers), yield beginning plastic flow, hardening rising to tensile strength (peak load), then necking down to break. One curve yields four numbers: yield strength (structural design's basis), tensile strength (the load ceiling), elongation and reduction of area (ductility reserve). Impact test: a Charpy pendulum snaps a notched specimen in one blow, absorbed energy standing for toughness — the notch concentrates stress at a point, exposing brittleness: brittle stock snaps instantly, tough stock eats the energy.

These four numbers each deform in their own way: the elastic slope is Young's modulus — steel around 200 GPa, aluminium around 70 GPa (typical magnitudes), a property of the material that heat treatment cannot move. The upper yield point is often unstable because of grips and specimen geometry, so design uses the lower yield strength ReL; aluminium, copper and Q&T steels with no yield plateau use the 0.2% proof strength Rp0.2 instead, and the two must not be compared.

Tensile strength is peak force over the original cross-section; after necking the engineering stress turns down while the true stress keeps rising. Impact changes the stress state: tensile is static and slow, impact is dynamic and notched, and absorbed energy equals the pendulum's initial kinetic energy minus the residual after fracture — the two sets of numbers do not convert.

#### How the family splits
The family is wider than tensile and impact: bend tests read the ductility of welded joints; compression, shear and torsion are chosen by how a part is loaded; hardness (card 828) is the indirect substitute — no specimen, straight onto the part, at the price of inference instead of design values. Fatigue and fracture toughness form another system, not covered here. Which test to run starts with the question to answer: grade strength and ductility, tensile; fear of cold brittleness, impact; fast shop-floor triage, hardness.

#### What it makes
Incoming material acceptance (grade-strength re-verification — spectrometry's partner: spectrometry checks composition, mechanics check properties); heat-treatment judgment (card 708's Q&T flow's "mechanical bar sampling" — hardness samples the surface, the bar samples the core); welding procedure qualification (welded joints' tensile, bend and impact — site processes like FCAW build their rules on it); failure analysis (fracture faces plus property re-checks: wrong material or wrong treatment).

It is also the source of design data: allowable stress is yield strength divided by a safety factor. Supplier switches, material substitutions and first-article approval also pull a set of bars — matching composition does not mean matching properties; the same composition through different heat treatments can differ in strength by a factor of two.

#### Specimens: sampling and preparation
Sampling settles three things first: orientation, location and state. Rolled stock is anisotropic — longitudinal and transverse properties differ — and thick plate may need Z-direction tensile to check lamellar tearing; surface and core are sampled separately because heat treatment fades across the section; a companion bar represents the process, a bar cut from the part represents that part, and weldments must state whether the bar came from weld metal, fusion line or HAZ.

Preparation affects data more than the test does: leave machining allowance and cool well — grinding burns and work hardening push yield high and elongation low; notches must be ground to the template, since impact values are hypersensitive to notch radius; measure section area and gauge length, take the proportional gauge length as L0 = 5.65√S0, and fix specimen and retest counts in the protocol.

#### Key parameters and typical magnitudes
Several magnitudes are unavoidable: grades often write the yield floor into the name — Q355's "355" means a minimum yield strength of 355 MPa (thickness-dependent); Q&T alloy steels commonly reach 800–1100 MPa tensile (typical magnitude); structural steels show elongation around 20%, Q&T high-strength steels often 10–15% — as strength rises, the ductility reserve usually shrinks.

Toughness shows in impact: room-temperature Charpy energy is commonly tens of joules, with thresholds set by grade and temperature (27 J is a frequently cited magnitude — indicative here); low-temperature tests commonly run -20, -40 and -60 °C, chosen by service temperature. Machine force accuracy is commonly class 0.5 (±0.5% of reading), the yield region is sensitive to loading rate, and pendulum strike velocity is on the order of 5 m/s. Every criterion defers to the drawing, technical agreement and test method — this card cites no standard numbers.

#### Machines, gripping and data distortion
Machines are calibrated periodically and checked daily with reference bars — a drifting machine drifts every number together, and drifts "reasonably". Alignment comes first: eccentric grips add bending, giving skewed fractures and low yield, sometimes breaking in the grip section; wedge grips that slip draw a false plateau that looks like yield. Deformation sources must be separated: an extensometer on the gauge length measures the specimen itself; reading crosshead displacement adds frame and grip elasticity, making the elastic region look soft.

#### Impact testing and the ductile-brittle transition
Impact's value lies in two magnifiers: temperature and the notch. Most structural steels, with low temperature, thick section and high strain rate stacked together, move from dimple rupture to cleavage or intergranular fracture, and the transition is steep: a few tens of degrees can drop impact energy from hundreds of joules to single digits, with almost no yield warning before brittle fracture. Engineering characterises it with a transition curve: an upper shelf (fully ductile), a lower shelf (fully brittle) and a criterion point in between (shear-fracture appearance, indicative). Three disciplines: impact energy is a notched, dynamic comparison index, not a design stress; sub-size specimens cannot be compared directly with standard ones, and the report must state specimen type; join different temperatures into a curve and read the trend.

#### Criteria, retests and rounding
Judgement follows four checks: yield not below the grade or agreement floor; tensile inside the specified range (high-strength grades have a ceiling, to guard ductility); elongation not below the floor; impact energy meeting the threshold for that temperature — all four together, because watching tensile alone lets "strong enough, ductile too little" through. Welded joints add one more: whether the break sits in the base metal or the weld means quite different things.

Invalid and non-conforming must be kept apart: breaking outside the gauge length or in the grips, specimen machining defects, grip slip and incomplete dimension records are all invalid and may be retested; how to sample and how many to retest must be written into the protocol before the test, because rules improvised afterwards slide into "test until it passes". Round per the method document, and on dispute keep the specimens for retest or send them to a third-party lab in parallel.

#### Guarding against classic misreads
Unlabeled specimen direction — rolled stock is anisotropic, longitudinal and transverse differ hugely; sampling direction must be recorded. Out-of-spec notches — impact values are hypersensitive to notch radius; a badly ground notch voids the batch. Pushing hardness-to-strength conversions too far — the conversion holds approximately only within one grade and structure; criticals pull directly. Uncontrolled test temperature — steel fine at room temperature may fracture brittle in the cold (the ductile-brittle transition that impact testing exists to expose).

Some are subtler: treating the mill certificate as acceptance data — that is the mill's conclusion on its own bars; letting one point stand for a batch — properties are statistics; a specimen passing does not mean the part passes — the part's section, flow lines and surface state all differ. Strength and toughness cannot be inferred from each other, and a static pass does not prove fatigue life.

#### The division of labor with hardness
A "fast and true" pairing: hardness testing (card 828) is fast, micro-damaging, straight onto the part — the line's daily gate; mechanical testing is slow, destructive, coupon-bound — delivering design allowables and final acceptance. Lines indent hardness daily and pull bars per batch — when conclusions conflict, mechanical testing rules.

Mechanical testing rules on conflict because hardness is a local plastic response under an indenter, shaped by surface, case depth, structure and conversion tables; mechanical testing samples the standard orientation over the full section and gives the quantity design uses. Where full inspection, in-service parts, site work or through-depth gradients matter, only hardness can do the job. The two are "screen" and "judge".

#### Boundary: what this card covers
Composition goes to card 834 spectrometry, hardness to 828, structure and fracture faces to 816 metallography, residual stress to its own card, nondestructive testing overall to the NDT overview, and quenching, tempering and Q&T to their own process cards. Fatigue, fracture toughness and high-temperature creep are specialised tests, not covered here; every numerical criterion defers to drawings, technical agreements and method documents.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Tensile test: the dumbbell bar gripped and pulled by opposing arrows; the force-elongation curve rising through yield and tensile peak to fracture">
  <path d="M40 82 H72 L84 88 H116 L128 82 H160 V118 H128 L116 112 H84 L72 118 H40 Z" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/>
  <rect x="34" y="76" width="32" height="48" fill="var(--gray-4)" opacity="0.45"/>
  <rect x="134" y="76" width="32" height="48" fill="var(--gray-4)" opacity="0.45"/>
  <path d="M30 100 H14 M14 96 l-7 4 7 4" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M170 100 H186 M186 96 l7 4 -7 4" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <line x1="88" y1="88" x2="88" y2="112" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="112" y1="88" x2="112" y2="112" stroke="var(--gray-4)" stroke-width="1"/>
  <path d="M232 40 V160 H384" fill="none" stroke="var(--gray-4)" stroke-width="1.4"/>
  <path d="M240 152 L272 118 L286 116 C300 104 318 84 330 72 Q338 80 344 96" fill="none" stroke="var(--brand)" stroke-width="2.5"/>
  <circle cx="272" cy="118" r="2.5" fill="var(--orange)"/>
  <circle cx="330" cy="72" r="2.5" fill="var(--orange)"/>
  <circle cx="344" cy="96" r="2.5" fill="var(--red)"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="6" y="90">Pull</text>
    <text font-size="12" x="10" y="66">Grip</text>
    <text font-size="12" x="44" y="156">Bar (dumbbell)</text>
    <text font-size="12" x="224" y="52">Force</text>
    <text font-size="12" x="350" y="176">Elong</text>
    <text font-size="12" x="280" y="140">Yield</text>
    <text font-size="12" x="296" y="58">Tensile peak</text>
    <text font-size="12" x="352" y="100">Break</text>
    <text font-size="12" x="40" y="204">Tensile: gripped and pulled</text>
    <text font-size="12" x="254.8" y="204">Force-elongation curve</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="32" y1="69" x2="40" y2="78"/>
    <line x1="84" y1="149" x2="100" y2="114"/>
    <line x1="278" y1="136" x2="274" y2="121"/>
    <line x1="318" y1="62" x2="329" y2="70"/>
    <line x1="350" y1="97" x2="346" y2="96"/>
  </g>
</svg>
```

### 一句话
Hardness is the snapshot, mechanical testing the full film — yield, tensile, elongation and toughness: the final numbers all come from destructive tests.

### 使用场景
**什么时候用**
- Incoming acceptance and grade-strength re-verification
- Mechanical bar sampling for heat-treatment batches
- Welding procedure qualification and failure analysis
- First-article approval for new materials, new suppliers, substitutes
- Type tests confirming design allowables
- Arbitration retests in quality disputes

**什么时候不用**
- Line-wide 100% checks — destructive tests cannot run per piece; hardness does it
- In-service parts — sampling destroys them; hardness and UT instead
- Daily "hard or soft" triage — hardness is faster
- Structure and inclusion checks — go to metallography
- Fatigue life questions — static tests cannot answer
- Thin walls and sealed finished parts that forbid sampling — NDT and hardness instead

### 主线位置
当前: 1
标题: Mechanical testing flow
说明: Sample — grip — load — read; specimen quality is data quality

1. Sample and prepare —— dumbbell bars cut to standard orientation
2. Measure —— actual section area and gauge length
3. Grip and load —— aligned, constant rate to fracture
4. Read —— yield, tensile, elongation
5. Read the fracture —— dimples or brittle: properties and faces confirm each other

### 容易混淆
- vs **Hardness Testing**：direct vs indirect — mechanical tests yield strength and toughness design data directly (destructive, coupon-bound); hardness indents and infers (fast, micro-damage, on the part); "design data pulls bars, the line indents". The difference is data nature and specimen price.
- vs **Metallography**：properties vs structure — mechanical tests measure "how strong, how tough"; metallography sees "what structure" (card 816); "properties fail, run mechanics; causes sought, run metallography". The difference is output type.
- vs **Spectrometric Analysis**：properties vs composition — spectrometry (card 834) checks elements, mechanical testing checks performance; the same composition through different heat treatments can differ in strength by a factor of two, so "composition passes, properties fail" is normal — complementary, not interchangeable.
- vs **Fatigue Testing**：static vs cyclic — tensile and impact are single loads; fatigue answers how many cycles until a crack; a static pass does not prove life, and fatigue cracks often start far below yield.

### 选择题
Why does the impact test notch its specimen — the main purpose?
- A. Saving a little specimen material
- B. Concentrating stress at one point so the ductile-brittle difference shows itself fully
- C. Easier clamping
- D. Making the fracture land on the marked line
答案: B
解析: The notch concentrates stress — brittle stock snaps in one blow, tough stock absorbs great energy; only the notch pulls the ductile-brittle difference apart (B); saving material (A) and clamping (C) are not the aim, and the fracture's location is an outcome, not a purpose (D).

### 接下来学什么
- [[hardness-testing]] —— the line's daily indirect version: hardness testing
- [[metallographic-analysis]] —— the cause-hunting partner: metallography
- [[spectrometric-analysis]] —— the other half of acceptance: composition spectrometry
- [[quench-and-temper]] —— the process the bars most often verify: Q&T
- [[residual-stress-testing]] —— another "inside" measurement: residual stress
