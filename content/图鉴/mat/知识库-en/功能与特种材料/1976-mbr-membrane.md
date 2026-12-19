## 1976. MBR Membrane

- id: `mbr-membrane`
- 主题: `t7`

### 是什么

An MBR membrane is the membrane module in a membrane bioreactor that does the sludge-water separation, usually polyvinylidene fluoride (PVDF) hollow fiber or flat sheet, immersed directly in the aeration tank — the membrane replacement for the secondary clarifier: the sludge does not settle, the membrane filters water from the sludge, the permeate goes straight to reuse, and the footprint is halved; it is the workhorse process of water reclamation plants. It belongs to the immersed, low-pressure branch of water treatment membranes, with pore size of the 0.1 μm class, able to hold back all bacteria and suspended solids and deliver turbidity below 0.1 NTU. Its core feature is biology and separation in one: activated sludge degrades the organics in the tank, the membrane keeps the sludge in the tank, sludge concentration can rise to several times that of the conventional process, and the tank can therefore be made smaller. Module forms include curtain and column hollow fibers and flat sheet cassettes, with suction pumps, aeration scouring and backwash systems alongside.

### 别名

Membrane bioreactor, MBR membrane module, membrane bioreactor

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="MBR membrane: a module of the membrane bioreactor"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">MBR membrane: soaked in the aeration tank</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Replaces clarifier, high sludge</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Workhorse of water reuse</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Sludge filtered, half the footprint</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">MBR membrane: a module of the membrane bioreactor</text></svg>
```

### 一句话

A membrane soaking in the aeration tank — sludge filtered rather than settled, permeate straight to reuse, half the footprint.

### 演示注解

Figure note: the membrane replaces the secondary clarifier at high sludge concentration.

### 正文分点

#### The membrane replaces the secondary clarifier

The last step of the conventional activated sludge process is the secondary clarifier: gravity settles the sludge and the supernatant overflows away. Its trouble is a large footprint, slow settling, and sludge washout when the sludge bulks. MBR puts a membrane in that step: with 0.1 μm pores, sludge, bacteria and suspended solids are all held back, water is drawn off by suction pumps, the sludge stays in the tank, and the effluent no longer depends on settling performance. The flow sheet is thereby shortened — secondary clarifier and depth filtration are dropped and tank volume is smaller; effluent quality is stable, suspended solids approach zero, and it can go straight to disinfection or to a reverse osmosis reuse train. The price is periodic backwash and chemical cleaning of the membrane, aeration energy above the conventional process, and the membrane's own service life and replacement cost. MBR is therefore not an upgraded activated sludge process but a replacement of the separation step, trading energy and membrane cost for footprint and water quality.

#### The dividend of high sludge concentration

Because the membrane keeps the sludge in the tank, sludge concentration can rise: conventional activated sludge commonly sits around 3 g/L, MBR can go above 10 g/L, the workforce in the tank grows, the same tank volume treats more wastewater, volumetric loading rises and footprint shrinks. Sludge age stretches too, slow growers such as nitrifiers accumulate and denitrification is more complete; excess sludge falls relatively and sludge disposal cost follows it down. The dividend has a price: at high concentration oxygen transfer gets harder and aeration must increase, and the membrane surface needs aeration scouring, pushing energy higher again. Operation watches trans-membrane pressure — the real-time indicator of fouling; rising pressure means flux is dropping, so backwash starts or aeration is adjusted, and the chemical cleaning interval is stretched long. This monitoring is the core routine of MBR operation.

#### Fouling and cleaning

Fouling is daily life in MBR: sludge flocs, extracellular polymers and dissolved organics build a cake or gel layer on the membrane, inorganic salts scale and microbes grow and plug the pores, and the symptom is rising trans-membrane pressure and falling flux. The response has three levels: day to day, aeration scouring and intermittent suction (a few seconds on, a few seconds off) slow cake buildup; when pressure reaches a set point, backwash with permeate flushes the surface blockage away; if that does not help, shut down for chemical cleaning, commonly sodium hypochlorite for organics and biofouling and citric acid for inorganic scale, following the membrane maker's chemicals and concentrations. With complete rejection the permeate turbidity is below 0.1 NTU and can go straight to disinfection and reuse. Industry figures for membrane life are commonly three to five years, in practice set by feed quality and whether cleaning is done properly.

#### Process forms and design parameters

MBR splits by module location into immersed and external: the immersed type soaks the membrane in the tank and draws water by suction with aeration scouring, low in energy and small in footprint, and it is the mainstream for municipal and industrial wastewater; the external type pumps the mixed liquor through membrane tubes in crossflow, high in flux and easy to clean but heavy in pumping energy, mostly for small flows or high concentrations. By tank arrangement it splits into integrated and split: integrated builds the membrane tank with the biological tank, compact in flow sheet; split places them separately, convenient for upgrading old plants. Design looks at three figures: design flux (industry figures commonly in the teens to low twenties liters per square meter per hour, chosen by water quality and membrane type), aeration intensity (for oxygen supply and membrane scouring at once), and membrane area with a spare ratio. Integrity is tested before and after installation to find broken fibers and leaks, and this step decides whether the effluent reliably meets standard.

### 使用场景

**什么时候用**

- Municipal wastewater reclamation plants
- High-concentration industrial wastewater treatment
- Reclaimed water reuse and footprint-limited projects
- Landfill leachate and high-concentration hard-to-degrade wastewater —— often combined with nanofiltration and reverse osmosis for advanced treatment
- Decentralized integrated treatment units for villages and scenic areas —— small footprint, easy to leave unattended

**什么时候不用**

- Filtration of low-concentration clean water —— ultrafiltration is more economical
- Feed loaded with hair and fibers without pretreatment —— fibers wrap and break the membrane, so fine screens must come first
- Projects extremely sensitive to aeration energy —— MBR aeration energy is higher than conventional activated sludge

### 容易混淆

- vs **pvdf-uf**：PVDF ultrafiltration is a general water treatment unit (a standalone step), MBR is an integrated process of membrane plus activated sludge —— a membrane unit versus a membrane process.
- vs **nanofiltration**：Nanofiltration does advanced desalination and softening (final polishing), MBR does biological sludge-water separation (main treatment) —— polishing versus main treatment.
- vs **activated sludge process**：The conventional process separates sludge and water by gravity settling in a secondary clarifier, MBR by membrane rejection —— settling separation versus membrane separation; MBR needs a smaller tank and gives better effluent, but costs more in energy and membrane replacement.

### 选择题

Why can MBR halve the footprint?
- A. MBR is a grit chamber
- B. MBM cannot be reused
- C. MBR integrates membrane and biological tank —— replacing the secondary clarifier saves footprint
- D. MBR does not treat wastewater

答案: C

解析: The membrane replaces the secondary clarifier —— sludge concentration rises from 3 g/L to 10 g/L or more, so the biological tank volume shrinks; and sludge-water separation is complete, so the permeate goes straight to reuse.

### 接下来学什么

- [[pvdf-uf]] —— PVDF ultrafiltration membrane comparison
- [[nanofiltration]] —— nanofiltration membrane comparison

### 来源

- Industry consensus (as of 2026-11)
