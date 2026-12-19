## 055. Efficiency Map

- id: `efficiency-map`
- 分类: `c4`

### 你可能会说

> On the spec sheet there is that colourful contour plot (the efficiency map) — how exactly do you read it, and why do engineers keep staring at it?

### 是什么

An efficiency map is a flat plot built by measuring a motor's efficiency at every "speed × torque" operating point and then joining the results into constant-efficiency contours — peak efficiency is just one point on it; what the map shows is the terrain of efficiency across the whole operating range.

### 详解

- How it is measured: following GB/T 18488.2, the whole speed–torque domain is divided into dozens to hundreds of measurement points on a test bench; each point is run at steady state, the input electrical power and the output mechanical power are measured, efficiency is their ratio, and the results are finally interpolated into contours. The motor-only, controller and system-level maps are measured separately, with the losses attributed to each.
- How to read it: speed on the horizontal axis and torque on the vertical axis, and each closed curve is a constant-efficiency contour. The "plateau" in the middle of the plot is the high-efficiency region, and the highest point of the plateau is the peak efficiency. Efficiency drops off noticeably in the low-speed high-torque area and the high-speed field-weakening area — those two "troughs" are part of the map as well.
- Why it is the core evaluation tool for an e-drive: a car's operating points are scattered across the whole map, and GB/T 18488-2024 assesses the "percentage of the high-efficiency working region (efficiency no lower than 85%) in the total working area" — what is being assessed is an area, not that single highest point.

### 先知道

- PMSM（见 [[pmsm]]）
- reducer（见 [[reducer]]）
- How to read a contour plot

### 别名

efficiency map、efficiency field、MAP plot

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Curve view: a schematic efficiency map with speed on the horizontal axis and torque on the vertical axis — the outer contour is 85%, the inner contour is 90%, a dot marks the peak at the centre, and the high-efficiency region sits at low-to-medium speed and medium-to-high torque."><defs><marker id="mk-055-emap-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-055-emap-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-055-emap-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-055-emap-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-055-emap-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-055-emap-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="60" y1="178" x2="60" y2="44" stroke="var(--text-3)" stroke-width="1.2" marker-end="url(#mk-055-emap-t3)"/><line x1="58" y1="176" x2="364" y2="176" stroke="var(--text-3)" stroke-width="1.2" marker-end="url(#mk-055-emap-t3)"/><ellipse cx="195" cy="112" rx="125" ry="48" fill="var(--brand-light)" fill-opacity="0.35" stroke="var(--brand)" stroke-width="1.4"/><ellipse cx="185" cy="104" rx="62" ry="26" fill="var(--brand)" fill-opacity="0.1" stroke="var(--brand)" stroke-width="1.4"/><circle cx="185" cy="104" r="4" fill="var(--orange)" stroke="none" stroke-width="0"/><text x="52" y="38" text-anchor="end" fill="var(--text-2)">Torque</text><text x="364" y="198" text-anchor="end" fill="var(--text-2)">Speed</text><text x="100" y="136" font-size="12" text-anchor="middle" fill="var(--text-2)">Plateau</text><text x="296" y="40" font-size="12" fill="var(--brand)">85% contour</text><line x1="294" y1="44" x2="283" y2="78" stroke="var(--brand)" stroke-width="1"/><text x="296" y="66" font-size="12" fill="var(--brand)">90% contour</text><line x1="294" y1="70" x2="234" y2="89" stroke="var(--brand)" stroke-width="1"/><text x="196" y="108" font-size="12" fill="var(--orange)">Peak</text><line x1="194" y1="108" x2="189" y2="105" stroke="var(--orange)" stroke-width="1"/></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Curve view: the operating points of one CLTC cycle overlaid on an efficiency map — the outer 85% contour encloses the high-efficiency region; urban operating points cluster densely inside it, while high-speed cruise points fall outside it in the field-weakening region on the right."><defs><marker id="t4-efficiency-map-ax" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="60" y1="178" x2="60" y2="44" stroke="var(--text-3)" stroke-width="1.2" marker-end="url(#t4-efficiency-map-ax)"/><line x1="58" y1="176" x2="364" y2="176" stroke="var(--text-3)" stroke-width="1.2" marker-end="url(#t4-efficiency-map-ax)"/><ellipse cx="175" cy="104" rx="108" ry="42" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><g fill="var(--text-2)"><circle cx="134" cy="131" r="2.2"/><circle cx="172.2" cy="112.8" r="2.2"/><circle cx="150.1" cy="79.8" r="2.2"/><circle cx="165.7" cy="106.3" r="2.2"/><circle cx="177.6" cy="90.4" r="2.2"/><circle cx="164.7" cy="83.4" r="2.2"/><circle cx="139.7" cy="97.8" r="2.2"/><circle cx="234.3" cy="91.7" r="2.2"/><circle cx="174.3" cy="72.8" r="2.2"/><circle cx="227.6" cy="115.4" r="2.2"/><circle cx="183.9" cy="111.6" r="2.2"/><circle cx="148.2" cy="100.7" r="2.2"/><circle cx="250.3" cy="91.8" r="2.2"/><circle cx="175.3" cy="119.8" r="2.2"/><circle cx="224.4" cy="125.7" r="2.2"/><circle cx="131.6" cy="122.7" r="2.2"/><circle cx="221.3" cy="98.9" r="2.2"/><circle cx="145.9" cy="111.5" r="2.2"/><circle cx="208.3" cy="85.5" r="2.2"/><circle cx="169.1" cy="125.7" r="2.2"/><circle cx="217.9" cy="88.9" r="2.2"/><circle cx="116.4" cy="121" r="2.2"/><circle cx="143.7" cy="126.9" r="2.2"/><circle cx="202.7" cy="126.5" r="2.2"/><circle cx="134.9" cy="77.8" r="2.2"/><circle cx="231.7" cy="81.9" r="2.2"/><circle cx="141.3" cy="119.2" r="2.2"/><circle cx="220.3" cy="116.4" r="2.2"/><circle cx="125.6" cy="78.7" r="2.2"/><circle cx="198" cy="103.2" r="2.2"/><circle cx="234.4" cy="125.3" r="2.2"/><circle cx="219" cy="106.9" r="2.2"/><circle cx="151.9" cy="130.2" r="2.2"/><circle cx="187.9" cy="90.7" r="2.2"/><circle cx="98.6" cy="100.9" r="2.2"/><circle cx="218.2" cy="130.7" r="2.2"/><circle cx="173.1" cy="132.5" r="2.2"/><circle cx="184.8" cy="125.7" r="2.2"/><circle cx="105.9" cy="115" r="2.2"/><circle cx="226.3" cy="86.8" r="2.2"/></g><g fill="var(--orange)"><circle cx="322" cy="114" r="2.2"/><circle cx="340.6" cy="129.8" r="2.2"/><circle cx="338.1" cy="140.8" r="2.2"/><circle cx="321.7" cy="143.5" r="2.2"/><circle cx="332.2" cy="131.5" r="2.2"/><circle cx="333.4" cy="117.4" r="2.2"/><circle cx="315.9" cy="121.7" r="2.2"/><circle cx="324.3" cy="127.1" r="2.2"/><circle cx="303.1" cy="130.3" r="2.2"/><circle cx="341" cy="147.3" r="2.2"/><circle cx="325.1" cy="136.4" r="2.2"/><circle cx="315.2" cy="146.2" r="2.2"/></g><line x1="90" y1="64" x2="90" y2="78.1" stroke="var(--text-2)" stroke-width="1"/><line x1="104" y1="154" x2="134" y2="131" stroke="var(--text-2)" stroke-width="1"/><line x1="322" y1="46" x2="322" y2="114" stroke="var(--orange)" stroke-width="1"/><text x="52" y="38" text-anchor="end" fill="var(--text-2)">Torque</text><text x="64" y="58" fill="var(--text-2)">Plateau</text><text x="64" y="168" fill="var(--text-2)">Urban driving</text><text x="394" y="38" text-anchor="end" fill="var(--orange)">High-speed cruise</text><text x="364" y="198" text-anchor="end" fill="var(--text-2)">Speed</text></g></svg>
```

### 一句话

Peak efficiency is just one point on the map, yet a car travels the whole map — judging a motor means looking at the "area" of the high-efficiency region, not the single highest "point".

### 演示注解


Figure note: Curve view — nested efficiency contours ring the high-efficiency plateau, with the peak at the centre (schematic).

Diagram: the constant-efficiency contours are typical shapes (the peak and the position of the high-efficiency region are of common magnitudes), not the measured map of any particular product; a real map is drawn with a colour gradient, simplified here into contours.

Labels dropped from the old figure are recorded here. (1) Axis ticks (0–300 Nm, 0–20000 rpm) are only typical magnitudes rather than what this figure has to say, and are dropped. (2) The seven "typical operating points" are dropped: overlaying CLTC operating points on the map answers "where does the car actually live on the map", which the article body covers; this figure answers only what the efficiency terrain looks like. (3) The old four contours (97% / 95% / 90% / 85%) are reduced to two: 85% is the high-efficiency threshold of GB/T 18488-2024 quoted in the body, and 90% is the other common statistical line mentioned there; no contour above 90% is drawn because the body gives no threshold for it. (4) The old "peak ≈97%" figure is no longer printed (that value appears in the body example); only the word "peak" and the centre dot remain, so that a single point is not mistaken for the conclusion.

How to read it: the closer to the centre, the higher the efficiency; the high-efficiency region is an area, not a point. The low-speed/high-torque and high-speed field-weakening troughs are implied by the blank space outside the outer contour and are not labelled.

Figure note: Curve view — operating-point overlay: urban operating points cluster inside the high-efficiency region; high-speed cruise points fall outside it.

Schematic: the two dot clusters only show the relative position and density of the operating-point regions, not the measured operating points of any particular car; the outer contour is the 85% high-efficiency threshold (GB/T 18488-2024); figures and sources are in the main text (section: Why look at the "share of the high-efficiency region" rather than the peak point).

### 主线位置

当前: 7

标题: Where this term sits in the "E-Drive & Motors" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. E-Drive Assembly —— a whole assembly, not just a motor
2. Motor Hardware —— why PMSM dominates
3. Windings & Cooling —— hairpin and oil cooling: pushing power density up
4. Other Tech Routes —— induction motors and axial flux
5. Controller & Power Devices —— how DC becomes three-phase AC
6. Transmission —— reducing speed, raising torque, down to the wheels
7. Evaluation —— efficiency maps and metrics

### 正文分点

#### How to read this map, and where it comes from

Three steps to read it: first the axes (speed on the horizontal, torque on the vertical; each point is an operating point); then the constant-efficiency contours (efficiency is the same along one curve, and higher towards the centre); and finally the position and the area of the high-efficiency region. A typical shape is this: the high-efficiency "plateau" falls in the mid-low speed and mid-high torque band — exactly the range urban commuting uses most; efficiency drops off noticeably at both ends, low-speed high torque (launch) and high-speed field weakening (top-speed cruise).

It is not drawn, it is measured: on the bench the whole operating range is divided into a grid, each point is run at steady state, the power going in and out is measured, efficiency is calculated, and the points are then interpolated into curves. GB/T 18488.2 specifies this procedure in full, and the motor-only, controller and system-level maps are issued separately — which segment is dragging, the map shows at a glance.

#### Why look at the "share of the high-efficiency region" rather than the peak point

Because energy consumption is a drive-cycle weighted result. The speed–torque combinations a car runs through over a whole year cover only a small patch of the map; only when that patch falls inside the plateau does energy consumption really look good. The national-standard wording follows the same logic: GB/T 18488-2024 requires the system's maximum efficiency at rated voltage to be no lower than 85%, and leaves the percentage of the high-efficiency working region (efficiency no lower than 85%) in the total working area to the product technical documentation — the object being assessed is an area. The China Society of Automotive Engineers' energy-efficiency grading method also gives a unified algorithm that counts grid cells to work out the share.

When reading a marketing figure, two questions have to be added. The first is the threshold: is a "high-efficiency-region share of 88%" counted against the 85% contour or the 90% contour? Different thresholds make the shares incomparable. The second is the object: the high-efficiency region of the motor alone and the system-level high-efficiency region (including controller and reducer) are not the same thing. Unless both questions are settled, the figures cannot be compared with one another.

#### Where the operating points land on the map decides what vehicle energy consumption looks like

Overlaying the operating points of one CLTC cycle onto the map gives a chart of "where this car actually lives" (see the "Operating-point overlay" figure at the top): urban conditions cluster on the plateau, so energy consumption is solid; high-speed cruising is thrown into the field-weakening region on the right, where efficiency falls — the high energy consumption at speed has a direct explanation on the map.

The map also interacts with the gear ratio: the reducer scales the horizontal axis by the gear ratio and maps it to the wheels. With the same motor map, different gear ratios put the vehicle in different regions of the plot — so only "motor map + gear ratio" read together tells the complete vehicle-efficiency story. That is also why the map is the pivotal chart in the main line: the motor's own design (the previous six entries) must in the end all be tested on this map.

#### Two ways the map fails to match reality: symptoms and field criteria

The most common failure is not a broken motor but a "beautiful map, thirsty car". Symptom: the brochure says 97% peak and a high high-efficiency-region share, yet the car's high-speed energy consumption is clearly high. Field criterion: overlay the speed–torque points logged from the vehicle's CAN bus back onto the map — if a large share of the high-speed cruise points fall outside the 85% contour, or the drive-cycle-weighted system efficiency is more than 8 percentage points below the bench peak efficiency (a typical magnitude that varies by model), then the assessment has been using the "whole-map area" while the car actually lives in "one corner of the map". Remedy: compare on drive-cycle-weighted efficiency rather than whole-area share, and fix both the map's test conditions (bus voltage, coolant temperature) and the ≥85% system maximum-efficiency threshold in the technical agreement — the latter is the GB/T 18488-2024 "Drive motor systems for electric vehicles" requirement, and without the former the two maps are simply not comparable.

The second is efficiency collapse at the boundary. Symptom: the cold-bench map passes, but under hot conditions or low voltage the power is limited and energy consumption rises. Criterion: with coolant at 65 °C and the bus voltage at its minimum operating value, the efficiency at the same operating point is more than 2–3 percentage points below the 25 °C rated-voltage map (an engineering-experience magnitude, not a standard limit), or the system maximum efficiency drops below 85%. Remedy: require hot and low-voltage maps from the supplier, and design thermal management around continuous power rather than peak power; otherwise the bench map and the real car will never line up.

### 使用场景

**什么时候用**

- When you see a "high-efficiency-region share of XX%", ask about the threshold and the object first

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag orange">Share 88%</span><span class="mk-tag gray">Which line?</span></div><div class="mk-row between"><span>Threshold</span><span class="mk-tag blue">≥85% / ≥90% not comparable</span></div><div class="mk-row between"><span>Object</span><span class="mk-tag gray">Motor only / System level</span></div></div>
```

- Use where the CLTC operating points land to predict real energy consumption

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag green">Urban conditions</span><span>land on the high-efficiency plateau</span></div><div class="mk-row between"><span class="mk-tag orange">High-speed cruise</span><span>enters the field-weakening trough</span></div></div>
```

**什么时候不用**

- Using peak efficiency as the vehicle's efficiency performance

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Peak 97%</span><span>a single operating point</span></div><div class="mk-row between"><span class="mk-tag gray">Vehicle consumption</span><span class="mk-tag gray">weighted across all points</span></div></div>
```

- Comparing high-efficiency-region shares at different thresholds directly

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">A: 88% (≥85%)</span><span class="mk-tag gray">threshold 85%</span></div><div class="mk-row between"><span class="mk-tag red">B: 80% (≥90%)</span><span class="mk-tag gray">threshold 90%</span></div><div class="mk-alert">⚠ different thresholds, shares not comparable</div></div>
```

### 容易混淆

- vs **Peak Efficiency**：one is the highest point on the map, the other is the terrain of the whole map. A good-looking peak efficiency does not mean high efficiency at common operating points.
- vs **Engine Universal Characteristic Map**：an isomorphic concept (in its ICE form it is the BSFC map). The difference is in magnitude: an ICE's high-efficiency region is roughly 25%–40% and very narrow, while a motor's is 85%–97% and far wider — which is the root reason EVs dare to use a single-speed reducer while ICE cars must have multiple gears.
- vs **Drive-Cycle Weighted Efficiency**：the map is a chart, whereas drive-cycle weighted efficiency is a single number obtained by weighting the efficiency of each point on the map according to the drive-cycle distribution. The former is the terrain, the latter the average daylight of the house you are going to live in.

### 选择题

Comparing two motors on the same basis: A has a peak efficiency of 97.5% and a high-efficiency-region share of 82%; B has a peak efficiency of 96.8% and a high-efficiency-region share of 90%. For a car used mainly for urban commuting, which one will most likely give the better energy consumption?

- A. A — its peak efficiency is higher
- B. B — its common operating points will most likely fall more often inside its larger high-efficiency region
- C. Impossible to tell, because efficiency can never be measured accurately

答案: B

解析: Peak efficiency is the figure for a single operating point, whereas an urban commuter car's operating points are scattered across the mid-low speed and mid-low torque region — B, with a high-efficiency-region share 8 percentage points higher, has a better chance of covering those common points. C is wrong because it denies measurement itself: the map is measured point by point on the bench by a standard method, and once the basis is aligned the figures are comparable.

### 告诉 AI

Look up the efficiency information of a given car's drive motor: peak efficiency; the high-efficiency-region share and the threshold it is counted against (≥85% or ≥90%); whether the object is the motor alone or the system level; CLTC cycle efficiency or real-world energy-consumption feedback — with source and publication date noted for each item. Write "not disclosed" for anything that cannot be found, and do not let peak efficiency stand in for the high-efficiency-region share.

### 接下来学什么

- [[motor-evaluation]] —— next stop: put efficiency back into the full set of evaluation metrics and see how they constrain one another
- [[reducer]] —— back to the previous stop: how the gear ratio maps this chart onto the wheels

### 来源

- GB/T 18488-2024 "Drive motor systems for electric vehicles", official full text — maximum efficiency no lower than 85%, the high-efficiency working region share, and peak duration (10 s for M1/N1 categories) (National Standards Full-Text Public Service System)：https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=357BEAB88E0A32A0375FE08E07DA5648
- "Energy efficiency grades and test methods for drive motor systems and e-drive assemblies of electric vehicles", draft for approval — the 85% contour and the grid method for calculating the high-efficiency-region area share (China Society of Automotive Engineers)：http://img.sae-china.org/web/2020/06/%E3%80%8A%E7%94%B5%E5%8A%A8%E6%B1%BD%E8%BD%A6%E7%94%A8%E9%A9%B1%E5%8A%A8%E7%94%B5%E6%9C%BA%E7%B3%BB%E7%BB%9F%E5%8F%8A%E7%94%B5%E9%A9%B1%E5%8A%A8%E6%80%BB%E6%88%90%E8%83%BD%E6%95%88%E7%AD%89%E7%BA%A7%E5%92%8C%E8%AF%95%E9%AA%8C%E6%96%B9%E6%B3%95%E3%80%8B%E2%80%94%E2%80%94%E6%8A%A5%E6%89%B9%E7%A8%BF.pdf
- Interpretation of the bench test method for the efficiency map and the counting basis for the high-efficiency working region (GB/T 18488.2 high-efficiency-region test; technical article on the Infineon developer community)：https://community.infineon.com/t5/%E5%8D%9A%E5%AE%A2/%E7%BB%AD%E8%88%AA%E9%97%AE%E9%A2%98%E6%88%90%E5%BF%83%E5%A4%B4%E5%88%BA-%E7%94%B5%E5%8A%A8%E6%B1%BD%E8%BD%A6%E7%9A%84%E5%8A%A8%E5%8A%9B%E6%80%BB%E6%88%90%E6%95%88%E7%8E%87%E6%9C%89%E5%95%A5%E7%8C%AB%E8%85%BB/ba-p/543766
- Interpretation of motor map shapes: position of the high-efficiency region, low-speed and high-speed efficiency troughs, and the effect of voltage on the power curve (China Quality News, 2026-06-24)：https://www.cqn.com.cn/auto/content/2026-06/24/content_9162182.htm
- On the relationship between the efficiency map and everyday driving consumption: the urban plateau and the high-speed trough (industry explainer compilation)：http://www.xxmr.cn/news/133328