## 1844. High-entropy Alloy (HEA)

- id: `high-entropy-alloy`
- 主题: `t7`

### 是什么
High-entropy alloy is an alloy of 4–5 or more principal elements mixed in near-equal proportions (the common industry convention is that each principal element's atomic fraction falls roughly in 5%–35%) - a "multi-principal disordered solid solution", commonly a single-phase face-centered cubic (FCC) or body-centered cubic (BCC) structure, and a paradigm shift of alloy design philosophy from "one principal with many minor" to "multiple principals with equal rights". The question it answers is "when there are enough elements to be disordered enough, will the structure stabilize itself": when the mixing entropy is large enough, a simple solid solution is more stable than intermetallic compounds, and so a metal material with a complex composition and a simple structure is obtained. Common forms include cast ingots and forgings, powder metallurgy billets, additive manufacturing parts and laser cladding coatings. It is still a "reserve material" whose commercialization has just begun.

### 别名
Multi-principal alloy, equiatomic alloy, FCC/BCC high-entropy alloy

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="High-entropy alloy: a conventional alloy's regular lattice with one principal base versus a disordered lattice of five principal elements at near-equal random occupancy; high mixing entropy overpowers compound tendency and solidifies into a single-phase solid solution; distortion strengthening, sluggish diffusion against creep, corrosion and irradiation resistance; refractory NbMoTaW breaks the high-temperature strength record"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">High-entropy alloy: disorder stabilizes</text><rect x="14" y="32" width="180" height="112" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="104" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Conventional: one base</text><circle cx="44" cy="66" r="9" fill="var(--text-3)"/><circle cx="80" cy="66" r="9" fill="var(--text-3)"/><circle cx="116" cy="66" r="9" fill="var(--text-3)"/><circle cx="152" cy="66" r="9" fill="var(--text-3)"/><circle cx="44" cy="90" r="9" fill="var(--text-3)"/><circle cx="80" cy="90" r="9" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="116" cy="90" r="9" fill="var(--text-3)"/><circle cx="152" cy="90" r="9" fill="var(--text-3)"/><circle cx="44" cy="114" r="9" fill="var(--text-3)"/><circle cx="80" cy="114" r="9" fill="var(--text-3)"/><circle cx="116" cy="114" r="9" fill="var(--text-3)"/><circle cx="152" cy="114" r="9" fill="var(--text-3)"/><text x="104" y="138" text-anchor="middle" font-size="12" fill="var(--text-3)">One atom type + solute</text><rect x="206" y="32" width="180" height="112" rx="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/><text x="296" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">HEA: multi-principal</text><circle cx="236" cy="66" r="9" fill="var(--brand)"/><circle cx="272" cy="66" r="9" fill="var(--text-3)"/><circle cx="308" cy="66" r="9" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="344" cy="66" r="9" fill="var(--text-2)"/><circle cx="236" cy="90" r="9" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="272" cy="90" r="9" fill="none" stroke="var(--brand)" stroke-width="1.5"/><circle cx="308" cy="90" r="9" fill="var(--text-3)"/><circle cx="344" cy="90" r="9" fill="var(--brand)"/><circle cx="236" cy="114" r="9" fill="var(--text-2)"/><circle cx="272" cy="114" r="9" fill="var(--brand)"/><circle cx="308" cy="114" r="9" fill="none" stroke="var(--brand)" stroke-width="1.5"/><circle cx="344" cy="114" r="9" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="296" y="138" text-anchor="middle" font-size="12" fill="var(--brand)">5 elements random, one phase</text><text x="200" y="164" text-anchor="middle" font-size="12" fill="var(--text-2)">Mixing entropy beats compounds: more disorder, more stable</text><text x="200" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">Cocktail: distortion, creep, corrosion, irradiation</text><text x="200" y="194" text-anchor="middle" font-size="12" fill="var(--text-3)">Refractory NbMoTaW beats Ni-based strength; brittle, dense</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Myriad compositions: enthalpy-led to entropy-led</text></svg>
```

### 一句话
Five principal elements mixed in near-equal proportions, with mixing entropy large enough to overpower the tendency to form intermetallic compounds - "the more disordered the composition, the more stable the single-phase solid solution"; lattice distortion strengthening, sluggish diffusion against creep, corrosion resistance and irradiation tolerance are the four Cocktail dividends, and refractory NbMoTaW has broken the high-temperature strength record of nickel-based alloys.

### 演示注解
Figure note: the left box is a regular same-color lattice - conventional alloy "one principal with many minor"; the right box has five atom styles randomly placed yet is a single-phase solid solution - what is disordered is the occupancy, what is stable is the structure; the three lines below are the thermodynamic logic with its dividends, and the stumbling blocks.

### 正文分点
#### The thermodynamic logic of "disorder produces stability"
Conventional alloys are "one principal with many minor"; HEA pulls five principal elements to near-equal proportions, and the mixing entropy is high enough to overpower the tendency to form intermetallic compounds, so solidification yields a simple solid solution - "entropy" is where the name comes from: the more "disordered" the composition, the more stable the single-phase solid solution. Thermodynamically, the −TΔS term in ΔG = ΔH − TΔS is amplified: the entropy of random occupancy overpowers the enthalpy gain of ordered compounds. But entropy stabilization relies on high temperature; when the temperature falls or annealing lasts too long, brittle intermetallic compounds (such as the chromium-rich sigma phase) still precipitate - "single phase" is held jointly by composition and process, not innate.

#### The four dividends of the "Cocktail effect"
The "Cocktail effect" means that after multiple elements are mixed, a combined performance appears that no single element can give, along four main lines: lattice distortion (atomic size differences) strengthens the solid solution; sluggish diffusion (multi-element cooperative migration is slow) resists high-temperature creep; compositional complexity brings the possibility of "strength and toughness" rising together; and corrosion resistance plus irradiation tolerance (a complex electronic structure makes the passive film more stable and defects easier to dilute). CoCrFeMnNi (Cantor alloy) rising rather than falling in toughness at liquid nitrogen temperature is a textbook case - the FCC multi-principal solid solution keeps absorbing energy through deformation twinning. But all four are "possible", not "inevitable".

#### The "composition space" is a new gold mine
A five-element system alone, divided at equal proportions, already gives tens of thousands of combinations; add proportions and heat treatment, and the traditional empirical table of "try one, record one" is thoroughly obsolete. Work now starts with computation: CALPHAD, first principles and machine learning first screen out compositions likely to be single-phase, then additive manufacturing or arc melting quickly makes samples for verification. The high-temperature strength of refractory high-entropy alloys (NbMoTaW) breaks the nickel-based record, but room-temperature brittleness and high density remain the main stumbling blocks: the harder to melt, the harder to deform, and complex parts currently rely mainly on powder metallurgy and additive manufacturing.

#### Manufacturing routes and cost
The preparation route decides which forms it can take. Laboratories mostly use arc melting: repeated re-melting in a water-cooled copper crucible ensures compositional uniformity, followed by homogenization annealing to remove dendritic segregation. For dense large billets, use powder metallurgy (ball-milled powder plus hot pressing or spark plasma sintering) or vacuum melting plus forging; for coatings and near-net-shape parts, rely on laser cladding and laser powder bed fusion - rapid solidification is instead suited to suppressing segregation. Cost is the biggest weakness: Co, Ni and refractory metals are expensive, melting and machining are both difficult, and quotations are usually several times those of ordinary alloys.

### 使用场景
**什么时候用**

- Exploration of ultra-high-temperature components (refractory HEA), low-temperature strong and tough structural parts (Cantor system)
- Irradiation-resistant nuclear structures, wear-resistant and high-entropy coatings (laser cladding)
- Extreme conditions where conventional alloys hit their ceiling, such as very low temperature and strong irradiation
- Critical parts in small batches that need strength, toughness and corrosion resistance at once

**什么时候不用**

- Conventional structural parts - cost and process maturity cannot beat conventional alloys
- Batch commercialization is still in the verification period - understand it as a "reserve material"
- Large-volume civil parts - grades and heat treatment are not yet standardized
- Occasions that rely on mature welding and machining handbooks

### 容易混淆
- vs **gh4169**：Two generations of design philosophy - the nickel-based superalloy "carefully tunes dozens of additions around one principal", HEA "mixes multiple principals in equal disorder"; the superalloy is a "finely tuned recipe", HEA is "breaking ground in a new composition space".
- vs **amorphous-alloy**：The difference between amorphous and "high-entropy crystalline" - metallic glass deliberately quenches fast to avoid crystallization (a disordered structure), HEA stably crystallizes into a single-phase solid solution (an ordered lattice with disordered occupancy); two ways of being "disordered".
- vs **high-entropy ceramics**：Both follow the "entropy stabilization" idea but the object differs - ceramics are intrinsically brittle and can only be sintered into shape; metals live by solid-solution strengthening and plastic deformation.

### 选择题
Why do five near-equiatomic principal elements not form intermetallic compounds but a simple solid solution?
- A. The elements are mutually affine
- B. It is pure coincidence
- C. Cooling is too fast for the reaction to happen
- D. High mixing entropy lowers the Gibbs free energy of the system - the entropy term from random occupancy of multiple elements exceeds the enthalpy gain of compound formation, and "the more disordered, the more stable" is a counterintuitive thermodynamic victory

答案: D

解析: Phase selection is decided by the Gibbs free energy ΔG=ΔH−TΔS - the mixing entropy of five elements dissolving randomly is enormous, and at high temperature the TΔS term overpowers the enthalpy term of forming ordered compounds, so the solid solution wins; "high entropy" is not rhetoric but a thermodynamic quantity, and this is the paradigm shift of materials design from "enthalpy-led" to "entropy-led".

### 接下来学什么
- [[gh4169]] —— the design contrast with conventional superalloys
- [[amorphous-alloy]] —— the boundary with another "disordered metal"

### 来源
- High-entropy alloys (Cantor/Yeh systems): research and applications are common industry practice (as of 2026-10)
