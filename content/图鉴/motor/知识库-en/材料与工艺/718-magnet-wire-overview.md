## 718. Magnet Wire

- id: `magnet-wire-overview`
- 主题: `t7`

### 你可能会说

> How many volts can that enamel film on winding wire take? When the slot fill is tight, is choosing thin film really wise?

### 是什么
Magnet wire is copper conductor with an insulating enamel film — the blood of the winding: the film provides turn-to-turn insulation, film builds grade 1/2/3 trade slot fill against reliability, and the thermal class (B/F/H classes) sets the winding's temperature ceiling. Its reason is simple: turn-to-turn voltage is low, but a winding stacks hundreds of turns in series and the film is the only thing standing between turn and turn.

### 别名
Winding wire、Enamelled wire、Enamel copper wire、Insulated copper wire

### 正文分点
#### What the film does
Turn-to-turn voltage is only a few volts per turn, yet a winding stacks hundreds of turns in series, and a single film defect is where a turn short begins — bare copper wound into a coil is every turn shorted, and it burns on the first energization. The film must also survive abrasion (winding tension, guide and slot-edge rubbing), solvents (impregnation varnish must not swell it) and heat (no aging at long-term temperature) — turn insulation is the winding's first line of defense and the one layer with no redundancy.

#### Key values: film thickness, breakdown voltage, thermal class (L3)
Film thickness is measured as finished diameter minus conductor diameter, and GB/T 6109.1-2025 (Enamelled round winding wire — Part 1: General requirements) classes it in three grades: grade 1 thin, grade 2 thick, grade 3 extra-heavy, with designations -1/-2/-3 (self-bonding -1B/-2B). For the same copper, grade 1 gives the smallest diameter and best slot fill, grade 3 the thickest and most abrasion-resistant film.
Absolute figures scale with wire size: for a 0.050 mm wire, product-standard tables list a minimum film thickness of 0.005 mm (5 μm), a finished diameter of 0.055–0.058 mm and a minimum breakdown voltage of 250 V; a 0.025 mm wire lists 0.003 mm and 200 V. Limits rise with diameter — use the table of the actual product standard, never borrow across sizes.
Thermal class is the second axis: 130/155/180/200/220/240 classes map to different film systems; the 180 class polyester-imide wire is defined as a minimum temperature index of 180 with a heat-shock temperature of at least 200 °C (GB/T 6109.5-2008). The Celsius figure behind a temperature index is not a recommended service temperature; what the winding can actually run is set by the whole insulation system. Thermal classification and its notation follow GB/T 11021-2014; the system class is covered by [[insulation-class|Insulation Class and Thermal Margin]].
Electrical properties are tested per GB/T 4074.5-2024 (Test methods of winding wires — Part 5: Electrical properties): method 13 breakdown voltage, method 14 continuity of insulation and method 23 pinhole test — these three are the core of incoming inspection.

#### Process window: winding, impregnation, baking
Winding is where film damage happens first: excessive tension thins the film, guide nozzles and slot burrs scrape it, and the sharpest stress sits at reversing and end-turn bends. Stator slot burrs must be held under 0.05 mm (burr criteria and deburring belong to [[stamping-process|Stamping Process and Dies]]); otherwise film scoring scales with winding speed and the turn-short rate follows.
Impregnation both reinforces and risks the film: solvent-borne varnish swells the enamel, so parts are baked dry before dipping, and cure temperature must stay below the long-term limit of the film's thermal class (130 °C for class B, 155 °C for F, 180 °C for H) — overbake ages the film brittle first. Self-bonding wire (GB/T 6109.19-2008, 200 class self-bonding polyamide-imide composite) cures by heat or solvent and can replace impregnation, but bond strength and heat transfer are below vacuum impregnation; the trade belongs to [[varnish-impregnation|Varnish Impregnation]].
Inverter duty adds a third stress: repetitive PWM spikes drive partial discharge that etches ordinary film layer by layer; corona-resistant systems are classified separately in the IEC 60317 series, and selection ties into [[inverter-matching|Matching with the Inverter]].

#### Common variants (typology)
By section: round wire (this card: flexible to wind, lower slot fill) versus flat wire (rectangular section, higher slot fill; making and corner film belong to [[flat-wire-manufacturing|Flat Wire Manufacturing]]).
By film system, thermal class and cost rise together: 155 class polyester (GB/T 6109.2-2008) is cheap and general; 180 class polyester-imide (GB/T 6109.5-2008) balances heat and mechanical robustness and is the industrial/automotive default; 200 class polyester-imide/polyamide-imide composite (GB/T 6109.20-2008) adds a second layer for heat and abrasion; 220 class polyimide (GB/T 6109.6-2008) and 240 class aromatic polyimide (GB/T 6109.22-2008) are high-temperature and expensive, for special and high-reliability duty; solderable polyurethane (130 class GB/T 6109.4-2008, 180 class GB/T 6109.23-2008) saves stripping but gives up heat and solvent resistance; self-bonding 200 class (GB/T 6109.19-2008) saves impregnation and holds shape, at some cost in strength and heat transfer.
By grade: grade 1 buys slot fill, grade 3 buys reliability, grade 2 is the default compromise; one motor can mix grades by location — heavy film at end turns and bends, thin film in straight slot sections.

#### Failure modes and field criteria
Turn short: a pinhole, a winding scrape or heat aging first breaks the local insulation; adjacent turns then arc at a few to tens of volts, copper melts and neighbouring turns burn in a chain. Field criteria: surge (turn-to-turn impulse) test waveform deviates from the reference; teardown shows film perforation, copper melt beads and local burn marks concentrated at slot edges or end-turn bends. Incoming criteria: continuity/pinhole tests per the product clause — e.g. one solderable-polyurethane product standard requires no more than 10 pinholes per 5 m in the normal saline test (tighter by size band: 6 for 0.056–0.800 mm); exceeding it rejects the lot.
Low breakdown voltage: the ground insulation may still pass hipot while turn insulation has no margin. Criterion: the measured value per GB/T 4074.5-2024 method 13 below the product-standard minimum; consecutive low samples mean reject the lot.
Inverter-spike etching: ordinary-film motors develop clustered turn failures after some PWM service; teardown shows grey-white powdery pits (partial-discharge tracks). The fix is a corona-resistant system, not a thicker ordinary film.
Heat aging: film discolours and embrittles, cracking on bend; the criterion is insulation resistance and turn withstand falling together once long-term temperature passes the class limit — check temperature rise against [[test-overview|Test Overview]].
Winding scrapes: damage concentrates at slot edges and bends with a non-uniform circumferential pattern, pointing at burrs or tension — see [[winding-failure-modes|Winding Failure Modes]].
Incoming inspection: sample per GB/T 2828.1-2012 and cover at least dimensions (film thickness and finished diameter), breakdown voltage, pinholes, elongation and conductor resistance.

#### How to use the standard clauses
GB/T 6109.1-2025 sets the general framework (dimensions, test items) and the per-type limits live in parts 6109.2–6109.23; GB/T 4074.5-2024 sets the electrical test methods; GB/T 11021-2014 sets thermal classification and notation. Three common misuses: reading the class number as a recommended service temperature (180 class does not mean 180 °C continuously); treating "film thickness" as "finished diameter" (it is a difference, not an absolute size); borrowing the breakdown limit of one wire size for another.

Boundary: This card covers what the film of round magnet wire does, how film grade and thermal class are set, the winding/impregnation process window and how failures are judged; flat-wire forming, welding and dimensions belong to [[flat-wire-manufacturing|Flat Wire Manufacturing]] and [[hairpin-winding|Hairpin Winding]], slot-fill calculation to [[slot-fill-factor|Slot Fill Factor]], insulation-system class and thermal margin to [[insulation-class|Insulation Class and Thermal Margin]], field analysis of turn failures and hipot to [[winding-failure-modes|Winding Failure Modes]] and [[insulation-resistance-hipot|Insulation Resistance and Hipot]], and the wire tables and test methods to the GB/T 6109 and GB/T 4074 series themselves.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Magnet wire in transverse section (cut perpendicular to the conductor axis): an orange enamel film around a copper core; at right three film builds with the same copper diameter and thicker films; schematic." width="100%" xmlns="http://www.w3.org/2000/svg">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="110" cy="104" r="48" fill="var(--orange)"/>
    <circle cx="110" cy="104" r="38" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2.2"/>
    <text x="91" y="104" fill="var(--text)">Copper</text>
    <text x="186" y="84" fill="var(--text)">Film</text>
    <line x1="184" y1="84" x2="154" y2="84" stroke="var(--gray-4)" stroke-width="1"/>
    <circle cx="250" cy="58" r="14" fill="var(--orange)"/>
    <circle cx="250" cy="58" r="12" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="292" y="58" fill="var(--text)">Grade 1</text>
    <line x1="290" y1="58" x2="264" y2="58" stroke="var(--gray-4)" stroke-width="1"/>
    <circle cx="250" cy="100" r="16" fill="var(--orange)"/>
    <circle cx="250" cy="100" r="12" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="292" y="100" fill="var(--text)">Grade 2</text>
    <line x1="290" y1="100" x2="266" y2="100" stroke="var(--gray-4)" stroke-width="1"/>
    <circle cx="250" cy="142" r="18" fill="var(--orange)"/>
    <circle cx="250" cy="142" r="12" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="292" y="142" fill="var(--text)">Grade 3</text>
    <line x1="290" y1="142" x2="268" y2="142" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="24" y="206" font-size="12" fill="var(--text-2)">Thicker film: safer, but takes slot space</text>
  </g>
</svg>
```

### 一句话

Copper core, enamel film; a thicker film is safer but eats slot space.

### 使用场景
**什么时候用**
- Selecting wire and weighing film grade against slot fill
- Specifying corona-resistant film for inverter-fed windings
- Chasing turn shorts and adding film condition to the checklist

**什么时候不用**
- Studying flat wire forming and welding — see [[hairpin-winding|Hairpin Winding]] and [[flat-wire-manufacturing|Flat Wire Manufacturing]]
- Computing slot fill values — see [[slot-fill-factor|Slot Fill Factor]]
- Insulation system classes and thermal margins — see [[insulation-class|Insulation Class and Thermal Margin]]

### 主线位置
当前: 4
标题: Learn the design
说明: Magnet wire is the winding's base material: film build and thermal class enter the insulation system together

1. Size the conductor by current —— see [[wire-gauge-and-parallel-paths|Wire Gauge and Parallel Paths]]
2. Set film grade by slot fill —— grades 1/2/3 matched with impregnation
3. Set thermal class by system —— consistent with slot insulation and varnish
4. Upgrade film for inverter duty —— corona-resistant systems against PWM spikes

### 容易混淆
- vs **Round vs flat wire**：magnet wire is the material itself; flat wire is rectangular-section magnet wire — this card covers the film system, while flat wire processes live in [[flat-wire-manufacturing|Flat Wire Manufacturing]].
- vs **Slot insulation**：slot insulation isolates winding from core, film isolates turn from turn — two layers, two jobs (see [[slot-and-phase-insulation|Slot and Phase Insulation]]).
- vs **Jacketed lead wire**：windings use magnet wire; leads to the terminal box carry outer jackets with different voltage and mechanical requirements (see [[terminal-box-and-leads|Terminal Box and Leads]]).

### 选择题
Why do inverter-fed motors prefer corona-resistant enamel film?
- A. Higher voltage just means thicker film
- B. Repetitive PWM spikes age ordinary film faster; corona-resistant systems are designed for this waveform
- C. Corona-resistant film conducts better
- D. It reduces copper loss
答案: B
解析: Inverter PWM output imposes repetitive high-frequency spikes on the winding; ordinary films age faster under this stress, and corona-resistant systems (classified per the IEC 60317 series) are designed for it. A is imprecise (it is the waveform, not magnitude), C is wrong, D is unrelated.

### 接下来学什么
- [[slot-fill-factor]] —— how film grade enters the slot-fill account
- [[insulation-class]] —— where the film class sits in the insulation system

### 来源

- GB/T 6109.1-2008 Enamelled round winding wires — Part 1: General requirements, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2008.
- The role of turn insulation in winding reliability and the B/F/H thermal classes follow 《电机学》 Electrical Machinery (5th ed.), Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2, on machine insulation and temperature rise; corona-resistant film life tests are set by the IEC 60317 series and supplier data sheets, with no unified public figures (not disclosed).
- GB/T 6109.1-2025 Enamelled round winding wire — Part 1: General requirements, State Administration for Market Regulation & Standardization Administration of China, 2025 (replaces GB/T 6109.1-2008; film grades 1/2/3, conductor diameters, general requirements).
- GB/T 6109.2-2008 Enamelled round winding wire — Part 2: Grade 155 polyester enamelled copper round wire, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2008.
- GB/T 6109.4-2008 Enamelled round winding wire — Part 4: Grade 130 solderable polyurethane enamelled copper round wire, AQSIQ & SAC, 2008.
- GB/T 6109.5-2008 Enamelled round winding wire — Part 5: Grade 180 polyester-imide enamelled copper round wire, AQSIQ & SAC, 2008 (grade 180 means minimum temperature index 180 and heat-shock temperature of at least 200 °C).
- GB/T 6109.6-2008 Enamelled round winding wire — Part 6: Grade 220 polyimide enamelled copper round wire, AQSIQ & SAC, 2008.
- GB/T 6109.19-2008 Enamelled round winding wire — Part 19: Grade 200 self-bonding polyamide-imide composite polyester or polyester-imide enamelled copper round wire, AQSIQ & SAC, 2008.
- GB/T 6109.20-2008 Enamelled round winding wire — Part 20: Grade 200 polyamide-imide composite polyester or polyester-imide enamelled copper round wire, AQSIQ & SAC, 2008.
- GB/T 6109.22-2008 Enamelled round winding wire — Part 22: Grade 240 aromatic polyimide enamelled copper round wire, AQSIQ & SAC, 2008.
- GB/T 6109.23-2008 Enamelled round winding wire — Part 23: Grade 180 solderable polyurethane enamelled copper round wire, AQSIQ & SAC, 2008.
- GB/T 4074.5-2024 Test methods of winding wires — Part 5: Electrical properties, State Administration for Market Regulation & SAC, 2024 (method 13 breakdown voltage, method 14 continuity of insulation, method 23 pinhole test).
- GB/T 11021-2014 Electrical insulation — Thermal evaluation and designation, AQSIQ & SAC, 2014.
- GB/T 2828.1-2012 Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection, AQSIQ & SAC, 2012.
