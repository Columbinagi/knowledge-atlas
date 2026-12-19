## 332. Plasma Cutting

- id: `plasma-cutting`
- 主题: `t3`

### 你可能会说

> Twenty-millimeter carbon steel, cut fast — plasma.

### 是什么
Plasma Cutting melts through metal with a hot plasma arc and blows the melt away with high-speed gas — the value king of medium/thick carbon plate blanking, far faster than same-thickness laser. It shares the thermal-cutting family with flame and laser; the difference lies in the heat source and the material domain each can cut.

### 别名
Plasma arc cutting、Plasma cutting machine blanking、NC plasma blanking

### 正文分点
#### Principle
The nozzle compresses the arc (the orifice effect shrinks its section), the gas ionizing into plasma — a conductive "wind" at over ten thousand degrees; this compressed arc's density far exceeds a free arc's, instantly melting through the metal at the cut; a ring of shield gas (or water) blows the melt out of the kerf. The fundamental divide from flame cutting: flame lives on oxidation (carbon steel only), plasma on melting (any metal — stainless, aluminum, copper). The kerf carries a heat-affected zone (HAZ) and dross; edge quality sits between flame and laser.

#### What it makes
Medium/thick plate blanking of carbon steel, stainless, aluminum: steel structures, ships, construction machinery, pressure vessels. Thickness from thin sheet to over a hundred (thick plate is its strength — high-power plasma cuts far thicker than laser). Speed at equal thickness far beyond laser (obvious on thick plate). Precision and edge quality middling: the kerf tapers (worse on thick plate), dross on the lower edge, a clear HAZ — cut faces usually stay off mating duty. "Fast, cheap, any metal, rough edges" are its four keywords.

#### Hand-held versus NC fine plasma
Hand-held units (repair, scrap work) and NC machine plasma are different worlds: NC fine plasma (small-orifice nozzles + high pressure + height control) holds edge taper and dross low, and with marking and beveling functions it competes with laser in medium plate — standing on "thick-plate cost advantage". Shipyards and fabrication shops' mass blanking is its home ground. "The hand-held/NC gap" shows plasma's ceiling is set by the nozzle and control level.

#### Typical defects
Edge taper: uneven energy distribution, the kerf wide on top (worst on thick plate). Dross: mismatched parameters or low current, melt hanging on the lower edge. HAZ: edges hardening and discoloring (carbon steel), corrosion resistance dropping (stainless). Double arcing and burnt nozzles: abnormal electrode/nozzle wear spreading the arc, cutting stalls. Quality variables are the quartet "current — speed — gas — nozzle height", isomorphic with laser's tuning logic.

#### Where the plasma comes from: compression, ionization and the transferred arc
The working gas enters the torch tangentially and is first spun into a vortex — the swirl steadies the arc and squeezes the arc column toward the axis. Once struck, the arc burns between the electrode and the workpiece, with the workpiece forming part of the circuit: this is the transferred arc; the non-transferred arc that heats spray material never touches the workpiece and cannot cut.

The nozzle orifice forces the arc column's cross-section down, and the gas is heated past ten thousand kelvin into a conductive plasma; the same current squeezed into a smaller section raises current density, temperature and jet speed together — that is how the energy density gets "compressed". Three compression paths stack: mechanical compression by the bore, thermal compression by the swirl, and electromagnetic pinch from the arc's own field. The price is an extreme thermal load on the nozzle, which must be water-cooled copper; bore size and alignment accuracy decide kerf quality directly.

#### Working gas and kerf metallurgy
Gas does more than blow slag: it takes part in the arc's physics and sets the chemistry of the cut surface. Compressed air is the cheapest and balances speed against cost on carbon steel, but the cut face is oxidized and must be ground or milled before welding or painting; pure oxygen stacks oxidation heat into the arc, cutting carbon steel faster and thicker, with an even heavier oxide layer.

Nitrogen is inert: on stainless and aluminum it neither takes chromium nor nitrides the edge, so the cut face welds well — at a higher gas cost. Argon–hydrogen mixes carry high energy density and buy quality on thick stainless, and the hydrogen also acts as a reducing agent. Three questions pick the gas: what the material is, whether the edge must weld or hold corrosion resistance directly, and whether the gas bill is acceptable. Gas cleanliness is the hidden variable — oil, water and dust contaminate the electrode and nozzle and destabilize the arc, and fine plasma is especially sensitive to it.

#### Piercing, striking and lead-in: thick plate's first hurdle
When plasma pierces, molten metal and the gas jet rebound and readily burn the nozzle through. Thick plate needs special handling: lift the torch to several times the normal arc height, give a pierce delay so the melt blows clear, and if needed lower the pierce current or pre-pierce at low power before dropping to the cutting height to start; the pierce point must sit in scrap or outside the contour, or it leaves a crater.

Thin sheet can start straight on the contour, while thick plate and stainless are better served by a drilled pilot hole or by entering from the plate edge. The NC lead-in and lead-out lines, radius transitions and kerf compensation all serve start-stop quality: an unsteady start speed over-melts locally or fails to cut through, and corner slowdown over-melts just the same — usually met with arc transitions or a separate corner speed. Striking runs high-frequency or contact: the former needs its spark gap maintained, the latter wears the electrode.

#### Setting the four variables: current–speed–gas pressure–arc height
Quality is the joint result of four variables: current, speed, gas pressure and arc height. Current supplies energy: more current cuts thicker and faster, but widens the kerf and grows taper and HAZ together. Speed is the heat-input knob: too fast leaves the cut incomplete with drag and dross; too slow piles energy up, over-melting and steepening the taper — and dross shows up all the same. Fast or slow, both ends dross; this is where tuning goes wrong most easily.

Gas pressure governs blowing force and arc stability: enough gas clears slag and narrows the kerf; too much disturbs the arc column and worsens taper. Arc height is the geometric variable — the longer the arc, the more energy is lost and the wider the kerf; NC machines lock arc height with arc-voltage feedback automatic height control (THC), because arc voltage tracks arc length: hold the voltage steady and the height stays steady. Tuning order: take initial values from the maker's parameter table, set speed first watching dross, then arc height watching taper, and finally trim gas pressure and current; the tables list "maximum speed" and "quality speed", and production takes the latter.

#### Judging kerf quality: the ISO 9013 grading
Kerf quality is not judged by how shiny it looks: the trade measures kerf width, perpendicularity (the deviation from the plate face), drag (the lower edge lagging the upper), roughness and dross. ISO 9013:2017 gives tolerance bands for these geometry terms by plate thickness and splits them into quality classes 1–5, the lower the number the tighter; a drawing that says "kerf quality to ISO 9013-3" is far more inspectable than one that says "cut well".

On medium-thick carbon plate plasma usually lands in the middle classes: taper and drag grow with thickness, and lower-edge dross is answered by parameters or post-treatment; fine plasma deliberately constricts the arc column and can lift the class by one, but demands higher arc-height control accuracy and cleaner gas. When the drawing names no class, judge by "can it weld, can it fit, is there enough allowance for later machining"; for mating faces or fatigue-critical parts, do not count on a thermal-cut face at all.

#### HAZ and post-cut treatment
Plasma separates by melting, so the cut edge is heated and then cools fast, forming the HAZ. Carbon steel's HAZ hardens: the higher the carbon equivalent and the thicker the plate (heat escapes faster), the more the edge hardness rises and ductility falls; in later welding this hard, brittle band stacks with hydrogen and raises cold-crack risk, so important structural parts are preheated or have the cut edge machined off. HAZ width typically runs from a few tenths of a millimeter to the 1–2 mm order (varying with plate thickness, current and speed; indicative).

Stainless steel's problem is metallurgical: cutting with air or oxygen forms oxides and nitrides on the cut face and locally depletes chromium, dropping corrosion resistance; nitrogen cutting lightens but does not remove it, and acid pickling plus passivation or machining off the skin is the routine fix. Aluminum edges carry an oxide film and burrs, and thick-plate dross is hard and stubborn to knock off. So thermal cutting only separates and rough-forms; weld bevel faces, sealing faces and mating faces are left to machining — which is why cutting and edge milling often share one route.

#### Selection and economics: separating from laser, flame and waterjet
Selection is not picking "who is more advanced" but adding three sets of books together: equipment investment, running cost (gas, power, consumables, machine hours) and downstream cost (deslagging, grinding, machining, distortion straightening). Laser leads on precision, speed and flexibility in thin/medium plate, but its speed collapses on thick plate and upkeep is dear; flame is cheapest and lowest-cost on extra-thick carbon steel, yet cuts carbon steel only, with a big HAZ and slow travel.

Plasma sits in between: fast on medium-thick plate, cheaper equipment than laser, a wide material domain, at the cost of rough faces, taper and dross. Waterjet is the cold reference: no HAZ, cuts composites and glass, but slow and expensive to run. Three questions set the class: how thick (thin plate goes laser, medium-thick goes plasma, extra-thick carbon compares flame and plasma on cost), what material (stainless and aluminum generally avoid flame), and whether the face must weld or mate (if so, fine plasma plus post-treatment, or switch to laser or waterjet). Boundary: this card covers plasma's mechanism, parameters and selection criteria only; flame, laser, waterjet and downstream bevel welding belong to their own cards.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Plasma cutting: the torch compresses the arc into a hot plasma, melting through the plate while gas blows the dross away">
  <rect x="176" y="20" width="50" height="56" rx="4" fill="var(--brand)" opacity="0.85"/>
  <path d="M186 76 h30 l-6 12 h-18 Z" fill="var(--gray-4)" opacity="0.6"/>
  <path d="M188 92 L202 160 L216 92 Z" fill="var(--orange)" opacity="0.85"/>
  <line x1="202" y1="76" x2="202" y2="94" stroke="var(--orange)" stroke-width="3"/>
  <rect x="86" y="148" width="232" height="30" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="194" y="148" width="16" height="30" fill="var(--surface)"/>
  <g fill="var(--orange)" opacity="0.75">
    <circle cx="226" cy="182" r="2"/><circle cx="240" cy="188" r="1.6"/><circle cx="256" cy="184" r="1.8"/>
  </g>
  <path d="M298 164 h26 M312 156 l12 8 -12 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="215.2" y="36">Torch (arc compressed stiff)</text>
    <text font-size="12" x="232" y="120">Plasma melts through</text>
    <text font-size="12" x="66" y="140">Medium carbon plate</text>
    <text font-size="12" x="281.2" y="200">Dross blown away →</text>
    <text font-size="12" x="60" y="214">Wide kerf, fast: thick plate's value route</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="248" y1="116" x2="212" y2="122"/>
    <line x1="300" y1="196" x2="262" y2="186"/>
  </g>
</svg>
```

### 一句话
An arc compressed "stiff" into plasma melts through metal while gas blows the dross — medium carbon plate's speed champion.

### 使用场景
**什么时候用**
- Volume blanking of medium carbon plate: steel structures, ships, machine bases
- Stainless and aluminum medium plate (beyond flame's reach)
- Field repair and mobile cutting (hand-held plasma)
- Bevels, pipe intersections and 3D parts on medium/thick plate (bevel torch or robot)

**什么时候不用**
- Thin precision cutting — laser's edges are far better
- Cut faces as mating surfaces — the HAZ and taper must be machined off
- Heat-sensitive materials — composites and glass go waterjet
- Precision structural parts demanding kerf perpendicularity — even fine plasma leaves allowance

### 主线位置
当前: 1
标题: Plasma cutting flow
说明: Strike — cut — finish; four variables tuned

1. Load and mark —— NC nesting programs or chalk lines
2. Strike and pierce —— high-frequency start; thick plate pierces first
3. Cut —— steady travel on the path, arc height controlled
4. Deslag —— knock the lower-edge dross, clean the scale
5. Inspect —— size checks, edge assessment; on to welding or machining

### 容易混淆
- vs **Flame Cutting**：melting vs oxidation — flame cuts carbon steel only (by iron's exothermic burning); plasma cuts all metals; extra-thick carbon favors flame's cost, medium plate and alloys go plasma. The difference is material domain and cost structure.
- vs **Laser Cutting**：coarse-fast vs fine-precise — plasma is fast on thick plate with cheap machines and rough edges; laser is precise on thin/medium with good edges but dear on thick; thickness and edge quality draw the line. The difference is edge quality and thickness economics.
- vs **Wire EDM**：hot melting vs electro-erosion — plasma runs meters per minute with a big HAZ and low precision; wire EDM crawls (square millimeters per minute) at microns with no heat damage; blanking goes plasma, precision hardened goes wire. The difference is two orders apart in both precision and speed.
- vs **Plasma Arc Welding**：blowing away vs keeping — cutting drives the molten pool out of the kerf with high current and a hard blast; welding keeps the pool and lets it freeze with lower current and inert gas. The difference is two purposes: separation versus joining.

### 选择题
Why does a shipyard blank thick plate on NC plasma rather than laser — the dominant factor?
- A. Plasma edges are better
- B. On extra-thick plate plasma's speed and machine-hour advantage is huge — laser's speed collapses on thick plate and its upkeep is dear
- C. Plasma needs no gas
- D. Plasma has no HAZ
答案: B
解析: Thick-plate blanking is plasma's economic home — the orders-of-magnitude gap in speed and cost decides; laser wins edge quality (A backwards), plasma consumes gas too (C wrong), and the HAZ is exactly its shortcoming (D wrong).

### 接下来学什么
- [[laser-cutting]] —— thin/medium plate's finer alternative
- [[waterjet-cutting]] —— the cold answer for heat-sensitive materials
- [[plasma-arc-welding]] —— the same plasma arc turned to welding
