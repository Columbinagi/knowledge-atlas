## 1902. Vapor Chamber

- id: `vapor-chamber`
- 主题: `t7`

### 是什么
A vapor chamber (VC) is a two-phase temperature-equalizing device that flattens a heat pipe into a thin plate. Inside it is also evacuated, charged with a working fluid and lined with a capillary structure, but instead of a one-dimensional tube cavity it is a two-dimensional flat cavity: the heat source sits on one face of the plate, the fluid evaporates there, the vapor spreads in every direction, condenses on the cold face of the whole plate and returns through the capillary structure. Heat is therefore not carried from one end to the other but spread from one point to a surface. Its headline metric is temperature uniformity — the top-face temperature difference can be held within the ±3°C class, the hot spot on the chip backside is flattened, and fins, fans or liquid cooling then carry the heat away. Its English name contains no pipe because it is no longer a tube but a thin plate with an internal cavity; thickness, flatness and the sealing process decide whether it can sit tight against the chip. In phones, GPUs and servers it is the next temperature-equalizing part after the heat pipe.

### 别名
VC vapor chamber, Vapor Chamber, two-dimensional heat pipe

### 图解

```html

<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Vapor chamber: 2D phase-change spreading for chip cooling"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Vapor chamber: flat 2D heat pipe</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Spread by evaporation–condensation · ±3°C uniformity</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Point source → plane sink, spread flat</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">5G phones and GPUs: temperature flattening</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry common position (as of 2026-10)</text></svg>

```

### 一句话
Heat spreads from a point to a surface — the 5G phone and GPU temperature-leveling workhorse.

### 演示注解
Figure note: evaporation–condensation spreading inside the plane, temperature uniformity ±3°C.

### 正文分点
#### Two-dimensional spreading from a point source to a plane sink
The chip is a point heat source: on a die a few square millimeters across the local heat flux is very high, and handing the heat straight to a heat sink leaves the hot spot standing in the middle. The job of the vapor chamber is to spread it in two dimensions: the working fluid evaporates locally where the heat source is, the vapor spreads sideways in the thin cavity, condenses and releases heat on the cooler top plate, and the condensate returns to the heat-source zone along the capillary structure. The whole plate is pulled level, the hot-spot temperature drops by the 5–15°C class, and the heat sink behind sees an even hot face instead of a spike. Compared with the one-dimensional carrying of a heat pipe, its value is not in moving heat far but in spreading it even — the scarcest step in chip cooling. The in-plane spreading speed depends on the thickness of the vapor cavity and the latent heat of the working fluid: the thinner the cavity, the slower the spread.

#### The challenge of ultra-thin (0.3–0.5 mm)
Phones must be thin, so the vapor chamber is pushed to 0.3–0.5 mm total thickness, and the vapor cavity, the capillary wick and the support pillars all have to fit inside. Too thin a cavity raises the vapor flow resistance and drops the heat-transfer capability; too thin a wick returns too little liquid and dries out easily; and support pillars must be laid out between the top and bottom copper plates to hold off atmospheric pressure and keep the thin cavity from collapsing — pillars packed too densely block the vapor, too sparsely and the cavity caves in. A thin cavity is also more sensitive to the charge: one drop too much can flood the condensing face, one drop too little and it dries out. Manufacturing mostly stamps or etches the cavity and pillars into copper plates, seals the edge by diffusion bonding or brazing, and finally fills the fluid, evacuates and seals. Flatness, seal reliability and residual gas are the yield killers — which is why an ultra-thin VC costs far more than a heat pipe.

#### Combined use with heat pipes
A real thermal solution rarely uses one part alone. Phones commonly stack a VC as the base, graphite sheet for lateral spreading and copper foil for local bridging: the VC flattens the SoC hot spot first, the graphite sheet spreads heat to the whole back cover, and the copper foil bridges locally. Laptops use a VC or heat pipes plus a fan: the VC covers both the CPU and GPU heat sources, and heat pipes carry heat to the remote fin stack. Servers and graphics cards use the VC as a base plate with a cold plate or a large fin stack pressed on top. The logic of the combination is layered: the phase-change part flattens and carries, the graphite part spreads within the plane, and the fan and liquid cooling dump heat to the environment. Each layer handles one stretch, and the interface material at the seams is just as critical — however good the VC, heat will not leave if it does not sit tight.

#### Four numbers for selection
Four numbers give the real measure: total thickness, temperature uniformity, maximum power and thermal resistance. Total thickness decides whether it fits inside the chassis, and in the ultra-thin class every 0.1 mm less means redesigning the cavity and the support pillars; uniformity looks at the top-face temperature difference at full power, and the ±3°C class is the common consumer-electronics figure; maximum power (Qmax) is the ceiling on how many watts it can spread, beyond which it dries out; thermal resistance links the chip junction temperature to the cold-end temperature. Also check flatness and mounting pressure — a VC is a rigid thin plate, and if it is not pressed flat the interface resistance eats all the benefit the phase change brings. Select by fixing the heat-source area and power first, then picking a model by thickness and uniformity, and finally measuring thermal resistance on samples.

### 使用场景
**什么时候用**

- 5G phone SoC cooling
- GPU/CPU temperature leveling
- Data-center server cooling
- Temperature-equalizing base for high-power LEDs and lasers
- Heat-spreader base plates for IGBT and power-electronics modules

**什么时候不用**

- Thickness limits (0.3 mm is the thinnest capillary wick limit)
- Cost higher than a heat pipe — the process complexity of spreading flat
- Where the heat source and the heat sink are far apart — a heat pipe or liquid cooling fits better
- Very cost-sensitive high-volume products — process complexity pushes the unit price up

### 容易混淆
- vs **heat-pipe**：a heat pipe carries heat in a line, one-dimensionally, while a vapor chamber spreads it as a plane in two dimensions — the upgrade from carrying to spreading.
- vs **liquid-cooling-plate**：a liquid cooling plate is forced water cooling (active) and a vapor chamber is passive phase change (no power draw) — the active-versus-passive split of the cooling job.
- vs **graphite-film**：graphite film spreads heat through an in-plane high-conductivity solid sheet without phase change, and it can be made very thin and cheap; a vapor chamber relies on phase change, has a higher effective conductivity and can also carry heat across its thickness from one face to the other, but is thicker, dearer and rigid. Phones usually stack the two rather than choose one. Both spread heat within the plane, but one does it with material and the other with phase change.

### 选择题
Why is a vapor chamber more suitable than a heat pipe for chip cooling?
- A. The chip is a point heat source: a heat pipe carries heat in a line while a vapor chamber spreads it across a plane and flattens the hot spot — even backside temperature
- B. A vapor chamber bears higher pressure so it can be made thinner
- C. A vapor chamber needs no evacuation
- D. The condensate returns faster

答案: A

解析: The chip is a point heat source — a heat pipe carries heat in a line (from one end to the other); a vapor chamber spreads it as a plane (from the center in every direction) — the whole chip backside is heated evenly → the hot-spot temperature drops by the 5–15°C class.

### 接下来学什么
- [[heat-pipe]] —— heat pipe comparison
- [[liquid-cooling-plate]] —— liquid cooling plate comparison

### 来源
- Industry common position (as of 2026-10)
