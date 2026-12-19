## 867. ESD and Conductive Plastics

- id: `esd-plastic`
- 主题: `t2`
- 分类: `c7`

### 是什么
ESD and conductive plastics are modified plastics that blend conductive fillers such as carbon black into commodity resins such as PP, PE, ABS and PC so that the filler builds a continuous network through the matrix — ordinary plastic is an insulator, and once filled, the compound is sorted by surface resistivity into three bands, anti-static, static-conductive and EMI-conductive, corresponding to three uses: slow discharge, fast discharge and acting as a conductor. Its core feature is that resistivity can be custom-tailored: the filler type and loading alone can span several bands; the other is that the band has to stay put — surface resistivity drifts with humidity, wear and additive blooming, so acceptance watches the band interval rather than any single number. Common forms are pellet compound, sheet and thermoformed sheet, with electronics carriers and packaging liners as the main battlefield.

### 别名
Anti-static plastic, conductive plastic, ESD compound

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="ESD plastics: resistivity tuned to the application"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">ESD plastics: resistivity on demand</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Percolation drop at the threshold</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Anti-static / static-conductive / EMI</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Small tuning near threshold shifts band</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Essential in electronics and explosive areas</text></svg>
```

### 一句话
A compound modified for electrical performance through a carbon-black percolation network, with resistivity tailored to the need.

### 演示注解
Figure note: the carbon-black percolation network — resistivity plunges at the threshold.

### 正文分点
#### The Critical Point of the Percolation Network
Disperse carbon black, carbon fiber, carbon nanotubes or metal powder into a resin: at low loading the particles are isolated from each other, the electrons have no continuous path and the material is still an insulator. At some critical loading the particles just touch and form a three-dimensional network running through the whole part, and the resistivity plunges by several orders of magnitude within a very narrow loading range — that critical point is the percolation threshold. The threshold is set by the aspect ratio and dispersion state of the filler: to reach the same anti-static band, high-aspect-ratio carbon nanotubes need far less than carbon black; poor dispersion with local agglomeration discounts the effective loading. In engineering the threshold is not treated as a constant but tried out set by set for matrix, filler system and molding process, and the formulation sheet states an interval rather than a point.

#### Resistivity Bands Decide the Use
Engineering sorts by surface resistivity, and the band maps straight onto the use. The ten-to-the-ninth-ohm band is anti-static: charge drains slowly, fit for IC trays, tote boxes and thermoformed liners where static must not accumulate yet the discharge must not be too abrupt. The hundred-thousand-ohm band is static-conductive, draining a notch faster, used for conveyor belts, tool handles and fuel or powder lines in explosion-proof workshops — places where one discharge can mean an accident. Below a hundred ohms it enters the EMI-conductive band and can serve as a shielding housing or shielding strip, with shielding effectiveness assessed by a test on the complete unit. One part often carries flame retardancy, chemical resistance and heat resistance requirements on top, so selection sets the band first, then the matrix and filler system.

#### The Price of Carbon Black
The cheapest route is carbon black: low cost, mature process, at the price of black only, with looks and color matching giving way; the more filler, the more visibly impact strength and elongation at break fall, with thin walls and snap fits failing first. White or light-colored anti-static parts take another route — ionic antistatic agents or inorganic conductive fillers, the former building a thin conductive layer by surface migration, the latter costly and hard. There is also an account that is easily overlooked: a conductive filler turns the whole material semi-conductive, so on structural parts that carry high voltage or need insulation the electrical safety margin is actually eaten away. On one part, drain and insulate must be designed in separate zones; explosion-proof and power applications set the band area by area.

#### How to Match the Matrix
The same resistivity band can sit on different matrices; which one to pick depends on what else the part needs: electronics trays and tote boxes mostly use PC/ABS or modified PP — dimensionally stable, impact-resistant, easy to make structural; explosion-proof tools and underground parts favor POM and reinforced PA for rigidity and wear resistance; thermoformed liners and film use PE and PET, cheap and fast to form. Formulations also split into permanent and migratory types: conductive filler added to the bulk is permanent, its effect not decaying with service time; ionic antistatic agents are migratory, working by blooming to the surface, and washing and long storage both weaken them. When flame retardancy or glass-fiber reinforcement is layered on, the formulation must be adjusted together, as several fillers compete for dispersion space.

### 使用场景
**什么时候用**

- IC trays / tote boxes / thermoformed packaging — a must in electronics plants for static protection
- Conveying and tools in explosion-proof workshops — static accumulation is a safety red line
- Carriers and fixtures for semiconductor and panel cleanrooms — choose special grades when low outgassing is required
- Fuel, solvent and powder conveying lines — flow charging must be drained away, and explosion protection is a hard constraint

**什么时候不用**

- Ultra-clean optics and high-cleanliness medical settings — carbon-black bloom and flaking must be assessed
- High-voltage insulating parts — insulation is exactly what is wanted, so electrical modification goes the wrong way
- Light-colored anti-static parts needing long-term washing resistance — migratory antistatic agents get washed off and have a limited life

### 容易混淆
- vs **lszh**：LSZH modifies combustion performance (flame retardancy); an anti-static compound modifies electrical performance (charge draining) — both are modified plastics, but the targets are completely different, and sometimes one formulation has to meet both.
- vs **emi-shielding**：EMI shielding material is a functional assembly (assessed on shielding effectiveness); anti-static plastic is a modified raw material — shielding plastic is the high-band application within the conductive-plastic family, so raw material and functional part are separate cards.
- vs **Conductive coating**：a conductive coating is a downstream step — spraying or brushing a conductive layer on an ordinary plastic part, cheap and available for local treatment, but poor in wear resistance and consistency and failing as soon as it is scratched; anti-static plastic is modified through the bulk, with resistivity through the whole wall thickness, suited to carriers and structural parts used again and again over the long term.

### 选择题
Why does a conductive-plastic formulation care most about holding the filler loading near the percolation threshold?
- A. Regulations require exact control
- B. More filler is cheaper
- C. The percolation threshold is the point where the conductive path switches on — a small adjustment of loading near the threshold crosses several resistivity bands, so the least filler meets the target and both performance and cost win
- D. Carbon black looks good

答案: C

解析: the percolation threshold is the point where the conductive path switches on — below it the resistivity barely changes (insulating), above it the resistivity plunges by several orders of magnitude; tuning the loading near the threshold crosses several resistivity bands, so the least filler reaches the target resistivity and both performance and cost are optimal.

### 接下来学什么
- [[lszh]] —— flame-retardant modification for comparison — low-smoke halogen-free polyolefin
- [[emi-shielding]] —— functional part for comparison — EMI shielding material

### 来源
- Industry-standard conventions (as of 2026-11)
