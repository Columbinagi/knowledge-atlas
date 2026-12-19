## 710. Shielding Design

- id: `shielding-design`
- 主题: `t7`

### 你可能会说

> Wrap it in metal and it's shielded? Why do some shields work and others do nothing?

### 是什么
Shielding design (surrounding disturbance sources or sensitive circuits with conductors to block spatial field coupling — managing the shield's material, thickness, seams and apertures) is radiated disturbance's main treatment. It exists because radiated disturbance travels "through space", beyond filtering; shielding uses the "Faraday cage" principle to keep the field "inside the cage" or "outside the cage".
Three criteria: material thickness sets how much is reflected and absorbed, continuity sets how much leaks, and cable termination sets where shield currents flow.

### 别名
Electromagnetic shielding、Shield can、Faraday cage、Radiation suppression、Shield body、Shielding effectiveness、Shield integrity

### 正文分点
#### Principle
Shielding's physics: reflection (fields reflecting off the conductor surface — the dominant mechanism at high frequency) and absorption (fields attenuating inside the conductor — low-frequency magnetic fields need thick magnetic material). The key is not "whether metal exists" but "continuity": the treatment of seams, apertures and cable crossings decides effectiveness — a seam approaching a wavelength fails the shield (seams are "leak antennas"). Transfer impedance (the shield's impedance to current — lower is better) quantifies it; cable shielding (braid, termination) is the vehicle's hard part.
Why reflection first: air is a high-impedance space and a good conductor is nearly a short, so the interface is badly mismatched — most of the energy is reflected and only a little enters the metal to be absorbed.
Absorption is measured by skin depth: the field decays exponentially inside a conductor, and the depth at which it falls to about 37% is δ; for copper roughly 0.066 mm at 1 MHz and 0.66 mm at 10 kHz (calculated from conductivity, indicative), each skin depth costing about 8.7 dB — a thin layer suffices at high frequency, thick material is needed at low.
Low-frequency magnetic fields are hard: wave impedance is low and the mismatch with metal is small, copper and aluminium have permeability near 1, so absorption is weak too. The effective mechanism becomes flux diversion — a high-permeability material gives flux a low-reluctance bypass and leads the field lines around, which is why low-frequency magnetic shielding uses mu-metal, nanocrystalline alloy or silicon steel.
Near field comes first: the boundary is r = λ/2π (about 48 m at 1 MHz, 1.6 m at 30 MHz, calculated), so in-car distances at low frequency are almost all near field; the shield body is essentially a "current-continuous surface" — cut that surface and the current detours, turning the cut into a slot antenna.

#### What it does
Radiated-emission suppression (keeping the field inside the shell), immunity hardening (keeping the field outside), and local protection of sensitive circuits (local shield cans).
The first two map to component- and vehicle-level emissions and immunity, the third to board-level local shielding (see [[pcb-layout-emc]]); shields also double as structural protection and heat-path carriers.

#### How shielding effectiveness is expressed and verified
Shielding effectiveness (SE) is expressed in dB: 20 lg (unshielded field ÷ shielded field) — 40 dB cuts the field to about one hundredth and 60 dB to about one thousandth (calculation schematic). It varies with frequency, measuring point and field type, so "40 dB" is an order of magnitude only.
Verification has two layers: at sample stage, dedicated SE tests (near-field probe scans to locate leaks, a shielded room or reverberation chamber for the whole unit); at volume stage, whole-unit emissions and immunity tests as indirect proof (methods and limits in [[emc-test-execution]]、[[emi-emissions]]).
Allow an assembly margin: a sample can differ from the vehicle state by more than 10 dB (typical magnitude, indicative) — a missed coating spot, an under-compressed gasket or a missing screw each eats a chunk.

#### Seams and apertures
Seams and apertures are judged by their "maximum dimension" (length for a seam, diameter for a round hole); leakage is worst near half a wavelength, and engineering practice keeps the longest dimension below λ/20 as a rule of thumb (industry convention). At 1 GHz λ is about 300 mm and λ/20 about 15 mm; at 300 MHz about 50 mm (calculated) — the same seam leaks at high frequency and not at low.
For the same open area, many small holes beat one big hole — the maximum dimension shrinks and the leak frequency moves up; total area still counts, and with hole spacing below λ/2 the leak roughly scales with total open area (industry experience). Vents use honeycomb panels: the holes act as below-cutoff waveguide, and the greater the depth-to-diameter ratio the higher the attenuation (curves from supplier data, no published common value).
The seam-filling trio: conductive gaskets (beryllium-copper finger stock, conductive fabric over foam, conductive silicone, metal mesh), screw density (spacing controlled at λ/20 order) and mating-surface treatment; display and indicator windows that must stay open use conductive glass, gaskets and metal mesh — never a plain plastic cover.
Surface treatment is the easiest miss: anodised aluminium, paint on steel and oxide on plating are all insulators, so the "metal shell" may have no electrical contact at the mating face — keep a conductive zone (conductive chromate, nickel or tin plating), clean it, and use serrated washers to bite through oxide where needed.

#### Cable crossings and bonding
Cables are the shield's back door: a badly treated cable carries disturbance out of the shell, or external fields in. Only a low-impedance braid termination to the shell lets the induced current drain and keeps the braid at the same potential.
Why a pigtail is a pitfall: one wire from braid to shell; inductance is roughly 1 nH per mm, so about 50 nH for 5 cm (typical magnitude, indicative) and about 31 Ω at 100 MHz (calculated) — high-frequency current must cross that impedance and the braid floats, so the shield does nothing. The right way is a shield clamp, shield sleeve, EMC connector or 360° ring termination.
The quantifying metric is transfer impedance: coupling between the braid's inner and outer surfaces, written Zt; at low frequency it approaches the braid's DC resistance (a few mΩ/m for braids, indicative) and rises at high frequency as the weave opens up — the lower Zt, the better, so judge by the Zt curve.
Two-end bonding and connectors: high frequency needs 360° bonding at both ends, while single-end bonding at low frequency avoids ground loops; in-car disturbance is mostly high frequency, so both ends are usually required. Shielded connectors need metal shells with 360° spring contact; plastic connectors must add a shield cover.

#### Materials and structure selection
For high-frequency electric fields and plane waves, choose high-conductivity materials; thickness only needs to cover a few skin depths — 0.1 mm order is enough at 1 MHz and above (calculation schematic).
For low-frequency magnetic fields, choose high-permeability materials (mu-metal, nanocrystalline alloy, silicon steel) with enough thickness; permeability falls as field strength rises (saturation), so SE collapses in strong fields — power inductors and motors are the hot spots, where a plain metal shell does nothing.
Three routes for vehicle housings: die-cast aluminium (light and can be structural, but conductivity is about 60% of copper's and the surface oxidises), steel (good shielding, cheap, heavy), and plastic with conductive coating or metallisation (light, but coating thickness and adhesion are variables) — trade off SE, weight, cost and corrosion resistance.
Bonding also brings electrochemistry: aluminium housings with steel screws, copper plating on aluminium, galvanic corrosion under damp heat and salt spray — contact resistance rises and shielding decays (see [[corrosion-protection]]). Board-level cans cover DC-DC, crystals and RF front ends, and must be soldered to continuous ground copper (see [[pcb-layout-emc]]).

#### Process window and assembly
Gasket compression follows supplier curves (typically 20%–40% magnitude, indicative): too little leaks, too much permanently deforms; gaskets must close continuously along the seam and be formed as one piece at the corners.
Screws and mating faces: spacing is controlled by wavelength (λ/20 magnitude), and faces must be flat enough — otherwise tightening leaves the middle bowed and an "invisible long seam" forms.
Conductive coating: thickness, adhesion, contact resistance and salt-spray resistance are accepted together; mask the mating faces before spraying, spot-check contact resistance before assembly (mΩ magnitude, indicative) and repair damaged spots.
Retest after assembly and after repair: teardown most easily damages mating surfaces (scratched coating, shifted gasket, missed screw); whole-unit emissions and immunity tests are the final judge (see [[emc-test-execution]]).

#### Key metrics or failure modes
Four anchors: seam length (the longest seam sets the shield's floor — "apertures are leak windows"), bonding impedance (electrical continuity between shell parts — poor bonding equals no connection), material thickness and permeability (low-frequency magnetic fields need magnetic materials), and cable-crossing treatment (the braid's 360° termination — pigtail termination is the big pitfall). Typical failure scene: "a complete shield can with the cable braid grounded via a pigtail" — the pigtail's inductance kills high-frequency shielding; "good shell, bad cable" is the classic pairing.
All four anchors can be made into criteria: seams by longest dimension versus wavelength; bonding by contact resistance (mΩ magnitude, indicative); materials by high permeability at low frequency and a good conductor thick enough at high; cables by whether the termination is 360°.
Failure list: pigtail termination; mating faces blocked by paint, oxide or anodising; missing, aged or permanently deformed gaskets; screw spacing too wide or a bowed face forming a long seam; a can grounded at one point only, turning into an antenna at high frequency.
These failures degrade over life: thermal cycling shrinks gaskets, vibration loosens screws and salt spray corrodes mating faces, so SE falls with them (see [[reliability-testing]]、[[mission-profile]]) — shielding must be verified against the mission profile.

#### When not to use it
Conducted disturbance (filtering's territory, see [[emi-filtering]]) — shielding governs spatial fields, not currents inside wires; shielding and filtering are partners, not substitutes.
Distance is often cheaper than shielding: near-field magnetic fields fall quickly with distance, so separating source and victim beats adding high-permeability material.
Fix the source and wiring first: lower di/dt, shrink current loops, do partitioning and return paths (see [[pcb-layout-emc]]、[[grounding-design]]) — that removes most radiation at the root.
Shielding costs weight and money; what filtering or wiring can solve does not need a metal can.

#### Boundary: what this card covers
This card covers the shield's mechanisms (reflection, absorption, flux diversion), seams and apertures, cable bonding, materials and assembly criteria. Conducted disturbance belongs to [[emi-filtering]], common and differential mode to [[common-differential-mode]], board layout and return to [[pcb-layout-emc]], grounding architecture to [[grounding-design]], emissions and immunity limits and tests to [[emi-emissions]]、[[immunity-ems]]、[[emc-test-execution]], corrosion and vibration ageing to [[corrosion-protection]]、[[vibration-fatigue]], and vehicle-level EMC to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Shield continuity: a complete metal shell reflects and absorbs fields; seams and apertures are leak windows (seam length near a wavelength fails), cable braids need 360° termination (pigtails are the pitfall)">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Shielding: continuity decides effectiveness</text>
  <rect x="70" y="46" width="260" height="110" rx="10" fill="none" stroke="var(--brand)" stroke-width="3"/>
  <path d="M 170 46 v 26" stroke="var(--orange)" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="205" y="62" font-size="12" fill="var(--text-2)">seam = leak window</text>
  <line x1="70" y1="140" x2="20" y2="140" stroke="var(--gray-4)" stroke-width="2"/>
  <text x="24" y="132" font-size="12" fill="var(--text-2)">cable crossing</text>
  <circle cx="150" cy="100" r="14" fill="var(--orange)" opacity="0.5"/>
  <text x="150" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">source</text>
  <text x="250" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">sensitive circuits</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="170" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="119" y="187" text-anchor="middle">360° termination is real shielding</text>
    <rect x="214" y="170" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="302" y="187" text-anchor="middle">pigtail = the pitfall</text>
  </g>
  <text x="201.3" y="214" font-size="12" fill="var(--text-2)" text-anchor="middle">longest seam sets the floor · good shell bad cable is classic</text>
</svg>
```

### 一句话
Shielding effectiveness rests on "continuity", not "whether metal exists" — seams are leak windows and pigtails are pitfalls; a good conductor blocks high-frequency electric fields, high permeability blocks low-frequency magnetic fields, and 360° bonding is real shielding.

### 使用场景
**什么时候用**
- Shell design for radiated emissions and immunity
- Cable-braid termination design reviews
- Local shielding of sensitive circuits
- Locating and fixing "good shell, bad cable" radiated over-limit cases
- Leak control at cans, vents and display windows

**什么时候不用**
- Conducted disturbance — filtering's domain (see [[emi-filtering]])
- Low-frequency magnetic fields — dedicated magnetic designs
- Where source and wiring can fix it — fix the source (see [[pcb-layout-emc]])
- Vehicle-level EMC limits and tests — test and vehicle scope (see [[emc-test-execution]])

### 主线位置
当前: 3
标题: EMC and reliability chain: disturbance to quality loop
说明: Shielding is the suppression stage's radiated mainstay

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **Shielding versus grounding**：a shield works without grounding (reflection is independent); grounding improves low-frequency shielding — "shields must be grounded" is half-right lore.
- vs **Shielding versus filtering**：shielding governs spatial fields; filtering governs conductor currents — partners, not substitutes.
- vs **Seams versus apertures**：seam "length" and aperture "maximum dimension" both judge by wavelength — vent arrays beat one big hole.
- vs **Shield body versus shielding effectiveness**：the body is "whether the metal is there"; effectiveness is "how many dB it blocks" — a shell is not automatically effective.

### 选择题
A shield can is complete and seamless, but the cable braid is grounded via a ~5cm pigtail and radiated emissions at high frequency still exceed limits. The likeliest mechanism?
- A. Shell too thin
- B. The pigtail's inductance presents high impedance at high frequency — shield currents cannot drain effectively and shielding collapses
- C. Source too powerful
- D. Shell color effects
答案: B
解析: The pigtail's inductance is high impedance at high frequency, forcing shield currents through a lossy path — high-frequency shielding collapses; 360° termination is the only correct answer, and "good shell bad cable" is the EMC classic.

### 接下来学什么
- [[emi-filtering]] —— the conducted-side partner
- [[common-differential-mode]] —— mode identification of shield currents
- [[emc-test-execution]] —— the test verification of shielding
- [[pcb-layout-emc]] —— board-level cans and return design

### 来源
- Electromagnetic shielding textbook (name reference)
- Cable-shield termination guide (name reference)
