## 724. Derating Design

- id: `derating-design`
- 主题: `t7`

### 你可能会说

> The part is rated 100V — why run it at 60V? Margin buys lifetime

### 是什么

Derating design (operating devices well below their rated limits — voltage, current, temperature and power margin management) is reliability's "lifetime buyer". It exists because failure-mechanism rates grow exponentially with stress (aging accelerates near limits); derating directly slows the aging rate, trading "understressed use" for "long-term reliability".

It is not a fixed ratio table but an accounting method: find each device's stress dimensions and worst case, set margins by device class and failure consequence, then check execution item by item — where the margin comes from, whom it protects and how much should be left all need a stated basis.

### 别名
Derating、Margin design、Stress margin、Under-stressing、Derating criteria

### 正文分点
#### Principle
The physical basis (see [[chip-failure-mechanisms]]): most mechanisms (electromigration, TDDB, hot carriers) rate exponentially with stress — a 20 percent stress cut may multiply lifetime several-fold. Derating's dimensions: voltage (working voltage at a fraction of rating), current (current-density limits), junction temperature (far below Tj max — every 10°C down markedly extends life), power. Derating guides (industry-accepted derating standards, name reference) give recommended ratios per device class. Derating ties to FMEA: high-severity devices take stricter derating (see [[fmea-fta]]).

The exponential relation comes from energy barriers: aging is atoms or defects crossing a barrier, temperature sets the crossing probability, and so the temperature term follows Arrhenius — in practice, "every 10 K up roughly halves life" (activation energy on the order of 0.7 eV, typical magnitude, varies with mechanism and material). Voltage-driven mechanisms follow an inverse power law, with exponents commonly around 2 to 5; electromigration lifetime falls with current density at a power of about 2; thermal cycling follows Coffin-Manson, with solder-joint exponents often near 2. The common thread is nonlinearity: the closer stress sits to the limit, the faster the rate climbs, so only small derating buys large life.

The second basis is stress-strength interference: device strength degrades with aging, working stress comes from the mission-profile distribution, and failure begins when the two distributions begin to overlap; derating pushes the working-stress distribution left and slows strength degradation, so the overlap is pushed out. The harsher the profile (high temperature, high humidity, frequent thermal cycling), the further right the stress distribution and the stricter the derating (see [[mission-profile]]). The usual dimensions are voltage, current, junction temperature and power; capacitors look at ripple, MOSFETs at switching spikes, connectors at contact temperature rise — the dimension follows the dominant mechanism.

#### What it does
Exponential life extension (same device, longer life), direct failure-rate reduction (stress away from thresholds), and buffering of transients and spread (margin between rating and working absorbing variation).

Broken down, the four things it buys each have a source: life — moving the working point from ninety percent of rating to seventy percent, with the multiple set by the curve itself; failure rate — stress away from the threshold, so an incidental overstress needs a larger excursion to trigger; buffering — bus fluctuation, load steps and batch spread are absorbed in the margin; and food for drift — capacitance loss, ESR rise, reference drift and airflow decline all happen at end of life, so the margin must be accounted at EOL. For functional safety, derating lowers the failure rate itself while safety mechanisms handle detection and response — complementary, not substitutes (see [[asil-functional-safety]]); for FMEA, the heavier the consequence and the harder the detection, the stricter the derating (see [[fmea-fta]]).

#### Key metrics or failure modes
Four anchors: derating ratios (per-stress margins — by device class and safety level), worst-case accounting (minimum margin including transients and tolerance stacking), derating consistency (uniform execution across a design), and the performance balance (over-derating's size/cost price). Typical failure scene: "a device used at 90 percent of rating with far-shorter life than expected" — near-limit stress keeps aging rates high; "a derating table exists but nobody executes it" is a process failure, not technical.

The criterion is more than a single margin percentage: the ratio must match device class and failure consequence (the same 20 percent is loose for a resistor and may not be enough for a tantalum capacitor); the worst case must cover input maximum, load minimum, temperature maximum, transient peaks and EOL drift; consistency means one accounting convention per platform and device class; balance is about marginal return. Two criteria are often missed: transients — switching ringing, load dump and short-circuit-protection peaks must also stay inside the derating line (see [[automotive-transients]]); and EOL — account at the aged working point, because BOL-only accounting is exactly the gap behind "passes on the bench, fails after a few years in the vehicle".

#### When not to use it
Derating is not "the lower the better" — over-derating pushes device selection up (bigger, costlier); ratios follow failure mechanisms and safety classes, not fear.

Over-derating has a second-order backfire: swap in a bigger MOSFET and on-resistance falls, but input capacitance and gate charge rise, so switching and drive losses climb and junction temperature can end up higher at light load and high frequency; pick a higher-voltage capacitor and capacitance density drops, volume and routing length grow, and parasitics bite back at EMC; bigger resistors and inductors drag package, weight and solder-joint stress along with them. Nor does it replace wrong selection, insufficient thermal design, EMC defects or crude tolerance design — derating can only buy time within what the device can do.

#### Derating practice by device class
Semiconductors watch three dimensions — voltage, current and junction temperature: voltage is computed on the peak including switching ringing and bus fluctuation, not average voltage against the rating; current is computed separately for continuous current at worst-case junction temperature and for short-term overload; for junction temperature the common practice is to leave a further margin below Tj max, on the order of twenty to thirty Kelvin (illustrative, derating tables differ). Power modules also look at junction-temperature swing and thermal-cycle count, where the dominant mechanism is die-attach and bond-wire fatigue, not steady-state temperature.

Capacitors split by type: MLCCs show the DC-bias effect — the closer the working voltage to the rating, the more capacitance falls (illustrative, varies widely with dielectric and size) — so voltage derating also protects capacitance; electrolytic capacitors' life is sensitive to core temperature, with "every 10 K down roughly doubles life" as a rule of thumb (valid within the vendor's rated temperature range, illustrative), and ripple current is derated separately against self-heating; tantalum capacitors are sensitive to voltage and surge, and industry conventions are stricter. Resistors are accounted on power-temperature derating curves, with pulse power separately; inductors watch both saturation current and temperature-rise current; connectors follow current-temperature-rise derating curves, and adjacent loaded pins drop another step.

#### How to compute the worst case
First, input and tolerance stacking: voltage maximum, ripple peak, feedback and reference error, and sampling deviation stack in the most adverse direction — each term taken at the end that raises stress, not typical values added together; at minimum input and maximum load, the control loop may push duty to its limit. Second, temperature stacking: ambient maximum plus self-heating (power × thermal resistance), neighboring-device heat and case temperature rise; datasheet thermal resistance is measured under specific board and copper conditions, so the actual layout needs correction, and critical devices are checked by measurement or thermal simulation (see [[power-thermal-design]]); at end of life add airflow decline, thermal-interface dry-out and duct dust.

Third, both ends of the timeline: compute BOL and EOL separately and take the stricter one; aging lowers capacitance, raises ESR, drifts references and raises on-resistance, so power dissipation and temperature rise at the same working point are higher at EOL — hence the derated working point should be stated as the EOL working point. Fourth, transients and fault conditions: load dump, inductive-load turn-off, current before short-circuit protection acts, cold crank, and the overshoot after load shedding — peaks are often an order of magnitude above steady state, and steady-state-only accounting is the high-frequency cause of "passes on the bench, fails in the vehicle" (see [[automotive-transients]]).

#### Implementation and review
Derating must land as a checkable checklist: a table of device class by stress dimension, each row stating the stress item, computed value, rated value, derating limit, margin, basis and worst-case note; the checklist is versioned together with the device list and updated after design changes, otherwise a beautiful table is just a sheet of paper at review.

Review in four steps: check the device list for omissions, verify the worst case item by item (including transients and EOL), confirm tightened derating for high-severity FMEA items, and check that the accounting method and convention are uniform; the output is a problem list and a closed loop of dispositions, not signatures. Four process diseases are common: table filled in after selection, typical values taken as worst case, steady state only, and a table nobody executes; the discipline is to derate before selection — if margin is short, change the device or the design, not the table.

#### Boundary statement
This card covers derating principles, dimensions, worst-case accounting and implementation review: stress-strength relations, per-device-class conventions, BOL and EOL accounting, and the balance against performance cost. Failure mechanisms themselves belong to [[chip-failure-mechanisms]], the mission profile to [[mission-profile]], junction temperature and thermal accounting to [[power-thermal-design]], FMEA and fault trees to [[fmea-fta]], the reliability framework to [[reliability-overview]], testing and screening to [[reliability-testing]], and transient disturbances to [[automotive-transients]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Stress versus lifetime: aging rates grow exponentially near limits; derating (working points away from limits) directly slows aging — the working point marked away from the cliff, with worst-case accounting and derating-table execution annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Derating: buying lifetime with margin</text>
  <line x1="50" y1="170" x2="370" y2="170" stroke="var(--gray-4)"/>
  <line x1="50" y1="170" x2="50" y2="60" stroke="var(--gray-4)"/>
  <path d="M 70 80 q 100 30 140 40 q 80 22 100 44" fill="none" stroke="var(--brand)" stroke-width="2.5"/>
  <text x="44" y="56" font-size="12" fill="var(--text-2)">lifetime</text>
  <text x="310" y="188" font-size="12" fill="var(--text-2)">stress →</text>
  <circle cx="130" cy="96" r="6" fill="var(--brand)"/>
  <text x="130" y="84" font-size="12" fill="var(--text-2)" text-anchor="middle">derated point</text>
  <circle cx="300" cy="156" r="6" fill="var(--orange)"/>
  <text x="300" y="144" font-size="12" fill="var(--text-2)" text-anchor="middle">near limit = life cliffs</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="196" width="170" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="184.8" y="222" text-anchor="middle">four anchors: ratio · worst case · consistency · balance</text>
    <rect x="214" y="196" width="160" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="287.8" y="208" text-anchor="middle">ratios follow mechanisms, not fear</text>
  </g>
</svg>
```

### 一句话
Derating buys exponential lifetime with "stress away from limits" — a steep stress-life curve means small derating buys large life; ratios follow mechanisms and safety classes, not fear.

### 使用场景
**什么时候用**
- Stress-margin design after device selection (voltage/current/junction)
- Stricter derating for high-safety devices
- Derating audits in design reviews
- Item-by-item derating accounting and archiving for the device list
- Margin checks for the worst case including transients and EOL drift
- Landing the derating table and re-checking after changes

**什么时候不用**
- Over-derating driving selection up — size/cost price
- Fear substituting for derating standards — ratios need basis
- Using derating to hide insufficient thermal design — fix the thermal path first
- Using derating to replace correcting a selection mistake — change the device if margin is short
- Using derating to replace screening — screening catches manufacturing defects
- One uniform ratio for every device — ratios follow mechanisms

### 主线位置
当前: 5
标题: EMC and reliability chain: disturbance to quality loop
说明: Derating is the reliability-loop stage's lifetime means

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **Derating versus selection**：selection sets "the device's capability ceiling"; derating sets "how much capability to use" — two steps, derating after selection.
- vs **Derating versus functional safety**：safety demands "mechanism coverage" (see [[asil-functional-safety]]); derating "reduces the failure rate itself" — mechanisms detect, derating prevents.
- vs **Rated value versus derated value**：rating is the "vendor-guaranteed limit"; the derated value is the "design-permitted working point" — the gap is the lifetime margin.
- vs **Derating versus screening**：screening uses stress to excite and reject existing manufacturing defects, while derating uses margin to slow the degradation of good devices — one sorts out the bad, the other protects the good.

### 选择题
A device rated at 125°C junction runs with "worst-case steady junction at 105°C"; review finds transients pushing instantaneous junction to 122°C. The soundest handling?
- A. Accept — still below the 125°C rating
- B. Check the derating standard's transient requirement (transients also carry derating ceilings) — strengthen cooling or adjust design as needed to bring the worst case including transients back inside the derating line
- C. Fit a bigger fan
- D. Ignore transients, steady state only
答案: B
解析: Derating targets the "worst case including transients" — instantaneous 122°C is near the limit with sharply faster aging; "steady OK, transient at the ceiling" is the classic derating audit gap, and transients must fit inside the line too.

### 接下来学什么
- [[chip-failure-mechanisms]] —— the mechanism list derating suppresses
- [[mission-profile]] —— the profile source of worst cases
- [[power-thermal-design]] —— the junction-temperature accounting method

### 来源
- Device derating guides (name reference)
- Reliability design review standards (name reference)
