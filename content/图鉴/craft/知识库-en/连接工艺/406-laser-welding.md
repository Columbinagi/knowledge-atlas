## 406. Laser Beam Welding

- id: `laser-welding`
- 主题: `t4`

### 你可能会说

> A weld a millimeter wide with no distortion allowed — send in the laser; yet open the fit-up a little and it will not weld at all.

### 是什么
Laser beam welding joins metal with a sharply focused laser beam — extremely high energy density, very narrow welds, minimal distortion, high speed; the premium choice for precision welding and high-volume lines. Its physical signature is the "keyhole effect": the metal is vaporized into a deep hole, the beam reaches down along its walls, and the melt solidifies behind it into a deep, narrow weld. The price is a mercilessly tight fit-up and heavy investment in machines and tooling.

### 别名
Laser welding、LBW、Laser beam welding、Laser keyhole welding (keyhole mode)

### 正文分点
#### Principle
The laser focuses to a spot tenths of a millimeter across, energy density on the order of megawatts per square centimeter — metal vaporizes instantly into a "keyhole", the laser reaching deep along it, the hole walls melting continuously and the melt solidifying behind, forming a deep-narrow weld (keyhole mode; at low power it is conduction mode, shallow). Energy density decides weld shape: the keyhole lets laser welding lay deep, narrow welds extremely fast — low heat input, low distortion, narrow HAZ. "The keyhole effect" is laser welding's (and EB welding's) physical signature.
Why deep penetration sustains itself: inside the keyhole the beam reflects repeatedly off the walls, and absorptivity climbs from the tens of percent of a flat cold surface toward near-total absorption — the deeper the hole, the more it absorbs, a self-sustaining feedback. But the keyhole is held open by vapor recoil pressure: any fluctuation in power, speed or gas collapses it and rolls vapor and shield gas into the pool — the origin of porosity and spatter. Heat input is read as line energy: power divided by speed, 4 kW at 4 m/min gives roughly 60 J/mm (calculated value) — an order of magnitude below arc welding at the same depth, which is where the small distortion comes from.

#### Two modes: conduction and keyhole
Power density is the dividing line between the two modes: at the order of a hundred kilowatts per square centimeter the metal only melts and heat spreads by conduction, giving a shallow, rounded weld — conduction mode; raise it to the megawatt-per-square-centimeter order and the metal vaporizes a keyhole with the beam reaching down it — keyhole mode. One machine switches between them by changing spot size, defocus and speed. Conduction mode suits thin-sheet lap welds and hermetic sealing: shallow, with slightly better gap tolerance; keyhole mode suits single-pass full-penetration welds: penetration can be several times the weld width, but keyhole instability brings porosity and spatter along.

#### What it makes
Precision and high-flow welding: automotive body laser blanking (dissimilar-thickness sheets butt into one blank), transmission gears and synchronizer rings, battery tabs and cell sealing, sensor sealing, medical devices, jewelry. Thickness tenths of a millimeter to a dozen-plus (thicker wants EB). Weld quality: deep and narrow, narrow HAZ, small distortion, fast (meters a minute) — clear speed advantage on volume lines. Demands: tight fit-up (gaps slump — "wire-fed laser" or "hybrid laser" as remedies), surface reflection (aluminum/copper hard — high reflectivity), dear machine and tooling. "Fit-up precision" is laser welding's first constraint.
Cars are the largest user base: body-in-white tailor-welded blanks (sheets of different thickness and strength butt-joined before stamping), transmission gears and synchronizer rings; roof and tailgate seams are laser-brazed with copper-based filler for a flush finish. Electrification is the second main line: battery tabs and busbars, cell can sealing, vent and fill-port sealing, hairpin stator ends, e-drive housing and sensor sealing — all thin, dense and leak-tight. Thin sheet runs at over ten meters a minute; thick plate drops to a few (typical magnitudes).

#### Laser hybrid welding: laser + arc
Pure laser is gap-sensitive with poor bridging — put an arc (MIG) behind the laser, both sharing one pool: the laser delivers depth, the arc bridges and widens, gap tolerance jumps, and the wide-top narrow-bottom profile stabilizes. Thick plate (ship, pipe) uses hybrid to balance depth and efficiency. "Hybrid" is laser welding's engineering answer to thick structures.
The parameters gain a few more degrees of freedom: separation and angle between laser and arc (typically millimeters up to a dozen-plus, set by trials), power split, arc leading or trailing; the price is two sets of equipment and coupled parameters, one notch harder to commission. Thin precision parts still go pure laser.

#### Process window: six parameters
Six variables bound the process window: power, speed, spot diameter, defocus, shield gas, fit-up. Power and speed set line energy and depth: at fixed power, faster means shallower, and once the keyhole cannot keep up the weld lacks penetration; too slow elongates the pool and piles up heat input — sag, undercut and distortion follow. Tuning normally starts from plate thickness to fix power and spot, then speed, and finally defocus and shield gas to trim the bead shape.
Defocus is the focal position relative to the work surface: focus at or slightly below the surface (negative defocus) gives maximum depth and the most stable keyhole, common on thick plate; thin sheet often uses positive defocus to enlarge the spot and lower power density, preventing burn-through and spatter. A smaller spot is not always better: it penetrates hard but tolerates gaps poorly; ring and dual spots trade spot shape for keyhole stability and visibly cut spatter and porosity. Shield gas does more than stop oxidation — it blows away plasma and protects the focusing lens: helium works best but costs, argon is cheap and common with fiber lasers, and nitrogen depends on whether the metal absorbs it.

#### Joint, fit-up and tooling
Joints are butt, lap, corner and plug: thin butt welds are square-groove I-joints, thick plate takes a narrow groove; lap is the workhorse for body and battery, where penetration must pass the top sheet and reach into the lower one. Butt edges are demanding: burrs and roll-off on sheared edges make the gap breathe, so tailor-welded blanks use laser-cut or fine-sheared edges.
Fit-up is constraint number one: the spot is only tenths of a millimeter, so a wider gap lets the beam fall straight through and the two parent metals never fuse (sag or lack of penetration); in practice the gap is held within tenths of a millimeter (stricter on thin sheet — typically no more than a tenth of sheet thickness, per procedure qualification), by clamps, tack welds and incoming-part accuracy. Seam tracking compensates tooling and thermal drift, but getting the parts to line up is still the fixture's job.

#### Materials and absorptivity: why aluminum and copper are hard
Steel is the comfort zone: carbon steel, AHSS and stainless absorb the 1 µm fiber-laser wavelength well and keyhole easily, with mature processes. Aluminum is hard on three counts: room-temperature absorptivity is only single-digit percent (typical magnitude), thermal conductivity is several times steel's (hard to start a keyhole), and the oxide film traps moisture that brings hydrogen and porosity; some alloys also hot-crack, countered by higher power density, pre-weld cleaning, dual spots or hybrid welding. Copper is more extreme: reflectivity at 1 µm is very high, cold starts are hard, and back-reflected light can damage the laser; blue and green wavelengths are shorter and absorb far better in copper — the new route for copper busbars and foil. Galvanized steel is pestered by zinc's boiling point just above nine hundred degrees Celsius: zinc vapor bursts open under the pool and causes porosity and spatter, countered by venting gaps, dual spots, pulsed welding or switching to laser brazing. Dissimilar pairs (steel-aluminum, steel-copper) form brittle intermetallics if fusion-welded directly; viable routes are laser brazing, wire feeding or hybrid welding to keep the interfacial reaction in a thin layer — that belongs to [[brazing|brazing]].

#### Typical defects
Porosity: an unstable collapsing keyhole traps gas in the weld — pinholes along the centerline in section. Lack of penetration: power-speed mismatch, insufficient depth. Cracks: high restraint or sensitive alloys (some alloys crack-prone in keyhole welding). Slump and undercut: gaps too wide or heat input too high. Laser welds' NDT often adds X-ray (internal porosity) — the weld is so narrow that conventional ultrasound struggles to resolve it.
A few phenomena are specific to laser welding: spatter is liquid metal thrown from the keyhole front by recoil pressure — it sticks to the part and fouls the protective lens, so lines monitor lenses and replace them on schedule; humping is a periodic ridge from pool instability at high speed. In-process monitoring is standard equipment: photodiodes watch the plasma and reflected light for keyhole stability, and optical coherence tomography (OCT) can measure penetration depth inline; leak-tight parts get helium leak tests, and process validation relies on metallographic cross-sections.

#### Boundary: what this card covers
This card covers laser welding itself: the two modes, the process window, joint and fit-up, material absorptivity, defects and inspection. Laser-arc hybrid belongs to [[laser-hybrid-welding]]; higher-energy beams in vacuum to [[electron-beam-welding]]; the same beam used for cutting to [[laser-cutting]]; laser brazing with filler to [[brazing]]; body spot welding to [[spot-welding]]; NDT methods themselves to [[ndt-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Laser welding: the focused beam vaporizes a deep narrow keyhole in the metal, tracking into an extremely narrow deep weld">
  <rect x="180" y="18" width="52" height="40" rx="4" fill="var(--brand)" opacity="0.85"/>
  <path d="M190 58 L206 116 L222 58 Z" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.2"/>
  <line x1="206" y1="58" x2="206" y2="130" stroke="var(--orange)" stroke-width="2.6"/>
  <rect x="66" y="130" width="280" height="26" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M186 130 L206 174 L226 130 Z" fill="var(--orange)" opacity="0.75"/>
  <path d="M350 128 q14 6 10 20" stroke="var(--brand)" stroke-width="1.8" fill="none" stroke-dasharray="4 3"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="244" y="36">Focused laser</text>
    <text font-size="12" x="248" y="96">Keyhole (vaporized)</text>
    <text font-size="12" x="66" y="122">Workpiece</text>
    <text font-size="12" x="248" y="196">Very narrow weld</text>
    <text font-size="12" x="23.8" y="221.4">An energy-density ceiling: fit-up is its first constraint</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="262" y1="42" x2="234" y2="52"/>
    <line x1="262" y1="192" x2="228" y2="176"/>
  </g>
</svg>
```

### 一句话
A focused laser vaporizes a keyhole and melts deep along it — narrow weld, narrow HAZ, little distortion, high speed; the price is a fit-up that must be clamped shut.

### 使用场景
**什么时候用**
- Volume precision welding: body tailor-welded blanks, doors and side panels, transmission gears and synchronizer rings
- Battery and e-drive: tabs and busbars, cell can sealing, hairpin stator ends
- Thin-to-medium plate wanting low distortion and a narrow HAZ (sensor and electronics sealing)
- High-speed continuous welding on tempo-sensitive lines
- Appearance seams: laser-brazed roof and tailgate joints, sanded and painted directly

**什么时候不用**
- Site work and fit-up that cannot be held — arc welding's ground
- Very thick sections — EB or hybrid is steadier
- Reflective thick copper or aluminum without blue/green lasers or a hybrid fallback — absorptivity and stability both suffer
- Heavy fill or build-up work — that belongs to hardfacing
- High-carbon-equivalent, crack-sensitive material without preheat or filler — cracking risk runs high

### 主线位置
当前: 1
标题: Laser welding flow
说明: Fit-up precision decides the weld's fate

1. Precision clamping —— gap held within tenths of a millimeter
2. Focus —— focal position aligned to the joint
3. Weld —— the deep-penetration keyhole tracks the path, wire-fed or not
4. Monitor —— in-process monitoring (vision/photonic) guards weld quality
5. Inspect —— X-ray or ultrasonic for internal porosity and penetration

### 容易混淆
- vs **Electron Beam Welding**：the two high-energy beams — laser welds in air/shield gas (flexible, open shop), EB demands vacuum (deeper, but the vessel is dear); "shop lasers, extra-thick vacuum EB". The difference is environment and depth ceiling.
- vs **MIG/MAG Welding**：beam vs arc — laser welds are narrow, low-distortion and fast but gap-sensitive and expensive; arc welding tolerates gaps, is cheap and lays wide beads; "precision laser, general arc". The difference is energy density and process tolerance.
- vs **Resistance Spot Welding**：continuous seam vs discrete spots — laser lays a continuous sealed seam (gas- and water-tight), spot welding makes discrete nuggets (lap locating); body shops often run both on one line. The difference is weld form and sealing.
- vs **Laser Cutting**：one beam, two jobs — cutting melts and vaporizes then blows the kerf clear to separate the material; welding controls fit-up, shields the pool and fuses both sides metallurgically. The difference is "separate" versus "join".

### 选择题
Why does laser welding demand extremely tight fit-up (tenths of a millimeter) — what is the root cause?
- A. Laser machines cannot adjust their parameters
- B. The spot is only tenths of a millimeter wide — with a wider gap the beam energy escapes through it and cannot melt both parent edges, so the weld sags or fails to penetrate
- C. Shield gas cannot reach into the gap
- D. A wide gap leaves the weld unprotected
答案: B
解析: The physical price of high energy density is a tiny interaction zone — spot size gives it no ability to "bridge a gap", which makes fit-up the first process constraint in laser welding; hybrid welding (adding an arc to bridge) was invented as exactly this countermeasure; parameters are all adjustable (A), and gas or protection are secondary factors (C, D).

### 接下来学什么
- [[electron-beam-welding]] —— the vacuum brother of an even higher beam
- [[spot-welding]] —— body welding's other lead: spot welding
- [[laser-hybrid-welding]] —— the arc-bridged hybrid answer: hybrid laser-arc welding
- [[laser-cutting]] —— the same beam used to cut: separating instead of joining
