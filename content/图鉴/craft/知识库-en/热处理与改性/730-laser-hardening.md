## 730. Laser Hardening

- id: `laser-hardening`
- 主题: `t7`

### 你可能会说

> Only the die's cutting edge needs hardness — laser-scan it once round.

### 是什么
Laser hardening scans the workpiece's surface with a high-energy beam and lets the part's own substrate conduction quench the skin into martensite in an instant — the flexible way to harden irregular faces, local zones and distortion-sensitive parts.

It changes microstructure only, never composition: the ceiling on case hardness is set by the substrate's own carbon and alloy content. That is not carburizing or nitriding, which add elements to the skin, and not laser cladding, which adds material — the laser is merely a controllable heat source, and the real quench medium is the workpiece itself, with no water, no oil and no furnace.

### 别名
Laser transformation hardening、Laser surface quenching、Laser hardening、Laser heat treatment (umbrella term)

### 正文分点
#### Principle
The beam sweeps the surface at controlled power and speed; the skin under the spot heats above the austenitizing temperature in an instant — the heated zone is thin and the energy dense, so as the spot moves on the surrounding cold substrate conducts the heat away and the workpiece "quenches itself" (self-quenching), the surface turning to martensite. No quench medium and no furnace anywhere: whether it hardens is set purely by the laser path, and the part's bulk stays near ambient; the skin is usually blackened first so it absorbs the beam efficiently.

Start with how the energy gets in. Metals reflect infrared strongly, and the shorter the wavelength the better the absorption: a CO2 laser (10.6 µm) on bare steel absorbs only about a tenth, fibre and diode lasers (around 1 µm) about three or four tenths (typical magnitude); production laps on graphite coatings and blackening to lift absorption to eight or nine tenths. Absorption rises with temperature, so the same power gives a different heat input when the track starts than once it is running — which is exactly why power closed-loop control exists.

Then time and cooling. Heating rates run in the thousands to tens of thousands of degrees per second (typical magnitude), the transformation point is pushed up by tens of degrees (typical magnitude), and the surface must reach well above Ac3 — tens to over a hundred degrees above it (indicative) — to fully austenitize; the hold is only fractions of a second and the carbon diffusion distance only a few micrometres (estimated from diffusivity, indicative), so coarse carbides never dissolve, and the coarser the starting microstructure the more it takes a higher temperature or a slower scan. Once the spot moves on, heat conducts into the cold substrate at rates from hundreds to tens of thousands of degrees per second depending on case depth and wall thickness; medium-carbon steel is already past its critical rate, the skin turns to martensite while the core stays cold. Martensite has a larger specific volume and leaves residual compressive stress of the hundreds-of-MPa order (typical magnitude) — that raises bending fatigue life, and also bows thin sections that lack stiffness.

#### What it makes
Cases run from a few tenths of a millimetre to just over one, hard with a good finish — often usable after light polishing alone; the main field is "irregular + local + distortion-sensitive": machine guideways, die cavities and cutting edges, gear flanks, cams and grooves, bore walls — any geometry an induction coil cannot make, the laser covers along a programmed path, and hardening can be confined to the wear zone while the rest keeps its microstructure and properties. For expensive finish-machined parts (dies, classically) that is nearly the only economical re-hardening route.

Give the magnitudes a frame: case depth is usually 0.1–1.5 mm (typical magnitude, per drawing), surface hardness 50–60 HRC on medium-carbon steel (industry convention), over 60 HRC on die steels, 45–55 HRC on grey iron (industry convention). Fix the case-depth criterion in the drawing or technical agreement first: on a cross-sectional Vickers traverse "drop to a fraction of peak hardness" and "drop to a fixed hardness value" are two conventions, and the same curve yields different depths.

#### Flexibility is its foothold
Changing the workpiece means changing a scan program — spot shape, power, speed and overlap are all programmable; induction hardening needs a custom coil per workpiece and owns regular shafts at volume. Hence the division of labour: "regular faces at volume go induction, small/medium batches and irregular faces go laser" — one-off die repair, prototypes and mixed-model lines cost the laser nothing in tooling for geometry; the price is dear equipment and a small per-pass footprint, losing the tempo race on large areas. The shallow case is an inherent limit too — deep heavy-duty hardening goes to carburizing.

The other side is the economics: a single capital spend on laser and robot replaces coils, fixtures and quench media, a changeover is a program change and minutes of setup, and unit cost hardly falls with volume; one head covers from a few tenths to about one square metre per hour (typical magnitude).

#### Process window: power density, scan speed and overlap
The main parameters are power density, scan speed and spot size, and the three collapse into a more fundamental quantity — interaction time, roughly the spot length along the scan divided by speed. Power density runs from kilowatts to tens of kilowatts per square centimetre (typical magnitude), interaction time from tens to hundreds of milliseconds: below the window it is under-heating, with a shallow case and low hardness; above it the surface melts and transformation hardening becomes glazing. The boundary lies not in any single parameter but in their combination, so a different spot shape means redoing the process trials.

Temperature closed-loop control holds the window: a pyrometer watches just behind the spot and trims power or speed in real time. Edges, fillets and start/stop points are where overheating and craters breed — more heat accumulation, worse sinking — so power is cut, the head defocused, or the start point moved off the functional zone. Overlap between tracks sets hardness uniformity: too little leaves soft bands, too much re-tempers a wide strip; typical overlap is 20–30% (typical magnitude, set by spot and hardness-uniformity trials). Integrating optics turn the round spot into a rectangle or line, widening one pass, evening the temperature and cutting overlap problems.

#### Material preconditions: carbon, starting microstructure and steel grade
The hardness ceiling comes only from the carbon in the steel: below about 0.2% martensite hardness falls short; 0.3–0.6% is the usual band; above about 0.7% cracking sensitivity climbs, so the scan is slowed, the part preheated and tempering done promptly. Chromium, manganese, molybdenum and vanadium raise hardenability and temper resistance, and also make carbides harder to dissolve and the steel easier to overheat. The starting microstructure counts too: quenched-and-tempered or normalized stock gives uniform tempered sorbite or fine pearlite that heats evenly at speed, while spheroidized carbides cannot dissolve in fractions of a second and need normalizing back to lamellar first. Cast iron hinges on its graphite — flakes in grey iron are stress raisers and quench cracks often start at their tips; ductile iron is a grade better.

Among grades, 45, 40Cr and 42CrMo are the medium-carbon mainstays; in die steels 7CrSiMnMoV was designed as a low-distortion grade for flame and laser surface hardening, and Cr12MoV and H13 can also be treated locally but cracking needs a separate assessment. Austenitic stainless steel and aluminium alloys have no martensitic transformation — the route does not apply.

#### Typical defects
Soft bands: wrong track overlap — the next pass tempers the previous one, leaving regular low valleys on the surface hardness trace (fix by overlap and path order). Surface melting and scaling: power too high or speed too slow, the skin fuses (transformation hardening turning into glazing). Cracks: quench too fierce, or carbon content and hardenability too high, and cracks open in the hardened zone (screen with magnetic particle testing). Shallow case: power and speed mismatched, never reaching transformation temperature or soaking too briefly.

Trace each defect back to a parameter: soft bands to overlap, a shallow case first to the power curve and spot then to coating uniformity, cracks to carbon content and preheat, craters to start/stop strategy, distortion to fixturing and wall thickness. Inspect with the combination "cross-section + surface + cracks + distortion": a Vickers traverse sets case depth and the softened zone, metallography shows grain size and undissolved carbides, magnetic particle finds cracks in ferromagnetic parts and penetrant in non-magnetic ones, and slender parts are clocked for distortion; the full suite on the first part, sampling in production.

#### Boundary statement
This card covers transformation hardening only: the skin is heated into the austenite range, self-quenches to martensite, and keeps its composition. Laser cladding and laser alloying add material and change composition and size — see [[laser-cladding]]; laser glazing is the same process one parameter step further, with different criteria. Laser cutting and laser welding are in [[laser-cutting]] and [[laser-welding]]; induction hardening in [[induction-hardening]]; carburizing and nitriding in [[carburizing]] and [[nitriding]]; the transformation itself and the critical cooling rate in [[quenching]]; tempering in [[tempering]]; quench-and-temper in [[quench-and-temper]]; case depth and microstructure in [[metallographic-analysis]]; hardness in [[hardness-testing]]; cracks in [[magnetic-particle-testing]] and [[penetrant-testing]]; residual stress in [[residual-stress-testing]]; straightening in [[straightening]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Laser hardening: the laser spot scans the surface along a programmed path, the cold substrate conducting the heat away for self-quench transformation hardening">
  <rect x="176" y="30" width="48" height="36" rx="4" fill="var(--gray-4)" opacity="0.5"/>
  <path d="M188 66 L200 108 L212 66 Z" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.2"/>
  <rect x="70" y="118" width="260" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M100 118 h60 v8 h-60 Z" fill="var(--orange)" opacity="0.85"/>
  <path d="M200 118 h60 v8 h-60 Z" fill="var(--gray-4)" opacity="0.45"/>
  <path d="M160 118 h40" stroke="var(--orange)" stroke-width="4" opacity="0.95"/>
  <path d="M300 108 h26 M314 100 l13 8 -13 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="215.2" y="24">Laser head (programmed path)</text>
    <text font-size="12" x="96" y="108">Hardened band</text>
    <text font-size="12" x="206" y="108">Spot passing</text>
    <text font-size="12" x="286" y="96">Scan →</text>
    <text font-size="12" x="56.8" y="196">Substrate conduction = self-quench: no water, no oil</text>
    <text font-size="12" x="37" y="221.4">The rest untouched — finish-machined dies' first choice</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="240" y1="30" x2="216" y2="46"/>
    <line x1="130" y1="104" x2="130" y2="118"/>
  </g>
</svg>
```

### 一句话
The spot sweeps the layer, the substrate self-quenches the change — irregular local hardening that barely touches the part.

### 使用场景
**什么时候用**
- Local hardening of irregular faces: die cavities, guideways, gear flanks, grooves
- Distortion-sensitive precision parts — re-hardening finish-machined work without re-distorting
- Small/medium batches, many variants, frequent changeovers (program switching)
- Die edges and cavities re-hardened: stamping-die trim edges, injection-mold gates
- Bore walls, inner cavities and narrow slots an induction coil cannot reach

**什么时候不用**
- Volume regular journal hardening — induction wins tempo and cost outright
- Deep cases for heavy contact fatigue — carburizing
- Low-carbon steels — not enough carbon for hard martensite
- Dense sharp-cornered, crack-prone high-carbon/high-alloy parts — assess the risk first, switch to nitriding if needed
- Austenitic stainless steel, aluminium alloys — no martensitic transformation, so the route does not apply

### 主线位置
当前: 1
标题: Laser hardening flow
说明: Program the scan, self-quench the change, harden locally

1. Pre-treat —— matrix Q&T'd ready, surface blackened for absorption
2. Program the path —— plan the scan, spot and overlap
3. Laser scan —— the beam heats the surface into the transformation range
4. Self-quench —— substrate conduction rapid-cools, surface martensitizes
5. Inspect —— depth, hardness traverse, cracks and soft bands

### 容易混淆
- vs **Induction Hardening**：geometric flexibility vs tempo — induction needs custom coils and owns regular revolved faces at seconds tempo; the laser scans any programmed path, owning irregular and small/medium work, with less distortion but dearer equipment. The difference is geometric reach and volume tier.
- vs **Carburizing**：physical vs chemical — the laser changes no composition, only transforming the existing skin (medium/high-carbon steel, shallow case); carburizing changes the surface composition and then quenches (low-carbon steel, deep case, contact-fatigue duty). The difference is mechanism, material precondition and depth.
- vs **Through Quenching**：local vs whole — through quenching hardens the part everywhere (much distortion, grinding stock left); the laser hardens only scanned zones, the rest untouched (negligible distortion). The difference is hardening extent and distortion.
- vs **Laser Cladding**：microstructure vs added material — cladding melts alloy powder or wire with the laser and grows a new alloy layer on the surface (changes composition and size, can repair wear); laser hardening adds no material, only transforming the existing skin (composition unchanged, size barely changed). The difference is whether material is added.

### 选择题
A finish-machined injection-mold cavity needs local wear resistance with no whole-part re-distortion. Why laser hardening rather than through quenching?
- A. Laser hardening is harder than through quenching
- B. Only the scanned faces harden — the rest untouched, distortion negligible — the finish-machined die needs no rework
- C. Through quenching does not work on die steels
- D. Laser cases are deeper
答案: B
解析: The die is already finish-machined — through quenching's distortion means remachining; the laser treats locally with concentrated heat input and negligible distortion, hitting both "local + low distortion"; hardness is the same tier (A wrong), die steel is through quenching's mainstay material (C wrong), and laser cases are shallower (D wrong).

### 接下来学什么
- [[induction-hardening]] —— the volume regular-face contrast: induction hardening
- [[carburizing]] —— the deep-case contrast: carburizing
- [[quenching]] —— the transformation and critical cooling rate behind self-quenching
- [[metallographic-analysis]] —— telling case depth and microstructure by metallography
- [[hardness-testing]] —— measuring surface hardness and cross-sectional gradients
- [[magnetic-particle-testing]] —— the standard check for quench cracks
