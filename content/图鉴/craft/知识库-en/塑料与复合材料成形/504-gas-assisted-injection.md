## 504. Gas-Assisted Injection Molding

- id: `gas-assisted-injection`
- 主题: `t5`

### 你可能会说

> Thick walls always sink — send in the gas needle and hollow them out.

### 是什么
Gas-assisted injection molding first injects part of the plastic melt, then uses high-pressure gas to "blow" the melt along gas channels to the cavity's far end and hollow out the thick wall's interior — the specialist tool for sink marks and distortion in thick-wall parts.

It changes neither the material nor the injection machine's main body: a gas generation, injection and control system is added to an ordinary machine, turning a "thick solid" into a shell with "intact outer walls and a hollow core" — an upgrade of the injection family aimed at wall thickness and shrinkage.

### 别名
Gas-assisted injection molding、Gas-assist molding、Gas injection、GAIM、Water-assist injection (the water-medium variant)、Nitrogen-assist injection

### 正文分点
#### Principle
Injection fills only part of the cavity (short shot), then high-pressure nitrogen enters the melt's core — the gas travels the path of least resistance (pre-built channels or thick-wall centres), pushing the melt ahead to the cavity's far end while hollowing the plastic out of the channel; after cooling the thick part is a shell with a complete outer surface. "Short shot first, then blow, pushing and hollowing as it goes" is the whole story. Physical gains: the thick part is no longer solid throughout (cooling time plummets, sink marks vanish — with the thick centre hollowed out there is no "last-to-freeze bulk"), and distortion is smaller.

The root of inevitable sinking in thick walls is volumetric shrinkage: plastics shrink a few percent in volume as they cool, the skin freezes into a hard shell first, the gate then seals, and the core has nowhere to draw material from — the surface is pulled into a depression (sink mark), the interior into voids (shrinkage voids). Gas assist replaces that "last-to-freeze bulk" with a cavity: gas pressure holds the inner wall, the outer wall sits against the mould face, and shrinkage is compensated by gas pressure — sink marks and voids disappear together.

Cooling time grows roughly with the square of wall thickness (Fourier conduction, indicative) — with the thick core hollowed out, heat only has to cross the thin shells on both sides, the effective wall thickness drops sharply and the cycle follows. The gas here is both a movable core (pushing the melt towards the end) and a pressure source (compensating shrinkage during hold).

#### Gas channels and gas needles: leading the gas where it must go
Gas only takes the path of least resistance — so the channel must be designed into the mould in advance. The usual approach lets the thick-wall section itself serve as the channel: its cross-section is two to three times the nominal wall thickness (indicative), laid continuously from gate to cavity end with generous arcs at turns; ribs can also form a trapezoidal "rib-as-channel", conducting gas and adding stiffness at once.

The gas needle is the gas inlet, a needle-valve type, mountable on the nozzle, hot runner or cavity, in single or multiple points; its position decides where hollowing starts and which way the gas pushes, and it usually sits at one end of the thick wall. The channel end must keep enough melt to seal, otherwise gas escaping there is blow-through; branching, dead ends and sudden thinning are design taboos. Channel and parameters are first computed in mould-flow analysis, then locked in by tryout (mould-flow report and tryout govern).

#### Three process routes: short shot, overflow and melt push-back
The short-shot route is the most common: the cavity is filled only partway, then gas enters and pushes the melt through the rest of the flow while hollowing the channel. Equipment and mould are the simplest, but the flow front is driven by gas, so surface flow marks are easy and end quality is most sensitive to timing.

The overflow route adds an overflow well at the cavity end: the cavity fills completely first, then gas pushes the surplus melt into the well — good surface, wide window, at the cost of the well and trimming plus wasted material. The melt push-back route admits gas after the cavity is full and pushes melt back into the barrel (screw retracts), with the hollowed volume controlled by screw position: best surface, least material, but it needs a dedicated machine and control system. The three routes are chosen by appearance, material utilisation and equipment (equipment-maker data govern).

#### What it makes
Thick and long-flow parts: automotive door handles (long thick grips — the channel runs along the handle core), appliance handles, chair armrests, thick tubular parts, TV front frames (large flat long-flow parts — gas helps flow and prevents short shots). Material: general thermoplastics. The gain trio: material saved (hollowed interior), no sink marks (no solid core in the thick wall), shorter cooling (thinner wall). The price: channel design (CAE analysis), a gas control system, a narrow process window (short-shot volume and gas timing must match precisely). Volume: the specialist answer for medium-to-large batches of thick parts.

Gas assist turns the "thick solid" into a shell of "two thin walls plus an internal cavity": the outer walls sit against the mould to hold appearance and dimensions, the cavity does the weight saving, bending stiffness comes from the outer walls and the section's moment of inertia — hence it suits thick, long load-bearing parts, not uniformly thin-wall parts. Common applications: automotive inner and outer handles, seat armrests, TV front frames and washing-machine door rings, garden-tool grips, profiled hollow tubes. Material savings typically run from one to three tenths (indicative); but the real value is often in cycle time and sink marks — critical mating faces should avoid the channel section.

#### Short-shot volume and gas timing are its soul
How much to inject first (short-shot percentage), when to admit gas, at what pressure — these three timing parameters decide everything: too much melt leaves the gas nowhere to go (solid part), too little lets the gas break through the flow front (blow-through); pressure too low cannot push, too high punches through. Parameters lock in through mould-flow analysis plus tryout iteration, with sensitivity far above ordinary molding. "Gas assist's window is narrow" is trade consensus — tuned well it is very consistent, tuned badly the scrap rate is ugly.

In engineering the control is drawn as four curves: where melt injection ends (short-shot volume), the gas injection delay and pressure ramp, the hold pressure and hold time, and the venting moment. The four curves condition each other — change the short shot and both delay and pressure must be re-matched; changing one alone usually swaps one defect for another; with more than one gas needle their order also matters. The first-off is sectioned to measure residual wall thickness and hollowed length; the parameter card records curves, not a few points (process documents govern).

#### Key parameters and typical ranges
The following are typical ranges (indicative); material data sheets, mould-flow analysis and tryout process cards govern:
- Short-shot volume: commonly fill seven to nine tenths of the cavity before gas enters (indicative); the longer the channel and the thicker the wall, the more room to leave.
- Gas pressure: injection stage commonly ten to thirty megapascals, hold stage dropping to a few to ten megapascals (indicative); enough to push the melt, never enough to blow through.
- Gas delay: commonly a few tenths of a second to two seconds after injection ends (indicative), letting the melt leave the gate and form a stable path.
- Hold and cooling: gas is held until the channel skin and gate freeze, from seconds to tens of seconds with wall thickness (indicative).
- Nitrogen purity: generators commonly deliver the high nineties to ninety-nine percent (indicative); oil and moisture must be filtered out.
- Mould and melt temperature: take the material's normal window; a low mould temperature means a thick skin, a small cavity section and insufficient hollowing.

These values are coupled — what matters is the curve combination, not any single item (process documents govern).

#### Material and gas matching
Gas assist imposes no material-specific requirement; general thermoplastics all work; the difference is whether the gas can travel the channel steadily. Too low a viscosity and too slow cooling let the gas disperse into fingers; high viscosity and fast setting give good gas retention and a clean hollow boundary. Glass-filled grades need care: fibres change flow resistance and the channel easily drifts; flame-retardant and highly filled grades narrow the window too. The medium is nitrogen by default — inert, non-reacting; air would degrade the melt, moisture leaves marks on the inner wall, neither is used. The gas supply must be filtered and dried; clogged gas needles are mostly oil and water from the supply (equipment and material-maker data govern).

#### Typical defects
Blow-through: short shot too small or pressure too high, gas punches out the flow front, breaking the surface. Fingering: gas advances unevenly along multiple paths, wall thickness uneven in finger patterns. Channel not complete: insufficient gas, the hollow runs short. Surface flow marks: gas advance leaves dull gloss tracks. Gas-assist defects cluster around "the push relation between gas and melt" — a new family beyond ordinary molding defects.

Sorting defects by "the push relation between gas and melt" into three types gives the fastest diagnosis: gas runs too fast (blow-through, finger penetration, bulges — over-short shot, excessive pressure, insufficient end sealing); gas fails to reach (insufficient hollowing, residual sink marks — too small a short shot, low pressure, too long a delay sealing the channel, low mould temperature); gas runs astray (gas turns into thin walls, finger marks on the inner wall — branched or dead-end channels, uneven wall thickness, badly placed needles). Another family comes with the gas system itself: dimples and scuffing at the needle, clogged needles causing intermittent under-hollowing, and incomplete venting causing bulging after demoulding. On the floor, first section the part and look at the cavity: is the section round, is the residual wall even, is the length enough — then go back to the curves.

#### Quality inspection and acceptance
Gas-assist part inspection has three layers: appearance, interior, performance. Appearance looks at sink marks, flow marks, needle marks and flash; the interior is measured by sectioning or industrial CT — cavity length, residual wall thickness and uniformity; an off-centre cavity or a cavity breaking into a thin wall is rejected; performance follows the drawing for assembly, air-tightness (for hollow-channel parts) and mechanical sampling. Criteria follow the drawing, process documents and technical agreement: minimum residual wall thickness, hollowed length, and critical mating faces not falling in the channel section should all be written into the drawing. Weighing is the cheapest daily monitor — a weight jump often precedes appearance defects.

#### Boundary
This card covers only nitrogen gas-assisted injection of thermoplastics: channels and needles, the three process routes, parameter timing, defects and inspection. The basics of ordinary injection (plasticising, shrinkage, warpage) belong to [[injection-molding]]; two-shot and overmoulding to [[two-shot-molding]] and [[insert-molding]]; blowing hollow containers to [[blow-molding]]; microcellular and chemical foaming to [[foaming]]; metal powder injection moulding to [[metal-injection-molding]]. Water assist is the water-medium variant of the same principle and does not get its own card.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Gas-assist injection: part of the melt is injected first, then high-pressure gas hollows the thick wall along the channel, the melt seating on the cavity wall against sink marks">
  <rect x="110" y="58" width="40" height="110" fill="var(--gray-4)" opacity="0.4"/>
  <rect x="250" y="58" width="40" height="110" fill="var(--gray-4)" opacity="0.4"/>
  <path d="M150 84 h100 v10 h-100 Z" fill="var(--orange)" opacity="0.9"/>
  <rect x="150" y="118" width="100" height="34" fill="var(--surface)" stroke="var(--border)"/>
  <path d="M150 118 h100 v8 h-100 Z" fill="var(--orange)" opacity="0.9"/>
  <path d="M150 144 h100 v8 h-100 Z" fill="var(--orange)" opacity="0.9"/>
  <rect x="176" y="122" width="48" height="22" rx="4" fill="var(--brand)" opacity="0.55"/>
  <path d="M226 133 h30 M246 125 l12 8 -12 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="112" y="46">Fixed half</text>
    <text font-size="12" x="252" y="46">Moving half</text>
    <text font-size="12" x="126" y="106">Melt (short shot)</text>
    <text font-size="12" x="256" y="128">High-pressure gas →</text>
    <text font-size="12" x="168" y="188">Channel hollows the core</text>
    <text font-size="12" x="10.6" y="221.4">Short shot and gas timing are the soul: over-hollow pierces</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="272" y1="140" x2="230" y2="134"/>
    <line x1="186" y1="182" x2="196" y2="150"/>
  </g>
</svg>
```

### 一句话
Short-shot the melt first, then gas hollows the thick wall along the channel — sink marks and distortion solved together.

### 使用场景
**什么时候用**
- Thick grips and handles (sink-mark sensitive) — gas assist's classic ground
- Large flat, long-flow parts (gas assists flow)
- Hollow thick parts wanting material saved with stiffness kept
- Long thick parts with high appearance demands — take the overflow or melt push-back route so flow marks stay controllable
- Profiled hollow tubes and bent tubes (the channel is the bore)

**什么时候不用**
- Thin-wall parts — ordinary molding handles them directly
- Small batches — gas systems and tryout cost will not pay
- Simple ordinary parts — the process complexity is not worth it
- Uniform-thickness plates — no thick wall to hollow; gas assist only adds complexity
- Parts needing an absolutely smooth or precise bore — the gas free surface is uncontrollable and the inner wall shape varies

### 主线位置
当前: 1
标题: Gas-assist cycle
说明: Short shot — blow — hollow; timing decides all

1. Short shot —— melt fills only part of the cavity
2. Gas in —— high-pressure nitrogen enters the melt's channel
3. Push and hollow —— gas drives melt to the end, hollowing the core
4. Hold and cool —— gas pressure holds while the part sets
5. Vent and eject —— release the gas, open, take the part

### 容易混淆
- vs **Injection Molding**：solid vs hollowed — ordinary molding's thick walls always sink (long cooling time); gas assist hollows the thick core (material saved, sinks prevented, cooling sped up); thick walls are the divide. The difference is internal structure and process complexity.
- vs **Two-Shot Molding**：hollowing vs combining — gas assist solves "wall thickness and shrinkage", two-shot solves "material and color combinations"; the two are upgrades of injection molding in different directions. The difference is process purpose.
- vs **Water-Assist Injection Molding**：the medium — water assist uses water (faster cooling, bigger rounder bores, recyclable medium); gas assist uses nitrogen (mature, universal); large-bore tubes favour water. The difference is heat-transfer efficiency and bore capability.
- vs **Microcellular Injection Molding**：macro cavity vs micro cells — gas assist hollows the thick centre into one through cavity, microcellular molding dissolves gas into the melt and precipitates countless cells; both cut weight, for different purposes.
- vs **Blow Molding**：hollowing inside the injection cavity vs blowing a parison — blow molding makes a tube first and blows it into a hollow container; gas assist only hollows the thick section of an injection-moulded part, its outer surface still set by filling.

### 选择题
Long thick handles like automotive door pulls commonly use gas assist. Which two pain points does it directly solve?
- A. Color and gloss
- B. Thick-wall sink marks and long cooling — hollowing turns the thick part thin-walled: sinks vanish, cooling and material both saved
- C. Die life and clamp tonnage
- D. Venting and ejection
答案: B
解析: A handle's "thick and long" makes ordinary molding sink and run slow — gas hollows along the handle core, turning the thick part into a thin-walled shell with a cavity; both pain points solved at once; the other options are secondary factors.

### 接下来学什么
- [[injection-molding]] —— the family base: injection molding
- [[blow-molding]] —— another kind of "blow": hollow containers
- [[two-shot-molding]] —— injection's other upgrade: two-shot
- [[foaming]] —— also gas-based weight saving: foam molding
- [[industrial-ct]] —— the cavity is invisible: industrial CT sampling
