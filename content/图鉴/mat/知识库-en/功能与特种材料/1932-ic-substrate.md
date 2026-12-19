## 1932. IC Substrate

- id: `ic-substrate`
- 主题: `t7`

### 是什么
An IC substrate is the bridge board between the chip and the PCB, often called a package substrate in the industry: chip bump pitch is at the micrometer level while PCB pads are at the hundred-micrometer level, and the substrate translates between these two languages — micrometer-scale traces and microvias fan out and scale up the chip pins into a ball array the PCB can take on. Its precision is a magnitude above ordinary PCB: line width and spacing reach the 10 μm class, layer counts run from a few layers to around twenty, and the dielectric is BT resin or ABF build-up film. The substrate does three things at once: it mechanically supports the chip, conducts the chip's heat out, and provides electrical interconnection and protection for the chip. By dielectric and use, BT substrates mostly serve memory, RF, and analog chips, while ABF substrates are the mainstream for large chips such as CPUs and GPUs; substrate cost is a major share of advanced packaging, so choosing a substrate is really choosing a process route and a supplier's capability.

### 别名
package substrate, ABF substrate, BT substrate

### 图解

```html

<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="IC substrate diagram: micrometer-scale traces fanning out chip pins"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">IC substrate: the bridge from chip to PCB</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Micrometer traces fan out the pins</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">ABF and BT dielectric stacked layer by layer</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">The core material of advanced packaging</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry common position (as of 2026-10)</text></svg>

```

### 一句话
Traces as fine as the micrometer scale fan the chip pins out into a solderable pattern.

### 演示注解
Figure note: micrometer-scale traces fanning out the chip pins.

### 正文分点
#### Fan-out and signal translation
The three-level translation is the first key to understanding a substrate. The finest bump pitch on the chip is at the micrometer level, and the signal has to come out from there; the substrate uses micrometer-scale traces, multilayer routing, and μm-class microvias to fan these out and rearrange them layer by layer; on the back side of the substrate the ball pitch relaxes to the hundred-micrometer level, which just meets the coarse traces of the PCB. This progressive scaling is not waste — the wider the pitch, the lower the demands on placement accuracy and soldering, and only then can overall system cost come down. Fan-out must also handle power and ground at the same time: large currents need wide copper and low impedance, high-speed signals need controlled impedance and reduced crosstalk, so a substrate is often a multilayer structure with fine-line regions and power-plane regions interleaved. The more fan-out layers, the finer the pitch that can be traded for — which is why advanced packaging keeps adding layers.

#### ABF and BT: the two dielectrics
The dielectric sets how fine and how fast a substrate can be. BT resin (bismaleimide-triazine) is heat resistant, low in moisture absorption, dimensionally stable, and a mature process, making it the mainstay for memory, RF, and analog substrates; its line precision is mostly in the tens-of-micrometers range, which is adequate and cheap. ABF is an epoxy-based build-up dielectric film with no glass cloth, so microvias can be built up layer by layer, and line width can reach the 10 μm class or even finer, making it the first choice for large chips and high-frequency, high-speed substrates. The two are not substitutes but a division of labor: a high-end substrate is often a BT core as the base with ABF built up above and below — the core provides rigidity and through-vias, while the build-up provides fine lines. Choosing a dielectric is choosing a precision ceiling: if the precision is adequate, BT is cheaper; if you need the 10 μm class, only ABF will do.

#### The yield barrier of fine lines
A 10 μm line width means hundreds of lines side by side per millimeter, and the manufacturing difficulty multiplies: if substrate flatness is insufficient, trace alignment drifts; if layer-to-layer registration is slightly off, microvias miss; if plating uniformity falls short, fine lines are over-etched or under-plated. The process relies on semi-additive plating — a thin seed layer first, pattern plating to build thickness, then a flash etch — so that line width can be held; every layer also needs visual inspection and electrical test. Yield itself is technical strength: with the same design, if others hold 10 μm stably while you can only manage 15 μm, both cost and performance fall short. So a substrate maker's competitiveness lies not in single-point equipment but in tuning experience across the whole material-process-inspection chain; this is also why substrate capacity expands far more slowly than PCB — equipment can be bought, tuning experience cannot.

#### Core and build-up processes
A substrate is structured like a sandwich: a core in the middle with build-up layers stacked above and below. The core is usually BT resin with glass cloth, drilled and plated through first and then patterned, providing mechanical rigidity and through interconnection; the build-up uses ABF-type dielectric film laminated layer by layer, with laser-drilled microvias, chemically plated copper fill, and then fine-line patterning. The upper and lower build-up layers must be built symmetrically — asymmetry in layer count and uneven copper distribution warp the board, and excessive warpage fails placement and reflow outright. So when designing, look beyond line width to the stack-up and copper balance; in prototyping, ask the factory about its warpage control capability first, which is far cheaper than fixing it afterwards. In stack-up design the core sets rigidity and cost while the build-up sets routing density — how many layers of each is the central trade-off of substrate design.

### 使用场景
**什么时候用**

- CPU/GPU package substrates
- Memory chip packaging
- RF and analog chip packaging
- ABF substrates for server and AI accelerator chips — more layers, finer lines, thicker power layers
- Interposer substrates for chiplet and 2.5D packaging — rerouting between the silicon interposer and the PCB

**什么时候不用**

- Ordinary consumer-level boards — the substrate form and cost do not match
- Simple devices with few pins and cost sensitivity — lead frames or QFN plastic packages are cheaper
- Cases needing high-temperature service or extremely high thermal conductivity — ceramic substrates (DBC/AMB) fit better

### 容易混淆
- vs **fr4**：FR-4 does whole-board circuitry at the hundred-micrometer line width, while a substrate does chip fan-out at the 10 μm class — precision differs by an order of magnitude.
- vs **mcpcb**：MCPCB solves heat dissipation, while a substrate solves high-density interconnection — one handles heat, the other handles routing.
- vs **lead frame**：traditional packages use an etched or stamped metal frame for pins and connect the chip by wire bonding, which is cheap but limited in pin count and density; substrates use fine traces and microvias for high-density flip-chip interconnection — frame-and-wire and substrate fan-out are two packaging generations.

### 选择题
What role does a substrate play in chip packaging?
- A. It replaces the transistors inside the chip
- B. It stores electrical energy for the chip
- C. It acts as the chip shell against water and dust
- D. It provides mechanical support and heat dissipation for the chip and fans the pins out to the PCB

答案: D

解析: Chip bump pitch is at the micrometer level while PCB pads are at the hundred-micrometer level — the substrate uses fine traces plus multilayer microvias to translate between the two languages, and also handles heat dissipation and protection.

### 接下来学什么
- [[fr4]] —— FR-4 comparison
- [[mcpcb]] —— aluminum-based board comparison

### 来源
- Industry common position (as of 2026-10)