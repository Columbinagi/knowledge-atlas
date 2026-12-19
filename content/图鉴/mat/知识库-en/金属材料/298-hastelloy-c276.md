## 298. Hastelloy C-276 Nickel-Chromium-Molybdenum Alloy

- id: `hastelloy-c276`
- 主题: `t1`
- 分类: `c6`

### 是什么
Hastelloy C-276 is a nickel-base Ni-Cr-Mo-W corrosion-resistant alloy (UNS N10276) — about 16% molybdenum, 16% chromium, plus tungsten. It is the all-rounder among corrosion-resistant alloys and the fallback material for wet chlorine gas and mixed-acid duty. Its design idea is a division of labor among elements: chromium forms a passive film on the surface and takes care of oxidizing media; molybdenum and tungsten raise stability in reducing media and suppress pitting and crevice corrosion; the nickel matrix is itself stable in chloride environments. It also uses a low-carbon design to reduce grain-boundary carbide precipitation during welding and at high temperature. It sits at the top of nickel-base corrosion alloys, an order of magnitude more expensive than stainless steel, so in engineering it is used only where it has been validated and nothing else will do. Common forms are plate, tube, bar, wire and forgings, mostly supplied solution-annealed.

### 别名
Hastelloy C-276, N10276, C-276 corrosion-resistant alloy

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Hastelloy C-276: a matrix of oxidizing and reducing media. 316L has chromium only, holding the oxidizing side and losing the reducing side; the B series has molybdenum only, holding the reducing side and losing the oxidizing side; C-276 with Cr, Mo and W holds both ends. Wet chlorine gas, mixed acids and FGD slurry are its fallback duty"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">C-276: Cr+Mo+W triple cover</text><rect x="24" y="44" width="104" height="40" rx="5" fill="var(--surface)" stroke="var(--border)"/><text x="76" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">316L: Cr only</text><text x="76" y="76" text-anchor="middle" font-size="12" fill="var(--text-3)">oxid yes · red no</text><rect x="272" y="44" width="104" height="40" rx="5" fill="var(--surface)" stroke="var(--border)"/><text x="324" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">B series: Mo only</text><text x="324" y="76" text-anchor="middle" font-size="12" fill="var(--text-3)">red yes · oxid no</text><rect x="150" y="44" width="100" height="40" rx="5" fill="var(--brand)" stroke="var(--brand)"/><text x="200" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-brand)">C-276</text><text x="200" y="76" text-anchor="middle" font-size="12" fill="var(--on-brand)">Cr+Mo+W all in</text><line x1="128" y1="64" x2="146" y2="64" stroke="var(--border)" stroke-width="1.5"/><line x1="254" y1="64" x2="272" y2="64" stroke="var(--border)" stroke-width="1.5"/><rect x="60" y="104" width="120" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/><text x="120" y="123" text-anchor="middle" font-size="12" fill="var(--text-2)">Oxidizing: Cr's job</text><rect x="220" y="104" width="120" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/><text x="280" y="123" text-anchor="middle" font-size="12" fill="var(--text-2)">Reducing: Mo+W's job</text><line x1="184" y1="84" x2="140" y2="104" stroke="var(--brand)" stroke-width="1.5"/><line x1="216" y1="84" x2="260" y2="104" stroke="var(--brand)" stroke-width="1.5"/><rect x="14" y="146" width="372" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="163" text-anchor="middle" font-size="12" fill="var(--text-2)">Single-function grades fail here; C-276 holds both ends</text><text x="200" y="192" text-anchor="middle" font-size="12" fill="var(--brand)">Fallback only: validate 316L/duplex first, then C-276</text><text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Pure HCl: cheaper B series; use liners for critical areas</text></svg>
```

### 一句话
The all-round character of C-276 is an alloy with a clear division of labor: chromium guards oxidizing media, molybdenum plus tungsten guards reducing media — in mixed acids, wet chlorine gas and FGD slurry where oxidation and reduction alternate, 316L with chromium only and the B series with molybdenum only each lose one end, while C-276 holds both; the price is a dozen times higher, so the discipline is do not use it unless you have to.

### 演示注解
Figure note: three grade boxes at the top — each single-function grade marks the side it loses, while the highlighted center box reaches both ways to the oxidizing and reducing media; the cost discipline sits at the bottom.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>C</b><small>Hastelloy C family — Ni-Mo-Cr corrosion alloys</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>276</b><small>alloy number (Mo ~16%, Cr ~16%, plus W)</small></div>
</div>
```

1. C (C family)：the family marker of the Ni-Cr-Mo series within Hastelloy — distinct from the B series (Ni-Mo)
2. 276 (alloy number)：the all-round balance in which chromium, molybdenum and tungsten work together

### 正文分点
#### The Cr-Mo-W Triple-Cover Corrosion Logic
Chromium takes care of oxidizing media — it grows a chromium-rich passive film on the surface and keeps oxidizing acids and oxygen-bearing environments out; molybdenum takes care of reducing media — it suppresses anodic dissolution in reducing acids and at the same time raises resistance to pitting and crevice corrosion; tungsten reinforces local corrosion resistance, so crevices with high chloride and low pH are less likely to pit.

The proportions are a coordinated design: without enough chromium the passive film is unstable, without molybdenum and tungsten it loses ground in reducing media, and the nickel matrix keeps the whole stable in chloride environments. In duty where oxidation and reduction alternate, stainless steel leaning on chromium alone or the B series leaning on molybdenum alone each lose one end; the value of C-276 is that it holds both ends.

#### The Go-To Fallback for Wet Chlorine and Mixed Acids
Wet chlorine gas, hypochlorite, chlorine dioxide bleaching, sulfuric-hydrochloric mixed liquor, flue-gas desulfurization slurry — media that make 316L, 904L and even duplex steels retreat wholesale are the routine battlefield of C-276; in chloride environments its pitting resistance equivalent number (PREN) far exceeds stainless steel, and crevices and weld heat-affected zones are not the first to fail.

It resists oxidizing acids and reducing acids at the same time, which is especially valuable in mixed-acid duty: when the medium ratio drifts with the process, you do not have to change material over which end of the acid it is today. Welded parts are its main form of use; matching filler metals and procedures follow nickel-base alloy practice, and whether to solution-anneal after welding depends on duty and qualification.

#### The High Price Is Its Cost Reality
Nickel, molybdenum, chromium and tungsten are all expensive elements, so the price runs a dozen times that of stainless steel, and processing and welding costs add another layer — nickel-base alloys are hard and gummy, so machining is slow, filler metal is expensive and rework is difficult. The engineering discipline is do not use it unless you must: first run corrosion assessments on 316L, duplex steel and 904L, and only bring in C-276 when they truly cannot hold; even then, use it only on the critical wetted faces — linings, internals, flange sealing faces and weld zones.

That way you get the corrosion resistance and keep the precious-metal consumption minimal. The selection document must state medium composition, temperature, chloride concentration and redox state; otherwise the decision on whether to use C-276 comes down to guesswork.

#### Welding and Forming
Welding nickel-base alloys differs from welding steel: the weld pool is viscous and sluggish, sensitive to hot cracking and porosity, so matching nickel-base filler metal and controlled heat input and interpass temperature are required, and groove preparation and cleaning are far stricter than for carbon steel. Whether to solution-anneal after welding depends on duty — most thin-wall parts are used as-welded, while thick-wall or severely corrosive critical parts get solution treatment per qualification to restore the corrosion-resistant structure that welding disrupted.

In forming, it work-hardens fast, so rolling and flanging need multiple passes with intermediate annealing; the hot-forming window is narrow, and too high a temperature precipitates harmful phases. Machining also follows nickel-base parameters: low speed, heavy feed and generous cooling.

### 使用场景
**什么时候用**

- Internals of wet chlorine gas, chlorine dioxide bleaching, flue-gas desulfurization and mixed-acid reactors
- The fallback where both stainless and duplex steels fail by pitting under severe corrosion
- Mixed-acid reactors, column internals and heat exchangers in chlor-alkali, agrochemical and fine chemical plants
- Severe-chloride locations in pulp bleaching, waste incineration and seawater desulfurization

**什么时候不用**

- A single reducing medium (pure hydrochloric acid) — the B series (Ni-Mo) is cheaper and better matched
- Ordinary seawater and mildly corrosive environments — 316L/duplex are far better value
- Dilute sulfuric or hydrochloric acid at room temperature — assess 316L or duplex first
- The body of large atmospheric tanks — linings, coatings or a duplex shell instead

### 容易混淆
- vs **Monel 400**：different corrosion duties — this Ni-Cu alloy handles reducing media (hydrofluoric acid, seawater, alkali), while C-276 covers oxidizing plus reducing mixed media through chromium, molybdenum and tungsten; single medium, choose the monel type; complex medium, choose C-276.
- vs **904L Super Austenitic Stainless Steel**：the ceiling of stainless versus the frontier of nickel-base — 904L is high in nickel and molybdenum but its matrix is still iron, so it is still broken through in severely corrosive mixed acids; C-276 is nickel-based and one step higher in alloying.
- vs **254SMO**：the boundary between high-molybdenum super austenitic and nickel-base — 254SMO pushes pitting resistance up with molybdenum and nitrogen at one step above 316L in cost, but its matrix is still iron; C-276 is another step up in wet chlorine gas, mixed acids and hot hydrochloric acid.

### 选择题
Why are the internals of a flue-gas desulfurization absorber often finally specified in C-276 rather than 316L?
- A. C-276 is lighter
- B. The desulfurization slurry is a mixed medium of chloride plus alternating acidic oxidation and reduction — 316L pits and crevices fast, while the chromium-molybdenum-tungsten combination of C-276 resists both kinds of media
- C. C-276 conducts heat better
- D. 316L cannot be welded

答案: B

解析: The special nature of desulfurization duty is mixing and fluctuation: Cl⁻, swinging pH and oxidizing atmospheres appear alternately — any single-function corrosion system always has a weak side; the multi-element synergy of C-276 is the only conventional answer that holds the whole duty range at acceptable cost.

### 接下来学什么
- [[monel-400]] —— the reducing Ni-Cu counterpart for comparison
- [[904l]] —— where super austenitic stainless draws the line

### 来源
- UNS N10276, the internationally used grade designation; domestic corrosion-resistant alloy practice follows the industry convention (as of 2026-10)
