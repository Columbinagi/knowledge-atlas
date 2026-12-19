## 1332. 3D Braided Composite

- id: `braided-composite`
- 主题: `t5`
- 分类: `c20`

### 是什么
Three-dimensional braided composite is a composite of fiber bundles interwoven along spatial paths into an integral preform and then impregnated with resin — fiber "needles thread" between layers, curing the old delamination disease of laminated composites. The making is to weave carbon fiber, glass fiber or aramid yarn along braiding paths into a three-dimensional preform, then send it into a mold and fill resin by resin transfer molding or compression molding, curing to shape. Its fundamental difference from a laminated board lies in the thickness direction: layers of a laminate hold only by resin, while three-dimensional braiding runs fiber directly through the thickness and sews the whole part into one continuous body. Common forms are thick-walled tubes, profiled joints, beams and protective parts — the less it looks like a plate and the more it needs integral load-bearing, the more its value shows.

### 别名
3D braided composite, integral braided structure

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="3D braided composite schematic: fiber bundles woven along spatial paths through the thickness to sew layers into one integral body, compared with a laminate that delaminates quietly on impact"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">3D weave: layers sewn</text><rect x="24" y="40" width="150" height="84" fill="var(--surface)" stroke="var(--border)"/><line x1="24" y1="68" x2="174" y2="68" stroke="var(--border)" stroke-width="1"/><line x1="24" y1="96" x2="174" y2="96" stroke="var(--border)" stroke-width="1"/><path d="M44 68 l12 -2 l12 2 l12 -2 l12 2 l12 -2" fill="none" stroke="var(--orange)" stroke-width="1.3"/><text x="99" y="140" text-anchor="middle" font-size="12" fill="var(--orange)">Layup: delaminate</text><rect x="226" y="40" width="150" height="84" fill="var(--surface)" stroke="var(--border)"/><line x1="226" y1="68" x2="376" y2="68" stroke="var(--border)" stroke-width="1"/><line x1="226" y1="96" x2="376" y2="96" stroke="var(--border)" stroke-width="1"/><path d="M262 42 q5 20 0 40 q-5 20 0 40" fill="none" stroke="var(--brand)" stroke-width="1.3"/><path d="M301 42 q5 20 0 40 q-5 20 0 40" fill="none" stroke="var(--brand)" stroke-width="1.3"/><path d="M340 42 q5 20 0 40 q-5 20 0 40" fill="none" stroke="var(--brand)" stroke-width="1.3"/><text x="301" y="140" text-anchor="middle" font-size="12" fill="var(--brand)">Weave: fiber thru</text><text x="200" y="162" text-anchor="middle" font-size="12" fill="var(--text-3)">In-plane a notch lower</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Repeated impact: joints</text></svg>
```


### 一句话
A laminated board holds through the thickness only by resin "glue", and delaminates quietly after impact; three-dimensional braiding runs fiber bundles straight through the thickness to sew layers into one body — trading a notch of in-plane strength for impact resistance without internal injury.

### 演示注解
Figure note: in the left box the orange wavy lines lying on the layer interfaces are delamination, while the three wavy lines in the right box run through all layers — whether it penetrates is the whole difference between the two drawings.

### 正文分点
#### The born weak point of laminates: interlaminar
A traditional laminated board carries performance through the thickness by resin "glue", and layers are stuck together like with glue — that glue layer is the weakest link. After low-speed impact (a knock, a dropped tool) interlaminar cracks grow quietly, the surface looks fine but load-bearing capacity has already dropped; under further compression or fatigue, delamination keeps growing and residual strength falls off a cliff. Three-dimensional braiding runs fiber through the thickness so the layers no longer hold by resin alone, and interlaminar strength and impact resistance rise by multiples: impact energy is shared by the penetrating fiber, cracks are bridged and blocked, and the delamination road is plugged. The price is that fiber inevitably undulates while interweaving — in-plane fiber is not straight, so tensile and compressive strength is one notch below an optimally laid laminate.

#### One-piece forming saves assembly
Composite structures fear joints most: adhesive joints fear peeling, riveted joints need holes — fiber at the hole edge is cut and stress concentrates, and fatigue often starts there. Pipe joints and profiled joints are "woven out as one preform", skipping the weak adhesive and riveting links: fiber transitions continuously at corners, and part count and assembly hours both drop. Shape is designed by braiding path with high freedom — braiding angle and yarn path can follow the load; the price is high mold and braiding machine investment, a long design-and-verification cycle for the path, and preform size limited by the machine bed. So it goes first into aerospace and aviation — small batches, high value, and heavy penalties for failure.

#### Performance account and cost account
The performance account must be counted separately. In-plane: fiber undulates, so tensile and compressive strength and modulus are one notch below an optimally laid laminate at equal fiber content, and fiber volume fraction cannot be pushed high; through the thickness: penetrating fiber raises interlaminar shear, fracture toughness and impact resistance, residual strength after impact holds up, fatigue delamination grows slowly and life is longer instead — "repeated-impact load-bearing parts" are its home ground. The cost account also splits: preform braiding and dedicated equipment are expensive and early design investment is large, but layup, adhesive bonding, riveting and some machining are saved, and part count and assembly hours fall, so small batches are not necessarily dearer. The real knob is braiding parameters (angle, pitch) — with yarn size they set the property ratio in each direction, to be fixed together with the load direction.

#### How the braiding family is divided
"Three-dimensional reinforcement" is not one process but a family. Three-dimensional braiding interweaves yarn along spatial paths continuously, with fiber continuous in all three directions and the best integrity, suiting thick walls and profiled parts; three-dimensional machine knitting ties warp and weft through the thickness, more like weaving multiple cloth layers together, with higher in-plane efficiency; stitching sews the layer interface of a finished laminate with fiber, simple equipment and low cost, but the needle damages in-plane fiber; needling relies on short-fiber entanglement, with density and strength one tier lower; "2.5D" reinforces only shallow interlaminar, between two-dimensional and three-dimensional. Which to pick depends on whether the part needs integral load-bearing, how thick it is and the batch size — different process stages give different results and costs.

### 使用场景
**什么时候用**

- Rocket engine housing joints, drive shafts, impact-resistant protective parts, profiled load-bearing joints
- Thick-walled load-bearing parts under repeated impact with damage tolerance — protection, joints, connection zones
- Integral forming nodes that cut adhesive and riveting steps — T-joints, pipe joints

**什么时候不用**

- Large-area flat plates — laminated boards are cheaper and perform better
- Ultra-thin-walled parts — braided structure has a minimum size limit
- Plate structures where in-plane performance comes first — optimally laid laminates are more efficient
- Low-cost mass parts — braiding machine and preform costs cannot be amortized

### 容易混淆
- vs **laminated CFRP**：A division of labor between a planar strongman and an integral strongman — a laminate is strong in-plane but fears delamination; braiding resists impact all round at a notch lower in-plane — choose by load type.
- vs **stitched or needled composites**：Stitching is "sewing up afterwards", braiding is "interweaving while weaving" — different process stages, different results and costs.
- vs **two-dimensional braided sleeve**：Both are called "braiding", but two-dimensional weaving makes a cloth layer or hollow sleeve with layers still held by resin, mostly for winding/sleeves and thin-walled tubes; three-dimensional weaving makes a thick solid preform with fiber through the thickness. The difference between "one layer of skin" and "a chunk of meat" — do not mix them up by name.

### 选择题
A rocket joint under repeated impact chooses three-dimensional braided composite rather than a laminate. The core reason is?
- A. Braided composite has higher in-plane strength
- B. Fiber runs through the thickness, so interlaminar and impact performance rise sharply and it will not delaminate quietly
- C. Braiding is cheaper
- D. Braiding process is faster

答案: B

解析: The hidden disease of laminated structures is internal delamination after impact — appearance intact but strength lost; three-dimensional braiding sews layers into one body with penetrating fiber, trading a notch of in-plane strength for impact resistance without internal injury.

### 接下来学什么
- [[cfrp]] —— the laminated route for comparison
- [[csic]] —— the braided preform going into ceramic matrix

### 来源
- Three-dimensional braided structure and interlaminar reinforcement mechanisms are standard textile composite industry figures (as of 2026-10)
