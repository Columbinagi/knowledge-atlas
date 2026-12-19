## 005. NEV Knowledge Atlas Overview

- id: `start-here`
- 主题: `t0`

### 你可能会说

> How is this atlas organized? What does it contain, and which card should I read first?

### 是什么

The NEV Knowledge Atlas Overview is the entry card of the whole atlas: 110 cards are organized as "three tiers, nine topics", covering the vehicle, the three electrics, the battery, the e-drive, the electronics, the market, charging, intelligence and careers. This card explains what each tier covers, how many cards each topic holds, and where to start.

### 别名

Overview、Atlas overview、Knowledge map、Table of contents

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow: five stations — Vehicle, Three electrics, Battery, E-drive, Electronics; five boxes linked left to right along a dotted track, topic names above or below with leader lines, the first station highlighted as the start">
  <text x="200" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text-2)">Five stations on the main line</text>
  <path d="M47 125 H351" stroke="var(--border)" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>
  <g stroke="var(--border)" stroke-width="1.2" fill="none" stroke-linecap="round">
    <path d="M47 96 V102"/>
    <path d="M123 148 V156"/>
    <path d="M199 96 V102"/>
    <path d="M275 148 V156"/>
    <path d="M351 96 V102"/>
  </g>
  <g font-size="13" font-weight="500" text-anchor="middle">
    <text x="47" y="92" fill="var(--text)">Vehicle</text>
    <text x="123" y="172" fill="var(--text-2)">Three electrics</text>
    <text x="199" y="92" fill="var(--text-2)">Battery</text>
    <text x="275" y="172" fill="var(--text-2)">E-drive</text>
    <text x="351" y="92" fill="var(--text-2)">Electronics</text>
  </g>
  <rect x="13" y="97" width="68" height="56" rx="14" fill="var(--brand)" opacity=".07"/>
  <rect x="15.5" y="99.5" width="63" height="51" rx="12" fill="var(--brand)" opacity=".11"/>
  <g text-anchor="middle" font-size="12" font-weight="600">
    <rect x="18" y="102" width="58" height="46" rx="10" fill="var(--brand)"/>
    <text x="47" y="129" fill="var(--on-brand)">t02</text>
    <rect x="94" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="123" y="129" fill="var(--text-2)">t03</text>
    <rect x="170" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="199" y="129" fill="var(--text-2)">t05</text>
    <rect x="246" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="275" y="129" fill="var(--text-2)">t06</text>
    <rect x="322" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="351" y="129" fill="var(--text-2)">t07</text>
  </g>
  <g stroke="var(--text-3)" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M82 121 L86 125 L82 129"/>
    <path d="M158 121 L162 125 L158 129"/>
    <path d="M234 121 L238 125 L234 129"/>
    <path d="M310 121 L314 125 L310 129"/>
  </g>
  <text x="200" y="200" text-anchor="middle" font-size="12" fill="var(--text-3)">Three tiers, nine topics · 110 cards</text>
</svg>
```

### 一句话

Read this map before entering any topic: the nine topics are grouped into three cognitive tiers, and each tier answers a different question.

### 演示注解

The five boxes are only the main line, enough to fix your bearings; the full list is in "Topic breakdown".

### 正文分点

#### What this atlas covers

110 cards across 9 topics, laid out in three tiers: the cognitive tier answers "what does this industry look like", the core-technology tier answers "how are things actually built", and the experience-and-practice tier answers "what does the user feel, and what would you be doing". Each card gives the term's place, its principle and the judgement it supports, plus one figure, one common confusion and one quiz. No investment advice, no sales-ranking forecasts, no procurement or selection quotes; data claims carry a time anchor, and anything without an authoritative source says "not disclosed".

#### How to read it

Walk the topics from t0 to t9: build the industry picture first, then enter the technical core, and finish with charging, intelligence and careers. On every card grab three things: the one-line definition (what it is), the figure (where it sits in the system) and the confusions (what it is most like, and where they differ); the quiz tells you whether the distinction is really yours. On a first visit, read the nine topic intros (the first card of each topic) — one pass gives you the map; then pick one topic for depth. E-Drive and Motors was the first topic written to full depth and is the natural first deep dive.

#### Topic breakdown

Cognitive tier: Vehicle and Platform 13 cards (what systems make up a car, how a platform shares parts), Three-Electric Overview 11 (how battery, e-drive and electronics split the work), Market and Supply Chain 11 (who builds, who supplies, how money flows).

Core technology: Traction Battery 11 (chemistry, pack integration, safety), E-Drive and Motors 12 (this atlas's flagship deep dive), E/E Architecture 13 (domain controllers, central computing, wiring).

Experience and practice: Charging and Thermal 13 (charging, heat pumps, thermal-runaway protection), ADAS and Chassis 13 (driver assistance, by-wire, suspension), Career and Skills Map 12 (what jobs exist and what they require). Counts include each topic's intro card.

#### Where to start

- [[vehicle-platform]] —— the first stop of the cognitive tier: what systems make up a car
- [[edrive-system]] —— straight into the technical core: what an e-drive assembly is
- [[role-map]] —— start from the destination: the jobs in this industry and the skills they need

#### Symbols, units and figure conventions

The atlas has fixed conventions for "how to read a card". Learn these four first and the later cards will not trip you up:

- Read the view type first. Every figure uses exactly one view and names it at the start of the aria-label and caption: cross-section, longitudinal section, orthographic, axonometric, flow, or chart. The figure on this card is a flow: the five boxes show only the order of the technical main line, not a spatial section — do not use it to guess what a part looks like.
- Numbers always carry units. Power in kW, torque in N·m, voltage in V, current in A, capacity in Ah, temperature in °C, dimensions in mm, ratios in %. For example, a card writes "peak power 150 kW, peak torque 300 N·m" — both are peak figures and cannot be used as continuous ratings.
- Cite standards as number plus year plus name. For example, GB/T 19596-2017 Electric Vehicle Terminology governs vehicle, traction-battery, drive-motor and charging terms, and GB/T 3730.1-2022 Terms and Definitions for Motor Vehicles, Trailers and Combinations governs vehicle classification and general definitions. If the year is uncertain, give only the number and name — never guess a year. When shop-floor wording differs from the standard term, this atlas gives the standard term first and the common wording second.
- Captions stay under 30 characters and may only describe what the figure shows. A caption that states something the figure does not show counts as a defect.

#### Common misreadings and self-check criteria

- Using the overview as a term entry. Symptom: after reading this card you still ask "what exactly is the value of some parameter". Criterion: if the same question gets no definition sentence after two passes here, you entered through the wrong door — the overview only answers "which topic owns it", while parameters live in the entry. Action: search, or open that topic's intro; do not force it here.
- Quoting a number without its unit, duty cycle and product stage. Symptom: taking "range 600" as an objective conclusion. Criterion: a sentence with a number is not quotable if any of unit, duty cycle or product stage is missing; energy consumption is only meaningful as "15 kWh/100km under a named duty cycle", never as "15". Action: go back to that sentence's source line and time anchor; if neither exists, treat it as "not disclosed" and do not fill the gap with an industry average.
- Treating card count as a difficulty scale. The 110 cards are grouped by topic, not ordered easy to hard. Criterion: when a card does not click, read the "Prerequisites" pills at its top first; if a prerequisite is missing, go back and read it instead of jumping forward for an "easier" card. Action: walk the main line from t0 to t9 once, then pick a topic for depth.

### 使用场景

**什么时候用**

- First visit, wanting to know how the atlas is organized and which card to read first
- Halfway through, checking which topic owns a given subject
- Explaining the atlas's coverage and its deliberate exclusions to a colleague

**什么时候不用**

- You already know the term you need — search is faster
- You want the derivation behind a technical detail — open that card; the overview only gives bearings

### 容易混淆

- vs **Topic intro**：the explanatory entry under each topic (not a technical entry), saying what the topic covers and where it stands; the overview is one map above all nine.
- vs **Prerequisites**：the pill row at the top of an entry, listing concepts to know before reading it. A linked pill means the atlas already has that entry.
- vs **What to learn next**：the pointers at the end of an entry: the next entry along the main line plus related echoes; on this overview the section gives three starting points.

### 选择题

What is this atlas's "three tiers, nine topics" structure based on?

- A. Technical difficulty, easy to hard
- B. Cognitive tiers: cognition, core technology, experience and practice
- C. Vehicle price, low to high

答案: B

解析: The three tiers answer "what does this industry look like", "how are things actually built", and "what does the user feel, and what would you be doing". The topics are not ordered by increasing difficulty.

### 接下来学什么

- [[vehicle-platform]] —— the first stop of the cognitive tier: what systems make up a car
- [[battery-cell]] —— the first stop of the technical core: start from the cell
- [[edrive-system]] —— the entry to the flagship deep dive: what an e-drive assembly is
- [[role-map]] —— the close of the practice tier: the jobs and the skills they need

### 来源

- This atlas's Content Specification and term manifest
- GB/T 19596-2017 Electric vehicle terminology (《电动汽车术语》): the reference basis for vehicle, traction-battery, drive-motor and charging terms in this atlas
- GB/T 3730.1-2022 Terms and definitions for motor vehicles, trailers and combinations (《汽车、挂车及汽车列车 术语和定义》): the reference basis for vehicle classification and general terms
