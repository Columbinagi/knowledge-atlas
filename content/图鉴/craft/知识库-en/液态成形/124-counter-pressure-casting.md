## 124. Counter-Pressure Casting

- id: `counter-pressure-casting`
- 主题: `t1`

### 你可能会说

> Aerospace magnesium and aluminum parts demand top-density — counter-pressure casting serves.

### 是什么
Counter-pressure casting first pressurizes crucible and mold equally inside one pressure vessel, then creates a pressure difference between the two ends: melt fills bottom-up driven by the difference and solidifies under pressure throughout — low-pressure casting's "pressurized upgrade", the ceiling of filling calmness and density. Broken into motions, there are two: an "equal-pressure start" — crucible and mold share one high-pressure environment, both ends at the same pressure before filling, so the melt surface stays still; and "difference-driven filling" — the pressure difference between the ends pushes melt into the cavity rather than one side being pressurized alone. It is a member of the counter-gravity casting family, originating in Bulgaria in the 1960s and entering industrial use in China in the late 1970s (public-literature account).

### 别名
Back-pressure casting、Differential pressure casting、Differential pressure method casting

### 正文分点
#### Principle
Crucible and mold sit inside one pressure vessel: first both ends are charged to the same pressure (a high-pressure environment), then the crucible side is slowly raised (or the mold side slowly vented) to create the difference — melt is pushed from the crucible bottom up the riser tube into the cavity. The difference sets the fill speed (a small difference fills calmly); after filling, pressure holding begins: the cavity solidifies under high pressure, pores are pressed shut and feeding compacted, held until solidification ends before venting. The "high-pressure environment" is its soul — gas evolution from the melt is suppressed by ambient pressure, the root of density beyond atmospheric casting.

The physical threshold for the difference is the static head of the melt column: with aluminum at about 2.4 g/cm³, every 100 mm of lift needs roughly 2.4 kPa, so a 300–500 mm lift corresponds to a 7–12 kPa base, and the filling difference typically stays within tens of kPa (typical order, indicative). A small difference lifts the surface slowly and calmly; a sudden larger difference rolls the stream and folds cavity gas and surface oxide into the casting — so the filling phase uses a low, slow rise, and the difference is raised only after the cavity is full.

Pressure holding is the second motion: once the difference is raised, the feeding path of riser tube—gate—hot spot stays under pressure, feeding melt into the shrinkage as the casting contracts; the outer wall is also pressed by high-pressure gas, leaving shrinkage pores no room to open up. Holding must last until the gate section solidifies before venting: vent too early and the feeding path breaks first; too late and the gate freezes shut, making ejection hard.

#### Why the density is higher
Two mechanisms stack. The first is gas: hydrogen solubility in aluminum drops sharply on solidification, and the hydrogen that comes out must grow bubbles whose internal pressure has to exceed ambient pressure and surface tension; ambient pressure is about 0.1 MPa while the vessel sits at the 0.4–0.6 MPa level, so nucleation and growth are both harder. The vessel uses dry compressed gas with a low hydrogen partial pressure, and the ambient pressure is above the melt's hydrogen partial pressure, so hydrogen stays in the melt rather than escaping into gas (a patent description makes this a process point; indicative). The second is feeding: the holding difference gives the feeding flow more drive, pressing shrinkage shut.

One easy assumption to clear up: high pressure does not mean fast cooling. An industrial comparative study (measurements on an automotive control-arm line) found heat transfer under standard vessel pressure and under low vessel pressure not markedly different — the density gain comes from suppressing bubbles and pressing feeding, not from faster cooling.

#### What it makes
Aerospace magnesium and aluminum structural parts (housings, gearboxes), thin-wall complex parts demanding top density, castings needing heat treatment — porosity and shrinkage are suppressed jointly by ambient pressure and pressure holding, leaving castings weldable and heat-treatable. Medium and large parts in series dominate: the tooling (pressure vessel and seals) is heavy, so small batches do not pay. Acceptance talks in density and radiography.

Mold choice is wider than it seems: permanent molds, sand molds, investment shells and plaster molds all go into the vessel, chosen by part shape and precision; part size is limited by the vessel bore (no public unified ceiling). Typical parts range from aerospace gearboxes and housings to automotive subframes, control arms, wheels, motor housings and pressure shells; a single cycle including loading, filling, holding and venting is on the order of ten-plus minutes (indicative).

#### The essential difference from low-pressure casting
Low-pressure casting pressurizes one end in an atmospheric environment — only the filling phase is pressurized inside the cavity; counter-pressure equalizes both ends then releases a difference — the cavity stays in a high-pressure environment from filling through solidification. With the same filling difference and fill speed, counter-pressure's solidification conditions are one tier better. The equipment is one tier heavier too: pressure vessel, seals, dual-path gas control.

Three differences laid out. Pressure reference: low-pressure casting uses atmosphere as its reference and adds tens of kPa gauge at the melt surface; counter-pressure uses the vessel's 0.4–0.6 MPa level as reference and fills by the difference between the ends. Cavity environment: the low-pressure cavity vents to atmosphere and compressed gas builds back-pressure; the counter-pressure cavity shares the vessel pressure, so cavity gas can return to the vessel and venting is lighter. Mold loading: in counter-pressure the pressure across the mold wall is small, so sand and shell molds are easier to use; under low pressure the sand mold directly carries the melt pressure, demanding more strength and permeability.

#### The dividing line from vacuum counter-pressure (pressure-regulated) casting
Swap the filling environment for vacuum and you get vacuum counter-pressure casting (called pressure-regulated casting in China): mold and crucible are first evacuated (around -0.09 MPa, indicative), then positive pressure is applied at the melt surface, so melt fills a vacuum cavity with stronger filling capability, suited to large complex thin-wall aluminum and magnesium parts; filling then switches to positive-pressure feeding. The dividing line is the filling environment: ordinary counter-pressure has positive pressure at both ends and fills by the difference; vacuum counter-pressure is "vacuum filling + positive-pressure solidification". Chinese universities and aerospace companies have used it for thin-wall parts such as turboshaft engine gearboxes, at the cost of an extra vacuum system.

#### Equipment and key components
A counter-pressure machine usually has two vessels, upper and lower: the lower holds the heated crucible and riser tube, the upper holds the mold, an equalizing valve connects them, and outside sit the gas receiver, proportional valves, pressure transducers and a gas dryer. Before pouring, open the equalizing valve to bring both vessels to the same pressure, then close it and, following the curve, add gas to the lower vessel or vent the upper one to create the difference. The locking mechanism and seals carry the full difference; the vessel must be vented to zero with interlocks before opening; the equipment is a pressure vessel, so overpressure relief and periodic inspection are mandatory (per local regulatory requirements; this card does not expand on regulations).

#### Pressure curve and key parameters
Parameters are calibrated per part, never copied. Working vessel pressure is often at the 0.4–0.6 MPa level; the filling difference follows lift height and cavity resistance, commonly 0.01–0.05 MPa (typical order, indicative); the holding difference rises to the 0.1 MPa level (indicative). Temperature follows the usual counter-gravity window: aluminum melt 690–730 °C, permanent mold 300–450 °C (indicative), magnesium alloys set separately. The curve shape is the core: equalize — slow lift — calm filling — decelerate before full — pressurize and hold — vent. Lift too fast entraps gas; too slow oxidizes the surface and causes cold shuts at far ends; holding time is set by gate-section solidification, judged from mold temperature, curve inflection or experience.

#### Process window and how to use it
Set the solidification sequence first, then the pressure curve: insulate the gate and hot spots, chill the far thin walls, so the thermal gradient points to the gate and feeding has a direction. The melt side is as usual: degas and measure hydrogen, skim the surface, preheat and clean the riser tube, keep the coating thin and even; the vessel gas must be dry, since a high dew point means feeding moisture and hydrogen into the melt. Do radiography or CT sampling on first parts and after changeovers, and density and leak tests at batch frequency. Cycle time comes from shorter loading and holding management, not from a larger filling difference — that usually buys entrapped gas.

#### Materials and structure
Aluminum alloys are mainly Al-Si-Mg, with A356 (AlSi7Mg family) a common example (industry-typical, not the only one): good as-cast ductility, higher strength and hardness after T6; melting needs grain refinement, eutectic silicon modification and iron control, details outside this card. Magnesium alloys are mainly Mg-Al, common in aerospace thin-wall parts, with burn protection and inclusion control a separate craft. Solidification under pressure makes the structure denser with fewer pores, and thick sections gain the most ductility; but pressure does not change the phase constitution — solution and aging treatment still have to be done ([[solution-treatment]], [[age-hardening]]).

#### Typical defects
Shrinkage: holding pressure or time insufficient (density is its signature — seeing any means the parameters slipped). Entrapped gas: the fill difference jumped, folding surface gas into the stream (the fill curve must stay gentle). Cold shuts: difference too small, filling too slow, far ends freezing first. Mold sticking: holding pressure too high for too long. Judgment: density testing plus radiography; shrinkage gathers at thick-wall hot spots.

Match defects to parameters: uniform subsurface pinholes — check vessel gas dew point and melt hydrogen; porosity near the gate — check entrapped gas and coating gas; shrinkage at thick hot spots — check holding difference, holding time and whether the gate froze early; cold shuts at far thin walls — check mold temperature, filling difference and venting; mold sticking and tearing — check coating, excessive holding and draft angle; sheet-like oriented oxide inclusions — check surface oxide and filtration.

Verify per drawing and technical agreement: density by Archimedes method, internal defects by [[radiographic-testing]] and [[industrial-ct]], surface by [[penetrant-testing]], leak-tight parts with [[leak-testing]], structure and properties with [[metallographic-analysis]] and [[mechanical-testing]], dimensions with [[cmm-measurement]]; overview in [[ndt-overview]].

#### Boundary: what this card covers
This card covers the counter-pressure main line itself: principle, density, equipment, parameters and defects. Low-pressure casting belongs to [[low-pressure-casting]]; high-pressure die casting to [[high-pressure-die-casting]], squeeze casting to [[squeeze-casting]], gravity permanent-mold casting to [[permanent-mold-casting]]; sand casting and core making to [[sand-casting]] and [[core-making]], investment and plaster molds to [[investment-casting]] and [[plaster-mold-casting]]; vacuum counter-pressure is only touched on in the comparison above, and the nearest vacuum-route neighbor is [[vacuum-suction-casting]]; the NDT overview is [[ndt-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Counter-pressure casting: crucible and mold share one pressure vessel; after equalizing both ends, the crucible side is pressurized and melt fills calmly up the riser tube, solidifying under held pressure">
  <rect x="70" y="18" width="260" height="180" rx="8" fill="none" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="7 5"/>
  <rect x="140" y="44" width="120" height="42" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="186" y="56" width="28" height="20" fill="var(--orange)" opacity="0.85"/>
  <rect x="194" y="86" width="12" height="68" fill="var(--gray-4)" opacity="0.5"/>
  <rect x="196" y="120" width="8" height="34" fill="var(--orange)" opacity="0.85"/>
  <rect x="146" y="158" width="108" height="26" rx="3" fill="var(--gray-4)" opacity="0.4"/>
  <rect x="152" y="164" width="96" height="14" fill="var(--orange)" opacity="0.85"/>
  <path d="M118 192 V174 M112 180 l6 -6 6 6" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <path d="M214 150 V98 M208 104 l6 -6 6 6" fill="none" stroke="var(--brand)" stroke-width="1.8"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="80" y="36">Pressure vessel (equal ends)</text>
    <text font-size="12" x="268" y="60">Mold · cavity</text>
    <text font-size="12" x="268" y="76">Solid under pressure</text>
    <text font-size="12" x="268" y="126">Fills by the diff</text>
    <text font-size="12" x="268" y="176">Riser tube</text>
    <text font-size="12" x="80" y="192">Crucible side pressurized</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="266" y1="56" x2="262" y2="56"/>
    <line x1="266" y1="170" x2="208" y2="122"/>
    <line x1="144" y1="170" x2="150" y2="170"/>
  </g>
</svg>
```

### 一句话
Same vessel, equal pressure, then release a difference — calm filling, solidification under pressure throughout, one tier denser than low-pressure casting.

### 使用场景
**什么时候用**
- Aerospace magnesium and aluminum structural parts with top density demands
- Thin-wall complex castings needing subsequent heat treatment
- Medium-to-large batches (the tooling can amortize)
- Critical parts to be welded, leak-tested or fatigue-verified

**什么时候不用**
- Ordinary leak-tight parts — low-pressure casting suffices with simpler equipment
- Small batches and one-offs — vessel and seal tooling are too heavy
- Large thick ferrous parts — sand casting's territory
- Ultra-thin, very large parts — vacuum counter-pressure (pressure-regulated) casting fills better

### 主线位置
当前: 1
标题: Counter-pressure casting process flow
说明: Equalize — release a difference — fill — hold

1. Load and seal —— crucible and mold into the vessel, seals locked
2. Equalize —— both ends charged to the same pressure
3. Release a difference and fill —— crucible side slowly raised, melt lifts and fills
4. Hold pressure —— pores pressed shut under pressure until solid
5. Vent and take out —— vented, mold opened; density and NDT inspection

### 容易混淆
- vs **Low-pressure casting**：one end vs both — low-pressure pressurizes one end in an atmospheric environment (simpler equipment; only the filling phase is pressurized), counter-pressure equalizes both ends in one vessel then releases a difference (pressurized throughout, one tier denser); "ordinary leak-tight goes low-pressure, top density goes counter-pressure". The difference is the cavity's ambient pressure.
- vs **High-pressure die casting**：calm and slow vs violent and fast — counter-pressure fills calmly with no entrapped gas and heat-treats; die casting mass-produces thin-wall complex parts fast but carries porosity's birthmark; "heat treatment goes counter-pressure, cycle time goes die casting". The difference is filling mode and metallurgical quality.
- vs **Vacuum counter-pressure casting (pressure-regulated casting)**：positive-pressure filling vs vacuum filling — counter-pressure keeps positive pressure at both ends and fills by the difference; vacuum counter-pressure first evacuates the mold then adds positive pressure at the melt surface, with stronger filling capability and a better fit for large complex thin-wall parts. The difference is the filling environment and equipment complexity.
- vs **Squeeze casting**：difference-driven vs mechanically compacted — squeeze casting drives melt into the cavity with a punch and compacts it, reaching higher pressure and top density, but with less shape freedom and mostly simple thick parts; counter-pressure allows freer shapes at one tier lower density. The difference is the pressure source and part complexity.

### 选择题
What is the root reason counter-pressure casting is denser than low-pressure casting?
- A. It fills faster
- B. The cavity stays in a high-pressure environment throughout, with pressurized feeding during solidification — gas evolution and pores are suppressed
- C. The melt is hotter
- D. The gating system is simpler
答案: B
解析: Counter-pressure's signature is the pressurized environment — ambient high pressure suppresses gas evolution and pressure holding compacts the feeding channels (B); faster filling would entrap more gas (A); temperature and gating are not the density mechanism (C, D).

### 接下来学什么
- [[low-pressure-casting]] —— the atmospheric member of the same family: low-pressure casting
- [[squeeze-casting]] —— the mechanical-compaction contrast: squeeze casting
- [[high-pressure-die-casting]] —— the cycle-time and thin-wall contrast: high-pressure die casting
- [[ndt-overview]] —— how density is verified: NDT overview
