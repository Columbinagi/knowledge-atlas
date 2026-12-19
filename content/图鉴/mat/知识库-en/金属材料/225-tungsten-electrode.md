## 225. Tungsten Electrode

- id: `tungsten-electrode`
- 主题: `t1`
- 分类: `c5`

### 是什么

A tungsten electrode is the non-consumable electrode in a TIG (argon-arc) welding torch — tungsten melts at about 3422°C, the highest of any metal, so an arc at tens of thousands of degrees does not melt it. In welding, current flows through the tungsten rod while the workpiece forms the return path, the arc burns between the tungsten tip and the workpiece, and filler wire is fed into the pool separately. Pure tungsten resists burning, but its electron work function is high, arc starting is hard and current-carrying capacity is limited, so what is actually used is tungsten rod doped with a small amount of rare-earth oxide: cerium oxide, lanthanum oxide, thorium oxide and others added at a few percent, which lowers the work function and makes arc starting easier, the arc steadier and burn-off smaller. The tip is color-coded by dopant type, and diameters run from under a millimeter to several millimeters, chosen by current and workpiece thickness.

### 别名

TIG tungsten electrode, TIG tungsten needle, tungsten rod

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Tungsten electrode: overview (general)"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Tungsten electrode: the arc-welding igniter</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Melting point 3422°C — highest of metals, holds the arc</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Rare-earth oxide doping — low work function, easy arc start</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Color codes: ceriated / lanthanated / thoriated</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Tip grinding angle matched to current</text></svg>
```

### 一句话

An arc igniter with a melting point of 3422°C, oxide-doped for easy starting and low burn-off

### 演示注解

Figure note: A melting point of 3422°C — the highest of the metals, which is what lets it hold the arc.

### 组成结构

```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>W base</b><small>The tungsten rod body — mp 3422°C, highest of metals</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="2"><b>Oxide doping</b><small>CeO2/La2O3 at a few percent — lowers work function and burn-off</small></div>
</div>
```

1. W base：The body that emits electrons at high temperature and resists burning — purity and density are the foundation
2. Oxide doping：Rare-earth oxide dispersed to lower the work function — the source of the starting and current-carrying families; the color code is the dopant type

### 正文分点

#### Melting point is the capital

Arc column temperature can reach tens of thousands of degrees; any low-melting metal put there would instantly melt away and contaminate the weld. Tungsten melts at about 3422°C with a still higher boiling point, one of the few metals that can steadily emit electrons in such an environment. At high temperature the electrode feeds current into the arc by thermionic emission; the tip runs hot while the body stays solid, hence "non-consumable"; the electrode burns off only slowly, so its shape and tip angle hold for a long time and weld quality stays stable. Another advantage is stable emission and an easily maintained arc; the drawback is brittleness — the tip cracks and spalls under thermal shock, which is why tip shape and grinding quality bear directly on the weld.

#### The families made by oxide doping

Pure tungsten (green tip) has a high work function, needs a higher voltage to start, and is limited in current capacity and burn resistance; it is now used mostly for special cases. Ceriated tungsten (WC20, grey tip) and lanthanated tungsten (gold tip) carry a little rare-earth oxide, which clearly lowers the work function: starting voltage is lower, the arc steadier and burn-off smaller — they are today mainstream. Thoriated tungsten (red tip) was once the best performer, but thorium oxide is radioactive and its dust and fume carry health risk, so it has been progressively replaced by ceriated and lanthanated grades. Doping is usually at the few-percent level; different proportions give different current capacity and starting behavior — the color code is the common language of this family, so check the color first when changing electrodes.

#### Tip grinding matched to current

The tip shape sets how concentrated the arc is: a narrow cone angle concentrates the arc and starts easily, suited to low current and thin plate; a blunt angle or a flat tip burns off slowly, suited to high current and thick plate. Grind along the electrode axis; grinding across it leaves ring-shaped grooves and the arc wanders along them, throwing the weld off line. DC electrode-negative (electrode on minus, workpiece on plus) is the standard setup for steel, stainless and titanium: most of the heat lands in the workpiece and the electrode does not overheat; aluminum and magnesium, with their dense oxide film, usually run on AC so that the reverse-polarity half-cycle breaks the film. The tip must not touch the workpiece or the filler wire — contact means "tungsten inclusion", one of the most common TIG weld defects.

#### Selection and care

Three things decide the choice: the workpiece material and plate thickness set the current, the current sets electrode diameter and tip shape, and polarity decides DC electrode-negative versus AC. Too small a diameter overheats the electrode and burns it fast; too large makes starting and arc control clumsy; keeping several diameters for one torch is normal practice. The surface must be free of oil, moisture and kinks — oil breaks down in the arc and puts porosity in the weld; an oxidized or spattered tip must be reground. Store dry and away from steel parts so that iron particles do not embed. Thoriated electrodes are managed as radioactive material and need dust extraction when ground, which is the practical reason ceriated and lanthanated grades spread.

### 使用场景

**什么时候用**

- TIG argon-arc welding — precision welding of carbon steel, stainless steel, aluminum and titanium
- Plasma cutting and spray coating — electrodes for high-temperature arc generators
- Root passes on thin plate and pipe — a steady low-current arc is needed and weld formation matters
- Precision parts and dissimilar metals — arc heat is controllable, and fusion is possible without filler

**什么时候不用**

- Resistance spot-welding electrodes — these must conduct and bear pressure without arcing; choose chromium zirconium copper or tungsten copper
- Consumable-electrode welding (MIG) — the wire itself melts, no tungsten electrode is needed
- Automatic lines at high current for long continuous runs — tungsten burn-off and regrinding cost are high; switch to MIG or submerged arc where possible

### 容易混淆

- vs **tungsten-copper**： tungsten copper is a resistance-welding electrode (conducts, spreads heat, bears pressure and current); a tungsten electrode is an arc-welding electrode (emits electrons at high temperature to steady the arc) — the same "tungsten plus electrode" wording, an entirely different mechanism.
- vs **wha**： tungsten heavy alloy is for ballast and shielding (density is king); a tungsten electrode needs high-temperature electron emission (purity and work function are king) — two branches of tungsten use with different alloy systems.
- vs **W (pure tungsten)**： the undoped pure tungsten electrode (green tip) has a high work function, hard starting and low current capacity, and suits only special inert cases; ceriated and lanthanated are the default for routine TIG — a few percent of doping makes a whole step of difference.

### 选择题

Why are cerium or lanthanum oxides added to TIG tungsten electrodes?

- A. Doping is for coloring and identification
- B. To make tungsten harder
- C. Rare-earth oxide lowers the electron work function — starting voltage is lower, the arc steadier and burn-off smaller, and the few-percent doping level sets the performance
- D. To lower the melting point so it burns off more easily

答案: C

解析: Pure tungsten has a high work function, hard starting and fast burn-off — a little rare-earth oxide lowers the electron work function, so starting voltage drops, the arc steadies and electrode burn-off shrinks; ceriated is the domestic mainstream and thoriated has retired because of radioactivity. "A few percent of doping sets the performance".

### 接下来学什么

- [[tungsten-copper]] —— the resistance-welding counterpart, tungsten copper alloy
- [[wha]] —— the ballast branch, tungsten heavy alloy

### 来源

- Common industry practice (as of 2026-11)

