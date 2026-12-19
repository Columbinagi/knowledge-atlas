## 726. Magnet Measurement and Sorting

- id: `magnet-measurement-sorting`
- 主题: `t7`

### 你可能会说

> Magnets from the same batch still give an unbalanced back-EMF after assembly — do magnets need to be picked one by one?

### 是什么
Magnets ship sorted by magnetic performance: demagnetization curves sampled, flux/magnetic moment measured piecewise or per part, and assembly pairs magnets within one Br (remanence) tier — compressing individual variation into the design tolerance. Sorting granularity is a precision-versus-cost compromise. The point of sorting is not "picking the good ones" but cutting individual variation into manageable bands.

### 别名
Magnet sorting、Matched magnet selection、Magnetic performance inspection、Br sorting

### 正文分点
#### Three kinds of measurement: slow probes the material, fast probes the piece
- Demagnetization curve (Br, Hcb, HcJ, (BH)max): a closed-circuit measurement — the sample is first fully magnetized, then a reverse field is applied point by point; one run takes tens of minutes, so it is sampled, with cut samples where needed.
- Open-circuit flux Φ or magnetic moment m: a Helmholtz coil with a fluxmeter, or a moment meter — seconds per piece, so 100 % inspection is possible; it measures "how much flux this piece can contribute", and that depends on volume, alignment and magnetizing state alike.
- Dimensions and plating: caliper/micrometer and plating thickness gauge, fast per piece; magnet thickness tolerance feeds straight into the air gap and into the flux — it is not a cosmetic item.
Fix the units first: Br in T (or mT), HcJ in kA/m, (BH)max in kJ/m³, flux in the mWb range. Mixing units is the most common source of sorting disputes.

#### Where the basis comes from: closed circuit versus open circuit
A closed circuit (permeameter or electromagnet) measures Br and HcJ in the grade sense, close to the sample basis of GB/T 3217-2013 Methods of measurement of magnetic properties of permanent magnet (hard magnetic) materials; open-circuit flux measures "how much flux linkage this piece can contribute once inside the motor". The two are not the same quantity and not simply proportional: within one grade, a 1 % Br difference between batches can mean more than 1 % in flux.
So the supplier's tier and the plant's tier must state which basis they use. If the technical agreement says "sorted by open-circuit flux", you cannot map it one-to-one onto the supplier's Br tiers — this is the step where incoming inspection most often goes wrong.

#### The three levels of sorting
1. Grade tier (Br tier): GB/T 13560-2017 divides grades by (BH)max, and Br is still a band inside one grade (the N42 grade has Br around 1.29–1.35 T; check the grade table in the standard for the exact values); suppliers often sub-divide by Br inside the grade.
2. Flux tier: the plant bins incoming magnets into A/B/C boxes by total flux, with a tier width commonly 1 %–2 % (typical in-house practice, product-dependent); flux can be measured per piece and maps directly to back-EMF, so it is the workhorse basis.
3. Adjacent-position pairing difference: the upper limit on the flux difference between circumferentially adjacent magnet positions of one motor, usually half the tier width or less — this is the tolerance that back-EMF balance actually consumes, and the two levels above exist to serve it.
Design it backwards: derive the adjacent-position flux-difference limit from the back-EMF imbalance target, then set the tier width and the number of tiers. More tiers cost more in stock and changeover management; fewer tiers raise the risk of mixed tiers.

#### Dimensions and plating are on the same gate
GB/T 13560-2017 sets graded requirements on magnet dimensional tolerances (check the grade and dimension tables for the values). The plant watches three things: thickness tolerance (enters both the air gap and the flux), flatness and chipped corners (bonding area), plating thickness and adhesion (corrosion resistance and insulation). NdFeB plating commonly sits in the 10–20 μm range (typical value, varies with plating type and supplier): too thin and it rusts first, too thick and it eats the dimension chain.
A chipped corner beyond a set fraction of the bonding area is scrapped (fraction per the product specification); blistering, darkening and pinholes in the plating are judged lot by lot under the sampling plan — never sentence a whole lot from one bright spot.

#### The measuring system must qualify first
Sorting presumes a stable measuring system, otherwise you get "phantom sorting": the records say same tier and the assembled motor is still unbalanced. Three common drift sources:
- Temperature: measurement is usually done at 23±2 ℃ with coil and magnet at the same temperature; magnets just carried in from outside have surface and core at different temperatures and read low.
- Coil constant and positioning: the Helmholtz coil constant drifts with coil ageing and rewiring; a magnet off-centre in the fixture makes the flux reading position-dependent — re-qualify with a reference sample at every changeover.
- Magnetized surroundings: a fixture that has seen magnets, or several magnets stacked and attracting each other, contaminates the reading; demagnetize the fixture and keep pieces single.
Criterion: measure the same piece 5 times in a row; a range wider than one third of the tier width means the measuring system is unusable (typical in-house rule) — fix the measurement before discussing sorting.

#### Sampling and lot sentencing
- Incoming sampling follows GB/T 2828.1-2012 Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection, choosing the inspection level and the AQL; the standard supplies the sampling framework, the specific AQL values go into the technical agreement — the standard itself gives no magnet-specific numbers.
- A common lot-failure criterion: the sampled mean total flux is more than 5 % below the reference sample (typical in-house criterion), or the cosmetic defect rate exceeds the AQL — the disposition is one of three: whole-lot re-magnetizing, downgrading, or return.
- 100 % inspection is reserved for high-consistency or high-value products; the normal pattern is "sample by tier + pair before assembly".

#### Failure modes and on-site criteria
- Mixed tiers: the flux difference between adjacent positions of one motor exceeds the pairing limit, giving three-phase back-EMF imbalance and larger torque ripple and noise (see [[torque-ripple|Torque Ripple]]); the criterion is flux records that do not line up, or the difference reproducing on re-measurement.
- Phantom sorting: the sorting data look good but the motor is still unbalanced — check the measuring system first (temperature, positioning, magnetized fixtures), do not suspect the magnets first.
- Low lot flux: the lot mean is more than 5 % below the reference sample, so back-EMF is low overall and the current for the same torque is higher; the disposition is re-magnetizing or downgrading.
- Chipped corners and plating defects: insufficient bonding area lets the magnet come loose or even fly out, or corrosion blistering; the criteria are the chipped-area fraction and plating adhesion (cross-cut, salt spray per the technical agreement).
- Out-of-tolerance dimensions: too thick and it pushes into the air gap, too thin and the flux is short; the criterion is sampled dimensions outside the GB/T 13560-2017 tolerance band.

#### Line sequence: where sorting sits
Incoming → sampling (flux / appearance / dimensions) → sorting and labelling (A/B/C) → binning into stores → kitting per motor (same tier per motor, batch recorded) → assembly → magnetizing → end-of-line back-EMF test.
Tier labels and kitting records must trace back to the batch: when a problem appears, locking the same-tier stock by batch is far cheaper than tearing down motors one by one.

#### How to use the standard clauses
- GB/T 3217-2013 Methods of measurement of magnetic properties of permanent magnet (hard magnetic) materials: how Br, HcJ, (BH)max and open-circuit flux are measured (fully magnetize before measuring) — the methodological basis for sorting data.
- GB/T 13560-2017 Sintered neodymium-iron-boron permanent magnet materials: grade division, magnetic properties and dimensional tolerances — the basis for grade tiers and dimensional criteria.
- GB/T 2828.1-2012 Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by AQL for lot-by-lot inspection: the "how many to sample, how to sentence" framework.
- GB/T 13888-2009 Methods of measuring the coercivity of magnetic materials in an open magnetic circuit (IEC 60404-7:1982): open-circuit HcJ only, not a general magnetizing or flux method — do not misquote it as a "magnetizing standard".
- Sorting granularity and the adjacent-position flux-difference limit have no unified national standard; each maker sets them against the motor model and design tolerance (no public clause found).

#### Common variants (typology)
| Sorting basis | What is measured | Speed | Strength | Limit |
|---|---|---|---|---|
| Br tier (closed-circuit demag curve) | Br, HcJ, (BH)max | slow, sampled | consistent with the grade basis, judges the material | not per piece, cannot represent one piece's contribution |
| Flux tier (Helmholtz coil) | open-circuit total flux Φ | fast, 100 % possible | maps directly to back-EMF | affected by volume, alignment, magnetizing state |
| Moment tier (moment meter) | magnetic moment m | fast | independent of volume, closer to the material | needs volume to convert to Br |
| Surface-flux tier (Hall probe) | surface flux density | fastest, in-line | immediate on-line verdict | surface only, strongly dependent on probe distance |
| No sorting | relies on incoming consistency plus a wide design tolerance | — | saves stock and management cost | high risk of back-EMF imbalance |

Boundary: This card covers only the three magnet measurement bases, sorting and pairing rules, and incoming inspection and lot sentencing. The physics of Br/Hc belongs to [[remanence-and-coercivity|Remanence and Coercivity]], folding temperature coefficients into the hot operating point to [[temperature-effects-on-magnets|Temperature Effects on Magnets]], the post-magnetizing motor-level gate to [[magnet-inspection-after-magnetizing|Magnet Inspection After Magnetizing]], motor-level back-EMF testing to [[back-emf-test|Back-EMF Test]], and magnet retention and assembly to [[magnet-retention-methods|Magnet Retention Methods]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow chart of magnet sorting and pairing: the left box is the flux test, three arrows fan out to tier boxes A, B and C (tier B emphasised as the selected one), and one more arrow runs from tier B to the four-pole rotor icon at right, meaning one tier goes into one motor." width="100%" xmlns="http://www.w3.org/2000/svg">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="16" y="96" width="80" height="48" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="24" y="124" fill="var(--text)">Flux test</text>
    <rect x="140" y="40" width="88" height="34" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="140" y="94" width="88" height="34" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2.4"/>
    <rect x="140" y="148" width="88" height="34" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <text x="150" y="64" fill="var(--text)">Tier A</text>
    <text x="150" y="118" fill="var(--text)">Tier B</text>
    <text x="150" y="172" fill="var(--text)">Tier C</text>
    <line x1="96" y1="112" x2="135.6" y2="62.5" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M140 57 L138.4 64.7 L132.8 60.2 Z" fill="var(--brand)"/>
    <line x1="96" y1="120" x2="133.1" y2="112.4" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M140 111 L133.9 115.9 L132.4 108.9 Z" fill="var(--brand)"/>
    <line x1="96" y1="128" x2="134.6" y2="160.5" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M140 165 L132.3 163.3 L137 157.7 Z" fill="var(--brand)"/>
    <line x1="228" y1="111" x2="285" y2="111" stroke="var(--gray-4)" stroke-width="1.8"/><path d="M292 111 L285 114.6 L285 107.4 Z" fill="var(--brand)"/>
    <text x="230" y="98" font-size="12" fill="var(--text-2)">Pairing</text>
    <circle cx="330" cy="111" r="36" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2.2"/>
    <circle cx="330" cy="111" r="9" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="324" y="75" width="12" height="8" fill="var(--brand)"/>
    <rect x="324" y="139" width="12" height="8" fill="var(--brand)"/>
    <rect x="294" y="105" width="8" height="12" fill="var(--brand)"/>
    <rect x="358" y="105" width="8" height="12" fill="var(--brand)"/>
    <text x="200" y="212" font-size="12" text-anchor="middle" fill="var(--text-3)">Flow: flux test → bin by tier → one tier per rotor</text>
  </g>
</svg>
```

### 一句话

Magnets are binned by flux; one motor gets magnets from a single tier.

### 使用场景
**什么时候用**
- Setting sorting granularity when writing magnet purchase and incoming-inspection specs
- Chasing EMF imbalance by checking adjacent-position flux differences
- Pricing magnets: finer tiers cost more, tolerance decides granularity

**什么时候不用**
- The physics of Br/Hc — see [[remanence-and-coercivity|Remanence and Coercivity]]
- The post-magnetizing final judgment — see [[magnet-inspection-after-magnetizing|Magnet Inspection After Magnetizing]]
- Retention and assembly — see [[magnet-retention-methods|Magnet Retention Methods]]

### 主线位置
当前: 4
标题: Learn the design
说明: Sorting is the compromise between design tolerance and line cost: tolerance on the drawing, pairing on the line

1. Fix the tolerance —— design sets the adjacent-position flux-difference limit
2. Fix the tier count —— agreed with the supplier's granularity
3. Sample on arrival —— flux + appearance, intercepted before assembly
4. Pair at assembly —— one tier per motor, records traceable

### 容易混淆
- vs **Demag-curve sampling**：curves are slow sampled probes of "material nature"; flux is a fast per-piece check of "this piece's contribution" — complementary, not interchangeable.
- vs **Post-magnetizing inspection**：incoming inspection tests initial performance (before magnetizing or as supplied); the post-magnetizing gate judges the finished magnetizing result — two time points, two gates.
- vs **Temperature compensation**：sorting happens at room temperature; hot operating points need temperature coefficients applied separately — sort values are not operating-point values.

### 选择题
A motor shows three-phase EMF imbalance; investigation finds the flux difference between two same-phase magnet positions clearly large. The most direct improvement?
- A. Raise winding turns
- B. Tighten magnet sorting granularity and pair same-tier magnets
- C. Use a bigger frame
- D. Thicken the plating
答案: B
解析: A large position-to-position flux difference is the direct cause of EMF imbalance; tighter sorting and same-tier pairing compress that difference directly. Turns, frame and plating do not target position consistency.

### 接下来学什么
- [[magnet-inspection-after-magnetizing]] —— the post-magnetizing gate complements this incoming inspection
- [[temperature-effects-on-magnets]] —— converting room-temperature sort values to hot operating points

### 来源

- GB/T 3217-2013 Methods of measurement of magnetic properties of permanent magnet (hard magnetic) materials, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2013 (Br, Hc, maximum energy product and open-circuit flux measurement).
- GB/T 13560-2017 Sintered neodymium-iron-boron permanent magnet materials, same authorities, 2017 (grade designations, dimensional tolerances and magnetic requirements); sorting granularity and the adjacent-position flux-difference limit are set per maker and per motor model against the design tolerance and are not unified in public standards (no public clause found).
- GB/T 2828.1-2012 Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2012 (inspection level and AQL framework for incoming sampling).
- GB/T 13888-2009 Methods of measuring the coercivity of magnetic materials in an open magnetic circuit (IEC 60404-7:1982), same authorities, 2009 (open-circuit HcJ measurement only; does not cover magnetizing parameters).
