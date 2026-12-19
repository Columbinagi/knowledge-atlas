## 610. Binder Jetting

- id: `binder-jetting`
- 主题: `t6`

### 你可能会说

> A few hundred sand molds in one bed — the inkjet head sprays binder.

### 是什么
Binder jetting selectively sprays binder from inkjet heads onto a powder bed, gluing the powder into shape — no heat in forming, fast, economical in full-bed batches; the most "office-printer-like" logic in additive manufacturing.

What holds the powder together separates it from laser powder beds: SLM melts the powder into liquid and re-solidifies it, while BJ only sprays glue into it — the grains themselves never melt. Forming has no melt pool and no thermal stress, so large parts do not warp and a full bed can be packed, and the equipment and material barriers are low; the price is that strength hangs on binder bridges, so what comes out is only a "blank" that needs curing or sintering for strength. It serves two markets at once: foundry sand molds (large parts, no sintering) and metal green parts (small parts, must sinter).

### 别名
BJ、Binder jetting forming、Sand 3D printing (foundry application)、Glue-jet printing、3D printing

### 正文分点
#### Principle
A roller spreads a layer of powder (foundry sand, metal powder, gypsum, ceramic), and the inkjet head "prints" micro-droplets of binder onto the regions to be formed — like an office printer — gluing the grains; the bed drops, powder spreads, glue sprays again, and the part builds layer by layer. No laser, no melting in forming (room or low temperature) — extremely fast (parallel print-head arrays), relatively cheap machines, full-bed batch economics. The "printing = spraying glue" logic makes it the process most resembling a document printer.

A droplet lands, spreads into a liquid bridge, and is drawn by capillary action into the gaps between grains; solvent evaporation or resin cross-linking then locks the grains at their contact points. How deep it penetrates follows droplet volume, wetting and particle-size distribution: too shallow and it merely films the surface with too little strength, too deep and it blurs the layer boundary and the part fattens — jet volume must therefore be tuned together with grain size and layer thickness.

The binder chemistry follows the material: sand uses a foundry resin with an acid catalyst to drive cross-linking (inorganic water-glass systems also exist, to cut gas evolution); full-color gypsum uses a water-based binder and relies on the gypsum's hydration reaction to glue the grains; metals and ceramics use an organic binder that burns out completely, at only one to two percent of green-part weight, and it must be removed cleanly before sintering or residual carbon and oxygen contaminate the metallurgy — sand wants it left in as strength, metal wants it gone.

The print head is a parallel array: hundreds to thousands of nozzles sweep the full width in one pass, shaping by the "area" rather than by "points" — that is where the speed comes from. Layer thickness is commonly on the order of a few tenths of a millimeter (sand) down to tens of microns (metal), the same scale as the powder grain. Forming happens at room or slightly elevated temperature with no melt pool, so large parts do not warp; the price is green strength only good enough to be moved, and complex internal cavities need powder-clearance paths.

#### Binder and powder matching
Powder is the other half. The metal route uses gas-atomized fine powder, typically tens of microns: fine powder spreads flat and sinters actively, but flows poorly and dusts easily. The particle-size distribution must be narrow — a stray coarse grain leaves a bump inside the layer; wetting must match as well: too poor and droplets ball up on the powder surface without entering, too wetting and the glue creeps sideways and blurs the boundary.

The sand route pairs silica sand with resin, and the recipe — base-sand grain size, resin grade, catalyst ratio — is its metallurgy: more resin gives strength and more gas evolution, less resin and cores break during handling and mold closing.

#### What it makes
Foundry sand molds and cores (its number-one industrial application — cores of traditional sand casting printed directly and poured with metal; the core equipment of foundries' digital upgrade), metal green parts (debinded and sintered after printing — shrinkage over ten percent, dimensional chains back-calculated from shrink; post-sinter density below forging, improvable by copper infiltration), full-color gypsum models (architectural presentation, medical models), ceramic parts. Accuracy and surface: mid-grade (sand parts rough, gypsum fine); metal parts deliver in a two-stage "green — sintered" form. Volume: full-bed large batches (core mass production is routine in foundries).

The value of the sand route is not printing itself but the core box it cancels: core boxes for complex cavities (water jackets, oil galleries, intake and exhaust ports) are extremely hard to make; printing pulls the core straight from the 3D model, cutting prototype and small-batch lead time from weeks to days. Build chambers reach the meter scale, so a whole block or cylinder-head core can be printed in one piece. Spent sand can be reclaimed; used-sand handling is an ongoing cost.

The metal route sells volume: unit cost is amortized by dense full-bed packing, which suits complex shapes at medium volume (pump and valve housings, hydraulic parts, tooling). The short board is explicit — sintered structures keep residual porosity, so fatigue and toughness trail forgings and SLM; fix it with hot isostatic pressing ([[hot-isostatic-pressing]]) or copper and resin infiltration. Buying a BJ metal line means buying the whole chain, not a printer.

Full-color gypsum is its most office-printer-like face: colored binder prints a colored model directly for architectural presentation and medical anatomical models; strength comes from infiltration and it cannot carry load.

#### Printing gives only the blank; sintering gives the part
Metal binder-jetted parts are "green parts" (a powder-plus-binder compact) — they must be sintered at high temperature (debind + sinter, shrinking and densifying) to become usable metal: large shrinkage (handled by digital compensation), density and mechanicals below SLM (remediable by HIP or infiltration). This "two-stage" flow is the fundamental divide from SLM: BJ buys speed and cost, SLM buys immediate density. "Green-part thinking" is the key to understanding BJ — what you buy is the supporting metallurgical process behind it.

Sintering runs in two stages: debinding first, where the low-temperature stage decomposes and drives off the organic binder — heat slowly, or the green part cracks and blisters; then sintering, where at high temperature grains bond through surface energy, pores shrink and the part shrinks as a whole. Linear shrinkage is commonly on the order of ten-plus percent (material and process dependent, per actual calibration), so the model must be scaled up beforehand; shrinkage also varies with powder, furnace and position in the load — that is the weight of material–furnace system calibration. Sintering atmosphere (vacuum, hydrogen, argon) sets residual carbon, oxygen and density.

Density decides the performance tier: sintered relative density is commonly in the 95%–99% range (typical order of magnitude), and residual pores are fatigue-crack starters — critical load-bearing parts get HIP, infiltration, or switch to SLM or forgings. Its sweet spot is complex shape, medium volume, non-top-tier performance: it trades geometric complexity for cost, not performance for cost.

#### Sand molds, cores and the casting fit
Printed cores and molds still go through mold closing, coating, pouring and shake-out — printing replaces only the coremaking and molding stage. Core strength, gas evolution and collapsibility must match the poured metal: aluminium pours cool, so less resin; cast iron and steel pour hot with heavy binder decomposition and gas, so venting and coating must keep up or the casting shows gas porosity and burn-on.

Printed core accuracy is limited by sand grain and layer thickness (typically a few tenths of a millimeter), but consistency is guaranteed by the digital model; high-volume simple cores still go to core shooting, and only small-batch complex cores fall to printing.

#### Process window and machine setup
The parameter set is layer thickness, jet volume, recoater speed, and bed temperature and ambient humidity. The head controls glue volume per column in greyscale, and boundaries can be given a half-glue transition — that is where it is finer than dispensing; overdo the greyscale and the boundary frays. Recoater speed must match powder flow: too fast and it pushes powder away, leaving a starved stripe.

Print heads are consumables and delicate: one clogged nozzle leaves a line on the build face that never bonds, preventable only by regular cleaning, wiping and array calibration; sand shops are dusty, so dust extraction and humidity control directly set head life. The common point is that the print stage decides only shape — strength comes from the later stage, so parameters must be calibrated as a whole chain.

#### Recognizing typical defects
Layer blurring and binder bleed: over-penetrating binder smears layer boundaries (tune glue volume against grain size). Cracks and crumbles: insufficient bonding or wrong sintering breaks the brittle green body. Oversize (shrinkage miscalibration): inaccurate sintering-shrink compensation (material-furnace calibration is the core homework). Under-sintered zones: uneven density, scattered properties. The parameter match between the two "printing + sintering" stages decides success.

Look at the surface first in the print stage: missing lines and stripes (clogged nozzles or glue starvation) mean local non-bonding, a weak plane after sintering; blurred layer boundaries (binder bleed) bring oversize and a shiny surface. Poor powder cleaning drags residual powder into the sintering furnace, forming hard spots or inclusions — check complex cavities especially (industrial CT or borescope).

In the sintering stage watch the furnace and load placement: cracks and warping (debinding too fast, insufficient support, uneven shrinkage), under-sintering (low density, scattered properties), over-sintering (grain coarsening, dimensions below the lower limit). The sand route also touches the foundry end: broken cores, gas porosity (too much resin or poor venting), burn-on (coating or permeability mismatch). Judge with printing, post-processing and pouring together — a printed part alone often looks fine.

Boundary: this card covers only binder jetting's forming mechanism, materials and binder systems, process window, defect criteria and the two-stage flow. Laser powder beds go to [[slm]], nylon sintering to [[sls]], electron beams to [[ebm]], directed energy deposition to [[ded]], wire-arc additive to [[waam]], sand casting and coremaking to [[sand-casting]] and [[core-making]], powder metallurgy and metal injection molding to [[powder-metallurgy]] and [[metal-injection-molding]], hot isostatic pressing to [[hot-isostatic-pressing]], and industrial CT to [[industrial-ct]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Binder jetting: the traversing inkjet head sprays binder droplets into the powder bed to glue the powder; the printed green part still needs sintering to densify">
  <rect x="120" y="34" width="160" height="20" rx="3" fill="var(--gray-4)" opacity="0.5"/>
  <rect x="140" y="88" width="170" height="90" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g fill="var(--orange)" opacity="0.9">
    <circle cx="164" cy="62" r="1.8"/><circle cx="180" cy="66" r="1.8"/><circle cx="196" cy="62" r="1.8"/>
    <circle cx="212" cy="66" r="1.8"/><circle cx="228" cy="62" r="1.8"/><circle cx="244" cy="66" r="1.8"/><circle cx="260" cy="62" r="1.8"/>
  </g>
  <g fill="var(--gray-4)" opacity="0.6">
    <circle cx="160" cy="100" r="1.4"/><circle cx="184" cy="96" r="1.4"/><circle cx="208" cy="102" r="1.4"/><circle cx="232" cy="96" r="1.4"/><circle cx="256" cy="102" r="1.4"/><circle cx="280" cy="98" r="1.4"/>
  </g>
  <path d="M160 122 h84 v30 h-84 Z" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="5 3"/>
  <path d="M290 122 h26 M304 114 l13 8 -13 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="132" y="26">Inkjet head (traversing)</text>
    <text font-size="12" x="86" y="106">Powder bed</text>
    <text font-size="12" x="158" y="196">Glued "green part"</text>
    <text font-size="12" x="300" y="108">→ fast print</text>
    <text font-size="12" x="60" y="221.4">Printing gives a blank; sintering makes the part</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="288" y1="34" x2="252" y2="40"/>
    <line x1="244" y1="190" x2="230" y2="156"/>
  </g>
</svg>
```

### 一句话
The inkjet head sprays binder into the powder bed — no heat, fast printing, but the printed "blank" still needs sintering and infiltration.

### 使用场景
**什么时候用**
- Batch printing of foundry sand molds and cores (the standard equipment of foundry digitalization)
- Large batches of small metal parts (sinter + infiltrate route, cheaper than SLM)
- Full-color models, ceramics, rapid sand casting (from prototype to small-batch castings)
- Small-batch casting with complex internal cores (block, head and pump prototypes; runners no core box can make)
- Complex-shaped, medium-volume metal parts such as pump and valve housings, hydraulic parts and tooling (with sintering plus HIP or infiltration)
- Small parts wanted in full-bed runs of hundreds (unit cost amortized by dense packing)

**什么时候不用**
- Dense load-bearing parts — SLM or forgings
- Tolerance-critical parts — sintering shrinkage is hard to hold
- Shops without sintering support — a green part alone is useless
- One-off simple metal geometry — machining and casting are cheaper
- Safety parts at extreme fatigue and high toughness — residual porosity is the short board
- Large, high-precision metal parts — furnace size and shrink compensation both limit

### 主线位置
当前: 1
标题: Binder jetting flow
说明: Print green — debind and sinter — infiltrate, delivered in three stages

1. Spread and jet —— powder layer by layer, heads print the binder
2. Cure and dig —— green part cured, cleaned of powder
3. Debind and sinter —— high-temp debinding + sintering densification (shrinkage)
4. Infiltrate —— pores filled with copper or resin
5. Inspect and deliver —— dimensions (shrink-compensated) and density checks

### 容易混淆
- vs **Selective Laser Melting (SLM)**：sintered blank vs direct melting — BJ prints fast in full beds and cheap but needs sintering (lower density, large shrink); SLM is dense immediately but slow and dear; "volume goes BJ, use-it-now goes SLM". The difference is flow and performance tier.
- vs **Selective Laser Sintering**：glue vs laser sintering — BJ relies on binder (cold, fast, broad materials including sand and gypsum); SLS relies on laser sintering (nylon parts usable right away); "sand molds and color models go BJ, nylon functional parts go SLS". The difference is the curing path.
- vs **Conventional core making**：hand cores vs printed cores — traditional cores need core-box tooling (complex cores cost labor); printed cores need no tooling and shape any internal cavity (a liberation for casting design); "printed sand cores" is the whole reason foundries adopt BJ. The difference is how cores are made.

### 选择题
What is the biggest process gain when a foundry adopts sand 3D printing (binder jetting)?
- A. Sand becomes cheaper
- B. Cores print with zero tooling — complex-cavity castings are no longer limited by core boxes and pattern withdrawal, and prototyping/small-batch cycles shrink dramatically
- C. Pouring temperature drops
- D. Molding is no longer needed
答案: B
解析: The "core" bounds a casting's internal complexity — printed cores cancel the core-box constraint outright, winning both design freedom and delivery time; sand and pouring are unchanged (A, C), and the outer mold is usually still needed (D wrong).

### 接下来学什么
- [[ded]] —— the powder-feeding contrast: directed energy deposition
- [[slm]] —— the metal-forming contrast
- [[sand-casting]] —— the parent process the cores serve: sand casting
- [[core-making]] —— the conventional coremaking contrast: core boxes and core shooting
