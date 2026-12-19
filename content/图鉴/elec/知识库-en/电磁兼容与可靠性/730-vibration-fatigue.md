## 730. Vibration Fatigue

- id: `vibration-fatigue`
- 主题: `t7`

### 你可能会说

> Electronics carry no structural loads — how can vibration "fatigue" them?

### 是什么

Vibration fatigue (the mechanical damage vibration accumulates on electronic assemblies — solder-joint cracks, lead fractures, screw loosening, accelerated by stacking temperature cycling and vibration cycles) is electronic assemblies' "mechanical lifetime". It exists because "circuits don't tire" is an illusion: solder joints and interconnects are structural members, and vibration (especially resonance) puts them through millions of micro-cycles until cracks.

To understand it, first treat the board as a structure: vibration enters at the fixings, the board bends like a drumhead, and solder joints are the thin connections being bent back and forth. This is especially true for electronics in the engine bay, e-drive and battery pack: vibration is the background load of the whole service life.

### 别名

Vibration fatigue、Solder fatigue、Mechanical reliability、Resonance management、Anti-vibration design、Vibration durability

### 正文分点
#### Principle
Fatigue is cyclic-stress accumulation: a single cycle's damage is tiny, the stress amplitude often far below yield, but damage adds up over cycles and, past a threshold, initiates and grows cracks — S-N curves describe the relation between stress amplitude and cycles to failure (name reference). So "it survived once" does not mean "it lasts forever": the criterion is not the peak but the "amplitude × cycles" ledger. Solder joints especially: they are both structural and electrical connections; cracks show up first as rising resistance and intermittent open circuits, and functional failure lags physical damage.

Resonance is the amplifier: when excitation frequency hits the assembly's natural frequency, amplitude is amplified severalfold and the per-cycle strain rises with it; life is power-law sensitive to stress amplitude — with the S-N slope, a few-fold amplitude increase can cut life by one to two orders of magnitude. So resonance management is not "make it shake less ugly" but "don't let life drop by orders of magnitude".

Stacking: temperature cycling plus vibration combine faster than either alone. Thermal cycling first creates microcracks at the solder interface, coarsens the microstructure and grows brittle intermetallic layers, "pre-conditioning" the joint into a more crack-prone state; vibration then propagates along these defects. Heavy components (large capacitors, connectors, screw joints) are stress concentrators: inertial force scales with mass, so their board joints see the largest shear strain and crack first.

#### Where vibration comes from
Vehicle vibration has three main sources: road roughness (broadband random, dominated by low-frequency large displacement), the powertrain (engine firing orders, e-drive orders — narrowband components set by speed and pole pairs), and transient shocks (curbs, door slams, transport drops). The spectra differ, and so do the treatments: roads call for structural stiffness and damping, orders for avoiding resonance bands, shocks for travel limits and cushioning.

Two more sources are easy to miss: pre-stress from assembly and repair (screw torque bending the board, harness pulling), and transport vibration — long-distance transport alone is enough to micro-crack weak joints; such early failures surface at the vehicle level with no usage cause to find.

#### Natural frequency and resonance
Natural frequency is set by stiffness and mass: roughly rising with the square root of stiffness and falling with the square root of mass (single-degree-of-freedom f ∝ √(k/m)). Thinner boards, sparser fixings and heavier mounted parts all lower the first mode; automotive ECU boards commonly sit at a few hundred hertz (set by board size and fixing, indicative). Random vibration is broadband and cannot be fully avoided, so design does two things: push natural frequencies outside the main excitation energy, and add damping to the board.

Amplification at resonance is set by the damping ratio, roughly 1/(2ζ): boards with 1%–3% damping see about 17–50× amplification (formula relationship, indicative). Under the same excitation, one board stays fine while another cracks fast — the difference is whether the natural frequency falls in an excitation peak and how much damping there is.

#### Random-vibration damage translation
Random vibration is described by power spectral density (PSD): not a single frequency but energy distributed over a band; the overall RMS (Grms) is the square root of the spectrum integral. Damage translation takes two steps: derive the amplitude distribution of stress cycles from the response, then accumulate along the S-N curve.

A common simplification: assume peaks follow a Rayleigh distribution and bin cycles into 1σ, 2σ and 3σ bands (shares about 68.3%, 27.1%, 4.33%, the industry's three-band method), apply each band's own life, then use Miner's linear accumulation to get a damage index — 1 counts as failure, but scatter is large, so criteria need margin. Accelerated testing works the same way: when spectra differ but the failure mechanism is unchanged, damage equivalence converts duration (indicative).

#### Temperature-plus-vibration stacking
The two loads do not simply add; they "supply" each other: thermal cycling seeds initial defects and speeds solder creep at high temperature, while vibration tears the defects open with fast cycles. Testing has two conventions: sequential (thermal cycling then vibration) and simultaneous (combined environment). Sequential is easier and cheaper but underestimates the coupling; simultaneous is closer to reality but fixture-chamber coupling adds variables.

Failures often occur in the "vibration right after thermal cycling" window — the board accumulated damage in thermal cycling, then got pushed over the threshold in vehicle vibration. The timing of the two stresses must be recorded honestly in the mission profile (see [[mission-profile]]).

#### Heavy components and board bending
Board bending is the direct source of strain: the board between fixings bends back and forth, and components and leads farther from the fixings see larger deformation. Placing heavy parts near fixings or stiff areas is the cheapest anti-vibration measure.

Heavy parts have two routes: "tie it down" — adhesive bonding, potting, underfill, bracket mounting, shunting inertial force into the board instead of leaving it all to the joints; and "shrink it" — lower-mass packages, flexible terminations (for multilayer ceramic capacitors), lead forming for compliance. The cautionary case is the large electrolytic capacitor: big mass, high center of gravity, few joints — at resonance it acts like a small pendulum and the joint root cracks first.

#### What it does
Assembly-level life prediction (solder-fatigue model translation), resonance management (natural frequencies avoiding excitation bands, added fixings), and layout/reinforcement design for heavy parts.

Unpacked, it is four kinds of work: design sets the structure (board thickness, fixing layout, stiffeners, damping treatment), placement sets positions (heavy parts near fixings, connectors away from bending and torsion), verification runs tests (sweeps to find resonance, random vibration for life), and the loop closes with rework (inferring weak points from fracture surfaces and modes). It outputs a ranking and criteria for "which board, which part fails first", not a life figure accurate to the hour.

#### Key metrics or failure modes
Four anchors: natural frequency (the assembly's first mode — avoiding the main excitation bands), solder-joint fatigue life (cycle budgets), fixing-point density (board-to-housing spacing), and heavy-part handling (reinforcement, bonding, edge placement). Typical failure scene: "large electrolytic capacitor joints cracking" — mass plus resonance plus thermal cycling triple-stacked; diagnosis via acoustic resonance scanning plus failed-part cross-sections, treatment via added fixings and resonance avoidance.

Three more reading conventions: transmissibility (how manyfold the resonance point amplifies, to judge margin), Grms and spectrum shape (whether test spectrum and measured spectrum are the same), and failure criteria (electrical parameter drift, appearance, crack length in cross-sections — per drawings, technical agreements and test outlines, documents govern).

#### Testing and criteria
Verification has three stages: resonance search (sine sweep to find natural frequency and amplification, confirming no excitation peak is hit), durability (fixed-frequency sine or random vibration, applied per spectrum and duration), and shock (half-sine shock for transient overstress). Fixtures and mounting determine how real a test is — rigidly fixed on the shaker versus mounted on the real bracket, the stress path is entirely different; with a bad fixture, passing the test proves nothing.

Criteria are read in three places: whether function and parameters drift during the test, appearance and sealing after the test, and sampled cross-sections plus dye penetrant (checking joint cracks). The real reliability criterion is "the test spectrum covers the real mission profile + the failure mechanism matches", not "the test passed once".

#### Field diagnosis
Field triage has four steps: confirm the failure mode (fatigue striations or overload dimples on the fracture), locate the stress source (modal testing and in-service vibration measurement to find the resonance point), reproduce (replay the failure on a shaker with the measured spectrum), then fix and verify. The easiest wrong turn is treating it as an electrical fault: joint cracks show up as intermittent functional anomalies, and neither chip swaps nor software changes fix it.

#### When not to use it
Pure static loads (mounting-stress static analysis) — structural design; vibration fatigue specifically governs "cyclic damage accumulation". Single shock overloads (drops, impacts) follow mechanical-shock and travel-limit design, not fatigue; board electrical issues (EMC, signal integrity) have other causes — don't mistake mechanical damage for electrical faults; NVH complaints (rattles) need noise and modal triage first, which is not fatigue.

#### Boundary statement
This card covers only the vibration-fatigue mechanism of electronic assemblies, resonance management, damage translation and verification criteria: vibration sources and natural frequencies, random-vibration translation, thermal-vibration stacking, heavy parts, testing and diagnosis. Test methods belong to [[reliability-testing]], the mission profile to [[mission-profile]], power-module solder-layer fatigue to [[power-module-packaging]], placement and fixings to [[ee-packaging]], corrosion and connector degradation to [[corrosion-protection]], field analysis and the quality loop to [[field-failure-analysis]] and [[quality-loop]], board-level soldering defects to [[smt-assembly]] and [[reflow-soldering]], and chip-level interconnect failures to [[chip-failure-mechanisms]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Resonance amplification and fatigue accumulation: excitation hitting the natural frequency amplifies amplitude severalfold with damage spiking; heavy components' board joints crack first, and thermal cycling plus vibration stack faster">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Vibration fatigue: cyclic damage's ledger</text>
  <path d="M 40 150 q 40 -50 80 -50 q 40 0 80 50" fill="none" stroke="var(--gray-4)" stroke-width="1.5"/>
  <path d="M 40 150 q 30 -90 60 -90 q 30 0 60 90" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="99" y="46" font-size="12" fill="var(--brand)" text-anchor="middle">resonance: amplitude amplified</text>
  <text x="60" y="168" font-size="12" fill="var(--text-2)">excitation frequency →</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="230" y="60" width="150" height="80" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="305" y="80" text-anchor="middle">vulnerability ranking</text>
    <text font-size="12" x="305" y="96" text-anchor="middle">heavy-part solder joints</text>
    <text font-size="12" x="305" y="112" text-anchor="middle">connector leads</text>
    <text font-size="12" x="305" y="128" text-anchor="middle">screwed fixings</text>
  </g>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="180" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="122.1" y="197" text-anchor="middle">remedy: avoid resonance + add fixings</text>
    <rect x="214" y="180" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="291.1" y="183" text-anchor="middle">thermal + vibration stacks faster</text>
  </g>
</svg>
```

### 一句话
Vibration fatigue is solder joints' and interconnects' "cyclic damage ledger" — resonance amplifies and heavy parts concentrate stress; avoiding resonance and adding fixings are the two control handles.

### 使用场景
**什么时候用**
- Board anti-vibration design (natural frequencies and fixings)
- Layout reinforcement of heavy components (capacitors/connectors)
- Analysis and rework of "solder cracking" failures
- Vibration-test planning and criteria

**什么时候不用**
- Pure static-load analysis — structural design
- Board electrical issues — don't mistake mechanical damage for electrical faults
- Single drop or impact — mechanical shock, not fatigue
- Rattle and shake complaints — triage noise and modes first

### 主线位置
当前: 5
标题: EMC and reliability chain: disturbance to quality loop
说明: Vibration fatigue is the reliability-loop stage's mechanical dimension

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **Vibration fatigue versus thermal fatigue**：vibration is mechanical cycles; temperature cycling is thermo-mechanical — both hurt joints and stack accelerating (see [[power-module-packaging]]).
- vs **Resonance versus excitation**：resonance is "the natural frequency being hit" (the amplifier); excitation is the "external input" (the source) — managed by "offsetting".
- vs **Fatigue versus overload fracture**：fatigue is "small stress, many cycles"; overload is "one overstress fracture" — different mechanisms and diagnoses.
- vs **Random vibration versus sinusoidal vibration**：sine is single-frequency and predictable (resonance search, fixed-frequency durability); random is broadband and statistically described (road) — criteria and translation methods differ.

### 选择题
A control board shows "large electrolytic capacitor joints cracking after one year, concentrated on engine-bay units". The soundest conclusion?
- A. Capacitor quality — change supplier
- B. Heavy mass + engine-bay vibration + thermal cycling triple-stacked — resonance accelerates solder fatigue; treat with resonance avoidance and reinforcement
- C. Insufficient soldering temperature
- D. Overvoltage
答案: B
解析: "Heavy part + strong vibration + concentrated cracking" is the vibration-fatigue textbook scene — resonance amplifies and thermal cycles stack solder cracks; changing suppliers (A) does not change the stress environment.

### 接下来学什么
- [[power-module-packaging]] —— the power-side solder-layer fatigue contrast
- [[reliability-testing]] —— vibration-test verification
- [[ee-packaging]] —— placement's influence on the vibration environment
- [[mission-profile]] —— where vibration sits in the mission profile
- [[field-failure-analysis]] —— reading fracture surfaces on cracked parts
- [[reliability-overview]] —— its place in the reliability framework

### 来源
- Electronic assembly vibration reliability textbook (name reference)
- Solder-fatigue model application guide (name reference)
