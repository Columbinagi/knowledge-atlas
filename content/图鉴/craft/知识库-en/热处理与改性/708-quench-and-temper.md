## 708. Quenching and High Temperature Tempering

- id: `quench-and-temper`
- 主题: `t7`

### 你可能会说

> A shaft needs strength and toughness together — Q&T is the set answer.

### 是什么
Quench and temper (Q&T) is the two-step combination of quenching plus high-temperature tempering — it gives steel a sorbitic structure with "strength and toughness together", the standard answer for mechanical structural parts (shafts, gears, connecting rods). It trades the hardness quenching delivers against the toughness tempering delivers: Q&T hardness is moderate, yet it pulls the strength, ductility, impact toughness and fatigue strength that structural parts care most about onto one balanced line.

### 别名
Quench and high temper、QT treatment、Sorbitizing

### 正文分点
#### Principle
Quenching is step one: a hypoeutectoid steel is heated to roughly Ac3 plus 30–50 ℃, fully austenitized, then rapidly cooled; the cooling rate exceeds the critical rate, so carbon cannot precipitate and is "frozen" into the distorted lattice — yielding hard brittle martensite: carbon supersaturated, lattice heavily distorted, strength and hardness high, ductility and toughness poor, internal stress high.

High-temperature tempering is step two: heating to roughly 500–650 ℃ (below A1) and holding, martensite decomposes, carbon precipitates as fine carbides that coalesce and spheroidize, the ferrite matrix recovers and recrystallizes — yielding "tempered sorbite": fine carbide particles dispersed in an equiaxed ferrite matrix. Strength comes from fine-carbide dispersion strengthening and matrix load bearing; toughness comes from spheroidized carbides not piling stress concentration at lamella ends the way lamellar pearlite does, so cracks are less likely to initiate along interfaces; internal stress is relaxed at the same time.

One naming trap: the "sorbite" of normalizing is fine lamellar pearlite, while Q&T's "tempered sorbite" is granular carbides in ferrite — same name, different morphology and origin, so do not mix them up in metallographic reading (see [[metallographic-analysis]]).

#### What it makes
Final heat treatment of mechanical structural parts: shafts (the strength-toughness balance of load-carrying shafts), gear blanks (Q&T before gear cutting; surface hardening or carburizing if higher hardness is needed), connecting-rod bolts (high-strength bolts' standard treatment), pressure-vessel flanges. Character: well-balanced mechanicals (tensile, yield, impact, fatigue all even), uniform structure (good cross-section consistency). Q&T hardness usually runs the low-twenties to low-forties HRC — "not too hard but very tough", the structural part's character band.

In new energy vehicles, typical landing points are drive-motor shafts (core toughness, with surface hardening also needed at splines and bearing seats), axle and gear-blank parts on non-carburizing routes in reducers, structural parts of suspension and steering systems, and high-strength bolts. Typical range about HB 220–320 (typical magnitude).

#### Why structural parts all go Q&T
Structural parts fail by "fatigue + impact overload", not wear: what they want is not extreme hardness but "tough, never brittle". Q&T sorbite's impact toughness far exceeds normalized structure (a tier more toughness at equal strength) — "strength up without toughness dropping" is Q&T's value — the maximum product of strength and toughness. The chain "rough machine → Q&T → finish machine" is standard design — Q&T after roughing (removing stock so it hardens through evenly), finishing sets size.

From the failure chain: fatigue cracks initiate mostly at stress raisers — keyways, section transitions, notches; whether the local material can yield plastically decides whether a crack grows slowly or the part snaps. Sorbite's spheroidized carbides and fine ferrite grains are notch-insensitive, absorbing energy through plastic deformation under overload; normalized lamellar pearlite at equal strength has worse notch sensitivity and a higher ductile-brittle transition temperature.

#### Choosing the Q&T steel
The carbon mass fraction of Q&T steels usually falls around 0.3%–0.5% (indicative): too little carbon and it will not harden, strength stays low; too much and quench-cracking tendency rises while toughness cannot be bought back. Alloying elements each do a job: Mn, Cr, Mo raise hardenability so larger sections harden to the core; Cr, Mo, V raise temper resistance so the structure does not keep softening at service temperature; Mo also suppresses high-temperature temper embrittlement; Ni improves toughness.

First criterion: "will this section harden through?" Plain carbon steels like 45 steel have limited hardenability — stable only with water quenching at small-to-medium sections; go bigger and ferrite precipitates in the core, so core strength and impact drop after Q&T. Alloy Q&T steels like 40Cr and 42CrMo reach a larger critical diameter with oil quenching. Second criterion: service temperature — it must stay clearly below the tempering temperature with a safety margin; parts needing dimensional stability should pick steels with good temper resistance. Look up critical diameter and hardenability bands in steel handbooks and end-quench curves (certificates govern).

#### Process parameter window
Heating: for hypoeutectoid Q&T steels take the austenitizing temperature as roughly Ac3 plus 30–50 ℃; furnace uniformity, load and holding time decide whether the part is "soaked through". Estimate holding by effective thickness: a box furnace runs about 1–2 minutes per millimetre, a salt bath faster (empirical magnitude, indicative); dense loads or alloy steels take longer; underheating leaves austenitization incomplete, and neither hardness nor toughness meets spec.

Cooling: pick the medium by steel and section — water is the harshest, with high distortion and cracking risk; oil is milder, right for alloy steels; slender parts that must control distortion go through martempering or austempering (see [[martempering]], [[isothermal-quenching]]). Agitation is mandatory: without it a stable vapour blanket forms, cooling is uneven, and the same part comes out with soft spots.

Tempering: high-temperature tempering generally falls around 500–650 ℃; pick the temperature from that steel's tempering-temperature–hardness curve, never copy another steel's; give holding time by section (commonly 1–2 hours or more, longer for big parts) and temper only when the core has reached temperature. The post-temper cooling must be specified: alloy Q&T steels containing Mn, Cr or Ni slowly cooled through 450–650 ℃ suffer type-II temper embrittlement (impact toughness drops abnormally), so these steels are water- or oil-quenched after tempering; fast cooling introduces new thermal stress, so crack-sensitive large parts trade embrittlement avoidance against lower stress. The 250–400 ℃ type-I temper embrittlement range is not crossed by Q&T; medium-temperature-tempered spring parts must avoid it (see [[tempering]]).

#### Upstream and downstream: process chain and combined processes
The standard process chain is "forge or bar stock → normalize or anneal (preparatory treatment: refine grains, relieve stress, improve machinability) → rough machine → Q&T → semi-finish and finish machine → surface hardening (as needed) → grind → inspect". Q&T sits after roughing: stock removal leaves a uniform section that hardens evenly; Q&T hardness is moderate (too hard and it will not cut, too soft and it smears); finishing removes decarburized skin and distortion together.

Combined processes are where Q&T's value multiplies: Q&T + induction hardening — core toughness from Q&T, surface hardness and fatigue strength from induction hardening (see [[induction-hardening]]); Q&T + nitriding — nitriding-steel parts must be Q&T'd before nitriding so a strong, tough core backs the thin hard case and prevents spalling (see [[nitriding]]). The carburizing route usually does not stack Q&T: carburizing uses low-carbon steel and gets a hard case and tough core by quenching after carburizing (see [[carburizing]]).

#### Recognizing typical defects
Strength short: insufficient hardenability (large sections never harden through, soft core) — pick steel by hardenability band or change the quench medium; abnormally low toughness: temper embrittlement (dodge the range or fast cool); distortion out of tolerance: heavy quench distortion (leave grinding stock, straighten, press quench); decarburized skin: unprotected heating (removed by grinding). Q&T acceptance: "hardness + mechanicals (tensile/impact) + metallography (sorbite rating)"; mechanical test bars are standard sampling.

Troubleshoot by "whole or local, surface or core" first: hardness low overall with normal metallography usually means tempering too hot or held too long; hardness high overall with low impact usually means under- or unevenly tempered; low surface with normal core is decarburization — grind it off and retest; normal surface with low core is insufficient hardenability or cooling, so change steel or medium. Coarse grains mean overheating; blocky ferrite means underheating or insufficient hardenability; banded structure is raw-material segregation that Q&T cannot remove and must be solved in metallurgy and forging.

Handle cracks and distortion separately: quench cracks initiate mostly at sharp corners, abrupt section changes and keyways, and magnetic-particle or penetrant testing finds them (see [[magnetic-particle-testing]], [[penetrant-testing]]); for distortion, first check how parts are racked and entered into the medium — slender parts enter vertically, rotate or are press-quenched — then straighten and stress-relieve after the fact (see [[straightening]]).

#### Acceptance and quality criteria
Acceptance follows a five-layer chain of evidence: "hardness — mechanicals — metallography — NDT — dimensions"; items and sampling locations follow the drawing and technical agreement. Hardness is the daily production gate: measure with the scale the drawing specifies, avoid the decarburized skin and edges, and add core readings on large sections — read the gradient, not a single point. Mechanical bars must share the same furnace and process as the parts (furnace test bars or part sampling) — tensile gives strength and ductility, impact gives toughness; these two are the source of design allowables, and hardness conversion is only a reference. Metallography checks sorbite rating, free ferrite, decarburization depth and grain size; NDT checks cracks and internal defects as required.

The most overlooked point is test-bar representativeness: bar section and furnace position differ from the part's, so cooling differs and strength and impact drift systematically; critical parts require same-section, same-position furnace bars. Batches that pass hardness but fail impact usually fall on temper embrittlement or coarse grains — go back to metallography and the tempering curve, do not just re-hit hardness.

#### Scope
Scope: this card covers only Q&T's combination logic, steel-selection criteria, process window, combined processes and acceptance criteria. Single-step quenching belongs to [[quenching]], tempering curves to [[tempering]], normalizing and annealing to [[normalizing]], [[annealing]], surface hardening to [[induction-hardening]], [[nitriding]], distortion correction to [[straightening]], and hardness, mechanical and metallographic testing to [[hardness-testing]], [[mechanical-testing]], [[metallographic-analysis]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Q&T cycle: the full two steps of quench and high-temperature temper — rapid cool to martensite, then up to the high-temper range and soak, yielding sorbite">
  <rect x="60" y="40" width="310" height="52" fill="var(--brand)" opacity="0.06"/>
  <line x1="60" y1="40" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="92" x2="370" y2="92" stroke="var(--red)" stroke-width="1" stroke-dasharray="5 4" opacity="0.7"/>
  <path d="M74 184 C92 116 104 80 122 76 L162 74 C182 116 194 156 206 178 L236 178 C246 148 258 132 272 130 L348 128" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="206" cy="178" r="4" fill="var(--orange)"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="46" y="32">Temp</text>
    <text font-size="12" x="352" y="208">Time</text>
    <text font-size="12" x="298" y="88">Transform line</text>
    <text font-size="12" x="88" y="64">Austenitize</text>
    <text font-size="12" x="120" y="152">Quench</text>
    <text font-size="12" x="286" y="118">High temper</text>
    <text font-size="12" x="37" y="221.4">Temper trades hardness for toughness — sorbite has both</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="128" y1="70" x2="132" y2="74"/>
    <line x1="298" y1="124" x2="286" y2="130"/>
  </g>
</svg>
```



### 一句话
Quench plus high-temperature temper equals sorbite — strength and toughness together, the structural part's set answer.

### 使用场景
**什么时候用**
- Load-carrying structures: shafts, gear blanks, connecting rods, high-strength bolts
- Parts balancing strength and toughness (fatigue and impact loads)
- Medium-carbon and medium-carbon alloy steels' final treatment
- Base pre-treatment before surface hardening: induction hardening, nitriding

**什么时候不用**
- Wear-dominated parts — Q&T hardness is short (surface harden or carburize)
- Large sections in low-hardenability steel — never hardens through; normalize or change steel
- Pre-treatment wanting only soft machining — normalizing or annealing is cheaper

### 主线位置
当前: 1
标题: Q&T flow
说明: Quench + high temper; two steps set the combined properties

1. Rough with stock —— cut the allowance first (near final size)
2. Quench —— austenitize, rapid cool to martensite
3. High temper —— below the transformation point, temper to sorbite
4. Straighten —— slender parts' quench distortion corrected
5. Inspect —— hardness, mechanical bars and metallography

### 容易混淆
- vs **Normalizing**：final vs preparatory — normalizing yields pearlite-class structure (mid properties, cheap); Q&T yields sorbite (a tier better, a tier dearer); criticals go Q&T, ordinary parts normalize. The difference is structure and performance tier.
- vs **Quenching**：combo vs single step — Q&T = quench + high temper (properties finalized); quenching is only step one (hard brittle intermediate); "Q&T is the result, quenching the means". The difference is process completeness.
- vs **Age Hardening**：steel's toughness route vs nonferrous's strengthening route — Q&T relies on martensite decomposition (temper drops hardness, raises toughness); aging relies on precipitation (raises hardness); each material system's own strengthening logic. The difference is material and mechanism.
- vs **Austempering**：two-step quench and temper vs one-step isothermal hold — Q&T quenches to martensite then high-tempers it (tempered sorbite); austempering holds isothermally in the bainite range and gets bainite directly; austempering distorts slender parts less but is limited by hardenability and section; Q&T is more general with a wider adjustable property range. The difference is transformation path and the part shape it suits.

### 选择题
A connecting-rod bolt demands "high strength and never brittle". Why is Q&T the standard answer?
- A. Q&T gives the highest hardness
- B. High-temperature-tempered sorbite keeps strength while raising impact toughness to its peak — "the maximum product of strength and toughness", exactly what fatigue- and impact-loaded structural parts need
- C. Q&T creates no internal stress
- D. Q&T makes bolts easier to tighten
答案: B
解析: Fastener failure guards against brittle fracture and fatigue — Q&T sorbite's "strength without losing toughness" hits the need; Q&T hardness is moderate, not highest (A backwards), quench stresses are released by tempering but the process still manages them (C), and assembly has nothing to do with it (D).

### 接下来学什么
- [[carburizing]] —— pushing the surface further: carburizing
- [[tempering]] —— the combo's second move: tempering
- [[straightening]] —— step four expanded: straightening
- [[quenching]] —— the combo's first move: quenching
- [[nitriding]] —— surface hardening that rides on Q&T: nitriding
