## 738. Martempering

- id: `martempering`
- 主题: `t7`

### 你可能会说

> Complex parts keep distorting and cracking on the quench — rest a moment in the salt bath, then cool.

### 是什么

Martempering is the quench variant that rapid-cools the austenitized part to just above the martensite point for a brief hold, equalizes the section's temperature, then finishes cooling to complete the martensite transformation — the "rest stop" that flattens the thermal gradient, pressing down distortion and crack risk. It does not change the nature of the martensite transformation; it only inserts a "flatten the section gradient first" step into the cooling path.

### 别名

Martempering treatment、Stepped quenching、Salt-bath marquenching (shop slang)

### 正文分点
#### Principle
The austenitized part drops into a salt/alkali bath slightly above the martensite point Ms and holds briefly — surface and core temperatures equalize (before entering the transformation range); then out to air or oil, and the martensite transformation completes with the whole section at one temperature, virtually without gradients. Ordinary quenching's stress comes mostly from the sequencing error of "surface transforms and expands first while the core still contracts" — martempering moves the transformation to after equalization, and both thermal and transformation stress fall together. "Quench fast to dodge the nose, hold to equalize, transform only out of the bath" is the route map.

What makes it work is that the martensite transformation is temperature-triggered: a shear-type, diffusionless transformation that starts the moment the temperature drops below Ms and advances only as cooling continues — park above Ms and it simply does not start. So the hold is pure equalization and the structure stays supercooled austenite; only the out-of-bath cooling, with the section at one temperature, lets the transformation run.

Split the stresses: thermal stress comes from the timing gap in which the surface contracts first and the core later; transformation stress comes from below Ms, where the surface turns to martensite first, expands, and pushes the core outward. In ordinary quenching both peaks arrive back-to-back and pile onto the same section; martempering equalizes first so transformation stress loses its out-of-step premise, and thermal stress is shaved by "equalize first, cool gently after".

#### Temperature window: above Ms
The grade temperature has one hard constraint: above the steel's Ms point with a safety margin. Parking below Ms means the surface transforms while the core is still cooling — the old out-of-step problem returns; too little margin and bath fluctuations push the surface into the transformation range. The usual choice is a window ten-odd to several tens of degrees Celsius above Ms (order-of-magnitude, per process documents).

The bath also cannot be run cold for convenience: the higher the bath, the smaller the gap to the austenitizing temperature and the slower the first-stage cooling — plain-carbon and low-hardenability steels may drop ferrite or pearlite and lose hardness; a lower bath cools faster but leaves less safety margin. That trade-off defines the window: hardenability enough, section not too large. Ms itself follows composition, carbon pressing hardest: medium-carbon steels sit in the low-300s degrees Celsius, high-carbon high-alloy grades down around 200 (order-of-magnitude, indicative, consult the grade book).

#### Three-stage cooling and hold time
Martempering cuts the cooling into three deliberate stages. Stage one is the transfer from furnace to bath: complete it within tens of seconds (indicative); too much drop on the way is pre-cooling by accident and the "quench fast to dodge the nose" step is wasted; production lines rely on automatic quench mechanisms or robots for consistent timing.

Stage two is the bath hold, aimed at the core reaching temperature. Estimate the hold by effective thickness: small parts ten-odd seconds to a minute, medium and heavy parts minutes (order-of-magnitude, indicative); verify by trial-quench sectioning or embedded thermocouples. Too short is wasted; too long and the supercooled austenite stabilizes (carbon clustering pins the transformation), later transformation is incomplete and residual austenite rises — "hold long enough to equalize, then go" is shorthand for those two edges.

Stage three is the out-of-bath cool: air or oil down near room temperature so the martensite transformation runs to completion (below Mf). Tempering straight from a warm state stabilizes the residual austenite so it never transforms later — dimensional stability is lost.

#### What it makes
Quenching distortion- and crack-sensitive parts: complex-shaped, abrupt-section alloy die steels; thin-wall and slender parts (shafts, leaf springs); the highest crack-risk high-carbon steels — card 704's countermeasure list "martempering for distortion control (as needed)" points exactly here. Martempering usually still needs tempering (the product is still martensite) — it does not replace tempering, only rearranges the quench segment's cooling path. Hold time is the key parameter: too short never equalizes (the step is wasted), too long thermally stabilizes the austenite (transformation incomplete later) — "hold long enough to equalize, then go".

#### Medium and equipment
Medium choice is about "holding-temperature capability", not "cooling power": nitrate/nitrite salt baths are the mainstay — uniform temperature, large heat capacity; caustic baths (sodium or potassium hydroxide) cool faster and suit lower-hardenability parts but carry moisture pickup, corrosion and spatter risk; hot oil is the mildest and suits high-hardenability alloy steels. Maintenance is the hidden cost: new salt carries moisture and must be slowly heated and dehydrated before parts go in, or the bath spatters and can even erupt; nitrate baths must stay free of oil and organics — no aluminium or magnesium parts. Wash before tempering: trapped salt in blind holes and threads picks up moisture and corrodes.

#### Hardenability and section size
Bath temperature caps the achievable cooling rate: the closer the bath to Ms, the smaller the gap to the part leaving the furnace and the less cooling stage one can deliver. Under-hardenable steels (typically medium- to high-carbon plain-carbon heavy sections) may drop ferrite or pearlite in stage one and miss surface hardness — martempering then controls nothing and loses hardness. Check hardenability bands or end-quench curves for the critical diameter, then confirm with a same-heat trial section. Heavy sections are limited from the other side too: equalizing time grows with effective thickness, and hold, hanging and bath capacity all become problems. So the typical target is a medium-small section in an alloy steel with enough hardenability; heavy parts control distortion via pre-cooling plus a two-stage quench or vacuum high-pressure gas quenching (see [[vacuum-heat-treatment]]).

#### Martempering vs austempering
Both "pause in a salt bath", but the temperature window and aim differ entirely: martempering parks just above Ms, only to equalize, still finishing as martensite (tempering still needed); austempering parks in the bainite range (higher above Ms), holding long for bainite to complete isothermally (quench and temper in one). One "rests", one "arrives" (card 728's cross-reference). Same salt-bath equipment; hold duration, transformation product and property tier all differ — read the hold time and the metallographic product and you can tell at a glance.

#### Typical defects
Distortion still large: hold too short (the section never equalized before leaving — the gradient carried over). Hardness short: hold too long stabilizing austenite, or post-bath cooling too slow (pearlite/bainite mixed in). Cracks persist: cooling too fast below Ms (martempering only flattens pre-transformation stress; the transformation range still needs managing). Bath aging: uneven temperature fields and oxidation contamination. Acceptance: "hardness + metallography (martensite rating + abnormal-structure check) + distortion" — martempered parts' metallography gets an extra look for non-martensitic products.

Two more defects are easily missed. First, soft spots and uneven hardness: too-dense loading, bath stratification, poor agitation, or an oxidized or decarburized surface — hardness read on a decarburized layer comes out low, so grind the skin before testing. Second, residual-salt corrosion: blind holes, threads and mating faces pick up salt, absorb moisture and rust a few days later. Both are loading and washing discipline, not quench-curve problems. Watch dimensional stability separately: when residual austenite is high (over-long hold, out-of-bath not cooled below Mf), parts keep transforming in storage and drift slowly — precision parts get a cryogenic treatment or a second temper to press it down (see [[cryogenic-treatment]]). Cracking is not ruled out either: cooling below Ms still needs managing; sharp corners and keyways stay hot spots, and cracks are found with magnetic particle or penetrant testing (see [[magnetic-particle-testing]], [[penetrant-testing]]).

#### Process chain and boundaries
On the process chain martempering is a quench-segment variant and demands more of the prior structure than ordinary quenching. Prior steps are preparatory heat treatment: normalizing, annealing or spheroidize annealing to even out grain and structure (see [[normalizing]], [[annealing]], [[spheroidizing]]); heating and transfer must guard against decarburization — salt baths are oxidizing, and when out of control decarburization hides more easily than in air furnaces. After the bath the order is fixed: cool to room temperature, wash, temper (see [[tempering]]), straighten (see [[straightening]]), stress-relief anneal (see [[stress-relief-annealing]]), grind; critical parts get a cryogenic treatment after tempering, and acceptance goes to [[metallographic-analysis]] and [[hardness-testing]]. Tempering cannot wait — martensite is brittle whatever the slow cooling. Boundaries: this card covers martempering's temperature window, hold and three cooling stages, medium choice, defect recognition and process-chain position; general quench theory belongs to [[quenching]], austempering to [[isothermal-quenching]], tempering and quench-and-temper to [[tempering]] and [[quench-and-temper]], vacuum and gas quenching to [[vacuum-heat-treatment]], straightening to [[straightening]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Martempering cycle: austenitized, rapid-cooled to just above the martensite point for a brief equalizing hold, then air cooled to complete the martensite transformation — distortion and crack risk slashed">
  <rect x="60" y="40" width="310" height="52" fill="var(--brand)" opacity="0.06"/>
  <line x1="60" y1="40" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="92" x2="370" y2="92" stroke="var(--red)" stroke-width="1" stroke-dasharray="5 4" opacity="0.7"/>
  <line x1="60" y1="140" x2="370" y2="140" stroke="var(--orange)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.8"/>
  <path d="M74 184 C92 116 104 80 122 76 L158 74 C180 108 192 122 204 128 L268 128 C288 138 306 156 324 168 L352 180" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="46" y="32">Temp</text>
    <text font-size="12" x="352" y="208">Time</text>
    <text font-size="12" x="298" y="88">Transform line</text>
    <text font-size="12" x="286" y="154">Ms point</text>
    <text font-size="12" x="88" y="64">Austenitize</text>
    <text font-size="12" x="150" y="106">Quench</text>
    <text font-size="12" x="204" y="118">Marquench hold · equalize</text>
    <text font-size="12" x="287.8" y="194">Out and transform</text>
    <text font-size="12" x="10.6" y="221.4">Hold only equalizes — transformation runs without gradients</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="126" y1="70" x2="130" y2="74"/>
    <line x1="262" y1="132" x2="268" y2="136"/>
  </g>
</svg>
```

### 一句话
Quench to just above the martensite point, rest to equalize, then finish the transformation — the gradient flattened, distortion and cracks fall with it.

### 使用场景
**什么时候用**
- Complex, abrupt-section alloy die steels (crack-prone regulars)
- Thin-wall and slender parts: shafts, leaf springs (distortion-sensitive)
- High-carbon steels (the highest crack-risk class, named in card 704's list)
- Medium-small precision parts: gauges, precision drive parts, thin-wall rings (tight distortion budget)
- Alloy structural parts and tooling with enough hardenability — control quench distortion without changing grade

**什么时候不用**
- Large-section plain carbon steels — hardenability short, the stepped cool cannot outrun pearlite
- Parts wanting bainite's strong-tough pair — that is austempering's route (728)
- Small batches without salt-bath capability (equipment threshold and wash costs)
- Very large or very long parts — equalizing time, handling and bath capacity make it uneconomic
- Parts that only need hardness and tolerate distortion — ordinary quenching is cheaper and more direct
- Aluminium and magnesium parts — salt baths must never take them (reaction risk)

### 主线位置
当前: 1
标题: Martempering flow
说明: Quench — equalize — cool again; hold just long enough

1. Austenitize —— heat through above the transformation point
2. Into the bath fast —— transfer quickly to the salt bath above Ms
3. Marquench hold —— out as soon as the section equalizes (equalize only, no transformation)
4. Cool out —— air or oil completes the martensite transformation
5. Temper promptly —— temper releases stress and stabilizes

### 容易混淆
- vs **Austempering**：brief equalize vs isothermal transformation — martempering parks just above Ms (equalizing only, still finishing as martensite); austempering parks in the bainite range for a long isothermal hold (straight to lower bainite); "martempering rests, austempering arrives". Metallographic acceptance forks too: martempering reads martensite rating and residual austenite, austempering reads bainite rating.
- vs **Ordinary Quenching**：one rush vs stepped — ordinary quenching cools in one rush from austenitizing (large section gradients, transformation out of step); martempering equalizes first so transformation happens together; "ordinary quenching competes on cooling power, martempering on gradients". The difference is the cooling path and stress level.
- vs **Vacuum Heat Treatment**：salt-bath step vs salt-free route — martempering equalizes in salt (stable temperature but salt cleanup); vacuum high-pressure gas quenching is clean and salt-free with different cooling character and equipment cost (card 724's contrast); small batches of complex parts often choose between these two distortion-control routes. The difference is medium and operational support.

### 选择题
A complex alloy die keeps distorting out of tolerance on quenching. Which change attacks the distortion at its root?
- A. Run the quench oil hotter
- B. Switch to martempering — hold in the salt bath above Ms to equalize, so the transformation completes simultaneously without section gradients
- C. Extend the austenitizing soak
- D. Rescue with straightening after the quench
答案: B
解析: The distortion root is the quench gradient with transformation out of step — the marquench hold flattens the gradient so martensite forms near-simultaneously, cutting stress and distortion at the mechanism level (A treats the symptom and slower cooling risks never hardening, C's soak does nothing about the cooling gradient, D is after-the-fact rescue, not control).

### 接下来学什么
- [[quenching]] —— the parent process's full chassis: quenching
- [[tempering]] —— the fixed partner every martemper needs: tempering
- [[isothermal-quenching]] —— the twin route with a different aim: austempering
- [[straightening]] —— the remedial step when distortion overshoots: straightening
