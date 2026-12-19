## 025. LMFP

- id: `lmfp`
- 分类: `c17`

### 你可能会说

> They say LFP is cheap and safe but its energy has topped out, and ternary has high energy but is expensive — are M3P, LMFP and the second-generation Blade battery all talking about the same in-between route?

### 是什么

LMFP (lithium manganese iron phosphate) is a chemistry that blends manganese into an LFP cathode (LiMnₓFe₁₋ₓPO₄) — it shares LFP's olivine structure and theoretical capacity, and buys energy density from manganese's higher voltage plateau (about 4.1 V versus lithium), which is roughly 10%–20% more than LFP on the industry basis (cell level); its position is the middle route between LFP's safety-and-cost skeleton and ternary's energy density.

### 详解

- It is an upgrade attempt inside the LFP family: the same olivine structure with part of the iron sites replaced by manganese — the theoretical capacity is unchanged (about 170 mAh/g), and the extra energy comes from the Mn³⁺/Mn²⁺ couple's plateau at about 4.1 V (versus lithium, higher than the Fe³⁺/Fe²⁺ plateau at about 3.4–3.5 V).
- The size of the gain has to be quoted with its basis: the theoretical calculation is "if actual capacity utilisation matches LFP, energy density rises about 15%–20%" (industry explanation, 2024-02); the common basis in industry media is 10%–20% (2026-05); and Zeng Yuqun's 2022 figure for M3P was "cell energy density up 20%". All three are cell or material level — pack-level gains are also affected by integration and by the anode, and the different bases cannot be compared directly.
- The price is three engineering hurdles: intrinsic conductivity is worse than LFP's (CATL's chief scientist has publicly acknowledged that "conductivity is not good enough" is the biggest inherent problem), Mn²⁺ dissolves out at high temperature and degrades cycle life (compounded by the Jahn-Teller effect, in which manganese ions distort the surrounding lattice and make the structure less stable), and the distribution and interface of the manganese and iron phases — carbon coating, nanocrystallisation and doping are the standard countermeasures.
- Two routes to market: early on it was blended with ternary as a transition (such as 6:4 and 7:3), and from 2026 the shift is to using it pure — BYD's second-generation Blade battery (launched 2026-03) pairs an LMFP composite cathode with a silicon-carbon anode, with a system energy density of 190–210 Wh/kg on the media basis; the best-known M3P is a product name, not a chemical one, and the company calls it "a ternary in the phosphate system".
- The concept is not new: it was first synthesised in 1997 at the University of Texas at Austin and stayed stuck at engineering scale-up for nearly thirty years; world LMFP cathode output in 2025 was 28,500 tonnes, up 206.5% year on year (ICC Xinluo basis) — still a rounding error next to LFP and ternary, which puts it at an early stage of industrialisation.
- Boundaries: sodium-ion (a different working ion), the system-level comparison of LFP with ternary and cell packaging formats each have their own entries; this entry covers only the "adding manganese" chemical improvement route itself — the list of models it ships in and their prices are not unfolded here.

### 先知道

- LFP（见 [[lfp]]）
- Cell（见 [[battery-cell]]）
- Ternary（见 [[ternary]]）
- "LMFP", "lithium manganese iron phosphate" and "lithium iron manganese phosphate" all mean the same material in this entry

### 别名

LMFP、lithium manganese iron phosphate、manganese-doped LFP、lithium iron manganese phosphate

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: LFP and manganese-doped LMFP side by side on the same olivine framework; an arrow stands for adding manganese, the voltage plateau rising from about 3.4–3.5 V to about 4.1 V versus lithium; a full-width bar below notes about 10%–20% more energy at cell level and an essentially unchanged theoretical capacity of about 170 mAh/g."><defs><marker id="mk-lmfp-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-lmfp-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-lmfp-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-lmfp-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-lmfp-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-lmfp-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><text x="200" y="22" text-anchor="middle" fill="var(--text-2)">Same olivine frame, only voltage rises</text><rect x="26" y="50" width="134" height="44" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="93" y="76.55" text-anchor="middle" fill="var(--brand)">LFP cells</text><rect x="240" y="50" width="134" height="44" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="307" y="76.55" text-anchor="middle" fill="var(--on-brand)">LMFP cells</text><line x1="162" y1="72" x2="236" y2="72" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-lmfp-b)"/><text x="93" y="116" font-size="12" text-anchor="middle" fill="var(--text-3)">≈3.4–3.5V vs Li</text><text x="307" y="116" font-size="12" text-anchor="middle" fill="var(--text-3)">≈4.1V vs Li</text><line x1="307" y1="124" x2="307" y2="144" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-lmfp-b)"/><rect x="26" y="148" width="348" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="174.55" text-anchor="middle" fill="var(--text-2)">Energy +10–20% (cell level); same ≈170mAh/g</text></g></svg>
```

### 一句话

Adding manganese does not change the skeleton, it only raises the voltage — capacity barely moves, the voltage goes from about 3.5 V to about 4.1 V, and energy density comes out about 10%–20% higher; it is the gap-filler between LFP and ternary, and the engineering hurdles of conductivity and manganese dissolution kept it in the laboratory from its invention in 1997 until 2023, when it first reached passenger cars in M3P and similar solutions.

### 演示注解


Figure note: Flow view — same olivine frame; manganese lifts only the voltage plateau, energy up roughly 10%–20%.

The diagram makes one point: adding manganese neither leaves the olivine framework nor raises the theoretical capacity (still about 170 mAh/g, the same as LFP). The whole energy gain comes from the voltage plateau — about 3.4–3.5 V for Fe³⁺/Fe²⁺ up to about 4.1 V for Mn³⁺/Mn²⁺, both versus lithium, and 4.1 V still sits inside the stability window of the organic electrolyte.

Basis matters: "+10%–20%" is a cell or material-level figure (industry estimates of 15%–20%, the common media figure of 10%–20%, and Zeng Yuqun saying in 2022 that M3P raised cell energy density by 20%). At pack level it still has to be multiplied by integration efficiency and combined with the anode system, so pack-level gains normally come out lower; the two bases cannot be compared directly, and the percentage in the diagram is cell-level only.

The horizontal spectrum of the old figure is no longer drawn; put it back in words: left to right it ran LFP → LMFP → ternary, a qualitative position only, with no chronological order or exact readings. LMFP sits as the filler between them — the safety and cost logic comes from the phosphate skeleton (cost above LFP and below ternary, with the exact spread moving with lithium and manganese prices and not public), energy density above LFP but still below ternary, and its exact landing point varies with the manganese fraction and each maker process; "close to LFP" means the safety logic is the same lineage, not that cycle life already matches mature LFP.

Also left out of the diagram: the three costs — poorer conductivity than LFP, Mn²⁺ dissolving at high temperature and high voltage (with the Jahn-Teller effect) and damaging the electrode interface, and the manganese-iron two-phase distribution becoming a weak interface. The standard fixes are carbon coating for conductivity, nanoscale particles to shorten the lithium diffusion path, and bulk doping to stabilise the structure. The route was first synthesised in a lab back in 1997 and took nearly thirty years to reach passenger cars — with M3P-type blends from 2023 and all-LMFP cathodes from 2026.

### 主线位置

当前: 3

标题: Where this term sits in the "Traction Battery" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Cell and format —— what a cell is, and the three packaging formats
2. Mainstream chemistries —— LFP and ternary
3. New chemistries —— LMFP and sodium-ion
4. Pack integration —— the evolution from modules to CTP/CTC
5. Management and safety —— BMS and thermal runaway
6. Life and degradation —— degradation mechanisms and warranty basis
7. Voltage and interfaces —— how the battery decides the vehicle's voltage platform

### 正文分点

#### Why manganese: capacity stays put, voltage buys the energy

A cathode's energy density is roughly capacity multiplied by voltage. LFP (see [[lfp]]) is not short on capacity — its theoretical capacity is about 170 mAh/g, essentially the same as after manganese is added — but on voltage: the Fe³⁺/Fe²⁺ couple's plateau of about 3.4–3.5 V (versus lithium) already sits close to the upper edge of the organic electrolyte's stability window. Adding manganese introduces a second couple, Mn³⁺/Mn²⁺, with a plateau of about 4.1 V that still falls inside the electrolyte's stability window. Manganese changes neither the olivine structure nor the theoretical capacity; it only raises the volts delivered per ampere-hour, and the energy density rises with it.

The size of that gain has to be quoted with its basis: the industry's theoretical calculation is "if actual capacity utilisation reached the same level as LFP, energy density would rise about 15%–20%" (Sina Finance republishing The Paper, citing an industry explanation, 2024-02); the common basis in industry media is 10%–20% (Xianji.com, 2026-05); and Zeng Yuqun's 2022 figure for M3P was "cell energy density up 20%" (Securities Times, 2023-06). All three sets of numbers are cell or material level — landing them on a pack still means multiplying by integration efficiency and adding the effect of the anode system, so pack-level gains are usually lower than cell-level ones, and the two bases cannot be compared directly.

#### Three engineering hurdles: a hot concept that waited decades for mass production

Manganese's gain is not free, and the price is written first on the materials side. The first hurdle is conductivity: phosphate systems already have low intrinsic conductivity, and adding manganese makes it worse — CATL's chief scientist Wu Kai has publicly acknowledged that "conductivity is not good enough" is the biggest inherent problem with this class of material, and solving it needs modification by adding different elements (National Business Daily, 2023-07). The second is manganese dissolution: Mn²⁺ readily dissolves out during high-temperature cycling and damages the electrode interface, and combined with the structural instability brought by the Jahn-Teller effect, cycle degradation is a long-standing pain point. The third is the distribution and interface of the manganese and iron phases: uneven Mn and Fe distribution turns the two-phase interface into a weak point during charge and discharge, which also drags on batch consistency and on how well the battery management system can adapt (Hengtron website; Xianji.com, 2026-05).

The matching "three-piece set" of modifications is carbon coating (to restore conductivity), nanocrystallisation (to shorten the lithium-ion diffusion path) and bulk doping (to stabilise the structure), all standard practice in the industry (National Business Daily citing Shengang Securities; Hengtron website). The route is not new: LMFP was first synthesised in 1997 at the University of Texas at Austin (Hengtron website), and nearly thirty years passed from the laboratory to volume installation in passenger cars — what held it back was not the chemistry but the balance between these three engineering hurdles and cost.

#### Two routes to market: blending as a transition first, pure LMFP from 2026

While the engineering hurdles were not yet fully solved, the industry took the blending compromise first: LMFP mixed with ternary cathode in ratios such as 6:4 and 7:3, using ternary's energy density to cover LMFP's shortfall and the phosphate's stability to improve ternary's safety and low-temperature behaviour (Xianji.com, 2026-05). The best-known example is CATL's M3P: in the MIIT batch 374 announcement of August 2023, the battery of the Luxeed S7 and the Exeed Sterra ES was listed as "ternary lithium-ion + lithium iron manganese phosphate battery" (Sina Finance republishing The Paper, 2024-02); SAIC Volkswagen's Tiguan L ePro also put an LMFP-plus-ternary blend on the road (Xianji.com, 2026-05).

From 2026 the industry is turning to pure use (LMFP for the whole cathode): BYD's second-generation Blade battery was launched on 5 March 2026 with the claim that launch means mass production, pairing an LMFP composite cathode with a silicon-carbon anode, with a system energy density of 190–210 Wh/kg on the media basis — roughly 35%–50% above the first generation as extrapolated from media figures (Cailian Press and others) — while the official wording is "even with flash charging enabled, energy density did not fall but rose: more than 5% above the first generation" (BYD's official website, 2026-03); the two figures are measured against different, unstated baselines and cannot be compared directly. Even on the media basis, that gain stacks the silicon-carbon anode and structural improvements on top, so it cannot all be credited to manganese (Economic Information Daily and others, 2026-03); Gotion High-tech launched its LMFP-system Qichen cell in May 2023, and later iterations reached a cell energy density of 220 Wh/kg (Securities Times, 2023-06; Xianji.com, 2026-05); EVE Energy launched its LMX (lithium manganese iron phosphate) system battery in May 2025, entering the commercial-vehicle segment first (Hengtron website, 2025). For a sense of scale: world LMFP cathode output in 2025 was 28,500 tonnes, up 206.5% year on year (ICC Xinluo basis, cited by Economic Information Daily 2026-03) — still a rounding error next to LFP and ternary, so it is at an early stage of industrialisation.

#### M3P is a product name, not a chemical name

In "M3P" the M stands for manganese and the P for phosphate, and outsiders long took it as a code for LMFP; but CATL itself explained in an investor survey that "strictly speaking M3P is not an LMFP battery", calling it "a ternary in the phosphate system", with manganese, iron and other metal elements in the cathode (Securities Times, 2023-06; Sina Finance, 2024-02). So what is it really? A Shengang Securities report guesses that two of magnesium, zinc and aluminium are doped in, substituting at some iron sites to form a phosphate-system ternary material (National Business Daily, 2023-07) — as of September 2026 the company has not fully disclosed the cathode recipe.

This is the general method for reading battery news: product names (M3P, Kirin, Shenxing, Blade) are marketing labels, and only the material name in an announcement (such as "ternary lithium-ion + lithium iron manganese phosphate battery") comes close to chemical fact. When you hear a new battery name, ask three things first — what system the cathode is, what has been doped into it, and whether it is blended or pure — and that one question filters out most of the second-hand misinformation.

#### Positioning: a gap-filler, not a replacement

Between the two mainstream routes, LMFP looks for the middle tier: the extra voltage dividend over LFP suits exactly the band of "700 km-class mid-range models" that need more range than LFP can give but do not have to move up to high-end ternary — that was Wu Kai's positioning for M3P at the time (National Business Daily, 2023-07). It inherits the safety and cost logic of the phosphate skeleton: more expensive than LFP (an extra manganese source and modification steps), cheaper than ternary (no expensive nickel or cobalt) — though the exact price gap moves with lithium carbonate and manganese prices, and companies and media give only qualitative statements, with stable figures not disclosed.

The pressure on that gap-filling window should be noted too: an upgraded LFP is advancing on its own — ultra-fast charging and structural innovation keep raising the ceiling of the LFP family — while ternary keeps pushing down into the same space, so LMFP has to prove that "about 10%–20% more energy" is worth the extra cost of the manganese source and the process trouble of modification (Xianji.com, 2026-05). The current general judgement in industry media is that LFP and ternary remain the two main systems for years to come and that LMFP is the middle option linking them — a new option on this spectrum, not a replacement for anyone.

#### Standards and failures: how to judge cycle life and recognise manganese dissolution

As a phosphate-system traction battery, LMFP works under the same national-standard framework as LFP. For cycle life, GB/T 31484-2015 *Cycle life requirements and test methods for traction batteries of electric vehicles* unifies the rate, temperature, cut-off voltage and capacity criterion of the cycle test, and the standard sets graded requirements for cycle life, with the exact clauses subject to the standard text; for safety, GB 38031-2025 *Safety requirements for traction batteries of electric vehicles* likewise demands "no fire, no explosion" in thermal propagation. For LMFP that hoop is tighter: it lifts the voltage plateau from about 3.4 V to about 4.1 V (versus lithium), so the cathode sits at a higher potential and the electrolyte's oxidation window is narrower, and both the safety and the life margin have to be earned back through materials modification.

The typical LMFP failure is not sudden but a slow bleed: manganese dissolves out of the cathode under high temperature and high voltage, migrates to the anode and deposits there, damages the SEI and catalyses electrolyte decomposition, so capacity and power slide together. Three things can be judged in the field: capacity retention below 80% (the common basis for the end of life of an automotive traction battery); DC internal resistance (DCIR) up more than 50% from its initial value; capacity recovery below 90% after 30 days of storage at 45 ℃ (the high-temperature storage basis commonly used in R&D and warranty acceptance). It shows up as a widening spread inside the pack month by month, steadily shrinking range under the same driving style, and fast-charge power derating earlier than before. The response is for the BMS to report SOH and limit power; prevention rests on carbon coating and doping of the cathode, electrolyte additives that suppress manganese dissolution, and pressing the charge cut-off voltage down by on the order of 0.1 V within the window the material allows instead of pushing to the ceiling every cycle — the cycle life bought by that 0.1 V is usually worth more than the capacity given up (a trade-off in materials and BMS calibration, not something the standard mandates).

### 使用场景

**什么时候用**

- When you see a product name such as "M3P", "second-generation Blade" or "LMFP", use it to place the thing first as "an LFP with manganese added", then ask the manganese fraction and whether it is blended or pure

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>M3P / gen-2 Blade</span><span class="mk-tag blue">ask what the cathode is first</span></div><div class="mk-row between"><span>Phosphate system</span><span class="mk-tag orange">how much Mn · pure or blended</span></div></div>
```

- When reading a promoted energy-density figure, first work out whether the basis is cell level or system (pack) level and what it is measured against, then draw a conclusion

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>A claim of "20% more"</span><span class="mk-line" style="width:40%"></span></div><div class="mk-row"><span>Pin down the basis</span><span class="mk-tag gray">cell or pack · against what · which year</span></div></div>
```

**什么时候不用**

- Don't compare LMFP and ternary energy-density figures head to head — the manganese fraction, the anode system and the integration method all differ, so the numbers are not directly comparable

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Two energy-density figures compared directly</span><span>the bases may be entirely different</span></div><div class="mk-row between"><span class="mk-tag gray">Check first</span><span class="mk-tag gray">denominator basis · date · product stage</span></div></div>
```

- Don't read LMFP as "LFP's replacement" — it fills the mid-range segment, and LFP's own ultra-fast charging and structural innovation keep squeezing its window

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">LMFP replaces LFP</span><span>it fills a gap, it does not replace</span></div><div class="mk-row between"><span class="mk-tag gray">How they relate</span><span class="mk-tag gray">same skeleton · different recipe · competing side by side</span></div></div>
```

### 容易混淆

- vs **LFP**：the same olivine family, the difference being that part of the iron sites are replaced by manganese — capacity barely changes and the voltage plateau is higher. LMFP inherits LFP's thermal stability and low-cost logic, but conducts worse and needs modification, and its cycling long lagged mature LFP; today the two compete side by side rather than one replacing the other.
- vs **Ternary (NCM)**：ternary gets its high energy density from the composition design of nickel, cobalt and manganese, with thermal stability and cost as its weak points; LMFP trades a phosphate skeleton for safety and cost and lifts energy density through the voltage plateau. Blending the two (listed in announcements as "ternary lithium-ion + lithium iron manganese phosphate battery") is precisely a transition that takes the strengths of each — blending is not the same as becoming ternary.
- vs **Sodium-ion**：the two are often lumped together as "new batteries", but the routes differ — LMFP is still a lithium-ion battery that simply has manganese in the cathode, while a sodium-ion battery switches the working ion to Na⁺, a different system with lower energy density but no dependence on lithium as a resource (see [[sodium-ion]]).

### 选择题

A model is promoted as "fitted with an LMFP battery, 20% more energy density than LFP". Which of the following is the safest reading?

- A. LMFP is better than LFP on every count and will soon replace it entirely
- B. The gain comes from the voltage plateau that manganese raises and is a cell/material-level basis — landing it on a pack still depends on integration and the anode, and the product is not necessarily pure LMFP (it may be blended with ternary), so the material name in the announcement should be checked
- C. "LMFP" is just another name for a ternary lithium battery, so high energy density goes without saying

答案: B

解析: Adding manganese changes neither the olivine structure nor the theoretical capacity of about 170 mAh/g; the gain comes from the high-voltage plateau of Mn³⁺/Mn²⁺ at about 4.1 V (versus lithium). "A 10%–20% gain" is a theoretical or corporate basis at cell/material level, with a different denominator from a pack (system) level figure, so the two cannot be compared directly. At product level there may also be blending — CATL itself stresses that M3P "strictly speaking is not LMFP". LMFP fills a gap for LFP rather than replacing it, and it is a different system from ternary altogether.

### 告诉 AI

When explaining LMFP, state three things: it shares LFP's olivine structure and the same theoretical capacity (about 170 mAh/g), and its energy-density gain comes from the voltage plateau that manganese raises (Mn³⁺/Mn²⁺ at about 4.1 V, above Fe³⁺/Fe²⁺ at about 3.4–3.5 V, both versus lithium); quoting "a 10%–20% gain" always requires the cell/material-level basis and the date, and it must not be mixed with pack (system) level figures. CATL's M3P is a product name that the company calls "a ternary in the phosphate system", and its true cathode composition had not been fully disclosed as of September 2026 — keep marketing names and chemical systems apart; when mentioning progress at BYD, Gotion High-tech, Ronbay Technology or EVE Energy, give the date and the source; do not predict which technology route will win, and write "not disclosed" where nothing can be found.

### 接下来学什么

- [[sodium-ion]] —— next stop: a sodium-ion battery that switches the working ion
- [[lfp]] —— look back: its predecessor, LFP

### 来源

- Sina Finance (republishing The Paper, 2024-02-29; M3P reaching a Chery-Huawei joint model, the MIIT batch 374 announcement listing "ternary lithium-ion + lithium iron manganese phosphate battery", theoretical capacity of 170 mAh/g with electrode potentials of 4.1 V/3.4 V, and the theoretical 15%–20% gain basis)：https://finance.sina.com.cn/jjxw/2024-02-29/doc-inaksvcq5388321.shtml
- Securities Times (2023-06-30; CATL saying M3P is "strictly speaking not an LMFP battery" and calling it "a ternary in the phosphate system", Zeng Yuqun's 2022 basis of "cell energy density up 20%", Gotion High-tech launching the L600 Qichen cell in 2023-05, and Dynanonic building 110,000 tonnes per year of capacity)：https://www.stcn.com/article/detail/905816.html
- BYD official news, "BYD launches the second-generation Blade battery and flash-charging technology, leading new energy vehicles into the flash-charging era" (2026-03-05; the official wording "even with flash charging enabled, energy density did not fall but rose: more than 5% above the first generation", with no Wh/kg figure anywhere on the page — measured against an unstated baseline, so it cannot be compared directly with the media-computed 35%–50%): https://www.bydglobal.com/cn/news/2026-03-06/1617162762962
- China Economic Net (republishing Economic Information Daily, 2026-03-12; BYD's second-generation Blade battery with an LMFP composite cathode plus silicon-carbon anode, cell level above 200 Wh/kg and system 190–210 Wh/kg, the gain over the first generation computed on the media basis (35%–50%), with the official basis in the entry above; world LMFP output of 28,500 tonnes in 2025, up 206.5% year on year, forecast at 70,000 tonnes in 2026 (ICC Xinluo))：http://www.ce.cn/cysc/newmain/yc/jsxw/202603/t20260312_2821738.shtml
- Xianji.com ("Battery Pioneer", 2026-05-28; LMFP blended with ternary at 6:4 and 7:3 and the 2026 shift to pure use, SAIC Volkswagen's Tiguan L ePro putting a blend on the road, Gotion's 220 Wh/kg and Ronbay Technology's expectation of pure-use installation in 2026, and conventional LFP energy density of 170–190 Wh/kg, among other industry bases)：https://m.xianjichina.com/special/detail_603863.html
- National Business Daily (reposted by China Economic Net, 2023-07-01; Shengang Securities' guess that M3P is doped with magnesium, zinc and aluminium, Wu Kai's "conductivity is not good enough" and the approach to modification, standard modification methods such as optimising the Mn/Fe ratio, coating with conductive material, bulk ion doping and nanocrystallisation, and M3P's positioning for 700 km-class mid-range models)：http://www.ce.cn/xwzx/gnsz/gdxw/202307/01/t20230701_38612800.shtml
- China Energy News (People's Daily media group, 2022-08-01; CATL first revealing M3P in 2022-02, announcing at the World Power Battery Conference in 2022-07 that it was in mass production, and Shengang Securities' description of the phosphate-system ternary)：http://paper.people.com.cn/zgnyb/html/2022-08/01/content_25932484.htm
- Jiangsu Hengtron Nanotech (company website, 2025-05; the first synthesis at the University of Texas at Austin in 1997, the four stages of LMFP's industrial history, the corporate basis of ranking first in world shipments for two consecutive years in 2023–2024, and EVE Energy launching its LMX lithium manganese iron phosphate system commercial-vehicle battery in 2025-05)：https://www.hengtron.com/newsinfo/8365760.html
- GB/T 31484-2015 *Cycle life requirements and test methods for traction batteries of electric vehicles*: unifies the rate, temperature, cut-off voltage and capacity criterion of the cycle test and sets graded requirements for cycle life (the exact clauses are subject to the standard text)
- GB 38031-2025 *Safety requirements for traction batteries of electric vehicles*: thermal propagation must cause "no fire, no explosion" (mandatory national standard, issued 2025; the exact test conditions and judgement are subject to the standard text)
