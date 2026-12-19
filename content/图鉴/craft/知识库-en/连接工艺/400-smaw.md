## 400. Shielded Metal Arc Welding (SMAW)

- id: `smaw`
- 主题: `t4`

### 你可能会说

> Site steelwork with no gas bottles, no robots — carry the electrode by hand.

### 是什么
Shielded Metal Arc Welding burns an arc between a flux-coated electrode and the workpiece, melting the metal, the coating providing its own gas-and-slag shield — the oldest and most universal arc welding, the evergreen of structural site work and repair. It packs electrode, filler metal and shielding medium into one consumable: the core wire carries the current and melts into weld metal, the coating burns into gas and slag that hold the air off the pool, and once cool the crust is chipped away to reveal the weld.

Read how that electrode burns and the power source, the parameters and the defects all fall into place — that is the through-line of this card.

### 别名
Stick welding、Manual metal arc (MMA)、Arc welding (colloquial umbrella)、Welding machine (the shop-floor word)

### 正文分点
#### Principle
The electrode is clamped in the holder and an arc struck to the work — arc heat melts the core wire and the joint locally into a pool; the coating decomposes into shielding gas and melts into slag covering the pool, shutting out air (oxygen and nitrogen are the weld's great enemies); coating alloying additions also tune the weld's chemistry. The electrode burns down and is swapped; slag is chipped off once cool. "The coating is both shield and chemistry adjuster" is stick's soul — coating type (acid/basic) decides weld toughness and crack resistance; basic low-hydrogen electrodes go to demanding structures.

The arc is more than a heat source: it is a gas conducting channel across the few millimetres between electrode and work, where metal vapour and coating gases ionise. The cathode and anode regions each concentrate a dozen-plus volts of drop and release their heat, while the arc column drops little — so stretch the arc and the voltage rises. The droplet balances surface tension against arc force and falls into the pool one drop at a time. With the work positive the anode side runs hotter and penetration deepens; polarity choice rests on that physical fact.

#### Arc and Power Source: Why the Set Must Droop
The SMAW arc is a negative-resistance load: change its length and voltage and current do not move in proportion, so a constant-voltage source cannot hold it. The welder therefore droops — high current pulls the output voltage down fast, pinning the arc to a working point and squeezing the current swing from a shaky hand. Open-circuit voltage must be high enough to strike (typically 50–90 V, depending on the set and safety rules), and the working voltage is dragged down to 20–30 V.

Striking is by contact: the electrode tip touches the work, short-circuits, and the contact point flashes over; before the metal vapour clears, lift the electrode and the arc is on — "touch light, lift quick". Press too hard and the rod sticks; lift too slow and the arc dies. Arc breaks and arc ends are where defects gather: porosity at a break, a shrinkage crater or crater crack at the end.

#### Process Parameters: Current, Arc Length, Travel Speed, Polarity
Pick current mainly by electrode diameter, then trim for position and plate thickness: bigger rod, more current; vertical and overhead run lower to keep the pool from sagging. Typical magnitudes (indicative; follow the electrode data sheet and procedure qualification): 2.5 mm about 60–90 A, 3.2 mm about 90–130 A, 4.0 mm about 130–180 A, 5.0 mm about 180–240 A. Too low and penetration is shallow — lack of fusion and slag inclusions follow; too high and the pool churns — undercut, burn-through and spatter.

Arc length has no knob of its own; it is the voltage reading. A short arc (about one core-wire diameter) gives the best shield, least spatter and enough penetration — the default; a long arc raises voltage, blows the shielding away and brings porosity and undercut. So "steady" in stick welding really means a steady hand. Travel speed and manipulation set the bead section and heat input: too fast and fusion suffers with undercut at the edges; too slow and the bead piles up, heat input grows and distortion follows. On multi-pass work, layer thickness follows the procedure card (typically 3–5 mm) and every layer gets cleaned.

Polarity follows the data sheet: DC electrode-positive (electrode positive, work negative) gives deeper penetration and a steadier arc, the usual choice for low-hydrogen rods; DC electrode-negative is shallower and deposits a little faster, suited to thin sheet and some electrodes; AC reverses every half cycle, keeps arc blow down and suits acidic rods on ordinary structural steel. DC brings arc blow: a magnetised workpiece or an earth clamp off to one side pushes the arc sideways, so the pool wanders and the profile skews — short arc, move the earth, earth at both ends or switch to AC are the field fixes.

#### Acidic vs Basic Coatings and "Low Hydrogen"
Acidic coatings run sweet (easy striking, easy slag release, position-friendly) with ordinary weld toughness; basic low-hydrogen electrodes carry little diffusible hydrogen, resist cracking, high toughness — for critical structures (pressure vessels, bridges), demanding electrode baking (moisture is hydrogen) and a narrow process window. "Choosing an electrode is choosing a coating" — read that and the electrode catalog reads itself. Among the common Chinese grades, rutile (titania-calcium) types such as J422 strike easily, release slag cleanly and run on AC or DC — the workhorse for ordinary carbon steel; low-hydrogen sodium types such as J507 and low-hydrogen potassium types such as J506 are basic, with low diffusible hydrogen and good toughness and crack resistance. Basic rods are extremely moisture-sensitive and strike less easily than acidic ones, which asks more of the welder's hand; low-hydrogen electrodes' hydrogen management (bake, take as needed) is hard discipline for critical welding, and hydrogen cracking is such steels' stealth killer.

#### Three Gates for Hydrogen: Baking, Holding, Preheating
The crack resistance of low-hydrogen rods rests on keeping hydrogen bottled up. It comes from three places: moisture in the coating, oil, rust and condensation on the work, humidity in the air. Gate one is baking — typically 350–400 ℃ for about an hour (indicative; follow the data sheet and the maker's advice), then into a 100–150 ℃ holding oven and taken as needed; time out of the oven is limited by the data sheet, and the rod is re-baked after that. Do not raise baking temperature at will: too hot burns out the gas-forming agents and the shield fails.

Gate two is at the work: oil, rust and moisture come off the groove, and thick plate and high-strength steel are preheated so cooling slows and hydrogen gets time to escape — the temperature follows steel grade, plate thickness and restraint, and is set by procedure qualification. Gate three is after welding: critical joints get post-heat or a dehydrogenation hold right after the arc goes out, so hydrogen diffuses away before cracks can form. Diffusible hydrogen is counted in millilitres per 100 g of deposited metal: acidic rods can run to tens of millilitres, basic low-hydrogen rods down to single digits (indicative; per deposited-metal test reports).

#### What It Makes
Carbon and low-alloy steel welding: building steelwork, bridges, pipe, ships, equipment repair. All positions: flat, vertical, horizontal, overhead (manual agility is its standing), thickness from a millimeter or two to hundreds (multi-layer multi-pass). Equipment simple and cheap (one machine + holder + mask), environment-proof (sites, fields, heights, even underwater). Low efficiency (constant electrode swaps, chipping), weld quality rides the welder's hand (arc length, manipulation, angle all feel) — why semi-automatic gas shielding displaced it for production; but "works anywhere" remains unmatched. One 3.2 mm rod lasts only a minute or two of arc time; deposition rate is typically one to two kilograms per hour (indicative) — this is not the process to match gas-shielded welding beat for beat.

#### Where It Sits in the NEV Industry
You will hardly see SMAW on a passenger-car body-in-white line: spot welding, laser welding, adhesive dispensing and stud welding carry that work. Yet it has not vanished from the industry — fixtures and production-line steelwork, equipment foundations and pipe supports, prototype samples and rework, aftermarket collision repair, and site steelwork for charging and battery-swap stations are all its ground. The choice is simple: when volume, precision and cycle time dominate, automate; for one-offs, on site, in poor conditions, the stick is still the first pick.

#### Typical Defects and How to Read Them
Porosity: damp coating or long arc, hydrogen/nitrogen in the pool — holes on or under the surface. Slag inclusion: slag never floats out (low current, poor manipulation), black layers. Undercut: overcurrent and bad manipulation bite grooves at the weld edge. Lack of fusion/penetration: low current fast travel, layers or root never joined. Cracks: high restraint + hydrogen + hard microstructure, in weld or HAZ — the most dangerous defect. Visual inspection (undercut, profile) plus NDT (internal porosity, slag, cracks) is standard acceptance. One layer deeper: porosity with a crater-like mouth is usually hydrogen, fond of arc starts and stops; slag inclusions are "slag that never floated out"; lack of fusion is "heat that never arrived"; cracks split into hot and cold, and cold cracks may only appear hours to days later. Read a defect by asking three questions: was the current enough, was the arc steady, was the hydrogen controlled?

#### Defect Prevention and Inspection
Prevention is cheaper than repair: clean oil and rust, bake and hold the electrodes, set current and polarity from the procedure, control interpass temperature, chip slag between passes, fill the crater at the end; add a windbreak when it blows, because once the shield is scattered porosity moves in. Critical structures start with welding procedure qualification that fixes parent metal, filler, parameters, preheat and post-heat into a procedure; welders follow it and hold the right certification.

Inspection goes in layers: visual first — undercut depth, reinforcement, protrusions, misalignment, craters; then NDT — RT and UT for internal defects, MT for surface and near-surface cracks in ferromagnetic material, PT for surface-breaking defects in non-ferromagnetic material; destructive tests and metallography where needed to see penetration, fusion, HAZ structure and hardness. Acceptance always follows the drawing, technical conditions and acceptance code; this card gives no acceptance levels.

#### Boundaries: What This Card Covers
This card covers only manual arc welding where a flux-coated electrode serves as both electrode and filler: arc and power source, parameters and polarity, coating families and hydrogen control, manipulation and defect reading. Continuous-wire gas-shielded welding belongs to [[mig-mag-welding]], tungsten-inert-gas precision work to [[tig-welding]], automated long straight seams to [[submerged-arc-welding]], flux-cored wire to [[fcaw]]; gas welding to [[oxyfuel-welding]], filler-only joining to [[brazing]], hardfacing to [[hardfacing]], studs to [[stud-welding]]. The inspection methods themselves belong to the NDT series: [[ndt-overview]], [[ultrasonic-testing]], [[radiographic-testing]], [[magnetic-particle-testing]], [[penetrant-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="SMAW: the flux-coated electrode in its holder arcs to the work, coating gases and slag shielding the pool and freezing into a crust">
  <rect x="60" y="164" width="280" height="28" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="168" y="14" width="56" height="30" rx="6" fill="var(--gray-4)" opacity="0.5"/>
  <rect x="192" y="44" width="16" height="66" rx="2" fill="var(--brand)" opacity="0.9"/>
  <rect x="188" y="44" width="24" height="66" rx="2" fill="none" stroke="var(--orange)" stroke-width="2.5"/>
  <path d="M194 112 L206 112 L200 158 Z" fill="var(--orange)" opacity="0.85"/>
  <ellipse cx="200" cy="164" rx="26" ry="9" fill="var(--orange)" opacity="0.9"/>
  <path d="M170 160 q30 -8 60 0" fill="none" stroke="var(--gray-4)" stroke-width="3" opacity="0.7"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="238" y="30">Holder</text>
    <text font-size="12" x="120" y="60">Coated electrode</text>
    <text font-size="12" x="228" y="130">Arc</text>
    <text font-size="12" x="140" y="150">Slag crust</text>
    <text font-size="12" x="256" y="200">Molten pool</text>
    <text font-size="12" x="43.6" y="221.4">Coating = gas + slag + alloys: a shop in the electrode</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="146" y1="56" x2="184" y2="70"/>
    <line x1="262" y1="194" x2="216" y2="172"/>
  </g>
</svg>
```

### 一句话
The coated electrode is both electrode and filler — its coat breathes gas and slag over the pool; the oldest arc welding still on the job.

### 使用场景
**什么时候用**
- Site construction and erection: steelwork, piping, equipment installation
- Repair welding — flexible, portable, all positions
- Critical structures on basic low-hydrogen electrodes (with baking discipline)
- One-offs and field repair — a welder on a generator will do, no gas cylinder or wire feeder needed
- Cramped, elevated or underground spots no automated set can reach
- Fixtures, production-line steelwork and pipe supports built on site

**什么时候不用**
- Volume production welding — gas shielding crushes its tempo
- Thin sheet (~1 mm) — the pool is hard to control; TIG fits
- Reactive metals (aluminum, titanium, magnesium) — coating protection falls short; gas tungsten territory
- Precision parts with tight distortion limits — heat input is high and distortion hard to hold; laser and electron beam fit
- Volume production of long straight seams — submerged arc and gas-shielded welding are an order of magnitude faster
- Copper, nickel-base and other special alloys — dedicated electrodes and a dedicated procedure; stick is not the default

### 主线位置
当前: 1
标题: Stick welding flow
说明: Strike — run — finish; the hand decides quality

1. Prepare the joint —— grind the groove and oil/rust off both sides, bake the electrodes
2. Tack —— spot-fix the position, preset reverse distortion
3. Root pass —— layer by layer, arc length and speed controlled
4. Fill and cap —— multi-layer fill of the groove, interpass temperature held
5. Chip and inspect —— slag off and grind; visual and NDT checks

### 容易混淆
- vs **TIG Welding**：shielding and use — stick's coating shield (cheap, flexible, steel-first); TIG's argon (clean, controllable, thin sheet and stainless/aluminum/titanium); "rough work sticks, fine work TIGs". The difference is shield medium and thickness/precision.
- vs **MIG/MAG Welding**：hand-swapped rods vs continuous wire — stick is flexible but slow; MIG/MAG feeds continuously (the production-line mainstay) but hates wind on site; "sites stick, shops MIG". The difference is efficiency and environment tolerance.
- vs **Submerged Arc Welding (SAW)**：hand-fed rods one by one vs an arc buried under flux — stick is flexible, all-position, one-off on site; SAW shields with flux, deposits fast and lays a clean bead, but runs flat only, needs flux handling, and suits long straight seams and thick plate in volume. The difference is automation level and position freedom.
- vs **Brazing**：melting parent vs filler only — arc welding fuses the parent into a metallurgical bond (strength equal to parent); brazing never melts it (weaker but low distortion). The difference is whether the parent melts.

### 选择题
Critical pressure-vessel welding mandates basic low-hydrogen electrodes, baked before use. What does this guard against?
- A. Electrode rust spoiling appearances
- B. Diffusible hydrogen causing hydrogen cracks in weld and HAZ — low-hydrogen coating + baking cuts the hydrogen source
- C. Wasted electrodes
- D. Failure to strike
答案: B
解析: High-strength steel + thick plate + high restraint is hydrogen cracking's high-risk combo, and diffusible hydrogen comes chiefly from damp coating — low-hydrogen electrodes and baking are the anti-crack hard discipline; rust and striking are secondary (A, D).

### 接下来学什么
- [[tig-welding]] —— shielding upgraded, precision welding: TIG
- [[mig-mag-welding]] —— efficiency upgraded, continuous wire: MIG/MAG
- [[oxyfuel-welding]] —— the power-free field veteran: oxy-fuel welding
