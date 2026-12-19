## 724. Vacuum Heat Treatment

- id: `vacuum-heat-treatment`
- 主题: `t7`

### 你可能会说

> The die face must stay bright and undecarburized — run the vacuum furnace set.

### 是什么
Vacuum heat treatment performs heating, quenching and tempering inside a negative-pressure furnace — no oxidation or decarburization, bright surfaces, low distortion; the quality-ceiling route for die steels and aerospace parts. It does not change the transformation-temperature window; it changes the environment of heating and cooling: the chamber is pumped to negative pressure, high-purity inert gas is backfilled as needed, and quenching uses high-pressure gas or oil. With the same steel and the same curve, a conventional furnace delivers a grey-black part with a decarburized skin, a vacuum furnace one that still has metallic luster — the difference is all in atmosphere and heat transfer.

### 别名
Vacuum quenching、Vacuum furnace heat treatment、Bright heat treatment (a description of the effect)、Negative-pressure heat treatment、Vacuum bright treatment

### 正文分点
#### Principle
The chamber is evacuated (negative pressure) then heated — no air means no oxygen (no oxidation) and no nitrogen attack (no decarburization/nitriding), parts leaving with metallic luster; quenching uses high-pressure gas (circulated nitrogen — gas quenching) or oil (oil-quench vacuum furnaces). "No atmosphere contamination" is the whole story: no decarburized skin (quench hardness undiluted — conventional furnaces grind theirs off), no oxide (skipping grinding and pickling), low distortion (gas quenching is gentle and even). Vacuum heating is inefficient (radiation only) — long cycles, dear equipment; quality is bought with cost.

"No air, no oxidation" is a calculable thermodynamic threshold: scale only forms when the oxygen partial pressure exceeds that oxide's dissociation pressure; once oxygen, water vapor and carbon dioxide are pumped away, oxidation and decarburization lose their reactants; with a clean enough furnace, even the thin oxide film a part carries in may be reduced at temperature. But vacuum is not absolute cleanliness — residual gas, leaks and impure backfill gas still dull the surface; "insufficient vacuum" stands first among vacuum-furnace defects for exactly this reason.

Heat transfer is the second theme. At high vacuum the gas is so thin that convection and conduction all but vanish; heat moves by radiation alone, and radiative power rises steeply with temperature — cold-stage heating is slow, slower still with a big load. That is the physical root of the vacuum furnace's long cycle. The countermeasure is to backfill inert gas at the cold stage and run a fan for convective heating (partial-pressure heating), then pump back down for the hot stage; gas quenching turns cooling rate into a knob: high-pressure nitrogen swept fast across the parts, more pressure and more flow giving stronger heat exchange, with no oxidation or decarburization at any point.

#### What it makes
Die steel vacuum quenching (die-casting, injection, cold-work dies — quench quality is die life's lifeline; vacuum is high-end dies' standard), aerospace heat treatment (titanium and high-strength steel, contamination-free), precision part quenching (grind-free or light-grind — zero decarburized layer), stainless bright annealing. Industries where "the surface IS the quality" (dies, aerospace) all sit on vacuum furnaces. Gas-quenchable steels (good hardenability) take high-pressure gas quenching — even less distortion than oil, the die industry's favorite.

Then look around the industry: the integrated die-casting dies and battery-structure-part dies of new-energy vehicles run exactly this vacuum-quench-plus-temper route; solution annealing of titanium and stainless steel also often uses vacuum furnaces, to avoid forming scale at all. Vacuum carburizing with high-pressure gas quenching belongs to [[carburizing]].

#### The economics of zero decarburization
Conventional furnace quenching decarburizes tenths of a millimeter — ground off afterwards (grinding steps and cost); vacuum quenching decarburizes nothing — finishing allowance saved outright. For dear die steels (hundreds of yuan a kilogram) and finish-machining-heavy parts, "no grinding + no material loss" partly offsets the vacuum furnace's premium. "Count the whole chain" is vacuum's adoption logic: dear on the heat-treat line alone, not necessarily dear overall.

Open the ledger: saved are the grinding hours for the decarburized layer, the layer of dear material ground away, and the pickling or blasting steps; added are equipment depreciation, pump and gas-supply upkeep, and the cycle share lost to loading limits. The smaller the batch, the dearer the material, the higher the surface requirement, the more easily the books balance; ordinary parts in big batches on conventional furnaces never do.

#### Recognizing typical defects
Dull surfaces: insufficient vacuum or impure backfill gas (check the vacuum system and gas supply). Hardness short: gas quench too slow (a steel needing oil never hardens through on gas — match steel to quench mode). Distortion still large: loading mismatched to cooling rate (gas quenching distorts too — fixture design). Sticking: over-dense loading, high-temperature soft parts touching. Inspection matches conventional quenching (hardness + distortion + metallography), with "surface condition" its extra acceptance highlight.

Besides vacuum level and gas supply, a tinted surface can also mean the part was out too hot or the chamber was contaminated by oil; short hardness can also mean the austenitizing temperature was too low, or loading was so dense that a "shadow zone" never sees gas flow; cracking and distortion trace back to too-fast heat-up, poor support and late tempering — vacuum quenching carries stress all the same. Defects particular to the vacuum furnace are element evaporation and water leaks: too high a vacuum at too high a temperature lets manganese, chromium and the like evaporate off the surface, leaving a depleted layer under the microscope; a leaking electrode brings water vapor in, tinting parts and dragging the pump down with it.

#### Key parameters and typical magnitudes
Four groups. Vacuum level: ultimate vacuum is the empty-chamber base pressure, working vacuum the pressure held while heating a load; furnaces often sit at an ultimate vacuum on the order of 10⁻³ Pa and actually heat at 10⁻²–1 Pa (indicative; follow the equipment and process documents). Higher is not better — it loads the pump and accelerates element evaporation. Partial pressure and gas supply: backfill high-purity nitrogen to tens of pascals at the cold stage for convective heating (indicative); impure gas simply carries oxygen and water vapor into the chamber. Gas-quench pressure: 6 bar and 10 bar are common in the industry, high-pressure models reach the 20 bar order (indicative); cooling rate is set by pressure and flow together, helium is stronger but dearer. Temperature and time: vacuum does not change transformation temperatures; austenitizing temperature still comes from the steel's phase diagram (see [[quenching]]), and soak is often roughed at one to two minutes per millimeter (indicative; follow the process documents).

#### Process window and the gas-vs-oil trade-off
The process window is laid out as "wash first, stage the heat, cool fast last". Parts must be degreased, cleared of chips and stripped of volatile contaminants before loading — a vacuum furnace bakes them into the chamber atmosphere, and dirty loading is the number-one human cause of dull surfaces; fixtures should be low in heat capacity, gaps left for gas flow between parts, slender parts hung. Staged heating: a low-temperature preheat to even out, then up to the austenitizing temperature and soak, controlling the difference between thick and thin sections. Cooling is the fork: backfill high-pressure nitrogen and run the fan for gas quenching, or transfer under protective atmosphere into oil for oil quenching; temper in good time after quenching and let parts drop to the 100–150 ℃ order before touching air (indicative), otherwise even a bright face will tint.

The gas-versus-oil choice is, at bottom, "cooling-rate ceiling" against "cleanliness and distortion". Gas quenching tunes rate through pressure and flow, has no oil's vapor-blanket stage, cools more evenly and needs no washing, usually with less distortion; but its ceiling is usually below oil's, and steels without enough hardenability or large sections will not harden through — short hardness, non-martensitic cores. Oil-quench vacuum furnaces cool faster and cover more steels and bigger parts, at the price of oil vapor contaminating the chamber, parts needing washing, oil needing upkeep, plus higher fire and environmental risk. The selection rule is the intersection of "steel hardenability × largest section × distortion requirement": die steels and high-alloy steels prefer gas quenching, steels of ordinary hardenability or large sections stay on oil-quench vacuum furnaces, and if neither fits, go back to the conventional quenching route.

#### Acceptance criteria and equipment upkeep
Vacuum parts are accepted on surface condition in addition to hardness, distortion and metallography: visually for luster and color difference, metallographically for decarburized and element-depleted layers, hardness taken straight on the surface without grinding (grind deeper and retest only if the surface looks off); distortion judged against the drawing's grinding allowance. The quality evidence is a set of curves: vacuum level, temperature and gas-quench pressure records plus gas-supply batch and furnace number — that is what makes a problem traceable.

Three things on the equipment side decide whether good work comes out steadily: vacuum-system sealing (door seals, electrodes, view ports; pressure-rise rate measured periodically, with acceptance per the equipment specification — the industry has no single published value), water cooling and heating elements (a leak tints parts and hurts the pump), and gas supply and oil (nitrogen purity and dew point; oil quality and water content in oil-quench furnaces). Upkeep is the second layer of a vacuum furnace's "dearness": a plant that can buy one but not keep it will still fail to produce steady bright work.

#### Boundary statement
This card covers the vacuum heat-treatment route only: in-furnace environment, heat transfer, parameter windows, defects and acceptance, equipment upkeep. The transformation and cooling media of quenching belong to [[quenching]], tempering to [[tempering]], quench-and-temper to [[quench-and-temper]], carburizing (including vacuum carburizing) to [[carburizing]], nitriding to [[nitriding]], cryogenics to [[cryogenic-treatment]], stress-relief annealing to [[stress-relief-annealing]], solution treatment and aging to [[solution-treatment]] and [[age-hardening]], induction and laser local hardening to [[induction-hardening]] and [[laser-hardening]], hot isostatic pressing to [[hot-isostatic-pressing]], vacuum brazing to [[brazing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Vacuum heat treatment: the workpiece heats in an evacuated chamber, then transfers to the gas-quench cell for high-pressure gas cooling — no oxidation or decarburization throughout">
  <rect x="60" y="56" width="200" height="120" rx="8" fill="none" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="7 5"/>
  <rect x="84" y="84" width="120" height="66" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="100" y="100" width="60" height="34" fill="var(--orange)" opacity="0.55"/>
  <g stroke="var(--orange)" stroke-width="1.6" fill="none" opacity="0.8">
    <path d="M100 88 h60 M100 140 h60"/>
  </g>
  <rect x="272" y="76" width="88" height="90" rx="8" fill="none" stroke="var(--brand)" stroke-width="1.6"/>
  <g stroke="var(--brand)" stroke-width="1.8" fill="none">
    <path d="M296 96 q10 10 20 0 M296 116 q10 10 20 0 M296 136 q10 10 20 0"/>
  </g>
  <path d="M284 120 h-24" stroke="var(--brand)" stroke-width="2" stroke-dasharray="4 4"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="66" y="46">Vacuum chamber (negative)</text>
    <text font-size="12" x="276" y="66">Gas quench cell</text>
    <text font-size="12" x="102" y="182">Workpiece · bright</text>
    <text font-size="12" x="4" y="221.4">No decarb = less grinding, fewer steps: the die-steel ledger</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="288" y1="58" x2="300" y2="70"/>
    <line x1="264" y1="118" x2="282" y2="118"/>
  </g>
</svg>
```

### 一句话
Heating and quenching run in a negative-pressure furnace — no oxide, no decarb, bright surfaces: die steel's quality ceiling.

### 使用场景
**什么时候用**
- Die steel quenching (die-casting and injection dies — high-end standard)
- Aerospace titanium and high-strength steel, contamination-free
- Precision quenching wanting no or light grinding
- Stainless bright annealing
- Hardenability-rich high-alloy steels via high-pressure gas quenching (less distortion, no washing)

**什么时候不用**
- Volume ordinary parts — conventional furnaces are far cheaper
- Poor-hardenability large parts (gas quench cannot harden through; oil-quench vacuum furnaces are size-limited)
- Budget-sensitive parts that will be ground anyway
- Very large parts beyond the furnace or cooling capacity
- Steels that only harden through at water-quench cooling rates

### 主线位置
当前: 1
标题: Vacuum heat treatment flow
说明: Evacuate — radiant heat — gas/oil quench

1. Clean and load —— workpieces clean (vacuum furnaces hate dirt), sensibly placed
2. Evacuate and ramp —— negative pressure, staged heat-up (radiation is slow)
3. Soak —— through-heated, transformation complete
4. Gas/oil quench —— high-pressure nitrogen loop or into oil
5. Out and inspect —— surface condition, hardness, distortion

### 容易混淆
- vs **Conventional Furnace Quenching**：the atmosphere — vacuum has no oxide or decarb (bright, grind-free); conventional carries a decarburized skin (grind it); "dear because the surface IS the quality". The difference is surface state and whole-chain cost.
- vs **Protective Atmosphere Furnace**：negative pressure vs gas fill — protective furnaces fill inert/controlled gas (also oxidation-proof, cheaper); vacuum evacuates (more thorough + controllable gas-quench cooling); protective is the mid tier, vacuum the high tier. The difference is atmosphere-control depth and cost.
- vs **Salt Bath Quenching**：vacuum vs salt — salt heats fast with low distortion (the classic martempering medium) but salt cleanup is a nuisance; vacuum is clean but slow; "salt for speed, vacuum for cleanliness". The difference is medium and cleanliness.
- vs **Cryogenic Treatment**：environment vs step — vacuum governs "no oxidation while heating and cooling"; cryogenics follows quenching, going below zero to deal with retained austenite; a vacuum line can host a cryogenic unit, but the purpose differs. The difference is the problem solved.
- vs **Vacuum Coating**：structure vs added layer — vacuum heat treatment changes internal structure, not composition; coating adds a layer on the surface. The difference is adding a layer versus changing structure.

### 选择题
High-end die-casting die steels quench in vacuum furnaces rather than conventional ones. How does the whole-chain ledger work?
- A. Vacuum heat treatment fees are lower
- B. Die steel is dear and gets finish-machined after — vacuum quenching decarburizes nothing (no decarb-layer grinding or material loss), distorts little (no straightening), and the surface is usable directly; the whole chain does not lose
- C. Vacuum cycles are shorter
- D. Conventional furnaces cannot harden it
答案: B
解析: Vacuum's value is "the surface IS the quality" — zero decarb and scale directly save downstream grinding hours and material loss, a ledger that catches up the equipment premium on dear materials; vacuum's radiant heating runs longer (C backwards), and conventional furnaces harden perfectly well (D wrong).

### 接下来学什么
- [[quenching]] —— the conventional quenching contrast
- [[work-hardening]] —— the heat-treatment family's closing entry: work hardening
- [[tempering]] —— vacuum quenching still needs tempering afterwards
- [[carburizing]] —— vacuum carburizing: the same furnace's other process
- [[cryogenic-treatment]] —— post-quench cryogenics: the neighboring step
