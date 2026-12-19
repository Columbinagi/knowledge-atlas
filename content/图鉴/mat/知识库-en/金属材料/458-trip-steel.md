## 458. TRIP Transformation-Induced Plasticity Steel

- id: `trip-steel`
- 主题: `t1`
- 分类: `c1`
### 是什么

TRIP steel is short for Transformation Induced Plasticity steel, and belongs among advanced high-strength steels (AHSS) to the family that lives off microstructure design: the structure is ferrite plus bainite plus a small amount of retained austenite, and that 5%–15% retained austenite is a metastable phase "ambushed" at room temperature, turning into martensite only when it is deformed — "striking back while being struck". The transformation absorbs energy and the freshly formed martensite hardens the local spot, pushing further deformation elsewhere — macroscopically a both-ways solution: high strength and no poor ductility. It is used a lot on B-pillar reinforcements and crash beams, standing alongside DP steel as a mainstay of AHSS, mostly as cold-rolled sheet, also supplied hot-dip galvanized and in the hot-rolled state. Composition-wise silicon and aluminium hold the cementite down; process-wise two-phase region annealing plus bainite isothermal holding enrich carbon into the austenite — structure and process must arrive together.

### 别名

TRIP steel, transformation-induced plasticity steel, TRIP780

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="TRIP steel diagram: crash-hardening automotive sheet"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">TRIP steel: the automotive sheet that hardens as it crashes</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Dynamic transformation of retained austenite</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">B-pillars and crash beams</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Industry consensus</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">TRIP steel diagram: crash-hardening automotive sheet</text></svg>
```

### 一句话

It hardens only when deformed — the "both ways" high-strength steel whose retained austenite raises plasticity by transforming.

### 演示注解

Figure note: the dynamic transformation of retained austenite.

### 组成结构

```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>TRIP</b><small>Transformation induced plasticity</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="2"><b>RA</b><small>Retained austenite</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="3"><b>M'</b><small>Strain-induced martensite</small></div>
</div>
```

1. TRIP：Transformation Induced Plasticity — the abbreviation for transformation-induced plasticity
2. RA：Retained Austenite 5%–15% — the "ambushed" phase stable at room temperature
3. M'：martensite induced by crash strain — the engine of local hardening and energy absorption

### 正文分点

#### The Ambush of Retained Austenite
Retained austenite survives to room temperature thanks to two things: first, carbon enrichment — during annealing the austenite soaks up enough carbon, and the higher the carbon the lower the martensite start temperature and the more stable the austenite; second, holding the cementite down — once cementite precipitates it drains the carbon away and the austenite stops being stable.

The typical heat treatment of TRIP steel is "two-phase region annealing plus bainite-region isothermal holding": first soak in the two-phase region where ferrite and austenite coexist, controlling the amount and composition of the austenite; then drop into the bainite transformation range and hold, letting part of the austenite turn into bainite and carbon further enrich into the untransformed austenite; finally cool to room temperature, and the remainder stays as retained austenite. Too little and the TRIP effect is weak; too much and stability is insufficient, so the transformation fires early during forming.

#### Strain Is the Trigger
Turning retained austenite into martensite needs mechanical driving force, so "strain" is the trigger: during stamping, the heavily deformed corners and drawn walls trip the transformation first, local strength rises, and deformation moves automatically into the neighbouring regions not yet hardened — this transfer spreads strain more evenly, and the limiting formability often comes out better than that of dual-phase steel of the same strength.

The same holds in a crash: the struck zone absorbs the latent heat of transformation and plastic work while local hardening from the new martensite delivers intrusion resistance at the same time — exactly why B-pillars and crash beams choose it. But the transformation is one-way: whatever retained austenite is spent during forming will not contribute again in the crash, so part design has to count "forming budget" and "crash reserve" together.

#### Silicon's Austenite-Preserving Art
Silicon sits at about 1.5% in TRIP steel and does one dedicated job: suppressing cementite precipitation. During bainite isothermal holding, if cementite precipitates in quantity it eats the carbon, the carbon level in the austenite cannot rise, stability suffers, and nothing survives to room temperature. Silicon's solubility in cementite is extremely low, so it pins down nucleation and growth of cementite and the carbon has nowhere to go but into the austenite; only then are the amount and stability of retained austenite assured.

Aluminium can play a similar role, so some grades substitute aluminium for part of the silicon — high silicon worsens surface wettability in hot-dip galvanizing while aluminium does not, and "low silicon, high aluminium" is exactly the direction developed for galvanized sheet. But added silicon and aluminium also raise brittleness and affect welding, so the recipe is the result of a multi-way balance.

#### The Price in Forming and Welding
The strength of TRIP steel is bought with microstructure, and the processing steps must follow AHSS rules: high yield and large springback mean die clearance, die radii and springback compensation all need trial-and-error correction; the transformation of retained austenite during forming makes a part "harder the more it is formed" inside the die, so properties and springback shift from pass to pass, and the process window is narrower than for ordinary cold-rolled sheet.

On welding, the heat-affected zone of resistance welding tempers and decomposes retained austenite and locally softens, so joint strength and fatigue performance must be assessed to AHSS standards; laser welding brings less heat input and a narrower affected zone and is the more common route. Burrs from trimming and punching are harder and sharper on AHSS, so deburring and die-edge maintenance cannot be skipped.

### 使用场景

**什么时候用**

- Automotive B-pillars and sill reinforcements
- Crash beams and longitudinal-member energy-absorbing parts
- Complex-shaped high-strength stampings
- Seat cross members, floor tunnels and other body-in-white reinforcements (complex shape, high-strength forming needed)
- Cold-stamped safety parts that need weight saving with crash performance kept (most common in the TRIP780 tier)

**什么时候不用**

- Welded main structures — the transforming microstructure is heat-sensitive in welding
- Cover panels of extremely deep shape with forming strain near the limit — forming spends the retained austenite first, the crash reserve is discounted; for deep drawing prefer IF steel

### 容易混淆

- vs **dp590**：DP590 toughens by proportioning a hard martensite phase with a soft ferrite phase, whereas TRIP relies on dynamic transformation (hardening on impact) — "static dual phase" versus "dynamic transformation".
- vs **q690**：Q690 is a low-alloy quenched-and-tempered high-strength steel for welded structures; TRIP is a cold-forming automotive sheet strengthened after stamping — "welded structure" versus "stamped part".
- vs **22mnb5 (hot forming steel)**：22MnB5 must first be heated to austenitize and then press-formed in a die with cooling channels so that forming is quenching, reaching the thousand-megapascal tier; TRIP is cold stamped and relies on the austenite reserved in the microstructure hardening in a crash — two routes, one living off hot forming, the other off cold forming plus transformation.

### 选择题

The principle behind TRIP steel "hardening the more it is crashed"?
- A. TRIP steel is ordinary high-strength steel
- B. TRIP steel relies on galvanizing to resist crashes
- C. TRIP steel keeps retained austenite — crash deformation transforms it and hardens the spot, absorbing energy while resisting cracking
- D. TRIP steel gets softer the more it is crashed

答案: C

解析: The microstructure keeps 5%–15% retained austenite — crash deformation transforms it locally into martensite and the hardening rate at the deformed spot jumps: it absorbs energy and stops cracks from spreading.

### 接下来学什么

- [[dp590]] —— the DP590 comparison
- [[q690]] —— the Q690 comparison

### 来源

- Industry consensus (as of 2026-11)
