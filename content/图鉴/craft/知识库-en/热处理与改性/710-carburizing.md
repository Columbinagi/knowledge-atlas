## 710. Carburizing

- id: `carburizing`
- 主题: `t7`

### 你可能会说

> A wear-proof flank and a shock-proof root — carburize and quench, the full set.

### 是什么
Carburizing lets low-carbon steel absorb carbon at its surface in a carburizing medium, then quench and low-temper — the classic "hard outside, tough inside" recipe: a wear-resistant hard shell at the surface, a tough shock-resistant core.

Two causal steps: heat drives carbon into the surface layer (a composition change), then quenching turns that carbon-rich layer into hard martensite (a structure change). Carbon sits only in the surface and falls off with depth — the "composition gradient" is what sets it apart from through-hardening and induction hardening.

### 别名
Carburize-and-quench、Surface carburizing、Gas/pack/vacuum carburizing (by medium)、Carbonitriding (a near relative that adds nitrogen; a common variant for thin cases and small parts)

### 正文分点
#### Principle
Low-carbon steel is heated into the austenite range in a carburizing atmosphere; carbon atoms enter the surface and diffuse inward to form a "case" — a gradient from a high-carbon surface to a low-carbon core. Quenching follows: the high-carbon case forms hard martensite (HRC 58+), while the low-carbon core stays tough. "Change the surface composition first, then quench" is the essential difference from ordinary quenching; "case depth" and "surface carbon content" are the two core parameters.

Why the austenite range: carbon dissolves readily in austenite and hardly at all in ferrite, and high temperature gets carbon moving — the two conditions together pin the temperature at the 900 °C order; hotter is faster but coarsens the grains, so performance pays for speed.

The atmosphere's carbon-supplying power is measured as "carbon potential" (the surface carbon content in equilibrium with the atmosphere). High potential gives a steep gradient and easy carbides; low potential hardly penetrates. Gas carburizing infers carbon potential from an oxygen probe or infrared CO/CO2 measurement and closes the loop on enriching gas and air — the first control parameter of the process.

Quenching is the second transformation: the high-carbon case transforms at a lower temperature and has a larger specific volume, so it expands first; the core contracts afterwards. The two constrain each other and leave residual compressive stress in the case — the second reason carburized parts last in fatigue, the first being hardness.

#### What it makes
Heavy-load flanks and shafts: automotive transmission gears (flank pitting resistance + root bending shock — carburizing is the standard answer), camshafts, bearing rings, heavy chain pins. "Hard shell + tough core" uses the "composition gradient" to resolve "wear resistance + shock resistance" — no single material can. Case depth is designed to contact load (typically tenths of a millimeter up to two), distortion is greater than induction (through heating), so gears leave grinding stock and are ground after carburizing.

Case depth is designed by load, not deeper the better: the gear industry often estimates effective case as some 0.15–0.2 of the module (industry convention, subject to the design file) — too shallow and the shell cannot carry contact stress and crushes; too deep and the tough core shrinks as a share, hurting root bending.

#### Carburizing vs induction hardening
Both deliver "hard outside, tough inside" by different mechanisms: induction hardening changes no composition (rapid surface heating and quenching, suited to medium-carbon steel); carburizing changes composition (low-carbon steel carburized, a deeper and more controllable hardened case, higher contact fatigue). "Loaded gears carburize, shafts induction" is the trade division: flanks at high contact stress want high hardness and high residual compression; journals wear quickly and cheaply by induction. Read the "composition changed or not" line and the classification of surface hardening becomes clear.

One level deeper: the residual stresses come from different sources. Carburizing's compression comes from the phase-change sequence set up by the composition gradient; depth and gradient follow the design, so the contact-fatigue benefit is the most reliable. Induction's compression comes from a rapid surface transformation; depth is set by current frequency, the transition zone is narrow, and shape and frequency matter. Sizing asks: which steel, is the hardened zone local or through, how deep.

#### Why low-carbon steel (material selection)
Carburizing steels sit around 0.15–0.25% carbon: low carbon keeps the core unhardened and tough and leaves room for the carbon gradient; any higher and core toughness drops, the gradient narrows, and "hard outside, tough inside" loses its meaning.

Core hardness is not "the softer the better": too soft and the shell lacks support, so contact stress crushes the case (spalling); too hard and toughness suffers, hurting root shock resistance. Core hardness is typically designed in the 30–45 HRC order (subject to the design file), secured by steel grade and hardenability.

Common grades: 20CrMnTi is the workhorse carburizing steel for Chinese automotive gears; 20CrMo and 20CrNiMo serve smaller modules and higher demands; 18CrNiMo7-6 goes to wind and heavy-load gears; the US side often uses the 8620 family. Long high-temperature carburizing also wants fine inherent grain size (aluminum-, niobium-, titanium-microalloyed fine-grain steels), otherwise grains coarsen after hours at 930 °C and impact toughness drops faster than hardness rises.

#### Atmosphere and furnace choice
Gas carburizing is mainstream: endothermic atmosphere (natural gas or propane reacted with air in a generator) or nitrogen-based atmosphere (nitrogen plus methanol drip) circulates in sealed box or continuous furnaces with closed-loop carbon-potential control — suited to high-volume automotive parts. Atmosphere uniformity matters as much as furnace temperature uniformity: part spacing and gas flow paths decide the case-depth spread within a batch.

Vacuum (low-pressure) carburizing is the other line: pulsed acetylene or a similar source into a low-pressure chamber, alternating boost and diffuse; temperatures can reach the 950–1050 °C order, fast, clean, no internal oxidation, usually quenched by high-pressure gas (nitrogen or helium, ten to twenty bar order). The price is expensive equipment and a narrow window. Pack carburizing and salt-bath carburizing survive for single pieces and repair work: pack is slow, salt baths raise cyanide-disposal issues.

#### Process window: temperature, carbon potential and time
Typical gas carburizing runs at 900–930 °C with a two-stage carbon potential: the boost stage raises surface carbon, the diffuse stage lets it fall back and flattens the gradient — less prone to network carbides and excess retained austenite than a high potential throughout. Final surface carbon is usually held at the 0.7–0.9% order (subject to the specification); too high precipitates carbides, too low leaves hardness short.

Time follows case depth and is exponentially affected by temperature: depth grows with the square root (roughly x ≈ 2√(Dt)), so doubling depth takes about four times as long; a little more temperature shortens the time noticeably — which is how vacuum carburizing buys cycle time with higher temperature. Loading is part of the window too: part spacing, basket permeability, masked zones (threads, splines coated with stop-off or copper-plated) and coupon positions all go into the process sheet.

#### Quenching, tempering and the process chain
Quench route follows distortion and structure needs: after carburizing, cool to the 830–860 °C order and quench direct — fast cycle, a little more distortion; reheat quenching refines grains but adds one more heating distortion; gears often press-quench, holding the faces flat with dies during quenching. The core must harden, and oil quenching remains the most common choice; insufficient cooling speed leaves ferrite and pearlite in the core and hardness short.

Low-temperature tempering follows at 150–200 °C for several hours: relieving quench stress and partly transforming retained austenite, with hardness essentially unchanged. Too much retained austenite brings dimensional instability and grinding cracks. Upstream, normalizing or isothermal normalizing evens out blank hardness and structure — poor pre-heat-treatment lets distortion and scatter grow downstream; downstream come shot peening (restoring root compression), gear grinding and inspection.

Grinding stock is the buffer between distortion and accuracy: distortion is large, gears are usually ground, and stock follows distortion and accuracy grade (typically a few tenths of a millimeter, subject to the process sheet); final-size parts with no stock make carburizing a risky route.

#### Typical defects
Case too shallow or too deep: diffusion time mismatch; surface carbon runaway: too high forms network carbides (brittle), too low lacks hardness; core hardness out of spec: steel hardenability selection; distortion out of tolerance: loading and quench medium; dark structure (internal oxidation): atmosphere oxygen potential (a case-top defect hurting contact fatigue). Acceptance is the four-pack "case depth + surface hardness + core hardness + metallography" — one of the most inspected processes in heat treatment.

Internal oxidation (dark structure) deserves its own note: oxygen and moisture in the furnace gas travel down grain boundaries and oxidize the alloying elements beside them, so that thin layer cannot form martensite on quenching — the metallography goes dark, hardness drops, contact fatigue life falls clearly. Gas carburizing can hardly avoid it entirely; press down the oxygen potential, shorten the high-temperature stage, or switch to vacuum carburizing.

Beyond the four-pack comes distortion: depth by metallography or hardness traverse on the furnace coupon (effective case often bounded by 550 HV, an industry convention); metallography reads martensite fineness, retained austenite, carbide morphology and internal-oxidation depth; surface hardness commonly runs in the 58–62 HRC order (subject to the specification). Any item out of spec sends the batch back for recheck — heat-treatment records that cannot be traced cannot be fixed.

#### Boundary statement
This card covers only the mechanism, material selection, window, defects and acceptance of carburizing (gas, vacuum, pack, salt bath). Quenching and tempering transformations belong to [[quenching]] and [[tempering]]; quench-and-temper to [[quench-and-temper]]; induction hardening to [[induction-hardening]]; nitriding to [[nitriding]]; cryogenic treatment, shot peening, gear grinding, metallography and hardness testing to [[cryogenic-treatment]], [[shot-peening]], [[gear-grinding]], [[metallographic-analysis]] and [[hardness-testing]]; pre-heat-treatment to [[normalizing]]; vacuum furnaces to [[vacuum-heat-treatment]]. Carbonitriding appears only as a comparison, not as its own process window.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Carburizing: the low-carbon steel part absorbs carbon at the surface in a carburizing atmosphere, diffusing into a gradient case; after quenching the shell is hard and the core stays tough">
  <rect x="110" y="70" width="180" height="100" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/>
  <rect x="110" y="70" width="180" height="100" rx="8" fill="none" stroke="var(--orange)" stroke-width="10" opacity="0.5"/>
  <rect x="110" y="70" width="180" height="100" rx="8" fill="none" stroke="var(--orange)" stroke-width="4" opacity="0.85"/>
  <g fill="var(--orange)" opacity="0.7">
    <circle cx="150" cy="88" r="1.8"/><circle cx="200" cy="84" r="1.8"/><circle cx="250" cy="90" r="1.8"/>
  </g>
  <g stroke="var(--orange)" stroke-width="1.6" fill="none" stroke-dasharray="4 4">
    <path d="M96 44 Q140 60 148 84 M304 44 Q260 60 252 84"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="84" y="32">Carburizing gas (active C)</text>
    <text font-size="12" x="146" y="126">Core low-C · tough</text>
    <text font-size="12" x="122" y="196">Surface shell · hard</text>
    <text font-size="12" x="30.4" y="221.4">Composition first, then quench: the gradient resolves it</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="112" y1="38" x2="140" y2="66"/>
    <line x1="290" y1="38" x2="262" y2="66"/>
  </g>
</svg>
```

### 一句话
"Hard shell + tough core + compression", all in one — low-carbon steel absorbs carbon then quench; hard-out/tough-in comes from the composition gradient; case depth follows load, deeper is not better.

### 使用场景
**什么时候用**
- Heavy gears, cams, bearings (contact fatigue + wear + shock)
- Low-carbon structural parts wanting a tough core and a hard surface
- When deep (millimeter-class) case depth is required
- High-volume carburizing lines for transmission and differential gears
- Parts with high root bending-fatigue demands (carburizing plus shot-peen compression)

**什么时候不用**
- Local journal wear — induction is faster and cheaper
- Small thin parts — distortion and cost do not pay
- Medium-carbon parts — carburizing wants low-carbon steel, a different material system
- Precision parts needing only a thin wear layer with minimal distortion — nitriding fits better
- Final-size parts with no grinding stock — carburizing distortion has no fallback

### 主线位置
当前: 1
标题: Carburizing flow
说明: Change composition — quench — temper; three steps to hard-out/tough-in

1. Clean and load —— mask the no-carburize zones, wash and load
2. Carburize and diffuse —— soak in the atmosphere, carbon into the case
3. Quench —— direct or reheat quench
4. Low temper —— release stress, keep hardness
5. Grind and inspect —— grind off distortion, check depth and hardness

### 容易混淆
- vs **Ordinary Quenching**：composition vs structure — carburizing loads the surface with carbon then quenches (low-carbon steel keeps a tough core); ordinary quenching changes no carbon (medium-carbon steel hardened through); "quench swaps structure, carburizing swaps composition + structure". The difference is the object treated and carbon content.
- vs **Induction Hardening**：diffusion case vs induction case — the carburized case is deep and controllable (loaded flanks); the induction case is set by frequency (journals, fast and cheap); "gears carburize, journals induce" is the trade split. The difference is mechanism and depth control.
- vs **Nitriding**：hot vs cold — carburizing quenches (more distortion, deeper case); nitriding stays low-temperature with no quench (minimal distortion, thinner but harder and more corrosion-proof); "deep and shock-proof carburize, low-distortion nitride". The difference is temperature, distortion and depth.
- vs **Carbonitriding**：carburizing plus nitrogen vs pure carburizing — carbonitriding runs cooler, thinner (0.1–0.3 mm order), distorts less, and wears and galls better, suiting small thin-wall parts; carburizing goes deeper, carries higher load and can be ground. "Deep heavy load goes carburizing, thin low-distortion goes carbonitriding". The difference is medium, temperature and case depth.

### 选择题
Why do automotive transmission gears almost always carburize rather than induction harden — the decisive technical reason?
- A. Carburizing is cheaper
- B. The flank takes extreme contact stress (pitting) and the root takes bending shock — carburizing's deep hard case + residual compression + tough core is the most effective answer to "contact fatigue + bending shock" combined
- C. Carburizing distorts least
- D. Carburizing needs no gear grinding
答案: B
解析: The gear's failure pair (flank pitting + root tooth break) demands the trio "hard shell + tough core + compression", and carburizing is the only conventional route satisfying all; carburizing distorts more and needs grinding (C, D wrong), and costs more than induction (A wrong).

### 接下来学什么
- [[nitriding]] —— the low-temperature low-distortion contrast: nitriding
- [[induction-hardening]] —— surface hardening without composition change: induction
- [[quenching]] —— the transformation basis after carburizing: quenching
- [[tempering]] —— what the low-temperature temper after carburizing does
- [[metallographic-analysis]] —— how case depth and metallography are checked
