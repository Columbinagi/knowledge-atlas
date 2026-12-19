## 728. Corrosion Protection

- id: `corrosion-protection`
- 主题: `t7`

### 你可能会说

> Electronics don't "rust" — what do humidity and salt spray actually attack?

### 是什么
Corrosion protection (defending electronic assemblies against moisture, salt spray and contaminant attack — metal corrosion, electrochemical migration, insulation degradation; via coatings, sealing and material choice) is electronics' "chemical defense line". It exists because electronic failure is not only electrical and mechanical: water films drive electrochemical migration (silver/copper ions migrating under bias into shorts), salt spray corrodes terminals (contact-resistance drift), moisture penetrates packages (see the moisture sensitivity in [[ic-packaging]]). The right question is not "how do we block all the water" but "which necessary condition on the corrosion chain do we cut first" — only when water film, ionic contamination and potential difference are all present does corrosion happen.

### 别名
Triple protection design、Anti-corrosion design、Humidity protection、Salt-spray protection、Moisture protection design

### 正文分点
#### Principle
Three chemical threats: metal corrosion (terminal and solder oxidation/sulfidation — contact resistance rising, see [[connector-technology]]), electrochemical migration (metal ions migrating in water films under bias — dendrites shorting, a hazard on fine-pitch boards), moisture ingress (package absorption and internal condensation — parameter drift and delamination). Three defenses: conformal coating (protective board coatings, see [[conformal-coating]]), sealed structures (housing IP ratings, see [[connector-technology]]), and material choice (corrosion-resistant plating, low-absorption laminates).

Water film, ions and potential must all be present for corrosion to occur, so every defense cuts one link: conformal coating and sealing cut the "water film", cleaning cuts the "ions", plating and material choice cut the "potential difference"; the three threats have different time scales, so the remediation order is short-circuit first, contact stability second, parameter accuracy last.

#### Three threat mechanisms
Common forms of metal corrosion: galvanic corrosion (dissimilar metals in contact — the lower-potential side becomes the anode and dissolves first; a thin tin plating over copper is one example, where the tin-copper couple at pinholes makes the tin wear faster), crevice corrosion (oxygen replenishment is poor inside a narrow gap, so the gap becomes an oxygen-starved anode and an oxygen-concentration cell eats the metal there — this is why a mating surface can look intact but turn black once separated), sulfidation (silver reacts with sulfur-bearing gases to form a silver-sulfide film, raising contact resistance), and creep corrosion (corrosion products creeping across and bridging adjacent conductors).

Electrochemical migration (ECM): bias dissolves anode metal into ions, the ions migrate through the water film to the cathode and deposit there, and dendrites growing back bridge the gap into a short. Silver migrates most readily, followed by copper and tin; bias in the few-volt range is enough to drive it (typical order of magnitude). The board-level "in-body version" is the conductive anodic filament (CAF), which creeps along the fiberglass/resin interface from an anode hole toward a cathode hole (see [[pcb-fabrication]]).

Moisture ingress has two halves — getting in and not getting out: molding compounds absorb moisture, which vaporizes during reflow and pushes out popcorn cracking and delamination (see [[ic-packaging]]); board-level condensation depends on whether the surface temperature drops below the dew point.

#### How the defenses divide the work
The three defense layers each cover one segment and cannot replace each other. Board level: conformal coating separates the board surface from ionic contamination, and its value is entirely in coverage completeness — one pinhole is one corrosion entry point (see [[conformal-coating]]). Connector level: plating determines the corrosion resistance of the contact interface, while seal rings and the mating design determine whether water can reach the contact surface (see [[connector-technology]]). Housing level: IP ratings, sealing strips, breather vents and potting determine the machine's water boundary; a breather vent is a membrane-covered breathing hole that gives the thermal-cycling pressure differential a release path while blocking liquid water — without it, a sealed housing pumps water in by itself during thermal cycling. In layout, mount boards vertically to drain and route harnesses with drip loops.

#### What it does
Life assurance in humid environments (coastal/rainy-season markets), long-term stability of terminal contact resistance, and prevention of migration shorts on fine-pitch boards.

It delivers three things: the physical basis for a lifetime commitment, long-term stability of the contact system, and leakage margin for high-impedance circuits — for sensors and insulation monitoring, a small rise in board-surface leakage current is enough to cause a misjudgment.

#### Key metrics or failure modes
Four anchors: coating coverage completeness (pinholes and misses in conformal coating — board edges and connector surroundings are the high-risk spots), sealing grade and lifetime (seal aging), plating choice (contact reliability versus environment), and exposure under bias (migration needs "moisture plus bias" simultaneously — powered-off storage is safer). Typical failure scene: "coastal-market users report intermittent signal drift" — salt spray drifting terminal contact resistance (see [[connector-technology]]); plating and sealing are the cure, part swaps the short-term fix.

Measure four criteria separately: coverage and thickness for coatings, IP rating and aged retention for sealing, contact resistance and film integrity for plating, and insulation resistance and leakage current under damp heat for bias exposure (see [[reliability-testing]]). Failure modes split by chain: terminal sulfidation is contact-resistance drift, dendrites and CAF are shorts, package moisture absorption is drift and delamination, and condensation is abnormal on power-up and self-healing once dry.

#### Coating coverage and process window
Conformal coatings are graded by resin: acrylic is easy to rework but protects modestly, polyurethane resists chemicals but is hard to rework, and epoxy and parylene protect best yet are hard to strip or need vacuum deposition. Selection asks three questions: how harsh the environment, whether rework is needed, and how severe the thermal cycling; thickness is typically on the order of tens of microns — too thin cannot seal pinholes, too thick tends to crack. Process order decides success more than the coating itself: clean and de-ionize (trapped under the coating is worse than no coating) → dry → mask → coat → cure; inspection looks at coverage (UV tracer), thickness and bubbles/cracks, with board edges and connector roots among the most miss-prone spots.

#### Sealing and structural protection
Sealing is a series chain: housing, connector mating, terminal-tail wire seals, blind plugs and breather vents — one link leaking and the whole machine leaks. Design looks at compression ratio (typical order of magnitude 15%–30%), sealing-surface roughness and scratches, material compatibility with fluids, and compression set after aging; assembly foreign objects and over-tightening are the most common production-line leak points, and inspection relies on IP tests plus pressure-decay/helium leak detection (criteria per project spec). Thermal cycling makes a sealed housing "breathe", the pressure differential repeatedly loading the sealing faces, and at low temperature moisture condenses on the board; a breather vent opens a pressure path with a waterproof breathable membrane while blocking liquid water.

#### Material and plating selection
Plating is the first line of the contact interface. Signal terminals mostly use gold plating: stable contact resistance, but it must be dense and pore-free — copper exposed at pores forms a galvanic couple with gold and actually accelerates corrosion. Power terminals mostly use tin plating: good solderability, but porosity must be controlled; pure tin carries tin-whisker risk (typical order of magnitude tens to hundreds of microns, bridging fine pitch means a short). Silver conducts best but forms silver sulfide with sulfur; the plating on both mating halves must match — gold against tin sacrifices the tin side in humid environments. Base materials and processes are half the answer too: laminate moisture absorption and CAF resistance, low-absorption connector plastic grades, solder and flux residue ions (see [[smt-assembly]]).

#### Test verification and acceleration
Corrosion verification splits by stress: steady-state damp heat tests insulation and migration under "moisture plus bias" (bias is mandatory), cyclic damp heat uses condensation cycles to test sealing and breathing, salt spray tests plating and terminals against chloride corrosion, and thermal cycling tests sealing, solder joints and coating cracking; durations commonly fall in the tens-to-hundreds-of-hours band (typical order of magnitude), with conditions and criteria per project spec — this card gives no numbers.

Acceleration is valid only if the mechanism is unchanged — confirm that the failure location and morphology match the field before discussing extrapolation; the profile has to line up (see [[mission-profile]], [[reliability-testing]]).

#### On-site troubleshooting and remediation
The entry point is correlation: does the fault follow season, rainy season, coast or car washing, and does it self-heal once dry. The evidence order is "environment history first, water path second, electrical performance last": match temperature/humidity logs to failure times, look for water traces in the housing and seals, measure the insulation-resistance difference between wet and dry states and contact-resistance changes on the board, and use a microscope to look for dendrites and CAF when needed.

Remediation order mirrors cost-effectiveness: cut the water path first (sealing, breather vents, drainage, layout), then remove ions (cleaning, change flux), then add surface protection (coating, plating), and finally add design margin (wider spacing, lower bias). Software compensation saves function, not materials; retest under the original conditions after remediation (see [[field-failure-analysis]], [[quality-loop]]).

#### When not to use it
Pure mechanical corrosion (body rust) — body engineering's domain; this card covers only "corrosion affecting electronic performance".

Adjacent problems are easy to mis-assign: chip-internal failure belongs to [[chip-failure-mechanisms]]; terminal normal force and mechanical wear belong to [[connector-technology]]; EMI and transients are a different chain (see [[emc-overview]]); structural vibration fatigue belongs to [[vibration-fatigue]]. The rule of thumb: is the failure driven by the "water plus ions plus potential" chemical chain — only then does it enter this card.

#### Boundaries and adjacent content
This card covers only the mechanisms of chemical attack on electronics, the three-layer defense division, coating and sealing process windows, plating and material selection, test logic and field troubleshooting. Coating processes belong to [[conformal-coating]], connector plating and sealing to [[connector-technology]], package moisture sensitivity to [[ic-packaging]], test criteria to [[reliability-testing]], profiles to [[mission-profile]], PCB cleanliness to [[pcb-fabrication]], cleaning to [[smt-assembly]], evidence work to [[field-failure-analysis]], and the loop to [[quality-loop]]. Body mechanical anti-corrosion is not covered in this atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three chemical threats and three defenses: metal corrosion (terminal drift), electrochemical migration (bias plus moisture dendrites), moisture ingress (drift and delamination); defenses are coatings, sealing, materials — coastal-market failures the classic field case">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Corrosion: electronics' chemical enemy</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="48" width="106" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="79" y="66" text-anchor="middle">metal corrosion</text>
    <text font-size="12" x="79" y="82" text-anchor="middle">terminal drift</text>
    <rect x="146" y="48" width="106" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="199" y="52" text-anchor="middle">electrochemical migration</text>
    <text font-size="12" x="199" y="96" text-anchor="middle">moisture+bias → dendrites</text>
    <rect x="266" y="48" width="106" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="319" y="66" text-anchor="middle">moisture ingress</text>
    <text font-size="12" x="319" y="82" text-anchor="middle">drift and delamination</text>
  </g>
  <rect x="80" y="114" width="240" height="34" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="200" y="130" font-size="12" fill="var(--text-2)" text-anchor="middle">three defenses: coating · sealing · materials</text>
  <text x="200" y="144" font-size="12" fill="var(--text-2)" text-anchor="middle">miss-prone spots: board edges · around connectors</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="164" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="151.8" y="181" text-anchor="middle">coastal terminal drift: plating + sealing cure</text>
    <rect x="214" y="164" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="258.1" y="167" text-anchor="middle">migration needs moisture plus bias together</text>
  </g>
  <text x="200" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">swaps are short-term · materials and sealing are long-term</text>
</svg>
```

### 一句话
Moisture and salt attack electronics along "corrosion, migration, ingress" chemical paths — coatings, sealing and materials are the long-term cure; "moisture plus bias" together is the migration-short condition.

### 使用场景
**什么时候用**
- Protection design reviews for coastal/humid markets
- Coverage inspection of conformal-coating processes
- Qualifying "intermittent drift correlated with humidity" faults
- Selection reviews for connector plating, seal rings and housing IP ratings
- Floor-life and baking management reviews for moisture-sensitive (plastic-packaged) parts
- Review of salt-spray/damp-heat/thermal-cycling test plans and criteria

**什么时候不用**
- Vehicle body mechanical rust — body engineering
- Over-protection in dry markets with no chemical threat — invest by market strata
- Chip-internal failure mechanisms — see the chip-failure card ([[chip-failure-mechanisms]])
- Connector terminal normal force and mechanical wear design — see the connector card ([[connector-technology]])
- EMI and transients — the EMC chain (see [[emc-overview]])
- Structural vibration and fatigue — see the vibration-fatigue card ([[vibration-fatigue]])

### 主线位置
当前: 5
标题: EMC and reliability chain: disturbance to quality loop
说明: Corrosion protection is the reliability-loop stage's chemical line

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **Corrosion protection versus sealing**：sealing is one means (housing level); protection also spans coatings and materials (board and component levels) — means versus goal.
- vs **Coating versus potting**：coating is a thin film (board protection, reworkable); potting is full encapsulation (fully sealed, unrepairable) — protection grade versus serviceability trade.
- vs **Electrochemical migration versus plain corrosion**：migration needs "moisture plus bias" together (dendrites); corrosion needs only environment — fine-pitch high-bias boards are migration hotspots.
- vs **Salt spray versus damp heat**：salt spray tests plating and terminals under chloride ions plus deposited salt, damp heat tests insulation and migration under pure moisture plus bias — the stresses and the criteria are not the same thing.

### 选择题
A control board "shows intermittent signal drift after two years in coastal regions, absent inland"; terminals show oxidation. The soundest cure direction?
- A. Periodically replace the boards
- B. Upgrade terminal plating corrosion resistance plus connector sealing — solving long-term via materials and sealing
- C. Raise signal amplitude
- D. Shorten service intervals prompting users to clean
答案: B
解析: "Region-correlated + terminal oxidation" points at salt-spray corrosion — the cure is "resistant plating + sealing"; periodic swaps (A) and user cleaning (D) shift design problems onto operations.

### 接下来学什么
- [[conformal-coating]] —— the coating process details
- [[connector-technology]] —— the plating and sealing carrier
- [[reliability-testing]] —— humidity-test verification
- [[ic-packaging]] —— package moisture sensitivity and floor life
- [[field-failure-analysis]] —— field failure evidence methods

### 来源
- Electronic corrosion-prevention textbook (name reference)
- Humid-environment reliability guide (name reference)
