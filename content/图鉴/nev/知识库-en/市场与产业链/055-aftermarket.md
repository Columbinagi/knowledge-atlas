## 055. Aftermarket

- id: `aftermarket`
- 分类: `c14`

### 你可能会说

> "Everyone says EV servicing is cheap — so why is insurance more expensive instead? And why do used EVs lose value so fast?"

### 是什么

The aftermarket is all the business that happens around a car after it is delivered — maintenance and repair, insurance, used cars, charging and battery-swap operations, and modification parts. It stands at the very downstream end of the supply chain, and it is also the stretch users feel most: the car is a one-off transaction, while the aftermarket is a bill that runs for years.

### 详解

- Its boundary can be drawn in one sentence: any transaction that only happens after the car rolls off the production line and reaches the user counts as the aftermarket. This entry is the finale of the "Market & Supply Chain" main line — at the upstream end, who builds and who supplies (see [[supply-chain-map]]); the downstream end lands here, and this is also the link through which ordinary people deal most with that supply chain.
- What electrification does to this set of books is "structural surgery" rather than "scaling the total": the periodic replacement items hung on the engine and the gearbox — engine oil, oil filter, spark plugs, gearbox oil — leave the stage entirely, and the motor and reducer need no oil change or only a long-interval inspection; at the same time battery testing, high-voltage system service and sensor calibration come in. More useful than comparing "cheaper or not" is comparing line items — which items disappear, which are added, and which move the other way (tyres wear faster, brake pads actually last longer).
- "Cheap servicing" and "expensive premiums" are the two ends of one causal chain: fewer routine replacement items push the small servicing bill down, while giga-cast parts, sensor-integrated parts and the battery pack raise the ceiling of accident repair, and insurance pricing follows the tail of the single-claim cost — expensive premiums are not pricing sentiment, they are the repair bill being passed through.
- The core blockage for used EVs is that battery state of health (SOH) testing is not transparent: there is still no nationwide mandatory standard for testing the batteries of used new energy vehicles, results from different institutions can differ markedly, and carmakers' backend data is not open to outsiders; assessment rules and official certification channels are filling in this ruler.
- The repair system is being re-layered as well: the carmaker-authorised system holds diagnostic permissions and parts channels, while independent repairers are constrained by the qualifications for high-voltage three-electric work and by the threshold on technical documents — where to have the car repaired, and whether the warranty still holds afterwards, have become new questions; fault attribution for a crashed car sits on the boundary between the three-electric warranty and accident liability (for the warranty split see [[three-electric-division]]).

### 先知道

- Supply Chain Map（见 [[supply-chain-map]]）
- System Roles & Metrics（见 [[three-electric-division]]）

### 别名

automotive aftermarket、car aftermarket、after-sales market

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: after a car is delivered, the aftermarket splits into four businesses — servicing, insurance, used cars, and charging and battery swap; the two rows below contrast the shift in the same aftermarket ledger: the cut is a shorter list of routine replacement parts, the add is battery diagnostics and high-voltage service."><defs><marker id="mk-aftermarket-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-aftermarket-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-aftermarket-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-aftermarket-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-aftermarket-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-aftermarket-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="186" y="4" width="28" height="12" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><rect x="174" y="16" width="52" height="14" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><circle cx="184" cy="33" r="4.5" fill="var(--text-3)" stroke="none" stroke-width="1.6"/><circle cx="216" cy="33" r="4.5" fill="var(--text-3)" stroke="none" stroke-width="1.6"/><line x1="200" y1="39" x2="200" y2="49" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-aftermarket-b)"/><line x1="56" y1="50" x2="344" y2="50" stroke="var(--gray-4)" stroke-width="1"/><line x1="56" y1="50" x2="56" y2="62" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-aftermarket-b)"/><line x1="152" y1="50" x2="152" y2="62" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-aftermarket-b)"/><line x1="248" y1="50" x2="248" y2="62" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-aftermarket-b)"/><line x1="344" y1="50" x2="344" y2="62" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-aftermarket-b)"/><rect x="12" y="64" width="88" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="56" y="96.55" text-anchor="middle" fill="var(--text-2)">Servicing</text><rect x="108" y="64" width="88" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="152" y="96.55" text-anchor="middle" fill="var(--text-2)">Insurance</text><rect x="204" y="64" width="88" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="248" y="96.55" text-anchor="middle" fill="var(--text-2)">Used cars</text><rect x="300" y="64" width="88" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="344" y="96.55" text-anchor="middle" fill="var(--text-2)">Charge/swap</text><line x1="20" y1="130" x2="380" y2="130" stroke="var(--border)" stroke-width="1" stroke-dasharray="2 5"/><rect x="16" y="138" width="368" height="28" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="36" cy="152" r="8" fill="none" stroke="var(--gray-4)" stroke-width="1.6"/><line x1="30" y1="152" x2="42" y2="152" stroke="var(--gray-4)" stroke-width="1.8"/><text x="52" y="156.6" fill="var(--text-2)">Cut: shorter parts list</text><rect x="16" y="172" width="368" height="28" rx="8" fill="var(--brand-light)" stroke="var(--brand)"/><circle cx="36" cy="186" r="8" fill="none" stroke="var(--brand)" stroke-width="1.6"/><line x1="30" y1="186" x2="42" y2="186" stroke="var(--brand)" stroke-width="1.8"/><line x1="36" y1="180" x2="36" y2="192" stroke="var(--brand)" stroke-width="1.8"/><text x="52" y="190.6" fill="var(--text-2)">Add: battery &amp; HV checks</text></g></svg>
```

### 一句话

The business only starts once the car is sold: the servicing bill is getting thinner, the repair and insurance bills are getting thicker, used cars are waiting for a ruler and charging and swapping are counting service fees — only the four books together give the whole picture of the aftermarket under electrification.

### 演示注解


Figure note: Flow view — after delivery four aftermarket businesses share a ledger that both cuts and adds.

Schematic: the four blocks are split by where the money is made, and each block carries only its name here — the details: servicing shifts its centre of gravity from parts replacement to battery diagnostics and high-voltage work; insurance puts the three electrics into collision cover, and premiums follow the cost of accident repair; a used EV residual value depends on battery health (SOH), and appraisal standards are still being completed; charging and battery swap earn a charging service fee, while swap stations are asset-heavy. The two rows below describe only the structural change in the routine-maintenance ledger: the cut is the routine replacement parts that leave with the engine and gearbox — engine oil, oil filter, spark plugs, gearbox oil — while tyres cost more and brake pads less; the add is battery diagnostics, high-voltage service and sensor calibration in accident repair. Cuts and adds do not mean total spending must rise or fall — expensive premiums and cheaper servicing are one causal chain: mega-castings, sensor-integrated parts and the battery pack raise the ceiling on accident repair, and premiums follow the tail of claims. The four blocks are not a complete business list; sources and years for each figure are in the entry.

### 主线位置

当前: 7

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

#### Cuts and additions: electrification rewrote the aftermarket's books

The biggest book in the ICE aftermarket hangs on the engine: engine oil and oil filter by mileage, spark plugs by interval, gearbox oil by age, plus all kinds of filters and seals — "periodic replacement" is the main body of an authorised workshop's revenue. A battery electric car has no engine and no multi-speed gearbox, so this list disappears entirely; the electric motor and reducer need no oil change or only a long-interval inspection, and routine servicing changes from "replacing parts" to "checking": reading controller parameters, checking high-voltage harnesses and the charging port, and looking at the sealing state of the battery pack.

But the book does not simply get thinner — the line items change. At least three categories are added: battery health checks (seals and capacity assessment), high-voltage system service (which involves high-voltage safety and carries a qualification threshold for the work; for the safety mechanisms see [[hv-safety]]), and sensor replacement and calibration in accident repair. Some items move the other way: the vehicle is heavier and torque arrives more directly, so tyres wear faster; regenerative braking takes a share of the braking, so brake pads actually last longer. So "EV servicing is cheap" refers to the structural change in routine replacement items, not to total spending necessarily falling — it saves the small bill, not the big accident bill.

#### Premiums and repair costs: two ends of one causal chain

Start with the liability end. On 2021-12-14 the Insurance Association of China issued the "Dedicated commercial insurance clauses for new energy vehicles (trial)": three-electric equipment such as the battery and energy-storage system and the motor and drive system was brought into vehicle damage insurance, cover was explicitly extended to driving, parking, charging and operations, fire and burning was listed as an accident, and loss of and liability for a private charging pile entered car insurance for the first time — insurance liability was aligned with the risk structure of electric cars first (People's Daily, 2021-12-16).

Now the payout end, where the bill is decided by repair cost: a light scrape on a giga-cast body can produce a repair bill of tens of thousands of yuan, a lidar embedded in the bumper often has to be replaced along with it after a rear-end impact, and most carmakers use a closed authorised-repair model, so parts and labour rates are generally high (Economic Information Daily, 2026-04-16). The claim rate is higher at the other end too: the share of commercial vehicles and of young owners among new energy cars is higher than among ICE cars. The combined industry basis is this — the average risk cost per new energy vehicle policy is about 2.2 times that of an ICE vehicle, while premiums only collect 1.7 times, and that 0.5-times gap corresponds to RMB 5.6 billion of underwriting losses across the industry in 2025 (China Association of Actuaries basis, Economic Information Daily, 2026-04-16). So "expensive premiums" and "expensive repairs" are not two separate things: once the repair ceiling rises, pricing can only follow the tail risk. Policy has already been responding — in January 2025 the National Financial Regulatory Administration and three other departments issued guidance that put lower repair costs and data sharing into a package of directions (Economic Information Daily, 2026-04-16).

#### Used cars and charging and swapping: a book still being given its ruler, and a thin-margin new business

Pricing a used EV cannot get around the battery: state of health (SOH) directly decides residual value, yet testing is exactly the blockage — China has not yet issued a nationwide mandatory standard for testing the batteries of used new energy vehicles, the same car may test at markedly different health at different institutions, and carmakers' backend data is not open to outsiders (CCTV report basis, 2026-03-24). The ruler is being filled in: GB/T 47136-2026, "Specification for state of health and state of safety assessment of traction batteries for battery electric vehicles", was published in February 2026 and first gives a basic framework for core indicators such as SOH; trading itself is rising — about 1.6 million used new energy vehicles changed hands in 2025, 7.9% of total used-car transactions for the year (China Automobile Dealers Association data, reported 2026-03-24). Used-EV buyers also often hit the hidden rocks of a warranty that does not travel with the car and inspection reports from another city that are not accepted, so official certification channels with manufacturer testing and a backstop promise are much looked forward to (CCTV report basis, 2026-03-24).

Charging and swapping operations are a new block that has grown inside the aftermarket. The core revenue of a charging operator is the service fee — charged per kWh on top of the electricity price; but competition has squeezed that fee thin: an executive of a charging company disclosed that the industry service fee fell from RMB 0.2–0.3 per kWh in early 2024 to about RMB 0.17 in 2025, leaving only about 4 fen of profit per kWh after equipment and site costs, with most sites barely profitable or loss-making (China EV100, 2026-07-28). Swap stations are another book: China has more than 6,000 swap stations in total (as of early May 2026, China Charging Alliance basis), a heavy-asset investment with a long payback period, run by carmakers themselves as well as by battery companies (such as CATL's CAES) and third-party operators (such as Aulton New Energy), each with its own layout (Securities Daily, 2026-05-21). The technical side of the refuelling network — how to charge, how to swap, how to manage temperature — belongs to [[charging-thermal]]; this entry keeps to the industry view.

### 使用场景

**什么时候用**

- When discussing the running cost of an EV, split it into the four books — servicing, insurance, depreciation and refuelling — and look at them separately, rather than concluding in one sentence

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Routine servicing</span><span class="mk-tag blue">fewer line items</span></div><div class="mk-row between"><span>Accident repair and premiums</span><span class="mk-tag orange">higher ceiling</span></div><div class="mk-row between"><span>Used-car residual value</span><span class="mk-tag gray">depends on battery health</span></div></div>
```

- When looking at a used EV or an insurance quote, know what extra question to ask: ask which standard the battery test follows, ask whose basis the repair economy is on

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>Which standard the battery health test follows</span><span class="mk-line" style="width:40%"></span></div><div class="mk-row"><span>Which repair basis the premium quote matches</span><span class="mk-line" style="width:46%"></span></div></div>
```

**什么时候不用**

- Don't move straight from "servicing is cheap" to "total running cost must be low": insurance and depreciation may cancel it out in the other direction

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Servicing is cheaper</span><span class="mk-tag red">so total cost must be lower</span></div><div class="mk-row between"><span class="mk-tag gray">Ask instead</span><span class="mk-tag gray">add up all four books</span></div></div>
```

- Don't take this entry as a consumer decision guide: it explains the structure and the mechanisms of the downstream supply chain and does not answer "which one to buy, which kind of car to buy"

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">EV or ICE: which is the better deal</span><span>this entry does not answer</span></div><div class="mk-row between"><span class="mk-tag gray">What it answers</span><span class="mk-tag gray">how the books have changed</span></div></div>
```

### 容易混淆

- vs **After-sales service**：after-sales is the user-side term for the maintenance and repair service an owner receives; the aftermarket is an industry-side concept covering all the business that happens around the vehicle after delivery — after-sales (maintenance and parts) is only one block of it, while insurance, used cars and charging and swapping operations are all in the aftermarket but not in "after-sales service".
- vs **Value retention rate**：residual value is the valuation of one particular car at one particular moment, one figure per car; the value retention rate is a relative level across models and across time (say, "how much of the price is left after three years") and is used for comparison. A used-car dealer quotes residual value; a ranking compares retention rates.
- vs **Warranty**：the warranty is the manufacturer's promise for the three electrics and other systems — non-human damage within the stated period is repaired by the manufacturer; insurance transfers accident risk to an insurer — an accident is compensated by the insurer. Both "backstop" something, but different holes: the warranty covers "it broke by itself" and insurance covers "it was hit", and the boundary between "fault or accident" is exactly where loss assessment argues most, with the three-electric warranty split covered in [[three-electric-division]].

### 选择题

The same model comes in an ICE version and a BEV version at similar prices. Which statement fits this entry's basis?

- A. The BEV is cheap to service, so its total running cost must be lower
- B. Whether premiums are high or low is decided by the insurer itself and has nothing to do with the vehicle's repair cost
- C. The BEV has fewer replacement items in routine servicing, but the single accident-repair ceiling may be higher, premiums follow the repair bill, and total cost has to be worked out across all four books

答案: C

解析: "Cheap servicing" is about fewer routine replacement items (engine oil, spark plugs and the rest leaving with the engine), while "expensive premiums" is about a higher accident-repair ceiling (giga-cast parts and the battery pack can only be replaced rather than repaired, and sensor-integrated parts are replaced along with them) pushing up expected payouts — the two do not contradict each other, they are different pages of the same book. On the industry basis the average risk cost per new energy vehicle policy is about 2.2 times that of an ICE vehicle and the premium about 1.7 times (China Association of Actuaries, reported April 2026), so total cost must be read with servicing, insurance, depreciation and refuelling together, not from one item alone.

### 告诉 AI

When introducing the new energy vehicle aftermarket, set it out in four blocks — maintenance and repair, insurance, used cars, and charging and swapping operations — and distinguish the cuts electrification brings (engine replacement servicing leaving the stage) from the additions (battery testing, high-voltage service, sensor calibration); when explaining premiums, make the causal chain "higher repair costs raise the single-claim ceiling" clear, and do not use phrasings such as "insurers deliberately raised prices"; when quoting figures such as premium volume, underwriting losses, used-car transaction volume or the number of swap stations, give the source, the statistical year and the basis; do not give a consumer conclusion about whether an EV or an ICE car is the better deal — state mechanisms and orders of magnitude only; write "not disclosed" when no authoritative source can be found.

### 接下来学什么

- [[battery-cell]] —— the next topic, "Traction Battery", first entry: the cell, start here
- [[charging-thermal]] —— extension: the refuelling technology system behind charging and swapping operations

### 来源

- People's Daily, "Model clauses for new energy vehicle insurance released" (2021-12-16; the "Dedicated commercial insurance clauses for new energy vehicles (trial)" were issued on 2021-12-14 by the Insurance Association of China: the three electrics brought into vehicle damage insurance, cover for driving, parking, charging and operations, compensation for fire and burning, and a private charging pile entering car insurance liability for the first time)：https://paper.people.com.cn/rmrbwap/html/2021-12/16/nw.D110000renmrb_20211216_2-07.htm
- Economic Information Daily (republished by China Economic Net, 2026-04-16; in 2025 new energy vehicle insurance covered 43.58 million vehicles with premium income of RMB 190 billion and industry underwriting losses of RMB 5.6 billion; average risk cost per vehicle about 2.2 times that of an ICE vehicle while premiums were about 1.7 times (China Association of Actuaries basis); giga casting and sensor-integrated parts push repair costs up; in January 2025 the National Financial Regulatory Administration and three other departments issued guidance)：http://finance.ce.cn/insurance1/scrollnews/202604/t20260416_2907065.shtml
- CNR reprinting a CCTV.com report (2026-03-24; there is still no nationwide mandatory standard for testing used new energy vehicle batteries, and the current GB/T 44500-2024 together with the GB/T 47136-2026 "Specification for state of health and state of safety assessment of traction batteries for battery electric vehicles" published in February 2026 set out only a basic framework; China Automobile Dealers Association data: 1.6 million used new energy vehicles traded in 2025, 7.9% of total used-car transactions for the year)：https://news.cnr.cn/native/gd/kx/20260324/t20260324_527560937.shtml
- Securities Daily (republished by China Economic Net, 2026-05-21; China Charging Alliance data: more than 6,000 swap stations nationwide as of early May 2026; battery swapping is a heavy-asset business and most operators carry long-term pressure; a landscape of operators including NIO, CATL's CAES and Aulton New Energy)：http://www.ce.cn/cysc/newmain/yc/jsxw/202605/t20260521_2979427.shtml
- China EV100 (2026-07-28; charging operators take the charging service fee as their core revenue, and the industry service fee fell from RMB 0.2–0.3 per kWh in early 2024 to about RMB 0.17 per kWh in 2025, leaving only about 4 fen of profit per kWh after costs; National Energy Administration: 22.497 million charging points (guns) nationwide as of the end of May 2026)：https://www.chinaev100.com/focus/detail/2887
