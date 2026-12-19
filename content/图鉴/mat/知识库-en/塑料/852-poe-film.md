## 852. POE Encapsulant

- id: `poe-film`
- 主题: `t2`
- 分类: `c7`

### 是什么
POE PV encapsulant is a roll-formed film based on polyolefin elastomer (POE) with crosslinking agents and additives, used in PV modules to bond cells to glass and backsheet as one body. Two selling points: the molecule chain is a saturated ethylene-octene copolymer with no vinyl acetate group, so it produces no acetic acid under heat and humidity; and its water vapour transmission rate is about 1/10 that of EVA film, keeping the module interior drier for longer. Those two points hit exactly the pain of N-type cells and dual-glass modules — PID (potential-induced degradation) and glass corrosion. The encapsulant is a small share of module cost yet decides long-term service reliability, a "small material, big threshold". Common form is roll stock, and EPE (EVA/POE/EVA co-extrusion) structures are also common. Encapsulants divide by crosslinking route into heat-curing and UV-curing, and the PV mainstream is heat crosslinking in lamination.

### 别名
POE film, polyolefin encapsulant film, EPE co-extruded film

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="POE encapsulant: the anti-PID layer"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">POE film: the anti-PID mainstay in dual glass</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">No acid group + low moisture</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">N-type cells and dual-glass</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Low moisture, no acetic acid, anti-PID</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">POE encapsulant: the anti-PID layer</text></svg>
```

### 一句话
Low moisture and zero acetic acid — the encapsulating mainstay for "anti-PID" in dual-glass modules.

### 演示注解
Figure note: no acetic acid plus low moisture.

### 正文分点
#### One step of difference in water vapour
A water vapour transmission rate of about 1/10 that of EVA is one of POE film's hardest figures. Moisture entering the module brings a chain of problems: sodium ions on the glass surface migrate under the electric field and moisture together and form the PID leakage channel; cell fingers and ribbons corrode in damp heat; and the acetic acid released by EVA hydrolysis in turn accelerates glass corrosion. POE's saturated polyolefin structure has low polarity and low moisture solubility, which is like squeezing the "water" in that channel thinner. It matters especially for dual-glass modules: with glass on both faces, the breathing path is shorter than a single-glass backsheet, so the encapsulating layer's moisture performance becomes the weak point. Plants in high damp heat, salt fog and coastal areas are most sensitive to this, and selection usually prefers POE or a co-extruded structure. Report figures must use one convention, and the test method matters more than the number.

#### No acetate group, so no acid
EVA film contains vinyl acetate segments and hydrolyses under crosslinking and long heat and humidity, releasing acetic acid. Acetic acid corrodes the glass surface and promotes sodium ion migration — one of the sources of PID and snail-trail degradation. POE is a copolymer of ethylene and an alpha-olefin, with a saturated chain and no ester group, so heat and humidity produce no acid — this is its essential advantage over EVA, and why it is called the "anti-PID mainstay". To be clear, though: producing no acid is not the same as not ageing; POE still has crosslinking control, additive migration and light ageing to manage, it has only removed the "acid" variable. Encapsulation is a system: glass, cell, ribbon, frame and junction box all interact in the final reliability, so you cannot judge by the film alone. For high-efficiency cells such as TOPCon and HJT, this advantage is worth real money.

#### The difference in crosslinking process
Both POE and EVA must crosslink and cure during lamination, but the process windows differ. POE is a crystalline elastomer: it crystallises slowly, and melt strength and flow are more temperature-sensitive, so lamination temperature, time and pressure must be re-established rather than copied from an EVA curve. Crosslinking degree is the core quality index: too low and the part creeps and delaminates in long service, too high and it is brittle and poor in impact; the industry usually measures crosslinking degree by extraction and samples it batch by batch. In addition, POE film has low surface energy and weak initial adhesion to glass, so silane coupling agents are needed in the formula as adhesion promoters; the additive system must also match POE's polarity, or it blooms and fogs. The EPE co-extruded structure puts EVA outside and POE inside, a compromise that keeps both adhesion and anti-PID. After lamination, bubbles and wrinkles must be checked, and the parameters validated module structure by module structure.

#### The verification convention at module level
The film is a semi-finished product that must finally be verified on the module. Module makers usually accept on several test groups: crosslinking degree and peel strength for whether the lamination process is on point; damp heat ageing and UV ageing for long-term degradation; a PID test (bias applied, high temperature and humidity) for resistance to potential-induced degradation; and full visual inspection for bubbles, wrinkles, foreign matter and missing encapsulant. POE film problems mostly arise at the process end — lamination temperature too low leaving crosslinking low, too-fast cooling trapping internal stress, cutting and laying dragging in foreign matter; at the material end, look at whether the resin grade's melt index and additive ratio are stable. Changing encapsulant supplier is not simply changing a roll: lamination parameters, module structure and even certification must be re-verified with it. Changing material is change management, not one trial lamination run.

### 使用场景
**什么时候用**

- The encapsulating layer of dual-glass modules
- Modules with N-type cells (TOPCon / HJT)
- Power plants in high damp-heat regions
- Offshore PV and coastal high-salt-fog plants — both moisture and corrosion are severe
- EPE co-extruded structure — EVA outside for adhesion, POE inside for anti-PID
- Bifacial modules and transparent backsheets — transmission and weather resistance at once

**什么时候不用**

- Ordinary single-glass modules — EVA is the better cost
- Lines whose lamination process has not been re-validated — a direct material swap risks crosslinking and adhesion

### 容易混淆
- vs **eva-encapsulant**：EVA film's crosslinking cure is mature (and the unit price lower) but hydrolysis releases acetic acid that etches glass, while POE has no acetate group and low moisture — "classic" versus "anti-PID".
- vs **poe**：POE (624) is the elastomer resin itself, POE film is the crosslinked encapsulating product — "resin" versus "film".
- vs **pvb**：PVB mainly serves laminated glass for buildings and vehicles, relying on adhesion and plasticity for penetration resistance; a PV encapsulant demands electrical insulation, anti-PID and long-term weather resistance — "architectural laminate" versus "PV encapsulation", with different acceptance indexes.

### 选择题
Why is POE film "anti-PID"?
- A. POE film is just EVA
- B. POE film produces acetic acid
- C. POE has no acetate group and low moisture — the anti-PID mainstay of dual-glass modules
- D. POE can only be used in single-glass modules

答案: C

解析: The vinyl acetate group is the source of the acid from EVA hydrolysis — the acid corrodes glass and sodium ions migrate into leakage paths (PID); POE has no acetate group and a moisture transmission rate one order of magnitude lower, so the degradation source is cut off.

### 接下来学什么
- [[eva-encapsulant]] —— EVA film comparison
- [[poe]] —— POE comparison

### 来源
- Industry-general scope (as of 2026-11)
