## 1974. Nanofiltration Membrane

- id: `nanofiltration`
- 主题: `t7`

### 是什么

Nanofiltration membrane is a pressure-driven membrane with a molecular weight cut-off of 200–1000 — the gap between RO and ultrafiltration. Its pores are at the nanometer scale and its surface carries fixed charge (most commercial membranes are negatively charged), so separation is not plain sieving: monovalent ions (sodium, chloride) and small neutral molecules pass, divalent ions (calcium, magnesium, sulfate) are held back by charge repulsion, and organic molecules of a few hundred to a thousand in molecular weight are also retained. Typical operating pressure is in the 0.3–1 MPa band, only about half that of reverse osmosis, so energy consumption and equipment pressure requirements are both lower. The engineered form resembles RO, mostly spiral-wound elements, with hollow fiber and flat sheet as well; models are graded by molecular weight cut-off, salt rejection, pH tolerance range and membrane material. Softening, decolorizing, salt separation and concentration are its four home grounds.

### 别名

Nanofiltration membrane, NF membrane, nanofiltration

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Nanofiltration membrane: selective rejection for softening"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Nanofiltration: between RO and UF</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Charge and pore sieving</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Softening and decolorizing</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Passes monovalent, holds divalent</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Nanofiltration membrane: selective rejection for softening</text></svg>
```

### 一句话

Between RO and ultrafiltration — the softening and decolorizing specialist that passes monovalent ions and holds divalent ones.

### 演示注解

Figure note: charge and pore screening, selective rejection.

### 正文分点

#### Charge and pore, two sieves stacked

Nanofiltration selectivity comes from two mechanisms stacked. The first is pore sieving: the free volume and pores of the active layer are at the nanometer scale, solutes above the cut-off line cannot get through and the smaller they are the easier they pass — that is what a molecular weight cut-off of 200–1000 daltons means. The second is charge repulsion (the Donnan effect): the membrane surface and pore walls carry fixed charge, like-charged ions are repelled and their concentration inside the membrane is low, and to keep electroneutrality part of the counter-ions are dragged along too, so salt passage drops; divalent ions carry more charge and are repelled harder, while monovalent ions are little affected. Only the two mechanisms together give the signature behavior of passing monovalent and holding divalent ions. pH changes the surface charge, so the same membrane has different salt rejection at different pH, and both selection and operation have to bracket pH inside the window.

#### The energy account of low pressure

The biggest selling point of nanofiltration is saving power. Reverse osmosis has to hold back nearly all the salt, so the operating pressure must be far above the osmotic pressure (seawater desalination commonly sits in the 55–80 bar band), while nanofiltration faces brackish water, surface water and process liquors whose osmotic pressure is not high to begin with, and it does not aim at full desalination, so 0.3–1 MPa suffices — pumps, piping and vessels all drop a pressure class, and investment and power consumption are saved together. Beyond the energy account there is a concentration account: by holding back divalent salts and organics while passing monovalent salt with the water, nanofiltration can split salts or purify a liquor, for example separating dye from salt in printing wastewater or concentrating lactose in whey — selectivity that RO cannot do. It is not a cut-down RO: in desalination it is weaker than RO, in selectivity it is finer than RO.

#### The material of a charged nanoscale pore

The separation layer of commercial nanofiltration membranes is mostly polyamide, made much as RO is: interfacial polymerization on a polysulfone ultrafiltration support — a polyamine in the aqueous phase, a polyfunctional acid chloride in the organic phase, and polycondensation at the interface gives an ultrathin active layer in the tens of nanometers. Tuning happens in the formula and the post-treatment: monomer type and ratio set crosslink density and pore size, surface grafting or coating adds charge and adjusts hydrophilicity, and the interfacial polymerization conditions set active layer thickness and defect density. Below the active layer is the support, and below that a nonwoven; the three-layer structure resembles an RO membrane, and the difference lies in how loose or tight the active layer is and in its charge. Cellulose acetate and sulfonated polyethersulfone are also used, with better chlorine resistance and lower flux. When selecting, ask about membrane material, pH and free chlorine tolerance, and the cleaning chemicals allowed.

#### Three uses and the brine-side risk

Engineering uses of nanofiltration fall into three kinds. The first is softening: holding back calcium, magnesium and sulfate so the outlet does not scale easily, either to raise the recovery of a following RO or directly for circulating water and boiler make-up. The second is salt splitting: monovalent salt passes while divalent salt and organics are retained, which is how printing wastewater is split into dye and salt and how mineral liquors are purified. The third is concentration: solutes of a few hundred and up are retained and a dilute liquor is squeezed thicker, common with food and biological liquors. The shared risk of all three is scaling and fouling on the brine side: calcium sulfate and calcium carbonate easily become supersaturated there, so antiscalant is dosed and recovery controlled; organics and microbes are handled by pretreatment and periodic cleaning. Nanofiltration is not a no-pretreatment membrane, and the filtration that should precede it cannot be skipped.

### 使用场景

**什么时候用**

- Drinking water softening and decolorizing
- Dye and salt separation (printing reuse)
- Food desalination and concentration (lactose and oligosaccharides)
- Softening of circulating cooling water and boiler make-up —— hardness removed, part of the salinity kept
- Salt separation and reuse of printing and papermaking wastewater

**什么时候不用**

- Full desalination of seawater —— go to RO
- Feed with persistently high free chlorine —— the polyamide active layer fears chlorine, so dechlorinate first or switch to a chlorine-tolerant material
- Raw water high in suspended solids and COD fed straight to the membrane —— pretreat first or it plugs quickly

### 容易混淆

- vs **ro-membrane**：RO rejects everything and desalinates (high pressure, high energy), nanofiltration rejects selectively (low pressure, softening) —— full desalination versus selectivity.
- vs **pvdf-uf**：PVDF ultrafiltration holds back macromolecules and colloids (pore sieving), nanofiltration also holds back divalent ions (charge sieving) —— pore sieving versus pore plus charge.
- vs **ion-exchange-membrane**：Ion exchange membranes are driven by an electric field (electrodialysis) and carry the ions across; nanofiltration is driven by pressure and screens divalent ions by pore and charge —— electric drive moving ions versus pressure drive screening ions; do not confuse softening with electrodialysis.

### 选择题

What is the mechanism by which nanofiltration lets ions pass selectively?
- A. Nanofiltration rejects everything
- B. Charged nanoscale pores screen by two mechanisms —— divalent ions are held back by charge repulsion, monovalent ions are sieved through
- C. Nanofiltration runs at a higher pressure than RO
- D. Nanofiltration is just ultrafiltration

答案: B

解析: The membrane is negatively charged —— monovalent ions (Na+/Cl-) carry little charge and are let through, divalent ions (Ca2+/SO4^2-) are repelled twice over and held back; pore sieving plus charge repulsion, two mechanisms.

### 接下来学什么

- [[ro-membrane]] —— reverse osmosis membrane comparison
- [[pvdf-uf]] —— PVDF ultrafiltration membrane comparison

### 来源

- Industry consensus (as of 2026-11)
