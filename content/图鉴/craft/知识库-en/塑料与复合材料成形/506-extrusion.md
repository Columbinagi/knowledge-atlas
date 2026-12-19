## 506. Extrusion (Plastics)

- id: `extrusion`
- 主题: `t5`

### 你可能会说

> Kilometers of pipe needed — the extruder never sleeps.

### 是什么
Plastics extrusion continuously pumps plasticized melt from a die through the screw and cools it into constant-section stock — the way of plastic pipe, sheet, film, filament and profiles; the plastics world's "continuous production line". Once started it runs for days: the die fixes the section, length has no limit and output is counted in tonnes — it is one of the highest-volume forming methods in the plastics industry.

### 别名
Extrusion molding、Extrusion forming、Extrusion (the Taiwanese-industry term)、Plastics extruding

### 正文分点
#### Principle
Pellets enter the barrel from the hopper; the screw conveys, melts, homogenizes and pumps them forward — the melt passes continuously through the die, and the exiting "hot strand" carries the die's cross-section; it solidifies in the sizing die, the puller draws it off at constant speed and it is cut to length. "Continuous" is the essential divide from injection molding: injection stops per piece, extrusion runs day and night — one line, kilometers of stock. Die shape = product section; change product, change the die head.

The screw is divided axially into feed, compression and metering zones: the feed zone pushes cold resin forward, the compression zone (shallower flights) compacts, shears and melts it, and the metering zone homogenizes and pressure-stabilizes the melt before it enters the die. Half the plasticizing heat comes from barrel heaters, half from screw shear friction — plastics conduct heat poorly, so the core melts slowly from outside heat alone; "melt temperature" does not equal "barrel set temperature".

Two flows rule the melt in the screw: screw drag pushes it forward (drag flow), die resistance pushes it back (pressure flow), and actual output is the difference. The larger the head resistance and the lower the viscosity, the larger the backflow — the intersection of the "screw characteristic line" and "die characteristic line" is the line's real operating point; change the die or the screen pack and output and melt temperature move too. The melt also shear-thins and recovers elastically on leaving the die — die swell follows from that.

#### What it makes
Constant-section plastics stock: pipe (PVC water and drainage pipe, PE gas pipe), sheet and bar, film (blown film — a tube blown out; cast film — a flat die onto chilled rolls), profiles (window profiles, gaskets), monofilament and netting, wire and cable covering (cable extrusion — the conductor passes through the die and gains an insulation layer). The section's "complexity ceiling" is high (multi-chamber profiles) and length is unlimited. Dimensional accuracy: wall and OD are closed-loop controlled by the sizing die and pull speed (tenths of a millimetre). Volume: mass production by nature (line output counted in kilograms per hour) — small runs are uneconomical.

Extruded parts on a car are almost all "stock": weather seals (EPDM, TPV), wire insulation (PVC, XLPE, PP), multi-layer co-extruded oil and coolant lines (PA, PP, PVDF), PP foam sheet for door panels and headliners. Co-extrusion lets one tube carry barrier, pressure and temperature duty at once, with a tie layer holding the different materials together.

#### Pull speed and the melt's "die swell"
Leaving the die the melt swells ("die swell" — elastic recovery makes the section larger than the die): the sizing die's dimensions and pull speed compensate together — pull faster and the strand is drawn thinner. The swell ratio depends on the ratio of die residence time to the material's relaxation time: a longer die land and slower extrusion give smaller, steadier swell; low melt temperature and high molecular weight give more swell. Dies are designed with swell compensation; on a die trial the "free strand" is pulled first to measure swell, then dimensions are set. This "die — sizing — puller" interlock is extrusion's core tuning object: uneven walls and dimensional drift are mostly traced to these three.

The final dimensional account is mass conservation: output divided by pull line speed equals cross-section area times density. Pull faster than output and the section is drawn thin; pull slower and material piles up thicker. "Die sets the shape, sizing sets the OD, the puller sets the draw-down" — each owns one part. Tuning watches the stability of the "continuous state", not the single piece as in injection molding.

#### Typical defects
Uneven wall: uneven die gap or skewed pulling — the pipe wall is thick on one side and thin on the other. Surface roughness (sharkskin): a speed-temperature mismatch leaves a sharkskin pattern on the surface. Bubbles and burnt specks: moisture in the resin or material overheated while resident (black specks, discoloured streaks). Dimensional drift: pull-speed or melt-pressure fluctuation.

Sharkskin and melt fracture must be told apart: sharkskin is surface-layer instability at the die exit — raising die temperature, slowing down or changing die material usually suppresses it; melt fracture (bambooing, ripples) is elastic instability of the whole stream, appearing mostly when extruding too fast through too short a die — only slowing down or changing die geometry helps. They look alike but the remedy is the opposite.

Gels are unmelted particles from poor plasticizing — check melt temperature and screw shear; eccentricity and ovality come from die and sizer misalignment and uneven vacuum, showing as uneven wall. Internal-stress cracking mostly follows too-rapid cooling and a large temperature gradient across a thick wall — PE pipe's longitudinal cracks and whitened socket ends are both this. Extrusion QC is "inline continuous inspection" — diameter and wall gauges monitor online, and a defect found scraps the whole segment.

#### Key parameters and typical magnitudes
The following are typical magnitudes (indicative); the material data sheet and the process card govern:
- Screw L/D: commonly 20–30; compression ratio (flight-depth ratio) 2.5–4 (indicative).
- Barrel temperature zones: 3–6 zones, low at feed, rising through compression, highest at metering and the die; die temperature is often controlled separately (indicative).
- Melt temperature: soft PVC about 160–190°C, PE about 180–220°C, PP about 200–230°C, ABS about 200–240°C, PA about 240–280°C, PC about 280–300°C (indicative).
- Melt pressure: commonly from ten-odd to tens of MPa, higher on thin-wall, high-speed lines (indicative).
- Output: tens of kg/h on small lines, hundreds of kg/h up to tonnes on large pipe lines (indicative).
- Pull speed: a few metres per minute for pipe, tens to hundreds of metres per minute for cable covering (indicative).
- Vacuum sizing: vacuum commonly on the order of 0.02–0.06 MPa; cooling troughs a few to a dozen-odd metres long (indicative).
- Drying: hygroscopic resins such as PA, PC and PET must be dried, commonly on the order of 80–120°C for 2–4 h (indicative).

#### Materials and selection
Extrusion's first demand is long-term stable plasticizing — a resin with poor thermal stability decomposes if left in the barrel. PVC is the classic case: its processing temperature sits close to its decomposition temperature, stabilizers and internal/external lubricants stretch the window open, and rigid pipe is extruded directly from dry blend; incomplete purging puts black specks through the whole line. Polyolefins are the opposite: PE and PP are thermally stable and strongly crystalline; PE pipe grades are selected by long-term hydrostatic strength (classes such as PE80, PE100 — per the product standard and material data sheet), and PP-R serves hot-water pipe. ABS and PC go to profiles and sheet, PA and POM to rod stock; cable insulation commonly uses XLPE, which after extrusion must be crosslinked (peroxide, silane or irradiation), the degree of crosslinking setting the temperature class; car weather seals use EPDM and TPV. Additives and regrind are the hidden line: fillers change shrinkage and stiffness, flame retardants narrow the temperature window, and regrind ratio affects colour and long-term strength (automotive parts usually have limits — the customer specification governs).

#### Process window
Start-up sequence matters: heat up and hold long enough first (a cold screw turned hard will twist off), then start at low speed and raise it gradually; look at swell and surface on the free strand first, then thread the sizer, switch on vacuum and pulling, and finally cut to normal. On shutdown, especially on a PVC line, purge the machine — never let resin sit in a hot barrel. The temperature profile is the skeleton: too hot in the feed zone and the screw "bites" (melting starts in the feed section and the screw slips, conveying nothing); too cold in the metering zone and die and the surface roughens and melt fracture appears. Screw speed and output are roughly linear, but higher speed adds shear heat, so "output vs temperature" is a seesaw; screen packs and melt pumps raise back pressure and steady output, at the cost of screen-change downtime and energy. The criteria are plain: a smooth strand with no bambooing or burnt specks, small inline dimensional fluctuation, steady gram-per-metre, no drift over hours of running; and after a resin, die or ambient change, re-confirm the first piece.

#### The die and sizing are the other half
The die is extrusion's "mold": pipe uses a mandrel type (outer ring plus mandrel), sheet and cast film a T-slot or coat-hanger flat die (the manifold spreads melt evenly across the width), blown film a spiral mandrel, profiles a shaped manifold, and cable a crosshead (the conductor enters from the side). Die design grabs two things: uniform velocity across the flow channel — equal residence time everywhere, or thickness and colour vary; and a long enough land — to build pressure and press out swell. Ahead of the die sit the screen pack and breaker plate, straightening the rotating flow and catching contaminants. After the die comes sizing: vacuum sizing sleeves for pipe, vacuum sizing dies plus water troughs for profiles, chill rolls for film, water troughs for cable. Then come pulling, cutting or winding, printing and inspection — the synchronisation of the auxiliaries (tension among puller, cutter and winder) decides whether the line runs steadily.

#### Inspection and acceptance
Inline inspection is the main act: diameter gauges measure OD and ovality, ultrasound measures wall thickness, a gram-per-metre scale weighs each metre, β-ray or capacitance gauges measure film thickness, X-rays measure cable eccentricity — all feeding closed loops that adjust pull and vacuum. Offline acceptance depends on the product: pipe gets hydrostatic (hoop stress) testing, falling-weight impact, longitudinal reversion and Vicat softening; film gets tensile, tear, heat-seal and haze tests; cable gets voltage withstand, insulation resistance and ageing; weather seals get compression set. First-piece confirmation plus batch sampling; the governing criteria are the drawing, the product standard and the technical agreement.

#### Boundary
Boundary: this card covers only continuous extrusion of thermoplastics (pipe, sheet, film, profiles, cable covering). Flat cast film belongs to [[cast-film-extrusion]], blow molding to [[blow-molding]], calendering to [[calendering]], composite pultrusion to [[pultrusion]], discrete plastic parts to [[injection-molding]], thermosets to [[compression-and-transfer-molding]], and welding of extruded parts to [[hot-plate-welding]]; screw and barrel design is out of scope.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Extrusion: the screw continuously plasticizes melt pushed through the die, cooled, sized and pulled into constant-section stock">
  <path d="M46 14 h28 l-7 18 h-14 Z" fill="var(--surface)" stroke="var(--border)"/>
  <rect x="42" y="56" width="150" height="34" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="48" y="66" width="136" height="14" fill="var(--orange)" opacity="0.85"/>
  <path d="M56 66 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14" fill="none" stroke="var(--brand)" stroke-width="1.4"/>
  <rect x="192" y="52" width="26" height="42" rx="3" fill="var(--gray-4)" opacity="0.45"/>
  <rect x="218" y="64" width="90" height="18" fill="var(--orange)" opacity="0.85"/>
  <rect x="312" y="52" width="60" height="42" rx="3" fill="none" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <path d="M342 108 v-10 M335 104 l7 -7 7 7" stroke="var(--brand)" stroke-width="1.8" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="34" y="10.8">Hopper</text>
    <text font-size="12" x="70" y="112">Screw plasticizes</text>
    <text font-size="12" x="180" y="42">Die (sets section)</text>
    <text font-size="12" x="238" y="102">Profile runs out</text>
    <text font-size="12" x="318" y="44">Cool + pull</text>
    <text font-size="12" x="23.8" y="208">Die swell: size the die for it — faster pull, finer piece</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="230" y1="48" x2="208" y2="58"/>
    <line x1="336" y1="98" x2="336" y2="100"/>
  </g>
</svg>
```

### 一句话
The screw pumps melt through the die continuously — pipe, sheet, film, filament and profiles: the plastics world's continuous line.

### 使用场景
**什么时候用**
- Continuous constant-section stock: pipe, sheet, film, profiles, covering
- Cable jacketing and other combined "cover-as-it-runs" forming
- Multi-layer co-extruded pipe and film: barrier, heat and pressure carried by separate layers
- Long stock for cars: weather seals, wire insulation, oil and water lines

**什么时候不用**
- Discrete parts — injection molding (extrusion makes stock, not parts)
- Variable sections — extrusion's section is constant
- Small batches of special sections — die and sizing tooling will not pay
- Hollow containers — blow molding; open thin shells — thermoforming

### 主线位置
当前: 1
标题: Extrusion line
说明: Plasticize — die — size — pull, in one flow

1. Feed and plasticize —— the screw melts and homogenizes the melt
2. Extrude —— melt through the die head takes the section
3. Size and cool —— vacuum sizing sets dimensions, water cools solid
4. Pull and measure —— constant-speed pull with inline diameter feedback
5. Cut or wind —— cut to length or wind onto rolls

### 容易混淆
- vs **Injection Molding**：continuous vs intermittent — extrusion makes "stock" (pipe, sheet, film, profiles); injection makes "parts" (housings, gears); both share the screw-plasticizing principle but the line forms differ entirely. The difference is output form and tempo.
- vs **Metal Hot Extrusion**：same word, different trades — metal extrusion pushes metal stock (huge deformation resistance); plastics extrusion pumps melt (continuous); Chinese uses the same verb for both. The difference is material state and equipment.
- vs **Blown and Cast Film**：two film routes off the extruder — blown film inflates a tube (biaxial orientation, width by air); cast film lays flat from the die onto rolls (even gauge, better optics); packaging film picks by use. The difference is how the film forms.
- vs **Calendering**：die sets the shape vs rolls press it thin — extrusion fixes the section with a die (pipe, profiles); calendering presses a whole web thin through a series of roll gaps (wide film and sheet); "profiles and pipe run on the extruder, wide web on the calender". The difference is the forming geometry.

### 选择题
Why must an extrusion line's dimension control be "closed-loop online" (inline diameter feedback adjusting pull speed)?
- A. Inline gauges are cheap
- B. Die swell plus draw-down together set final dimensions — with any small melt fluctuation, only real-time closed loop holds the size steady; offline sampling means the whole run is lost by the time it is found
- C. Inline sensing looks good
- D. The puller must keep turning
答案: B
解析: Extrusion is continuous — "stability trumps all"; the smallest melt temperature or pressure fluctuation becomes dimensional drift, and closed-loop feedback is the only guarantee; on a continuous line, offline sampling equals whole-run scrap risk (the key quality-management difference from intermittent injection molding).

### 接下来学什么
- [[blow-molding]] —— extrusion meets blowing: extrusion blow molding
- [[injection-molding]] —— the other pole of plastics parts: injection molding
- [[cast-film-extrusion]] —— the flat-film branch: die-cast onto the chill roll
- [[calendering]] —— pressed thin through roll gaps: the other continuous line for wide web
- [[pultrusion]] —— composite profiles pulled continuously: the extrusion line's composite cousin
