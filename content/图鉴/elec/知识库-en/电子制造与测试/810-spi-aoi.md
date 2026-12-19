## 810. SPI & AOI

- id: `spi-aoi`
- 主题: `t8`

### 你可能会说

> Just "taking a photo" after soldering — can it really catch defects?

### 是什么
SPI and AOI (paste inspection before soldering and joint-appearance inspection after it — two automated optical inspections: SPI checks paste volume, position and shape; AOI checks joint appearance, part offset and polarity) are the placement line's two vision gates. They exist because manual visual checks cannot keep up at line speed and are inconsistent — machines must intercept defects before they flow downstream. Both gates share one premise: "measurability". Joint quality must first be translated into readings — height, volume, area and contour — before a threshold can pass or fail it, so the ceiling of inspection capability depends on what the sensor can measure and what the program can discriminate, not merely on how many pixels the camera has.

### 别名
Solder paste inspection、Solder-paste thickness measurement、Automated optical inspection、Vision inspection、Solder-appearance check、Post-reflow inspection

### 正文分点
#### Principle
The two gates' division of labor: SPI (Solder Paste Inspection, before reflow) — 3D optics measure paste volume, height and offset, catching "volume problems" before soldering (paste volume is the source of joint quality, see [[smt-assembly]]); AOI (Automated Optical Inspection, after reflow) — 2D/3D optics compare joint appearance: bridging, tombstones, offsets, reversed polarity, missing parts. Both detect by "reference comparison": measured images against a standard library, alarms over threshold. Their line positions are the point: SPI after printing, AOI after reflow — one guards the "volume entering the furnace", the other the "shape leaving it".

SPI's measurement chain is "project — capture — solve": the machine projects laser lines or structured-light fringes onto the board, and an off-axis camera captures the pattern modulated by the paste surface, back-calculating each pixel's height by triangulation or phase shift into a height map. With a height map, volume is the height integral over the pad area, area comes from the coverage contour, offset from the centroid shift, and shape from the difference between contour and template. The reference must be reliable: zero is taken at the pad or substrate surface, and whole-board warpage is first compensated by a plane fit — the same blob of paste can read two different numbers at board centre and board edge.

AOI's imaging chain is "illuminate — capture — compare": LEDs at multiple angles and colours form a "light recipe" per component type — low-angle light grazes the solder fillet to outline it, high-angle light reads the surface; the camera then compares the image with standard images or a feature model in the reference library, alarming on out-of-tolerance. 2D AOI compares colour, area and contour, using lighting to compress 3D information into a 2D image; 3D AOI measures height directly and judges by true geometric quantities such as fillet height and part coplanarity, far more resistant to colour and glare interference. That is why small parts and fine-pitch joints increasingly rely on 3D: two joints that "look about the same" in a 2D image can differ two-fold in height.

#### What it does
Early interception (the earlier the cheaper — SPI catches volume, AOI catches shape, both far cheaper than functional test or field returns), perception of process drift (repeat alarms of one defect class are a drift signal fed to SPC), image archiving for traceability (each board's defect images storable).

For the printing step, SPI is the printer's eye: the mean and distribution of paste volume shift before defects appear — squeegee wear, clogged stencil apertures and insufficient paste warm-up all show first as a volume-trend shift, and only later as bridging or insufficient solder. So SPI data's first use is not scrap judgment but SPC: process capability by pad type, trends across consecutive boards; as soon as the trend shifts, clean the stencil or retune the parameters, and the defect is suppressed before it forms.

For placement and reflow, AOI is the first-article reviewer and the volume sieve: on the first article it confirms part orientation, polarity and position; in volume it screens appearance defects board by board. Repeated alarms at the same component reference designator point first to the placement machine's nozzle and feeder; concentrated bridging in one zone points first to the stencil and paste. Inspection data has value only when wired into the process closed loop — an isolated alarm ticket is just a record.

#### Key metrics or failure modes
Four anchors: detection rate (real defects reported), false-alarm rate (good boards flagged — the re-judgment burden), coverage (view blind spots — AOI cannot see under BGAs or behind shadowed joints), and alarm closed-loop response (who re-judges, who retunes — a gate without a loop is noise). Typical failure scene: "AOI false alarms so high that operators just pass everything" — thresholds too strict or a poor reference library; the gate becomes decoration. "BGA pseudo joints missed" — an optical blind spot; X-ray must fill in (see [[xray-inspection]]).

Metrics must be defined and managed separately: detection rate and escape rate are a pair — escapes equal one minus detection rate, and only per-defect-type statistics are meaningful; false-alarm rate and re-judgment workload are a pair — the more false alarms, the more the re-judgment station backs up, and the easier it is for operators to "pass everything with eyes closed"; cycle time is a hard constraint — an in-line tool delivers coverage only if its inspection cycle keeps up with the line. One more point is often ignored: measurement-system repeatability — how far the volume reading drifts when the same board is measured several times; once that drift approaches the process tolerance, SPI data can only serve trends, not verdicts. The gate's own acceptance criteria are a passing golden-board check, a counted escape record, and a stable re-judgment pass rate.

Failure modes split into "cannot see" and "sees wrong". Cannot see is physical blindness: BGA/CSP balls hide under the package, QFN thermal pads sit under the body, connectors and shields cast shadows, and joints on the downward-facing second reflow side face away — AOI is powerless in principle, and penetrating imaging must fill in (see [[xray-inspection]]). Sees wrong is a program-and-threshold problem: a reference library left on an old component version, thresholds repeatedly loosened, lamp ageing, batch-to-batch changes in board surface colour — any of these can fail good boards or let bad ones through. The two classes need different treatment — the former switches detection principle, the latter repairs programs and maintains equipment.

#### How the program and thresholds are set
Program quality decides gate quality. The usual sequence: import CAD coordinates, pads and the component library → learn standard images from the first article or a golden board → set thresholds grouped by reference designator and component type → small-batch trial runs with every alarm re-judged → freeze the program version once false alarms converge. Thresholds cannot be one-size-fits-all: small parts and fine-pitch devices have far tighter tolerances than large packages; the same offset threshold on both either misses small parts or false-alarms large ones. The golden board itself needs managing: acceptable joints, no damage, renewed periodically — otherwise the standard drifts along with the golden board. Changing paste, stencil, component lot or the reflow profile can all invalidate the reference library; program changes and process changes must move together, and after any change the first article and a verification batch are re-run.

#### Governing false alarms and escapes
False-alarm governance is not loosening thresholds all the way. First pile the alarms up by defect type — which class, which designator, which machine they concentrate on; then review the images and separate true defects from imaging problems; for imaging problems fix the light recipe, re-learn the reference, clean lenses and lamps, re-check focus and board support; for genuine process fluctuation hand over to process tuning. Thresholds move only after imaging and programs are clean — one class at a time, with comparison data kept. Escape governance runs the other way: build an escape list, and trace defects caught by downstream test and field returns back to whether AOI alarmed at the time; blind spots switch principle (X-ray), low contrast changes lighting or moves to 3D, missing criteria get new rules. An inspection line that only counts what it caught and never what it missed does not know where it stands.

#### Line position and cycle time
SPI sits immediately after the printer and before placement: print, then measure, and only then is placement allowed — paste problems never enter the furnace together with components, because reworking a board that already carries parts means removing them, an order of magnitude costlier. AOI usually sits after reflow; some lines add a placement AOI after placement to catch missing, wrong, reversed or offset parts, holding component problems before the furnace. Placement AOI checks "is it fitted right", post-reflow AOI checks "is it soldered well" — the latter is the main gate for joint quality. In-line cycle time must be shorter than the line cycle (a typical magnitude is tens of seconds per board, varying widely with board complexity — indicative), otherwise the tool either becomes the bottleneck or degrades to sampling. Board support and location also affect measurement: vacuum hold-down or support pins flatten the board, and warpage shifts focus and the height reference; barcodes must be read before inspection so results bind to the board number (see [[traceability-mes]]).

#### How the data is used
The two gates' data must be pooled in one place: SPI volume trends, AOI defect distribution, re-judgment results and rework records, cut by shift, machine and component designator. Three uses: trend warning — stop the line when consecutive boards drift the same way, the board count set by the process; root-cause location — trace a defect cluster back to printing, placement or reflow; capability assessment — read process capability together with first-pass yield (see [[yield-rework]]). When automotive volume problems break out, you must be able to answer "which machine, which shift, which paste lot"; only then is the recall scope bounded (see [[traceability-mes]]).

#### When not to use it
Electrical and internal-structure problems — optics see appearance only; electrical continuity belongs to ICT and internal structure to X-ray; this card covers only the two "vision gates".

#### Boundary
Boundary: this card covers only the two optical gates SPI and AOI — what they measure, how they measure, how programs and thresholds are managed, how false alarms and escapes are governed, and where they sit on the line. Paste printing itself belongs to [[smt-assembly]]; the thermal process of joint formation to [[reflow-soldering]]; hidden internal joints to [[xray-inspection]]; electrical continuity and component values to [[ict-testing]]; data records to [[traceability-mes]]; rework and yield to [[yield-rework]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Two vision gates: SPI before reflow checks paste volume; AOI after reflow checks joint shape; detection rate versus false alarms and the BGA blind spot flagged">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Two vision gates: one for volume, one for shape</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="44" width="100" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="76" y="63" text-anchor="middle">SPI (pre-reflow)</text>
    <text font-size="12" x="95.7" y="79" text-anchor="middle">paste volume · offset · shape</text>
    <rect x="150" y="44" width="100" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="200" y="63" text-anchor="middle">Reflow</text>
    <text font-size="12" x="200" y="93" text-anchor="middle">whole-board melting</text>
    <rect x="274" y="44" width="100" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="324" y="63" text-anchor="middle">AOI (post-reflow)</text>
    <text font-size="12" x="310.9" y="79" text-anchor="middle">bridge · tombstone · offset</text>
  </g>
  <path d="M 126 67 h 24 M 250 67 h 24" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="106" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="114" y="124" text-anchor="middle">Detection × false alarms</text>
    <text font-size="12" x="125.4" y="140" text-anchor="middle">strict thresholds → operators pass all</text>
    <rect x="206" y="106" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="286" y="124" text-anchor="middle">View blind spots</text>
    <text font-size="12" x="286" y="154" text-anchor="middle">BGA underside → needs X-ray</text>
  </g>
  <rect x="34" y="162" width="332" height="30" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="200" y="181" font-size="12" fill="var(--text-2)" text-anchor="middle">Alarms need a loop: re-judge → retune → SPC record</text>
  <text x="234.3" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">the earlier the interception the cheaper: SPI for volume, AOI for shape</text>
</svg>
```

### 一句话
SPI "checks paste volume before reflow", AOI "checks joint shape after" — two vision gates intercepting defects before they flow downstream; runaway false alarms turn gates into decoration, and BGA blind spots need X-ray.

### 使用场景
**什么时候用**
- Line inspection configuration and threshold tuning
- Governing "high false alarms" and "BGA missed" inspection problems
- Linking defect trends with process drift analysis
- SPI program calibration and early warning of printing drift
- AOI program debugging, reference-library upkeep and first-article confirmation on line change

**什么时候不用**
- Electrical continuity and internal structure — ICT and X-ray territory
- Bench-judgment of single boards — line gates are not for one-off cases
- Hidden BGA and QFN underside joints — X-ray territory
- Cracks inside joints and head-in-pillow — invisible to optics, X-ray and cross-section territory

### 主线位置
当前: 3
标题: Electronics manufacturing chain: bare board to delivery
说明: SPI and AOI are the first two vision gates of "inspection and screening"

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **SPI versus AOI**：SPI "before reflow, on paste", AOI "after reflow, on joints" — one family, two stations.
- vs **AOI versus X-ray**：AOI sees "appearance" (visible joints), X-ray sees "inside" (BGA balls, hidden seams) — visibility decides the choice.
- vs **False alarm versus missed detection**：false alarms kill good boards (labor burden), misses release bad ones (downstream cost) — thresholds balance the two.
- vs **2D AOI versus 3D AOI**：2D lighting compresses 3D information into a 2D image — cheap but vulnerable to colour and glare; 3D measures height directly and judges fillet height and coplanarity more stably — the difference is whether there is a "height" ruler.

### 选择题
AOI's "detection rate is fine yet BGA pseudo joints still reach the field in batches". The soundest inspection upgrade?
- A. Tighten AOI thresholds further
- B. Add X-ray inspection for the BGA zone — AOI's optical view cannot see under a BGA; a blind spot needs another detection principle
- C. Drop AOI for all-manual visual checks
- D. Lengthen burn-in
答案: B
解析: Optical detection's physical limit is visibility — BGA balls hide under the device and AOI cannot see them in principle, so tighter thresholds (A) do nothing; X-ray's penetrating imaging is the right complement.

### 接下来学什么
- [[xray-inspection]] —— penetrating inspection of blind-spot joints
- [[ict-testing]] —— the electrical continuity gate
- [[smt-assembly]] —— the three steps being inspected
- [[reflow-soldering]] —— the heat process that forms the joint
- [[traceability-mes]] —— how inspection data binds to the board number

### 来源
- AOI application guide (name reference)
- IPC visual and optical inspection standards (name reference)
