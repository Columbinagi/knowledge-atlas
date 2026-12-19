## 020. Sales Metrics

- id: `sales-metrics`
- 分类: `c15`

### 你可能会说

> A carmaker announces 30,000 sales for the month, the CPCA says 25,000 and insurance registrations are only 22,000 — the same model in the same month: which number should you believe?

### 是什么

Sales metrics are the statistical bases you have to tell apart before reading any sales figure: a car passes through several handovers on its way from the production line to the customer, and the numbers counted at the wholesale, retail, insurance-registration and delivery stages all differ — when two rankings fail to match, it is usually a difference of basis rather than someone faking the data.

### 详解

- A car changes hands several times from the line to the customer: the maker builds it and it enters OEM inventory; it is wholesaled to dealers (or possibly exported directly); it enters dealer inventory and waits for a buyer; it is sold at the end of the chain and invoiced; the buyer pays purchase tax, takes out compulsory insurance and registers it. Every handover on this chain is a chance to count the car once, and each count has a name and a use of its own. They do not stand in a relation of "which version of the same number is more accurate" but of "which stretch is being counted" — sort that out and you have taken the first step in reading any sales ranking.
- The bases differ in nature and in their usual sources: the "automobile sales" figure that CAAM (China Association of Automobile Manufacturers) publishes every month is reported by makers on industrial-statistics principles, so a car counts once the maker has sold it to a dealer — essentially a wholesale basis covering passenger and commercial vehicles but not imported complete vehicles (Economic Daily, 2023-06-02; Lianxun Securities research report, 2019-08-08); the CAAM production-and-sales flash report that MIIT republishes on its website every month is the typical publishing channel for this kind of wholesale-basis data (MIIT Department of Equipment Industry I, 2026-05-12). The retail basis of the CPCA (China Passenger Car Association, now the Passenger Car Market Information Joint Committee) counts only invoiced sales of domestically built cars at the end of the chain in China, excluding sales of imported cars there (Dahe Cube, 2025-08-22). The insurance-registration figure comes from compulsory-insurance policy data — a car has to be insured to go on the road — so it is closest to "the cars actually driven home", and industry media often use it to cross-check wholesale and retail numbers. Deliveries, by contrast, are the "customer has taken the car" confirmations that EV startups publish themselves early the following month, sitting between retail and insurance registration (Economic Daily, 2023-06-02).
- The wholesale basis also takes changes in channel inventory into account, and that is the biggest variable between it and how hot the end market is. When makers push cars onto dealers in batches to hit quarter-end or year-end targets (commonly called channel stuffing), the month's wholesale figure runs above real demand; conversely, when the market turns quiet and makers actively draw inventory down, wholesale can fall below the end market. A famous dispute from the first half of 2012 is typical: CATARC, working on an end-market basis, concluded that "output exceeded end-market sales by 1.2869 million units and inventory was piling up", while CAAM, on a wholesale basis, concluded that "sales exceeded output by 88,800 units and inventory was falling" — the two were counting different stages of the chain, so opposite conclusions followed naturally (Beijing Youth Daily, 2012-05-03). A more extreme case is padding the numbers with unpaid orders: in 2011 a carmaker was investigated by CAAM for exactly that (Economic Daily, recalling it on 2023-06-02).
- So to judge how hot demand really is, watch two levels: the production-sales gap equals the change in OEM inventory, and wholesale minus retail is roughly the change in channel inventory. The CPCA data for July 2025 is a ready-made demonstration: output that month was 2.2557 million units, wholesale 2.2434 million, retail 1.8436 million and exports 484,200 — wholesale minus exports comes to about 1.76 million, which is in fact about 80,000 below retail, showing that channel inventory was being run down that month rather than built up (Dahe Cube, 2025-08-22). Look at the same set of numbers on wholesale alone and you would think supply exceeds demand; take the bases apart and you see it was exports that were surging.

### 先知道

- Market & Supply Chain（见 [[market-chain]]）
- The rough division of roles among channel players such as carmakers, dealers and 4S dealerships

### 别名

wholesale sales、retail sales、insurance registrations、deliveries、production and sales data、sales statistical basis

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: a car moves down a vertical chain from production through wholesale and retail to insurance registration, with an export branch off wholesale to the right; the same car is counted once at each stage, which is why rankings built on different stages disagree."><defs><marker id="mk-sales-metrics-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-sales-metrics-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-sales-metrics-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-sales-metrics-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-sales-metrics-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-sales-metrics-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="24" y="10" width="180" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="114" y="32.55" text-anchor="middle" fill="var(--text-2)">Production</text><line x1="114" y1="46" x2="114" y2="58" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-sales-metrics-b)"/><rect x="24" y="58" width="180" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="114" y="80.55" text-anchor="middle" fill="var(--brand)">Wholesale</text><line x1="114" y1="94" x2="114" y2="106" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-sales-metrics-b)"/><rect x="24" y="106" width="180" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="114" y="128.55" text-anchor="middle" fill="var(--brand)">Retail</text><line x1="114" y1="142" x2="114" y2="154" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-sales-metrics-b)"/><rect x="24" y="154" width="180" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="114" y="176.55" text-anchor="middle" fill="var(--text-2)">Insurance reg.</text><line x1="204" y1="76" x2="252" y2="76" stroke="var(--gray-4)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#mk-sales-metrics-g4)"/><rect x="252" y="58" width="120" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.6"/><text x="312" y="80.55" text-anchor="middle" fill="var(--text-2)">Exports</text><text x="200" y="212" font-size="12" text-anchor="middle" fill="var(--text-3)">Ask the basis first</text></g></svg>
```

### 一句话

Wholesale counts what ships, retail counts what is invoiced, insurance registration counts what is registered and deliveries count what is handed over — ask about the basis before comparing numbers; the production-sales gap and channel inventory are the gauge of how hot demand really is.

### 演示注解


Figure note: Flow view — one car, counted once at each of four stages.

Schematic: only the typical flow along one main chain is drawn, and real channel structures differ from maker to maker (direct sales, agency and dealership models coexist), so stages can be added or dropped; exports are drawn as a branch off the wholesale stage, meaning the usual place of complete-vehicle exports under the wholesale basis; "unregistered" means vehicles already invoiced but not yet registered; the basis notes for each stage follow current practice at the main institutions in mainland China, and overseas markets use other bases. Only the four stages and the export branch are labelled: deliveries sit between retail and insurance registration and are not drawn separately; the production-sales gap tracks OEM inventory, and wholesale minus retail minus exports roughly tracks channel inventory, so read both as changes rather than levels.

### 主线位置

当前: 2

标题: Where this term sits in the "Market & Supply Chain" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Supply-chain division of labour —— who builds, who supplies
2. Reading the data —— sales metrics and penetration
3. Competition and price —— price wars and the carmaker landscape
4. Going global —— from vehicle exports to overseas plants
5. Policy transmission —— how policy becomes technical metrics
6. Operating metrics —— how to read margins
7. Aftermarket —— after the sale

### 正文分点

#### "Sales" is not one number but four counts along one chain

Lay out a car's path from the production line to the buyer: the maker builds it and it enters OEM inventory; it is wholesaled to dealers, or possibly exported directly; it enters dealer inventory and waits for a buyer; it is sold at the end of the chain and invoiced; the buyer pays purchase tax, takes out compulsory insurance and registers it. Every handover on this chain can count the car once, and the number it produces has a name and a use of its own. They do not stand in a relation of "which of the same number is more accurate" but of "which stretch is being counted" — sort that out and you have taken the first step in reading any sales ranking.

The few data sets most often cited in China differ in nature. CAAM's "automobile sales" is reported by makers on industrial-statistics principles, so a car counts once it is sold to a dealer — essentially a wholesale basis covering passenger and commercial vehicles and excluding imported complete vehicles (Economic Daily, 2023-06-02; Lianxun Securities research report, 2019-08-08); the CAAM production-and-sales flash report that MIIT republishes on its website every month is the typical channel for publishing this kind of wholesale-basis data (MIIT Department of Equipment Industry I, 2026-05-12). The retail basis of the CPCA (now the Passenger Car Market Information Joint Committee) counts only invoiced sales of domestically built cars at the end of the chain in China, excluding sales of imported cars there (Dahe Cube, 2025-08-22). The insurance-registration figure comes from compulsory-insurance policy data — a car has to be insured to go on the road — so it is closest to "the cars actually driven home", and industry media commonly use it to cross-check wholesale and retail numbers. Deliveries, by contrast, are the "customer has taken the car" confirmations that EV startups publish themselves early the following month, sitting between retail and insurance registration (Economic Daily, 2023-06-02).

#### Channel stuffing and destocking: why wholesale numbers come loose from real demand

The wholesale basis also counts changes in channel inventory, and that is the biggest variable between it and how hot the end market is. To hit quarter-end or year-end targets, makers push cars onto dealers in batches (commonly called channel stuffing), and the month's wholesale figure then runs above real demand; conversely, when the market turns quiet and makers actively draw inventory down, wholesale can fall below the end market. A dispute from the first half of 2012 is typical: CATARC, on an end-market basis, concluded that "output exceeded end-market sales by 1.2869 million units and inventory was piling up", while CAAM, on a wholesale basis, concluded that "sales exceeded output by 88,800 units and inventory was falling" — the two were counting different stages of the chain, so their conclusions naturally came out opposite (Beijing Youth Daily, 2012-05-03). A more extreme case is padding the numbers with unpaid orders: in 2011 a carmaker was investigated by CAAM for exactly that (Economic Daily, recalling it on 2023-06-02).

So to judge how hot demand really is, watch two levels: the production-sales gap equals the change in OEM inventory, and wholesale minus retail is roughly the change in channel inventory. The CPCA data for July 2025 is a ready-made demonstration of how to read it: output that month was 2.2557 million units, wholesale 2.2434 million, retail 1.8436 million and exports 484,200 — wholesale minus exports comes to about 1.76 million, which is in fact about 80,000 below retail, showing that channel inventory was being run down that month rather than built up (Dahe Cube, 2025-08-22). Look at the same set of numbers on wholesale alone and you would think supply exceeds demand; take the bases apart and you see it was exports that were surging.

#### The right way to read conflicting data: ask three questions first

When two institutions or two rankings disagree, it is almost never a case of someone faking it, but of three dimensions not being aligned. First, ask the basis: exports in or out, channel inventory in or out — wholesale, retail and insurance registration are simply not counting the same stretch. Second, ask the scope: domestically built cars only or including imports, passenger cars only or including commercial vehicles — CAAM includes commercial vehicles while the CPCA counts passenger cars only, so their "total pies" differ by nature. Third, ask the granularity: a monthly flash report or a later revised figure, weekly data or a monthly total — weekly insurance-registration data lags, and even its compliant use is disputed within the industry (Economic Daily, 2023-06-02).

The most extreme divergence came in June 2019: ahead of the switch to the China VI emissions standard in several provinces and cities, dealers ran big promotions to clear stock, and insurance registrations that month jumped 39.3% year on year while CAAM-basis sales fell 9.6% — the same market in the same month, with the two bases giving signals that point in opposite directions (Lianxun Securities research report, 2019-08-08). The right way to read it is to take the two together: the surge in insurance registrations corresponds to the concentrated absorption of cars that had been stuffed into channels earlier, and the two numbers describe two stretches of one and the same story. Where the numbers come from is this entry's business; once you have a basis and want to work out "what share is NEV" on top of it, you are into the subject of penetration (see [[market-penetration|penetration rate]]).

#### Failure modes of a misapplied basis, and how to spot them

- There are two failure modes: using a wholesale number to argue that the end market "sold like crazy", or reading a gap between two bases directly as data fraud. The first is a basis mismatch; the second mistakes a statistical-standard question for a question of honesty.
- Criterion one (basis divergence): in the same month and the same market, if the year-on-year readings of two bases point in opposite directions and differ by more than 20 percentage points, judge it to be basis divergence first, then check the inventory and export components. In June 2019 the CAAM basis was −9.6% year on year while compulsory-insurance registrations were +39.3%, a gap of about 49 percentage points — in fact a timing mismatch caused by dealers clearing stock ahead of the China VI switch (Lianxun Securities research report, 2019-08-08). Action: split out exports and channel inventory and read the end market through retail and insurance registrations; prevention: always write the basis, scope and granularity into the citation.
- Criterion two (channel restocking): channel net change = wholesale − retail − exports. If it stays positive for two consecutive months and the cumulative figure exceeds 5% of that month's retail volume, judge the month to be a channel-restocking month, and the wholesale number must not be used as end-market heat. In July 2025 the value was about −80,000 units, or −4.3% of retail — a destocking direction, not restocking (Dahe Cube, 2025-08-22). Both criteria are reading heuristics given by this entry, not mandatory requirements of any standard.
- Scope and terminology grounds: the division between passenger cars and commercial vehicles follows GB/T 3730.1-2022 "Motor Vehicles, Trailers and Combinations of Vehicles — Terms and Definitions", and the names of the three electrified types — battery electric, plug-in hybrid and range-extended — follow GB/T 19596-2017 "Terminology of Electric Vehicles". When two institutions count different scopes, align "which class of vehicle is being counted" against these two standards before comparing the numbers; otherwise the gap mixes in a classification error and the discussion cannot converge.

### 使用场景

**什么时候用**

- When you see any sales number — a ranking, a flash report, a promotional poster — label it with its basis before comparing: three numbers for the same month can all be true at once

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Maker's flash report: 30k in the month</span><span class="mk-tag blue">wholesale basis</span></div><div class="mk-row between"><span>CPCA: 25k</span><span class="mk-tag orange">retail basis</span></div><div class="mk-row between"><span>Insurance: 22k</span><span class="mk-tag gray">insurance basis</span></div></div>
```

- When judging how hot demand really is, cross-check the production-sales gap against the channel inventory level instead of staring at a single ranking

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>July 2025 wholesale 2.2434m</span><span class="mk-tag blue">minus exports ≈ 1.76m</span></div><div class="mk-row between"><span>below retail 1.8436m</span><span class="mk-tag orange">channels destocking</span></div><div class="mk-row between"><span>Conclusion</span><span class="mk-tag gray">exports surging, domestic demand steady</span></div></div>
```

**什么时候不用**

- Don't use wholesale-basis numbers as end-market heat to argue that a model has "sold like crazy" or "can't sell" — wholesale includes exports and channel stocking

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>30k in the month (wholesale, incl. exports)</span><span class="mk-tag red">taken as 30k sold to buyers</span></div><div class="mk-row between"><span class="mk-tag gray">Ask instead</span><span class="mk-tag gray">what are retail and insurance figures</span></div></div>
```

- Don't accuse anyone of faking data just because one basis differs — check whether basis, scope and time granularity match first, then talk about whether the numbers can be trusted

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Two rankings disagree</span><span class="mk-tag red">declare who is faking it</span></div><div class="mk-row between"><span class="mk-tag gray">Align first</span><span class="mk-tag gray">basis · scope · granularity</span></div></div>
```

### 容易混淆

- vs **Wholesale Sales**：the number of cars the maker sells to dealers (or exports directly), including changes in channel inventory; it answers "how much stock the maker shipped", not "how much buyers took away". Under channel stuffing wholesale can run well above real demand, and under destocking it runs low.
- vs **Insurance Registrations**：retail (the CPCA basis) counts end-market invoices, including invoices issued to non-private buyers, while insurance registration counts compulsory-insurance registrations, which is closest to "the car driven home" but excludes uninsured inventory and exports. Retail high and registrations low may simply be the lag between selling and insuring, not necessarily a fake number.
- vs **Vehicle Parc**：sales are a flow — how much was sold over a period; the parc is a stock — how much is still on the road. Cumulative sales only approach the parc after scrapped and deregistered vehicles are subtracted, and the two are several years of vehicle age apart, so they cannot be converted into each other directly.

### 选择题

In a given month a brand announces "30,000 sales", the CPCA retail basis shows 24,000 and insurance registrations come to 22,000. Which of the following is most likely correct?

- A. At least two of the three numbers are fake; there can only be one true sales figure
- B. All three numbers can be true at once: the announcement is usually on a wholesale basis (including exports and channel stocking), retail counts end-market invoices and insurance registration counts actual registrations — different bases, so the numbers should not be equal in the first place
- C. The announcement should be taken as authoritative, because the carmaker knows its own sales best

答案: B

解析: The three numbers come from different stages of one flow chain — wholesale (including exports and inventory changes), retail (end-market invoices) and insurance registration (compulsory-insurance registrations) — so with different bases the numbers are bound to differ and none of them has to be fake. Carmakers' official flash reports mostly use the wholesale basis and their numbers are usually the highest; insurance registrations are closest to the cars actually driven home but exclude uninsured inventory and exports. To judge how hot sales really are, look at retail and insurance registrations, and check the production-sales gap and the channel inventory level.

### 告诉 AI

When comparing or citing any sales figure, state the basis first (wholesale / retail / insurance registration / deliveries), the institution it comes from, the statistical scope (exports and imports in or out, passenger cars only or including commercial vehicles) and the time granularity and year; any specific figure must come with a source and a time anchor, and if no authoritative source can be found write "not disclosed" rather than filling the gap with self-media data or industry estimates; do not rank, add up or convert numbers that sit on different bases, do not write investment advice, do not predict sales rankings and do not make slanted judgements about any company or institution.

### 接下来学什么

- [[market-penetration]] —— next stop: on top of a basis, how penetration is calculated and read
- [[globalization]] —— further out: how much the export basis weighs in the going-global story

### 来源

- Economic Daily, "Don't publish automotive production and sales data so freely" (republished by China Economic Net, 2023-06-02; the CAAM basis is in fact data on wholesaling to dealers rather than end-market sales, public-security traffic-management registration data is closest to the end market but only totals are published, the dispute over EV startups' monthly release rhythm and weekly insurance-registration data, and a 2011 case in which a carmaker was investigated by CAAM for false reporting)：http://www.ce.cn/xwzx/gnsz/gdxw/202306/02/t20230602_38572227.shtml
- Lianxun Securities research report, "Has auto sales bottomed out?" (2019-08-08; a point-by-point comparison of four bases — CPCA, CAAM, compulsory insurance and the National Bureau of Statistics: CAAM counts on industrial-statistics principles once a car is "sold to a dealer", the CPCA retail basis excludes imported cars while the compulsory-insurance basis includes them; and the June 2019 divergence in which the CAAM basis fell 9.6% year on year while insurance registrations rose 39.3%)：http://pdf.dfcfw.com/pdf/H3_AP201908081342722405_1.PDF
- Dahe Cube, "Passenger-car exports grew faster than domestic sales in July; high-end MPVs became the dark horse of the domestic market" (2025-08-22; explains the bases — the CPCA retail figure covers domestic sales of domestically built cars only while wholesale includes exports; and the July 2025 example of output 2.2557 million, wholesale 2.2434 million, retail 1.8436 million and exports 484,200)：https://app.dahecube.com/nweb/pc/article.html?artid=245025?recid=670
- MIIT Department of Equipment Industry I, "Automotive industry economic performance in April 2026" (2026-05-12; the note at the end states that "the above data comes from the China Association of Automobile Manufacturers", an example of a CAAM production-and-sales flash report republished through an official channel)：https://wap.miit.gov.cn/jgsj/zbys/qcgy/art/2026/art_0c85db221e9443829326e46d7f8aef9d.html
- Beijing Youth Daily, "Why the CATARC vs CAAM data spat has its reasons" (republished by CNTV News, 2012-05-03; CAAM sales come from invoicing figures reported by companies, and registration figures exclude exports and military vehicles; and the opposite conclusions in the first half of 2012 — CATARC's end-market basis saying "inventory up 1.2869 million units" against CAAM's wholesale basis saying "sales 88,800 units higher than output")：http://news.cntv.cn/20120503/118385.shtml
- GB/T 3730.1-2022, "Motor Vehicles, Trailers and Combinations of Vehicles — Terms and Definitions" (definitions of passenger cars and commercial vehicles; used to align the "scope" dimension of sales data; searchable by standard number)
- GB/T 19596-2017, "Terminology of Electric Vehicles" (terms for battery electric, plug-in hybrid and range-extended electric vehicles; used to align what "NEV sales" covers; searchable by standard number)
