## 542. Insert Molding

- id: `insert-molding`
- 主题: `t5`

### 你可能会说

> The brass nut in the plastic housing always strips — mold the nut right into the plastic.

### 是什么
Insert molding is the injection variant that first places a premade insert (metal, etc.) into the die, then overmolds it into one body — the melt encapsulates the insert, fusing metal's strong threads with plastic's insulation and lightness, cancelling the assembly step on the spot. Bonding relies on mechanical interlock plus the shrink-grip of cooling; locating and preheating decide success — it folds assembly into forming, and the price is that mold, loading cadence and insert consistency must all be managed together.

### 别名
Overmolding、Insert overmolding、Embedded injection、In-mold insert、Embedded molding

### 正文分点
#### Principle
The insert (brass nut, pin, contact, blade) is placed and located in the cavity by hand or robot; the mold closes and injects; the melt encapsulates the insert and cooling yields a one-piece part. Bonding relies mainly on mechanical interlock: knurling, grooves and holes on the insert let the melt penetrate and "grip" it — smooth-faced metal cannot be trusted to hold. Three management points decide success: preheating the insert (narrow the melt gap, cut internal stress), locating against displacement (high-pressure melt sweeps loose inserts aside), and cleanliness (oil kills the bond outright).

The bond is two forces stacked: mechanical interlock is the main force, the shrink-grip of cooling the base. Metals expand with heat at only a fraction of the rate thermoplastics do — a few times to a few dozen times less — so on cooling the plastic wants to shrink but cannot, and can only clamp the metal with hoop tensile stress; that is the initial friction and seal. But plastic creeps and softens with heat, so what truly resists pull-out and torque is the form-lock the melt creates when it sets inside knurls and ring grooves.

Preheating and cleanliness are the two fuses of the bond: a cold insert quenches the melt into a condensate skin that never penetrates the fine knurl valleys, so however thick the overmold it only floats on the surface; preheated close to mold temperature, the melt flows along the metal into the texture. Oil, for its part, lays a slip film between plastic and metal — invisible from outside, and a pull test lets go at once.

#### How to design the insert
The insert's outer shape decides how much torque and pull-out force it can carry. The most direct way is to let the melt "pass through": ring grooves, longitudinal grooves, knurling and flanged holes; once the melt fills them and sets, each is a small key — pull-out is held by ring grooves and flanges, torque by longitudinal grooves and knurling. Thread inserts commonly use diamond knurling on the outer diameter plus a flange that also serves as an axial shoulder.

Embedment depth and overmold wall thickness must be worked out together. Too shallow, and anchorage is short — the thread strips or the insert pulls out first. Too deep, and the plastic wall under the insert is thin — sink marks, short shots, even breakthrough follow. The overmold must be thick enough for the melt to fill and to carry the hoop tensile stress, yet not so thick that voids and internal stress run away; typically 1–3 mm (illustrative, confirm with flow analysis and trials), with embedment depth often not less than the thread's nominal diameter (illustrative, per the insert supplier's handbook).

Two details are easily missed: the threaded hole must be sealed off by a mold core pin — a plain pin closing it or an unscrewing threaded core both work, and the pin doubles as a locator, so poor coaxiality chews the threads; and insert corners must be rounded, because a sharp corner is a stress concentrator where cracks start.

#### What it makes
Electrical parts (pin terminals, terminal blocks, sensor overmolds), plastic structural parts with metal nuts (threads taking repeated assembly), tool handles (blades overmolded), medical devices. The core value is the cancellation of assembly: two become one — conduction, insulation, strength and sealing in one shot — the "complex parts with inserts" described in card 500 live on this road.

Automotive typical parts: connector pin overmolds, sensor encapsulation, pre-molded nuts in controllers and battery enclosures, through-wall sealed terminals, functional parts with magnets or bushings — the metal handles conduction and threads, the plastic handles insulation and sealing.

#### Reading typical defects
Insert displacement: poor locating or a gate firing straight at the insert — nuts shift, pins show bare metal. Loose bond: a smooth un-knurled insert, overmolded but pulling right out. Stress cracking: a cold insert meeting hot melt — thermal-gap stress plus shrink gripping the insert tight; prevent by preheating and choosing low-shrink resins. Short shots: the insert eats volume and the charge or runner falls short — encapsulation thin and uneven.

Three more need to be told apart. Weld line: the melt splits around the insert into two streams and rejoins behind it, leaving a fine line where strength and sealing are discounted — improve by gate position and mold temperature. Flash into the threads: the core pin fits the thread loosely, melt creeps into the teeth, and cleaning it is very expensive — prevent by fit precision. Crushing the mold: a missed, tilted or over-height insert damages the cavity the moment the press closes — mistake-proofing is cheaper than repairing the mold.

#### The division of labor with two-shot and transfer
"Premade part + plastic" has three roads, split by part and material: insert molding is thermoplastic over a metal premade; two-shot (card 502) is plastic + plastic indexed continuously with no metal; thermosets protecting slender inserts go transfer molding (card 514 — the charge melts first and flows in at low pressure, never knocking pins crooked). One line: thermoplastic over metal goes insert, plastic-plus-plastic goes two-shot, thermoset protecting pins goes transfer. The test is three questions: is the insert metal or plastic, can the insert take the melt's impact, and do batch size and cycle time tolerate the loading pause.

#### Mold and feeding
The insert must be "held" inside the mold. Locating comes from locating pins, core pins through the insert's hole, magnets or vacuum; support comes from posts backing the insert against the injection reaction force — the melt arrives at tens to over a hundred MPa, and an unsupported insert tilts and collapses, especially with a gate firing at it. Locating and support are often built into the same insert block.

The feeding method sets cadence and consistency: small batches of many varieties use hand loading, pausing a few to a dozen-plus seconds per shot (illustrative); high volumes use a bowl feeder plus robot, with placement repeatability often a few tenths of a millimeter (illustrative), and loading can run in parallel with injection. Mistake-proofing is the lifeline — a missed, reversed or over-height insert crushes the mold, so sensors, vision and low-pressure protection before clamp close are the usual backstops.

#### Key parameters and typical magnitudes
The following are typical magnitudes (illustrative); confirm against material data sheets, the insert supplier's handbook and trial records:
- Insert preheating: commonly 60–120 °C, close to mold temperature is enough; too hot burns hands and lengthens cooling.
- Mold temperature: slightly higher than plain injection of the same material, so the melt flows around the insert and internal stress drops.
- Melt temperature: the data-sheet range for the grade, biased to the middle-upper end for flow.
- Injection speed: medium to low, avoiding a head-on hit on the insert; set by flow analysis.
- Packing: 50%–80% of injection pressure, holding until the gate freezes.
- Pull-out force and torque: no specific values are listed here; confirm per the insert handbook, drawing and trial measurements (not disclosed).

#### Materials and selection
Choose the plastic by shrinkage and toughness first: crystalline plastics (PA, PBT, POM) shrink more and grip harder, but the larger hoop stress sits around the insert and the cracking risk is high; amorphous plastics (ABS, PC) shrink less and stress gently, yet grip weakly. Glass fiber reinforcement raises strength and stiffness at the cost of weaker weld lines and more anisotropic shrinkage. A hygroscopic resin that is not dried brings silver streaks and a weak bond together.

Choose the insert by duty: thread inserts are mostly brass (free-cutting, corrosion-resistant, good thermal conductivity); heavy-duty or corrosive service uses steel or stainless steel; aluminum is light but has low thread strength and strips under repeated assembly; conductive terminals use copper alloy with plating. The thermal-expansion mismatch between plastic and metal is always there, so long and large inserts crack at the ends more readily.

#### Tuning the process window
Tune backwards: set insert preheating and mold temperature first (they fix the interfacial skin and internal stress), then injection speed and the transfer-to-packing position, then packing, and cooling last. The boundaries are concrete: melt too hot degrades, too cold leaves incomplete encapsulation; mold too cold quenches and cracks, too hot stretches the cycle; speed too fast displaces the insert, too slow leaves cold slugs and short shots; packing too high squeezes melt into the threads, too low underfeeds and leaves sink marks. Stable production rests on locked parameters, first-piece approval and patrol inspection — and on insert batch consistency, since a new batch means re-approving the first piece.

#### Inspection and acceptance
The first piece is judged on four things: appearance (displacement, exposed metal, flash into threads), critical dimensions (insert position and embedment depth), weight, and a destructive sample of pull-out or torque. Bond tests are sampled per drawing and insert handbook and the failure mode is recorded — ideally the plastic cracks or the thread strips rather than the whole insert pulling out. Terminals passing through a sealing face get a leak test (see the leak testing card), internal voids can be sampled by industrial CT (see the industrial CT card), and electrical performance follows the product standard. Acceptance criteria come from the drawing, the insert handbook and the technical agreement.

#### Boundaries
This card covers only insert molding of thermoplastic over a premade metal insert. Plain injection molding belongs to [[injection-molding]], plastic-on-plastic two-shot to [[two-shot-molding]], thermoset over slender inserts to [[compression-and-transfer-molding]], metal powder injection to [[metal-injection-molding]], in-mold decoration to [[in-mold-decoration]], leak testing to [[leak-testing]], and industrial CT to [[industrial-ct]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Insert molding: left, a knurled metal insert placed in the cavity; the arrow points right to the overmolded result — the plastic layer fully encapsulating the insert, the knurl forming a mechanical interlock">
  <rect x="48" y="64" width="120" height="100" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="78" y="94" width="60" height="44" fill="var(--bg-soft)" stroke="var(--border)" stroke-dasharray="4 3"/>
  <rect x="92" y="104" width="32" height="22" fill="var(--gray-4)"/>
  <g stroke="var(--bg-soft)" stroke-width="1">
    <line x1="100" y1="107" x2="100" y2="123"/>
    <line x1="107" y1="107" x2="107" y2="123"/>
    <line x1="114" y1="107" x2="114" y2="123"/>
    <line x1="121" y1="107" x2="121" y2="123"/>
  </g>
  <path d="M172 114 H198 M192 108 l6 6 -6 6" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <rect x="226" y="86" width="112" height="64" rx="5" fill="var(--orange)" opacity="0.35"/>
  <rect x="265" y="97" width="34" height="42" fill="none" stroke="var(--brand)" stroke-width="1" stroke-dasharray="3 3"/>
  <rect x="268" y="100" width="28" height="36" fill="var(--gray-4)"/>
  <g stroke="var(--bg-soft)" stroke-width="1">
    <line x1="275" y1="103" x2="275" y2="133"/>
    <line x1="282" y1="103" x2="282" y2="133"/>
    <line x1="289" y1="103" x2="289" y2="133"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="14" y="90">Cavity</text>
    <text font-size="12" x="136" y="52">Mold</text>
    <text font-size="12" x="64" y="184">Insert (nut)</text>
    <text font-size="12" x="172" y="102">Inject</text>
    <text font-size="12" x="322" y="76">Overmold</text>
    <text font-size="12" x="236" y="184">Insert (anchored)</text>
    <text font-size="12" x="340" y="140">Interlock</text>
    <text font-size="12" x="88" y="204">Insert placed</text>
    <text font-size="12" x="240" y="204">Overmolded</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="37" y1="87" x2="78" y2="96"/>
    <line x1="148" y1="56" x2="150" y2="64"/>
    <line x1="100" y1="178" x2="100" y2="128"/>
    <line x1="348" y1="79" x2="316" y2="92"/>
    <line x1="282" y1="178" x2="282" y2="138"/>
    <line x1="338" y1="137" x2="300" y2="128"/>
  </g>
</svg>
```

### 一句话
Metal on the table first, the melt wraps it round — threads and pins grown into the plastic, assembly cancelled on the spot.

### 使用场景
**什么时候用**
- Electrical structural parts with nuts, pins, terminals
- Plastic parts whose threads take repeated assembly (only metal teeth survive)
- Parts wanting metal and plastic unified — conduction and insulation in one body
- Automotive connector pin overmolds, sensor encapsulation, through-wall sealed terminals
- Pre-molded nuts in controllers and battery enclosures, functional parts with magnets or bushings

**什么时候不用**
- Plastic-plus-plastic multicolor — two-shot flows better (card 502)
- Slender fragile inserts with thermoset — transfer molding protects them (card 514)
- Plain parts with no insert need — ordinary injection is cheapest
- One-off or small-batch trial builds — insert loading and mold changes do not amortize
- Inserts that must be replaced or serviced — molded-in means non-removable; small batches can switch to post-assembly press-fit

### 主线位置
当前: 1
标题: Insert molding flow
说明: Place the insert — close and inject — demold and inspect; insert management decides all

1. Insert prep —— clean and degrease, preheat as needed
2. Place and locate —— hand or robot into the cavity
3. Close and inject —— the melt overmolds, interlock forms
4. Cool and open —— plastic grips the insert into one body
5. Demold and inspect —— check displacement, exposed metal, bond strength

### 容易混淆
- vs **Two-Shot Molding**：insert-then-shoot vs continuous indexing — insert molding places a premade part then overmolds (metal or plastic both fine, loading pauses the cycle); two-shot indexes on one machine shooting two plastics (fast, plastic only); "metal plus plastic goes overmold, plastic plus plastic goes two-shot". The difference is the composite pair and loading mode.
- vs **Compression and Transfer Molding**：thermoplastic vs thermoset — insert molding is the thermoplastic overmold route; thermosets protecting slender inserts go transfer (melt first, low-pressure flow in, pins unharmed); "thermoplastic overmolds inserts, thermoset protects pins". The difference is material class and flow mode.
- vs **Metal Injection Molding (MIM)**：the word "injection" is shared, the object is opposite — insert molding makes the metal part first and overmolds plastic onto it; MIM injects a feedstock of metal powder and binder, then debinds and sinters it into a metal part (card 238). "Wrapping metal goes insert, making metal goes MIM". The difference is which material is being formed.
- vs **In-Mold Decoration (IMD)**：film versus part — in-mold decoration places a printed film in the mold and bonds it to the plastic during injection (card 538), embedding a two-dimensional decorative film; insert molding embeds a load-bearing, conductive or threaded metal part. "Film goes IMD, buried metal goes insert". The difference is what the insert does.

### 选择题
What is the main purpose of knurling and grooving an insert's surface?
- A. Making the insert look nicer
- B. Letting the melt penetrate the grooves into a mechanical interlock, raising pull-out resistance
- C. Lightening the insert
- D. Locating the insert in the cavity
答案: B
解析: Plastic's bond to smooth metal is limited — knurls and grooves let the melt bite into them, and mechanical interlock is the bond's mainstay (B); looks (A) and weight (C) are irrelevant, and locating belongs to the fixture (D).

### 接下来学什么
- [[injection-molding]] —— its parent process: injection molding
- [[two-shot-molding]] —— the plastic-plus-plastic contrast: two-shot molding
- [[compression-and-transfer-molding]] —— the thermoset contrast that protects slender inserts: compression and transfer molding
- [[metal-injection-molding]] —— similar name, opposite object: metal powder injection molding
