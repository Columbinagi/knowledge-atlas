## 740. Natural Aging

- id: `natural-aging`
- 主题: `t7`

### 你可能会说

> No furnace needed — just let it sit, and it hardens by itself.

### 是什么
Natural aging is the treatment that lets a solution-treated alloy sit at room temperature, gaining strength gradually through slow precipitation — energy-free self-hardening, the second half of the T4 temper. The same term also names the foundry tradition of room-temperature storage to relax stress and stabilize casting dimensions; both threads share the time philosophy of "slow at room temperature".

It is the second half of solution treatment: solution treatment freezes the solute into a supersaturated solid solution, and room temperature merely lets it out slowly; the mechanism is the same as artificial aging, different only in temperature tier (T4/T6). The foundry thread has no precipitation strengthening — it rides on residual-stress relaxation.

### 别名
Room-temperature aging、Storage aging、T4 temper (aluminum-alloy usage)

### 正文分点
#### Principle
Solution treatment freezes solute into a supersaturated solid solution, but atoms still diffuse over short distances at room temperature — solute atoms slowly cluster into tiny solute-rich zones that dislocations must cut through at extra cost, so strength climbs slowly; in light alloys the aging sequence starts at room temperature (noticeable strengthening in days to weeks, approaching peak over months). Meanwhile residual internal stress relaxes slowly through micro-plastic slip during long storage — casting dimensions settle (the foundry stabilization thread). Room temperature is the only knob: a warmer shop ages faster, and the winter-summer shop-temperature difference writes itself into property scatter.

Thermodynamically, solution treatment winds the alloy up like a tight spring: the solute dissolves in when hot but cannot stay dissolved at room temperature, so the supersaturated state carries high free energy; yet room temperature is too low for atoms to move more than short distances — hence "it can precipitate, only very slowly". Cool it further (rivets in chilled storage, for instance) and diffusion nearly stops: the material stays soft for a long time.

Precipitation does not happen in one step: natural aging mainly goes as far as solute atoms clustering into GP zones (solute-rich regions a few dozen atoms across, coherent with the matrix), which strain the lattice so that dislocations must work harder to cut through — strength creeps up. Room temperature can drive it only this far, so natural aging generally stops below the artificial-aging peak (indicative).

#### What it makes
Aluminum T4 temper: solution-treated parts used or formed at room temperature, saved for later artificial aging (the 2xxx riveting window, 6xxx extrusions delivered T4 then reworked). Cast-iron machine beds and datum platforms stabilized by storage (the traditional route for precision bases, often paired with stress-relief annealing); welded and machined small parts stress-relaxed on the shelf when the schedule allows. Its account: no furnace time, zero energy, uniformly gentle with no thermal distortion (especially friendly to large thin-wall parts); the price is a long cycle (days to months), floor space tied up in work-in-progress, and strength below the artificial-aging peak.

In industry: aerospace 2xxx duralumin rivets are the classic case — rivet while soft after solution treatment, then let the airframe itself natural-age the joint to T4; automotive body sheet (6xxx) ships in T4, is stamped, then cured in the paint bake, and natural aging during inventory keeps the sheet getting harder (industry usage; the window follows the material specification and process documents). Another class is the "can't wait for a furnace" simple part: welded and small machined parts stress-relaxed on the shelf, where floor space is cheaper than furnace time.

#### The aging window: a rivet story
2xxx duralumin stays "fresh" and soft for hours after solution treatment — exactly the riveting window; storage then hardens it fast, past the point where it can be driven. Aircraft manufacturing's "solution and rivet in the same shift" rhythm and rivet makers' chilled storage to delay aging are both direct applications of natural-aging kinetics — the room-temperature precipitation curve used as a production schedule. Window management is natural aging's most dramatic production face: it is a strengthening method and a workability countdown at once.

How long the window lasts depends on the alloy, the shop temperature and how "fresh" is defined: 2xxx duralumin can still be riveted a few hours after solution treatment; past the window hardness has climbed and the upset head will not form. Rivet makers counter with chilled storage (sub-zero holding, indicative) — take them out, use them within the limit, putting the aging curve on pause. 6xxx is far more forgiving (days to weeks of bending and stamping), but the deeper the natural aging, the lower the ductility, so scheduling must treat the "solution date" as a batch attribute (per process documents).

#### Kinetics of natural aging
Natural aging is diffusion-controlled: its rate is set by temperature, the vacancy concentration left by the quench, and the alloy itself. Temperature comes first — the diffusion coefficient varies exponentially with temperature, so a ten-odd-degree difference across the shop changes the aging rate substantially (Arrhenius relation, indicative); a fast quench that traps more vacancies leaves more diffusion paths, so the part ages faster too (indicative). Alloy matters even more: 2xxx shows a measurable change within hours and approaches service strength in days to weeks; 6xxx is gentler; 7xxx can be so fast that the window is barely usable (indicative).

The curve is fast first, slow after: early on the concentration gradients are steep, later the diffusion distances are long and hardness moves only a little per month. Production does not wait for "fully aged" but for "usable" — release points are set by hardness or mechanical-property sampling; the storage area itself needs temperature monitoring and records.

#### Natural aging of castings: stabilization
A casting accumulates stress from pour to finished part: solidification shrinkage, shakeout temperature, sand removal and gate cutting, rough machining — every step leaves residual stress. Natural aging hands that stress to time: where local stress exceeds yield, dislocations slide slowly and the stress redistributes, and the part's shape settles bit by bit — it does not "eliminate" stress; it shaves the peaks down and lets the dimensional drift happen early.

The traditional practice is plain: machine-bed and surface-plate castings rest for months to a year after casting (indicative), then are rough-machined, rest again, and are finish-machined. Modern lines mostly substitute thermal aging or vibratory stress relief; but when an oversize part cannot fit a furnace, or a thin-wall part fears thermal distortion, natural aging remains the practical option — slow and limited, it cannot relax the stress away completely (see [[stress-relief-annealing]]).

#### Order with artificial aging
They are not two parallel routes but two settings on one timeline, and their order decides the peak. Precipitation at room temperature spends part of the supersaturated solute, so a later artificial age often peaks below "artificial aging right after the quench" — both 2xxx and 6xxx show this (indicative). Parts headed for T6 must get into the furnace soon after solution treatment, not sit in the shop "for a while"; T4 deliveries are the opposite — they want natural aging to reach a stable state.

On the floor this is a sequencing problem: one solution-treated batch splits two ways, T6 to the furnace and T4 to the storage area, with separate time ledgers. Rework can re-solution the parts and turn the clock back, but repeated solution treatment costs — grain growth, clad-layer diffusion, accumulated distortion — so the number of cycles is usually limited (indicative).

#### Typical defects
Insufficient strengthening: storage too short or a cold shop (winter aging slows markedly — the same lot meets different spec in different seasons). Property scatter: seasonal shop-temperature drift and stack thickness (pile centers and rims age differently). Oversize after machining: castings stabilized too briefly go to the machine tool — stress keeps releasing afterwards and precision is scrapped. Surface rust: long-stored cast iron without protection (aluminum's oxide film is generally harmless; cast iron needs oil and covering). The troubleshooting main line is the "time-and-temperature ledger" — without storage records, neither strength nor dimension problems can be traced.

Two more looks to recognize: riveting cracks — the soft window was missed and the rivet was driven anyway, so the upset head cracks or the shank bends; the root cause sits in the "solution time — riveting time" ledger. Hardness wandering — check the storage-area temperature distribution and stack thickness first, then solution and quench stability. Dimensional problems must be split into "under-stabilized" and "machining-stress redistribution": finish-machining before the rough-machined part has rested enough lets precision drift away afterwards. Triage order is fixed: temperature and time records first, then sampling and measurement, and only then the material and solution treatment.

#### Acceptance and criteria
T4 parts are accepted per drawing and material standard on mechanical properties (tensile, yield, elongation) and hardness: strength converted from hardness is for reference only, and the surface must be ground past the oxide and clad layers, sampling away from edges and averaged. The degree of natural aging can also be read indirectly through electrical conductivity — the more complete the precipitation and the smaller the lattice distortion, the higher the conductivity, so a same-batch comparison shows "how far along it is" (indicative method; criteria per the material specification).

Casting stabilization is more like a stability verification: measure the key dimensions after rough machining, measure again after one rest period, and see whether the drift converges; where possible add residual-stress testing (see [[residual-stress-testing]]) or a precision-retention trial cut. Criteria follow drawings, technical agreements and process documents; this card gives method, not limits.

#### Scope statement
This card covers two things only: precipitation during room-temperature storage, and the natural-rest stabilization of castings. Solution treatment belongs to [[solution-treatment]]; the artificial-aging window and peak judgment to [[age-hardening]]; thermal stress relief to [[stress-relief-annealing]]; cryogenic stabilization to [[cryogenic-treatment]]; strengthening by plastic deformation to [[work-hardening]]; residual-stress testing to [[residual-stress-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Natural aging strength-time curve: from the as-quenched start the strength climbs slowly at room temperature, passes a usable window and approaches peak over days to months">
  <line x1="60" y1="40" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <path d="M72 178 C130 168 200 132 260 108 C300 94 336 88 360 86" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="72" cy="178" r="5" fill="var(--orange)"/>
  <rect x="150" y="128" width="70" height="50" fill="none" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 3"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="40" y="32">Strength</text>
    <text font-size="12" x="281.2" y="208">Time (days—months)</text>
    <text font-size="12" x="44" y="170">As-quenched</text>
    <text font-size="12" x="152" y="122">T4 usable window</text>
    <text font-size="12" x="288" y="70">Approaching peak</text>
    <text font-size="12" x="30.4" y="221.4">Room-temp storage: precipitation crawls, strength climbs</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="64" y1="172" x2="76" y2="184"/>
    <line x1="186" y1="126" x2="192" y2="134"/>
  </g>
</svg>
```

### 一句话
Let the solution-treated alloy sit at room temperature — precipitation crawls on, strength climbs, dimensions settle.

### 使用场景
**什么时候用**
- T4 delivery with forming to follow: do the soft work inside the window
- Cast-iron beds and datum platforms: stabilization paired with stress-relief annealing
- Large thin-wall parts that must not see heat: uneven furnace temperature distorts them — room temperature is the gentlest relaxer
- Automotive aluminum sheet inventory: natural aging written into scheduling
- Precision castings' rough—rest—finish route: one rest after rough machining before finishing

**什么时候不用**
- Parts needing peak strength — natural aging never gets there; go artificial
- Lines that cannot wait — a days-to-months cycle ties up too much
- Parts that must be dimension-set fast — machining before stabilization scraps precision
- Parts slated for T6 — don't leave them at room temperature too long; natural aging lowers the later peak
- Precision parts needing the stress fully removed — natural aging never gets it clean

### 主线位置
当前: 1
标题: Natural aging flow
说明: Solution first, slow rest second — the time ledger is the process card

1. Solution quench —— dissolve hot and freeze supersaturated (the prerequisite)
2. Room-temperature storage —— shop environment, temperature and time logged
3. Window work —— riveting and forming done while still soft
4. Strength climb —— days to months toward peak, spot-checked
5. Stable delivery —— mechanical properties and dimensions accepted together

### 容易混淆
- vs **Age Hardening (artificial)**：same mechanism, two temperature tiers — natural ages at room temperature (days to months, below peak, zero energy, no distortion); artificial heats and holds (hours, higher peak, needs a furnace). "T4 slow and natural, T6 fast and heated." The difference is temperature tier and time scale.
- vs **Stress Relief Annealing**：both stabilization — annealing heats to relax stress (fast, no strengthening); natural aging rests at room temperature (slow, strengthening as a by-product); casting stabilization often combines both. The difference is temperature and the side effect.
- vs **Solution Treatment**：freeze versus release — solution dissolves solute and freezes it (soft but unstable); natural aging lets the supersaturated solution precipitate slowly (hardening); solution is natural aging's prerequisite. The difference is the direction of the structure change.
- vs **Work Hardening**：both harden without a furnace — work hardening multiplies dislocations through plastic deformation (it comes with the deformation); natural aging precipitates solute by diffusion (it comes with sitting and time). The difference is the source of strengthening.

### 选择题
Duralumin rivets must be driven within hours of solution treatment — not left overnight. Why?
- A. The rivets would rust overnight
- B. Natural aging climbs fast at room temperature — miss the soft window and the rivet cannot be driven or upset
- C. As-quenched rivets have no strength at all
- D. To skip an artificial-aging step
答案: B
解析: Room-temperature precipitation raises hardness on an hours-scale clock; the soft window is the riveting countdown (B right); oxidation is not the constraint (A wrong); the quenched state being soft is exactly what makes riveting possible (C wrong); natural aging cannot replace the artificial peak (D wrong).

### 接下来学什么
- [[age-hardening]] —— the parent process: the heated tier of aging
- [[solution-treatment]] —— the prelude: freezing the supersaturated state
- [[stress-relief-annealing]] —— the other stabilization route: stress relief annealing
