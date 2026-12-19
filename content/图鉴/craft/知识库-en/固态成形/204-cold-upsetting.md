## 204. Cold Heading

- id: `cold-upsetting`
- 主题: `t2`

### 你可能会说

> A bolt head every second — the cold header is knocking heads.

### 是什么
Cold heading upsets the end of a bar or wire at room temperature inside a die — bolt, rivet and pin heads almost all come from it, one of the highest-volume forging processes. Cold heading is bulk forming: nothing is cut away, the dies only redistribute volume, hence the material saving and the continuous flow lines.

### 别名
Cold upsetting、Cold upset forging、Cold header work (shop slang "knocking heads")

### 正文分点
#### Principle
Wire or bar is cut to length and fed into the cold header's die; the punch in an instant upsets the exposed stub — metal compressed at high speed at room temperature, set by the die before it has time to think. Room-temperature forming has two direct consequences: work hardening makes cold-headed parts stronger than hot-forged ones; and ductility is finite, so heavily deformed regions (a hex bolt head) usually form progressively over multiple stations (one-, two-, three-blow headers), each station deforming part of the way to avoid cracking from a single excessive blow.

#### What it makes
The fastener family: bolts, screws, rivets, pins, rollers, balls; heads square, round, hex or countersunk, and the shank can be thread-rolled afterwards (cold head the blank, roll the thread). Sizes typically a few to a few dozen millimeters diameter. High precision: cold tooling prints directly onto the part, usually hundredths to tenths of a millimeter, clean surface with no cutting. Volume: a cold header spits out tens to a hundred-plus pieces a minute — a born mass-production process; fastener plants run automated lines straight through heat treatment and plating/packaging.

#### Work hardening is its double-edged sword
Room-temperature deformation raises hardness and strength, lowers ductility: for fasteners it is free strengthening (a bolt shank gains real strength without quenching); for further deformation it is trouble (hard metal cracks under the next blow). So cold heading demands dedicated material: cold-heading steel with good ductility and few inclusions (wire spheroidize-annealed to soften the structure). Read this and you know why fastener plants are sensitive to material batches.

#### Typical defects
Head cracking: deformation exceeds the material's ductility or the material is hard-brittle — longitudinal splits down the head's sides. Folding: badly designed inter-station transitions, metal flowing back and lapping. Shank bend and eccentricity: inaccurate feed positioning, head and shank off-axis. Scratches and galling: worn die surfaces or lubrication failure — cold heading is fastidious about lubrication (phosphating + soaping); cut the lube and defects appear on the surface at once.

#### Stations and how much each blow takes

Cold headers are classed by dies and blows, from one die two blows up to five dies five blows. A typical layout cuts and gathers at station one, preforms at station two, finishes the hex or countersunk head at station three, and adds stations for punching or trimming; more stations mean a slower cycle and dearer tooling.

How much a single blow can take is set by material, lubrication and cavity: low-carbon steel gathers a lot in one blow, medium-carbon and alloy steel need more. Over-deformed metal bulges out and is pressed back by the cavity, lapping into folds; splitting the work over blows keeps the flow lines continuous instead. Wire is accepted by a cold-upset test: a sample must compress to a specified height without cracking (reduction per the material and acceptance file; indicative).

#### Material and wire preparation

Cold-heading steel must be ductile, clean of inclusions, uniform in composition and free of serious surface defects. Low-carbon steel may run without heat treatment or be carburized; medium-carbon grades such as SWRCH35K serve quenched-and-tempered bolts, while boron and alloy steels carry 8.8, 10.9 and 12.9 property classes; wire above low carbon is spheroidize-annealed ([[spheroidizing]]) first so the structure softens for forming.

Before the machine, the wire gets a surface line: pickling removes oxide scale, phosphating grows a porous phosphate film, soaping adsorbs lubricating soap, then cold drawing brings it to exact diameter. The phosphate-soap layer acts as a solid lubricant separating wire from die; the drawn diameter is where the shank and the thread-rolling blank diameter come from.

#### The die is where the precision comes from

Cold-heading tooling has three parts: the main die (forms the head, grips the shank), the punch (forms the head face and any bore), and the gripper and cut-off dies. The main die takes extreme unit pressure and repeated impact, so it is usually a carbide insert inside a prestressed steel ring: the ring puts the carbide in compression to cancel the tensile stress of service and keep the cavity from cracking; slender punches are made of high-speed steel to resist buckling.

Tool precision prints straight onto the part: cavity size, punch-to-die alignment and the under-head fillet R set head dimensions and fatigue behaviour. As tools wear, heads grow, fillets sharpen and surfaces gall, so volume runs check first pieces and change dies on life; carbide main dies last a typical order of hundreds of thousands to a million-plus parts (indicative).

#### Accuracy, surface and thread blank diameter

Dimensions come from the die: head diameter and height, shank, overall length and under-head fillet each carry a tolerance band; typical orders (indicative) are ±0.05–0.15 mm on head dimensions, ±0.02–0.05 mm on shank diameter and ±0.1–0.3 mm on length. No cutting touches the surface, so it keeps the dense layer printed by the die and is usually smoother than a turned part (Ra 1.6–3.2 µm order, indicative).

The thread blank diameter is the interface between heading and thread rolling: rolling cuts nothing, it squeezes blank metal up into the thread form, so the blank must be sized to the thread (usually between the pitch and minor diameters; follow the rolling process file). Oversize blanks overload the rolling dies, undersize ones leave incomplete threads; the cold-headed shank is that blank.

#### Why flow lines decide strength

A steel's flow lines are the directionality left when inclusions and grains line up with the rolling or drawing direction. Machining cuts those lines at the head-shank junction, so the head sits on like a glued-on piece; cold heading makes the metal flow in the cavity, the lines turning continuously along the head contour and never breaking at the transition.

Add work hardening ([[work-hardening]]): heavy room-temperature deformation raises dislocation density and stretches grains, lifting strength while lowering ductility, and leaves compressive residual stress in the head surface layer. Together they make cold-headed bolts last longer in fatigue than machined bolts of the same material.

The strengthening has a ceiling, though: the head deforms more than the shank, hardness is uneven, and 10.9 and above still rely on quenching and tempering ([[quench-and-temper]]) to lift the whole part; a sharp under-head fillet concentrates stress and eats the gain from the flow lines, hence the minimum R requirement there.

#### How quality is judged

Quality is read on three levels: dimensions and appearance (head size, shank, coaxiality, under-head fillet, cracks, folds, scratches), mechanical properties (hardness, tensile, proof load, wedge load) and metallurgy (decarburization depth, spheroidized structure, grain size, inclusions). Lines use optical sorters to reject mixed lots and oversize parts; first pieces and patrol checks use calipers, micrometers or CCD gauges.

Failure criteria have to be told apart: longitudinal head cracks split into ductile and brittle by fracture appearance; folds show as laps at a transition; a deep decarburized layer leaves the surface soft and cuts fatigue life; poor spheroidization is a common root cause of heading cracks. Plated high-strength parts that miss their de-hydrogenation bake suffer delayed fracture (timing per the process file).

#### Cold-headed parts in cars and EVs

A car carries fasteners by the thousand: engine and gearbox bolts, chassis and suspension bolts, body screws, battery-pack and drive-unit housing fasteners, and most standard parts among them are cold-headed. No chips, high material yield (typically above 90%, indicative), low piece cost, good strength and fatigue.

EVs add demand: battery-pack enclosures and drive-unit and motor end covers need quantities of sealing and structural fasteners, and lightweighting pushes aluminium and high-strength small sizes up. Cold heading versus turning is a volume-and-performance calculation: standard parts at tens of thousands a year run the heading line, non-standard and one-off parts go to turning or hot forging.

#### Boundary: room-temperature upsetting only

Cold heading means room temperature plus local upsetting: the same move above the recrystallization temperature belongs to [[hot-upsetting]]; room-temperature bulk forming where metal flows out of an orifice and gets thinner and longer is [[cold-extrusion]]; die-confined hot forging of medium and large parts is [[die-forging]]; rolling threads onto the finished blank is [[thread-rolling]]; thinning and straightening the wire itself is [[drawing]].

This card only answers how fastener heads are upset at room temperature, blow after blow, and why that is both strong and cheap; header controls, die-steel heat treatment and fastener joint design live in the equipment, heat-treatment and [[threaded-fasteners]] cards. Do not borrow this card's tolerances when reading another process.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cold heading: gripper dies clamp the wire and the punch upsets the exposed stub at room temperature into a bolt head">
  <rect x="88" y="88" width="46" height="50" rx="4" fill="var(--gray-4)" opacity="0.4"/>
  <rect x="60" y="107" width="140" height="12" fill="var(--orange)" opacity="0.55"/>
  <path d="M200 92 q26 10 26 21 q0 11 -26 21 Z" fill="var(--orange)" opacity="0.92"/>
  <rect x="228" y="88" width="30" height="50" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M272 113 h34 M298 105 l10 8 -10 8" stroke="var(--brand)" stroke-width="2.2" fill="none" transform="rotate(180 289 113)"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="76" y="76">Gripper die</text>
    <text font-size="12" x="120" y="140">Wire (room temp)</text>
    <text font-size="12" x="186" y="76">Formed head</text>
    <text font-size="12" x="240" y="160">Punch (one blow)</text>
    <text font-size="12" x="10.6" y="208">Stations in steps: blow one gathers, blows two-three hex it</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="96" y1="80" x2="104" y2="88"/>
    <line x1="216" y1="80" x2="212" y2="92"/>
    <line x1="258" y1="148" x2="248" y2="134"/>
  </g>
</svg>
```

### 一句话
Grippers clamp the wire, the punch upsets the exposed stub into a head in one blow — that is how bolt and rivet heads roll off the line.

### 使用场景
**什么时候用**
- Volume production of bolts, screws, rivets, pins, balls and similar small parts
- Parts wanting high strength (work hardening), good surface and no cutting
- Mass-production lines for standard parts and automotive fasteners
- Nuts, sleeves, hollow rivets and other bored parts: multi-station heading can punch the hole in the same cycle
- Stainless and aluminium small parts where ductility allows (grade and heat treatment must match)

**什么时候不用**
- One-offs and small batches — the header and dies are not worth it; turn them instead
- Extreme deformation with a head far fatter than the shank — even multi-station cannot save it; hot forge instead
- Small batches of special alloys — poor ductility or messy batches
- Heads far fatter than the shank, beyond the material's cold ductility and without intermediate annealing: go hot upsetting
- Shanks too long for the header feed and ejection stroke

### 主线位置
当前: 1
标题: Cold heading flow
说明: Multi-station step forming; all moves done within a second

1. Straighten and feed —— wire straightened, fed to length
2. Cut —— shear off a single blank
3. First blow —— initial upset gathers metal, head takes rough shape
4. Second/third blows —— complete the head stepwise, hex or square as needed
5. Thread roll and polish —— roll the shank threads, wash, rust-proof, pack

### 容易混淆
- vs **Die Forging**：temperature domain — cold heading works small parts (fasteners) at room temperature; die forging heats medium/large parts; both are die-confined forming. "Heated or not + part size" keeps them apart.
- vs **Cold Extrusion**：deformation mode — cold heading mainly upsets (thicker and shorter, formed at the free end); cold extrusion extrudes (metal flows out the die orifice, thinner and longer); the same bar gets its head cold-headed and its shank cold-extruded to reduce diameter. The difference is the direction of metal flow.
- vs **Hot Upsetting**：the same move, heated or not — hot upsetting handles large diameters and large deformations (anchor bolt heads); cold heading handles small sizes where ductility suffices; the boundary is set by material ductility. The difference is forming temperature and applicable sizes.
- vs **Turning**：the logic is reversed: cold heading is plastic forming — no material removed, flow lines continuous, work hardening included; turning removes material, cuts the flow lines and holds size with a tool. Either can make the same bolt: heading saves material, gives higher strength and speed at volume; turning is flexible and suits small lots and non-standard parts.
- vs **Cold Drawing**：different place in the chain: cold drawing pulls rod down to size and straight, making the wire cold heading feeds on (a raw-material operation); cold heading upsets the local end into a head (part forming). The same wire is drawn first and headed after; do not mistake the raw-material step for the part process.

### 选择题
Cold-headed bolts are often stronger than machined bolts of the same material. The main reason?
- A. Cold heading uses dearer material grades
- B. Large room-temperature deformation brings work hardening, and the grain flow runs continuously along the head contour
- C. Cold headers are more powerful than lathes
- D. Cold-headed parts are chrome plated
答案: B
解析: Machining cuts the flow lines; cold forming keeps them continuous and work hardening lifts strength — the root reason cold-formed parts outperform machined ones mechanically, and the ledger behind the fastener industry's universal cold heading; material, machine power and surface treatment are all beside this logic.

### 接下来学什么
- [[cold-extrusion]] —— room temperature too, but watch how the flow direction changes
- [[threaded-fasteners]] —— downstream of cold heading: the world of threaded fastening
- [[hot-upsetting]] —— the heated version of the same move: hot upsetting
- [[thread-rolling]] —— the fastener's next operation: thread rolling
