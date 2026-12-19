## 1946. Boron Nitride Film

- id: `bn-film`
- 主题: `t7`

### 是什么
Boron nitride film is a laminated or coated film whose main body is hexagonal boron nitride (hBN) platelets — "an insulating version of graphite film": high in-plane thermal conductivity, electrically insulating, and it can be stuck directly onto chips and traces without shorting. hBN and graphite are a pair that share a structure but not a fate: both are layered crystals, atoms strongly bonded within a layer and layers stacked by weak interaction, so both show marked anisotropy; the difference is electronic structure — graphite layers are conductors, while hBN has a band gap of about 5.9 eV and is an insulator. Heat conduction does not rely on electrons but on lattice vibration, so the insulation-versus-conduction contradiction does not hold for it. Product forms are film, sheet or roll, tens to hundreds of micrometers thick and often with adhesive backing or a reinforcing layer; production splits into coating and sintering routes, the former more flexible and the latter more conductive, chosen by construction and cooling need.

### 别名
hBN film, boron nitride heat-spreading film, white graphene film

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Boron nitride film: insulating white graphene with high thermal conductivity"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">BN film: the insulating graphite film</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Phonon conduction · electrical insulation</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Sticks directly onto circuits</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">RF and flexible display cooling</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话
High in-plane thermal conductivity and electrically insulating — it can be stacked directly on chips and circuits.

### 演示注解
Figure note: phonon conduction · electrical insulation.

### 正文分点
#### Phonon conduction and electrical insulation together
Heat is carried in solids by two kinds of porter: free electrons and lattice vibration (phonons). Metals and graphite have both, so they conduct heat and electricity; hBN has no free electrons and only the phonon route is left, so conduction and insulation can hold at the same time. But phonon transport also demands order: atoms lining up regularly within the layer let phonons run smoothly, so in-plane conduction is high; across the layers the phonon must cross layer after layer of weak interfaces and is scattered, so through-thickness conduction is one to two orders lower. This anisotropy is both weakness and tool — orient the platelets into a film and heat is guided to spread along the film face, in effect laying a designated route for the heat flow. How well a film performs depends largely on how well the platelets are oriented and whether voids remain between layers.

#### The layered family of white graphene
hBN is often called "white graphene", and not only for its colour: like graphene it is a single-atom-thick hexagonal mesh, except the carbon atoms are replaced by alternating boron and nitrogen, and the layers are likewise stacked by weak interaction. Whiteness comes from the wide band gap — about 5.9 eV means visible light is essentially not absorbed, and also that electrons find it hard to cross, which macroscopically is an insulator. In electronics cooling that is a crushing advantage: graphite film conducts better in plane but conducts electricity, so mounted on a chip it must be encapsulated for insulation and every extra layer adds thermal resistance; hBN film is insulating by nature and can be pressed directly onto bare dies, pads and traces, for a shorter heat path. It also has low dielectric constant and low dielectric loss, which in RF and high-frequency circuits is worth more than pure conductivity.

#### Lamination process and anisotropy
Turning hBN powder into a film comes down to laying the platelets flat. The common route is coating or tape casting: hBN platelets are mixed with a little binder (resin or ceramic) into a slurry, coated into a film, and on drying the platelets align under shear, then calendering raises density; there are also "all-ceramic" films sintered from a ceramic precursor, more conductive but more brittle. The binder is an unavoidable cost — resin conducts poorly and adding more drops the in-plane value; full sintering sacrifices flexibility instead. Datasheets usually list both in-plane and through-thickness conductivity, and selection depends on the heat flow direction: to spread heat along the film (temperature equalization) only the in-plane value counts; to move heat through the thickness, a gap filler must be added. The division of labour with graphite film is clear too: graphite film has the higher ceiling, BN film uniquely combines insulation with conduction — choose by circuit requirement.

#### Which numbers to look at when selecting
A thermal film is not a single race for "the higher the conductivity the better"; selection looks at at least four numbers. First, in-plane conductivity, the ceiling of temperature-equalizing ability, in W/(m·K), commonly in the tens for standard products and higher when orientation is good. Second, through-thickness conductivity and thermal resistance — heat must pass from the chip into the film, and if the interface and thickness direction lag, the best film is wasted. Third, insulation metrics: breakdown voltage and volume resistivity, which decide whether it can touch live parts. Fourth, thickness and conformability: a thin film sits tight, a thick one equalizes better but takes space. There are two hidden metrics as well: temperature resistance and long-term stability — whether conductivity drops after reflow and high-temperature ageing; and dielectric behaviour, where RF work looks at dielectric constant and loss. A quote that gives only one "thermal conductivity" cannot be compared.

### 使用场景
**什么时候用**

- RF chip cooling
- Flexible display substrate cooling
- High-frequency power modules
- Insulated temperature equalization for power modules and power devices — bonded straight onto live copper busbars or substrates, saving the insulating pad
- Cell-to-cell temperature equalization inside a battery pack — the insulation lets it touch the cell can directly

**什么时候不用**

- Flagship cooling chasing extreme in-plane conduction — graphite film has the higher ceiling
- Cases needing much through-thickness heat transfer — strong in plane, weak through thickness, so use it together with a gap filler
- Cost-sensitive large-area temperature equalization — aluminium substrates or graphite film are cheaper

### 容易混淆
- vs **graphite-film**：Graphite film conducts better but conducts electricity and must be encapsulated; BN film is insulating by nature and can sit directly on circuits — the dividing line between conductive and insulating.
- vs **tim**：TIM is a gap-filling thermal "paste", BN film is an oriented laminated thermal "sheet" — different form and usage.
- vs **aluminium nitride ceramic sheet**：Both conduct and insulate; the ceramic sheet is hard and suits rigid support of high-power modules, while BN film is thin and flexible and can conform to curved surfaces and traces — "rigid substrate" versus "flexible heat-spreading film".

### 选择题
Why can a BN film be both insulating and thermally conductive?
- A. BN has an insulating coating on its surface, so it does not conduct
- B. Insulation and thermal conduction are the same thing
- C. The electrons in BN move too slowly to show conduction
- D. hBN conducts heat by lattice phonons and needs no electrons — conduction and insulation come together by nature

答案: D

解析: Thermal conductors such as metals and graphite conduct heat by electrons, hence also electricity; hBN conducts heat by lattice phonons — "phonon conduction plus wide-band-gap insulation" are two properties that come together by nature.

### 接下来学什么
- [[graphite-film]] —— compare against graphite heat-spreading film
- [[tim]] —— compare against thermal interface materials

### 来源
- Industry consensus (as of 2026-10)
