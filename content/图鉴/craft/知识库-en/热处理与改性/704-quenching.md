## 704. Quenching

- id: `quenching`
- 主题: `t7`

### 你可能会说

> Bearings need high hardness — quench it: rapid cooling makes martensite.

### 是什么
Quenching is a hardening heat treatment: steel is heated above the austenitizing temperature, soaked through, then cooled faster than the critical cooling rate so that carbon "has no time to precipitate" and a diffusionless martensitic transformation takes place. It changes no chemistry, only the structure, through "heat, then rapid cool": the same 45 steel is soft enough to file when annealed and hard enough to scratch glass when quenched — the difference is that one transformation, and all the drama of steel strengthening lives in that "instant of rapid cooling". Quenching is the source process of steel hardness and the first stage of almost every "quench + temper" chain.

### 正文分点
#### Principle
Austenitized steel cooled fast enough leaves carbon atoms no time to precipitate as cementite — they are "frozen" inside a distorted body-centered structure: martensite (a carbon-supersaturated solid solution whose heavily distorted lattice is what makes it hard). Cooled too slowly, the steel becomes pearlite or bainite instead (soft). Hardenability is a material property (alloying lets thick sections cool through — hardenability decides whether a big part can quench through); actual microstructure is decided by cooling rate and section size together. "Rapid cooling makes martensite" is the core physics of steel strengthening.

The heating window comes from the phase diagram: hypoeutectoid steels are heated to 30–50 °C above Ac3, hypereutectoid steels to 30–50 °C above Ac1 (textbook convention). Below the window, austenitizing is incomplete — undissolved ferrite or carbides remain, and the part comes out under-hard with soft spots; above it, the grain coarsens, the martensite needles thicken, toughness drops and the tendency to crack grows. Soaking must do three things at once: dissolve the carbon fully, homogenize the composition and keep the grain from growing — "temperature sets the ceiling, time sets the uniformity".

On the cooling side the core variable is the cooling rate: the CCT curve has a critical cooling rate — faster than it, the transformation is pushed to low temperature and the austenite shears into martensite as a whole; slower than it, ferrite, pearlite or bainite precipitates first and the hardness stays low. The martensitic transformation works by lattice shear and needs no carbon diffusion: carbon is forced into supersaturation, stretching the lattice from cubic to tetragonal, and that distortion field is where the hardness comes from. Cooling that stops short of Mf leaves retained austenite behind — softer, and prone to later transformation that drifts the dimensions.

#### What it makes
Hardening of structural and tool steels: quenching in the quench-and-temper of shafts and gears (paired with tempering), bearing steel quenching (hardness and wear resistance), tool and die quenching (the core operation of tool steels), spring steel quench-and-temper (elastic limit). Quenched steel is extremely hard but brittle (martensite's nature) and carries high internal stress (the quench temperature gap) — so quenching is never delivered alone; "quench + temper" travel as a pair (quench-and-temper is its standard combo). Hardness reaches the fifties-to-sixties HRC — a leap of magnitude in material stiffness.

By cooling route, quenching comes as a family: single-medium quenching (water, oil, polymer solution) is the most common; two-medium quenching cools in water then oil, with a narrow window; martempering holds briefly in a salt bath above Ms before final cooling (see [[martempering]]); austempering holds in the bainite range for a constant-temperature transformation (see [[isothermal-quenching]]); vacuum high-pressure gas quenching brings no oxidation or decarburization (see [[vacuum-heat-treatment]]). By steel grade: medium-carbon steels are quenched and high-tempered for quench-and-temper, low-carbon alloy steels are carburized and then quenched for gears (see [[carburizing]]), bearing and tool steels are quenched and low-tempered, spring steels are quenched and medium-tempered.

#### Quench stresses and cracking are its shadow
Rapid cooling makes the surface cool and shrink first, the core later — thermal stress plus transformation stress (martensite expands as it forms) stack up to enormous internal stress. Sudden section changes, notches and a hardenability mismatch all invite quench cracking. "Quenching is the most dangerous step in heat treatment" — countermeasures: choose the medium wisely (water fierce, oil gentler, salt bath mild), pre-cool, marquench, and temper promptly (leaving a quenched part untempered overnight is an industry ban — cracking risk). Quenching's process discipline is far stricter than any other heat treatment.

The root of the stress is that surface and core are out of step: early in cooling the surface shrinks first and goes into tension while the core is in compression (thermal stress); below Ms the surface transforms to martensite first and expands, pushing the core outward and reversing the sign (transformation stress). The two peaks are not simultaneous and point opposite ways, and the tensile zone left after they superimpose is where cracks are born — section changes (steps, keyways, holes), sharp corners and thread roots, machining marks, non-metallic inclusions and decarburized layers are all high-risk sites. The countermeasures form a set: round the corners, choose the medium by steel grade, pre-cool complex parts, use martempering or austempering, and temper immediately after quenching; high-carbon large parts must also guard against delayed cracking (cracks may appear hours to days after the quench).

#### Typical defects
Hardness short: underheating, decarburization, insufficient cooling rate (not quenched through) — judged with a hardness tester. Overheat cracking: too hot coarsens the grain, cracks follow the coarse boundaries. Distortion: uneven cooling or bad loading — thin sheet and slender parts are the usual victims (quench distortion is the precision part's enemy — leave grinding stock). Soft spots: local decarburization or uneven cooling. A quenched part is accepted on three items: "hardness + microstructure (martensite rating) + distortion" — distortion management (grinding stock plus straightening) is part of the process-chain design.

Test methods map one-to-one onto defects: hardness finds under-hardness and soft spots (Rockwell on the surface; grind off any decarburized layer first, or the reading comes out falsely low); metallography checks the martensite rating, the retained austenite content and the decarburized depth; magnetic particle or penetrant inspection finds surface cracks (see [[magnetic-particle-testing]]); a dial indicator checks distortion, judged against the grinding stock on the drawing. The common escape is "hardness passes, microstructure fails" — hardness reads an average, while coarse martensite, excess retained austenite and carbide networks are visible only under the microscope.

#### Process window: heating, soaking and cooling media
The heating temperature is taken from the phase-diagram window and then fine-tuned to composition: heats at the upper limit of carbon and alloying elements take the lower end to avoid grain coarsening, heats at the lower limit take the upper end to secure hardening. Soak time is estimated from effective thickness and furnace type — salt baths and induction are fast, box furnaces slow; the rule is "soak through and go", because staying longer only buys grain growth and a deeper decarburized layer. Load slender parts vertically and leave gas channels between parts; an air furnace oxidizes and decarburizes, and protective atmosphere, protective coatings or vacuum heating are the three countermeasures.

Cooling media rank by cooling rate: water is the fiercest and cheapest, but its vapor-blanket stage cools unevenly and invites soft spots and distortion — salt water and agitation break the blanket early; oil is gentler, especially through the martensite range, and is the standard choice for alloy and complex parts, at the cost of aging, oil smoke and cleaning; polymer quenchants tune the rate by concentration, sitting between water and oil; salt and alkali baths carry martempering and austempering; vacuum high-pressure gas quenching gives no oxidation or decarburization and low distortion, with a cooling ceiling usually below oil. The principle: the rate should be "just fast enough to beat the critical rate", not as fast as possible — any extra rate is simply converted into more stress and distortion.

#### Hardenability: can a thick part quench through
Hardenability measures how deep a part can be hardened under given conditions; it is set by the alloying elements (which shift the CCT curve right) and by the austenite grain size, and is characterized industrially by the end-quench test: a standard cylindrical specimen is quenched by a water jet at one end and hardness is measured along its length, giving a hardness-versus-distance curve, and the hardenability band of a grade is the basis for selecting steel. When hardenability falls short, the core of a thick section precipitates ferrite and pearlite first — "hard outside, soft inside" — and the core yields first under load; the countermeasures are a steel of higher hardenability, a faster cooling rate (agitation, salt water, spraying) or a thinner section in the design. Keep it apart from hardness capability: hardness capability is "how hard it can become", governed mainly by carbon content (saturating above about 0.6%); hardenability is "how deep it can harden". Small parts are judged on hardness capability, thick parts on hardenability — confusing the two is the most common misuse on the shop floor.

#### Process chain and boundary
Quenching sits in a sandwich position in the process chain: upstream is preparatory heat treatment (normalizing or annealing to refine the grain and soften the steel for rough machining — see [[normalizing]] and [[annealing]]), rough-machining stock and protection against decarburization; downstream is tempering (mandatory, see [[tempering]]), straightening (see [[straightening]]), grinding to remove distortion and the decarburized layer, surface strengthening and non-destructive testing. The layout rules: leave enough stock before quenching, schedule the temper tight after it, and put finish machining after heat treatment.

This card covers the quenching operation itself only; tempering belongs to [[tempering]], quench plus high-temperature temper to [[quench-and-temper]], martempering to [[martempering]], austempering to [[isothermal-quenching]], induction hardening to [[induction-hardening]], carburizing and nitriding to [[carburizing]] and [[nitriding]], vacuum and cryogenic treatment to [[vacuum-heat-treatment]] and [[cryogenic-treatment]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Quenching temperature-time curve: heat above the transformation temperature and soak for austenitizing, then quench rapidly across the transformation line to gain martensite, and temper to stabilize the structure">
  <!-- Austenite-region shading -->
  <rect x="60" y="40" width="310" height="52" fill="var(--brand)" opacity="0.06"/>
  <!-- Axes -->
  <line x1="60" y1="40" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <!-- Transformation-temperature line -->
  <line x1="60" y1="92" x2="370" y2="92" stroke="var(--red)" stroke-width="1" stroke-dasharray="5 4" opacity="0.7"/>
  <!-- Process curve: heat — hold — quench — temper -->
  <path d="M72 186 C90 130 100 86 118 80 L158 78 C180 120 192 160 204 180 L236 180 C244 162 252 156 262 154 L348 152"
        fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <!-- Key points -->
  <circle cx="118" cy="80" r="4" fill="var(--brand)"/>
  <circle cx="204" cy="180" r="4" fill="var(--orange)"/>
  <!-- Labels -->
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="46" y="32">Temp.</text>
    <text font-size="12" x="352" y="208">Time</text>
    <text font-size="12" x="300" y="88">Transformation</text>
    <text font-size="12" x="76" y="66">Austenitize · soak</text>
    <text font-size="12" x="96" y="152">Quench → martensite</text>
    <text font-size="12" x="272" y="140">Temper</text>
  </g>
  <!-- Leader lines -->
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="122" y1="70" x2="119" y2="76"/>
    <line x1="140" y1="148" x2="182" y2="128"/>
    <line x1="284" y1="144" x2="272" y2="153"/>
  </g>
</svg>
```

### 一句话
Heat above the transformation temperature, then quench — carbon has no time to precipitate and is frozen straight into hard martensite; tempering then settles it down.

### 使用场景
**什么时候用**
- Parts needing high hardness and wear resistance: bearings, gears (paired with carburizing), tools and dies
- The first half of quench-and-temper (quench + high-temperature temper)
- Spring-type elastic parts (quench + medium-temperature temper)
- Final hardening of carburized and induction-hardened parts (through or local)
- Automotive driveline parts: gearbox gears, half shafts, wheel bearings, suspension springs
- Tools, dies and gauges (dimensionally stable ones also get cryogenic treatment and aging)

**什么时候不用**
- Parts where toughness comes first and high hardness is not needed under impact (normalize, anneal)
- Direct quenching of low-carbon steel (it cannot harden — carburize first)
- Very complex thin-wall parts with plain quenching (use martempering, austempering or vacuum gas quenching)
- Thick sections of low-hardenability steel (they will not quench through — change the steel or the design)
- Precision parts that cannot carry grinding stock (distortion uncontrollable)
- Cases that only need softening or stress relief (annealing, stress-relief annealing)

### 主线位置
当前: 1
标题: Quenching process flow
说明: Heat — quench — temper promptly; the strictest discipline of all

1. Load and heat —— austenitizing temperature, protected against decarburization (protective atmosphere)
2. Soak through —— carbon fully dissolved
3. Quench —— water / oil / salt bath chosen by steel grade
4. Interrupted quench —— marquench to control distortion (as needed)
5. Temper promptly —— temper straight out of the quench against cracking

### 容易混淆
- vs **Tempering**：hardening vs stabilizing — quenching makes martensite (hard, brittle), tempering settles martensite down (toughness returns, hardness drops one notch); "quenching makes the hardness, tempering gives the toughness". The difference is the operation and its purpose.
- vs **Normalizing**：air cooling vs rapid cooling — normalizing also austenitizes, but air-cools to pearlitic structures (no hardening), while quenching rapid-cools to martensite (hardened); the order of magnitude of cooling rate is the dividing line, and normalizing is mostly preparatory while quenching is mostly final. The difference is cooling rate and product.
- vs **Carburizing**：structure vs chemistry — carburizing "adds carbon to the surface first, then quenches" (hard outside, tough inside), changing the surface chemistry; plain quenching changes no chemistry and treats the whole section alike; "through quenching changes the whole, carburizing hardens only the surface". The difference is the treated object and carbon content.
- vs **Induction hardening**：furnace vs induction — induction heats only the surface layer and quenches it instantly (local hardening, small distortion), while furnace quenching heats and quenches the whole section; local hardening of shafts goes to induction. The difference is the heating extent.

### 选择题
Why is "temper promptly" a hard rule after quenching — what happens to a quenched part left overnight untempered?
- A. Nothing much; only the hardness drifts
- B. Quenching internal stress (thermal + transformation) is enormous and martensite is unstable — stress relief plus retained-austenite transformation during standing can trigger delayed cracking
- C. Hardness slowly rises
- D. Only the surface oxidizes
答案: B
解析: A quenched part's internal stress is a "fully drawn spring" — cracks may quietly nucleate while it sits (delayed cracking — especially dangerous in high-carbon steel and large parts); prompt tempering releases the stress and stabilizes the structure. This is not slow oxidation or hardness drift (A, C, D), nor ordinary thermal expansion — it is an aging process driven jointly by structural transformation and residual stress.

### 接下来学什么
- [[tempering]] —— quenching's fixed partner: tempering
- [[quench-and-temper]] —— quench plus high-temperature temper combined: quench-and-temper
- [[martempering]] —— the distortion-controlled cooling route: martempering
- [[induction-hardening]] —— the surface-hardening route: induction hardening
- [[isothermal-quenching]] —— the gentle quench for complex thin-wall parts: austempering
