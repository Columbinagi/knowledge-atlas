## 838. Acid Pickling

- id: `acid-pickling`
- 主题: `t8`

### 你可能会说

> A fresh forging wears a coat of scale — draw wire with it on and the die dies. Soak it in acid — yet high-strength steel fears exactly that.

### 是什么
Acid Pickling dips the work in acid to dissolve surface scale and rust — forgings', rolled and heat-treated stock's "descaling standard", holding two jobs at once: grinding-burn inspection, and high-strength steel's top hydrogen-embrittlement risk.

Its place is peculiar: it cleans rather than modifies — it removes only what does not belong to the part, leaving structure and properties untouched; yet cleaning is not risk-free, because the acid also attacks the base metal and hydrogen seeps into the steel at the same time. Nor does it stand alone on the line: hot-rolled coil, forgings and wire rod all pass through it before the next step — wash badly here and the dies and coatings downstream pay for it.

### 别名
Acid dipping、Pickling、Acid descaling

### 正文分点
#### Principle
Scale is iron oxide's layered structure; sulfuric or hydrochloric acid strips it by two mechanisms: acid creeps through cracks to the iron base, and the hydrogen bubbles from iron-acid reaction push from under the skin, "lifting" the scale off, while acid dissolves the oxides directly. The bath's three controls: concentration and temperature (speed), inhibitor (dissolves scale, spares the base), and the time window (over-etched bites the base, under-washed leaves scale). After washing: rinse, neutralize, dry — residual acid keeps corroding later.

Take the scale apart: from outside inward it is roughly three layers — a thin, dense hematite skin, a magnetite middle, and a porous, cracked wustite layer against the metal. Acid always enters through the innermost layer first.

Descaling thus runs three ways at once: acid creeps through cracks to the interface, dissolves the wustite first and opens voids under the skin; the iron-acid reaction evolves hydrogen, whose bubbles lever the scale off from inside; and the acid also dissolves the outer oxides directly. "Hydrogen lifting the scale" does the heaviest work — how fast pickling runs depends less on how well the acid dissolves oxides than on how readily the base metal gives off hydrogen. Reaction products (ferrous sulfate or ferrous chloride) build up in the bath; once iron passes a limit, pickling slows and pitting and smut appear, so bath life is judged by acid concentration and iron content together, with limits per the process document. Temperature is the easiest throttle: roughly every ten degrees up nearly doubles the rate (rule-of-thumb level, indicative), but it also speeds over-pickling and hydrogen pickup. The inhibitor is the other rein — it adsorbs on bare metal and suppresses the iron-acid reaction (and hydrogen uptake with it) without much hindering oxide dissolution; too little and over-pickling runs, too much and pickling slows, leaving a residual film.

#### What it makes
Three-shift work: forgings', rolled and heat-treated stock's descaling (surface prep before cold work and coating — cleaning only, no plating, staying inside its lane); pre-drawing derust (card 222's warning: improper pickling charges hydrogen, mortal to high-strength wire); grinding-burn inspection (cards 310/338's "etch check" — burned zones' temper colors revealed by acid, the visual gate of gear and surface grinding, complementing Barkhausen).

By line shape there are three homes: continuous pickling lines — hot-rolled coil is uncoiled, scale-broken, pickled, rinsed and dried before the cold mill; batch tanks — forgings, heat-treated parts and fasteners go through in baskets, suited to many grades in small volumes; and stainless and special-steel pickling-passivation — weld and heat tints and the chromium-depleted layer come off in a mixed acid, then passivation restores the corrosion-resistant film.

#### Key parameters and process window
The bath's three factors — concentration, temperature, time — compensate and constrain one another. Sulfuric baths run at a few to ten-plus percent and around sixty to seventy degrees Celsius (typical levels); hydrochloric baths of similar concentration work from ambient to about forty degrees, fast but fuming. Time follows scale thickness and steel grade, commonly minutes to tens of minutes (typical levels); under-pickling leaves scale, over-pickling bites the base metal, and the "just-bright metal" window is narrow — first-piece checks and patrols hold it.

A continuous line has two hidden parameters as well: scale breaking and flow. Before the tank, a scale breaker bends the strip repeatedly or blasts it so the acid finds cracks to enter; weak breaking multiplies pickling time. The bath must circulate so concentration and temperature stay even. Acid mist and hydrogen are safety parameters too — extraction and ventilation are part of the process, not an option.

#### Choosing the acid system
Start from material and volume: carbon-steel coils and continuous lines favor sulfuric acid (cheap and heatable, but the bath must be hot and spent-acid pressure is high); batch tanks and small lots favor hydrochloric (fast at ambient, little residue, but volatile and hard on the plant). Stainless and chromium-nickel steels must not be soaked in hydrochloric — chloride invites pitting and stress-corrosion cracking; the industry route is a nitric-hydrofluoric mixed acid (hydrofluoric acid is severely toxic, protection aside), followed by passivation to restore the passive film. Mechanical descaling is the other road: grit blasting, shot blasting and bend-and-peel make no spent acid and charge no hydrogen, and increasingly replace pickling, at the cost of roughness and of corners and bores they cannot reach. Selection asks three questions: embrittlement risk, volume, and spent-acid handling.

#### Pre- and post-treatment
The first pre-step is always degreasing — an oil film blocks acid, so oil spots are bound to under-pickle and leave "patches"; rinse and dry before the tank, since carry-over water dilutes the local acid. After the tank the chain is longer: two-stage counterflow rinsing chases the residual acid, a weak alkali neutralizes it (residual acid hides in crevices and blind holes and rusts through later if missed), then drying; oil for rust protection, or phosphating and soaping for drawing. Control the final rinse water — hardness salts and chloride left on the surface are mines for the next step.

#### Hydrogen embrittlement and baking
The chain has three links: at the steel surface hydrogen ions take electrons and become atoms, some of which diffuse into the steel instead of recombining and escaping; the hydrogen gathers around stressed zones, grain boundaries and inclusions; past a critical amount it initiates and cracks under sustained tension below the yield strength — fracture often comes hours to days after pickling, hence "delayed". The higher the strength, the more sensitive: hardened high-strength steels, spring steels, bearing steels and high-strength bolts are all on the list; strong acid, high temperature, long soaks, too little inhibitor and residual tensile stress all push the risk up.

Countermeasures come in three layers: give less hydrogen at the source (shorten time, control concentration and temperature, use the inhibitor well), drive it out quickly (bake soon after pickling or plating — typical level around two hundred degrees Celsius for several hours, per the process document and technical agreement), and leave margin in design (stress-relieve high-strength parts before pickling; run delayed-fracture tests on critical ones). Parts already cracked cannot be baked back — baking only helps where hydrogen has not yet gathered into a crack, so the time window matters more than the temperature.

#### Typical defects
Hydrogen embrittlement: pickling drives hydrogen into high-strength steel, delayed fracture under service load — high-strength steel's top mine; counters are inhibitors, time control and post-wash baking (card 426's high-strength bolt chain includes it). Over-etch pitting: too long or too strong, pitted surfaces and slight dimension loss. Residual-acid corrosion: rinsing and neutralizing short — white rust and streaks in storage. Under-washing: scale on corners, wounding dies in later cold work.

Beyond those four, several other looks must be read: oil patches — spots the acid never reached, leaving a dark stain with a sharp border; jig marks — paired dots where contact points stayed dry; over-pickle smut — a black film that wipes off, but phosphating and coating adhesion are already spoiled. Macro-etching also magnifies forging folds, seams and flakes — the second channel by which pickling crosses from cleaning into inspection.

#### Etch inspection and macro-etching
Grinding-burn etch inspection uses another acid entirely: not the strong descaling bath but a weak etchant such as nital (typical levels: a few percent nitric acid, tens of seconds of etching, per the process specification). The principle is that tempered states differ in corrosion resistance — zones softened by grinding heat etch deep and dark, while re-hardened untempered martensite stays bright and resists the acid, so clear bands appear on the gear and ground faces and the burn's position, width and depth gain a visual basis. Judging follows standard plates and process documents; it is offline, sampled, semi-destructive, complementary to non-destructive online methods such as Barkhausen noise. Macro-etching is the macro version: a specimen section is etched and flow lines, porosity, segregation and flakes show up.

#### Failure criteria and bath upkeep
Failure reads in four layers: bath — concentration off-window, iron over limit, inhibitor exhausted, temperature out of control, showing as ever-slower pickling or local misses; process — time over-window, rinse short, neutralization missed, showing as rust, smut and poor adhesion; material — over-pickle pitting and delayed hydrogen fracture; records — batch, bath parameters and bake records missing. Re-inspection triggers are repeat anomalies in a batch, disagreement between first piece and re-check, delayed fracture after assembly; under-pickled parts can be re-pickled (another dose of hydrogen), over-pickled and already-cracked parts can only be scrapped.

#### Boundaries and substitutes
Pickling cleans, never modifies — properties untouched, dimensional change negligible; hydrogen-critical parts switch to grit or shot blasting (mechanical descaling, no hydrogen); the no-scale-at-source route is vacuum heat treatment (card 724 — no oxidation, saving both grinding and pickling).

Boundaries, three of them: this card covers acid descaling and etch inspection plus the hydrogen risk they carry; phosphating and soaping before drawing are another film-building step and belong to [[drawing]]; the causes of grinding burn belong to [[grinding]] and gear-burn criteria to [[gear-grinding]]; the no-scale-at-source route belongs to [[vacuum-heat-treatment]]; the high-strength bolt embrittlement chain belongs to [[threaded-fasteners]]. Blackening, phosphating, plating and passivation — processes that build something on the surface — are not this card: pickling only gives the surface back to the base metal.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Pickling: the work dipped in the acid bath, hydrogen bubbles lifting the scale to the bottom; the arrow points to the rinse tank, surfaces clean">
  <path d="M60 70 V180 H260 V70" fill="none" stroke="var(--border)" stroke-width="1.5"/>
  <rect x="60" y="90" width="200" height="90" fill="var(--orange)" opacity="0.25"/>
  <path d="M60 90 H260" stroke="var(--orange)" stroke-width="1" opacity="0.6"/>
  <rect x="120" y="104" width="56" height="44" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g fill="var(--red)">
    <circle cx="124" cy="108" r="1.8"/><circle cx="141" cy="106" r="1.8"/><circle cx="170" cy="110" r="1.8"/>
    <circle cx="123" cy="140" r="1.8"/><circle cx="172" cy="141" r="1.8"/><circle cx="147" cy="146" r="1.8"/>
  </g>
  <g fill="none" stroke="var(--gray-4)" stroke-width="1">
    <circle cx="148" cy="98" r="2"/><circle cx="159" cy="94" r="1.6"/>
    <circle cx="112" cy="96" r="1.8"/><circle cx="188" cy="96" r="1.5"/>
  </g>
  <rect x="98" y="168" width="9" height="3" fill="var(--red)" opacity="0.7"/>
  <rect x="206" y="168" width="9" height="3" fill="var(--red)" opacity="0.7"/>
  <path d="M264 140 H292 M286 134 l6 6 -6 6" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M300 90 V180 H380 V90" fill="none" stroke="var(--border)" stroke-width="1.5"/>
  <rect x="300" y="110" width="80" height="70" fill="var(--brand)" opacity="0.12"/>
  <rect x="326" y="124" width="28" height="24" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="14" y="124">Acid</text>
    <text font-size="12" x="28" y="96">Scale</text>
    <text font-size="12" x="78" y="130">Workpiece</text>
    <text font-size="12" x="170" y="82">Hydrogen bubbles</text>
    <text font-size="12" x="290" y="82">Rinse · dry</text>
    <text font-size="12" x="196" y="190">Scale flakes</text>
    <text font-size="12" x="100" y="204">Pickling bath</text>
    <text font-size="12" x="316" y="204">Rinse tank</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="36" y1="121" x2="60" y2="121"/>
    <line x1="62" y1="99" x2="121" y2="106"/>
    <line x1="100" y1="127" x2="120" y2="126"/>
    <line x1="168" y1="85" x2="160" y2="93"/>
    <line x1="214" y1="186" x2="214" y2="172"/>
  </g>
</svg>
```

### 一句话
The acid bath soaks the scale away — cleaning is the day job, burn inspection the side gig, and hydrogen high-strength steel's mine. The rinse, neutralize and dry after it cannot be skipped.

### 使用场景
**什么时候用**
- Forgings', rolled and heat-treated stock's descaling
- Pre-drawing and pre-cold-work derust
- Grinding burn's visual gate (with Barkhausen)
- Continuous pickling ahead of cold rolling
- Stainless weld and heat-tint pickling-passivation
- Surface preparation before coating, welding or phosphating

**什么时候不用**
- High-strength criticals — hydrogen-sensitive; grit blast or vacuum instead
- Precision mating faces — over-etching hurts dimensions
- Finished surfaces — rinse only, never pickle
- Porous and powder-metallurgy parts — acid stays in and will not rinse out

### 主线位置
当前: 1
标题: Pickling flow
说明: Degrease — pickle — rinse and neutralize — dry; the time window and hydrogen are the two taut strings

1. Pre-degrease —— oil blocks acid; wash first
2. Pickle —— concentration, temperature, time controlled, inhibitor in
3. Rinse —— clear water chases the residual acid
4. Neutralize and dry —— weak alkali, baked dry against later ills
5. Inspect —— descaling checked; sensitive parts baked for hydrogen

### 容易混淆
- vs **Vacuum Heat Treatment**：source vs cleanup — the vacuum furnace produces no scale at all (card 724: no oxidation, saving grinding and pickling alike); pickling is conventional parts' after-the-fact cleanup; "fear oxidation, go vacuum; have scale, go acid". The difference is timing and cost structure.
- vs **Gear Grinding**：machining vs inspecting — grinding removes material (card 338); pickling here acts as "inspector" (the etch reveals burn); "grinding works, pickling accepts". The difference is role.
- vs **Grit and Shot Blasting**：chemical vs mechanical — both descale: pickling leaves no dust and reaches bores, but charges hydrogen and makes spent acid; blasting charges no hydrogen and can even strengthen the surface, but roughens it and misses deep holes. The difference is the medium and the side effects.
- vs **Phosphating**：stripping vs film-building — pickling takes the scale off and exposes clean metal; phosphating grows a porous phosphate film on that metal; "pickling-phosphating-soaping" is the fixed train before drawing and cold extrusion. The difference is taking away vs adding.

### 选择题
After pickling high-strength steel, the most urgent hidden risk is what?
- A. A shiny surface that looks odd
- B. Hydrogen-charged delayed fracture (embrittlement)
- C. Slightly reduced weight
- D. A somewhat rough surface
答案: B
解析: Pickling drives hydrogen atoms into high-strength steel, which fractures late under load — embrittlement is pickling's top risk to high-strength steel (named by cards 222 and 426); appearance (A), weight (C) and roughness (D) are small visible problems, preventable and repairable.

### 接下来学什么
- [[drawing]] —— pickling's anti-hydrogen main battlefield: drawing
- [[grinding]] —— the operation pickling side-audits: grinding
- [[vacuum-heat-treatment]] —— the no-scale-at-source route: vacuum heat treatment
- [[threaded-fasteners]] —— where the embrittlement chain lands: high-strength bolts
