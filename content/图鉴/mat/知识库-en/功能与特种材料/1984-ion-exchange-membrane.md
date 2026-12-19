## 1984. Ion Exchange Membrane

- id: `ion-exchange-membrane`
- 主题: `t7`

### 是什么

An ion exchange membrane is a charged polymer membrane that lets only specific ions through, commonly called a charged sieve: a cation membrane passes only cations and an anion membrane only anions, and it is the core separator of electrodialysis desalination and all-vanadium flow batteries. It belongs to the branch of functional polymer membranes and differs from pressure-driven reverse osmosis and nanofiltration membranes in that the driving force is an electric field rather than pressure — ions migrate directionally in the field, and the fixed charge on the membrane decides who may pass. There are two core features: selectivity comes from the electrostatic repulsion of charged groups, which blocks co-ions; conductivity comes from the counter-ion channels inside the membrane, and the two trade against each other, so choosing a membrane means finding the point on that curve a duty needs. Judging a membrane always comes down to three figures — selective permeability, area resistance and life; the common form is roll or sheet membrane, ordered by web width and thickness, with dedicated grades for chlor-alkali, electrodialysis and flow batteries.

### 别名

Ion membrane, electrodialysis membrane, ion exchange membrane

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Ion exchange membrane: charged selective separator"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Ion exchange membrane: a charged sieve</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Charged groups conduct selectively</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Electrodialysis and flow batteries</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Cations pass, anions blocked</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Ion exchange membrane: charged selective separator</text></svg>
```

### 一句话

A charged sieve — the electrodialysis and flow battery core that passes cations and blocks anions.

### 演示注解

Figure note: charged groups conduct selectively.

### 正文分点

#### The selectivity of fixed charge

Membrane selectivity is not pore sieving but charge sieving: the polymer backbone carries fixed charged groups, sulfonic acid groups are negatively charged and form a cation exchange membrane, quaternary ammonium groups are positively charged and form an anion exchange membrane. The fixed charge inside attracts counter-ions and repels co-ions, co-ions cannot enter, and so cations pass while anions do not. The sulfonic acid cation membrane has good chemical stability, and perfluorosulfonic acid (Nafion type) is the champion of chemical resistance, standing strong acids and oxidation; chemical stability is the lifeline, and Nafion is the industry standard. A good membrane must satisfy three things at once: high selectivity, low resistance, and enough mechanical strength and dimensional stability — the three constrain each other, so choosing a membrane is finding the balance; the denser the charged groups the better the selectivity, but the higher the water content and swelling, and the worse the dimensional stability.

#### The choke point of the all-vanadium battery

Both sides of an all-vanadium flow battery are sulfuric acid solutions of vanadium ions in different valence states, with an ion membrane in between: the membrane must block vanadium ions, or the valences mix across it and self-discharge and capacity fade follow; and it must pass protons, to close the circuit and carry current. The balance between vanadium blocking rate and ionic conductivity is the key to flow battery efficiency — the two trade against each other, and selectivity is efficiency: the denser the membrane the better it blocks vanadium, the higher its resistance, and voltage efficiency falls. Flow batteries therefore use a dedicated vanadium-blocking, proton-conducting membrane, and an ordinary water treatment membrane cannot simply stand in; the all-vanadium system also demands resistance to strong acid and strong oxidation, so area resistance, thickness and chemical stability are all accepted against the electrolyte system.

#### A century of chlor-alkali duty

The chlor-alkali industry electrolyzes brine to make caustic soda, chlorine and hydrogen: chlorine at the anode, caustic soda and hydrogen at the cathode, and the two sides must be separated or chlorine reacts with caustic to form sodium hypochlorite and the product is ruined. The membrane process separates the two compartments with a cation exchange membrane: sodium ions migrate with water from the anode side to the cathode side and chloride ions are held back. The ion membrane of chlor-alkali is the core consumable that has not changed in a century of the caustic industry, a position of one membrane hard to find, and caustic soda depends on it entirely for separation; the membrane must stand strong alkali, chlorine and long life, and is usually a multilayer structure of perfluorosulfonic and perfluorocarboxylic acid. Chlor-alkali membranes also want low water content — high water content keeps alkali concentration from coming up.

#### How a membrane stack is arranged

Electrodialysis stacks tens to hundreds of membrane pairs alternately: cation membrane, dilute compartment, anion membrane, concentrate compartment, repeated. With direct current applied, cations migrate toward the cathode and can only cross cation membranes, anions migrate toward the anode and can only cross anion membranes, ions are carried out of the dilute compartments and concentrated in the concentrate compartments, and that is desalination. Stack efficiency is not only the membrane: spacer flow paths, electrodes, water distribution and operating conditions all affect real desalination rate and energy consumption. The commonest operating troubles are scaling and fouling — calcium and magnesium precipitate on the concentrate side and organics smear the membrane face, resistance rises and efficiency falls; electrodialysis energy roughly follows stack resistance, so a slightly dirty membrane shows up on the power bill, and pretreatment, polarity reversal and chemical cleaning are the routine countermeasures.

### 使用场景

**什么时候用**

- Electrodialysis desalination and concentration
- All-vanadium flow battery separators
- Chlor-alkali ion membrane electrolysis
- Desalination of boiler make-up and process water —— electrodialysis is often combined with reverse osmosis
- Acid and alkali production by bipolar membrane electrodialysis, and acid recovery by diffusion dialysis —— the anion membrane carries acid radicals

**什么时候不用**

- Ordinary water filtration —— pressure-driven membranes fit better
- Retaining uncharged organics, colloids and particles —— not an ion membrane's job; ultrafiltration and nanofiltration fit better
- Strong oxidation, high temperature or strong alkali duty —— ordinary hydrocarbon membranes degrade, so a perfluorinated membrane must be chosen and its life verified

### 容易混淆

- vs **vrf-electrolyte**：The all-vanadium electrolyte is the active material of a flow battery (the charge carrier), the ion membrane is its separator (blocking vanadium, conducting protons) —— electrolyte versus separator.
- vs **nanofiltration**：Nanofiltration is pressure driven (water filtration), the ion membrane is electric-field driven (directional ion migration) —— pressure versus electric field.
- vs **proton exchange membrane (PEM)**：PEM is also a perfluorosulfonic acid membrane, but it serves fuel cells and water electrolysis and demands high proton conductivity and low gas permeation; the ion exchange membrane is the larger family, including anion membranes, chlor-alkali membranes and flow battery membranes —— one class of membrane versus one dedicated branch.

### 选择题

How does an ion membrane pass ions selectively?
- A. An ion membrane only filters, it does not select
- B. An ion membrane is pressure driven
- C. Selectivity of fixed charged groups —— sulfonic acid groups are negatively charged and repel anions while attracting cations through
- D. An ion membrane does not conduct

答案: C

解析: Fixed charged groups (sulfonic acid groups carry negative charge) —— like charges are repelled so anions cannot pass, counter-ions (cations) are attracted through; under an electric field they migrate directionally.

### 接下来学什么

- [[vrf-electrolyte]] —— all-vanadium electrolyte comparison
- [[nanofiltration]] —— nanofiltration membrane comparison

### 来源

- Industry consensus (as of 2026-11)
