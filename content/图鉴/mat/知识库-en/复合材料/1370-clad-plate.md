## 1370. Explosive Clad Plate

- id: `clad-plate`
- 主题: `t5`
- 分类: `c21`

### 是什么
Explosive clad plate is a layered metal composite made with explosive as the energy source: a cladding plate and a steel base plate are stacked in parallel with a gap, the charge is detonated on the cladding, and the detonation wave accelerates it to hundreds of meters per second to strike the base at an angle; the collision point forms a metal jet that blows away the surface oxide film, and the two plates weld at once along a wavy interface. It is a solid-state welding route: the parent metals do not melt as a whole, and bond strength approaches the parent metal. The combinations cover titanium, stainless steel, nickel, copper with carbon steel or low-alloy steel, and the product is commonly supplied as "1–3mm cladding + thick steel base", with corrosive medium and structural strength each carried by the cheapest adequate material. Common forms are clad plate and tube sheet, delivered in the as-exploded state after heat treatment and leveling.

### 别名
Explosion-welded clad plate, titanium-steel clad plate, bimetal plate

### 图解
```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Explosive clad plate: a thin Ti cladding on a thick steel base; the wavy interface is a metallurgical bond against shear and peel; the impact jet clears the oxide film; an all-Ti vessel costs several times more"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Clad plate: Ti face, steel bone</text><rect x="30" y="44" width="220" height="16" fill="var(--brand)"/><text x="140" y="56" text-anchor="middle" font-size="12" fill="var(--on-brand)">Ti clad 1–3mm (anti-corrosion)</text><rect x="30" y="60" width="220" height="80" fill="var(--surface)" stroke="var(--border)"/><text x="140" y="104" text-anchor="middle" font-size="12" fill="var(--text-3)">Steel base (load · heat)</text><path d="M30 60 q13 8 27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0" fill="none" stroke="var(--orange)" stroke-width="1.5"/><text x="282" y="64" font-size="12" fill="var(--text-3)">Jet cleans oxide</text><text x="282" y="86" font-size="12" fill="var(--text-3)">Wavy bond: shear</text><text x="282" y="110" font-size="12" fill="var(--text-2)">Bond near parent</text><text x="254.8" y="134" font-size="12" fill="var(--text-2)">Ti-only: far costlier</text><text x="140" y="164" text-anchor="middle" font-size="12" fill="var(--text-3)">Melt zone & brittle phase = quality</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Ti protects, steel bears — each at its thickness</text></svg>
```

### 一句话
Explosive drives a titanium layer onto steel: the impact jet clears the oxide film and the wavy interface bonds metallurgically — the 1–3mm cladding handles corrosion and the thick steel base carries load, compressing an all-titanium vessel's several-times cost into "titanium you can afford".

### 演示注解
Figure note: the thin brand-color strip on top is the titanium cladding, and the orange wave at the steel base is the explosion-welded wavy interface — the interlock that resists shear.

### 正文分点
#### The metallurgical bond of explosive welding
The energy of explosive welding comes from detonation: a charge gap is left between cladding and base, and on firing the detonation wave accelerates the cladding so the plates collide at a small angle and hundreds of meters per second; a metal jet forms ahead of the collision point and blows the oxide films and dirt off both faces, and the fresh metal welds directly under high pressure. The parent metals do not melt as a whole, the interfacial melt layer is extremely thin, heat effect is small and cladding properties are essentially undamaged. Bond strength approaches the parent metal and survives subsequent rolling, leveling and cutting — this is where it is a generation ahead. The price is that process parameters (gap, charge, collision angle and velocity) must be matched to the material combination, the window is narrow, and noise and site requirements are high.

#### Paying for the face, not the bone
The economics is about "paying for precious metal only on the contact face": cladding thickness is chosen by medium corrosion rate and design life, commonly 1–3mm; the base is carbon or low-alloy steel chosen by pressure, temperature and stiffness, its thickness set by pressure calculation. Titanium, nickel and copper cost many times carbon steel per unit weight, and an all-precious-metal vessel is expensive because the whole block is precious metal; clad plate cuts precious-metal use to a small fraction, and the price rises with cladding thickness and cladding difficulty but remains several times cheaper than an all-precious-metal vessel. It is not unconditionally economical either: explosive work has minimum-area and site costs, too thin a base cannot support cladding forming, and complex curved or thin-wall parts are better served by lining or coating.

#### Mechanical meaning of the wavy interface
The explosion-welded interface is not a straight line but a sine wave unfolded along the detonation direction — wavelength and amplitude are set by the collision parameters. The wave brings two gains: the actual bonded area is larger than a flat one, and peaks and troughs interlock, so shear and peel resistance are clearly higher than a flat bond. The risk also sits at the interface: too much collision energy thickens the melt layer, and titanium and iron form brittle intermetallics that lower bond strength instead. The quality core is therefore "bond rate + brittle phase": bond rate is accepted by ultrasonic testing to GB levels, and brittle phase is controlled by the process window — the titanium-steel window is narrower than the stainless-steel one, and that is exactly the pinch.

#### Subsequent working and welding
As-exploded plate must be heat-treated and leveled before delivery: heat treatment relieves explosion residual stress and restores base toughness, its temperature set by the base steel grade, with the expansion difference between cladding and base allowed for in the process to avoid warping after cooling. Cutting is mainly plasma, waterjet or machining; carbon-steel tooling must not touch the cladding side, to prevent iron contamination and local rusting. Welding is the threshold at the user end: cladding welds use matching or one-grade-higher corrosion-resistant filler, transition and base layers are welded separately, and bevel and sequence follow procedure qualification; thinning the cladding directly shortens corrosion life, so the minimum cladding thickness must be marked on the drawing.

### 使用场景
**什么时候用**

- Petrochemical pressure vessels, heat exchanger tube sheets — corrosive medium plus high pressure and temperature
- Seawater electrolysis, flue-gas desulfurization towers — Ti/Ni cladding for corrosion plus steel for load
- Bottom and wall plates of large tanks and towers — large-area strongly corrosive media, welded from panel sizes

**什么时候不用**

- Where cladding must form complex bends — formability is below solid metal
- Small-batch small corrosive parts — lining, coating or solid corrosion-resistant alloy is cheaper
- Thin-wall atmospheric equipment — lining or non-metal protection is cheaper

### 容易混淆
- vs **904l**：solid expensive alloy versus clad plate — 904L is costly all through, explosive clad plate is costly only on the contact face; where the medium is very aggressive and pressure is present, Ti clad plate and 904L often compete side by side in the options table.
- vs **fml**：both are layer composites — FML uses adhesive layers (metal + fiber for mechanical enhancement), explosive cladding is a metallurgical bond (a corrosion-resistant functional layer); the bonding method sets the direction of use.
- vs **hardfacing-plate**：two bimetal plates where the base carries load and the face does the work — the hardfacing plate face is a high-chrome wear alloy, from a few millimeters to over ten, fighting abrasive slurry; the explosive clad face is a corrosion-resistant metal such as titanium, stainless steel or nickel, 1–3mm, fighting corrosive media and pressure.

### 选择题
For a heat exchanger tube sheet, explosive titanium-steel clad plate is chosen over solid thick titanium. The core logic is?
- A. The clad plate conducts heat better
- B. The tube sheet must carry structural stress across tens of millimeters of thickness (steel does it), while the face touching the corrosive medium needs only a few millimeters of titanium (Ti protects) — the explosive metallurgical bond lets the two materials each do its job in one plate, cutting cost several times
- C. Solid titanium is not strong enough
- D. Titanium cannot be made thick

答案: B

解析: "Right material at the right thickness" is the first principle of clad plate — the corrosion layer is sized by corrosion life, the load layer by mechanics; explosive welding provides metallurgical bond strength close to the parent metal, which makes the split design truly work.

### 接下来学什么
- [[904l]] —— the solid corrosion-resistant alloy counterpart
- [[nm400]] —— another steel-plate logic of surface and base division

### 来源
- GB/T 8547 and related titanium-steel clad plate standards system (general)
