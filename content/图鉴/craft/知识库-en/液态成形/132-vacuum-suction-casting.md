## 132. Vacuum Suction Casting

- id: `vacuum-suction-casting`
- 主题: `t1`

### 你可能会说

> No pressure pushing from below — vacuum pulling from above draws the metal up.

### 是什么
Vacuum suction casting dips the riser tube of a sealed mold (or crystallizer) below the melt surface, draws a negative pressure on the cavity side, and lets the pressure difference "suck" metal up to fill the mold — calm filling with little gas entrapment, the negative-pressure mirror of low-pressure casting, and the classic route for copper-alloy sleeve and bushing small parts and thin-wall precision pieces. All of its process control rides on one curve: evacuate and lift, hold and solidify, release and drain.

### 别名
Negative-pressure suction casting、Vacuum casting、Suction casting、Vacuum suction method

### 正文分点
#### Principle
The mold mounts onto the suction machine through a sealed interface, and its cavity connects to a vacuum source through vacuum lines. Once the riser tube mouth is submerged in the crucible melt, evacuation starts — the pressure inside the mold falls below atmosphere, and that difference is the filling force: metal is drawn calmly up the riser tube into the cavity (not shot in under high speed and pressure like die casting, nor poured by its own liquid head like gravity casting). After filling to the set level, holding pressure keeps the difference on and lets the casting complete its main solidification under it. Then the vacuum is released, the still-liquid metal in the riser tube drains back to the crucible under its own weight, and the mold opens for knockout. Vacuum level is the knob on filling speed — draw gently and the fill stays calm; draw hard and the flow turns turbulent and entangles gas.

The pressure head is calculable: the usable pressure difference is at most one atmosphere (about 101 kPa). Every 100 mm of liquid column costs roughly 2.4 kPa in aluminum melt and 7.4–8.6 kPa in copper alloys (density 7.5–8.8 g/cm³) (calculated values); folded into a maximum lift height, that is about 4.3 m for aluminum melt and 1.2–1.4 m for copper melt (calculated, pipeline losses not deducted) — this ceiling is the physical root of why it cannot handle extra-large castings.

The draw has to be staged: in the lift phase a small vacuum level raises the metal slowly; in the fill phase it is increased according to the cavity cross-section; just before the mold is full it is ramped back so the metal does not hit the top and fold in gas or wash the sand. Pumping speed is the coarse adjustment and the vacuum valve throttle the fine one, with a vacuum reservoir in between to shave the peaks. At the same vacuum level a taller column has more static pressure to overcome and rises more slowly by itself — so the vacuum level must be stepped up as the melt rises; the variable to watch on the floor is the melt rise speed, not the gauge reading.

Solidification and release come as a pair: during holding, the atmosphere supports the metal column in the riser tube, and as long as the gate is still liquid the difference keeps feeding; but that feeding pressure is capped at one atmosphere, so heavy hot spots do worse than in counter-pressure casting, which stays under pressure through the whole freeze. Release too early and the column drops back, leaving shrinkage porosity in hot spots at once; release too late and the casting's contraction grips the leftover melt, so ejection drags hard and may even tear. Returned metal stirs up crucible dross, so castings with a large return flow need a settle-and-skim time.

#### What it makes
Copper-alloy sleeves, bushings and plumbing fittings in small-to-medium series are its traditional ground (gravity-poured copper alloys breathe and oxidize easily; suction filling is calm and cuts gas and slag a tier); zinc-alloy small parts, art castings and thin-wall precision pieces are common too. Walls can go thin — a controllable pressure difference means thin sections still fill; soundness beats plain gravity pouring. Volume position: small to medium batches — a single-mold suction cycle is middling, so throughput comes from multi-station rotation; extra-large castings are out (the differential a vacuum can build is finite), and high-takt mass production belongs to die casting.

The mold spectrum is broad: a permanent mold can serve as the crystallizer itself, and water-cooled metal molds for sleeves and bushings give a chill and fine grain as solidification advances from the mold wall toward the center; sand molds need a sealing hood or a vacuum chamber; investment shells and ceramic molds evacuate easily and take thin-wall, intricate precision parts (what the trade calls vacuum suction precision casting). Part weights run from a few hundred grams to tens of kilograms; accuracy and surface follow the mold.

Why these parts: a sleeve or bushing is a thin-wall cylinder that must be wear-resistant, sound, and free of gas porosity and slag — and copper melt under gravity pouring absorbs gas and forms oxide films easily. Drawing melt from below the surface, calm filling and cavity evacuation all three aim at exactly those defects. Multi-ton castings are blocked by the pressure head; high-takt thin-wall parts are blocked by cycle time; those two routes belong to low-pressure lines and die casting.

#### Negative vs positive: a pair of mirrors
Low-pressure casting pressurizes the crucible from below and pushes metal up; vacuum suction casting evacuates the cavity side and pulls metal up — the drive directions are opposite, while the essence is the same: calm filling driven by a pressure difference. Which side to choose depends on equipment and part: low pressure holds the difference through the whole freeze and feeds strongly (dense parts such as wheel hubs and cylinder heads); suction runs lighter equipment, keeps the melt surface clean (slag stays in the crucible), wastes no metal on return, and suits sleeve-and-bushing small parts. The brothers share the "calm fill, fewer defects" gene; they differ in pressure schedule and part spectrum.

In mechanism the pressure reference differs: low pressure pressurizes the melt surface and leaves the cavity at atmosphere, so gas is squeezed out through vents; suction leaves the melt surface at atmosphere and reduces the cavity, so gas is actively drawn away — less back pressure and easier venting, but sealing is far more demanding, because every leak steals filling force.

Placed in the pressure-difference family: single-ended positive pressure with the cavity at atmosphere is low pressure, single-ended negative pressure with the melt at atmosphere is suction, and a full pressure vessel controlling both sides is counter-pressure. Choose by part: medium-to-large pressure-tight parts go low pressure, thin-wall small parts and bushings go suction, aerospace-grade density goes counter-pressure.

#### Equipment and key parts
A suction line = vacuum pump set + vacuum reservoir + vacuum valve and gauge + sealed interface + riser tube + crucible + mold (crystallizer) + ejection. A water-ring pump as the backing pump with a Roots pump for pumping speed is a common configuration (indicative); the reservoir shaves pulsation, and the vacuum valve turns a constant pump speed into a controllable curve.

The sealed interface is the weak link: between mold and machine it relies on O-rings, sealing paste or a sealing hood, and sand molds are the hardest to seal — a leak simply means the melt level will not move. The riser tube is the jugular: refractory ceramic or metal, insufficient preheat crusts it over at the first wave of metal, too shallow an immersion sucks slag, too deep an immersion slows the return. Crucible level and tube immersion depth, together with the water-cooling intensity of the crystallizer, govern the solidification sequence and the grain size.

#### Vacuum level and key parameters
Parameters are set from lift height + resistance + margin: taking, indicatively, a lift height of 150–400 mm and copper melt at 8.0 g/cm³ gives a static pressure of about 12–31 kPa, and with a margin the vacuum level usually lands in the tens of kPa (indicative; the process card has the final say). Do not mix the negative-gauge reading with absolute pressure — read the gauge against the curve.

Temperature is the other half: tin bronze and aluminum bronze are usually poured around 1100–1200 °C, brass somewhat lower (indicative); zinc alloys melt and run at much lower mold temperatures with little heat loss. Under-preheated permanent molds cause cold shuts; too thick a coating gasses off and drops out as slag. Holding time is judged from the casting section and gate freezing, not from how long the pump ran.

#### Process window and how to use
The window runs as one line: mold prep (preheat the permanent mold and brush on a thin coating; bake sand molds and fit a sealing hood) → melt and degas → preheat the riser tube and dip it → evacuate and lift → fill → hold → open the valve slowly, release and drain → open and take out → clean and inspect. Release must be gentle: snapping the valve open drops the column and lifts slag and oxide film into the mold.

Choosing comes down to three questions: how big is the part (pressure head), how thin is the wall (calm filling), what alloy is it (copper-zinc type non-ferrous small parts); then add batch size, takt and whether chilling is wanted. For thin-wall copper small parts needing little gas and slag, suction casting has the best cost-performance; medium-large pressure-tight parts and high takt go to low pressure and die casting; heavy sections needing strong feeding go to counter-pressure. Economically, the vacuum system is lighter than a low-pressure line and the crystallizer is reusable; throughput comes from one machine running many molds, and the consumables are riser tubes and seals.

#### Typical defects and how to read them
Entrained gas and oxidation: vacuum drawn too hard or the riser tube not primed — turbulent flow folds air and oxide film into the casting, giving subsurface pore strings and a dark fracture. Cold shuts and misruns: weak suction, a poorly insulated riser tube or a cold mold stalls the fill halfway, so casting tips stay rounded and never merge. Shrinkage porosity: holding pressure too weak or released too early — heavy sections freeze without a feeding differential and go spongy. Slag inclusions: calm filling helps slag float, but an uncleaned crucible surface or too low a melt level lets slag ride the metal into the cavity. Read defects against the vacuum curve first — when the draw profile is wrong, every defect lines up.

Match the defect to the parameter: subsurface pore strings — drawn too hard, tube not primed, gassy coating or sand; slag packed at the gate — dross left on the melt, immersion too shallow, or crust on the tube wall; shrinkage in thick hot spots — weak hold, released too early; cold shut at a distant thin wall — vacuum level short, mold temperature low; sticking and drag marks — coating or mold temperature off; hot tears — a sand core that cannot yield, or demolding too early. A leak shows up as whole batches of short fills and porosity.

Inspection: pressure-tight parts get a leak test ([[leak-testing]]), critical parts go to radiography or industrial CT ([[radiographic-testing]], [[industrial-ct]]), near-surface layers to penetrant testing ([[penetrant-testing]]), mechanical and metallographic sampling per batch ([[mechanical-testing]], [[metallographic-analysis]]), and dimensions to CMM ([[cmm-measurement]]); acceptance criteria follow the drawing and the technical agreement.

#### Boundary: what this card covers
Boundary: this card covers only the main line of vacuum suction casting — evacuating on the cavity side and lifting metal from below up the riser tube: principle, equipment, the vacuum curve, process and defects. Low-pressure casting goes to [[low-pressure-casting]], counter-pressure casting to [[counter-pressure-casting]], squeeze casting to [[squeeze-casting]], gravity permanent-mold casting to [[permanent-mold-casting]], and high-pressure die casting to [[high-pressure-die-casting]]; V-process molding goes to [[v-process-casting]] (vacuum used to mold, not to move metal); sand molding and core making to [[sand-casting]] and [[core-making]], investment and plaster molds to [[investment-casting]] and [[plaster-mold-casting]], and the inspection overview to [[ndt-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Vacuum suction casting: the cavity connects to a vacuum source, metal is drawn calmly up the riser tube from the crucible into the mold, held through solidification, then released">
  <rect x="140" y="36" width="120" height="58" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
  <rect x="176" y="56" width="48" height="24" fill="var(--orange)" opacity="0.85"/>
  <rect x="186" y="94" width="16" height="66" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.4"/>
  <rect x="189" y="100" width="10" height="58" fill="var(--orange)" opacity="0.85"/>
  <path d="M140 160 h108 v22 q0 12 -12 12 h-84 q-12 0 -12 -12 Z" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
  <rect x="148" y="168" width="92" height="16" fill="var(--orange)" opacity="0.8"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="240" y="24">Vacuum source</text>
    <text font-size="12" x="104" y="70">Mold</text>
    <text font-size="12" x="208" y="140">Metal drawn up</text>
    <text font-size="12" x="104" y="130">Riser tube</text>
    <text font-size="12" x="256" y="210">Crucible</text>
    <text font-size="12" x="44" y="212">Draw, fill calm: fewer gases</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="252" y1="28" x2="230" y2="42"/>
    <line x1="136" y1="66" x2="150" y2="60"/>
    <line x1="140" y1="126" x2="182" y2="124"/>
    <line x1="212" y1="136" x2="202" y2="132"/>
    <line x1="250" y1="204" x2="240" y2="196"/>
  </g>
</svg>
```

### 一句话
Draw a vacuum and the metal slides calmly into the cavity — pressure difference as the drive, slag left in the crucible, the steady-fill route for copper sleeves and bushings.

### 使用场景
**什么时候用**
- Copper-alloy sleeves, bushings and plumbing fittings in medium series — alloys that breathe under gravity pouring
- Thin-wall small parts needing calm fill: a controllable difference fills thin sections fully
- Parts wanting less gas porosity and slag than gravity pouring at modest volume
- Small rotating parts where a permanent mold doubles as the crystallizer — chill and fine grain, the classic sleeve-and-bushing combination

**什么时候不用**
- Very large castings — a vacuum's pressure difference cannot carry a big metallostatic head
- High-takt mass production — single-mold cycles lose to die or low-pressure lines
- Heavy sections needing long strong feeding — holding power falls short of low-pressure casting
- Large sand molds that are hard to seal — leaks and gassing get out of control and the vacuum level cannot hold

### 主线位置
当前: 1
标题: Vacuum suction casting flow
说明: The core is "draw the metal" — vacuum level is the throttle for filling speed

1. Mount and seal —— mold set on the machine, vacuum lines connected and sealed
2. Evacuate and dip —— tube mouth below the melt, cavity evacuation starts
3. Draw and fill —— the pressure difference lifts metal calmly up the tube
4. Hold to freeze —— at set level the difference holds through main solidification
5. Release and take —— vacuum off, leftover melt drains back, mold opens

### 容易混淆
- vs **Low-Pressure Casting**：negative versus positive — low pressure charges the crucible bottom to push metal up (strong feeding for density-critical parts); suction evacuates the cavity to pull metal up (light equipment, slag stays in the crucible, tidy on small parts). The difference is where pressure is applied and how much feeding it can buy.
- vs **Counter-Pressure Casting**：both are pressure-difference driven — counter-pressure controls pressure above and below and freezes fully under pressure (aerospace-grade density), while suction only draws a negative and holds weakly. The difference is the pressure schedule and the density ceiling.
- vs **V-Process Casting**：both say "vacuum" but the vacuum does a different job — V-process uses vacuum to compact dry sand between films (vacuum shapes the mold); suction casting uses vacuum as the filling force (vacuum moves the metal). The difference is what the vacuum is for.
- vs **Vacuum Pouring**：both carry a vacuum, but it works differently — vacuum pouring uses vacuum to protect the melt from gas pickup and oxidation (vacuum as a metallurgical tool; filling still runs on gravity or a pressure difference), while suction casting uses cavity vacuum as the filling force (vacuum as the pump for metal). The difference is whether the vacuum protects or drives.

### 选择题
Vacuum suction casting and low-pressure casting both fill by a pressure difference. What is their most essential difference?
- A. Suction casting uses no molten metal
- B. Where pressure is applied: low pressure charges the crucible to push; suction evacuates the cavity to pull
- C. Suction casting can pour steel
- D. Low-pressure casting needs no sealing
答案: B
解析: Both run on a pressure difference; one pushes from the melt side, one pulls from the cavity side, and equipment and feeding power follow (B right); both need melted metal (A wrong); suction pours low/mid-melting alloys like copper, zinc and aluminum, not steel (C wrong); both require sealing (D wrong).

### 接下来学什么
- [[low-pressure-casting]] —— the mirror brother: pushing from the crucible below
- [[centrifugal-casting]] —— another powered fill: letting centrifugal force drive
- [[counter-pressure-casting]] —— the ceiling of the pressure-difference family: full-vessel pressure freeze
- [[v-process-casting]] —— the other "vacuum": vacuum for molding, not for moving metal
