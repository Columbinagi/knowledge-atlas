## 326. Wire EDM

- id: `wire-edm`
- 主题: `t3`

### 你可能会说

> Odd holes in hardened plate — run the wire.

### 是什么
Wire EDM discharges between a continuously traveling wire and the work, eroding along an NC path — cutting any contour into hardened steel; the mainstay of die cavities, precision gauges and odd holes.

Wire EDM produces no mechanical cutting force: it pits the material away with one tiny discharge after another, so hardness is almost no limit — the gates are electrical conductivity and precision requirements.

### 别名
Wire EDM (WEDM)、EDM wire cutting、Slow-travel/fast-travel wire (by wire speed)

### 正文分点
#### Principle
A fine wire (brass or coated, tenths of a millimeter) travels continuously under tension, holding a discharge gap to the work; the NC system drives the work (X/Y interpolated) along the path and the wire "saws" a 2D contour — the wire's path is the cut, and a taper unit adds slanted faces (different top and bottom profiles). Dielectric (deionized water on slow-travel machines) flushes the debris. Kin to sinker EDM (both erode by discharge), the difference is "the electrode": the sinker photocopies 3D cavities with a block; the wire walks a 2D path — an "infinitely long electrode" (the wire renews continuously), so wear never touches precision.

The discharge is pulsed: the dielectric separates wire from work while a servo holds the gap at a dozen-plus to several tens of microns (typical magnitude); when the voltage breaks the gap down, the channel temperature flashes to tens of thousands of degrees Celsius, a small patch of the work surface melts and vaporizes, and the expanding dielectric flushes the debris away. One pulse leaves only a pit a few microns to a few tens of microns across; the wire "gnaws" the whole slot out only by stacking tens of thousands to hundreds of thousands of pulses per second.

So accuracy rests not on tool rigidity but on the wire's geometric position, the gap servo, and — on slow-travel machines — zero wire wear. The machine governs the wire; it does not govern the stress released inside the work.

#### What it makes
2D contours in hardened stock: blanking-die punches and dies (cutting edges after hardening — "harden first, machine second" incarnate), precision gauges, odd through-holes, narrow slots (width = wire + twice the gap), hardened gears, extruder screen holes. Thickness from tenths of a millimeter to hundreds in conductors. Precision: slow-travel machines reach micron-class (thousandths), low roughness (multi-pass skim cuts). Limits: through-holes and contours only (no blind cavities — the wire must thread through), conductors only, slow (square millimeters per minute).

#### "Cut after hardening" rewrote die making
The old die logic: rough with stock → quench distorts → grind to shape, slow and laborious. Wire EDM made "cut the final contour after hardening" real — roughing before quench leaves only wire stock, and the distortion is cut away in one pass. This rewrite of process order is wire EDM's core gift to the die industry, letting precision blanking dies' punch-die clearances shrink to the minimum (fit precision guaranteed by the machine).

More crucially, cutting force is nearly zero: only then do thin-walled, slender, springy hardened parts dare be finished at final hardness — grinding on a thin wall readily heats it, tempers it back and lets the work deflect. The price is time: wire EDM runs at square millimeters per minute, so it can only take the contour's last cut.

#### Typical defects
Recast layer: the discharge's re-melted skin (white layer) — demanding faces remove it. Wire breaks: tension, shorts or poor flushing; after a break, re-thread at the seam and resume. Taper error: upper/lower guide misalignment. Striations: travel speed and flushing issues, vertical streaks on walls. Slow-travel multi-pass cutting (rough — skim one — skim two) is the standard flow against striations and for precision.

Two more shop-floor regulars: cut distortion (out of tolerance after the cut while the machine re-checks within spec — usually residual stress release) and a darkened surface with local pitting (dirty dielectric, conductivity out of control or a clogged nozzle). Troubleshoot in the order surface first, then size, then wire and dielectric.

#### Wire diameter, gap and kerf
The kerf is always wider than the wire: the slot width roughly equals wire diameter plus the gap on both sides, plus skim allowance on finish passes. A common 0.25 mm wire roughs a kerf around 0.3 mm (indicative). The program gives the wire's center path, and the machine offsets it outward by half the kerf per the wire diameter — a wrong compensation shifts the whole contour by a fixed amount, which is the easiest error to catch.

Wire diameter is a process parameter: 0.2–0.3 mm for conventional dies, thin wire around 0.1 mm for narrow slots and small radii, 0.02–0.05 mm extreme-fine wire for micro work; the finer the wire, the smaller the internal corner it can cut, but the lower the current, the slower the cut and the more break-prone the wire. Taper comes from offsetting the upper and lower wire guides; common machines are rated around ±15° (see the machine spec).

#### Fast-travel vs slow-travel: two machines, two precision tiers
The shop floor runs two routes. Fast-travel wire runs molybdenum wire back and forth in emulsion, reusing the wire again and again; machines and consumables are cheap, and accuracy typically sits in the hundredth-to-several-hundredth-of-a-millimeter class. Slow-travel wire runs brass or zinc-coated wire one way, once, with deionized water, and skims its way to micron-class accuracy and tenth-of-a-micron surfaces.

The core difference is whether the wire is reused: on fast-travel, wire diameter wears and straightness degrades, so the compensation value drifts with time; on slow-travel, every pass gets a fresh wire and wear never accumulates — the "infinitely long electrode" holds literally only on slow-travel. Micron-class fits go slow-travel; ordinary odd holes are fine on fast-travel.

#### Multi-pass cutting: rough cut vs skim passes
Slow-travel typically runs "one rough, several skims": the rough cut strips the stock at high current and high efficiency, leaving a skim allowance of a few hundredths to a few tenths of a millimeter on the wall (typical magnitude); then one to three skims re-walk the same path, each shaving a very thin layer at progressively lower energy and correcting the rough cut's size and squareness.

The more skims, the closer the size to nominal and the brighter the surface — at a multiplying cost in time, so second and third skims are reserved for cutting edges and critical fits. The rule: energy follows precision — rough cuts use wide pulses and high current; skims use narrow pulses and low current.

#### Stress relief: wire EDM's most covert size killer
Wire EDM has no cutting force, yet it cannot dodge residual stress. The rough cut digs the material away bit by bit, the original stress balance breaks, and the part deforms slowly: the kerf opens or closes, long parts bow, frame-shaped parts shift diagonally. The signature is a machine that checks out and a part that is out of tolerance — and the second part off the same program may come out fine.

The countermeasure is process order: temper after quenching as specified to relieve stress; leave enough skim allowance so the deformation happens first; cut symmetrically or in blocks; leave connecting tabs outside the contour to "tie" the part down and sever them only at the very end. Precision parts often split into "rough cut — stress relief — skim".

#### Thread holes and start points
Wire EDM starts from a thread hole: the wire has to pass through the work before it can walk a closed contour. Put the hole in the scrap area inside or outside the contour, at a millimeter-class safety distance from the contour (indicative), clear of sharp corners and thin walls; drill it on a small-hole EDM or a drill press, slightly larger in diameter than the wire. The start point is best placed mid-way along a straight segment, to hide the seam.

Sequence inner holes before the outer profile, small before large, so the part never loses its support mid-cut and shifts or drops — a dropped part snaps the wire instantly: at best a re-thread, at worst scrap. Parts that must keep their strength get connecting tabs on the contour, cut one by one at the end, with the tabs' number and position set by stiffness.

#### Surface integrity: white layer and HAZ
Discharge is a local thermal process at over ten thousand degrees Celsius, so the cut wall is no longer parent metal: the outermost recast layer (white layer) forms as molten metal solidifies fast, typically a few microns thick, hard and brittle and often micro-cracked; inboard of it lies the heat-affected zone. Cutting edges and fatigue parts are the most sensitive — spalled white layer becomes abrasive particles, micro-cracks become fatigue origins.

Two remedies: low-energy skims squeeze the white layer to its thinnest, or follow-up polishing, lapping, shot peening or electropolishing takes it off. Carbide needs care: the discharge preferentially erodes the cobalt binder, leaving a cobalt-depleted brittle skin that chips in service. Cutting edges and sealing faces must have it removed.

#### What it can and cannot cut
The first gate is conductivity: metals, carbide and conductive sintered bodies such as graphite can be cut; ceramics, glass, plastics and most composites do not conduct — they belong to laser, waterjet or grinding. The second gate is "through": only through-holes and through-contours; blind cavities belong to sinker EDM.

Each material has its own temper: hardened steel cuts best; carbide cuts but slowly, is white-layer-sensitive and crack-prone; aluminium melts low, tends to stick to the wire, and its oxide film makes the discharge unstable; pure copper and brass conduct heat too fast, so erosion efficiency is low; titanium and heat-resistant alloys tend to crack and form a hardened layer after discharge. Surfaces with an insulating coating or thick oxide scale must be ground back to base metal first.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Wire EDM: the traveling wire discharges against the work, eroding an odd contour along the NC path">
  <rect x="112" y="66" width="180" height="126" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <circle cx="210" cy="26" r="12" fill="var(--gray-4)" opacity="0.5"/>
  <circle cx="210" cy="200" r="12" fill="var(--gray-4)" opacity="0.5"/>
  <line x1="210" y1="38" x2="210" y2="188" stroke="var(--brand)" stroke-width="1.6"/>
  <line x1="210" y1="66" x2="210" y2="192" stroke="var(--orange)" stroke-width="3" opacity="0.55"/>
  <g stroke="var(--orange)" stroke-width="1.6" fill="none">
    <path d="M206 100 l6 6 l-4 5 l5 6"/>
  </g>
  <path d="M298 130 h26 M312 122 l12 8 -12 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="238" y="14">Guide (wire travel)</text>
    <text font-size="12" x="230" y="70">Wire + pulsed discharge</text>
    <text font-size="12" x="286" y="112">Path feed →</text>
    <text font-size="12" x="120" y="52">Hardened work</text>
    <text font-size="12" x="64" y="208">Harden first, cut after — the die's standard order</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="140" y1="46" x2="128" y2="62"/>
  </g>
</svg>
```

### 一句话
A traveling wire discharges "cuts" any contour out of hardened steel — it rewrote die making's process order.

### 使用场景
**什么时候用**
- Hardened-steel precision contours: blanking edges, gauges, hardened gears
- Carbide and special alloys' odd profiles
- Micron-class through-holes and narrow slots (slow-travel)
- Thin-walled, slender, distortion-prone hardened parts — the discharge applies no cutting force
- Parts with slanted walls or different top/bottom profiles cut in one clamping

**什么时候不用**
- Bulk rapid blanking — laser and plasma are far faster
- 3D cavities — the wire only walks paths; sinker EDM
- Non-conductors — ceramics and plastics go grinding, laser or waterjet
- Blind holes and blind slots — the wire cannot get in
- Big parts where only the contour matters and accuracy is loose — milling or flame cutting is cheaper

### 主线位置
当前: 1
标题: Wire EDM flow
说明: Thread — align — cut — skim, four beats

1. Drill the thread hole —— a start hole inside the contour, by EDM or drill
2. Thread and align —— wire through, tensioned, datum edges trued
3. Main cut —— one pass along the path, skim stock left
4. Skim passes —— slow-travel second and third cuts polish the walls
5. Remove and inspect —— slug out; measure size and surface

### 容易混淆
- vs **Sinker EDM**：a 2D wire path vs 3D electrode copying — wire EDM cuts through-contours (the wire must pass through); sinker makes blind cavity faces; "through goes wire, blind goes block". The difference is dimensionality and electrode form.
- vs **Laser Cutting**：erosion vs thermal cutting — wire EDM cuts any hardness of conductor at micron precision but slowly; laser is fast, conductor-agnostic, with a big HAZ and trouble on very hard stock; precision hardened goes wire, thin-sheet fast goes laser. The difference is precision and efficiency tiers.
- vs **Sawing**：erosion vs mechanical — band saws are fast but coarse and hardness-limited; wire EDM is slow but micron-true and hardness-blind; stock cutting goes to the saw, precision contours to the wire. The difference is precision and hardness domain.
- vs **Waterjet Cutting**：cold cutting vs electro-erosion — waterjet is conductor-agnostic and cuts non-metals and thick plate, but its kerf tapers and its precision trails slow-travel wire; wire EDM is accurate but conductors only. Non-metal thick plate goes waterjet, conductive precision parts go wire. The difference is material domain and kerf quality.

### 选择题
Why are blanking-die punches and dies wire-cut to their final edges only after hardening — why that order?
- A. Wire EDM will only start after heat treatment
- B. Quenching distorts — remove most stock first, harden, then cut the exact contour in one pass; the distortion is "cut away"
- C. Hardened material uses less electricity
- D. Wire EDM cannot cut soft material
答案: B
解析: Wire EDM's pairing of "hardness-blind + micron precision" lets it form directly after hardening — cutting away heat-treatment distortion and decarb in one pass; that is die making's "harden then cut" logic; wire EDM cuts soft and hard alike (D wrong), and the order serves distortion management (A wrong).

### 接下来学什么
- [[edm-sinking]] —— the EDM family's cavity expert
- [[fine-blanking]] —— wire EDM's downstream product: fine-blanked parts
