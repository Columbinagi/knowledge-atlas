## 1252. Alumina Substrate

- id: `alumina-substrate`
- 主题: `t4`
- 分类: `c18`

### 是什么
An alumina substrate is a ceramic board whose main crystal phase is alumina, made by tape casting and high-temperature sintering, with 96% purity the common grade; it is the foundation of thick-film circuits and power devices. Its value is the balance of three indicators: high insulation resistance, low dielectric loss, thermal conductivity far better than ordinary PCB, and cost far below aluminium nitride and silicon nitride. The board itself carries no circuit function, but its flatness, roughness, thickness tolerance and metallisation quality directly decide the line-width accuracy of printed circuitry and device reliability. By use it splits into thick-film substrate and thin-film substrate: the former prints conductor paste through a screen, the latter needs a smoother surface for sputtering. Its other name of 96 ceramic states purity; the industry also calls the whole family ceramic substrate, and it is a different grade on the same track as LTCC, AMB and aluminium nitride boards.

### 别名
Alumina board, 96 ceramic substrate, alumina substrate

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Alumina substrate: electronic circuit ceramic board"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Alumina substrate: circuit foundation</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Insulation + conduction + cost balance</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Thick-film circuit carrier board</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Circuit foundation — king of thick-film carriers</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Alumina substrate: electronic circuit ceramic board</text></svg>
```

### 一句话
The foundation of circuitry — the king of thick-film carriers for insulation, conduction and low cost.

### 演示注解
Figure note: insulation, conduction and cost in balance.

### 正文分点
#### Three-way balance for value
96% purity is the industry's most used compromise point: the remaining few points are a glass phase formed by sintering aids such as silicon, magnesium and calcium, whose job is to lower the sintering temperature and promote densification. More glass phase lowers mechanical strength and thermal conductivity and raises dielectric loss; purity above 99% performs better but needs a higher sintering temperature and costs more, and is usually left to thin-film circuits. So 96 ceramic is not a synonym for low end but the broad general grade: thick-film circuits, LED packaging and sensor carriers mostly use it, and only when extreme thermal conduction or high-frequency low loss is needed does one step up. Permittivity and loss directly affect high-frequency signal quality, more noticeably as frequency rises, so selection should first put power and frequency on the table, then decide whether a few percentage points of performance are worth several times the price.

#### Tape casting and co-firing
Tape casting mixes alumina powder with an organic binder and solvent into a slurry, spreads it into a uniform thin tape with a doctor blade on a carrier film, then dries, cuts, laminates, isostatically presses, burns out the binder and sinters. This route suits thin sheets and large sizes, with better thickness consistency than dry pressing; tape thickness uniformity is the basis of later printing accuracy, and both slurry viscosity and blade gap must be controlled. Metallisation splits in two: the thick-film route prints tungsten, molybdenum and manganese paste and co-fires it with the substrate at high temperature, so the conductor bonds firmly to the ceramic and withstands high temperature; the thin-film route sinters the substrate first and then sputters the film, giving finer line width but weaker current carrying. Multilayer circuits stack green tapes, punch vias between layers and fill them with paste, and co-fire into one body — that is where HTCC comes from, and it is a different process family from the low-temperature co-fired LTCC.

#### Metallisation is the key
Substrate surface roughness commonly sits in the 0.2–0.8 μm band, a window left for thick-film printing: too smooth and the paste has no mechanical anchoring, so adhesion after sintering is poor and peeling starts; too rough and the edges of printed lines rise and fall with the surface, line width runs away and fine lines cannot be made. Metallisation quality also depends on paste formulation, print thickness, the sintering temperature curve and substrate cleanliness — oil or dust on the surface leaves missing prints and voids locally. Adhesion is usually verified by pull-off or peel tests, with first-article and sampling control in production. For power devices the metallisation layer is also part of the heat path: voids in the solder layer form thermal resistance, and long-term thermal cycling may cause delamination. So a drawing states not only the substrate grade but the metallisation system, adhesion and voidage requirements.

#### Choosing the substrate
Selection first fixes the circuit type: thick-film printing wants 96 ceramic with suitable roughness, thin-film processes want a smoother high-purity substrate, and multilayer integration depends on whether co-firing is required. Then power and heat: with low device dissipation, the roughly 25 W/mK thermal conductivity of alumina is enough; as power density climbs, one moves to aluminium nitride or an AMB board with better metallisation. Third, size and flatness: large substrates warp after sintering, and high placement accuracy demands control of warpage and thickness tolerance. Last, cost and supply: 96 ceramic has mature supply and short lead time, and special specifications need sampling ahead. When the four do not match, the direction is wrong — go towards aluminium nitride or LTCC.

### 使用场景
**什么时候用**

- Thick-film and thin-film circuit substrates
- LED packaging and power-device carrier boards
- Sensors and hybrid integrated circuits
- Circuit carriers in automotive electronics and industrial control that must withstand high temperature and weathering
- Low-to-medium power modules that need insulation and must conduct heat away
- Medium and high-frequency circuits needing high insulation and low dielectric loss

**什么时候不用**

- Very high-power heat — go to aluminium nitride or AMB ceramic
- Large-area low-cost consumer motherboards — organic boards such as FR-4 are more economical
- Highly integrated modules that must bury passive components — LTCC is more suitable

### 容易混淆
- vs **al2o3**：Al2O3 (1100) is a ceramic material card (structure and properties), the substrate is an electronic product (tape casting and metallisation) — material versus electronic board.
- vs **aln**：AlN conducts 170 W/mK, a high-end grade and expensive; alumina conducts 25 W/mK at a value price — high-end conduction versus economical general use.
- vs **ltcc**：LTCC is low-temperature co-fired, can bury passive components and uses high-conductivity metals as conductors; the alumina substrate goes the high-temperature co-fired (HTCC) way with refractory metals, cheaper and with better mechanical strength and thermal conduction — low-temperature integration versus high-temperature general use; their sintering temperatures and conductor systems differ, and each leads on either cost or integration.

### 选择题
Why is 96% alumina the mainstream substrate?
- A. The alumina substrate has the best value — the higher-conduction option is aluminium nitride
- B. The substrate is the best-conducting ceramic
- C. The substrate conducts electricity
- D. The substrate is a plastic board

答案: A

解析: Insulation of 10^14 Ω·cm plus 25 W/mK conduction plus moderate permittivity — a three-way balance of performance at 1/5 the price of aluminium nitride, the best solution for wide-volume use.

### 接下来学什么
- [[al2o3]] — alumina ceramic comparison
- [[aln]] — aluminium nitride ceramic comparison

### 来源
- Industry-standard practice (as of 2026-11)