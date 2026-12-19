## 1933. ABF Buildup Dielectric Film

- id: `abf-film`
- 主题: `t7`

### 是什么
ABF-type buildup dielectric film is an epoxy-based photosensitive dielectric film made specifically for the buildup process of IC substrates: it is laminated onto the core, then laser-drilled, copper-plated and patterned, building up micrometer-scale wiring layer by layer. The ABF in the name began as Ajinomoto's trade name for its buildup film and later became the generic term for this class of glass-free epoxy dielectric. Together with the core and copper foil it is one of the three major substrate materials — substrate line width reaching the 10 μm level and microvias as small as the μm level both depend on this film: no glass cloth, uniform film thickness, low dielectric loss and firm bonding to copper. It is usually supplied as rolled resin film in 10–30 μm thickness grades, chosen by substrate layer count and wiring resolution. When selecting, check thickness uniformity and dielectric grade first, then price.

### 别名
ABF film, buildup film, photosensitive dielectric film, build-up film

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="ABF buildup film system (generic)"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Buildup film: the substrate's dielectric</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Laminate → laser via → plate → pattern</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">No glass cloth — μm vias free of fiber snags</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Low loss · firm copper bond</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Layer count caps wiring density</text></svg>
```

### 一句话
A glass-free photosensitive dielectric film for substrate buildup, the dielectric behind fine lines and microvias

### 演示注解
Figure note: laminate → laser via → copper plating → patterning, growing layer by layer.

### 正文分点
#### How the "buildup" grows
Buildup grows routing layers on the core one at a time: laminate (or coat) the dielectric film → laser drill → electroless copper to fill the vias → pattern → repeat. ABF resin film is the reference material for this layer, one of the three major substrate materials alongside the core and copper foil — every extra buildup layer adds a layer of wiring density. It sounds like a simple loop, but the hard part is getting three things right at once in every round: the film must lie flat, the via must be drilled true and the copper must fill solid. The more layers, the more error accumulates; by around the tenth layer the few-tenths-of-a-micrometer deviation of the first layers has already grown into an alignment problem. So buildup is not the muscle work of "pressing more layers" but the matching of material, equipment and process window.

#### The three challenges of fine lines
The dielectric layer has to pass three gates at once: low dielectric constant and loss so high-frequency signals are neither slowed nor attenuated; strong bonding to copper so fine lines do not peel or lift during plating, etching and thermal cycling; and no glass cloth, because fibers snag microvias and make the dielectric uneven. The three pull against each other — fillers that lower the dielectric constant often weaken bonding, and formulations that improve flow may sacrifice heat resistance. The ABF system meets all three through filler grading and curing chemistry: inorganic filler (mostly silica) holds thermal expansion and tunes the dielectric, while the resin and coupling agent bond to copper. When selecting a film, do not look at one dielectric constant alone; sample-verify the three together.

#### Laser-drillable and photoimageable
The buildup film can be ablated straight into vias by CO2 or UV laser, with no mechanical drill bit; some systems are also photoimageable, making blind-via patterns directly from exposure and development. This is the key capability that separates it from conventional glass-cloth substrates — glass cloth blocks the laser and fibers leave burrs on the via wall, so only a glass-free film can drill clean micrometer-scale microvias. Small via diameter and high depth ratio make it sensitive to both film uniformity and laser parameters: too little energy does not cut through, too much makes the via conical with residue at the bottom that cannot be cleaned. Making micrometer-scale through vias in a 10–30 μm dielectric layer means film thickness uniformity directly sets substrate yield — where one panel is slightly thicker or thinner, the vias are drilled inconsistently.

#### Supply and domestic substitution
ABF-type film has long been the most bottlenecked link in substrate materials: high-end film is dominated by a few Japanese makers, the formulation, filler and film-forming process are all difficult, and customer qualification cycles are long — a substrate maker switching to a new film often has to re-qualify the whole buildup process. Domestic substitution has made progress in recent years, but the hard part is not "making one film" but batch stability: thickness tolerance, dielectric consistency and compatibility with different copper surface treatments all amplify on high-layer-count substrates if any one of them drifts. For users, ask three things when selecting: is there a stable production batch, is there a qualification record at the target substrate maker, and is there a second source if supply is cut off. A cheap film with unstable batches loses far more in yield than it saves in material cost.

### 使用场景
**什么时候用**

- IC substrates and high-end HDI boards — the dielectric layer for fine lines and μm-scale vias
- High-frequency high-speed packaging substrates — low dielectric constant and low loss for signal integrity
- High-layer-count substrates for servers, GPU and AI chips — buildup stacks of around ten layers
- Interposers for Chiplet and 2.5D packaging — where fine-line rerouting is needed

**什么时候不用**

- Ordinary multilayer rigid boards — glass-cloth substrates are cheaper and mechanically stronger
- Thick boards needing mechanically drilled through holes — buildup film only serves thin-layer microvia processes
- Cost-sensitive high-volume consumer boards — prepreg lamination is far cheaper and accurate enough

### 容易混淆
- vs **ic-substrate**：A substrate is the assembled structure of finished buildup layers, while buildup film is the dielectric material of one layer — the whole and the layer meet on one substrate; without the dielectric film there is no fine-line layer.
- vs **fr4**：FR-4 is a glass-cloth reinforced rigid substrate (the core world), while buildup film is a glass-free photosensitive dielectric (the buildup world) — the line between "cloth" and "film" is the line between conventional boards and substrate buildup.
- vs **prepreg**：A sheet of glass cloth impregnated with epoxy, relying on resin flow to fill during lamination, the interlayer dielectric of conventional multilayer boards; buildup film is glass-free with uniform thickness, made for the thin fine-line layers of substrates — the division of labor between "cloth sheet" and "thin film".

### 选择题
Why does the buildup dielectric of an IC substrate not use glass cloth reinforcement, but is made a glass-free homogeneous film?
- A. Glass-cloth fibers snag μm-scale laser microvias and make the dielectric uneven — only a glass-free homogeneous dielectric can make fine lines and microvias
- B. A glass-free film conducts heat better
- C. Glass cloth does not conduct and so is unsuitable as a dielectric
- D. Glass cloth is too expensive

答案: A

解析: The fiber diameter and weave of glass cloth snag μm-scale laser microvias and make the local dielectric properties fluctuate — only a glass-free homogeneous dielectric can make fine lines, laser vias and stable dielectric at the same time, and this is the fundamental difference between buildup film and prepreg.

### 接下来学什么
- [[ic-substrate]] —— compare against the substrate assembly — the "foundation" of fine lines
- [[fr4]] —— compare against the core world — the glass-cloth rigid substrate benchmark

### 来源
- General industry consensus (as of 2026-11)
