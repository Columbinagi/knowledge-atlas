## 310. Grinding

- id: `grinding`
- 主题: `t3`

### 你可能会说

> Hardened steel will not turn — put it to the wheel.

### 是什么
Grinding micro-removes material with a high-speed wheel (a cutting body of countless hard grains) — the king of finishing for hardened materials and high-precision, high-finish surfaces. It is both a finishing process and the standard way to rebuild accuracy in the hardened state; whether a part goes to the grinder depends first on material hardness, precision requirement and grind stock.

### 别名
Grinder work、Grinding operations、Lapping (colloquially conflated — mind that lapping is another process)；by process step it is also called rough grinding, finish grinding and spark-out

### 正文分点
#### Principle
The wheel's face carries countless tiny grains, each a "micro tool tip" — the spinning wheel sweeps the work at extreme line speed, grains scribing fine scores and shaving micro-chips. Grinding's essence is "many against few": one grain cuts shallow, but the grains are endless and the speed extreme, so removal stays respectable while each grain's micro-cut leaves almost nothing — the source of grinding's precision and finish. Forces are small, temperatures high (dulled grains turn to friction); coolant both cools and flushes — grinding burn (local overheat tempering) is its top quality risk.

In cutting geometry, grinding resembles cutting with a negative rake angle and a large edge radius: the grain edge is on the same scale as the depth of cut, so material is mostly squeezed and ploughed rather than cleanly sheared — which is why the specific energy is high and a plastically deformed layer remains in the surface. As grains dull, the share of sliding rises and friction heat climbs with it.

#### Five elements of a wheel and its marking
A wheel is defined by five elements — abrasive, grit size, bond, grade and structure — which the industry compresses into a marking: WA60K5V means white aluminium oxide, grit 60, grade K, structure 5 and a vitrified bond. Read the marking and you know what material and what class of grinding the wheel suits.

Abrasives fall into two families: aluminium oxide grinds steel; silicon carbide grinds cast iron, cemented carbide and non-ferrous metals; among superabrasives, CBN grinds hardened steel and diamond grinds cemented carbide and ceramics. Wheel grade is how firmly the bond holds the grains, and it is chosen against workpiece hardness — the harder the material, the softer the wheel.

#### Grinding force, specific energy and heat
Removal rate is modest, but the energy per unit volume removed (the specific grinding energy) is an order of magnitude above turning: the grains are blunt cutters with negative rake and a large edge, so most of the energy turns into heat. The duller the wheel, the higher the share of friction.

Heat is shared among chips, wheel, coolant and work; the part entering the work is enough to build a temperature gradient in the surface layer: the top tempers and softens, contracts as it cools, leaves residual tensile stress — and cracks start there. Heat control takes three routes at once: sharpen the wheel to generate less, high-pressure coolant to pull heat away, and never let heat pile up in one band.

#### Coolant and how it is delivered
Grinding fluid must cool, lubricate, flush chips and prevent rust, with cooling first. Emulsions cool well and cost little; synthetic fluids lubricate a little less; neat oils lubricate and protect against rust but mist and fire risk must be managed. Many burns are not wrong parameters but fluid that never reached the contact zone.

The spinning wheel carries an air barrier that throws most poured fluid aside; high-pressure jets (a few MPa class) punch through it, and through-wheel coolant delivers fluid straight to the contact arc. A boiling vapour film in the grinding zone is the great enemy of cooling — aim beats volume; unfiltered grit scratches the finished surface.

#### What it makes
Surface grinding (large flats, die plates), cylindrical grinding (shafts, piston rods), internal grinding (bearing bores), centerless (volume small shafts — riding between wheels, extremely fast), form grinding (a dressed wheel profile grinding gear teeth and threads directly), tool grinding. Precision: microns routinely, sub-micron on precision machines; surfaces to mirror. Its material domain is the ace: hardened steel (HRC 50+) defies turning and milling, grinding still cuts — the door marked "machine after hardening" opens only for grinding and its siblings. By precision tier, ordinary grinding sits around IT6–IT7 and precision grinding around IT5; roughness runs Ra 0.8–0.2 μm for ordinary grinding, below 0.1 μm for finish grinding and down to the 0.01 μm class for mirror grinding (typical magnitudes, not guaranteed values). Grinding is also one of the few processes that cut superhard materials — cemented carbide, ceramics and glass move only under diamond or CBN.

#### The finishing slot in the hardened-part chain
The classic precision route: turn with grind stock → quench harden (distorts) → grind to precision. Quench distortion voids the earlier turning; grinding rebuilds accuracy in the hard state — journals, guideways and bearing races all take their final precision from the wheel. "Leaving grind stock" is process-route design's basic skill: too much wastes grinding time, too little leaves nothing to grind. Cylindrical and flat work commonly leaves 0.1–0.5 mm, more for distortion-prone or slender parts, pressed to 0.05–0.2 mm on precision parts; the lower bound is set by the sum of prior tolerance, heat-treat distortion and setting error, the upper by efficiency against burn risk. Parts distorted beyond tolerance after quenching are straightened before grinding.

#### Wheel balance, dressing and sharpening
A wheel is a rotating body: unbalance becomes periodic vibration at speed, prints regular chatter marks on the work, and speeds wear and the tendency to burn. Balance statically before mounting, balance dynamically or even on-line on precision grinders; flange faces must be clean and shims even.

Dressing does two jobs — truing rounds the periphery and forms the profile, while sharpening (open dressing) strips bond so dull grains fall away and fresh edges show. A single-point diamond is the commonest dresser; roller dressing suits profiles and volume. Too light a dress leaves the wheel dull, too heavy shortens its life; when chips pack the grain spacing (loading), the wheel must be dressed rather than pushed harder with parameters.

#### Grinding parameters and the process window
Four basic parameters: wheel speed, work speed, radial depth of cut and longitudinal feed. A higher wheel speed thins each grain's cut and improves the surface, but demands more rigidity, wheel strength and cooling — vitrified wheels commonly run 30–35 m/s, high-speed grinding above 60 m/s, CBN often 80–120 m/s (typical magnitudes, subject to the wheel's rating and guarding).

Rough and finish grinding are two parameter sets: roughing takes large depths and feeds for removal; finishing takes micron cuts and light feeds and closes with a few spark-out passes that let the system's elasticity recover. Creep-feed grinding works the other way — millimetres of depth in one pass at a very slow feed — and suits form grinding and hard-to-machine materials.

#### Precision, surface integrity and fatigue
Precision is machine geometry, wheel sharpness and thermal stability stacked together: size comes from infeed to a stop, roundness from the workhead and steady rest, roughness from grit and dressing.

Surface integrity is the real issue: beyond roughness, it covers residual stress, surface microhardness, white layer and microcracks. Ground surfaces tend to carry residual tensile stress (heat-dominated) or compressive stress (ploughing-dominated); the former hurts fatigue life, and on shafts, gears and bearing races burn and white layer are treated as unacceptable defects.

#### Typical defects
Grinding burn: heat locally tempers the surface (yellow/blue tint, hardness drop) or even re-quenches — etch inspection or Barkhausen testing. Cracks: burn's companion network or perpendicular cracks (hardened parts' mortal sin). Chatter: unbalanced wheel or spindle vibration, regular ripples. Scores: grain loss or debris scratching. Roundness out: worn centers or poor steady-rest setup. Grinding's management core is "prevent heat damage" — the balance of wheel choice, feed and coolant. Burn is not read by colour alone — later steps often grind the colour away: etching reveals temper bands and the white layer, Barkhausen noise measures surface stress, microhardness gauges softening depth; cracks are sampled by magnetic particle or dye penetrant. A loaded wheel shows denser sparks, a muffled sound and a bright surface.

#### Machines, workholding and size control
Grinders are classed by relative motion — cylindrical, internal, surface, centerless and form — and size comes from infeed to a stop, in-process gauging or spark-out, with CNC machines also programming dressing and compensation.

Workholding is about datum and rigidity: centres clean and lapped, the steady rest just supporting the part without bending it, thin work that a chuck cannot hold springing back; at volume, machine thermal drift and coolant temperature must be managed too.

#### Matching wheel to material
Wheel choice starts from the material: aluminium oxide for hardened steel, CBN where removal rate matters; silicon carbide or diamond for cast iron, non-ferrous metals and cemented carbide; stainless steel and superalloys conduct heat poorly and tend to adhere, so run open-structure white alumina or CBN with high-volume cooling.

Diamond must not grind steel — at temperature carbon diffuses into iron and the grains graphitise, and no parameter saves it; form grinding needs the wheel to hold its profile, so pick a harder grade with a denser structure.

#### Safety and wheel burst
A wheel is a brittle rotating body: overspeed or impact can burst it whole, and the guard is the last line — running without a guard or with the door open is taboo. Ring-test a new wheel before mounting; a dull thud means a crack.

Resin and rubber bonded wheels past their shelf life have unreliable strength; never grind on the side of a straight wheel, keep the flange at least a third of the wheel diameter, and do not stand in the rotation plane. Dust and mist collection is part of safety too.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Grinding: the high-speed wheel's countless grains micro-cut the work, sparks at the contact zone hinting at the heat to manage">
  <circle cx="150" cy="88" r="54" fill="var(--gray-4)" opacity="0.45"/>
  <circle cx="150" cy="88" r="54" fill="none" stroke="var(--border)" stroke-width="2"/>
  <g fill="var(--surface)" stroke="var(--border)" stroke-width="0.6">
    <circle cx="126" cy="62" r="2"/><circle cx="150" cy="52" r="2"/><circle cx="176" cy="64" r="2"/>
    <circle cx="192" cy="88" r="2"/><circle cx="112" cy="88" r="2"/><circle cx="136" cy="76" r="2"/>
  </g>
  <rect x="196" y="132" width="160" height="48" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M188 132 q10 8 4 20 M200 130 q10 8 4 20" stroke="var(--orange)" stroke-width="2" fill="none"/>
  <path d="M330 158 h30 M350 150 l11 8 -11 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="74" y="42">Wheel (high speed)</text>
    <text font-size="12" x="180" y="112">Grains = micro tips</text>
    <text font-size="12" x="228" y="126">Sparks = grinding heat</text>
    <text font-size="12" x="288" y="144">Work feeds →</text>
    <text font-size="12" x="63.4" y="208">Hardened steel defies turning — grinding still cuts</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="96" y1="46" x2="120" y2="58"/>
    <line x1="248" y1="122" x2="210" y2="128"/>
  </g>
</svg>
```

### 一句话
The wheel's countless grains act as micro tips — hardened parts' precision is all ground in, with grinding heat as the top enemy.

### 使用场景
**什么时候用**
- Hardened-material finishing: journals, guideways, bearing races, die faces
- High-precision high-finish surfaces: flatness, roundness and roughness demanded on mating faces
- Efficient volume finish grinding of small parts (centerless)
- Hard-state finishing that other processes cannot reach: hardened parts, cemented carbide, ceramics, glass
- High form accuracy rather than finish alone: guideways, bearing races, die faces

**什么时候不用**
- Heavy-stock roughing — cutting far outproduces grinding; rough work goes to turning and milling
- Soft materials at heavy removal — chips load the wheel, a losing trade
- Complex 3D surfaces at volume — five-axis milling or EDM fit better
- Heavy-stock, low-precision batches — grinding cannot use its efficiency and the cost inverts
- Very thin or soft parts without support — clamping distortion prints into the accuracy

### 主线位置
当前: 1
标题: Grinding flow
说明: Wheel dressing and burn prevention are the core disciplines

1. Clamp and true —— centers or magnetic chuck, datum trued
2. Dress the wheel —— a diamond dresser brings the face sharp
3. Rough grind —— clear the bulk of the grind stock fast
4. Finish grind —— light feeds, high precision, burn controlled
5. Inspect —— size, roundness, roughness and burn checks

### 容易混淆
- vs **Turning/Milling**：grains vs edges — grinding micro-cuts with high precision but low efficiency (finishing); turning/milling cut deep and fast (rough/medium); hardened material only grinding cuts. The difference is removal method and precision tier.
- vs **Honing**：wheel vs stones — grinding trues geometry (flatness, roundness, cylindricity); honing's stones finish bores (cross-hatch, high roundness); cylinder bores "grind then hone" or "bore then hone". The difference is the step's goal and surface signature.
- vs **Lapping**：machine vs loose grains — grinding's grains are fixed in the wheel, precision machine-controlled; lapping uses loose grains (paste) on soft laps for the final polish (extreme flatness, extremely slow). The difference is grain form and precision magnitude.
- vs **Gear grinding**：general grinding vs the tooth-form specialist — gear grinding dresses the wheel to the tooth profile and grinds gear flanks only; in gear finishing it often chains with gear honing. The difference is the degree of specialisation.

### 选择题
Grinding a hardened journal shows yellowing and a network of cracks. The likeliest process cause?
- A. The wheel is too soft
- B. Grinding heat accumulated, burning the surface (local tempering) and raising grinding cracks — excessive feed, poor cooling or a dulled wheel
- C. Clamped too tight
- D. The coolant is too clean
答案: B
解析: A crack network is burn's companion symptom — grinding heat tempers, even re-quenches, the surface, which then cracks as stress releases; dress the wheel, cut the feed, boost cooling; a too-hard or dulled wheel burns more easily (A backwards), and clamping or coolant cleanliness are not the main causes (C, D).

### 接下来学什么
- [[honing]] —— the family's bore specialist: honing
- [[quenching]] —— grinding's upstream: why quenching creates grinding's demand
- [[roughness-measurement]] —— surface quality's acceptance language: roughness measurement
- [[gear-grinding]] —— the family's tooth-form specialist: gear grinding
