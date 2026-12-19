## 702. Normalizing

- id: `normalizing`
- 主题: `t7`

### 你可能会说

> Coarse grains after forging — normalize with one air cool.

### 是什么
Normalizing heats steel above the transformation point, soaks, then cools in still air — a bit faster than annealing, finer structure, slightly harder; the most economical heat treatment for medium-carbon parts and forgings. It is a preparatory treatment: by recrystallizing and refining the uneven as-cast, as-forged or overheated structure, it gives machining and final heat treatment (quench and temper, carburizing, induction hardening) a uniform fine-grained starting point — whether a part needs it starts with whether the blank carries an "uneven structure" debt to pay.

### 别名
Normalizing treatment、Air-cooling treatment

### 正文分点
#### Principle
Heat above the transformation point to austenite, then out of the furnace into air — air cooling sits between furnace cooling (annealing) and oil quenching: greater undercooling than annealing means ferrite and pearlite transform at a lower temperature, grains refine, and the pearlite share rises. "Grain refinement" is normalizing's signature: as-cast coarse grains, uneven as-forged structure, overheated structure — one normalize recrystallizes them all finer. "Air cool" is the whole difference from annealing, and the essence.

Break the causal chain apart: heat above Ac3 and the original ferrite plus pearlite (or as-forged, as-cast structure) all turns into austenite, wiping the old structure's memory; soaking makes the austenite composition uniform and its grains converge; the undercooling of air cooling then pushes transformation to the upper pearlite range, where ferrite nucleates at austenite grain boundaries and pearlite colonies grow in the remaining austenite — the greater the undercooling, the higher the nucleation rate, the finer the ferrite grains and pearlite colonies and the smaller the lamellar spacing, which is exactly why normalized parts come out slightly stronger and harder than annealed ones.

Refinement has limits: normalizing refines by transformation recrystallization, but too high a temperature or too long a soak coarsens the austenite first, and air cooling can only transform that coarse grain; burning is irreversible, and an overheated coarse grain is corrected by a single well-tempered normalize — repeating it is not automatically better.

#### What it makes
Preparatory treatment of forgings and castings: medium-carbon steel forgings normalized (better machinability and a uniform fine structure for quench and temper or hardening), cast steel grain refinement (recrystallizing the as-cast coarse grain), normalizing weld joints (homogenizing the heat-affected zone), low-carbon steel normalized instead of annealed (slightly higher hardness makes chips break well — annealed low-carbon steel is too soft and gummy). Results: hardness a touch above annealing (an HB-scale difference), fine structure, uniform properties. "Normalize after forging" is the standard flow for medium-carbon parts.

By purpose it splits three ways: first, curing — removing as-cast coarse grains, as-forged banding and Widmanstätten structure, and the carbide network of hypereutectoid steels; second, setting hardness — landing hardness in the cutting window, which for medium-carbon steel means a little harder than annealed, so chips break and the tool does not gum; third, laying the base — providing a fine, uniform austenitizing start for quench and temper, carburizing or induction hardening, which cuts distortion and cracking risk in the final treatment. The three purposes usually coexist; the parameters follow the dominant one.

In automotive parts, normalizing's most typical place is the forging: connecting rods, gear blanks, half shafts and steering knuckles are normalized after forging and before rough machining; carburizing gear steels are often isothermally normalized after forging to control grain size and the hardness band; bar stock cut straight to size has no forging-coarse-grain issue, so normalizing is not mandatory there.

#### Why normalizing is cheap and everywhere
Air cooling frees the furnace for the next charge (capacity doubles) and needs no quench media or gear — equipment time and energy both saved. Medium-carbon structural parts (shafts, gear blanks, connecting rods) run the standard chain "forge → normalize → rough machine → quench and temper" — normalizing buys structural preparation at very low cost. Read the chain and normalizing's position follows: it is the "way station", not chasing final properties but "a uniform fine-grained starting point".

The cost gap sits in three places: furnace time — annealing must cool with the furnace to a lower temperature before charging out, while a normalized charge leaves hot and the furnace takes the next load; media and equipment — no quench oil, water tank or washing, and no waste-liquid handling; energy — you pay for one heating only. The price is that air-cooling uniformity depends on people: loading pattern, airflow and ambient temperature all affect the result, so the quality cost shifts to consistency control.

#### Typical defects
Hardness high: air cooling too fast (wind, thin sections) or carbon on the high side — mixed large and small parts in one furnace are the common cause. Hardness uneven: over-dense loading, locally blocked airflow. Grains still coarse: insufficient heating or soak. Decarburization: unprotected heating (the same risk as annealing). Normalizing checks are also "hardness + metallography", with grain-size rating the metallographic focus.

Link each anomaly to its consequence: too-high hardness breaks tools and induces work hardening; too-low hardness gums the tool and makes size unstable; hardness scatter usually comes from mixed loading, stacking or uneven furnace temperature; coarse grains cut toughness, and after carburizing they coarsen the martensite and hurt gear bending fatigue; decarburization lowers surface hardness and fatigue strength; distortion out of tolerance sends you back to cooling uniformity and fixturing.

#### Heating temperature and soak: how the window is set
Temperature follows the steel: hypoeutectoid steels go 30–50 °C above Ac3 so all ferrite dissolves into austenite and no residual ferrite causes soft spots or mixed grain; hypereutectoid steels go 30–50 °C above Acm so the grain-boundary network of proeutectoid cementite dissolves, preparing the way for the spheroidizing anneal that follows (see [[spheroidizing]]). The soak aims at through-heating plus complete transformation, with time set by section, charge weight and furnace type; shops often estimate on the order of 1–2 min per mm of section (indicative, and the process document governs); do not mix steel grades and sections in one charge, and leave airflow channels between parts.

#### Air-cooling speed is not a constant
"Air cool" sounds like a fixed action, but real cooling rates run from a few degrees per second in thin small parts to under one degree per second at the core of a heavy section (indicative) — an order of magnitude apart. Section size, surface-to-volume ratio, loading pattern and ambient airflow all change the rate; a slower rate pushes transformation up in temperature, coarsens the pearlite and drops the hardness — a large part coming out softer than a small one under the same process is normalizing's most common "same furnace, different properties". Hardenability amplifies it: a low-alloy steel may air-cool into the bainite range or even to martensite, hard enough to make cutting difficult, in which case you switch to isothermal normalizing or annealing; thin-walled slender parts often need straightening after normalizing (see [[straightening]]).

#### Isothermal normalizing: gear steel's common variant
Isothermal normalizing replaces "air cool" with controlled cooling plus holding: after austenitizing, the charge is cooled fairly quickly to the upper pearlite range (typically on the order of 550–650 °C, indicative), held until transformation completes, then air cooled; isothermal transformation gives ferrite and pearlite sizes, proportions and hardness more uniform than plain air cooling, and a batch hardness band can narrow to the order of a dozen HB (indicative). Gear steels favor it because one source of distortion consistency after carburizing and hardening is exactly how uniform the structure and hardness are after normalizing; the price is controlled-cooling and holding equipment plus a longer cycle, which suits consistency-sensitive production volumes. It shares only the word "isothermal" with austempering (see [[isothermal-quenching]]): one yields ferrite plus pearlite in the pearlite range, the other yields bainite in the bainite range.

#### Quality checks and failure criteria
Acceptance of normalized parts is usually a three-way check of hardness, metallography and decarburized layer: Brinell hardness sampled by lot (see [[hardness-testing]]) to see whether it falls inside the drawing or technical-agreement range, and how much it scatters within a lot or a part; metallography for structure type and proportion, grain size, banding, Widmanstätten structure, the carbide network of hypereutectoid steels and decarburization depth (see [[metallographic-analysis]]). Criteria must map to consequences: coarse grains coarsen carburized martensite and hurt gear bending fatigue; decarburization lowers surface hardness and fatigue strength; low-hardness parts carry higher distortion risk into hardening. Grain-size level and decarburization limits follow the drawing or technical agreement — there is no universal number.

Boundary: this card covers normalizing's principle, temperature window, cooling control, the isothermal variant and quality criteria; softening routes belong to [[annealing]], quenching and martensite to [[quenching]], tempering after quench to [[tempering]], quench and temper to [[quench-and-temper]], stress relief to [[stress-relief-annealing]], spheroidizing anneal to [[spheroidizing]], hardness and metallographic judgment to [[hardness-testing]] and [[metallographic-analysis]] respectively, and forging-structure background to [[die-forging]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Normalizing cycle: austenitized and soaked, then cooled in still air — a cooling rate between annealing and quenching">
  <rect x="60" y="40" width="310" height="52" fill="var(--brand)" opacity="0.06"/>
  <line x1="60" y1="40" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="92" x2="370" y2="92" stroke="var(--red)" stroke-width="1" stroke-dasharray="5 4" opacity="0.7"/>
  <path d="M78 186 C96 118 108 82 126 78 L172 76 C210 110 260 150 316 182" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M228 108 L246 128" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="4 4"/>
  <path d="M244 120 l8 -2 M246 130 l-2 -8" stroke="var(--gray-4)" stroke-width="1.6" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="46" y="32">Temp</text>
    <text font-size="12" x="352" y="208">Time</text>
    <text font-size="12" x="298" y="88">Transform line</text>
    <text font-size="12" x="90" y="66">Austenitize · soak</text>
    <text font-size="12" x="234" y="102">Air cool (mid)</text>
    <text font-size="12" x="10.6" y="221.4">Normalize after forging: finer grain, better cutting, cheap</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="124" y1="72" x2="130" y2="76"/>
    <line x1="252" y1="94" x2="262" y2="104"/>
  </g>
</svg>
```

### 一句话
Heat, soak, cool in still air — a touch faster than annealing, finer grains, slightly harder: the way station's standard move.

### 使用场景
**什么时候用**
- Medium-carbon forgings' preparatory treatment (machinability + uniform structure)
- Cast steel grain refinement
- Low-carbon steel normalized in place of annealing (machinability management)
- Homogenizing weld heat-affected zones
- Hypereutectoid steel's carbide-network precursor step (spheroidizing follows)
- Isothermal normalizing after forging carburizing gear steels (grain and hardness-band control)

**什么时候不用**
- High-carbon steel wanting soft machining — annealing (spheroidizing) fits better
- Medium-carbon parts with final-property specs — normalize, then quench and temper
- Complex crack-sensitive shapes — air cooling's stress risk (anneal instead)
- High-hardenability alloy steel in large sections — air cooling may over-harden or scatter; switch to isothermal normalizing or annealing
- Bar stock with an already uniform structure that cuts well — no need to normalize for its own sake

### 主线位置
当前: 1
标题: Normalizing flow
说明: Heat — soak — air cool; refinement is the goal

1. Load and heat —— above the transformation point, soak through
2. Soak —— structure fully austenitized
3. Out to air cool —— spread evenly in still air
4. Stand to cool —— shield large parts from wind, slow thin ones
5. Inspect —— hardness, grain size and structure checks

### 容易混淆
- vs **Annealing**：the cooling medium — normalizing air-cools (fine grain, slightly hard); annealing furnace-cools (softened most thoroughly); always compared in pairs, "normalize for uniform refinement, anneal for thorough softness". The difference is cooling speed and goal.
- vs **Quenching**：both fast — quenching is extreme (martensite, hardening); normalizing's air cool only reaches pearlite class (no hardening); "normalize doesn't harden, quench does". The difference is cooling magnitude and transformation product.
- vs **Quench and Temper**：normalize prepares, Q&T finishes — quench-and-temper delivers final combined properties; normalizing only prepares the structure; many parts run "normalize → machine → quench and temper". The difference is position in the chain.
- vs **Isothermal Normalizing**：same family, different variant — plain normalizing cools in still air, its rate drifting with loading and section; isothermal normalizing uses controlled cooling plus isothermal transformation for consistency, a narrower hardness band, higher cost. The difference is whether the cooling rate is controlled.

### 选择题
Medium-carbon forgings run "forge → normalize → rough machine → quench and temper → finish". What does normalizing do here?
- A. Delivers the final mechanical properties
- B. Refines the as-forged structure, homogenizes and improves machinability — a uniform fine-grained starting point for the later quench and temper
- C. Keeps the forging from rusting
- D. Softens the forging for welding
答案: B
解析: Normalizing is the "way station" — as-forged coarse grains recrystallize finer and machinability improves, with final properties left to Q&T; its hardness sits slightly above annealing, neither a softening endpoint (A, D both wrong directions) nor about rust (C). If normalizing temperature is low or cooling runs out of control, that starting point is uneven, and the scatter and distortion after quench and temper grow with it.

### 接下来学什么
- [[quench-and-temper]] —— normalizing's downstream: quench and temper
- [[annealing]] —— the furnace-cooled contrast: annealing
- [[quenching]] —— the faster cooling: quenching and martensite
- [[spheroidizing]] —— high-carbon steel's softening route: spheroidizing annealing
- [[metallographic-analysis]] —— how to judge a normalized part's structure
- [[hardness-testing]] —— how to verify a normalized part's hardness
