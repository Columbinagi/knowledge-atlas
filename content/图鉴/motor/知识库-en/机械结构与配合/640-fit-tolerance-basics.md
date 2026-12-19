## 640. Fit and Tolerance Basics

- id: `fit-tolerance-basics`
- 主题: `t6`

### 你可能会说

> What do H7/g6, H7/k6 on drawings actually say? And why does one shaft run tight at one seat and loose at another?

### 是什么
Tolerances and fits are the language of "how much error is allowed" and "how tight two parts mate": a tolerance zone is set by fundamental deviation (position) and IT grade (width), and fits divide into clearance, transition and interference — both reading and choosing follow the duty. Without this language, every fit callout on a drawing is a guess and assembly tightness is judged by feel.

### 别名
Tolerance and fits、Dimensional chain basics、ISO tolerance system、Fit system

### 正文分点
#### Two dimensions: position and width
A tolerance zone is pinned down by two things: the fundamental deviation sets "how far from the zero line" (position; capital A–ZC for holes, lowercase a–zc for shafts), and the standard tolerance grade sets "how wide" (IT01–IT18, smaller is tighter). GB/T 1800.1-2020 and ISO 286-1:2010 define the system with the standard tolerance factor i=0.45∛D+0.001D (μm, D the geometric mean of the size step): IT7=16i and IT6=10i, so at φ50 IT7=25 μm and IT6=16 μm. Larger sizes get wider zones, but relative precision stays aligned by grade — that is why "same grade, different size" is comparable.

#### Judging the three fit classes
Clearance: the hole's minimum limit is greater than or equal to the shaft's maximum limit, so assembly always leaves clearance (possibly zero at the minimum); interference: the shaft's minimum limit is greater than the hole's maximum limit, so assembly always leaves interference; transition: the two zones overlap, so either can result. Judge by the relative position first, then compute the two ends from the limit-deviation tables: under hole basis H's lower deviation is 0, so for H7/g6 the minimum clearance = 0−(−0.009)=0.009 mm and the maximum = 0.025−(−0.025)=0.050 mm. Position sets tightness; width only sets the allowed error.

#### Common classes on one shaft
At φ50, from the limit-deviation tables of GB/T 1800.2-2020:
- H7/g6: clearance 0.009–0.050 mm. g's fundamental deviation lies below the zero line, so the minimum clearance keeps it from seizing; good centering and hand assembly — common on floating ends and sliding faces.
- H7/k6: maximum clearance 0.023 mm, maximum interference 0.018 mm. k straddles the zero line, so one batch may land loose or tight; centering is better than the clearance class, but press-force scatter is large.
- H7/h6: clearance 0–0.041 mm. Minimum clearance is zero, so location is the most accurate — but when both parts hit their limits there is no clearance and dismantling smears the faces.
- H7/js6: js straddles the zero line symmetrically (±0.008 mm), average clearance is zero, and micro-clearance or micro-interference are both possible.
The four differ not in "precision level" but in the answers to three questions: how loose, how tight, and will it be taken apart.

#### Hole basis and shaft basis
Hole basis (H-first) dominates: the hole is machined to H and shafts are ground to g6, k6 and so on, so one hole serves many shafts and hole tooling — reamers, plug gauges — stays single and cheap. Shaft basis (h-first) serves structures where one shaft mates several holes: the shaft is ground to h and holes are made G7, K7 and so on, which makes hole machining and gauging more complex instead. GB/T 1800.1-2020 recommends hole basis as the first choice, with shaft basis only where the structure truly requires it; the first letter on the drawing tells which system is in use.

#### Grades and machining cost
IT grades roughly map to processes (typical values, varying with equipment and process): IT5–IT6 grinding or lapping, IT7 fine turning or grinding, IT8–IT9 turning, IT10–IT11 rough turning or milling. Each tighter tier adds hours and scrap: taking φ50 from IT7 (25 μm) to IT6 (16 μm) usually adds a grinding step and a grinder. The design rule is to pair grades with function — bearing chambers, spigots and seal seats at IT6–IT7, general joints at IT8–IT9, non-fit sizes at IT11–IT12 — not one grade for the whole drawing.

#### Temperature, measurement and drawing callouts
Fit dimensions are referenced to 20 °C (ISO 1:2016 sets the standard reference temperature at 20 °C). A steel part at a 50 K rise grows about 0.029 mm at φ50 (11.5×10⁻⁶×50×50, calculated), so measuring hot without converting back to 20 °C can turn interference into apparent clearance. Drawings call out the hole as φ50H7 and the shaft as φ50k6; an assembly drawing may combine them as φ50H7/k6, and the shop machines and inspects from the limit-deviation tables. Measure with outside micrometers and inside dial gauges, inspect with plug and snap gauges; instrument resolution should be better than one tenth of the tolerance zone, or the real distribution cannot be seen.

#### Fit tolerance inside a dimensional chain
Axial or radial clearance in a motor is usually stacked from several dimensions, each carrying its own tolerance. GB/T 5847-2004 offers two methods: the extreme-value method T0=ΣTi (all worst cases at once) and the statistical method T0=√(ΣTi²) (sizes near normally distributed). For a chain of three 25 μm links, the extreme method gives a closing-link tolerance of 75 μm and the statistical method about 43 μm (√3×25, calculated) — extreme values are conservative and suit safety parts, while the statistical method saves cost but needs stable processes. The full case is in [[tolerance-chain-axial-clearance|Tolerance Chain and Assembly Clearance]].

#### Failure symptoms and field criteria
Excessive clearance: bearing creep (outer ring slowly rotating in the end bell), coupling noise and vibration, with bright rings and debris on the fit face after teardown; the criterion is a measured clearance above the drawing limit, or a 0.02 mm feeler entering a spigot that should have none. Excessive interference: press force more than about 30% above the historical mean (in-house process criterion), bearing clearance eaten by more than half, thin-walled sleeves cracking; teardown shows smears and piled-up material. Transition fits are troublesome through scatter: press force swings within one batch, and after assembly some joints turn while others seize — measure the actual size distribution first, then decide whether the class was wrong or the machining drifted. Common measurement misreads come from burrs, taper, temperature and uncalibrated instruments; re-measure three directions on the same section before judging.

Boundary: this card covers only tolerance zones, the three fit classes and reading fit callouts; choosing a spigot class belongs to [[spigot-fit-frame-end-bell]], the special logic of bearing rings to [[bearing-fits-inner-outer]], keys and keyways to [[shaft-extension-key-fits]], axial stack-up to [[tolerance-chain-axial-clearance]], and surface texture to [[surface-roughness-machining]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Tolerance zone diagram (schematic, chart view): two stacked zone groups, each with a zero line and the H7 hole zone above it; in the upper group the g6 shaft zone lies entirely below the hole zone leaving a clearance gap, while in the lower group the k6 shaft zone overlaps the hole zone forming a transition fit">
  <line x1="50" y1="60" x2="350" y2="60" stroke="var(--gray-4)" stroke-width="1.4"/>
  <line x1="50" y1="146" x2="350" y2="146" stroke="var(--gray-4)" stroke-width="1.4"/>
  <rect x="150" y="32" width="120" height="28" fill="var(--brand)" fill-opacity="0.22" stroke="var(--brand)" stroke-width="1.6"/>
  <rect x="150" y="68" width="120" height="18" fill="var(--green)" fill-opacity="0.22" stroke="var(--green)" stroke-width="1.6"/>
  <rect x="150" y="118" width="120" height="28" fill="var(--brand)" fill-opacity="0.22" stroke="var(--brand)" stroke-width="1.6"/>
  <rect x="150" y="126" width="120" height="18" fill="var(--orange)" fill-opacity="0.25" stroke="var(--orange)" stroke-width="1.6"/>
  <g font-size="13" fill="var(--text-2)">
    <text x="210" y="25" text-anchor="middle">H7</text>
    <text x="80" y="83">g6</text>
    <line x1="100" y1="82" x2="148" y2="78" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="210" y="111" text-anchor="middle">H7</text>
    <text x="80" y="135">k6</text>
    <line x1="100" y1="135" x2="148" y2="135" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="286" y="54">Clearance</text>
    <line x1="282" y1="56" x2="272" y2="64" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="286" y="142">Transition</text>
    <line x1="282" y1="141" x2="272" y2="134" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
  <g font-size="12" fill="var(--text-3)">
    <text x="42" y="64">0</text>
    <text x="42" y="150">0</text>
  </g>
  <text x="200" y="200" text-anchor="middle" font-size="12" fill="var(--text-3)">Zones: shaft below hole = clearance; overlap = transition</text>
</svg>
```

### 一句话
Zones: a shaft zone below the hole gives clearance, an overlap gives transition.

### 演示注解

Figure note: chart view — hole and shaft zones relative to the zero line.

### 使用场景
**什么时候用**
- Reading fit callouts (H7/g6 and so on) to know the real assembled tightness
- Setting fit basis (hole/shaft) and grades for a new structure
- A common language with machining and assembly on tolerances

**什么时候不用**
- The spigot's specific class — the spigot-fit card
- Bearing rings — the bearing-fits card
- Keyways — the key-fit card

### 主线位置
当前: 4
标题: 学会设计
说明: The language base of the six fit cards: zones, classes and reading

1. Keep two dimensions —— deviation places, IT grades widen
2. Sort three classes —— clearance, transition, interference
3. Read the callouts —— H7/g6 and H7/k6 from tables
4. Hold the factors —— duty, precision, economy onto the drawing

### 容易混淆
- vs **IT grades vs roughness**：IT grades size tolerances; Ra grades surfaces — a tight tolerance does not imply roughness but they pair.
- vs **Hole vs shaft basis**：hole basis (H-first) is mainstream; shaft basis serves one shaft mating many holes — the first letter names the basis.
- vs **Fit vs assembly process**：thermal or press assembly are means; the fit code defines the target tightness — goal versus means.

### 选择题
For the φ50 H7/k6 hole-shaft fit, which statement matches its meaning?
- A. A clearance always exists
- B. An interference always exists
- C. Clearance or interference may result (transition fit)
- D. It declares a shaft-basis system
答案: C
解析: k straddles the zero line overlapping the H7 zone, so assembly may land loose or tight — transition; D is wrong since H-first means hole basis.

### 接下来学什么
- [[spigot-fit-frame-end-bell]] —— transition fits applied on spigots
- [[bearing-fits-inner-outer]] —— the bearing's special logic

### 来源
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits: Standardization Administration of China, 2020 (fundamental deviations, IT grades, standard tolerance factor and the three fit classes)
- ISO 286-1:2010 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits: ISO, 2010 (international basis of tolerance zones and fits)
- GB/T 1800.2-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 2: Tables of Standard Tolerance Classes and Limit Deviations for Holes and Shafts: State Administration for Market Regulation, Standardization Administration of China, 2020 (limit deviations for φ50 H7/g6, H7/k6, H7/h6 and H7/js6)
- ISO 1:2016 Geometrical Product Specifications (GPS) — Standard Reference Temperature for the Specification of Geometrical and Dimensional Properties: ISO, 2016 (20 °C reference temperature)
- GB/T 5847-2004 Calculation Methods for Dimensional Chains: Standardization Administration of China, 2004 (extreme-value and statistical tolerance methods)
