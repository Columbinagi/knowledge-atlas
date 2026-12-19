## 015. Vertical Integration

- id: `vertical-integration`
- 分类: `c14`

### 你可能会说

> "If a carmaker builds everything itself, isn't that better? Why are some stages done in-house and others bought in? And when the marketing says 'full-stack in-house development', what exactly is developed in-house?"

### 是什么

Vertical integration is a carmaker's choice of division of labor: taking stages that would normally be bought from suppliers and doing them in-house, with in-house development and supply being its concrete form in core stages such as batteries and chips; handing a stage to a supplier instead is outsourcing. The two are not an either/or but a continuous spectrum from "all outsourced" to "everything developed and supplied in-house", and most carmakers stop somewhere in the middle.

### 详解

- The boundary of the division of labor is drawn on a spectrum, not as an either/or: at one end is "all outsourced" (core parts bought from Tier 1s, the shape of the traditional joint-venture model), and at the other end core stages are developed and supplied in-house — BYD has taken both batteries (FinDreams Battery) and power semiconductors (BYD Semiconductor, with IGBT/SiC modules developed and made in-house across the whole chain) into its own hands. Most carmakers stop in the middle: software in-house, cells bought in, e-drive made in-house or through a joint venture.
- One and the same company often spans both ends at once: on Tesla's own account it buys third-party cells and also makes 4680 cells in-house for models such as the Cybertruck, and its website technical article calls exactly this vertical integration (2026-09). What the spectrum answers is not "should we do it ourselves" but "how far does each stage go".
- The battery is where the argument concentrates: the largest value share (industry figures put it at roughly 30%–40% of vehicle cost, the most expensive single component; for the basis see [[supply-chain-map]]), fast technology iteration, and supply once concentrated among a few leading battery makers — so the pros and cons of in-house supply and of buying outside are both magnified on it.
- The gains of in-house development and supply: the supplier's profit margin is cut out and cost is more controllable; know-how is internalised and the power to define the product does not leak out; key stages are in your own hands and cannot be choked off; and in-house parts keep diluting their cost as your own sales grow. The price: production lines and R&D are a double load of heavy assets; below the break-even volume the unit cost overtakes buying outside; there is the risk of betting on a technology route; and you lose the scale dividend of a supplier spreading one part's cost across many carmakers.
- "Developed in-house" and "made in-house" have to be pulled apart: doing the design yourself (software, algorithms, cell design) is not the same as doing the manufacturing yourself (the production line). The opposite move exists too — in 2018 Great Wall Motor spun its battery division off into SVOLT to supply outside customers (Caijing, 2021-03); and multi-in-one integration changes the granularity of the division of labor at component level — for the technical side see [[multi-in-one-drive]].

### 先知道

- Supply Chain Map（见 [[supply-chain-map]]）

### 别名

vertical integration、in-house supply、in-house development and supply、make-or-buy、in-house R&D and production

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the axis runs from all-outsourced on the left to all-in-house on the right, and five stages each sit at their common position on that spectrum — power semiconductors mostly bought, battery cells mostly outsourced, e-drive self-made or joint venture, software and ADAS broadly in-house, body and assembly essentially self-made; a thin line ties each stage name to its dot."><defs><marker id="mk-vertical-integration-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-vertical-integration-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-vertical-integration-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-vertical-integration-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-vertical-integration-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-vertical-integration-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><text x="250" y="44" text-anchor="middle" fill="var(--text-2)">All outsourced ←→ All in-house</text><line x1="252" y1="58" x2="118" y2="58" stroke="var(--gray-4)" stroke-width="1.4" marker-end="url(#mk-vertical-integration-g4)"/><line x1="252" y1="58" x2="382" y2="58" stroke="var(--gray-4)" stroke-width="1.4" marker-end="url(#mk-vertical-integration-g4)"/><text x="112" y="92" text-anchor="end" fill="var(--text-2)">Power semis</text><line x1="118" y1="88" x2="178" y2="88" stroke="var(--gray-4)" stroke-width="1"/><circle cx="185" cy="88" r="7" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.6"/><text x="112" y="117" text-anchor="end" fill="var(--text-2)">Battery cells</text><line x1="118" y1="113" x2="204" y2="113" stroke="var(--gray-4)" stroke-width="1"/><circle cx="211" cy="113" r="7" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.6"/><text x="112" y="142" text-anchor="end" fill="var(--text-2)">E-drive</text><line x1="118" y1="138" x2="269" y2="138" stroke="var(--gray-4)" stroke-width="1"/><circle cx="276" cy="138" r="7" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.6"/><text x="112" y="167" text-anchor="end" fill="var(--text-2)">Software·ADAS</text><line x1="118" y1="163" x2="321" y2="163" stroke="var(--gray-4)" stroke-width="1"/><circle cx="328" cy="163" r="7" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.6"/><text x="112" y="192" text-anchor="end" fill="var(--text-2)">Body·assembly</text><line x1="118" y1="188" x2="347" y2="188" stroke="var(--gray-4)" stroke-width="1"/><circle cx="354" cy="188" r="7" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.6"/></g></svg>
```

### 一句话

The boundary of the division of labor is drawn on a spectrum: the larger the value share, the faster the iteration and the closer a stage sits to control over the product definition, the stronger the case for developing and supplying it in-house; the heavier the production line and the less a company's own sales volume can fill it, the more it should be bought in — most carmakers stop in the middle, and the boundary moves with scale and with the market.

### 演示注解


Figure note: Flow view — five stages sit between full outsourcing and full in-house.

Schematic: the position of the five stages on the spectrum only shows the common industry tendency at present and does not stand for any one company's complete situation or for the whole chain; the common tendency of the five stages, in order: power semiconductors mostly bought, battery cells mostly outsourced, e-drive self-made or joint venture, software and ADAS broadly in-house, body and assembly essentially self-made; most carmakers sit in the middle of the spectrum and move to either end only in a few stages; one company often spans both ends at once — Tesla both buys third-party cells and makes 4680 cells in-house (its website, 2026-09); in-house design is not in-house production, and what is kept is the drawings and the know-how while the line may still sit elsewhere; the reverse move exists too — in 2018 Great Wall spun its battery unit off as SVOLT and supplies others (Caijing, 2021-03); the spacing between neighbouring dots is illustrative, not a measured scale; for any company's actual position, the official figures in the sources govern.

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

#### The boundary is drawn on a spectrum, not as an either/or of "do it or don't"

Think of the division of labor as a spectrum. At the far left is "all outsourced": the carmaker only does integration and final assembly, buying batteries, e-drive and chips from Tier 1s — the mainstream division of labor inherited from the ICE era, whose advantage is light assets and flexibility in switching suppliers. At the far right is "everything developed and supplied in-house": design and manufacturing of the core stages are both taken inside, and BYD is the sample most often cited for this end — batteries are made and supplied by FinDreams Battery (five "FinDreams" subsidiaries including FinDreams Battery and FinDreams Powertrain were set up in 2020 to speed up global sales of core components, People's Daily Online, 2020-03-29), while automotive-grade IGBT/SiC power modules are developed and made in-house across the whole chain, from chip design and wafer fabrication to packaging and testing (BYD Semiconductor's own website, 2026-09-14).

In the real world, however, the great majority of companies are not at either end but in the middle: software and intelligence developed in-house, cells bought from battery plants, e-drive made in-house or built in a joint venture with a supplier — every combination is a position a company has drawn according to its own sales volume, technical accumulation and supply environment. One company often spans both ends at once: on Tesla's own account, some models take their cells from third-party suppliers while others (the Cybertruck, the Model Y built in Berlin) use in-house 4680 cells, and its website technical article calls exactly this "buy and build" arrangement vertical integration (2026-09-01). That is what the spectrum is for: it answers not "should we do this ourselves" but "how far does each stage go".

#### Why the battery, of all things, is argued about hardest

The argument over vertical integration runs through every stage, but the fire has always concentrated on the battery, for three reasons. The first is value: by the common industry figure, the traction battery takes about 30%–40% of a vehicle's cost and is the most expensive single component on the car (industry-insider figure quoted by 36Kr Newsflash from a Xinhua Finance report, 2026-09-28; statistics differ from house to house — for the order of magnitude see [[supply-chain-map]]). The larger the value, the more there is to save on the supplier's margin by supplying in-house, and the more bargaining room is lost when buying outside, so the disagreement sharpens of itself. The second is iteration speed: battery chemistry and structural innovation are still evolving fast, so in-house supply means carrying the R&D cadence on your own shoulders too — bet on the right route and it is a moat, bet wrong and the line and the accumulated know-how lose value together. The third is the supply landscape: the leading battery makers hold highly concentrated share, and carmakers that buy purely outside are constrained both in bargaining and in product differentiation — the saying that "the carmaker works for the battery maker" comes precisely from that sense of imbalance. With all three stacked up, the battery became the most typical focus of the "in-house or bought in" argument.

Beneath the argument sits a technical base that is often skipped: cell formats are standardised, and the format sets the barrier to entry for a production line. Cylindrical cells are named by their dimensions — 18650 is 18 mm in diameter and 65 mm high, 21700 is 21 mm by 70 mm, and 4680 is 46 mm by 80 mm; prismatic and pouch cells are located instead by a three-way dimensional chain of thickness, width and height. A national standard gives a separate recommended series for the specification dimensions of traction-battery cells (GB/T 34013, product specification dimensions for traction batteries; the exact series and scope are as set out in the standard text). Format is not an aesthetic question: a larger diameter lowers the share taken by the current collectors and the case for the same volume and raises the single-cell capacity, but winding or stacking equipment, welding and electrolyte-filling tooling all need new strokes, and a line is usually designed for one or two format families. So what a self-supply bet really stakes is not only the chemistry but also the format platform — pick the wrong format and both the line investment and its supplier base stay locked for years.

#### The sums on in-house development and supply: gains, costs and a boundary that moves

The sums have to be done on both sides. On the gain side: the supplier's profit and mark-up are cut out and cost is more controllable; the know-how of product definition stays in your own hands instead of draining away with procurement; key stages are in your own hands, so the supply chain cannot be choked off; and the cost of in-house parts keeps being diluted as your own sales grow. On the cost side: production lines and R&D are a double load of heavy assets; below the break-even volume the fixed cost cannot be spread and the unit cost is actually higher than buying outside; there is the risk of betting on a technology route; and at the same time you lose the scale dividend of a supplier spreading one part's cost across many carmakers.

So the opposite move happens in the industry too: in 2018 Great Wall Motor spun off its long-standing battery division as SVOLT, letting it supply Great Wall and other carmakers as an independent supplier (Caijing reported in 2021-03 that it had won supply nominations from Great Wall, Geely, Dongfeng, PSA and others) — when in-house volume cannot fill an independent line, externalising that production capability in exchange for spreading cost across customers is an equally rational choice. There is no standard answer between vertical integration and buying outside; the boundary moves with sales volume, the supply market and the technology route. This entry is about the mechanism of "how the boundary is drawn" and touches only briefly on individual companies' current figures. As for the technical trend of parts being integrated into one unit, what it changes is the granularity of the division of labor — see [[multi-in-one-drive]].

There is one more cost that is easily left out: compliance duties do not shrink because you make the part yourself. A pack built in your own plant must still meet the mandatory requirements of GB 38031-2025 (safety requirements for traction batteries); the terminology and parameter definitions in type-approval filings and test reports are unified by GB/T 19596-2017 (terminology for electric vehicles); and vehicle and battery operating data still have to be uploaded under the GB/T 32960 series (remote service and management systems for electric vehicles). Self-supply saves the supplier's margin and the bargaining cost, not the testing and certification, the conformity of production or the recall liability — those capabilities are either built in house (test centre, failure analysis, service traceability) or still bought as a service, and the account has to be kept on the full cost of a self-made part rather than on material cost.

#### Failure criteria for self-supply: cost inversion, batch spread and the route bet

Self-supply rarely fails by "suddenly forgetting how to build things"; it shows up as three groups of measurable signals.

The first is cost inversion. The symptom: the unit cost of the in-house part stays above the outside quote, yet the programme keeps pouring money in because the line has already been paid for. The criterion: compare the full cost of the self-made part (material + labour + depreciation + yield loss + amortised testing and certification) with the tax-inclusive outside quote at the same basis and the same batch size; if the in-house cost is above the quote for two consecutive quarters and line utilisation is below break-even, that is cost inversion rather than a ramp-up phase. The response: move non-core variants back to outside sourcing, concentrate the line on the high-margin variants, or externalise the capacity the way SVOLT did to win cross-customer amortisation.

The second is batch consistency. The symptom: after cars built with one batch of in-house cells are delivered, service complaints about abnormal cell voltage spread or capacity fade cluster in that same batch. The criterion: sample the cell voltage spread after rest; if the spread is clearly above that of outside parts of the same format (engineering practice often treats a spread in the tens of millivolts as a warning, the actual threshold being set by in-house control limits and the cell type) and the outliers cluster in one production batch or one line segment, suspect manufacturing consistency rather than design. The response: trace that batch's coating areal density, welding and formation data, and hold the batch from installation.

The third is the route bet. The symptom: the chemistry or the format platform developed in house falls behind outside options on key metrics for two generations running. The criterion: if two of the three — energy density, fast-charge rate and cycle life — lag mainstream outside parts for two consecutive product generations and the gap shows no sign of closing, the response is not more investment but a re-evaluation of whether the step should go back to a hybrid form of "design in house, manufacturing outside" — which is exactly the problem that spectrum thinking is meant to solve.

### 使用场景

**什么时候用**

- When a carmaker advertises "full-stack in-house development" or "vertical integration", use it to split the question: is it the design or the manufacturing that is in-house? Which stages are supplied in-house, which are bought in, which are joint ventures?

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>A "full-stack in-house" claim</span><span class="mk-tag blue">split it into two questions</span></div><div class="mk-row between"><span>Is the design in-house?</span><span class="mk-tag gray">Is the manufacturing in-house?</span></div></div>
```

- When judging a carmaker's cost confidence and supply chain risk, look at the in-house share of its key stages: the more it supplies itself, the more controllable its cost and supply, but the heavier the burden of production lines and the bet on a technology route

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Key stages mostly in-house</span><span class="mk-tag orange">cost controlled · heavy burden</span></div><div class="mk-row between"><span>Key stages mostly bought in</span><span class="mk-tag gray">light assets · limited bargaining power</span></div></div>
```

**什么时候不用**

- Don't conclude that "in-house supply means advanced, buying outside means backward": the division of labor depends on scale and on the nature of the stage, and SVOLT's spin-off from a carmaker shows precisely that in-house capability can also be externalised

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Buying outside means falling behind</span><span class="mk-tag red">does not hold</span></div><div class="mk-row between"><span class="mk-tag gray">Ask instead</span><span class="mk-tag gray">can the volume support it?</span></div></div>
```

- Don't read "full-stack in-house development" automatically as "everything made in-house": developing software and building a battery line are two separate investments, and the marketing phrase often covers only the first

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">full-stack in-house = all made in-house</span><span>two different things</span></div><div class="mk-row between"><span class="mk-tag gray">The battery line</span><span class="mk-tag gray">often a joint venture or bought in</span></div></div>
```

### 容易混淆

- vs **Vertical integration (the academic sense)**：these two names are synonyms that are often used interchangeably — vertical integration is the common rendering in industry writing, while the academic term belongs to industrial economics; when industry reports say "vertical integration" they usually mean specifically a carmaker taking core stages such as the three electrics and chips into its own hands, a narrower context than the textbook concept of industrial organisation.
- vs **In-house development (R&D)**：in-house development means doing the design and the algorithms yourself (software, cell design, chip architecture), while in-house production means running the manufacturing line yourself; a carmaker that advertises "full-stack in-house development" may still have its cells made by a joint-venture plant or a supplier. Marketing often merges the two words, so when judging the division of labor they have to be pulled apart and asked separately.
- vs **Buying outside**：buying outside is not the failed opposite of vertical integration but the other end of the spectrum — light assets, flexibility in switching sources, and the benefit of a supplier spreading cost across customers; the trade-off is decided by the stage's value share, its iteration speed and the company's scale, and neither choice is simply right or wrong.

### 选择题

A carmaker advertises "full-stack in-house development of the three electrics". On this entry's reading, which judgement is the safest?

- A. Full-stack in-house development means the battery cells must all be produced in its own factories
- B. "In-house development" says the design and the algorithms are its own, while cell manufacturing may still be a joint venture or bought in; judging the division of labor also means looking at the manufacturing stage and the sales volume
- C. A carmaker with full-stack in-house development is certainly cheaper than one that buys everything outside, because the supplier's profit is cut out

答案: B

解析: In-house development (doing the design yourself) and in-house production (doing the manufacturing yourself) are two different things — even on Tesla's own account, buying third-party cells and making 4680 cells in-house exist side by side (its website, 2026-09). As for cost, in-house development and supply saves the supplier's profit only once in-house volume has passed the break-even point; with insufficient scale the heavy assets cannot be spread and it is actually more expensive. A and C both merge the two things into one.

### 告诉 AI

When explaining a carmaker's "vertical integration" or "full-stack in-house development", first pull apart the two words "in-house development (design)" and "in-house production (manufacturing)", go stage by stage through which are developed and supplied in-house, which are bought in and which are joint ventures, and give the date and the source of the information; when quoting the battery's share of vehicle cost, state the basis (BEV only or all NEVs, and the cost basis) and the year, and do not mix figures on different bases; do not hand down praise or blame such as "in-house supply is more advanced" or "buying outside is wiser", and do not predict for any company whether it should build its own production line.

### 接下来学什么

- [[sales-metrics]] —— next stop: once the boundary is drawn, how to read market data
- [[multi-in-one-drive]] —— look back: integration affects the boundary of the division of labor at component level

### 来源

- The traction battery taking about 30%–40% of vehicle cost and being the most expensive single component (36Kr Newsflash, quoting Xinhua Finance, 2026-09-28; industry-insider figure)：https://36kr.com/newsflashes/4002831244562305
- BYD setting up five "FinDreams" subsidiaries (FinDreams Battery, FinDreams Powertrain, FinDreams Technology, FinDreams Vision, FinDreams Mould) to speed up global sales of core components (People's Daily Online, Auto Channel, 2020-03-29)：http://auto.people.com.cn/n1/2020/0329/c1005-31652673.html
- BYD Semiconductor: power semiconductors developed and manufactured in-house across the whole IDM chain, with automotive-grade IGBT/SiC module capacity and installed volume first in the world (company website news, 2026-09-14; the company's own account)：https://www.bydmicro.com/cn/news/news-detail/209
- Tesla website technical article: alongside buying third-party cells, making 4680 cells in-house for the Cybertruck and the Model Y built in Berlin, which the company calls vertical integration (Tesla, 2026-09-01)：https://www.tesla.com/learn/engineering-tesla-vehicle-batteries-safety-durability-longevity
- SVOLT's predecessor was Great Wall Motor's traction battery division; it became independent in February 2018 and supplies outside customers, having won supply nominations from Great Wall, Geely, Dongfeng, PSA and others (Caijing, 2021-03-20)：https://finance.sina.cn/2021-03-20/detail-ikknscsi8980882.d.html
- Standard numbers and titles cited in this entry: GB 38031-2025 (safety requirements for traction batteries), GB/T 19596-2017 (terminology for electric vehicles), GB/T 32960 (remote service and management systems for electric vehicles), GB/T 34013 (product specification dimensions for traction batteries); all searchable by number on the National Public Service Platform for Standards Information (std.samr.gov.cn).
