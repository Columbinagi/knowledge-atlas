## 700. Annealing

- id: `annealing`
- 主题: `t7`

### 你可能会说

> Too hard to cut — anneal it soft.

### 是什么
Annealing heats metal to a suitable temperature, soaks it, then cools slowly — the universal softening treatment: lowering hardness, relieving internal stress, refining structure and restoring ductility to pave the way for further work. It is also the lowest-threshold, most widely used member of the heat-treatment family: no quenching medium, no fast-cooling equipment — all it asks is "enough temperature, slow enough cooling". Whether a process counts as annealing is judged by the cooling path, not the name: only cooling slow enough gives the structure time to reach a near-equilibrium soft state; normalizing and quenching take the opposite direction (see [[normalizing]], [[quenching]]).

### 别名
Annealing treatment、Softening annealing、Full/spheroidizing/recrystallization annealing (by purpose)、Intermediate annealing (shop-floor term for inter-pass softening)

### 正文分点
#### Principle
Heating does two things inside the metal: atoms gain mobility and defect density falls (recovery and recrystallization — cold-worked grains regrow as new soft structure); and the high-temperature soak homogenizes composition and transforms structure (iron-carbon alloys form austenite above the transformation range, yielding soft equilibrium structure on slow cooling). Slow cooling (furnace cooling) is annealing's signature — slow cool, soft equilibrium structure. The "heat — soak — slow cool" trio aims almost always at "softer, stabler, more uniform".

The chain behind work hardening is simple: plastic deformation stretches the grains and piles up dislocations that tangle with each other, so further deformation cannot move them — macroscopically the metal gets harder, more brittle, harder to pull. Below the recrystallization temperature, heating lets dislocations rearrange by thermal activation and opposite-sign ones annihilate, dropping internal stress a notch: that is recovery. Hotter, new grains nucleate inside the deformed grains and swallow the old structure, wiping out work hardening completely: that is recrystallization. Hotter still or held longer, the new grains merge and coarsen and properties fall back — so annealing is not "the hotter and longer the better"; the windows of the three stages must be held.

Steel has a second mechanism: heated past the critical point, pearlite turns into austenite, taking carbon and alloying elements back into solution; on slow cooling it re-precipitates ferrite and pearlite according to the iron-carbon diagram (hypoeutectoid steels), and the slower the cooling, the higher the transformation temperature, the coarser the pearlite lamellae and the lower the hardness. Cooling rate therefore decides how soft the final result is — the slowness of furnace cooling is not an accessory condition but part of the annealing result. Hypereutectoid steels have a boundary of their own: in full annealing, slow cooling precipitates secondary cementite as a network along the austenite grain boundaries; a cementite network is brittle and cuts the matrix, and later quenching tends to crack — the softening route for such steels is spheroidizing annealing ([[spheroidizing]]).

#### What it makes
Recovery after cold work: intermediate anneals for cold-rolled and cold-drawn stock (draw one, anneal one — the cycle mentioned in the drawing entry), annealing stamped parts to restore ductility; homogenizing castings and relieving casting stress; weldment stress relief (see stress-relief annealing); spheroidizing high-carbon steel (carbides ball up — the precondition for cold heading and machining, the fastener plant's basic skill). Results: hardness down, elongation back, stresses gone, machinability up. "Annealing unbinds the material" — undoing the bonds of work hardening, casting stress and weld stress.

Line the family up by purpose: recrystallization annealing restores ductility after cold deformation; full annealing restarts the structure and refines grains; stress-relief annealing removes stress while keeping properties ([[stress-relief-annealing]]); spheroidizing annealing balls up the plate-like cementite; homogenizing annealing levels dendritic segregation in ingots. Temperature climbs and time lengthens along that list — pick by asking first "what am I changing: stress, grains, or the shape of the carbides?"

#### Key parameters and typical magnitudes
The parameter skeleton is temperature, time and cooling rate, and every value follows the purpose. For steel, from low to high: stress-relief annealing sits one to two hundred degrees Celsius below the critical point and only lets the stress network relax; recrystallization annealing sits above the recrystallization temperature but below the critical point and targets work hardening (recrystallization temperature falls as deformation increases, and parts with very little deformation may coarsen abnormally after annealing); partial annealing sits between Ac1 and Ac3 (hypoeutectoid steels), austenitizing only part of the structure — short cycle, little distortion, low energy, but it cannot refine grains; full annealing (hypoeutectoid steels) sits a few tens of degrees above Ac3 and restarts the structure completely; homogenizing annealing runs far above Ac3 with hours of soaking, levelling dendritic segregation by diffusion at the cost of coarse grains, so it is usually followed by normalizing to refine them.
Soaking time follows the through-heating principle: hold until the core has reached temperature, then keep holding until transformation completes; thicker parts and bigger loads need longer, and a common rough shop estimate is one to two minutes per millimetre of effective thickness (indicative). Cooling rate decides how soft: full annealing uses furnace cooling (an order of some tens of degrees per hour, indicative); when uniformity matters and furnace time is short, isothermal annealing can be used — cool to a temperature in the pearlite transformation range, hold until transformation completes, then air-cool. An air furnace oxidizes and decarburizes; protective atmosphere, vacuum, or packing with filler can hold surface losses down ([[vacuum-heat-treatment]]).

#### Full annealing vs stress-relief annealing temperature domains
Full annealing heats above the transformation point (structure starts over — thorough softening); stress-relief annealing heats one-two hundred degrees below it (structure untouched, atoms only relax — stress gone, properties kept). The selection logic: "start over" uses full annealing, "keep properties, drop stress" uses low-temperature stress relief. This temperature boundary is heat-treatment selection's first judgment — ask first "does the structure need to start over".

Add one often-overlooked middle option: partial annealing restarts only part of the structure, trading good-enough for cycle time and distortion, and for forgings and medium-high carbon parts it is often cheaper than full annealing; but if the incoming stock is badly overheated or coarse-grained, full annealing or normalizing must recrystallize and refine it — partial annealing would only stack another layer of non-uniformity on the coarse grains.

#### Process window and selection rules
Annealing usually appears in four places: intermediate annealing between cold-forming passes (draw, roll, cold-extrude one pass then anneal, see [[drawing]]), pre-machining annealing, post-weld stress relief ([[stress-relief-annealing]]), and structure preparation for cast or forged blanks. Position sets the temperature domain: intermediate annealing only needs ductility back and must not coarsen the grains; pre-machining annealing must leave a uniform base for the coming transformation; stress relief must never touch the critical point.
On the shop floor, selection runs through four questions: does the structure need to start over (full or partial); how much deformation was there (sets the recrystallization annealing temperature); how distortion-sensitive is the part (thin-wall and slender parts need controlled heating and cooling rates, and may need straightening after annealing plus another stress relief, see [[straightening]]); and what do capacity and cost allow (furnace cooling ties up furnace time, so isothermal annealing or normalizing is often more economical). Loading is a parameter too: zone the furnace, shim level, leave heating channels, load test coupons, because furnace temperature uniformity decides whether one load comes out with one hardness. One more point drawings tend to miss: the pre-anneal allowance must cover the decarburized layer and oxide scale.

#### Non-ferrous metals and the NEV context
Steel is this card's main line; aluminium and copper anneal at much lower temperatures with narrower windows. Aluminium's recrystallization and stress-relief anneals typically fall in the order of two to three hundred degrees Celsius (indicative, varying with alloy and temper), and a little too hot easily means coarse grains, blistering or even local overburning. Copper's softening anneal is also low-temperature: cold-worked busbars and terminals anneal soft for bending and crimping, and the slight conductivity loss from cold work is restored on the way.
New energy vehicles generate plenty of such demand: punched stator and rotor laminations of electrical steel are stress-relief annealed after punching to release shear stress and restore iron loss and flux density; aluminium extrusions and die castings for battery trays and motor housings are stress-relief or stabilizing treated after welding and straightening; harness busbars and connectors are annealed soft for forming.

#### Typical defects
Under-annealed: hardness still high (low temperature or short time) — judged by hardness test. Overheated: coarse grains (too hot too long), properties drop — judged by metallography. Oxidation and decarburization: unprotected heating leaves a decarburized skin (high-carbon steel's traditional risk — protective atmosphere or vacuum annealing solves it). Uneven post-anneal hardness: overloaded furnaces, uneven furnace temperature. Annealing acceptance is the triple check of "hardness + metallography + decarburized layer".

A few more common defects: overburning — hot enough for grain-boundary oxidation or even local melting; overheating can be saved by normalizing or re-annealing, overburning cannot and the part is scrapped, and metallography tells the two apart. Distortion and cracking — heating or cooling too fast, or poor loading, adding thermal stress on top of transformation stress. Abnormal grain coarsening — the specific defect of critical-deformation parts after recrystallization. Beyond the hardness + metallography + decarburized layer triple check, important parts also need hardness distribution and coupon properties, and precision parts add residual stress and dimensional stability ([[residual-stress-testing]]).

#### Scope note
This card covers the annealing family's shared principle, temperature domains, selection logic and defects; the sub-processes have their own cards: stress-relief annealing goes to [[stress-relief-annealing]], spheroidizing to [[spheroidizing]], normalizing to [[normalizing]], quenching, tempering and quench-and-temper to [[quenching]], [[tempering]] and [[quench-and-temper]]; the work hardening annealing removes belongs to [[work-hardening]]; the oxidation-free route belongs to [[vacuum-heat-treatment]]; and the inspection methods belong to [[hardness-testing]] and [[metallographic-analysis]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Annealing cycle: heated above the transformation temperature, soaked, then cooled slowly in the furnace — structure fully transforms and hardness drops">
  <rect x="60" y="40" width="310" height="52" fill="var(--brand)" opacity="0.06"/>
  <line x1="60" y1="40" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="92" x2="370" y2="92" stroke="var(--red)" stroke-width="1" stroke-dasharray="5 4" opacity="0.7"/>
  <path d="M74 186 C92 120 104 82 122 78 L186 76 C230 100 286 150 348 178" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="46" y="32">Temp</text>
    <text font-size="12" x="352" y="208">Time</text>
    <text font-size="12" x="298" y="88">Transform line</text>
    <text font-size="12" x="86" y="66">Austenitize · soak</text>
    <text font-size="12" x="238" y="118">Furnace cool (very slow)</text>
    <text font-size="12" x="4" y="221.4">Slow cool = full journey: softer, stress-free, ductile again</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="120" y1="72" x2="126" y2="76"/>
    <line x1="256" y1="112" x2="262" y2="118"/>
  </g>
</svg>
```

### 一句话
Heat, soak, cool slowly in the furnace — softer and more uniform, paving the way for cutting and further forming.

### 使用场景
**什么时候用**
- Inter-pass softening (drawing, cold rolling, cold extrusion's intermediate anneals)
- Castings and forgings needing structure improvement and stress relief
- Spheroidizing high-carbon steel before cold heading
- Machinability preconditioning
- Stress relief or softening of punched electrical steel and cold-worked aluminium and copper parts (a high-frequency need in NEV manufacturing)
- Pre-machining annealing of forgings (full or partial, depending on whether the structure must start over)

**什么时候不用**
- When hardening is the goal — annealing softens, the opposite direction (quench and age to harden)
- Sound structure wanting only local hardening — surface hardening
- Precision parts extremely sensitive to distortion — be wary of high-temperature anneals
- Low-carbon steel using annealing as a shortcut for normalizing — annealed low-carbon steel is too soft and clogs the cut, so normalizing suits the pre-treatment better ([[normalizing]])

### 主线位置
当前: 1
标题: Annealing flow
说明: Heat — soak — slow cool; the goal is softening

1. Load —— zone the furnace by steel grade, leave heating channels
2. Heat —— set the temperature domain for the target structure
3. Soak —— through-heat until transformation completes
4. Slow cool —— furnace cool or isothermal cool
5. Inspect —— hardness, metallography and decarburization checks

### 容易混淆
- vs **Normalizing**：the cooling — annealing furnace-cools (slower, softer, somewhat coarser); normalizing air-cools (faster, slightly harder, finer grains); "anneal for soft, normalize for fine and uniform". The difference is cooling speed and grain refinement.
- vs **Tempering**：position in the chain — tempering follows quenching (stabilizing the as-quenched structure); annealing stands alone before processing (softening precondition); both "heat, soak, slow cool" but for different purposes. The difference is position in the process chain.
- vs **Stress-Relief Annealing**：whole vs part — stress-relief is the annealing family's low-temperature member (structure unchanged, stress only relaxed); full annealing restarts the structure; "keep properties, drop stress goes low; thorough softening goes full". The difference is temperature domain and structural change.
- vs **Spheroidizing Annealing**：parent vs specialist — spheroidizing is the annealing family's branch that reshapes cementite, while ordinary annealing works on grains and stress and leaves carbide shape alone; "spheroidize for cold forming of high-carbon steel, anneal for general softening". The difference is target structure and temperature strategy.

### 选择题
Cold-drawn wire anneals between every drawing pass. What does the intermediate anneal do?
- A. Makes the wire harder
- B. Restores the ductility consumed by work hardening — hardening accumulates to the breaking point, and only recrystallization softening lets drawing continue
- C. Annealing removes rust
- D. Annealing enlarges the diameter
答案: B
解析: Cold drawing's work hardening is both the strengthening source and the ductility killer — intermediate recrystallization anneals are mandatory for multi-pass forming (the same physics as the drawing entry); hardness is meant to drop (A backwards), and rust removal is pickling (C).

### 接下来学什么
- [[normalizing]] —— annealing's air-cooled sibling: normalizing
- [[stress-relief-annealing]] —— the family's low-temperature member: stress-relief annealing
- [[spheroidizing]] —— high-carbon steel's dedicated pre-treatment: spheroidizing annealing
- [[work-hardening]] —— what annealing removes: work hardening
- [[metallographic-analysis]] —— how annealed parts are accepted: metallographic analysis