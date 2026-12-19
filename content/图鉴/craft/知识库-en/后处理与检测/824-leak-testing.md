## 824. Leak Testing

- id: `leak-testing`
- 主题: `t8`

### 你可能会说

> Does the refrigerant loop leak — helium sniffs out the micro-leak.

### 是什么
Leak Testing verifies with gas, water or tracer gas whether a sealed system "leaks, and how much" — the whole-assembly acceptance gate of pressure vessels, tanks, refrigerant and gas circuits.

There is a concept easy to miss: a true zero-leak does not exist — every sealing interface and material has a finite leak rate, so acceptance judges "small enough", not "none". For that reason, limits that differ by orders of magnitude force a different detection principle.

### 别名
Gas-tightness testing、Seal testing、Leak detection、Helium mass spectrometry (the high-sensitivity variant)、Hydro/pneumatic tests、Pressure-hold testing、Leak-rate testing

### 正文分点
#### Principle
Charge the sealed system with test medium and build a pressure difference, then turn "medium escaping" into observable signals: hold and watch the pressure drop (pressurize, wait, read the gauge), dunk and watch bubbles (leak points bubbling visibly), helium mass spectrometry (helium as tracer — tiny, inert molecules with a near-zero ambient background, which the spectrometer reads with total specificity, quantifying leak rates down to the molecular scale). The whole system charges connected: any weld, O-ring, glued seam or press fit that leaks betrays the whole — so it asks "does this assembled whole seal", a different level of question than inspection's "does this local part have flaws".

The physical quantity is the leak rate — the medium flow through the leak path per unit time, written as pressure × volume / time. The pressure differential is the driver; as the path shrinks toward molecular scale the flow shifts from viscous to molecular, where flow scales inversely with the square root of molecular mass. Helium is chosen as tracer not only for its low background and clean spectrum but for its small molecules: in the same path helium flows about √(29/4)≈2.7 times air (calculated value), so micro-leaks read more easily. Unit conventions must be locked too — 1 mbar·L/s＝0.1 Pa·m³/s (calculated value), and mixing them up misses by orders of magnitude.

#### Where leaks come from: three paths
Leaks have only three origins, and judgement and rework must first tell them apart. First, the through path: weld porosity and lack of fusion, casting shrinkage, a machining cut-through, cracks — a connected channel already in the body, overlapping what inspection looks for ([[ndt-overview]]). Second, the interface path: flange gaskets, O-rings, bonded seams, threads (a plain thread does not seal by itself; it relies on face compression, a tapered thread or sealant) and press-fit faces — the bulk of assembly leaks, where torque, coaxiality, seal squeeze or sealing-face roughness, any one short, can open a channel. Third, material permeation: plastics, rubber and hoses permeate small molecules such as helium and hydrogen, so part of a measured "leak" is not a real leak; outgassing in vacuum work (a virtual leak) is the same class of false signal. Separation is direct: cap the material surface and measure again — the difference is the real leak.

#### The method ladder by sensitivity
Methods stack by sensitivity and cost: hydrostatic test (water-filled, pressurized and held — chiefly structural strength, leak-checking along the way; pressure vessels' mandatory step), pneumatic dunk test (bubbles — cheap and visual but only visible-scale leaks), pressure-decay test (a quantitative drop criterion, the production line's mainstay), helium mass spectrometry (orders more sensitive, locates the leak, dearest). Selection logic: "the leak-rate limit picks the method" — visible-leak tolerances take water; near-zero circuits (refrigerant, vacuum) demand helium. Water and gas carry a safety divide too: water barely stores energy, gas stores much and releases violently — high-energy cases never swap water for gas casually.

Pressure decay divides into absolute and differential: the latter charges the part and an equal-volume reference together and compares their difference, cancelling ambient temperature drift that acts on both, giving higher resolution — the production line's mainstay. Decay converts to leak rate via Q≈V·Δp/Δt — and the same formula sets pressure decay's ceiling: to prove a 1×10⁻³ mbar·L/s limit on a 10 L volume while reading a 1 mbar drop takes a hold of about 10⁴ s (nearly 3 hours, calculated value); no line can wait, so low limits must move to helium, which measures flow directly. Helium work has three rigs, chosen by limit, part size, need for locating and takt: vacuum (highest sensitivity, slow), sniffer (locates, suits big parts), accumulation (between the two).

#### Why it is a "whole" acceptance
Every link upstream has its own checks: weld inspection, seal incoming QC, bonding process validation — none replaces the final whole-system leak proof, because assembly stress, sealing-face micro-state and assembly order's accumulated effects appear only when assembled. Leak testing is thus a system-level functional acceptance: it never answers "where is the flaw", only "does this system leak right now". The converse fails too — passing the leak test does not prove the absence of flaws; micro-flaws may not yet form a leak path but remain hazards, so critical parts run inspection and leak testing side by side, each its own stretch.

There is also the "leak budget": the total limit is the sum of all joint leak rates (parallel addition), so a passing part does not guarantee a passing assembly — assembly order, tightening torque and seal squeeze all change a joint's actual leak rate. Leak-check sub-assemblies first to shrink the blame, then the whole; and passing the whole does not excuse the sub-steps — when one big leak uses up the budget, the remaining risks still sit there.

#### Test medium and test window
Choose the medium by four questions: contamination, safety, sensitivity, cost and supply. Water is safest (incompressible, little stored energy), yet residual water corrodes and contaminates refrigerant loops and vacuum systems — drain and dry after the test; dry air and nitrogen are the gas-tightness line's mainstream but need oil and water removal; helium is the most sensitive yet dear and supply-tight, reserved for low limits and recovered where possible; hydrogen–nitrogen mixtures can stand in as tracer at the price of explosion-proof measures. Taboos: no oil in oxygen systems, no flammable medium as test medium, no casual gas-for-water swap on high-energy vessels.

Three window parameters decide success: pressure tier (strength tests go one tier up to prove structural margin; gas-tightness sits near working pressure — multiples per product spec and technical agreement); stabilization (charging heats the gas, and a large volume needs tens of minutes to hours to reach thermal balance — use consecutive readings within a threshold as the balance criterion, not the clock); hold time (back-calculated from Q≈V·Δp/Δt — bigger volume and lower limit mean longer holds, colliding with takt, one more reason large low-limit parts go to helium).

#### Judgement and process failures
Gas data must land as a leak rate with units before judging: temperature correction follows Δp/p≈ΔT/T (0.6 MPa gauge and 1 K give about 2 kPa, calculated value); mass-flow expressions multiply by density — 1 cm³/min of standard air is about 0.68 kg/a (calculated value), the point most often mismatched across companies. Judgement needs three things: the limit (systems differ by orders), the test conditions (pressure, medium, temperature, hold time) and instrument status (ID, calibration validity, calibrated-leak verification record).

Run as a process, failures fall in three classes: misses (a real leak not alarmed — insufficient method capability or expired calibration, verified with a calibrated leak), false calls (temperature drift, fixture leaks, outgassing, background helium taken for a part leak) and unlocked criteria (limit or units). Disposition order: re-test → arbitrate with another method → rework → full re-test after rework; scrap criteria are structural damage, a through defect that cannot be welded, or repeated rework still over limit.

#### Typical defects
False pressure drop: ambient temperature swings or an unbalanced post-charge temperature misreading thermal expansion as leakage (soak waits and temperature compensation are hard procedure rules). Elastic masking: the vessel swelling under pressure partly offsets the drop, delaying micro-leak exposure (hold time and criteria matched to volumetric elasticity). Bubble-test misses: a water film sealing micro-pores or bubbles too small to see (water testing answers only visible-class leaks). Helium background: ambient helium residue or absorbed helium making false signals (purge and zero calibration). Locating bias: external leaks easy, internal leaks (between valve cavities) need per-circuit test paths. Disputes cluster at "the leak-rate limit" — different systems' "acceptable" differs by orders of magnitude; lock the criterion before acceptance.

Vacuum work has two more false signals: virtual leaks — outgassing and trapped gas release slowly, reading like a leak that will not stop, recognizable after long pumping or baking; and range saturation — a real leak beyond range pins the reading and looks unlike a big leak, so rough-check (decay or bubbles) before fine-checking. Helium adsorption and tailing also lift the background, looking like "the previous part's leak" after a swap.

#### Boundary
This card covers only method choice, test windows, interpretation and process-failure criteria for whole-assembly leak verification after assembly. Body flaws and through leak paths belong to [[ndt-overview]] (surface-opening to [[penetrant-testing]], internal to [[ultrasonic-testing]]); cleanliness to [[cleanliness-testing]]; sealing-face roughness to [[roughness-measurement]]; deburring to [[deburring]]; structural strength and mechanical properties to [[mechanical-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Leak testing: the sealed vessel pressurized and dunked in water, leak points bubbling, or the leak rate quantified by pressure decay">
  <rect x="120" y="60" width="160" height="90" rx="10" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/>
  <path d="M132 52 q68 -20 136 0" fill="none" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="4 4"/>
  <rect x="286" y="40" width="34" height="34" rx="3" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <circle cx="303" cy="57" r="10" fill="none" stroke="var(--brand)" stroke-width="1.8"/>
  <line x1="303" y1="57" x2="309" y2="50" stroke="var(--brand)" stroke-width="1.8"/>
  <path d="M286 56 h-8" stroke="var(--brand)" stroke-width="2"/>
  <rect x="90" y="150" width="220" height="44" rx="6" fill="var(--brand)" opacity="0.12"/>
  <g stroke="var(--gray-4)" stroke-width="1.2" fill="none">
    <circle cx="180" cy="186" r="3"/><circle cx="180" cy="176" r="4"/><circle cx="181" cy="164" r="5"/>
    <circle cx="232" cy="186" r="2.6"/><circle cx="233" cy="176" r="3.6"/>
  </g>
  <path d="M120 60 v-14 M112 52 l8 -8 8 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="64" y="34">Charge ↑ stabilize</text>
    <text font-size="12" x="296" y="30">Pressure gauge</text>
    <text font-size="12" x="252" y="196">Bubbles (dunk test)</text>
    <text font-size="12" x="10.6" y="221.4">Guard against false drops: judge only after thermal balance</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="288" y1="34" x2="286" y2="40"/>
    <line x1="250" y1="193" x2="238" y2="187"/>
  </g>
</svg>
```

### 一句话
Charge and watch the drop, dunk and watch the bubbles, helium for the micro-leaks — verifying whether "the assembled whole" seals; a true zero-leak does not exist, so the leak rate being small enough is what gets judged.

### 使用场景
**什么时候用**
- Pressure vessels' and piping's release hydro test (strength and sealing together)
- Refrigerant loops, gas appliances, vacuum gear's helium check (low leak rates)
- Tanks, cylinders and valve assemblies' gas-tight line acceptance
- Cooling galleries in battery packs and e-motor housings' gas-tightness (a common OEM step)
- Post-rework re-test and field leak locating

**什么时候不用**
- Hunting a part's internal flaws — inspection and leak testing own separate grounds
- Single sealing faces not yet assembled (no "whole" until assembled)
- Open structures with no leak-rate demand
- Material intrinsic permeability only — that is permeability testing, not system acceptance

### 主线位置
当前: 1
标题: Leak testing flow
说明: Charge — stabilize — detect — judge by leak rate

1. Seal and connect —— ports capped, charge and vent lines hooked
2. Charge —— test medium up to the specified pressure
3. Stabilize —— thermal balance, then the hold clock starts
4. Detect —— decay, bubbles or helium spectrometry
5. Judge —— against the leak-rate limit; record

### 容易混淆
- vs **NDT**：functional proof vs flaw hunting — NDT answers "does the material hide flaws" (local, latent); leak testing answers "does the assembled system leak" (whole, present); passing the leak test does not prove the part flawless, and a sound inspection does not preclude assembly leaks. The difference is the verified object and the conclusion's nature.
- vs **Cleanliness Testing**：leaking vs dirty — both are hydraulic/fuel parts' release gates, one owning seal failure, one contamination failure. The difference is the failure mode.
- vs **Hydrostatic (Strength) Test**：the hydro test presses beyond working pressure to prove "the structure will not fail", checking leaks along the way; the gas-tight test works near working pressure proving "the seal does not leak". Same vessel, two matters, different safety logic. The difference is test aim and pressure tier.

### 选择题
A refrigerant circuit demands an extremely low leak rate. Why accept by helium mass spectrometry rather than the classic dunk test?
- A. The dunk test cannot pressurize the loop
- B. The allowed micro-leak sits orders below the bubble method's visible floor — helium molecules are tiny and the spectrometer reads leak rates quantitatively to the molecular scale
- C. Water corrodes copper tubing
- D. Helium is cheaper than air
答案: B
解析: Method sensitivity must cover the spec's leak-rate floor — the refrigerant circuit's limit sits far beneath the bubble method's visible threshold, right where helium's sensitivity tier lands; the dunk test pairs with pressurization fine (A wrong), water does copper no harm (C wrong), and helium costs far more than air (D wrong).

### 接下来学什么
- [[cleanliness-testing]] —— the fellow release gate: cleanliness testing
- [[ndt-overview]] —— the five conventional methods' overview
