## 010. Supply Chain Map

- id: `supply-chain-map`
- 分类: `c14`

### 你可能会说

> A supply chain runs from lithium mines all the way to repair shops, and the news keeps talking about "upstream", "Tier 1" and the "chain leader" — is there one map that shows at a glance who builds, who supplies, and how the money flows?

### 是什么

The supply chain map cuts the NEV industry by "who builds, who supplies, how the money flows" into four layers — upstream materials, midstream components, downstream vehicle making and the aftermarket. It answers a structural question: whom each layer sells its goods to, and where the money comes from; it does not open up the internal detail of any one layer.

### 详解

- This is the opening framework card of the Market & Supply Chain topic: first the whole chain is split into four layers — upstream materials, midstream components, downstream vehicle making and the aftermarket — and the later cards then unfold each layer in turn; hang the frame here before reading those cards.
- Tier 1 and Tier 2 are defined by customer level: a company that signs a supply contract directly with the OEM is Tier 1 (for example Bosch's braking systems, CATL's battery packs, Inovance's e-drive assemblies), while one that sells components to a Tier 1 is Tier 2 — the words say whom the goods are sold to, not the level of technology or the size of the company.
- The OEM is the chain leader: it defines the model's positioning, its cost targets and its sourcing standards, and suppliers organise their development and capacity around the OEM's project milestones; payment terms and price pressure are the commercial extension of that position.
- The centre of value has moved from the powertrain to the battery: in the ICE era the front ranks of Tier 1 were engine and transmission suppliers, but after electrification the battery became the single largest item in a vehicle's material cost (an order of 30%–40%; for the basis and the dates see the body and the sources), and the ranking of Tier 1s was reshuffled with it.
- Boundaries: the layering inside the battery chain (mine → materials → cell → pack) belongs to the Traction Battery topic (see [[battery-system]]), and how a vehicle is built belongs to Vehicle & Platform — this entry gives only the four-layer frame and does not answer for them.

### 先知道

- Market & Supply Chain（见 [[market-chain]]）
- Vehicle Composition（见 [[vehicle-systems]]）
- "OEM", "carmaker" and "vehicle manufacturer" all mean the same kind of role

### 别名

supply chain map、supply chain layers、automotive supply chain、supply chain overview

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: upstream materials, midstream components and downstream OEMs supply each other in three columns, and the OEM sells vehicles to the user; a note under the midstream column names the battery as the single component with the highest value share; the orange dashed line at the bottom loops from the user back to upstream, showing payments flowing the opposite way down the chain."><defs><marker id="mk-supply-chain-map-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-supply-chain-map-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-supply-chain-map-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-supply-chain-map-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-supply-chain-map-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-supply-chain-map-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="6" y="50" width="77" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="44.5" y="77.55" text-anchor="middle" fill="var(--text-2)">Materials</text><rect x="110" y="50" width="90" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="155" y="77.55" text-anchor="middle" fill="var(--text-2)">Components</text><rect x="227" y="50" width="90" height="46" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="272" y="77.55" text-anchor="middle" fill="var(--text-2)">OEMs</text><rect x="345" y="50" width="48" height="46" rx="22" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="369" y="77.55" text-anchor="middle" fill="var(--text-2)">Users</text><line x1="83" y1="73" x2="108" y2="73" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-supply-chain-map-b)"/><line x1="200" y1="73" x2="225" y2="73" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-supply-chain-map-b)"/><line x1="317" y1="73" x2="343" y2="73" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-supply-chain-map-b)"/><line x1="155" y1="96" x2="155" y2="115" stroke="var(--text-3)" stroke-width="1"/><text x="155" y="130" text-anchor="middle" fill="var(--text-2)">Battery: largest single component</text><line x1="44.5" y1="176" x2="369" y2="176" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="369" y1="96" x2="369" y2="176" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="44.5" y1="176" x2="44.5" y2="96" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mk-supply-chain-map-o)"/><text x="205" y="168" text-anchor="middle" fill="var(--orange)">Payments</text></g></svg>
```

### 一句话

The layers are cut by "whom the goods are sold to", not ranked by how advanced the technology is: the OEM is the chain leader, Tier 1s supply it directly, and the money flows from users upstream — once you have these three, any piece of supply chain news has a frame to hang on.

### 演示注解


Figure note: Flow view — three layers supply each other; money flows back from the user.

Schematic: the three columns only layer the chain by whom the goods are sold to, and neither column width nor box size stands for market size or profit share, while the emphasis colour marks only the chain-leader position of the OEM; upstream is minerals such as lithium, nickel and graphite plus cathode and anode materials, electrolyte, separators and power-semiconductor substrates, while midstream is Tier 1 assemblies such as the battery, motor and electronic control; the figure highlights the battery alone as the single component with the highest value share, and the real component count is far larger than drawn; the aftermarket is not on the build chain and earns from repair and maintenance, insurance, used cars and charging or battery-swap operations — the old figure drew it as a return bar, but those are in reality separate industries; exports send cars abroad without changing the chain, only the customers become overseas dealers and users; arrows show only the main flow of goods and of payment, and real trading relationships cross over — when an OEM supplies its own battery, the chain gets shorter; Tier 1 sells directly to the OEM and Tier 2 sells to Tier 1, which is a customer level, not a technology level.

### 主线位置

当前: 1

标题: Where this term sits in the "Market & Supply Chain" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Supply chain division of labor —— who builds, who supplies
2. Reading the data —— sales bases and penetration
3. Competition & price —— price wars and the carmaker landscape
4. Going global —— from vehicle exports to overseas plants
5. Policy transmission —— how policy becomes technical requirements
6. Operating metrics —— how to read margins
7. Aftermarket —— after the sale

### 正文分点

#### This chain is layered by "whom the goods are sold to", not by technology level

The most common way to cut the chain is into four segments. Upstream handles raw materials: resource commodities such as lithium and nickel, plus battery materials such as cathode and anode materials, electrolyte and separator, and power semiconductor substrates. Midstream handles components, turning materials into systems that can go onto a car — battery, motor and power electronics are the three heaviest after electrification, alongside Tier 1 parts such as brakes, steering, seats and the head unit. Downstream is the vehicle maker (OEM, Original Equipment Manufacturer), which integrates every part into a car. Once the car is sold it enters the aftermarket — repair, insurance, used cars and charging or battery-swap operations.

Suppliers are layered again inside, and the industry simply borrows the English word "tier": a Tier 1 signs a supply contract directly with the vehicle maker and delivers a system or assembly that can go straight onto the car, such as Bosch's braking systems, CATL's battery packs or Inovance's e-drive assemblies; a Tier 2 sells components and materials to a Tier 1 — for example a maker supplying separators to a battery plant, or power chips to a power-electronics plant. The key to the definition is "who the customer is": tier describes a position in a trading relationship, not a technology grade or a size ranking. Tier 2 segments such as separators and power semiconductor substrates are exactly the specialised industries with very high process barriers; and one company can sit at different tiers on different chains — a battery plant is a Tier 1 when it supplies a vehicle maker, and becomes that maker's customer when it buys from miners and material plants.

The most common failure of this layered map is "misplacement": the company names and technical terms are all right, the position is wrong, and the conclusion reverses. Three criteria to check on the spot: first, look at who pays on the statement of account — if the customer is a Tier 1 rather than a vehicle maker, it is a Tier 2, whatever its technology barrier; second, look at where the same company sits on different chains — a battery plant is a Tier 1 to a vehicle maker and a customer to a miner, so writing down a single tier is bound to distort; third, look at the basis of the value-share figure — "the battery takes 40%–60% of vehicle cost" (the 2022 peak raw-material basis) and "30%–40%" (the 2026 basis) differ by more than 10 percentage points, and if the two are mixed into one argument without dates, the argument's criterion has already failed and you should go back to the basis before comparing.

The fix is to write three things beside the map: layer, basis and point in time. If the layer is wrong, re-check the customer; if the basis is mixed, list the two sets of figures separately; if the date is missing, add it. Only then judge whether the conclusion holds.

#### The chain leader is the vehicle maker: it sets the specs and suppliers orbit its programmes

Chain leader means this: the development cadence, technical specifications and sourcing standards of the whole chain are defined by it. When a vehicle programme starts, the OEM sets the model's positioning, cost targets and core metrics, and suppliers bid, co-develop and schedule production within those boundary conditions — Tier 1 development milestones follow the OEM's project milestones, and Tier 2 follows Tier 1. That position also comes from the responsibility side: the car is sold under the OEM's brand, so regulatory compliance and quality liability ultimately land on it.

The other side of being the chain leader is bargaining power. OEMs pressing suppliers on price and stretching out payment cycles is a long-standing reality of the industry: in June 2025, 17 major carmakers publicly promised to pay suppliers within 60 days, answering the payment-terms issue that drew wide attention at the time; in September 2026, the Ministry of Industry and Information Technology and the State Administration for Market Regulation issued a further notice setting rules on when the payment period starts, acceptance deadlines and payment methods (MIIT website, 2026-09-07). Payment terms are not a moral story but a direct reading of the power structure on the chain — who depends on whom more is written on the statement of account.

Setting specifications ultimately lands on standards. The hardest shared language on the chain is the standards system: at the terminology level, GB/T 19596-2017 (terminology for electric vehicles) and GB/T 3730.1-2022 (terminology and definitions for motor vehicles, trailers and combinations) make sure that "battery electric", "plug-in hybrid" and "range-extended", and the vehicle categories themselves, mean the same thing in contracts, regulatory filings and test reports. At the product-entry level come mandatory national standards: external dimensions and mass under GB 1589-2016 (a maximum width of 2550 mm and a maximum height of 4000 mm are the two limits most often quoted in the industry; the exact vehicle categories and exemptions are as set out in the standard text), battery safety under GB 38031-2025, and passenger-car energy consumption under GB 36980.1-2025, in force since 2026-01-01; at the data and operation level there is the GB/T 32960 series on remote service and management systems for electric vehicles, which sets out how vehicle and battery data are uploaded and what is uploaded.

The way standards travel down the chain is always the same: the carmaker splits standards and regulations into vehicle-level design inputs and writes them into the sourcing technical agreement (SOR, statement of requirements) handed to Tier 1s; a Tier 1 splits them again into component-level specifications and test plans for its Tier 2s. A limit such as "vehicle width 2550 mm" becomes, at component level, a dimensional-chain constraint on pack width, exterior-mirror overhang and track; a battery safety requirement becomes, at cell level, a choice of material system, separator and thermal-propagation design. So judging whom a standard will affect takes two steps: first see whether it constrains the vehicle or a component, then see who carries the compliance duty — the carmaker answers for type approval and conformity of production, and the Tier 1 answers for the test reports of the assemblies it delivers.

#### Electrification moved the centre of value to the battery

In the ICE era the front ranks of the Tier 1 table were engine and transmission suppliers — the powertrain was the largest part of a vehicle's value. Electrification replaced the whole powertrain with the three electrics, and inside the three electrics the battery is by far the biggest: on the basis quoted by media and industry, the traction battery takes roughly 30%–40% of a BEV's BOM (bill of materials, that is, the vehicle's material cost). The ratio swings noticeably with the lithium carbonate price: at the 2022 peak of raw-material prices, Zeng Qinghong, then chairman of GAC Group, publicly gave the figure that "the cost of the traction battery has already reached 40%–60% of the car" (People's Daily Online republishing China News Service, 2022-07-24); by 2026 the common figure in media reports was back to about 30%–40% (Dingjiao One, 2026-04-24). Both sets of numbers are figures quoted by carmaker executives and the media rather than precise statistics, but the conclusion that "the battery is the single component with the largest value share" holds at both points in time.

Where the value sits decides where the profit flows and who has the say. Take the public financial reports for the first half of 2026: CATL, a leading battery maker, reported net profit attributable to shareholders of the parent company of RMB 43.284 billion, more than the RMB 21.048 billion combined for 15 major listed carmakers over the same period (media tally based on financial reports, China News Service "Sanlihe" column, 2026-09-15). That also explains why in recent years OEMs have rushed to develop batteries in-house, take stakes in battery makers and bring in multiple suppliers — to pull as much of the heaviest block on the chain back into their own hands. How that step is taken, and how far it goes, is the subject of the next card.

The battery chain itself has finer layers inside — from mine to materials to cell to pack — and those are unfolded in the Traction Battery topic (see [[battery-system]]); this entry only places it in the midstream.

#### How the money flows: goods to the right, money to the left, and the aftermarket starts after the sale

Goods flow from upstream to the user: materials become components, components go onto cars, and cars are sold to users. Money flows roughly the other way: the user pays the OEM for the car, the OEM pays Tier 1s for components, and Tier 1s pay Tier 2s and material plants. The aftermarket takes no part in building cars and charges for services after the sale — servicing and repair, insurance premiums, used-car trade and charging or battery-swap operations each keep their own books.

Reading the money flow is more useful than memorising a list of companies: whichever layer the profit settles in is the layer with the most say over the rest of the chain. Reading a headline that "company X's profit hit a new high", placing it on its layer and asking where its money comes from says more about its position on the chain than memorising its technical parameters. This layered map does not itself predict who will win — the layered structure is a relatively stable frame, while the ranking on the chain moves with technology routes and price cycles; this entry's job is only to draw the map clearly.

### 使用场景

**什么时候用**

- When a company turns up in the news, first place its tier by "whom it sells to", then decide whether it deserves a deep read

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Bosch sells direct to the OEM</span><span class="mk-tag blue">Tier 1</span></div><div class="mk-row between"><span>A separator plant sells to a battery plant</span><span class="mk-tag orange">Tier 2</span></div><div class="mk-row between"><span>A lithium plant sells to a cathode plant</span><span class="mk-tag gray">further upstream</span></div></div>
```

- When reading supply chain analysis or a price-increase story, first confirm which layer it is talking about, then judge whether the conclusion holds up

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>Which layer is this about</span><span class="mk-line" style="width:44%"></span></div><div class="mk-row"><span>Where that layer's money comes from</span><span class="mk-line" style="width:32%"></span></div></div>
```

**什么时候不用**

- Don't take tier as a technology grade or a strength ranking — many Tier 2s are technology leaders in their niche

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Tier 2</span><span class="mk-tag red">a grade below in technology</span></div><div class="mk-row between"><span class="mk-tag gray">Correct reading</span><span class="mk-tag gray">one layer down as a customer</span></div></div>
```

- Don't use this map instead of reading a specific segment in depth — the battery chain and vehicle manufacturing each have their own topic

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">one map explains the whole battery chain</span><span>out of scope here</span></div><div class="mk-row between"><span class="mk-tag gray">Where to read deeper</span><span class="mk-tag gray">the Traction Battery topic</span></div></div>
```

### 容易混淆

- vs **Tier 1 / Tier 2**：a Tier 1 is the first-level supplier that signs a supply contract directly with the vehicle maker (Bosch, CATL, Inovance), and a Tier 2 supplies a Tier 1. "First-level" and "second-level" refer to customer level, not to technology or size — the same company can sit at different tiers on different supply chains.
- vs **Contract manufacturing**：a supplier sells a product it has defined itself (a battery pack, a braking system), and the vehicle maker fits it to the car and pays per part; a contract manufacturer builds a whole vehicle that someone else has defined and owns, and is paid a manufacturing fee per vehicle (some new carmakers borrowed a contract manufacturer's licence and production line early on). One sells parts, the other sells manufacturing — quite different roles.
- vs **One company's supply chain**：the industry chain is the whole value layering from mine to aftermarket, seen from the industry's side; a supply chain is the supplier network around a single carmaker — which Tier 1s and which Tier 2s it has qualified — seen from the company's side. An industry analysis chart draws the industry chain, while a carmaker's announcement usually lists its own supply chain.

### 选择题

One company supplies battery packs to a vehicle maker, and another supplies separators to a battery plant. Which of the following statements is correct?

- A. The separator maker is a Tier 2, which shows that the technology barrier for separators is lower than for battery packs
- B. The first is a Tier 1 and the second a Tier 2, and tier refers to customer level — whom the goods are sold to, not technology or size
- C. Selling to a battery plant puts the separator maker outside the vehicle maker's second-tier supplier system, with no connection to the vehicle maker at all

答案: B

解析: Tier is a description of position in a trading relationship, not a technology rating: whoever supplies the vehicle maker directly is a Tier 1, and whoever supplies a Tier 1 is a Tier 2. Separators are in fact a segment with a very high process barrier on the battery chain, so being a Tier 2 says nothing about the level of technology; and Tier 2s also sit inside the reach of the vehicle maker's supply chain — a Tier 1's ability to deliver rests on its Tier 2s, and shocks on the chain transmit layer by layer.

### 告诉 AI

Explain the NEV industry chain in four layers — upstream materials → midstream components → downstream vehicle makers → aftermarket — and make clear that the OEM is the chain leader and that Tier 1 / Tier 2 are customer levels defined by "whom the goods are sold to", not by technology. Whenever you quote the battery's share of vehicle cost, state the basis (BOM material cost or something else), the date and the source, and keep the 2022 raw-material-peak figure (40%–60%) apart from the recent figure (about 30%–40%) instead of mixing them; cite companies only as examples of a layer, without judging them or predicting which one will win; where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[vertical-integration]] —— next stop: which carmakers have pulled this chain into their own hands
- [[battery-system]] —— further reading: what the suppliers with the largest value share actually make

### 来源

- Zeng Qinghong's figure that "the traction battery has already reached 40%–60% of the car's cost" (People's Daily Online republishing China News Service, 2022-07-24; a speech at the 2022 World Power Battery Conference, against the background of peak raw-material prices)：http://finance.people.com.cn/n1/2022/0724/c1004-32484057.html
- The recent figure that the traction battery takes about 30%–40% of a vehicle's BOM cost (Dingjiao One, republished by Sina Finance, 2026-04-24; includes a comparison of 2025 financial reports of carmakers and battery makers)：https://finance.sina.com.cn/wm/2026-04-24/doc-inhvramu4387362.shtml
- CATL's net profit attributable to shareholders of the parent of RMB 43.284 billion in the first half of 2026 against RMB 21.048 billion combined for 15 major listed carmakers (China News Service "Sanlihe" column, 2026-09-15; a media tally based on public financial reports)：https://www.chinanews.com.cn/cj/2026/09-15/10696880.shtml
- The June 2025 public promise by 17 major carmakers to pay suppliers within 60 days, and the September 2026 Q&A on the MIIT and SAMR "Notice on promoting standardised payment of supplier accounts by car companies and improving payment-term management" (Ministry of Industry and Information Technology website, 2026-09-07)：https://www.miit.gov.cn/jgsj/zbys/qcgy/art/2026/art_17513333f77d471da3e483464ba697c1.html
- Definitions of the OEM / Tier 1 / Tier 2 supply chain layers (Juqi Guancha, Sohu Auto, 2026-02-25)：https://www.sohu.com/a/989728030_242272
- Standard numbers and titles cited in this entry: GB/T 19596-2017 (terminology for electric vehicles), GB/T 3730.1-2022 (terminology and definitions for motor vehicles, trailers and combinations), GB 1589-2016 (external dimensions, axle load and mass limits), GB 38031-2025 (safety requirements for traction batteries), GB 36980.1-2025 (energy consumption limits, Part 1: passenger cars), GB/T 32960 (remote service and management systems for electric vehicles); all searchable by number on the National Public Service Platform for Standards Information (std.samr.gov.cn).
