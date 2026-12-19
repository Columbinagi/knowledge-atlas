## 712. Nitriding

- id: `nitriding`
- 主题: `t7`

### 你可能会说

> A precision lead screw must not distort — nitride it low and slow.

### 是什么
Nitriding diffuses nitrogen atoms into the steel's surface at relatively low temperature, forming a hardened case — no quench, minimal distortion, harder and more corrosion-proof; the low-temperature route of surface strengthening for precision parts.

Its causal chain is "supply — absorption — diffusion — precipitation": the atmosphere brings active nitrogen to the surface, nitrogen diffuses inward, and where it meets strong nitride formers — chromium, molybdenum, aluminium, vanadium — fine nitrides precipitate in place. Hardening comes from these dispersed nitrides, not from martensite, and the base structure stays unchanged; that is the most fundamental line between nitriding and carburizing or induction hardening. It therefore usually sits after quench-and-temper and finish machining, before final grinding: the dimensional change comes mainly from the volumetric expansion of the case, not from a quench chill.

### 别名
Nitriding treatment、Gas/plasma nitriding (by medium)、Soft nitriding (the salt-bath or gas nitrocarburizing variant)、Nitrocarburizing

### 正文分点
#### Principle
The steel part heats in ammonia-based media to the 500-degree class (far below quenching temperature, below the transformation point — no phase change), and nitrogen enters the surface, forming an extremely hard nitride layer with the alloying elements (Cr, Mo, Al, V). "Low temperature + no quench" gives nitriding its two signatures: minimal distortion (no quench chill — precision parts need no heavy grinding after) and extreme surface hardness (harder than carburized case — nitrides are hard). The case is thin (within tenths of a millimeter), cycles long (tens of hours — nitrogen diffuses slowly). "Trading time for low distortion and high hardness" is nitriding's ledger.

Why the temperature must stay below the transformation point: nitriding runs in the ferrite range, the matrix never austenitizes, and there is no quench chill — minimal distortion is bought by "no quench", at the price of ferrite's low nitrogen solubility and shallow penetration, so case depth is built only by long diffusion. That is the root reason nitriding cycles run in the tens of hours and case depth stops in the tenths-of-a-millimeter order. Hardness then relies on the pairing of "nitrogen potential" with alloying elements: nitrogen potential is the atmosphere's nitrogen-supplying power, controlled on the floor by ammonia dissociation rate and furnace pressure; chromium, molybdenum, aluminium and vanadium have a strong affinity for nitrogen, and the nitrides they precipitate are fine, dispersed and thermally stable; plain carbon steel lacks these elements, so its nitrided hardness stays low.

The case has two layers: at the surface the "white layer" (compound zone, mainly ε and γ′ nitrides, bright after metallographic etching), below it the "diffusion zone" (dispersed alloy nitrides). The white layer is the hardest and most wear- and corrosion-resistant, and also the most brittle; the diffusion zone falls off gently with depth and carries the transition and the load. Nitrides have a larger specific volume than the matrix, so precipitation pushes the surface layer up: the surface goes into compression and the core into tension, forming residual compressive stress — fatigue strength rises, and the same expansion makes dimensions creep up and slender parts bow slightly: "minimal distortion" is small, but not zero.

#### What it makes
Precision wear parts: crankshafts (journal wear + fatigue — plasma nitriding common), precision lead screws, dies (hot-work dies with low-distortion demands), cylinder liners, gears (distortion-sensitive precision gears — grind-free or light-grind after nitriding). Bonus gains: corrosion resistance (the nitrided layer resists atmosphere and some media), anti-galling (friction pairs do not seize), fatigue strength (surface compression). The intersection of "precision + wear-proof + low distortion" is nitriding's territory. Material requirement: alloy steel (the alloying elements are nitride formers) — plain carbon steel nitrides poorly.

These parts share one trait: the accuracy is already there and only the surface performance is missing — no heavy grinding allowance after treatment, sometimes only lapping and polishing. Nitriding runs below the tempering temperature of the prior quench-and-temper, so the matrix is not softened and the core keeps its strength and toughness: "change the core not at all, strengthen only the surface" is exactly its value.

#### Material and pre-heat-treatment
The pre-treatment before nitriding is a hard prerequisite: quench-and-temper first to bring the core to design hardness and structure, and the tempering temperature must be higher than the nitriding temperature — otherwise the nitriding soak tempers the core back and the surface, however hard, has no support. Precision parts get one more stress-relief anneal after finish machining to release cutting stress, or the stress lets go during heat-up and the part warps. Material selection follows nitride formers: aluminium-bearing nitriding steels such as the 38CrMoAl family give the highest hardness, Cr-Mo quench-and-temper steels such as 40Cr and 42CrMo come next, plain carbon steel is essentially ineffective; stainless steel and cast iron can also be nitrided, but through their own special windows and outside this card's main line.

#### Nitriding and carburizing's "high-low pairing"
Carburizing: high temperature (800-plus), quenched, deep case (millimeters), more distortion needing grinding, for loaded gears. Nitriding: low temperature (500-class), no quench, thin case, micro distortion, harder and more corrosion-proof, for precision parts. They are surface thermochemical treatment's "high-low pair": chosen by "load vs distortion tolerance" — heavy shock goes carburizing, precision low-distortion goes nitriding. "Distortion tolerance" is often the decision's tipping hand.

Set the parameters side by side and it is plainer: carburizing at the 900-degree class must quench afterwards, with case depth often from a few tenths of a millimeter up to two; nitriding at the 500-degree class never quenches, and case depth mostly stays within a few tenths of a millimeter. Carburizing's distortion comes from high temperature and fast cooling — large, but it can be ground off with stock; nitriding's distortion comes from case expansion and thermal stress — small, but hard to correct afterwards. One more layer: carburizing's "hardness + compression + tough core" is set in one transformation, while nitriding has no transformation, its compression comes only from the volumetric expansion of nitride precipitation, and the case is thin — so its ceiling in contact fatigue and shock resistance is below carburizing. Loaded gears carburize, precision lead screws nitride: the trade is load ceiling for distortion floor.

#### Medium and furnace choice
Gas nitriding is mainstream: ammonia dissociates in the furnace to supply active nitrogen, the atmosphere circulates and the load is large — suited to precision parts in batches; the price is a long cycle, a white layer that is hard to keep thin, and ammonia consumption plus exhaust treatment. The process often uses a two-stage soak — hold lower first to build surface hardness, then raise a little to speed diffusion and flatten the white layer and surface nitrogen level, balancing hardness and depth.

Plasma (ion) nitriding is the other line: in a vacuum furnace the work is the cathode and glow discharge drives nitrogen ions into the surface — faster than gas nitriding, at somewhat lower temperature, with a white layer that can be made very thin or absent, and it also handles stainless steel and complex parts with deep or blind holes. Salt-bath soft nitriding (nitrocarburizing) belongs to the "fast and thin" family: the 500-plus class, minutes to hours, carbon and nitrogen together, a thin white layer with good wear and anti-galling behavior, plain carbon steel usable too; but it does not chase a deep hardened case, its heavy-load capacity is limited, and salt-bath environmental handling is a real constraint.

#### Process window and the process chain
The chain is "quench-and-temper — finish machining — stress relief — cleaning — stop-off — nitride — slow cool — finish grind/lap — inspect". Degreasing before nitriding is mandatory: oil, fingerprints and oxide scale all block nitrogen, and a spot that does not nitride becomes a soft spot; threads, splines and mating faces that must not harden are masked by tin plating, copper plating or stop-off paint. Load symmetrically and support firmly — slender parts stand upright or use dedicated fixtures — heat up in slow stages, and cool in the furnace or slowly: nitriding has no quench, and fast cooling only adds thermal stress.

In the soak, read three parameters together: temperature sets diffusion speed and whether the core is over-tempered, time sets case depth, and nitrogen potential sets surface nitrogen and the white layer. Want more hardness, raise the potential; want more depth, extend time or raise temperature a little — but a higher temperature forces a recheck of core hardness and distortion. After the furnace, grind, lap or polish as needed to remove an over-thick white layer or correct dimensions.

#### Typical defects
Hardness short: insufficient alloying or low nitrogen potential (material + potential management). Case too shallow: time-temperature mismatch. Brittle white layer: surface nitrides too thick (grind off or control potential — the white layer is brittle and flakes). Micro distortion over: symmetry and loading (nitriding distortion is small but not zero — precision parts still pre-compensate). Inspection: "surface hardness + case depth + brittleness rating (white layer)" — white-layer control is the process discipline's focus.

Two more types are common on the floor but rarely written into textbooks: first, "hardness soft spots / uneven case" — an over-dense load, gas dead zones, residual oil on the surface or wrongly applied stop-off leave local nitrogen potential short, so hardness runs high in one spot and low in another on the same part; second, "oversize growth after nitriding" — the volumetric expansion of the white layer and diffusion zone was not allowed for in the pre-nitriding dimension, and a precision part can only be saved by lapping. The root cause sits in pre-treatment and loading. On inspection: the case is thin, so take surface hardness by Vickers or microhardness, never punch through with Rockwell; measure depth by metallography or hardness traverse, and measure white-layer thickness with a brittleness rating.

#### Boundary statement
This card covers only the mechanism, material selection, window, defects and inspection of nitriding (gas, plasma) and soft nitriding (nitrocarburizing), with the focus on "why low temperature, why a thin case, why minimal distortion". Quenching and tempering transformations belong to [[quenching]] and [[tempering]]; the quench-and-temper before nitriding to [[quench-and-temper]]; carburizing to [[carburizing]]; induction hardening to [[induction-hardening]]; stress-relief annealing to [[stress-relief-annealing]]; metallography and hardness testing to [[metallographic-analysis]] and [[hardness-testing]]; shot peening (restoring compression after nitriding) to [[shot-peening]]. Soft nitriding appears only as a comparison; its salt-bath recipe and environmental handling are not expanded here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Nitriding: nitrogen enters the steel's surface below the transformation temperature, forming a thin hard case; no quench, minimal distortion">
  <line x1="60" y1="40" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="80" x2="370" y2="80" stroke="var(--red)" stroke-width="1" stroke-dasharray="5 4" opacity="0.7"/>
  <path d="M74 186 C100 130 118 112 142 110 L268 108 C300 128 322 158 348 180" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="46" y="32">Temp</text>
    <text font-size="12" x="352" y="208">Time</text>
    <text font-size="12" x="268" y="76">Below transform line</text>
    <text font-size="12" x="100" y="96">Long low soak</text>
    <text font-size="12" x="254.8" y="150">No quench · micro warp</text>
    <text font-size="12" x="30.4" y="221.4">Thin but harder and rust-proof: nitriding owns precision</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
      </g>
</svg>
```

### 一句话
Low-temperature nitriding, no quench — minimal distortion, harder and more rust-proof; the precision part's low-temperature route; a thin case, long cycles and a brittle white layer to control are the price.

### 使用场景
**什么时候用**
- Precision wear parts: lead screws, crankshafts, precision gears, dies
- Distortion-sensitive parts (ground lightly or not at all after)
- Friction pairs wanting corrosion and anti-galling behavior
- Alloy-steel parts already quench-and-tempered, missing only surface performance
- Dies and parts with deep or blind holes or complex cavities (plasma nitriding's strength)
- Final-size parts that cannot take heavy grinding afterwards

**什么时候不用**
- Heavy shock gears — the case is too thin (carburize)
- Plain carbon steel parts — only alloy steel responds
- Short cycles wanted — tens of hours per run
- Millimeter-class case depth wanted — nitriding cannot give it (carburizing, induction)
- Service temperature above the nitriding temperature for long — nitrides coarsen and hardness falls

### 主线位置
当前: 1
标题: Nitriding flow
说明: Low and long; structure unchanged, distortion micro

1. Q&T pre-treatment —— the matrix quenched and tempered first (core properties)
2. Clean and load —— surfaces clean, no-nitride zones masked
3. Nitride soak —— tens of hours in dissociated ammonia
4. Slow cool out —— no quench; furnace cooling suffices
5. Inspect —— surface hardness, case depth, white-layer brittleness

### 容易混淆
- vs **Carburizing**：low-temp no-quench vs high-temp quench — nitriding at the 500-class with no phase change (micro distortion, thin case, harder); carburizing at the 800-class plus quench (deep case, shock-proof, more distortion); "precision low-distortion nitrides, heavy shock carburizes". The difference is temperature domain, distortion and depth.
- vs **Induction Hardening**：chemical vs physical — nitriding changes surface composition (works on alloy steel); induction changes only structure (medium-carbon steel suffices); "nitriding swaps composition, induction swaps structure". The difference is material system and mechanism.
- vs **Nitrocarburizing**：nitrogen-led vs N+C together — nitrocarburizing runs short cycles, suits carbon steel, thinner case (the fast low-temperature route); gas nitriding runs long with higher hardness (alloy steel specialist route); "fast nitrocarburize, deep gas nitride". The difference is medium and cycle.
- vs **Hard Chrome Plating**：growth inward vs plating outward — the nitrided layer is a compound zone and diffusion zone grown inside the substrate, bonded and unable to peel, but the white layer is brittle and dimensions grow; hard chrome is an added layer, thicker and brighter if needed, but the interface, hydrogen embrittlement and environmental handling are risks. "Substrate hardening goes nitriding, surface dimension and finish goes chrome plating". The difference is bonding route and thickness capability.

### 选择题
Why do precision ball-screw surface hardening lines choose nitriding over carburizing — the most direct process reason?
- A. Nitriding hardness is always higher
- B. A lead screw is long, slender and precision — carburize-quench distortion would scrap it; nitriding has no phase change, distortion at micron level, needing only light lapping after
- C. Nitriding cycles are shorter
- D. Nitriding needs no alloy steel
答案: B
解析: "Distortion tolerance" is the tipping hand for slender precision parts — nitriding's quench-free low distortion hits the target; its cycle is longer (C backwards), alloy steel is mandatory (D backwards), and its high hardness is a bonus rather than the deciding factor (A is secondary).

### 接下来学什么
- [[carburizing]] —— the high-temperature contrast: carburizing
- [[induction-hardening]] —— physical surface hardening: induction
- [[hardness-testing]] —— how to take case hardness (Vickers for thin cases)
- [[metallographic-analysis]] —— how to read the white layer and case depth
