## 834. Yield & Rework

- id: `yield-rework`
- 主题: `t8`

### 你可能会说

> Yield is a bit short — "just repair it", right? Why call rework a slow poison?

### 是什么
Yield and rework (the statistical management of first-pass yield, FPY — First Pass Yield — and the quality boundaries of rework work: a reworked joint can restore appearance and function, but it consumes the board's life margin) is the core lever of production quality and cost. It exists because no line runs at one hundred percent first-pass; defects must be reworked or scrapped, and rework has a price (thermal stress, film damage, reliability decay) — "how many to fix, how to fix, how to verify after fixing" is disciplined technical work, not a habit. On the line, yield is an outcome metric and rework is the remedial action that follows the outcome — how much rework happens directly decides how true the yield reading is.

### 别名
First-pass yield management、First-pass-rate management、Rework process、Rework management、Yield analysis、Re-work (shop slang)

### 正文分点
#### Principle
The layers of yield statistics: station yields compound into line FPY (first-pass yield — the ratio passing without any rework; unlike "final yield", FPY excludes reworked units and is the true reading of process health), defect Pareto (defects ranked by class and station — where improvement resources go), and the rule boundaries of rework (reworkable: joint appearance, individual parts; hard or forbidden: past the rework-count limit, touching critical parts, destroying the coating or structure — the count-limit discipline). Rework essentials: local heating with temperature control (protect neighbors — thermal shielding), post-rework retest (reworked boards must re-enter EOL and related checks — "fix and ship" is a violation), and rework records into MES (the traceability chain must not break at rework).

Yield arithmetic is multiplication, not averaging: if every station passes 97% first time, five stations compound to about 86% (calculation example) — each stage looks fine, yet the whole line loses more than a tenth; this is the weakest-link effect, so improvement resources go first to the weakest station and the Pareto head. The product assumes station defects are independent, while in reality the same material lot or the same machine state can hit several stations at once — treat the product as a directional reference only.

Three readings must be kept apart: final yield = conforming units shipped ÷ units started (rework-rescued boards included), first-pass yield FPY = conforming units with no rework ÷ units started (the process truth), and rework rate = boards entering rework ÷ units started (the rework load). "Final yield 98%, FPY 85%" on the same lot is not a contradiction — about 13 percentage points of boards were saved by rework; those 13 points are both a cost and a reliability risk.

#### Reliability cost of rework
Rework is not "soldering the joint once more": it stacks at least four stress paths: thermal (repeated melting), mechanical (handling force), chemical (flux residue) and electrical (ESD from manual contact). The thermal path is the most typical: lead-free solder melts at about 217 ℃ and SnPb eutectic at about 183 ℃ (material constants, refer to the datasheet); every melt adds a layer to the intermetallic compound between joint and pad — a layer necessary for bonding, but once too thick it turns brittle, and repeatedly reworked joints often fracture at the interface, i.e. "a reworked joint fails earlier than the original". The substrate pays too: local overheating delaminates resin, causes blowholes and board warpage.

The device side has a heat budget: the datasheet defines the temperature and moisture-sensitivity class of the whole reflow profile, and if rework heat input exceeds the original profile, the molding compound may crack and internal bonds take thermal stress; heat-sensitive parts such as connectors, electrolytic capacitors and crystals need thermal shielding. Rework also breaks protective layers — conformal coating and solder mask are locally removed, and an un-recoated rework area becomes a door for moisture and corrosion.

#### What it does
Quantifying process health (FPY and Pareto point straight at "which station, which defect class" deserves investment), the economics of rework (rework cost versus scrap cost versus the market risk of shipping wounded), and the data basis of SPC (yield drift is the earliest signal of process drift).

Three more things above that: give NPI ramp-up an acceptance ruler — the first-pass curve during pilot runs says more about process maturity than "the pilot passed" ([[npi-ramp]]); separate supplier from line — incoming lot defects belong to IQC, station defects stay in the process ([[incoming-quality]]); and assess rework capability — first-time success rate, retest pass rate, short-term failure return rate.

#### Key metrics or failure modes
Four anchors: FPY (true process capability — a line with high rework shows low FPY but may look good in final yield, which masks problems), rework rate and the rework-count limit (two reworks on one board trigger a downgrade review — rework reliability decays), post-rework retest pass rate (rework effectiveness — a failed retest is a second defect), and Pareto movement (drift of the top defect classes — a signal of process state). Typical failure scenes: "final yield 98% but FPY only 85%" — heavy rework masks process decay, and rework clustered at one station marks the improvement target; "reworked joints fail earlier than originals" — rework thermal stress and repeated melting degrade the microstructure, which is why the count limit exists.

Three more measurable metrics: first-time rework success rate (passing retest right after one rework), short-term failure return rate after rework (reworked boards failing again after burn-in or EOL — latent defects surface here), and rework record completeness (count, cause and retest results into MES — the foundation of traceability and statistics, [[traceability-mes]]).

Failure modes fall into four classes: masked by rework (final yield looks good while FPY looks bad), early failure after rework (thermal stress and interface embrittlement, typical on BGA parts), new defects introduced by rework (tombstoning, bridging, heat damage to neighbours, flux residue), and records drifting from execution (over-limit boards reworked again, counts unrecorded, Pareto distorted). Red lines: a rework-count limit per board (commonly one or two in the industry, subject to company rules and product grade), over-limit boards go to a downgrade review, and every rework is followed by retest.

#### Rework process window
The first rule of rework is "melt only the joints that must melt": local heating (hot air, infrared, soldering iron, laser) confines energy near the target joint, while neighbours are protected with heat shields, thermal tape or baffles; heating is staged — first preheat the board and the device (typical magnitude around one hundred degrees Celsius, indicative, subject to device temperature limits and solder specs), then ramp into the reflow window, and cool slowly after soldering, since quenching adds thermal stress and warpage.

Flux must be active enough and its residue cleanable; clean and dry after rework. BGA rework uses "bottom preheat plus top hot air", with pad alignment and solder-ball replenishment, and afterwards X-ray confirms voids and bridging ([[xray-inspection]]); through-hole rework sucks the old solder out of the barrel and redoes full barrel fill, avoiding the "half-filled barrel" that passes retest but fails thermal cycling ([[press-fit-and-tht]]). Iron rework depends most on craft; temperature, contact time and added solder are governed by process specs and operator qualification.

#### How to use yield data
Four layers of use: ranking — build a Pareto by "class × station" and hit the head first; stratification — cut by shift, machine, material lot and model, and the variable often shows itself; trend — watch FPY and rework rate on a control chart, since process drift shows up in yield first; closure — turn head defects into causes and countermeasures (8D, FMEA, control plan), or the same spot recurs ([[quality-loop]], [[fmea-fta]]). Two traps: inconsistent definitions make numbers incomparable, and selective recording distorts the Pareto.

#### Economics: repair, scrap, downgrade
The cost model: rework cost = labour and machine hours + consumables + retest hours + reliability-risk premium; scrap cost = sunk material and labour + replacement production; downgrade is the third path — functional but below spec, retaining part of the value. The criterion is not "can it be repaired" but whether, after rework success rate × retest pass rate × reliability derating, the expected value still exceeds the residual value of the bare board. Two misjudgments: the "rework is free" view that counts only labour and consumables, and the "fix whatever can be fixed" view that treats symptoms, not causes. Rework stops the bleeding; it does not cure the disease.

#### Line position and flow interfaces
The rework station usually sits after inspection and screening, before coating and packing: defects have been caught by AOI/SPI, ICT, X-ray or EOL, the board is not yet sealed by conformal coating, and the path back to rework and retest is shortest ([[spi-aoi]], [[ict-testing]], [[functional-eol-test]]). Rework after coating means locally stripping the coating first and recoating and curing afterwards — the risk doubles ([[conformal-coating]]); boards rejected after burn-in screening need their value re-estimated — better to investigate a lot than to fix one board ([[burn-in-ess]]). The flow keeps three rules: reworked boards travel under their own tag, they are retested against the original inspection items, and data flows back to MES and yield statistics ([[traceability-mes]]).

#### When not to use it
Systematic failures caused by design defects (change the design, not the board — rework cannot fix a design problem); the positioning of ESS and reliability testing (screening "picks", rework "fixes" — upstream and downstream of each other, see [[burn-in-ess]]). This card covers "yield statistics and rework discipline".

Two more classes: incoming and component lot problems — return them or change the supplier; do not spread lot risk over finished goods through rework; and boards already over the limit or with critical parts damaged — scrap or downgrade them.

#### Boundaries
Boundaries: this card covers only yield definitions and arithmetic, the cost of rework and its process window, repair/scrap/downgrade and flow interfaces. Appearance and paste belong to [[spi-aoi]], interior imaging to [[xray-inspection]], electrical to [[ict-testing]], end-of-line function to [[functional-eol-test]], burn-in screening to [[burn-in-ess]], coating to [[conformal-coating]], traceability to [[traceability-mes]], incoming quality to [[incoming-quality]], ramp-up to [[npi-ramp]], and the quality loop to [[quality-loop]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Yield and rework: FPY as the true process reading versus final yield that rework can mask; three rework disciplines — count limits, mandatory retest, records into MES">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Yield and rework: FPY tells the truth</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="40" width="160" height="46" rx="6" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="114" y="58" text-anchor="middle">FPY: first pass</text>
    <text font-size="12" x="114" y="76" text-anchor="middle">no rework counted · process truth</text>
    <rect x="206" y="40" width="160" height="46" rx="6" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="286" y="58" text-anchor="middle">Final yield: shipped after fixes</text>
    <text font-size="12" x="298" y="76" text-anchor="middle">can mask process decay</text>
  </g>
  <rect x="40" y="100" width="320" height="34" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="200" y="116" font-size="12" fill="var(--text-2)" text-anchor="middle">98% final yield vs 85% FPY → heavy rework hides decay</text>
  <text x="200" y="130" font-size="12" fill="var(--text-2)" text-anchor="middle">rework Pareto: a clustered station is the improvement target</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="144" width="160" height="40" rx="6" fill="var(--surface)" stroke="var(--orange)"/>
    <text font-size="12" x="114" y="162" text-anchor="middle">Three rework rules</text>
    <text font-size="12" x="122.1" y="176" text-anchor="middle">count limit · retest after · into MES</text>
    <rect x="206" y="144" width="160" height="40" rx="6" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="286" y="162" text-anchor="middle">Reworked joints die sooner</text>
    <text font-size="12" x="268" y="190" text-anchor="middle">thermal stress + degraded microstructure</text>
  </g>
  <text x="247.5" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">design defects are not rework's business — change the design, not the board</text>
</svg>
```

### 一句话
FPY is the "first-pass" truth of the process; final yield can be masked by rework — rework carries three rules (count limits, mandatory retest, records into MES), and a reworked joint is born shorter-lived than the original: each extra melt adds a layer to the interfacial intermetallic compound and makes it one step more brittle.

### 使用场景
**什么时候用**
- Designing the line's yield metrics (FPY, Pareto, rework limits)
- Attributing "final yield looks fine but field failures run high"
- Setting rework process specifications and boundaries (heating, thermal shielding, retest)
- Judging process maturity by first-pass yield during pilot ramp-up
- Comparing yield after a material, machine or profile change

**什么时候不用**
- Systematic design defects — change the design
- Incoming and component lot problems — return or change supplier
- ESS screening decisions — screening and rework are flow neighbours
- Boards over the limit or with critical parts damaged — scrap or downgrade

### 主线位置
当前: 5
标题: Electronics manufacturing chain: bare board to delivery
说明: Yield and rework span the whole line — the core language of process improvement

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **FPY versus final yield**：FPY "first pass, no rework" (process capability), final yield "shipped after fixes" (delivery outcome) — watch the process with FPY, the delivery with final yield.
- vs **Rework versus screening**：rework "fixes the defect" (an action), ESS "picks out the weak" (a filter) — one repairs, one selects.
- vs **Rework rate versus scrap rate**：rework "enters secondary processing" (still pays reliability), scrap "exits directly" (pure cost) — a double ledger of economics and quality.
- vs **Rework rate versus first-time rework success rate**：rework rate asks "how many boards enter rework" (the load), first-time success rate asks "one pass puts it right" (rework process capability) — the first reads quantity, the second reads quality.

### 选择题
A line shows "final yield 98% but early field failures run high"; analysis finds rework clustered on BGA joints, some boards reworked twice. The soundest direction?
- A. Allow unlimited rework to protect final yield
- B. Focus on FPY: fix the root causes of BGA joint defects (printing/reflow windows) to cut rework, while enforcing count limits (over-limit triggers downgrade review) and full retest after every rework
- C. Drop post-rework retest to speed the line
- D. Simplify rework records out of MES
答案: B
解析: "Field failures high + rework clustered" points at reworked-joint reliability decay on top of process decay — the FPY-view root-cause cure is the way out; loosening rework (A), skipping retests (C) and thinning records (D) all enlarge risk.

### 接下来学什么
- [[traceability-mes]] —— the foundation of the yield data
- [[burn-in-ess]] —— the flow split between screening and rework
- [[spi-aoi]] —— one of the Pareto's data sources
- [[npi-ramp]] —— first-pass acceptance during ramp-up
- [[quality-loop]] —— closing the loop on yield Pareto

### 来源
- First-pass yield and rework management practice (name reference)
- Electronics assembly rework standards (name reference)
