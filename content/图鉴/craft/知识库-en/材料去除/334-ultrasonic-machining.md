## 334. Ultrasonic Machining

- id: `ultrasonic-machining`
- 主题: `t3`

### 你可能会说

> A square hole in ceramic — ultrasound hammering grit into it.

### 是什么
Ultrasonic Machining vibrates a tool head at ultrasonic micro-amplitude, driving abrasive grains to hammer the surface — cold, non-traditional machining and the specialist in odd holes through hard brittle materials (glass, ceramics, gems). It removes by mechanical grain impact, with no discharge and no melting — zero demand on conductivity.

### 别名
Ultrasonic machining、Abrasives-assisted ultrasonic machining、Ultrasonic drilling、Ultrasonic abrasive machining

### 正文分点
#### Principle
A transducer turns electricity into ultrasonic mechanical vibration (tens of thousands a second); a horn amplifies the amplitude to tens of microns; the tool head (soft metal, shaped in reverse of the target hole) vibrates with abrasive slurry at its face — grains hammering the surface at high frequency, knocking micro-cracks into the hard brittle material that flake it away; the tool's shape gradually copies onto the work. Removal rides "grain hammering", with no cutting contact and no high heat — alongside EDM (electrical erosion) and laser (thermal erosion) in the non-traditional family: none uses a "blade", each spends a different energy.

#### How the vibration chain is built: transducer — horn — tool head
The chain must resonate at one frequency. The transducer — a stack of piezoelectric ceramics or a magnetostrictive rod — turns an electrical signal at around twenty thousand cycles a second into mechanical vibration at the same frequency, but its own amplitude is only a few microns; the horn amplifies the displacement by narrowing its cross-section, lifting the output end to the tens-of-microns range (typical magnitude), and places the vibration node at a clamping flange so the machine can grip the stack. The tool head is welded to the output end, shaped in reverse of the target hole.
What is most easily underestimated is frequency matching: transducer, horn and tool head together form one resonant body, and any change in the length or mass of one segment drifts the resonance — amplitude drops, heat rises, and in bad cases it will not vibrate at all. That is why the tool head is a custom part: one per hole shape, tuned and test-run once mounted — the first reason its small-batch cost runs high.

#### What it makes
Odd holes and faces in hard brittle conductors and non-conductors: glass, ceramics, quartz, gems, semiconductor silicon, carbide — squares, odd profiles, blind cavities, engraving. It ignores conductivity (the divide from EDM) and fears no heat (the divide from laser) — the only answer under the triple constraint "hard-brittle + non-conductive + heat-sensitive". Precision and surface: hundredths of a millimeter, no thermal damage. Sizes run small/medium (tool and amplitude limits), depth ratios bounded. Slow with dear tools — a classic small-batch specialty.

#### Why hard brittle materials take the "hammer" not the "blade"
Glass and ceramics are hard and brittle: cutters cannot cut the hardness, yet brittle materials fear impact (micro-cracks spread and flake at a knock) — ultrasonic machining exploits exactly that weakness: every high-frequency grain strike seeds micro-cracks that flake off in pieces, while the tool bears only tiny forces (soft metal heads wear slowly). Read "the mechanics of hard brittle materials" and ultrasonic's niche follows: not a cutting substitute, but the cleaner of cutting's leftovers.

#### Abrasive and slurry: grit, material, concentration
The abrasive is what actually cuts. Boron carbide (B4C) — hard, moderately priced — is the general workhorse; silicon carbide (SiC) is cheaper with poorer self-sharpening and goes mostly to roughing; diamond powder, the hardest, is reserved for gems, carbide and semiconductors, the high-value work; alumina (Al2O3), the cheapest, suits softer brittle stock such as glass. Grit is graded by grit number: coarse grades remove fast, fine grades give the surface, and switching from coarse to fine by stage is routine.
The slurry carries the grit: abrasive proportioned into water, circulated by a pump and stirred against settling. Too dilute and grains are sparse, hammer blows few; too thick and grains bank up, chips cannot flush, and the hole pastes shut instead. Exact ratios vary with machine and work and differ between machine builders — an unpublished empirical range. The first criterion for an abrasive is hardness above the work; otherwise the cut is wasted and all the wear lands on the tool.

#### The parameter trio and constant-force feed
Amplitude, grit size and static pressure pull against one another. Large amplitude — more energy per strike, faster removal, but tool wear and subsurface cracks deepen together; coarse grit — more volume per grain, but hole accuracy and surface roughness suffer; high pressure — more effective blows, but the gap narrows, chip clearance and cooling worsen, and over-pressure can pin the tool dead against the work. Parameters are derived backwards: fix grit size from the accuracy wanted, cap amplitude by the subsurface damage allowed, then match feed rate with static pressure.
Feed belongs to the same set: ultrasonic machining feeds at constant force, not constant speed — a slurry film always separates tool and work, pressed by dead weight, an air cylinder or a servo, with the gap typically a few grain diameters (indicative). Too little pressure and the grains never hammer home; too much and the tool sits on the work, grains cannot enter, the wall is scraped and even friction-heated. As the work pits and the tool sinks the pressure shifts, and modern machines close the loop by servo.

#### Tool wear and shape-accuracy compensation
The tool is a consumable: the soft metal head is hammered back by the grit, its face and flank wearing at once — face wear stops the hole going deep, flank wear grows the diameter and opens a taper. Wear rate rises with grit hardness, amplitude and pressure; diamond abrasive eats a mild-steel head fastest. The countermeasure is to allow for wear: make the new tool undersize so that the late-life size lands on target.
Another route is tool material: mild steel, stainless and brass each trade off — too hard and it resists wear but is brittle, its corners spalling; too soft and it wears fast but self-sharpens its shape. In small batches tool cost spread over single pieces is heavy — the second reason it struggles to enter volume production.

#### Aspect ratio and the limits of shape capability
The deeper the hole, the worse two things get together: slurry cannot reach the bottom, amplitude attenuates along the tool axis, and the wall is "re-machined" wider by side-scattered grains. So conventional ultrasonic drilling has a limited aspect ratio (depth-to-diameter; indicative: single-digit). Going deeper calls for another approach — rotary ultrasonic machining: the tool vibrates ultrasonically while turning slowly, refreshing grit around the circumference and flushing chips clear; the aspect ratio climbs markedly, and a diamond-plated core drill can take cores.
Shape capability has limits too: any shape the tool face can "copy" can be made (square holes, odd slots, blind cavities), but grains cannot enter sharp corners, which round off naturally; entry and exit edges chip easily. Design must meet the process halfway: give corners radii, leave exit allowance, drop the final-stage amplitude at thin walls.

#### Surface and subsurface damage: what to do
Ultrasonic machining's "cold" is relative: macroscopically there is no thermally altered layer, but microscopically there is a layer of brittle fracture — every grain strike leaves micro-cracks (median cracks running deeper, lateral cracks linking up to flake material), which together form the subsurface damage layer. Its depth rises with grit size and amplitude, typically several times the grain size (indicative). For parts where "the surface is the function" — semiconductors, optics — that layer must come off.
The route is stepwise grit reduction: coarse grit to rough the shape, medium grit to true it, fine grit or a move to lapping and polishing ([[lapping]], [[polishing]]) to strip the damaged layer; sensitive parts add etching or annealing to expose cracks. Damage depth is checked destructively — cross-section polishing plus selective etching plus microscopy — sampled, never fully inspected.

#### Where it stands in the ultrasonic family
"Ultrasound" in manufacturing is a family of techniques at similar frequencies used in entirely different ways: ultrasonic cleaning washes surfaces by collapsing cavitation bubbles; ultrasonic welding joins materials by high-frequency friction heat at the interface ([[ultrasonic-welding]]); ultrasonic testing reads internal defects from echoes ([[ultrasonic-testing]]); ultrasonic-assisted machining adds vibration to the cutting tool, which still cuts with its edge and merely lowers cutting force. Only ultrasonic machining (this card) has material removal as its purpose and demands an abrasive slurry.
The division with its neighbours: odd holes in conductive stock belong to sinker EDM ([[edm-sinking]]), cutting and deep slits in conductive parts to wire EDM ([[wire-edm]]); flats and turned faces in ordinary hard materials to grinding ([[grinding]]); internal channel finishing to abrasive flow machining ([[abrasive-flow-machining]]); fast blanking of thick brittle plate to waterjet ([[waterjet-cutting]]). This card covers only the "hard-brittle, insulating, odd-shaped, small-batch" segment.

#### Typical defects
Bore taper: tool wear making the hole wider at top. Edge chipping: exit-side fracture (through-holes in brittle stock's classic) — back with a pad or soften the final amplitude. Fast tool wear: grit too coarse or amplitude too big. Micro-cracked layer: the impact-damaged skin — finer grit for finishing. Parameters orbit "amplitude — grit size — pressure"; the abrasive (boron carbide, diamond powder) sets the precision-speed balance.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Ultrasonic machining: the horn drives the tool head at ultrasonic micro-amplitude, abrasive slurry hammering the work, cold-removing hard brittle material">
  <rect x="140" y="22" width="120" height="24" rx="3" fill="var(--gray-4)" opacity="0.5"/>
  <path d="M164 46 L236 46 L214 88 L186 88 Z" fill="var(--brand)" opacity="0.7"/>
  <rect x="182" y="88" width="36" height="42" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M162 100 h10 M162 116 h10" stroke="var(--brand)" stroke-width="2"/>
  <path d="M238 100 h10 M238 116 h10" stroke="var(--brand)" stroke-width="2"/>
  <rect x="110" y="150" width="180" height="42" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="182" y="150" width="36" height="22" fill="var(--surface)"/>
  <g fill="var(--orange)" opacity="0.85">
    <circle cx="172" cy="140" r="1.6"/><circle cx="190" cy="136" r="1.6"/><circle cx="208" cy="140" r="1.6"/><circle cx="226" cy="136" r="1.6"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="268" y="36">Horn</text>
    <text font-size="12" x="226" y="76">Tool head (ultrasonic)</text>
    <text font-size="12" x="248" y="132">Abrasive slurry</text>
    <text font-size="12" x="70" y="208">Hole = tool: odd profiles in glass, ceramics, gems</text>
    <text font-size="12" x="66" y="118">↑↓ micro-vibration</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="272" y1="40" x2="262" y2="46"/>
    <line x1="252" y1="128" x2="228" y2="136"/>
    <line x1="98" y1="114" x2="156" y2="108"/>
  </g>
</svg>
```

### 一句话
The tool head vibrates ultrasonically, driving grit to "hammer" at high frequency — odd holes chiseled into hard brittle insulators.

### 使用场景
**什么时候用**
- Odd holes in hard brittle non-conductors: ceramics, glass, jewel bearings
- Precision work fearing heat damage (semiconductors, optics)
- Small-batch specialty shapes — the tool (the "die") is cheap and shape-free
- Electronics applications: odd holes and blind cavities in ceramic substrates and sensor ceramics
- Carbide die cavities and odd holes: wire-drawing dies, stamping die entries

**什么时候不用**
- Volume metal parts — cutting and EDM are far faster
- Large deep holes — amplitude and tool rigidity limit it
- Soft materials — cut them directly; ultrasound is overkill
- Parts that tolerate zero subsurface cracks and cannot be polished afterwards — go to lapping or chemical machining instead

### 主线位置
当前: 1
标题: Ultrasonic machining flow
说明: Transducer — horn — head, a three-stage vibration chain

1. Make the tool —— soft metal shaped in reverse of the hole
2. Clamp and locate —— the work positioned in abrasive slurry
3. Ultrasonic hammer —— high-frequency vibration drives the grit, forming
4. Change grit —— coarser to finer by stage
5. Wash and inspect —— rinse; check diameter and surface

### 容易混淆
- vs **EDM**：hammering vs discharge — ultrasonic machining demands no conductivity (ceramics and glass fine) and no heat damage; EDM cuts only conductors and leaves a recast layer; "non-conductive goes ultrasonic". The difference is material domain and heat.
- vs **Grinding**：vibrating grains vs spinning wheel — grinding is efficient for regular faces; ultrasonic reaches hard brittle odd holes (where wheels cannot); both remove by grains but from different energies. The difference is tool form and shape capability.
- vs **Laser Machining**：mechanical impact vs thermal — ultrasonic has no heat damage but bounded depth; laser is fast and drills deep but heats; heat-fearing goes ultrasonic, speed goes laser. The difference is heat and speed.
- vs **Ultrasonic-Assisted Machining**：abrasive impact vs tool vibration — this card puts ultrasound on the abrasive and removes with grains; ultrasonic-assisted machining puts vibration on the cutting tool, which still cuts with its edge. The names differ by two words, the mechanisms do not overlap. The difference is whether abrasive is in the loop.

### 选择题
Why choose ultrasonic machining over EDM for an odd blind hole in a ceramic substrate?
- A. Ultrasonic is faster
- B. Ceramic does not conduct, so EDM cannot discharge; ultrasonic hammers mechanically with abrasive, needing no conductivity
- C. Ultrasonic precision is necessarily higher
- D. EDM machines are too dear
答案: B
解析: EDM's hard precondition is "a conductive work" — ceramics fail the gate; ultrasonic hammers with grit at high frequency, asking nothing of conductivity — exactly its monopoly on hard brittle insulators; ultrasonic is not faster (A), precision is the same tier (C), and price is not the decider (D).

### 接下来学什么
- [[edm-sinking]] —— the conductive-material counterpart: sinker EDM
- [[grinding]] —— the regular hard-material answer: grinding
- [[abrasive-flow-machining]] —— trimming bore walls and complex channels: abrasive flow machining
- [[waterjet-cutting]] —— fast through-hole blanking of thick brittle plate: waterjet cutting
