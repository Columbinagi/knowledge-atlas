## 1854. Hemodialysis Membrane

- id: `dialysis-membrane`
- 主题: `t7`

### 是什么
Blood dialysis membrane is a polyethersulfone (PES) hollow-fiber membrane - "the filter layer of the artificial kidney": the pore size blocks blood cells and passes toxins, the medical lifeline that cleans blood three times a week. It is not a flat membrane but tens of thousands of hollow fibers (inner diameter on the order of about 200 μm) bundled and packaged in a cylinder to make a dialyzer: blood flows in the fiber lumen, dialysate flows outside, and the two exchange across the fiber wall - the pore size on the wall is about 1–3.5 nm, exactly in the window where "small-molecule toxins pass, blood cells and albumin do not". It must satisfy three mutually pulling requirements at once: clearing toxins fast, blocking useful proteins strictly, and contacting blood without provoking coagulation and complement activation. Polyethersulfone is the mainstream material, with polysulfone, cellulose acetate and polyacrylonitrile systems also present; the common form is a finished dialyzer, single use.

### 别名
Dialysis membrane, hollow-fiber dialysis membrane, hemofiltration membrane

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Hemodialysis membrane: a PES hollow-fiber membrane that blocks blood cells and passes toxins"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Dialysis membrane: the artificial kidney's filter layer</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">PES hollow fiber · pore size about 1–3.5 nm</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Blocks blood cells, passes toxins - cleans blood three times a week</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Core consumable of hemodialysis and CRRT</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">YY 0053 related system (general)</text></svg>
```

### 一句话
Pore size blocks blood cells and passes toxins, the medical lifeline that cleans blood three times a week.

### 演示注解
Figure note: polyethersulfone hollow fibers · pore size about 1–3.5 nm.

### 正文分点
#### The "molecular sieve" of the hollow-fiber membrane
Pore size of about 1–3.5 nm sits exactly between toxin molecules and blood cell sizes - toxins pass, blood cells are held back. On the concrete scale: small molecules such as urea and creatinine are only tens to a hundred-odd daltons and cross freely; albumin is a 66 kDa globular protein with a hydrated diameter of about 7 nm and is kept inside; red blood cells are micrometer-scale and not even in the same order of magnitude. So the grading of a dialysis membrane is not "the denser the better" but "the window must be right" - if the window is too small, middle-molecule toxins cannot be cleared; if too large, albumin and nutrients leak out and the patient grows weaker with every session. High-flux membranes simply make this window more permeable, so that middle molecules such as β2-microglobulin can also be cleared.

#### "Diffusion + convection" of toxin clearance
Diffusion clears small molecules (driven by concentration gradient), convection clears middle molecules (driven by transmembrane pressure) - the two mechanisms complement each other in clearing toxins. Diffusion is the main force: toxin concentration is high on the blood side and low on the dialysate side, molecules cross the membrane down the concentration gradient, and the clearance rate depends on membrane area, pore size and flow on both sides; convection relies on "water drag", applying a transmembrane pressure difference so water squeezes through carrying solutes along, more effective for middle molecules (such as β2-microglobulin) - that is the principle of hemodiafiltration (HDF). Clinically, indicators such as clearance rate and Kt/V judge whether one treatment is enough; membrane area, blood flow and dialysate flow are all adjustable parameters - the membrane is only hardware, the prescription decides how much it delivers.

#### Biocompatibility (coagulation and complement activation)
Polyethersulfone membranes are "low coagulation, low complement activation" - biocompatibility is the core indicator of blood-contacting materials, and a problem there is a medical accident. Once blood contacts a foreign surface, two pathways start: the coagulation system (platelet adhesion, thrombus) and the complement system (C3a and C5a release, causing leukocyte activation and inflammation); the more hydrophilic the membrane surface, the more "water-like", the less protein adsorbs and the milder the activation. PES membranes are therefore often hydrophilized (blended with polyvinylpyrrolidone and the like), with surface charge and roughness controlled. Sterilization method also affects performance: steam, irradiation and ethylene oxide each have trade-offs; the finished product follows the medical device registration file, is single use and not reused.

#### Membrane material family and modification
The dialysis membrane material is a small family: polyethersulfone (PES) and polysulfone (PS) are mainstream, with good film-forming properties, heat and chemical resistance, steam sterilizability and narrow pore-size distribution; cellulose acetate (CA) is hydrophilic and low cost, but weaker in chemical and heat resistance; polyacrylonitrile (PAN) and polymethyl methacrylate (PMMA) are mostly used for specific purposes such as high-flux or adsorptive membranes. Modification directions are mainly three: hydrophilization (less protein adsorption and complement activation), higher flux (larger pores, thinner walls), and giving adsorption capacity (grafting functional groups to clear specific toxins). In one dialyzer, membrane area, fiber inner diameter, wall thickness and pore-size distribution jointly determine the clearance spectrum; selection looks at "the whole set of parameters", not a single material name.

### 使用场景
**什么时候用**

- Hemodialyzers (HD/HDF)
- Continuous renal replacement therapy (CRRT)
- Plasma separation and exchange
- Maintenance hemodialysis (HD) and hemodiafiltration (HDF) for end-stage kidney disease
- Continuous renal replacement therapy (CRRT) for critical illness such as sepsis and acute kidney injury

**什么时候不用**

- Coagulation risk - heparin anticoagulation needed
- High protein-bound toxins - clearance low
- Occasions that must clear large protein molecules or cell components - the dialysis membrane pore is not enough, that is the job of the plasma separation membrane
- Patients without anticoagulation conditions - blood contacting the membrane still coagulates, so heparin and other anticoagulation regimens must be coordinated

### 容易混淆
- vs **pvdf-uf**：Ultrafiltration membranes "screen water treatment", dialysis membranes "screen toxin molecules in blood" - same principle, different medium.
- vs **ro-membrane**：RO membranes "block salt and pass water", dialysis membranes "block cells and pass toxins" - the pore-size division of labor between water treatment and blood purification.
- vs **plasma separation membrane**：Both are blood-contacting membranes, with pore sizes one order of magnitude apart - the plasma separation membrane has pores of about 0.2–0.6 μm, lets whole plasma through and blocks only blood cells, and is used for plasma exchange; the dialysis membrane has nanometer pores, passes only small molecules and some middle molecules, and blocks albumin. One "separates plasma", the other "clears toxins" - completely different uses.

### 选择题
How does the dialysis membrane pore size "block blood cells and pass toxins"?
- A. Pore size about 1–3.5 nm: urea and creatinine pass freely, albumin and red cells are blocked
- B. Pores uniformly 1 nm, only water passes
- C. Surface charge attracts toxins, unrelated to pore size
- D. Pores open and close automatically with blood pressure

答案: A

解析: Pore size about 1–3.5 nm: urea (0.06 nm) and creatinine (0.13 nm) pass freely; albumin (7 nm) and red cells (7 μm) are blocked.

### 接下来学什么
- [[pvdf-uf]] —— the boundary with ultrafiltration
- [[ro-membrane]] —— the reverse osmosis contrast

### 来源
- YY 0053 hemodialyzer related system (general)
