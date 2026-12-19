## 1753. Silver-coated Copper Powder and Paste

- id: `silver-coated-copper`
- 主题: `t7`

### 是什么
Silver-coated copper powder is a composite conductive powder that puts a silver shell on copper powder - the copper core carries the cost and the silver shell handles conduction and oxidation resistance. The shell is only a micron or less thick, yet it turns copper price, silver skin into a volume process: HJT photovoltaic low-temperature paste uses it to bring silver content all the way from 100% down to 10%–30%, which makes it the volume workhorse of silver reduction for heterojunction cells, and it is also used in low-cost conductive and shielding pastes. It belongs to composite powders: silver is deposited on the copper surface by chemical plating, the shell cuts oxygen off from copper, and during sintering silver-to-silver contacts form conductive necks; silver content, particle morphology and shell integrity are the three key parameters that together decide sheet resistance, printability and cost. Where it is used is mostly where conduction is enough and silver must be saved.

### 别名
Silver-coated copper, silver-plated copper powder, silver-clad copper powder

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Silver-coated copper powder structure: the copper core carries conduction and cost, the thin silver shell handles oxidation resistance and the sintered conductive neck, and dropping silver content from 30% to 10% is the cost-reduction curve"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Ag-coated Cu: copper price, silver skin</text><circle cx="90" cy="90" r="44" fill="var(--orange)"/><circle cx="90" cy="90" r="26" fill="var(--brand)"/><text x="90" y="87" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-brand)">Cu core</text><text x="90" y="102" text-anchor="middle" font-size="12" fill="var(--on-brand)">Conducts·cheap</text><text x="152" y="80" text-anchor="middle" font-size="12" fill="var(--text-2)">Ag shell</text><text x="172" y="95" text-anchor="middle" font-size="12" fill="var(--text-3)">Oxide-free</text><line x1="136" y1="90" x2="118" y2="90" stroke="var(--border)" stroke-width="1.5"/><rect x="210" y="52" width="160" height="76" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="290" y="74" text-anchor="middle" font-size="12" fill="var(--text-2)">Silver content ladder</text><text x="290" y="94" text-anchor="middle" font-size="12" fill="var(--text-3)">30% → 20% → 10%</text><text x="290" y="112" text-anchor="middle" font-size="12" fill="var(--text-3)">10% grade in volume production</text><rect x="14" y="176" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="190" text-anchor="middle" font-size="12" fill="var(--on-brand)">Each step down is profit: paste cost drops</text><text x="200" y="211" text-anchor="middle" font-size="12" fill="var(--text-3)">Paired with 0BB: one cuts price, one cuts use</text></svg>
```

### 一句话
A silver layer is plated on a copper core - conduction and oxidation resistance belong to the silver shell, cost belongs to the copper core: the workhorse that brings HJT paste down to 10% silver content.

### 演示注解
Figure note: the orange ring on the left circle is the electroless silver shell and the core inside is copper; the staircase on the right is the cost-reduction path as silver content falls - each step matches one iteration of powder and paste formulation.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Cu powder core</b><small>Conductor + main cost</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>Ag shell</b><small>Electroless plated, oxidation-proof</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="3"><b>Low-temperature paste</b><small>With glass phase + organic vehicle</small></div>
</div>
```

1. Copper powder core：Flake or spherical copper powder carries the conductive skeleton and most of the volume - copper conductivity is in the same class as silver while the price is an order of magnitude lower
2. Electroless silver shell：Silver is deposited on the copper surface by displacement or reduction, a micron or less thick - the shell cuts oxygen off from copper, and on sintering silver-to-silver contacts form conductive necks
3. Paste making：The powder is mixed with a low-temperature glass phase and an organic vehicle into an HJT low-temperature curing paste - powder morphology and shell integrity decide printability and sheet resistance

### 正文分点
#### Why not use copper powder directly
Copper oxidizes within seconds in air or in a sintering atmosphere, and cuprous oxide is an insulator - contact resistance between particles climbs and the conductive network simply breaks. Copper conductivity is in the same class as silver and the price is lower, so the temptation to conduct with copper never went away; what always blocked it was never conductivity but oxidation. The job of the silver shell is to be the rust-proof coat: oxidation slows to negligible and the sintered neck conducts through silver-to-silver contacts. That is the watershed of whether copper can be used, and the starting point of every formulation iteration in silver-coated copper; from powder shipment to the moment before printing, everything revolves around this shell.

#### Silver content is the horizontal axis of the cost curve
The thinner the shell the lower the silver content - going from 30% to 20% and then to 10% drops the paste unit price one step each time, while sheet resistance and solderability risk rise one step. The difficulty of a thin shell is being thin and continuous: too thin a plating easily develops pinholes and damage, and once copper shows through all is lost. So the moat of a powder maker is thinner yet still connected, earned through plating process and particle morphology control. The 10% grade entered mass production from the second half of 2025 and is the current mainstream balance point; downstream paste makers then adjust the glass phase and organic vehicle to silver content and sheet resistance.

#### Paired with 0BB
Silver-coated copper cuts the unit price of the paste while 0BB (busbarless technology) cuts the amount used - fingers become finer and more numerous, busbars disappear, and the paste weight per cell falls. 0BB makes fingers finer and therefore demands more printability and finer-line forming from the paste: too coarse a powder clogs the screen and breaks lines, so fine particle size and narrow distribution are the hard targets for powder of this era. Only the two moves together bring the silver cost of HJT level with conventional routes, and neither alone is enough. That is also why, whenever the industry talks about silver reduction, powder and printing always go into one accounting table.

#### Two hurdles of reliability
The copper-silver potential difference makes broken spots in the shell into galvanic sites, and under damp-heat aging electrochemical corrosion is possible; copper ions migrating under an electric field can degrade insulation. The fewer the broken spots the safer it is, so shell integrity, flex resistance and resistance to inter-particle rubbing all sit on the inspection list. The spread of silver-coated copper is therefore one piece with package moisture blocking and cell structural design - keep moisture outside and the galvanic cell has no electrolyte; hold the field stress down and migration slows. Cost reduction in materials always comes tied to a reliability account.

### 使用场景
**什么时候用**

- Low-temperature curing paste for HJT heterojunction photovoltaic cells - the main battlefield, at 10%–30% silver content
- Low-cost conductive adhesive and EMI shielding coating - where resistance is not extremely critical
- A cost-reduction substitute for RF shielding and printed electronics
- Low-temperature curing conductive tracks - where the substrate cannot take heat

**什么时候不用**

- High-temperature co-firing systems - copper oxidizes even harder at high temperature and the silver shell cannot protect it, so use silver or nickel directly
- High-reliability chip-level interconnection - silver migration and long-term aging data are insufficient, and chip interconnection still uses pure silver paste or solder
- Long-term outdoor high-humidity modules - a broken shell carries electrochemical corrosion risk, so assess package moisture blocking first

### 容易混淆
- vs **silver-paste**：Conductive silver paste is the all-silver system - lowest resistance and the thickest reliability data, but silver is paid for by the gram; silver-coated copper is the reduced-silver version, giving up some sheet resistance for a large cut in cost, which is exactly how the photovoltaic cost account is done.
- vs **sac305**：One is sintering and the other is fusion welding - silver-coated copper paste sinters into a conductive network at low temperature, while solder melts into an alloy joint above its melting point; conductive powder carries no load and a solder joint must, so they are two parallel connection routes.
- vs **pure silver paste and pure silver powder**：Pure silver is the all-silver system - lowest sheet resistance and the thickest reliability data; silver-coated copper is the copper core plus silver shell cost substitute, where lower silver content means cheaper and riskier. The two are grades of one ladder.

### 选择题
HJT cell paste replaces pure silver with silver-coated copper powder. The core chemical obstacle is?
- A. The copper surface oxidizes very easily into insulating cuprous oxide, so contact resistance between particles climbs - a silver shell must therefore block oxygen
- B. Copper is too expensive
- C. Copper does not conduct
- D. The silver shell is for good looks

答案: A

解析: Copper conductivity is in the same class as silver and copper is not expensive; the whole problem is oxidation - copper oxidizes into insulating cuprous oxide within minutes and the conductive network breaks at particle contacts; the electroless silver shell separates copper from oxygen and the sintered neck conducts through silver-to-silver contacts. That is the entire meaning of the skin in copper price, silver skin.

### 接下来学什么
- [[silver-paste]] —— the contrast: the all-silver system itself
- [[sac305]] —— the contrast: sintering conduction against fusion welding
- [[emi-shielding]] —— the application: low-cost conductive filler for shielding coatings

### 来源
- Common industry practice (as of 2026-11: 10% silver-coated copper paste entered volume production and was adopted into HJT)