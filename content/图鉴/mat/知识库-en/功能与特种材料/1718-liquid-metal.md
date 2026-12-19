## 1718. Gallium-based Liquid Metal

- id: `liquid-metal`
- 主题: `t7`

### 是什么
Gallium-based liquid metal is a gallium alloy with a melting point near or below room temperature (Ga-In-Sn, e.g. Galinstan/EGaInSn melting at about -19°C) — a non-toxic, non-volatile room-temperature liquid conductor, and a star material for high-power chip heat conduction and flexible circuits. It is a low-melting-point metal, not the solid amorphous alloy that phone-hinge marketing calls liquid metal. Against mercury it is non-toxic, with extremely low vapor pressure and a boiling point as high as the 2000°C class — it neither poisons by evaporation nor outgasses heavily in vacuum; its conductivity is on the order of ordinary metals, and its thermal conductivity is about 17–39 W/(m·K), ten times that of silicone grease. Common forms are thermal paste, preformed pad, a sealed liquid-metal pad and micro-droplet ink — in essence all of them combine the thermal and electrical conductivity of a metal with the wetting of a liquid.

### 别名
Ga-In-Sn alloy, Galinstan (EGaInSn), liquid-metal thermal paste

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Gallium-based liquid metal schematic: thermal conductivity 17–39 W/(m·K), an order above silicone grease and free of dry-cracking; gallium alloys violently with aluminum and turns the part into slag, so contact parts must be steel, tantalum, tungsten or ceramic; the oxide film can set printed flexible circuits but clogs pumps"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Liquid metal: top thermal · Al is fatal</text><text x="90" y="42" text-anchor="start" font-size="13" font-weight="700" fill="var(--text-2)">Thermal conductivity (W/(m·K))</text><text x="84" y="63" text-anchor="end" font-size="12" fill="var(--text-3)">Grease</text><rect x="90" y="52" width="60" height="14" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="156" y="63" text-anchor="start" font-size="12" fill="var(--text-3)">1–5</text><text x="84" y="85" text-anchor="end" font-size="12" fill="var(--text-2)">Liquid metal</text><rect x="90" y="74" width="200" height="14" fill="var(--brand)"/><text x="296" y="85" text-anchor="start" font-size="12" fill="var(--brand)">17–39</text><rect x="14" y="104" width="372" height="66" rx="8" fill="var(--surface)" stroke="var(--red)" stroke-width="1.5"/><path d="M60 116 Q48 132 60 141 Q72 132 60 116 Z" fill="var(--brand)"/><text x="60" y="157" text-anchor="middle" font-size="12" fill="var(--text-3)">Ga droplet</text><line x1="80" y1="128" x2="112" y2="128" stroke="var(--border)" stroke-width="1.5"/><rect x="120" y="118" width="34" height="20" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="137" y="131" text-anchor="middle" font-size="12" fill="var(--text-2)">Al</text><path d="M120 118 L154 138 M154 118 L120 138" stroke="var(--red)" stroke-width="2" fill="none"/><text x="240" y="126" text-anchor="middle" font-size="12" fill="var(--red)">Violent: Al turns to slag</text><text x="240" y="146" text-anchor="middle" font-size="12" fill="var(--text-2)">Use steel, Ta, W, ceramic — never Al</text><text x="240" y="160" text-anchor="middle" font-size="12" fill="var(--text-3)">Mercury banned · Ga-based is safe</text><text x="200" y="184" text-anchor="middle" font-size="12" fill="var(--text-3)">Oxide film: enables printing, clogs pumps</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">A liquid shim above grease — no Al near</text></svg>
```

### 一句话
Ga-In-Sn blended into Galinstan stays liquid at room temperature, non-toxic and non-volatile, and conducts heat at 17–39 W/(m·K), an order above silicone grease — it is a liquid shim that does not dry-crack and can creep; but gallium alloys violently with aluminum and dissolves an aluminum part into slag within hours, so contact parts accept only steel, tantalum, tungsten or ceramic.

### 演示注解
Figure note: the upper half is the heat-conduction bar comparison (the brand-colored long bar is liquid metal); the red box below is the first safety red line — the droplet meets an aluminum block and is crossed out, with the usable and unusable contact-part list on the right.

### 正文分点
#### Why gallium
Mercury is toxic and its vapor dangerous, and has been phased out everywhere; gallium melts at 29.8°C, and blended with indium and tin into Galinstan it drops below room temperature and stays liquid, while its boiling point is as high as the 2000°C class — no evaporation, no toxicity, and a thermal conductivity of about 17–39 W/(m·K): the proper replacement for quicksilver.
Its heat conduction is an order of magnitude above silicone grease (1–5 W/(m·K)): as a thermal interface material it is a liquid metal shim — it does not dry-crack and can creep a little to fill microscopic unevenness; it is the top solution for extreme overclocking and high-power CPU cooling.
The division of labour between indium and tin is clear: they mainly lower the melting point, and when the ratio moves, melting point, viscosity and wetting all move with it. A liquid changes volume with heat more markedly than a solid, so the package must keep a margin, otherwise pump-out appears before any thermal failure.

#### Oxide film is a double-edged sword
Gallium exposed to air immediately forms a Ga2O3 film: the good side is that micro droplets set — they can be printed directly into flexible circuits and soft-robot structures; the bad side is that film fragments pile up and block the flow when pumping, and the sealing interface becomes sticky — engineering controls the film with acidic or basic environments or with electrochemistry.
The film has two more side effects: surface tension is high, so droplets will not spread flat on glass or plastic, and surface modification or a plated substrate is often needed before coating; the film conducts poorly, so contact resistance is high in an electrical contact and must be broken by rubbing or treated electrochemically. Whether it helps or makes trouble depends on the article form: it helps printing set the shape and makes trouble in pumped seals.

#### Corrosion warning (the most important safety item)
Gallium alloys violently with aluminum — an aluminum block dropped into gallium dissolves into slag within hours; contact parts must be steel, tantalum, tungsten or ceramic, and aluminum heat sinks and aluminum-shell vessels are absolutely forbidden. Forget this line and the product is scrapped outright.
The mechanism is the same class as amalgamating aluminum with mercury: gallium first destroys the oxide film on the aluminum surface, then penetrates along grain boundaries to form a low-melting alloy, and the aluminum part loses strength and crumbles into slag, irreversibly, within hours. So aluminum heat sinks and die-cast aluminum housings are deadly enemies; the safe practice is to limit contact faces to steel, tantalum, tungsten or ceramic, or to keep the liquid inside a flexible package away from structural parts.

#### Application forms and packaging
Three classes by article: first, thermal interfaces, made as thermal paste, a preformed pad or a liquid-metal pad sealed in a metal shell, used in high-power CPU/GPU and power modules; second, printed lines, using micro-droplet direct writing or screen printing for flexible conductors, antennas and strain sensing; third, electromechanical structures, covering soft robots, deformable liquid switches and pumped cooling loops. Whichever class, packaging is often harder than the material itself: seal against leaks, leave expansion margin for thermal cycling, prevent short circuits in the circuit, keep aluminum away from contact faces, and for pumped loops also account for power draw and maintenance windows.

### 使用场景
**什么时候用**

- Ultimate thermal interfaces for high-power chips and CPUs, flexible printed circuits, liquid-metal cooling loops
- Interfaces where power density is too high for silicone grease (GPU extreme overclocking, power modules)

**什么时候不用**

- Any aluminum contact part in the system — alloying corrosion is irreversible
- Sealed high-temperature high-power systems without expansion management — liquid expansion and oxidation need dedicated design
- Open structures that must be maintenance-free long term and cannot be sealed or dammed — leaks and oxide film keep making trouble

### 容易混淆
- vs **Mercury**：mercury is toxic and strongly volatile; gallium-based metal is non-toxic and non-volatile — thermometers and mirror applications have completed the replacement.
- vs **"Liquid metal" amorphous alloy**：the liquid metal advertised for phone hinges is a solid amorphous zirconium alloy — the names collide; one is a true liquid and the other a solid disordered state, so judge by chemical composition, not by name.
- vs **Thermal silicone grease**：grease is cheap, insulating and process-mature, but it dry-cracks, pumps out and worsens its thermal resistance over time; liquid metal conducts an order of magnitude better and does not dry, but it conducts electricity and attacks aluminum — pick grease for insulating peace of mind, liquid metal for ultimate heat conduction.

### 选择题
What happens if gallium-based liquid metal is put into an ordinary aluminum heat sink?
- A. Gallium alloys violently with aluminum — the aluminum contact face loses strength and crumbles off as slag; this is the first safety red line of liquid-metal application
- B. There is no reaction
- C. Heat conduction gets better
- D. It only gets dirty

答案: A

解析: Gallium has a very strong affinity for aluminum, and alloying at the contact face makes the aluminum lose strength and crumble off as slag — this is the first safety red line of liquid-metal application, so vessels and contact parts must avoid aluminum.

### 接下来学什么
- [[aluminum-foam]] —— another form of aluminum-based material
- [[amorphous-alloy]] —— the other holder of the liquid metal name

### 来源
- A melting point of about -19°C for Galinstan (EGaInSn) and a thermal conductivity of about 17–39 W/(m·K) are the common literature position for gallium-based liquid metal (as of 2026-10)
- Alloying corrosion between gallium and aluminum is a recognized phenomenon in materials science
