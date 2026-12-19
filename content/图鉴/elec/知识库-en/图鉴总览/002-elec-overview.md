## 002. Auto Electronics Atlas Overview

- id: `elec-overview`
- 主题: `t0`

### 你可能会说

> I want to understand the electronics in a car systematically — where do I even start? This card is the map.

### 是什么

The Auto Electronics Atlas Overview is the entry card of the whole atlas: 160 cards across 9 topics take a car's electronics from components to vehicle-level delivery. This card explains the three-layer view, how the eight technical topics divide the work, and which subjects this atlas deliberately does not cover.

### 别名

Overview、Auto electronics guide、Reading map、EE atlas home、Car-electronics knowledge map、EE Atlas entry

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow: five stations — Hardware, Power, Sensing, Networks, Software; five boxes linked left to right along a dotted track, topic names above or below with leader lines, the first station highlighted as the start">
  <text x="200" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text-2)">The five-step chain</text>
  <path d="M47 125 H351" stroke="var(--border)" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>
  <g stroke="var(--border)" stroke-width="1.2" fill="none" stroke-linecap="round">
    <path d="M47 96 V102"/>
    <path d="M123 148 V156"/>
    <path d="M199 96 V102"/>
    <path d="M275 148 V156"/>
    <path d="M351 96 V102"/>
  </g>
  <g font-size="13" font-weight="500" text-anchor="middle">
    <text x="47" y="92" fill="var(--text)">Hardware</text>
    <text x="123" y="172" fill="var(--text-2)">Power</text>
    <text x="199" y="92" fill="var(--text-2)">Sensing</text>
    <text x="275" y="172" fill="var(--text-2)">Networks</text>
    <text x="351" y="92" fill="var(--text-2)">Software</text>
  </g>
  <rect x="13" y="97" width="68" height="56" rx="14" fill="var(--brand)" opacity=".07"/>
  <rect x="15.5" y="99.5" width="63" height="51" rx="12" fill="var(--brand)" opacity=".11"/>
  <g text-anchor="middle" font-size="12" font-weight="600">
    <rect x="18" y="102" width="58" height="46" rx="10" fill="var(--brand)"/>
    <text x="47" y="129" fill="var(--on-brand)">t02</text>
    <rect x="94" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="123" y="129" fill="var(--text-2)">t03</text>
    <rect x="170" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="199" y="129" fill="var(--text-2)">t04</text>
    <rect x="246" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="275" y="129" fill="var(--text-2)">t05</text>
    <rect x="322" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="351" y="129" fill="var(--text-2)">t06</text>
  </g>
  <g stroke="var(--text-3)" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M82 121 L86 125 L82 129"/>
    <path d="M158 121 L162 125 L158 129"/>
    <path d="M234 121 L238 125 L234 129"/>
    <path d="M310 121 L314 125 L310 129"/>
  </g>
  <text x="200" y="200" text-anchor="middle" font-size="12" fill="var(--text-3)">The last three steps close the chain · see the topic list</text>
</svg>
```

### 一句话

This card is the map of 160 auto-electronics entries: nine topics running from components to vehicle delivery — read it before entering any other card.

### 演示注解

One sequential chain; the last three steps close into the vehicle view and quality lines.

### 正文分点

#### What this atlas covers

159 entries plus this overview, 160 cards in all. A car's electronics divides into three layers: components (chips, power devices, sensors, connectors), circuits and communication (inverters, buses, diagnostic protocols), and systems and assurance (domain software, E/E architecture, EMC, manufacturing and test). Every card explains the "why" behind one device, circuit, protocol or software module and carries one field-level anchor — a criterion, a failure phenomenon or a selection trade-off. Vehicle-level topics (models, platforms, market) belong to part 1; material properties and forming processes belong to parts 2 and 3, and this atlas does not repeat them.

It is not a directory index but a causal map: it explains why the eight topics are cut the way they are, who depends on whom, and which card a given question belongs to.

The three-layer split is not for tidy layout — automotive electronics fails and is verified at three scales. A device first passes automotive qualification: repeated wide-temperature cycling, vibration and damp heat, long-life degradation; fail any of them and it never gets on the car. A circuit is then bound by electrical and communication metrics: withstand voltage, switching loss, timing, bit error rate, EMC margin — let any one slip and the system layer cannot save it. The system finally faces vehicle functions and regulations: functional safety, diagnostic reachability, energy consumption and emissions, serviceability. Mix the scales and the discussion goes off the rails: answering a vehicle-level question with a board-level component parameter, or squeezing a device choice with vehicle-level metrics, both produce conclusions that look evidence-based but are misaligned.

The three layers are a trade-off, not a ladder of tightening limits. The closer to the device, the more performance headroom and cost flexibility — and the worse replaceability and the longer the development cycle; the closer to the system, the more integration freedom, but one architecture decision can lock the choice space of every layer below it. That is why every card closes with a boundary sentence: how far this device reaches, which card the neighbouring content lives in. Before digging, ask which layer your question sits in — cheaper than opening a very deep card first. Pick the wrong layer and reading more carefully only takes you further astray.

Turn the three layers sideways and the whole atlas is about two flows. The energy flow starts at the traction battery, goes through high-voltage distribution and pre-charge into the inverter, where power devices chop it into three phases that drive the motor; DC-DC converters and on-board chargers then step high voltage down to low voltage and AC to DC. The information flow takes another path: sensors turn angle, temperature, pressure and acceleration into electrical signals, which conditioning, A/D conversion and bus packaging deliver to the domain controller, and software sends commands back to actuators. The two flows meet at the inverter: control needs rotor angle, current samples, deterministic latency, and an architecture decision on where that controller sits. Once you see the junction, you understand why local optima inside a single topic keep getting sent back by the other flow's constraints.

#### How to read it

Two routes. Sequential: start from the chip chain in t1 and follow hardware foundation, circuits and networks, systems, delivery — every card's "Main-line position" marks its place on that chain. On demand: come in with a field question (a CAN message went missing, why a domain controller resets), search for it, then use "confusions" to rule out near-neighbours. Grab three things per card: the one-line definition, the field anchor and the closest confusion; "usage" and the quiz support self-testing, and the closing links hop between related entries. On a first visit, read the t1 chip overview and the t6 architecture overview — head and tail — then fill in the middle.

Worth memorizing the standard skeleton of a card: the opening definition answers what it is, the body points answer why it works this way, process and parameters answer how it lands, usage and confusions answer when it applies and what not to confuse it with, and sources answer where the evidence is. Scan any card in that order: use the definition to decide whether to read closely, then use the boundary to decide where to stop. The overview only answers where to go; device-level parameters always stay in their topic cards.

On a first visit, do not read from the first t1 card straight through to t8. A cheaper order: build the three layers and two flows here, then read the t1 chip overview and the t6 E/E architecture overview — head and tail — and fill the middle from whatever question you actually have. When looking something up, search to locate the topic, use confusions to separate near-neighbour concepts, then follow the closing links to adjacent entries — three cards in one look beats grinding one card.

#### Topic breakdown

Chips and Semiconductors 22 cards (hardware foundation), Power Electronics and e-Drive 22 (how electrical energy is converted), Sensors and Actuators 20 (how physical quantities enter and leave), In-Vehicle Networks 20 (how signals move between nodes), Domain Control and Software 20 (how computation is organized), E/E Architecture 18 (pulling all of it into the vehicle view), EMC and Reliability 18 (why it can be installed in a car), Manufacturing and Test 19 (how it gets built and verified). Counts include each topic's intro card.

The eight topics are not a flat table of contents but segments cut along the two flows, with dependencies. t1 is the raw material for t2 and t5 — without automotive-grade devices, neither power conversion nor controllers exist; t2 handles energy conversion, t3 handles physical quantities in and out, t3's output reaches t5 through t4, and t6 finally gathers it all into the vehicle view. t7 and t8 are cross-cutting quality lines: the former answers why it can be installed and last, the latter how it gets built and verified. So reading t1 first and t6 first do not conflict: one is the source and one is the tie-off point.

Segments are the index; recognizing them beats memorizing titles: 1xx automotive chips and semiconductors, 2xx power electronics and e-drive, 3xx sensors and actuators, 4xx in-vehicle networks and communication, 5xx domain control and software, 6xx E/E architecture, 7xx EMC and reliability, 8xx electronics manufacturing and test, 0xx the overview. The first card of each topic is its intro card (automotive-grade semiconductors overview, E/E architecture overview and so on) — read the intro to see the topic's outline instead of reading from the top.

The boundary is explicit: this card only covers how the electronics stack is organized and which card to consult next. It does not restate any topic card's detail, gives no selection verdict, and stays out of vehicle mechanics, material processes and the market. Once you need a concrete parameter, criterion or failure mechanism, this card's job is done — take the question to the card in the matching segment.

#### Where to start

- [[automotive-semiconductor]] —— the first card of the hardware foundation: automotive-grade semiconductors
- [[can-bus]] —— if communication comes first: CAN is the common language of in-vehicle networks
- [[eea-overview]] —— for the vehicle view: an E/E architecture overview

The three entries match three ways in: sequential study takes the first, communication-first takes the second, vehicle-up takes the third. If all you want right now is a map, this page plus these three entry cards are enough; there is no rush to open a segment. Come back with a concrete question and enter by segment.

### 使用场景

**什么时候用**

- First visit to this atlas, unsure which topic to start from
- Deciding which card owns a question (chip, bus, architecture, rework)
- Planning study order along topic segments t1–t8
- Deciding which topic a new term belongs to: check the segment, then the topic's intro card
- Building shared language with new or cross-functional colleagues: the map first, topic detail second
- Self-check while reviewing: can you string the eight topics into one energy flow and one information flow

**什么时候不用**

- Looking up one specific device such as IGBT — searching is faster
- Reading about vehicle models, platforms or markets — that is part 1
- A specific parameter or failure criterion is already identified — read that card; the overview gives no device-level detail
- You need to choose a part, design a verification plan or set a troubleshooting order — criteria live in topic cards and datasheets; the overview only points the way
- You want material properties, forming processes or motor mechanical structure — those belong to other atlas parts

### 容易混淆

- vs **Vehicle engineering**：vehicle engineering covers the whole car — mechanics, chassis, vehicle dynamics — while this atlas covers only the electronics: devices, circuits, protocols and software; vehicle-level content belongs to part 1.
- vs **Consumer electronics**：both involve chips and software, but automotive electronics is bound by automotive temperature ranges, long service life, functional safety and supply-chain constraints — a completely different qualification logic, which is what topics t1 and t7 exist for.
- vs **Embedded systems**：embedded systems is a generic concept for any device; this atlas treats embedded technology strictly in the vehicle context, always against the premise of automotive-grade constraints.
- vs **Repair manuals and DTC libraries**：repair material gives pin numbers, wire numbers and fault codes so you can work directly on the car; this atlas explains principles and criteria so you can derive a check order even on a model with no ready-made material. One is a ready answer, the other a method to find answers — complementary, not interchangeable.

### 选择题

To understand why high-end e-drive inverters are switching to silicon carbide, which reading path makes sense?

- A. Jump straight to the manufacturing and test topic
- B. Read the power electronics and e-drive topic first, then back-fill device physics from the semiconductor materials card
- C. The atlas overview alone is enough
- D. Start from software-defined vehicle and work backwards to hardware

答案: B

解析: SiC is a power-device question, so t2 is the home ground; why SiC withstands high voltage and high frequency is device physics, explained in the semiconductor materials card in t1. Topic first, root second — cheaper than grinding material physics or jumping to manufacturing.

### 接下来学什么

- [[automotive-semiconductor]] —— the first card of the hardware foundation: automotive-grade semiconductors
- [[can-bus]] —— if communication comes first: CAN is the common language of in-vehicle networks
- [[eea-overview]] —— for the vehicle view: an E/E architecture overview

### 来源

- This atlas's Content Specification and term manifest
