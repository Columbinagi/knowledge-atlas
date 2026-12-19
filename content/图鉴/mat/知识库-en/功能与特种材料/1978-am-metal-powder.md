## 1978. Metal AM Powder

- id: `am-metal-powder`
- 主题: `t7`

### 是什么

Metal AM powder is the feedstock of metal 3D printing: atomization breaks molten metal into droplets that condense into fine spherical powder, which is then sieved into the particle size grades a printer can use — the ink of laser layer-by-layer sintering: fine 15–53 μm powder pairs with laser powder beds, coarse 45–106 μm powder pairs with electron beams, sphericity decides whether spreading is even and whether the build is dense, coarse powder gives efficiency and fine powder gives precision. It belongs to the strictest branch of powder metallurgy powders: what is also called metal powder for pressing and sintering is irregular in shape and cheap, while printing wants spherical, low-oxygen, narrow-cut powder. There are three core features: high sphericity, so the powder flows like sand when spread; low oxygen, with the red line for titanium alloy powder at no more than 0.15%; and good lot-to-lot consistency, so the same printer changes lots without changing parameters. The main families are titanium alloys, stainless steels and aluminum alloys, with nickel-based superalloys and copper alloys also ramping up. Delivery form is sealed drums under inert gas protection.

### 别名

3D printing metal powder, additive powder, AM powder

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Metal AM powder: spherical atomized powder"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Metal AM powder: ink of laser printing</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Spherical powder, layer melting</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Titanium implants, aerospace</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Sphericity decides success or failure</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Metal AM powder: spherical atomized powder</text></svg>
```

### 一句话

The ink of laser printing — a metal powder whose sphericity decides success or failure.

### 演示注解

Figure note: spherical powder spread in layers and melted.

### 正文分点

#### The threefold account of sphericity

Sphericity buys three things. The first is flowability: the spreading blade drags a layer of powder tens of micrometers thick across the bed, and the powder has to roll over like dry sand; spherical powder has little friction, while irregular powder bridges and leaves pits, and the layer comes out uneven. The second is apparent density: spherical powder packs with fewer voids, so the same volume holds more, and after laser melting the shrinkage is even and porosity low. The third is build density: irregular particles interlock poorly and wet and spread badly when melted, leaving unbonded spots and gas pores, so density will not come up. Conversely, powder with poor sphericity brings satellites and hollow particles, the former disturbing spreading and the latter leaving gas pores in the melt pool. Layer thickness is usually a few times the median particle size: the SLM process takes 15–53 μm and the EBM process 45–106 μm — the cut is chosen by heat source type.

#### Particle size matched to the process

The powder-making route sets the grade. Gas atomization is the mainstream: a stream of molten metal is broken by high-pressure argon into fine droplets that spheroidize and condense in flight; output is large and cost low, but the fine fraction yield is limited, satellites and a few hollow particles are common, and oxygen content depends on the atomizing medium and post-treatment. Water atomization is cheaper, but the powder is irregular and high in oxygen, mostly used for pressing and sintering, not for printing. The rotating electrode process is the high-end route: a metal rod spins fast, its end face is melted by a plasma arc, and centrifugal force throws droplets that spheroidize; sphericity is high, satellites few and oxygen low, at the cost of a low fine fraction yield and high cost; plasma spheroidization instead remelts irregular powder into spheres to upgrade it. When selecting, match the particle size grade to the printer: laser powder beds want fine powder, while electron beams and directed energy deposition can take coarser grades.

#### The red line of oxygen content

Oxygen is the number one enemy of metal powder, and titanium alloys are especially sensitive. Oxygen is a solid-solution strengthener in titanium: as content rises, strength goes up while ductility and toughness come down, printed parts turn brittle and fatigue performance suffers; powder can pick up oxygen and moisture at storage, sieving, printing and recycling. Hence the oxygen red line for titanium powder is no more than 0.15%, and an out-of-spec lot is scrapped outright — note this is a powder figure, not a part figure. Printing itself runs under inert atmosphere, but powder bed exposure and repeated reuse of reclaimed powder let oxygen creep up, so reclaimed powder is blended with new powder at a set ratio and oxygen is measured periodically. Aluminum powder carries another risk: fine aluminum powder is highly reactive and a dust cloud can explode, so powder cleaning must guard against static and airborne dust. Nickel-based superalloys tolerate more than titanium but still need control — oxide inclusions become defects.

#### Powder circulation and inspection

After a build, the unmelted powder is reclaimed: cleaned, sieved to remove coarse particles and inclusions, then blended with new powder at a ratio and reused. There is no unified red line for reuse count; it depends on whether oxygen, particle size distribution and flowability are still inside the window — reused powder gains fines, gains satellites and slowly accumulates oxygen, so the industry practice is blend new plus test periodically, keeping the reuse ratio inside what the process has qualified. Inspection items generally include particle size distribution, morphology and sphericity, apparent and tapped density, Hall flow rate, oxygen content, plus chemical composition and impurities. Each lot ships with a COA, and critical parts also get a process test block. Buying powder is not just buying chemistry: it is buying whether this lot spreads and builds stably — lot consistency is often worth more than any single figure.

### 使用场景

**什么时候用**

- SLM/LBM selective melting printing
- Titanium alloy implants and aerospace parts
- Stainless steel tooling and rapid mold making
- Conformal cooling mold inserts —— internal channels formed in one piece, cooling even
- Small batches of complex structures and rapid spares —— mold cost saved

**什么时候不用**

- Press-and-sinter powder metallurgy —— different particle size and process
- Large volumes of simple parts —— casting, forging and machining are cheaper
- Large solid parts —— printing is slow and residual stress and distortion risk is high

### 容易混淆

- vs **pm-iron**：Iron-based powder metallurgy parts are formed in one press (press and sinter), AM powder is melted layer by layer by laser (print forming) —— die forming versus additive forming.
- vs **alsi10mg**：AlSi10Mg (320) is an aluminum alloy grade for additive use (the material itself), AM powder is a system in powder form (powder making and size classification) —— a grade versus a powder form.
- vs **gas-atomized powder versus rotating electrode powder**：Both are called AM powder: gas atomization gives large output and low cost but more satellites and hollow particles; rotating electrode powder is higher in sphericity and lower in oxygen, and dearer —— the volume grade versus the high-end grade.

### 选择题

Why must the powder be spherical?
- A. Printing powder is crushed irregular powder
- B. Powder shape does not matter
- C. Printing powder can only make aluminum parts
- D. Spherical powder rolls and spreads evenly, and shrinks evenly on laser melting —— irregular powder spreads unevenly, bridges and leaves pores, and density will not come up

答案: D

解析: Spherical powder rolls and spreads evenly plus shrinks evenly on laser melting —— irregular powder spreads unevenly, bridges and leaves pores, and density will not come up; satellite and gas atomization are the spherical mainstay.

### 接下来学什么

- [[pm-iron]] —— iron-based powder metallurgy part comparison
- [[alsi10mg]] —— AlSi10Mg comparison

### 来源

- Industry consensus (as of 2026-11)
