## 806. Reflow Soldering

- id: `reflow-soldering`
- 主题: `t8`

### 你可能会说

> The whole board walks through one furnace — how does everything get soldered at once?

### 是什么
Reflow soldering (passing the whole board through a furnace with a precisely distributed temperature, so the paste follows a “preheat — soak — melt — cool” profile, melts and solidifies, forming every joint in one pass) is the soldering core of SMT. It exists because hundreds or thousands of joints cannot be hand-soldered one by one; a single “temperature profile” must form all joints at the right temperature at the same time. The difficulty hides in “at the same time”: heat capacity differs across one board, the board is not isothermal, and the profile can only be a compromise between “the coldest point melts through” and “the hottest point stays under ratings”.

### 别名
Reflow、Reflow-furnace soldering、Hot-air reflow、SMT soldering

### 正文分点
#### Principle
Four profile segments: ramp preheat (solvent evaporates, the board equalizes — ramping too fast is thermal shock on components), soak (flux activates and removes oxide), melt zone (paste wets the pads — peak temperature and time above liquidus are the two key quantities), cooling (solidification — cooling rate shapes joint microstructure). The profile is set by zone temperatures and belt speed together; a thermocouple-instrumented board is the standard tool for tuning it.

The furnace sets air temperature; board temperature is not air temperature. Modern reflow ovens rely mainly on forced hot-air convection (heat-transfer coefficients typically in the tens of W/(m²·K) range — indicative), with IR assisting; boards and parts have heat capacity, heating takes time, so the criterion must be a measured board profile, never zone setpoints. Vapour-phase reflow condenses vapour to release latent heat; its temperature is pinned by the working fluid's boiling point, giving even heating without overshoot, and it is used for thick boards and power modules.

Each of the four segments carries both a thermal and a chemical job: preheat drives off solvents and narrows the board gradient — equalize the board first, only then can every joint melt “at the same time”; soak activates the flux and breaks the oxide film so solder can wet — activation has a limited budget, and an overlong soak burns it away; the melt zone melts the paste, wets pads and leads, and grows intermetallic compounds at the interface — the metallurgical essence of a “soldered” joint is that compound layer, not paste that merely froze in place; cooling solidifies and crystallizes, and the cooling rate shapes grain size and compound morphology.

So the profile is an envelope, not a point: the board has a thermal gradient — large copper areas, the underside of large parts and board edges run coldest, small parts and the board centre hottest; the profile must satisfy both “the coldest point also melts through” and “the hottest point stays under device ratings”. Lead-free liquidus is higher while device ratings are unchanged, narrowing the window — which is why lead-free is more sensitive to furnace uniformity and measurement accuracy.

#### Key parameters and typical magnitudes
The alloy system sets the temperature baseline: eutectic Sn63Pb37 melts at 183℃; mainstream lead-free SAC305 (Sn96.5Ag3.0Cu0.5) is solid to about 217℃ and liquid above about 220℃ (typical magnitudes). Lead-free runs roughly 34℃ higher and wets worse — the profile shifts up, the window narrows, and flux activity or a nitrogen atmosphere usually has to keep up.

Quantities worth memorizing (typical magnitudes and industry conventions; the enterprise process spec, the paste maker's recommended profile and device datasheets govern):
- Peak temperature: 20–30℃ above liquidus is the common convention, SAC305 typically 235–245℃; device reflow ratings are commonly quoted around 260℃, so the margin shrinks as the peak approaches the limit.
- Time above liquidus: typically 30–90 s, commonly held at 45–75 s; it governs both wetting adequacy and how thick the intermetallic grows.
- Ramp rate: typically 1–3℃/s in preheat; too fast drives thermal shock and flux spatter, too slow burns flux early and costs throughput.
- Soak/activation: typically 60–120 s at 150–180℃ (indicative).
- Cooling rate: typically 2–4℃/s; too fast stresses board and parts, too slow coarsens grains, dulls joints and thickens the intermetallic.
- Paste and furnace: metal content typically 88–89%; type-3 powder about 25–45 μm and type-4 about 20–38 μm (finer for fine pitch); ovens typically 6–10 heated zones plus cooling, belt speed on the order of 0.5–1.2 m/min; nitrogen atmosphere commonly held below 1000 ppm oxygen (typical convention).

#### What it does
Whole-board single-pass forming (efficiency and consistency), lead-free compatibility (lead-free paste melts higher — the profile shifts up), double-sided assembly (the first side holds via a lower-melt alloy or adhesive during the second reflow). It also turns “joint quality” into measurable process parameters — peak, time above liquidus, ramp and cooling rate can all be recorded and charted for SPC; it is also the basis for the process sequence on mixed boards.

#### Key metrics or failure modes
Four anchors: peak temperature (too low leaves unmelted paste — pseudo joints; too high damages parts and board — beyond device ratings), time above liquidus (decides wetting adequacy), ramp rate (thermal shock — the classic trigger of ceramic-capacitor cracking), and zone stability (furnace drift — SPC monitored). Typical failure scene: “MLCCs crack after reflow” — ramp too fast or gradient too large (large-size ceramics are more sensitive). “Dull, grainy joints” — overheating or too-slow cooling; cross-sections show the microstructure.

Common defects, sorted by mechanism:
- Pseudo joints and cold joints: a cold joint is the trace of insufficient heat or disturbance before solidification (large wetting angle, rough surface); a pseudo joint is one whose interface never formed a reliable metallurgical bond (oxidation, contamination, too little solder). Both open up under electrical test or vibration.
- Tombstoning (Manhattan effect): the two ends of a small part wet unevenly, one end melts first and surface tension pulls the other end up; roots are unequal heat capacity at the two ends, asymmetric paste volume, placement offset and differing terminal solderability — a fast ramp widens the time gap.
- Bridging: excess paste, a peak too high or time above liquidus too long lowering viscosity, placement offset, too-tight pad spacing, paste slumping.
- Solder beading: paste not warmed up (condensation after opening), moisture pickup, a fast ramp boiling the flux into spatter, residual paste under the stencil.
- Voiding: flux volatiles trapped by molten solder, most visible on large pads, thermal pads and BGAs; a common industry convention limits voiding in a single ball to 25% of projected area (the enterprise standard governs); roots are mostly insufficient soak, oxidized paste and contaminated pads.
- Second-reflow drop-off: parts on the downward-facing second side are held only by molten solder's surface tension; the rule of thumb is a part weight-to-pad-area ratio no more than on the order of 0.1 g/mm², and beyond that adhesive or a selective process is needed.
- Warpage, delamination and popcorn cracking: moisture in the board plus a gradient causes warpage and delamination; moisture-sensitive devices that absorbed water can crack their packages (popcorn) and break bond wires during reflow — which is exactly why baking and floor-life control precede reflow.

#### Furnace and atmosphere choices
The heating method sets the ceiling on uniformity: forced hot-air convection dominates — even, insensitive to part colour and material; IR is affected by emissivity, so dark and light parts absorb differently; vapour-phase reflow is the most uniform and least prone to overshoot, but costs more and is mostly used for thick boards and power modules. Atmosphere is a trade between “activity” and “residue”: air with a highly active flux is cheap but leaves more residue and oxidation risk; nitrogen with a low-residue no-clean flux wets better and beads less, at the cost of gas consumption and oxygen monitoring. Furnace cleanliness belongs to the same line — flux condensate builds up and changes the hot-air path, a hidden cause of profile drift.

#### Process window and profile tuning
Tune on a profile board with the same thickness, copper distribution and parts as the product, with thermocouples bonded by high-temperature adhesive or solder (never drill the product board for couples); locate points at the coldest spots (large copper, under large parts, board edges, thermal pads), the hottest (small parts, board centre) and critical parts (BGA, connectors, large electrolytics), typically 3–6 points. Two levers work together: fix belt speed from throughput first, then adjust zones so peak, time above liquidus and ramp land inside the window; zones are thermally coupled, so every change must be re-measured. The paste-volume side is guarded by SPI (see [[spi-aoi]]); only both sides together make a complete joint window.

Production has three routines: first-article profile confirmation after a line, board, paste-lot or part change; profile checks per shift or per day; and SPC charts of peak temperature and time above liquidus — heater ageing and thermocouple drift show up as trends instead of waiting for a batch of defects.

#### Double-sided reflow and mixed assembly
On the second reflow, joints already made on the first side run the whole thermal history again: the intermetallic keeps growing, parts take a second heat dose, the board takes a second thermal stress — so the second-side profile usually runs at the lower edge of the window and drop-off risk is checked explicitly. A common scheduling rule is small-parts side first, large-parts side second, low-heat-capacity side first, high-heat-capacity side second. Mixed boards (SMD plus through-hole) cannot go through reflow as a whole — paste in the holes forms no joint; through-hole parts go through selective or wave soldering (see [[wave-selective-soldering]]), and solderless routes use press-fit (see [[press-fit-and-tht]]). Multiple reflows can use a “temperature ladder” of alloys at different melting points so later passes do not remelt earlier ones.

#### When not to use it
Through-hole parts and connectors (wave or selective, see [[wave-selective-soldering]]); single-point rework (local heating tools, another matter); this card covers only “in-furnace soldering”, while pre-placement volume issues belong to the SMT card (see [[smt-assembly]]).

#### Boundary statement
This card covers only reflow's heat transfer and profile, its parameter window, defect mechanisms and profile tuning. Paste printing and placement belong to [[smt-assembly]]; through-hole soldering to [[wave-selective-soldering]]; pre-solder volume and post-solder appearance to [[spi-aoi]]; hidden joints to [[xray-inspection]]; rework and yield to [[yield-rework]]; board fabrication to [[pcb-fabrication]]; joint life to [[reliability-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Four reflow profile segments: ramp, soak, melt peak, cooling; peak temperature and time above liquidus flagged as the two key quantities">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Reflow: one profile solders the whole board</text>
  <line x1="34" y1="180" x2="370" y2="180" stroke="var(--border)"/>
  <line x1="34" y1="180" x2="34" y2="36" stroke="var(--border)"/>
  <polyline points="34,172 90,130 140,112 190,70 230,62 270,110 340,150 366,144" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <g font-size="9" fill="var(--text-2)">
    <text font-size="12" x="70" y="196" text-anchor="middle">Ramp</text>
    <text font-size="12" x="140" y="196" text-anchor="middle">Soak</text>
    <text font-size="12" x="215" y="196" text-anchor="middle">Melt peak</text>
    <text font-size="12" x="310" y="196" text-anchor="middle">Cool</text>
  </g>
  <line x1="34" y1="98" x2="370" y2="98" stroke="var(--orange)" stroke-dasharray="5 3"/>
  <text x="366" y="94" font-size="12" fill="var(--text-2)" text-anchor="end">liquidus</text>
  <circle cx="230" cy="62" r="4" fill="var(--orange)"/>
  <text x="240" y="52" font-size="12" fill="var(--text-2)">peak temperature</text>
  <rect x="44" y="112" width="120" height="30" rx="5" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="115.5" y="131" font-size="12" fill="var(--text-2)" text-anchor="middle">time above liquidus: wetting window</text>
  <rect x="200" y="112" width="160" height="30" rx="5" fill="var(--surface)" stroke="var(--border)"/>
  <text x="280" y="117" font-size="12" fill="var(--text-2)" text-anchor="middle">fast ramp → MLCC cracking</text>
  <text x="200" y="218" font-size="12" fill="var(--text-2)" text-anchor="middle">tune with a thermocouple board · SPC for drift</text>
</svg>
```

### 一句话
Reflow forms every joint in one pass along “ramp — soak — melt — cool” — peak temperature and time above liquidus are the two quantities to watch; a fast ramp is the classic trigger of MLCC cracking.

### 使用场景
**什么时候用**
- Profile development and first-article confirmation (thermocouple board points)
- Profile re-verification after a line, board or paste-lot change
- Attribution of joint problems like “pseudo joints”, “MLCC cracking”, “dull joints”
- Tracing “profile-side” defects: tombstoning, solder beading, second-reflow drop-off
- Process-window assessment for lead-free conversion and double-sided assembly

**什么时候不用**
- Through-hole parts and connectors — wave or selective soldering
- Single-point rework — soldering iron and hot-air rework station
- Press-fit solderless connections — see [[press-fit-and-tht]]
- Judging joints by appearance alone — AOI territory
- Substrate defects such as barrel cracks and delamination — PCB process

### 主线位置
当前: 2
标题: Electronics manufacturing chain: bare board to delivery
说明: Reflow is the soldering core of SMT

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **Reflow versus wave**：reflow forms all SMD joints in one furnace pass, wave sweeps a molten-solder wave across through-hole parts — two solder routes for two component classes.
- vs **Peak temperature versus time above liquidus**：the peak decides “melted fully or not”, the time decides “wetted enough or not” — two independent window quantities.
- vs **Profile board versus product board**：the profile board is a thermocouple-carrying “process-verification tool” that measures the profile; the product board must never be drilled for couples — verification and production stay separate.
- vs **Reflow profile versus furnace setpoints**：setpoints are machine parameters (zone temperatures and belt speed), the profile is what the board actually measures — setpoints buy a profile, and the profile is what you judge by.

### 选择题
“1206 MLCCs crack in batches after reflow”. The likeliest profile-side cause?
- A. Peak temperature five degrees low
- B. Ramp too fast with a large board gradient — thermal stress cracks large ceramics; slow the ramp and strengthen preheat
- C. Cooling too slow
- D. Belt speed too fast starving the soak
答案: B
解析: Ceramic dielectric cannot take fast thermal shock — ramp rate and gradient are the classic cracking triggers; a low peak (A) shows up as unmelted paste, not cracks; a starved soak (D) shows as wetting failures. The profile-side countermeasure is to slow the preheat ramp, extend the soak to even out the board gradient, and confirm the peak at the coldest point with the profile board.

### 接下来学什么
- [[smt-assembly]] —— the three steps before the profile
- [[wave-selective-soldering]] —— the through-hole solder route
- [[spi-aoi]] —— the two gates: paste volume in, appearance out
- [[xray-inspection]] —— how to inspect joints you cannot see
- [[reliability-testing]] —— joint-life verification under the vehicle stress spectrum

### 来源
- Reflow process textbook (name reference)
- IPC soldering acceptance standards (name reference)
