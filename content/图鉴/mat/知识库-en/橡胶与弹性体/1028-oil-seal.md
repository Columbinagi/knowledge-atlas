## 1028. Rotary Shaft Oil Seal

- id: `oil-seal`
- 主题: `t3`
- 分类: `c13`

### 是什么
A rotary shaft oil seal is a rotating-shaft sealing ring with a metal skeleton embedded in the rubber lip — "a one-millimeter lip contact band holding a shaft spinning three thousand revolutions per minute", the guardian of engine crankshaft and gearbox shaft ends. Its structure is a three-part assembly: the outer rubber ring does the static sealing and provides installation interference, the middle metal skeleton holds the rubber in shape and prevents distortion during assembly, and the inner lip carries a garter spring that keeps contact pressure steady against the rotating shaft face. It is a contact-type rotary dynamic seal, using an extremely narrow contact band to both block oil and let a lubricating film pass. Common forms are single lip, auxiliary dust lip, and directional types with a return helix, chosen by medium, speed and shaft rotation direction.

### 别名
Oil seal, rotary shaft lip seal, TC oil seal

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Rotary shaft oil seal schematic: a metal skeleton embedded in the rubber lip — the lip contacts the shaft face on a 0.1-0.3 mm wide line plus garter-spring force; the return helix pumps seeping oil back; NBR/ACM/FKM chosen by temperature; shaft roughness and lip wear decide life; simpler and cheaper than a mechanical seal"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Oil seal: a 1 mm lip, a rotary defense line</text><circle cx="130" cy="90" r="50" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="130" cy="90" r="30" fill="var(--brand)" opacity="0.7"/><circle cx="130" cy="90" r="18" fill="var(--surface)" stroke="var(--border)"/><text x="130" y="94" text-anchor="middle" font-size="12" fill="var(--text-2)">Shaft</text><text x="130" y="145" text-anchor="middle" font-size="12" fill="var(--text-3)">Lip contact: 0.1–0.3 mm</text><rect x="252" y="40" width="130" height="76" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="317" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">Sealing triad</text><text x="317" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">Lip line contact + spring</text><text x="317" y="96" text-anchor="middle" font-size="12" fill="var(--text-3)">+ helix pumps back</text><line x1="230" y1="78" x2="250" y2="78" stroke="var(--border)" stroke-width="1.5"/><text x="200" y="130" text-anchor="middle" font-size="12" fill="var(--text-3)">Ra 0.2–0.5: too smooth or too coarse both fail</text><rect x="14" y="150" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="166" text-anchor="middle" font-size="12" fill="var(--text-2)">Crank seal · gearbox shaft · hub bearing</text><text x="200" y="194" text-anchor="middle" font-size="12" fill="var(--text-3)">Temp: NBR 100°C / ACM 150°C / FKM 200°C</text><text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">GB/T 13871 rotary shaft lip seal system</text></svg>
```

### 一句话
A 0.1–0.3 mm line contact at the lip plus garter-spring force: the return helix "pumps" leakage back — a one-millimeter defense line at a shaft end spinning three thousand revolutions per minute.

### 演示注解
Figure note: a sectioned ring shows three layers (outer rubber / skeleton / lip) around the shaft (highlighted center); the right side explains the three sealing elements, and the bottom rows give the compound temperature spectrum.

### 正文分点
#### The Sealing Philosophy of "Line Contact"
Surface contact brings high friction and fast wear; an oil-seal lip touches the shaft face only over a 0.1–0.3 mm wide "line" — contact pressure is concentrated and the oil film is controllable (lubrication without leakage); the balance "within one line" is the whole subtlety of oil-seal design. The pressure on that line comes from two superimposed forces: the interference elasticity of the rubber lip, and the medium pressure pushing the lip tighter onto the shaft face. The higher the pressure, the tighter it hugs, the more reliable the seal — and friction and heat rise with it, which is why oil seals suit only medium-low pressure. Lip elasticity decays with rubber aging and wear, and the spring makes up the decay, so the spring is not an accessory but the energy store of long-term sealing force.

#### The Miniature Pump of the "Return Helix"
The air side of the lip is etched with a spiral return helix — as the shaft turns, the grooves act like a screw pump and push seeping oil "back" into the oil chamber; "let the oil flow back by itself" is the classic application of the hydrodynamic sealing idea. The helix is directional: its hand must match the shaft rotation direction, and if fitted backwards it not only fails to pump back but actively pushes oil out — the easiest mistake with directional seals. It requires long-term one-way rotation; a shaft that frequently reverses either uses a non-directional pattern or accepts a discounted return capability. A small weep at standstill that disappears once running is often the helix at work, not proof that the seal has failed; persistent leakage is the real criterion.

#### Compound Temperature Spectrum and Failure Modes
NBR (100°C) → ACM (150°C) → FKM (200°C): each step up in temperature costs a step up in price; the three failure modes are lip wear (oil film lost), hardening and cracking (over-temperature), and skeleton eccentricity (crooked installation) — "field diagnosis reads the lip wear marks". This spectrum is the industry convention for continuous working temperature; short peaks may go higher, but a compound is not selected by the peak. Medium matters too: NBR resists mineral oil but is poor against synthetic oils and polar solvents; ACM is heat- and oil-resistant yet stiff at low temperature; FKM has the widest chemical spectrum at the highest price. Wear failures mostly trace to shaft roughness and contaminant particles; hardening and cracking are almost always over-temperature or poor heat dissipation. The shape of the lip trace roughly separates one-sided flattening (eccentricity) from full-circumference hardening (over-temperature).

#### Installation and Shaft Surface Matching
Half of an oil seal's life is decided at installation. Press it in vertically with even force — a slight tilt is eccentricity, with the lip tight on one side and loose on the other. Shaft-end chamfers and keyway edges must first be blunted or covered with an installation sleeve, otherwise the lip is cut open as it is pushed over and leaks immediately. Shaft roughness is controlled at Ra 0.2–0.5 — too smooth and the oil film cannot cling, so the lip runs dry; too rough and it files the lip away; concentricity and radial runout between shaft and bore must also be limited on the drawing. A coat of clean working medium on the lip before fitting is safer than grease. When replacing, check the shaft face for scratches and rust spots first — often more effective than buying a more expensive compound; the industry saying "seven parts installation, three parts material" is about exactly this.

### 使用场景
**什么时候用**

- Engine crankshaft front/rear ends, camshaft oil seals
- Gearbox and differential shaft ends, hub oil seals
- Shaft ends of reducers, water pumps and industrial gearboxes (medium-low pressure, continuous one-way rotation)

**什么时候不用**

- High pressure (>0.5 MPa) — mechanical seal
- Static sealing without rotation — O-ring
- Shaft ends with frequent forward-reverse rotation or very high surface speed — both the helix and the lip run hot; use a mechanical or labyrinth seal instead

### 容易混淆
- vs **nbr**：compound versus product — NBR is the most common compound for oil seals; an oil seal is a precision assembly of "skeleton + lip + spring"; "material" and "precision component".
- vs **anti-vibration**：both are metal-rubber composites — an oil seal seals a sliding surface, a mount isolates a vibrating load-bearing surface; completely different jobs.
- vs **oring**：rotary dynamic seal versus static seal — an O-ring seals a fixed or micro-moving face by compression set, an oil seal follows the rotating shaft with lip line contact and a spring; a "ring" and a "lip" have different posts.

### 选择题
After replacing the oil seal, the gearbox still seeps oil. Excluding seal quality, what is the most common installation-side cause?
- A. Too much oil was filled
- B. Scratches on the shaft surface or an off-center seal installation — the lip seals by "uniform line contact"; a scratch tears the lip or an off-center skeleton makes contact pressure uneven, and leakage starts there
- C. Oil temperature is low
- D. The seal color is wrong

答案: B

解析: The sealing precision of an oil seal rests on "shaft surface Ra 0.2–0.5 plus concentric installation" — an installation guide sleeve and a shaft surface check are mandatory when replacing a seal; "seven parts installation, three parts material" is true here.

### 接下来学什么
- [[nbr]] —— the common compound itself
- [[fkm]] —— the high-temperature seal upgrade
- [[hydraulic-hose]] —— another oil-resistant rubber product

### 来源
- GB/T 13871《旋转轴唇形密封圈》 (general)
- General industry convention (as of 2026-10)
