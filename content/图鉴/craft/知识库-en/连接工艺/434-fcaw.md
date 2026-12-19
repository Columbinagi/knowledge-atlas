## 434. Flux-Cored Arc Welding (FCAW)

- id: `fcaw`
- 主题: `t4`

### 你可能会说

> Up high, wind howling — self-shielded flux core.

### 是什么
Flux-Cored Arc Welding feeds a tubular wire packed with flux powder, welding continuously under gas shielding or self-shielding — "the electrode's coating stuffed into continuous wire", the efficiency king of site steelwork. It merges the stick electrode's flux metallurgy with continuous-wire efficiency into one wire, the first choice whenever "site, all positions, high efficiency" must all hold at once.

### 别名
FCAW、Tubular wire welding、Gas-shielded flux core、Self-shielded flux core

### 正文分点
#### Principle
The wire is "a rolled steel tube" — a thin steel skin packed with powder (slag formers, alloyants, gas formers), fed continuously: skin and powder melt together, the powder forming slag and gas over the pool like an electrode coating (self-shielded adds no gas) or teaming with CO2 (dual protection). It inherits both parents: the electrode's "coating metallurgy" (slag shield, alloy tuning, wind tolerance) and continuous wire's "efficiency". Self-shielded needs no bottles at all — a liberation for outdoor high work.

The skin is not merely a container: it carries the current and melts too. Current enters the thin steel skin at the contact tip, travels down the wire and strikes the arc at its end, so a flux-cored wire can run a higher current density than a solid wire of the same diameter; the flux and slag left at the melting end form a "slag cup" that cups the arc like a small sleeve. A confined arc points better, wanders less and spatters less than pure-CO2 solid wire — the physical reason flux core holds all positions so steadily.

"Slag cradling the pool" is the second mechanism: in vertical and overhead welding the pool would sag, but flux-cored slag freezes faster than the metal and holds the pool like a thin shell until it solidifies. The price is a thick slag layer that must be cleaned off between passes — cover the next pass over it and you get slag inclusion. Shielding power and cleanup burden are two sides of the same coin.

#### What the powder is (slag system and metallurgy)
The powder is a formulated product with divided roles: slag formers (rutile types mostly TiO2, basic slag systems mostly CaO and CaF2), gas formers (carbonates decomposing into CO2 — the self-shielded wire's "built-in bottle"), deoxidizers (manganese, silicon, holding down oxygen in the pool), alloying agents (nickel, molybdenum and so on, restoring burn-off and tuning toughness) and arc stabilizers (potassium, sodium and other easily ionized elements). Powder makes up roughly the mid-teens to twenty percent of wire mass (typical magnitude, varying widely by type — follow the wire datasheet).

The slag system decides the job: rutile types strike stably, form well and suit all positions, the general-purpose mainstay; basic systems carry low diffusible hydrogen and good toughness for important high-strength and low-temperature steel structures, at some cost in arc stability and slag release. Hydrogen is the variable flux core must watch most — crystal water in the powder and moisture drawn into the seam of seamed wires both carry hydrogen into the pool, which later shows up as porosity or as delayed cracking in the HAZ; low-hydrogen flux core (mostly basic systems) exists for exactly this, and dry storage matters as much as choosing a low-hydrogen consumable.

#### What it makes
Site steelwork and shipbuilding: high-rises, bridge sites (self-shielded's wind tolerance — the outdoors' nemesis), hull block welding (shipyards consume it by the tonne), heavy equipment repair. Medium plate mainly. Efficiency: deposition far beyond stick, near solid-wire GMAW. All positions (the slag supports the pool in vertical and overhead — slag's "cradle" is flux core's signature edge). Quality: slag peeling and interpass cleaning are its process burden; fume exceeds solid-wire GMAW (shop ventilation matters). "Site + all-position + efficiency" — the intersection is its home ground.

Seen from the new-energy vehicle chain, it is not on the passenger-car body-in-white battlefield (robotic MAG, laser welding and spot welding rule there); it turns up more in commercial-vehicle frames and thick-plate structures, construction machinery, and site steel erection for factories, charging and energy-storage facilities — wherever the job is "site, open air, vertical or overhead, efficiency first", flux core has a place.

#### Two branches: self-shielded and gas-shielded
Gas-shielded flux core (external CO2): better operability and weld toughness (shop and shipyard mainstream). Self-shielded (powder makes its own gas + slag): no bottles, strong in wind (outdoors high up), but more fume and slightly lower toughness. Choose by "can the site supply gas" and "the structure's toughness demands" — the two coexist on building steelwork.

The difference is not just bottles: gas-shielded's external flow helps compress the arc, giving fine droplets, little spatter and a smooth profile for shop and shipyard semiautomatic and mechanized work; self-shielded runs a longer arc, is more sensitive to stickout and wind, but one wire and one power source open the job in the field. Note that self-shielded does not mean "weldable in any wind" — a gale scatters the shielding flow and porosity follows; windbreaks are still part of the plan.

#### Key parameters and typical magnitudes
Keep parameters as magnitudes and the process has a floor under it (the following are typical magnitudes or indicative values; the qualified procedure, wire datasheet and machine settings govern):
- Wire diameter: gas-shielded commonly 1.2–1.6 mm magnitude; self-shielded mostly 1.6–2.4 mm coarse wire, high deposition and wind margin.
- Current: a 1.2 mm gas-shielded wire about 150–280 A magnitude; self-shielded coarse wire about 200–400 A magnitude.
- Voltage: 22–32 V magnitude; too high brings undercut and porosity, too low stubs the wire and gives a narrow, high bead.
- Polarity: gas-shielded commonly DCEP, self-shielded commonly DCEN (confirm in the datasheet; reversed polarity visibly degrades the process).
- Stickout: gas-shielded 10–20 mm magnitude; self-shielded is more sensitive, usually in the teens to low twenties of millimetres (indicative).
- Gas flow: CO2 about 15–25 L/min magnitude; too much entrains air, too little under-shields.
- Deposition: semiautomatic 2–5 kg/h magnitude (indicative); deposition efficiency around eighty-five percent magnitude, with no stub loss from changing rods.

#### Process window and sequence
Process chain: wire acceptance and storage → groove cleaning → tack welding → parameter trial → root, fill and cap passes → interpass deslagging and temperature control → visual inspection and NDT. A few hard rules:
- Dry wire storage is the first discipline; respect the datasheet's working time after opening — damp wire maps directly to porosity and hydrogen cracking.
- Clean oil, rust and water from some twenty to thirty millimetres each side of the groove (typical magnitude); moisture and oil are the first source of porosity.
- Choose wire diameter, polarity and current/voltage band by plate thickness and position first, then tune feed and travel; lock the production procedure to the qualified procedure.
- In vertical and overhead work, drop the current, shorten the arc and use a small weave so the slag shell can hold the pool; fill the crater at arc-out to prevent crater cracks.

#### Typical defects
Porosity: self-shielded's wind tolerance has limits (gales still defeat it) and damp wire. Slag inclusion: crust not cleaned between passes (flux-cored slag is thick — interpass cleaning is heavy discipline). Poor profile: voltage-speed mismatch. Fume (occupational health, not weld defect). Management focuses on "wire storage dry + interpass deslagging" — slag is a double-edged sword (all-position cradle versus cleanup load).

Three more to watch: lack of fusion and lack of penetration — current too low, travel too fast, narrow groove or uncleaned interpass slag; self-shielded at high deposition readily "welds fast without fusing in"; cracking — hydrogen-assisted delayed cracking in thick high-strength plate, managed together by preheat, interpass temperature, low-hydrogen wire and deslagging; undercut — voltage too high or stickout too long. Final defect identification belongs to metallography and NDT.

#### Failure criteria and boundary: where this card ends
On the process side, "judging" a weld means three things: visual appearance and dimensions accepted to drawing and weld class; internal defects referred to ultrasonic, radiographic and other NDT per the technical agreement; process qualification confirmed through the welding procedure qualification and the welder's or operator's certification — if any one fails, the whole batch's conclusion is in question. Defect interpretation belongs to [[ndt-overview]] and the individual testing cards.

This card covers only FCAW: principle, powder and slag system, the two shielding branches, parameters and sequence, and defect recognition. Solid-wire gas-shielded welding belongs to [[mig-mag-welding]], stick welding to [[smaw]], submerged arc to [[submerged-arc-welding]], TIG to [[tig-welding]]; wear-resistant hardfacing also often runs flux-cored wire, but its goal is a surface property, not a joint — that card is [[hardfacing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="FCAW: the tubular wire's skin packs flux powder, fed continuously, the powder's slag and gas shielding the pool with any external gas">
  <rect x="60" y="164" width="280" height="28" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g transform="rotate(16 204 88)">
    <rect x="176" y="52" width="36" height="78" rx="6" fill="var(--gray-4)" opacity="0.5"/>
    <rect x="184" y="30" width="20" height="24" rx="3" fill="var(--brand)" opacity="0.8"/>
  </g>
  <g transform="rotate(16 194 100)">
    <rect x="188" y="60" width="12" height="70" fill="var(--brand)" opacity="0.9"/>
    <rect x="191" y="60" width="6" height="70" fill="var(--orange)" opacity="0.9"/>
    <g fill="var(--surface)"><circle cx="194" cy="72" r="1.4"/><circle cx="194" cy="86" r="1.4"/><circle cx="194" cy="100" r="1.4"/><circle cx="194" cy="114" r="1.4"/></g>
  </g>
  <path d="M192 136 L206 136 L199 162 Z" fill="var(--orange)" opacity="0.8"/>
  <ellipse cx="202" cy="164" rx="22" ry="9" fill="var(--orange)" opacity="0.9"/>
  <path d="M64 158 q10 5 20 0 q10 -5 20 0" fill="none" stroke="var(--gray-4)" stroke-width="1.8"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="250" y="36">Tubular wire section</text>
    <text font-size="12" x="252" y="66">Steel skin + flux core</text>
    <text font-size="12" x="240" y="106">Slag and gas dual shield</text>
    <text font-size="12" x="62" y="146">Slag crust (holds pool)</text>
    <text font-size="12" x="60" y="221.4">Wind goes self-shielded, shops go gas — deslag on</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="266" y1="62" x2="210" y2="86"/>
    <line x1="100" y1="152" x2="64" y2="150"/>
  </g>
</svg>
```

### 一句话
The electrode's coating stuffed into continuous wire — slag and gas shielding together, all positions easy, site steelwork's king.

### 使用场景
**什么时候用**
- Site steelwork: buildings, bridges, ship blocks
- All-position efficient welding (slag's cradle in vertical and overhead)
- Outdoor wind-blown work (self-shielded)
- Site erection and repair of commercial-vehicle frames and construction-machinery thick plate
- Steel erection for factories, charging and energy-storage facilities

**什么时候不用**
- Thin fine welds — TIG
- Poorly ventilated enclosed spaces (heavy fume)
- Critical low-hydrogen welds (solid wire + mixed gas steadier)
- Passenger-car body-in-white robotic lines — tempo and automation fit favour MAG, laser and spot welding
- Thin-wall aluminium and copper alloys — gas-shielded or TIG systems fit better

### 主线位置
当前: 1
标题: FCAW flow
说明: Continuous wire + slag-gas dual shield

1. Wire prep —— store dry, manage baking
2. Set parameters —— current/voltage/wire speed matched
3. Weld —— continuous feed, slag and gas shielding
4. Deslag between passes —— crust fully off before covering (flux-core discipline)
5. Inspect —— profile and NDT, slag-cleanliness acceptance

### 容易混淆
- vs **Solid-Wire GMAW (MAG)**：cored vs solid — flux core's slag cradles all positions and resists wind but smokes and deslags; solid wire is clean and slag-free (robots' choice) in good shop air; "site flux core, shop solid wire". The difference is the slag's role and environment fit.
- vs **Stick Welding**：continuous vs rod-by-rod — flux core inherits stick's slag shield and wind tolerance while gaining continuous feed's tempo; "flux core = stick with an efficiency upgrade". The difference is tempo.
- vs **Submerged Arc Welding**：granular outside vs powder inside — SAW's flux lies outside (flat long seams dedicated); flux core's rides inside the wire (all-position flexible); "SAW for extreme efficiency, FCAW for position freedom". The difference is where the flux lives and the position domain.
- vs **Hardfacing (wear-resistant overlay)**：the same wire form, two goals — hardfacing wants a wear-resistant surface layer and the wire is only a carrier; FCAW wants a joint. Ask first whether the job is "join it" or "survive the wear".

### 选择题
Why do high-rise steel sites run self-shielded flux core rather than solid-wire GMAW — the most direct engineering reason?
- A. Flux-cored wire is cheaper
- B. High outdoor wind — solid wire's shielding gas blows away into porosity; self-shielded flux core makes its own slag and gas, windproof enough for open-air work
- C. Flux-cored welds are stronger
- D. Flux core needs no deslagging
答案: B
解析: "Wind" is site welding's first enemy — shielding-gas wind tolerance decides the process, and self-shielded's windproofness is its reason to exist; flux-cored wire costs more per kilo (A), and the slag crust still comes off — thicker, even (D backwards).

### 接下来学什么
- [[mig-mag-welding]] —— the solid-wire contrast: MIG/MAG
- [[smaw]] —— the coating's origin: stick welding
- [[submerged-arc-welding]] —— flux outside, the long-seam automatic: SAW
- [[hardfacing]] —— the other road for flux-cored wire: wear-resistant hardfacing
