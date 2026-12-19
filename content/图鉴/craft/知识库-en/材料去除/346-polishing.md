## 346. Polishing

- id: `polishing`
- 主题: `t3`

### 你可能会说

> Polish the cavity to mirror — only then will the molded parts shine.

### 是什么
Polishing uses soft tools (cloth wheels, felt) with paste to micro-shave peaks and flow the surface bright — changing only the surface, barely touching size or geometry. In the process chain it usually follows grinding or lapping and precedes plating and inspection: a surface finishing step that carries no dimensional task.

### 别名
Mirror polishing、Cloth-wheel polishing、Hand polishing、Vibratory finishing (the volume small-part variant)、Machine polishing、Barrel tumbling

### 正文分点

#### Principle

A soft wheel (cloth, felt, hemp) spun fast with paste wipes the surface — grains embedded in the soft base in "semi-fixed" state shave the microscopic peaks, and friction heat locally lets micro-asperities flow into the valleys — "shaving peaks + filling valleys" lowering roughness until the surface mirrors. Polishing's removal approaches zero: size and shape essentially unmoved, its line from lapping. Hand polishing rides feel (the die polisher's core craft — finer pastes, pass by pass); mechanical polishing runs volume (vibratory finishing tumbling small parts with media — deburr and polish in one).

The grains' "semi-fixed" state in the soft binder is the key to understanding polishing: a grinding wheel's grains are rigidly held — deep cuts, coarse scratches; grains in a soft base yield and spring back under load — shallow cuts, fine scratches, and when dull they shed and expose fresh ones. Friction heat is not spread evenly either: it concentrates at the micro-asperity contacts, enough to let a very thin surface layer flow plastically — which is why "filling valleys" holds at the fine-polish grade, while rough polishing is still mostly cutting.

#### What it makes

Injection-mold mirror cavities (appearance parts' foundation — the mold as bright, the part as bright), stainless goods and bathroom hardware, jewelry and watch cases, automotive panel dies. Polishing grades are the die trade's own slang (from matte to mirror, graded acceptance). Volume small parts go vibratory finishing and barrel tumbling — tens of kilos a barrel, uniform matte or bright.

Beyond metals, glass, ceramics, optical lenses and transparent plastic parts are polished too — with a different system: cerium oxide for glass, fine wax paste at lower pressure for plastics, to avoid burning and stress cracking. Semiconductor wafers and optical lens surfaces are specified down to the nanometer, which belongs to ultra-precision polishing and sits outside this card's general scope.

#### Polishing's boundaries

It shines but never fixes geometry — bent or warped flats are beyond it (lapping's job); soft metals (aluminum, copper) over-polished burn and "orange-peel" (over-flowing into waves); polishing marks linger (change paste, change direction, grade by grade).

Two more boundaries are worth remembering: first, the dimensional chain — polishing slightly changes edge and thin-wall dimensions, so precision mating surfaces (guideways, gauges, bearing races) do not rely on it for accuracy; second, it changes only the surface, not the material's structure — porosity and inclusions survive any amount of polishing and may hide under the bright face, so critical parts get non-destructive testing [[ndt-overview]] first. This card covers only polishing's principle, paste sequence, parameters and defects; the kindred finishing processes are [[lapping]], [[honing]] and [[grinding]].

#### Typical defects

Orange peel: over-pressure on soft stock, plastic flow running away (wavy surfaces). Polishing marks: changing paste before the last grade's scratches cleared (residual directional marks). Burn discoloration: pressure and speed over, friction heat baking the surface. Rounded edges: the wheel dwelling on corners (sharp edges rolled — the death of cutting edges). Acceptance is "looking" — roughness meters plus appearance-grade sample plates.

One more that often goes unrecognized is embedding: grains or paste pressed into soft stock, looking like small black dots or cloudy patches that washing will not remove; the cause is coarse paste on soft stock with too much pressure. The cure is a paste made for soft metals, light pressure and cleaning between grades — once embedded, the only fix is to step back one grade and polish again. Another is cloudy whitening, mostly a dirty wheel or paste gone too dry at the fine stage.

#### Paste and abrasive sequence

Polishing is not one operation but a chain: paste grades run coarse to fine, and each grade only has to remove the previous grade's scratches. Rough polishing uses coarser micro-abrasive (the trade grades it by W numbers) on a hard wheel to cut away the tool marks and damaged layer left by grinding or EDM; medium polishing steps one grade finer; fine polishing closes the mirror with the finest grade. Abrasive follows the substrate: aluminum oxide and silicon carbide for plain and stainless steel, diamond paste for cemented carbide and hardened die steel, cerium oxide for glass and optics.

One rule governs grade changes: step down only one grade at a time. Skip too far and the previous scratches never clear — the surface gets worse the longer you polish; clean the part and the tool at every grade change, because leftover coarse paste carries scratches into fine polishing. Use as little paste as will do: too much makes the wheel slip, cuts weakly and clogs the wheel.

#### Pressure, speed and time

Polishing does work through friction, and the result is set by three knobs: pressure, surface speed and time. High pressure removes fast but brings heat, orange peel and rolled edges; too little pressure and the grains never bite — the surface is only wiped bright. Cloth-wheel surface speed sits in the typical range of teens to tens of meters per second (indicative; set by wheel diameter and machine) — too low cuts weakly, too high generates heat and spatter. More time is not more shine: past a grade's limit, extra passes only add risk.

The three knobs follow "fast first, slow later": high speed and pressure for rough polishing; lower speed, light pressure and an even stroke for fine. A hand-held part must keep moving — dwelling in one spot means local overheating, rolled edges and burn; volume parts run on a robot arm or multi-axis machine along a fixed path, with parameters frozen and consistency carried by path and time.

#### Tools and fixtures

Hand and semi-hand work uses cloth, sisal and felt wheels: hard wheels cut, soft wheels brighten; automotive paint and panel work uses wool and foam pads on a polisher; glass uses polyurethane pads with cerium oxide. Fixtures hold the part — against wobble and against hands being drawn into the spinning wheel.

Volume small parts go through vibratory finishing and barrel tumbling: media (ceramic, resin, steel) mixed with the parts plus compound, relative motion deburring and polishing at once — tens of kilos a barrel, uniform, but usually only to a matte or bright grade. Cavities and cross-holes are out of a cloth wheel's reach; switch to abrasive flow machining [[abrasive-flow-machining]].

#### Material differences

Die steel and stainless steel mostly run aluminum oxide or silicon carbide paste, watching heat and wheel loading; hardened steel and cemented carbide switch to diamond. Aluminum, copper and brass are soft and sticky: grains embed easily, leaving black dots that are both an appearance defect and a starting point for corrosion — hence a paste made for soft metals, low pressure and frequent cleaning.

Plated parts are another story: chrome and nickel layers are hard and thin; over-polishing exposes the substrate and leaves patchy color, and uneven thickness hurts corrosion resistance. Titanium and nickel-base alloys conduct heat poorly and gall easily, so polishing leans on low speed and light pressure — better several gentle passes.

#### Surface quality: bright is not flat

Judge a polished result on three levels: roughness (microscopic peaks and valleys, expressed as Ra and Rz), waviness (larger-scale undulation — orange peel is waviness) and gloss (how strongly it reflects, which depends on material and angle). "Looks bright" is driven mainly by gloss and waviness, not by low roughness — a surface with modest Ra but long-wave undulation still reflects a distorted image.

Acceptance therefore runs on two tracks: appearance against an appearance-grade sample plate, parameters measured with a roughness meter for Ra and Rz; mirror die work usually asks for sub-micron Ra (typically below 0.1 micrometer, indicative — drawings and sample plates govern), measured as described in [[roughness-measurement]].

#### Process chain and neighbors

Polishing sits at the end of the chain: ahead of it are surfaces left by grinding [[grinding]], lapping [[lapping]], sinker EDM [[edm-sinking]] or milling; polishing only does the final surface finish, followed by cleaning, inspection and, where needed, plating, PVD or nitriding. How deep the previous marks run decides how many rough-polishing passes are needed — the finer the prior step, the less time polishing takes and the fewer defects appear.

After polishing, avoid further machining and avoid knocks: the surface texture and residual-stress state are one-off; a scratch or a dent can only be re-polished. Die cavities have two spots that need extra care: the parting line must stay sharp and must not be rolled over by the wheel; near the gate, polish along the flow so ejection does not tear the part.

#### Safety and workplace

Polishing's main occupational risks are dust and noise: paste, metal chips and cloth-wheel fibers fly, and polishing dust from aluminum and magnesium is combustible — ventilation and dust extraction are mandatory, and dust must not accumulate. Cloth wheels spin fast; with small hand-held parts, hand entanglement is a common accident, so work away from the rotation's tangent.

Oily paste and oil-soaked spent wheels piled together can self-ignite; collect waste separately and clear it promptly. Vibratory finishers add noise and compound spatter — guard against both.

### 使用场景
**什么时候用**
- Appearance and mirror demands: die cavities, hardware, jewelry
- Volume small parts deburred and polished together (vibratory)
- Surface prep before plating or anodizing (named as the next step only)
- Light-transmitting faces of glass, optics and clear plastic parts (cerium oxide or fine wax paste)
- Surface dressing of welds and heat-affected zones (level by grinding first, then polish)

**什么时候不用**
- Flatness or size needs fixing — lapping
- Bulk removal — grinding
- Sharp-edge cutting parts (edge rounding is irreversible) — hand stones
- Precision mating surfaces (guideways, gauges, bearing races) — size rules; lapping or honing
- Cavities and cross-holes a cloth wheel cannot reach — abrasive flow or electropolishing

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Polishing: the fast soft wheel with paste wipes the surface, shaving peaks and filling valleys to mirror, removal near zero">
  <circle cx="150" cy="86" r="42" fill="none" stroke="var(--brand)" stroke-width="8" opacity="0.75"/>
  <g stroke="var(--gray-4)" stroke-width="1.2" opacity="0.7">
    <path d="M150 44 q10 8 0 16 M186 66 q-8 10 -16 4 M188 106 q-10 -8 -4 -16"/>
  </g>
  <path d="M150 128 A42 42 0 0 1 192 106" fill="none" stroke="var(--orange)" stroke-width="6" opacity="0.9"/>
  <rect x="70" y="150" width="260" height="40" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M84 150 q106 -10 232 0" fill="none" stroke="var(--orange)" stroke-width="4" opacity="0.75"/>
  <rect x="70" y="150" width="260" height="10" fill="var(--brand)" opacity="0.4"/>
  <path d="M262 74 h26 M276 66 l13 8 -13 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="240" y="42">Soft wheel (fast)</text>
    <text font-size="12" x="182.2" y="126">Paste shaves peaks, fills valleys</text>
    <text font-size="12" x="60" y="208">Surface mirrors · size unmoved</text>
    <text font-size="12" x="288" y="60">Feed →</text>
    <text font-size="12" x="60" y="221.4">The mold as bright, the part as bright</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="256" y1="46" x2="196" y2="66"/>
    <line x1="200" y1="122" x2="196" y2="130"/>
  </g>
</svg>
```

### 一句话
The soft wheel and paste wipe at speed — peaks shaved, valleys filled, mirror out; size and geometry barely moved.

### 主线位置
当前: 1
标题: Polishing flow
说明: Finer pastes grade by grade, direction changes kill marks

1. Prior check —— grinding or lapping datum in place
2. Rough polish —— coarse paste clears visible tool marks
3. Fine polish —— finer paste, new direction, last grade's marks out
4. Mirror polish —— the finest paste brings the mirror
5. Wash and judge —— appearance grade plus roughness

### 容易混淆
- vs **Lapping**：appearance vs precision — polishing brightens without moving geometry; lapping moves flatness and size. The difference is removal's purpose.
- vs **Grinding**：soft wheel vs hard — grinding's fixed grains cut fast at speed (efficiency and geometry); polishing's soft base micro-shaves (appearance). The difference is tool and removal.
- vs **Honing**：free vs ruled — honing's stones follow paths truing the bore's geometry; polishing chases only shine. The difference is whether geometry is a goal.
- vs **Electropolishing**：mechanical vs electrochemical — electropolishing dissolves the anode, so there is no cutting force, cavities can be reached and the surface is more uniform, but it needs an electrolyte and tooling; mechanical polishing works by grain cutting and plastic flow. The difference is the energy form and the reachable areas.
- vs **Roller burnishing**：removal vs deformation — burnishing presses hard balls or rollers in to deform the surface and leave compressive stress, barely changing roughness; polishing shaves peaks and removes material for shine. The difference is whether material is removed and the sign of the residual stress.

### 选择题
Why re-measure a polished mirror cavity with a roughness meter instead of trusting eyes alone?
- A. Eyes cannot see a mirror
- B. Mirror is the appearance criterion, roughness the functional one — ejection force, fingerprint pickup and service life all hang on the numbers; acceptance wants "looks + values" both
- C. Roughness meters measure flatness
- D. Visual standards differ
答案: B
解析: Appearance and function are two acceptance lines — eyes grade, instruments parameterize (A and C each overreach, D is true but not the root reason for re-measuring).

### 接下来学什么
- [[lapping]] —— the finishing trio's precision member: lapping
- [[honing]] —— bores' ruled polish: honing
- [[roughness-measurement]] —— the mirror's acceptance instrument: roughness measurement
