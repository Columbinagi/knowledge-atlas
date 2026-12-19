## 1780. Lithium Battery Electrolyte

- id: `li-electrolyte`
- 主题: `t7`

### 是什么
A lithium battery electrolyte is an ion conductor of lithium salt (LiPF6) plus organic carbonate solvents plus functional additives - the transport highway on which lithium ions shuttle back and forth between the two electrodes, and the invisible hand behind battery safety and lifetime. It fills the gaps between the separator and the electrode sheets and must satisfy three conditions at once: high enough ionic conductivity, a wide enough electrochemical window, and insulation against electrons. The common system is LiPF6 dissolved in a mixed solvent of carbonates such as EC/DMC/EMC, plus film-forming, flame-retardant and overcharge-protection additives, and the recipe ratio is one of the core secrets of every cell maker. The finished product is a colorless or slightly yellow clear liquid that fears water, heat and light, so the filling step has to be done in a dry room.

### 别名
Electrolyte, lithium salt solution system

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Electrolyte: a lithium salt plus carbonate solvent plus additives conducts Li+ between the electrodes and blocks electrons; the first charge builds an SEI film on the anode that additives keep in shape; it thickens in the cold and decomposes to HF when hot"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Electrolyte: the Li+ highway</text><rect x="30" y="50" width="60" height="80" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="60" y="94" text-anchor="middle" font-size="12" fill="var(--text-2)">Anode</text><rect x="250" y="50" width="60" height="80" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="280" y="94" text-anchor="middle" font-size="12" fill="var(--text-2)">Cathode</text><rect x="90" y="50" width="160" height="80" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 3"/><text x="170" y="62" text-anchor="middle" font-size="12" fill="var(--text-3)">Electrolyte</text><rect x="86" y="50" width="6" height="80" fill="var(--brand)"/><text x="120" y="44" text-anchor="middle" font-size="12" fill="var(--brand)">SEI film</text><line x1="100" y1="90" x2="224" y2="90" stroke="var(--orange)" stroke-width="1.2" stroke-dasharray="4 3"/><polygon points="222,86 222,94 230,90" fill="var(--orange)"/><circle cx="115" cy="90" r="4" fill="var(--orange)"/><circle cx="150" cy="90" r="4" fill="var(--orange)"/><circle cx="185" cy="90" r="4" fill="var(--orange)"/><text x="232" y="44" text-anchor="end" font-size="12" fill="var(--orange)">Li+ passes</text><path d="M160 108 L172 120 M172 108 L160 120" stroke="var(--red)" stroke-width="1.5" fill="none"/><text x="166" y="138" text-anchor="middle" font-size="12" fill="var(--red)">Electrons blocked</text><text x="200" y="158" text-anchor="middle" font-size="12" fill="var(--text-2)">Formula = LiPF₆ + carbonate solvent + additives</text><text x="200" y="176" text-anchor="middle" font-size="12" fill="var(--text-3)">Cold = range loss, heat = HF</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Ions pass, electrons blocked</text></svg>
```

### 一句话
A lithium salt (LiPF6), carbonate solvents and functional additives tune an ion conductor - lithium ions pass freely, electrons are barred; the first charge decomposes an SEI protective film on the anode surface, raised by VC/FEC additives; it thickens in the cold and cuts range, and decomposes to HF when hot - the invisible hand behind safety and lifetime.

### 演示注解
Figure note: the dashed zone in the middle is the electrolyte, the dots on the orange dashed line are lithium ions passing through, the thin brand-colored layer on the anode surface is the SEI film, and the red cross marks where electrons are barred; the bottom line gives the recipe and the two temperature fronts.

### 正文分点
#### Ions pass, electrons are barred
The electrolyte must conduct lithium ions and insulate electrons - otherwise the cell short-circuits internally; LiPF6 supplies the charge carriers, solvents such as EC and DMC dissolve the salt and wet the electrodes, and the recipe is one of the core secrets of every cell maker. The lithium salt dissociates into lithium ions, and the solvent pulls the salt apart and lowers viscosity, the two together setting conductivity; a single solvent rarely balances dielectric constant and low-temperature viscosity, so practice always mixes several. EC forms a good film but has a high melting point, DMC and EMC have low viscosity but poor film formation, and adjusting the ratio balances high and low temperature against film quality. Additives are a small share but carry the film quality of the interface, flame retardance and overcharge protection - the classic small dose with a big job.

#### SEI film is raised by additives
On the first charge the electrolyte decomposes on the anode surface into the SEI film - the film protects the anode and consumes lithium; film-forming additives such as VC and FEC steer the SEI, and the industry consensus is that additives are a small dose with a big job. The SEI is a passivation layer that conducts ions and insulates electrons: with it the electrolyte stops decomposing continuously, but forming it consumes part of the lithium, so first-cycle efficiency cannot reach 100%. The composition and density of the film decide cycling and fast charge - too thin and side reactions get through, too thick and internal resistance rises. Additives such as VC and FEC decompose on the anode surface first and build the film for the bulk solvent, and FEC matters especially for silicon-carbon anodes. The film also slowly reconstructs with temperature and cycling, so raising it is a long-term task.

#### The balance of temperature and safety
In the cold, high viscosity stops the ions from moving (winter range drops); when hot, LiPF6 decomposes into HF that attacks the cathode - wide-temperature electrolytes and additives matched to high-voltage cathodes are two long fronts; the flammability of organic solvents is the root of the push toward solid state. Falling conductivity in the cold is a physical limit: recipes widen the window with low-viscosity solvents and co-solvents, systems patch it with preheating. Heat is worse: LiPF6 itself has limited thermal stability, and the HF from its decomposition attacks the cathode and the SEI, setting up a loop of gas generation, interface decay and heat. High-voltage cathodes also need oxidation of the electrolyte on the cathode surface suppressed, which takes dedicated film-forming and antioxidant additives. Carbonate solvents have low flash points and are an important fuel source in thermal runaway, which is why solid-state batteries are held in such hope.

#### From recipe to filling
At the cell plant the electrolyte is a critical auxiliary used as it arrives: incoming material is checked for moisture and free acid, filling is done in a dry room with controlled dew point, and after filling comes rest for wetting, degassing and sealing. Moisture is the number one enemy - water at ppm level reacts with LiPF6 to form HF, which corrodes the interface and generates gas, so storage, transport and filling are sealed and inert-gas protected throughout. Recipe development runs orthogonal experiments around the three things - salt, solvent, additives - then screens with conductivity, electrochemical window, film formation, high and low temperature and cycling data. Changing the electrolyte recipe for the same cell often means a fresh round of lifetime and safety validation.

### 使用场景
**什么时候用**

- The ion transport medium of liquid lithium batteries (traction, storage, consumer)
- High-nickel NCM and silicon-carbon anode cells - matched film-forming and stabilizing additives needed
- Fast charge and high-rate discharge - low-viscosity solvents and high-conductivity recipes

**什么时候不用**

- The all-solid-state route - a solid electrolyte replaces the liquid system
- Sodium batteries - the lithium salt becomes a sodium salt and the solvent system is similar but different
- Sealed and aviation scenes with hard constraints on flammability - the organic liquid system has too little safety margin
- High-current charging right after a very cold soak - preheat first, or the anode risks lithium plating

### 容易混淆
- vs **li-separator separator**：One carries ions and one blocks dendrites - the electrolyte is the road and the separator the guardrail; short-circuit risk is caught by the separator while ion efficiency is set by the electrolyte.
- vs **solid-electrolyte**：The liquid-versus-solid route contest - liquid is flammable but has high ionic conductivity and good interface wetting; solid is safe but the interface and mass production are still hard.
- vs **electrolyte additive**：One is the body and one the seasoning - additives usually take a very small share of the recipe yet decide interface film quality, flame retardance and overcharge protection; asking about the additive system tells you more than the salt concentration alone.

### 选择题
Electric car range drops clearly in winter. What is the explanation from the electrolyte side?
- A. The electrolyte froze
- B. The electrolyte evaporated
- C. The cathode lost activity
- D. Solvent viscosity rises and ionic conductivity falls in the cold - lithium ion migration slows down and usable capacity and power shrink together

答案: D

解析: The electrolyte does not freeze and fail in the cold, it thickens - falling ionic conductivity degrades the charge-discharge kinetics and the deliverable charge falls; preheating the battery is essentially getting the electrolyte running again.

### 接下来学什么
- [[li-separator]] —— the contrast on the safety line
- [[lfp]] —— the cathode warehouse for the ions

### 来源
- SJ/T 11723-2018《锂离子电池用电解液》(electronics industry standard)
- The lithium salt and solvent system and the SEI mechanism are general industry practice (as of 2026-10)
