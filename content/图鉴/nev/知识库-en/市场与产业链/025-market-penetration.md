## 025. Market Penetration

- id: `market-penetration`
- 分类: `c15`

### 你可能会说

> "The news keeps saying penetration has passed 50%, then 60% — how is that number worked out? The cars on the road still look mostly like petrol cars."

### 是什么

Market penetration is NEV sales as a share of total vehicle sales: it measures "how much of the newly sold cars are NEVs". It is the number-one indicator for watching how far oil-to-electric replacement has gone and for judging the industry's shift from policy-driven to market-driven, and the market phrase that appears most often in automotive news.

### 详解

- How it is calculated: the numerator is NEV sales and the denominator is total vehicle sales — a simple formula whose ambiguity lies entirely in the basis, and four switches move the number: (1) wholesale or retail (wholesale includes sales to dealers and exports while retail counts only end-market transactions, for which see [[sales-metrics]]); (2) exports in or out; (3) passenger cars only or including commercial vehicles (the all-vehicle basis); (4) monthly or annual. The same goes for individual markets: in 2025 electric cars took about 25% of global new-car sales, close to 55% in China, about 28% in Europe and slightly under 10% in the United States (International Energy Agency, Global EV Outlook 2026) — a "global penetration of XX%" always calls for asking about statistical scope and institution first.
- Where things stand: as of September 2026 the monthly retail penetration of NEV passenger cars in China was 67.0% (CPCA, published 2026-10: passenger-car retail that month was 1.618 million units and NEV retail 1.084 million, a record-high penetration with the petrol share of sales falling below one third for the first time); in May 2026 retail penetration was 62.9% and wholesale penetration 61.1%, breaking 60% for the first time (CPCA). Early in 2026, with the purchase-tax exemption phasing out and demand pulled forward, monthly penetration fell noticeably and then recovered over the following months — single-month figures move around, so read the trend rather than one month.
- Reading it as an S-curve: the penetration of a new technology climbs along an S-curve — slow in the introduction phase, faster after the tipping point, then slowing into maturity. In China 11 of the 12 months of 2025 had a monthly share above 50%, with about 55% for the year (IEA), and by 2026 the figure is around 67%: it is still rising, but the growth rate has entered a slowing zone. "Slowing growth" and "still growing" coexist as two sides of one thing, and the two phrases in the news usually mean exactly this. This entry treats the S-curve only as a framework for reading numbers, not as a basis for prediction.
- High penetration is not high adoption: penetration is a sales basis (a flow) while the electrification rate is a parc basis (a stock). The IEA estimates that at the end of 2025 China's parc electrification rate was about 13% and the global figure about 5% — the sales basis is already near 60%, yet most cars on the road are still petrol cars. Renewing a parc takes a decade, so the two figures will coexist for a long time, and the news often mixes them up.
- Boundaries: this entry only covers how to read the indicator — the detail of sales bases belongs to [[sales-metrics]], the policy mechanisms driving penetration belong to [[policy-to-spec]], and the technical differences between PHEVs and EREVs belong to [[hybrid-three-electric]].

### 先知道

- Sales Metrics（见 [[sales-metrics]]）
- Market & Supply Chain（见 [[market-chain]]）
- The difference between flow and stock: sales are a flow, the vehicle parc is a stock

### 别名

market penetration、NEV penetration、penetration rate、electrification penetration、NEV share

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Curve view: penetration on the vertical axis against time on the horizontal one; an S-shaped curve starts flat at the lower left, steepens through the take-off phase around the 50% dashed line, then levels off again in the mature phase, with the three phases labelled early, take-off and mature."><defs><marker id="mk-market-penetration-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-market-penetration-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-market-penetration-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-market-penetration-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-market-penetration-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-market-penetration-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="64" y1="172" x2="64" y2="30" stroke="var(--text-3)" stroke-width="1.4" marker-end="url(#mk-market-penetration-t3)"/><line x1="64" y1="172" x2="372" y2="172" stroke="var(--text-3)" stroke-width="1.4" marker-end="url(#mk-market-penetration-t3)"/><text x="64" y="26" font-size="12" fill="var(--text-3)">Penetration</text><text x="372" y="214" font-size="12" text-anchor="end" fill="var(--text-3)">Time</text><line x1="64" y1="103" x2="360" y2="103" stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="5 3"/><text x="68" y="98" font-size="12" fill="var(--orange)">50%</text><path d="M64,170 C104,169 128,164 154,150 C184,132 196,106 224,86 C252,64 292,48 364,44" fill="none" stroke="var(--brand)" stroke-width="2.4"/><circle cx="204" cy="103" r="3.2" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><line x1="154" y1="172" x2="154" y2="178" stroke="var(--gray-4)" stroke-width="1"/><line x1="282" y1="172" x2="282" y2="178" stroke="var(--gray-4)" stroke-width="1"/><text x="109" y="196" font-size="12" text-anchor="middle" fill="var(--text-3)">Early</text><text x="218" y="196" font-size="12" text-anchor="middle" fill="var(--text-3)">Take-off</text><text x="327" y="196" font-size="12" text-anchor="middle" fill="var(--text-3)">Mature</text></g></svg>
```

### 一句话

Penetration answers "how the new-car market splits between petrol and electric", not "how many EVs are on the road" — ask about the basis and then about the period, and only then does the number start to speak.

### 演示注解


Figure note: Curve view — the three phases of an S-curve; 50% is the tipping line.

Schematic: the S-curve is a general analytical framework for technology diffusion and does not correspond to an actual forecast for any market; the three phases and the 50% tipping point are a conventional illustration of how to read it, and the curve carries no actual values. The two basis anchors (the sales basis takes the CPCA retail data for September 2026 and the parc basis the IEA estimate for China at the end of 2025) are given in the body and sources and are not plotted: penetration on a sales basis counts flow, while electrification on a parc basis counts stock, so at any moment the former runs higher.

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

#### Both the numerator and the denominator need their basis questioned

The definition is simple: NEV sales over a period divided by total vehicle sales over the same period. But several "equally correct" penetration rates can be worked out for one market, and the difference lies entirely in how the numerator and the denominator are taken: wholesale or retail — wholesale is what carmakers sell to dealers (including exports), retail is what actually changes hands at the end of the chain, and the two differ by inventory and exports; exports in or out; passenger cars only or including commercial vehicles (the all-vehicle basis); monthly, quarterly or annual. Flip those four switches and the figure can shift by ten percentage points.

Take two examples. First, in March 2026, according to an MIIT report (data from the China Association of Automobile Manufacturers), NEV sales were 1.252 million units, 43.2% of all new vehicles sold that month — an all-vehicle, wholesale-basis figure including commercial vehicles; yet in the same month the retail-basis penetration of NEV passenger cars was already around 50% (CPCA weekly data). Same month, same Chinese car market, and both numbers hold. Second, in May 2026 the wholesale penetration of NEV passenger cars was 61.1% and retail penetration 62.9% (CPCA) — wholesale and retail each have a number of their own. So the next time you see a headline saying "penetration breaks X%", ask the four basis questions before reading on.

#### The S-curve: how to read the numbers once past the halfway mark

A new technology diffuses through a market along an S-curve: slow in the introduction phase, faster once past the tipping point, then slowing as it approaches saturation, and penetration is the most direct window onto that curve. China sits roughly at "just past the first half": 11 of the 12 months of 2025 had a monthly share above 50%, with about 55% for the year (IEA), and retail penetration in September 2026 was 67.0% (CPCA). The number is still rising, but its growth rate has entered a slowing zone — the larger the base and the fewer petrol-car buyers left, the narrower the gain. "Penetration growth is slowing" and "NEVs are still growing" describe two sides of one thing, not a contradiction. Note that the S-curve is used here only to judge which stretch today's number sits in; this entry makes no forecast at all.

The internal mix has to be read with a time anchor too: in NEV wholesale in the first half of 2026, battery-electric cars took 63.1% and grew 8% year on year; PHEV wholesale rose 4.6% but domestic retail fell 27.6%, with a 153.9% surge in exports holding the overall figure up; EREVs fell on both the wholesale and the retail side (CPCA). In the years before that, PHEVs and EREVs had been the fastest-growing routes — who is ahead and who is behind reverses with the phase, so any structural figure must be quoted with its period, and one year's pattern must not be taken as settled.

#### Penetration is not adoption: flow and stock

Penetration measures a flow (the share within current sales) while the electrification rate measures a stock (the share within the vehicle parc). The first answers "how much of the newly sold cars are NEVs", the second "how much of the cars on the road are NEVs". A car runs for around ten years from the line to retirement, and the parc pool turns over far more slowly than the sales pool — so penetration can multiply within a few years while the electrification rate can only crawl.

The gap is plain to see: the IEA estimates that at the end of 2025 the global parc electrification rate was about 5% and China's about 13% — while China's new-car penetration was already near 55% at the time and reached 67.0% on the retail basis in September 2026. Norway is the extreme case: the electric share of new cars reached about 97% in 2025 (IEA basis) while the parc electrification rate is about one third (IEA). The news sometimes calls one basis and sometimes the other "adoption", so when you see a figure, ask first: is it measuring a flow or a stock?

#### Failure modes of a misread penetration rate, and how to spot them

- There are two failure modes: taking new-car penetration for the share of EVs on the road (a flow read as a stock), and comparing penetration figures on different bases directly, reading a "trend reversal" that is not there.
- Criterion one (flow/stock mismatch): if the figure being cited differs from the parc-basis electrification rate for the same period by more than 30 percentage points while the text never says "new cars", judge it to be a basis mismatch. In September 2026 the retail penetration of NEV passenger cars in China was 67.0%, while the IEA estimated China's parc electrification rate at about 13% at the end of 2025 — about 54 percentage points apart, because the two are not the same indicator at all (Ifeng Auto, 2026-10-13; IEA, Global EV Outlook 2026). Action: write "sales basis / parc basis" into the citation; prevention: keep the words "new cars" in the headline.
- Criterion two (mixed bases): when two penetration figures on different bases for the same month differ by more than 5 percentage points (a reading heuristic given by this entry, not a mandatory standard requirement), do not compare them directly or subtract one from the other. In March 2026 the all-vehicle NEV share of new-vehicle sales was 43.2% (MIIT, citing CAAM data), while the retail penetration of NEV passenger cars that month was about 50% (CPCA) — about 7 percentage points apart, the gap coming from "commercial vehicles in or out" and "wholesale or retail" rather than a sudden turn in the market. Action: align the four switches (wholesale/retail, exports in/out, passenger cars/all vehicles, monthly/annual) before comparing.
- What the numerator and denominator are defined by: the three types of vehicle in the numerator — battery electric, plug-in hybrid and range-extended — are counted per the definitions in GB/T 19596-2017 "Terminology of Electric Vehicles", and the vehicles in the denominator per the passenger-car and commercial-vehicle classification in GB/T 3730.1-2022 "Motor Vehicles, Trailers and Combinations of Vehicles — Terms and Definitions". Before adopting anyone else's basis, confirm that numerator and denominator come from the same family of definitions; otherwise the ratio mixes in a classification error. The scope of application of each standard is as set out in the standard's own text.

### 使用场景

**什么时候用**

- When reading market news, treat penetration as the progress bar of oil-to-electric replacement: check the basis and the time first, then judge which stretch of the S-curve the industry is in

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Penetration in the news</span><span class="mk-tag blue">ask the basis first</span></div><div class="mk-row between"><span class="mk-tag gray">wholesale or retail</span><span class="mk-tag orange">passenger cars or all vehicles</span></div></div>
```

- When you want to judge "how much of the petrol-car market is left", use it to separate two questions: how far replacement has gone in the new-car market, and how electrified the existing pool of cars is

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>NEV share of new cars</span><span class="mk-tag blue">penetration</span></div><div class="mk-row between"><span>NEV share of cars on the road</span><span class="mk-tag orange">electrification rate</span></div></div>
```

**什么时候不用**

- Don't use sales-basis penetration to work out how many EVs are on the road — that is a parc-basis matter, and the two are dozens of percentage points apart

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Penetration 65%</span><span class="mk-tag red">≈ 65% of cars on the road are EVs</span></div><div class="mk-row between"><span class="mk-tag gray">In fact</span><span class="mk-tag gray">parc basis is about 13%</span></div></div>
```

- Don't draw long-term conclusions from a single month's penetration: Spring Festival, policy switches and promotion cycles all make single-month figures swing sharply

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Penetration drops sharply one month</span><span class="mk-tag red">the trend has reversed</span></div><div class="mk-row between"><span class="mk-tag gray">Check first</span><span class="mk-tag gray">policy switches and seasonal factors</span></div></div>
```

### 容易混淆

- vs **Electrification Rate**：penetration is a sales basis (a flow) answering how much of new cars are NEVs, while the electrification rate is a parc basis (a stock) answering how much of the cars on the road are NEVs. At the end of 2025 China stood at about 55% against about 13% (IEA estimates), dozens of percentage points apart, and the news often mixes them up.
- vs **Market Share**：the numerator differs. Penetration's numerator is NEV sales and its denominator total vehicle sales, while market share's numerator is one company's sales. Most of the time "NEV market share" is really penetration under the wrong name, so on hearing it, confirm whose sales are in the numerator.
- vs **Adoption Rate**：this is not an indicator with a standard definition; in the news it sometimes means penetration (a sales basis) and sometimes the electrification rate (a parc basis). When you meet "adoption reaches X%", ask first whether it counts a flow or a stock.

### 选择题

A headline says "NEV passenger-car retail penetration reached 65% in September". Which of the following can be concluded from it?

- A. About 65% of the cars on the road in China are already NEVs
- B. About 65% of the passenger cars newly sold that month were NEVs; how electrified the cars on the road are depends on the parc basis
- C. China's NEV sales account for 65% of global vehicle sales

答案: B

解析: Penetration's denominator is total vehicle sales over the same period, so it measures the flow of "how much of new cars are NEVs"; the cars on the road are the parc (a stock), and at the end of 2025 China's parc electrification rate was about 13% (IEA estimates). A mistakes a flow for a stock and C swaps the statistical scope — these two are exactly the commonest errors in reading penetration.

### 告诉 AI

When explaining or calculating market penetration, set out the four basis switches first: wholesale or retail, exports in or out, passenger cars only or the all-vehicle basis including commercial vehicles, monthly or annual; any current figure must carry an "as of month/year" and the institution it comes from (CPCA, CAAM, MIIT, IEA and so on), and if no authoritative basis can be found write "not disclosed" rather than passing old data or estimates off as the current position; keep penetration (a sales basis) apart from the electrification rate (a parc basis) and do not mix or convert them; treat the S-curve only as a framework for reading numbers, not as a basis for predicting future sales or penetration trends, and give no investment advice of any kind.

### 接下来学什么

- [[price-war]] —— next stop: the other force behind the penetration climb, price and cost
- [[policy-to-spec]] —— further out: how policy factors transmit layer by layer

### 来源

- Ifeng Auto, "CPCA: national passenger-car retail of 1.618 million units in September, NEV penetration 67%" (2026-10-13; CPCA September data: NEV passenger-car retail of 1.084 million units and retail penetration of a record 67.0%, the petrol share of sales falling below one third for the first time, PHEV domestic retail -35.7% year on year)：https://auto.ifeng.com/c/8xCScEUZZFy
- CPCA passenger-car market data for August 2026 (reported by Yiche, 2026-09-08; national passenger-car retail of 1.541 million units in August and NEV retail penetration of 65.2%)：https://news.yiche.com/zonghexinwen/20260908/15112922930.html
- MIIT, "Automotive industry economic performance in March 2026" (2026-04-10; data from the China Association of Automobile Manufacturers: NEV sales of 1.252 million units in March, 43.2% of total new-vehicle sales, and 42% for January–March)：https://www.miit.gov.cn/jgsj/zbys/qcgy/art/2026/art_fb0194bbd92b44bdb360105f59738aa3.html
- National Business Daily (republished by Securities Times online, 2026-06-11; CPCA May data: NEV passenger-car retail penetration of 62.9% and wholesale penetration of 61.1%, breaking 60% for the first time)：https://www.stcn.com/article/detail/3954857.html
- IEA, Global EV Outlook 2026, trends in electric cars chapter (published 2026: global electric new-car sales above 20 million units in 2025, a 25% share, close to 55% in China and slightly under 10% in the United States; global parc electrification of about 5%, about 13% in China and over one third in Norway)：https://www.iea.org/reports/global-ev-outlook-2026/trends-in-electric-cars
- China Automotive News (republished by CNR, 2026-07-17; CPCA structural data for the first half of 2026: battery-electric wholesale of 4.286 million units, 63.1% of NEVs, PHEV domestic retail -27.6% and exports +153.9%, and EREVs down on both wholesale and retail)：http://auto.cnr.cn/2015xc/20260717/t20260717_527714369.shtml
- GB/T 19596-2017, "Terminology of Electric Vehicles" (terms for battery electric, plug-in hybrid and range-extended electric vehicles; used to fix the model range in the penetration numerator; searchable by standard number)
- GB/T 3730.1-2022, "Motor Vehicles, Trailers and Combinations of Vehicles — Terms and Definitions" (classification and terms for passenger cars and commercial vehicles; used to fix the vehicle range in the penetration denominator; searchable by standard number)
