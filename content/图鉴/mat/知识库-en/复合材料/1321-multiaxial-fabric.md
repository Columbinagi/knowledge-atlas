## 1321. Multiaxial Glass Fabric

- id: `multiaxial-fabric`
- 主题: `t5`
- 分类: `c20`

### 是什么
Multiaxial glass fabric is a "dry cloth" of several glass fiber layers laid at set angles (0°, 90°, ±45°) and stitched together with stitching thread — it carries no resin itself; lay it in the mold and infuse resin by vacuum or RTM, and after cure it becomes a multi-directional glass-reinforced part. Its core is that "the angle can be designed": wherever the principal stress goes, lay enough fiber layers at the matching angle; one cloth equals several unidirectional plies laid at once, saving layup hours and preventing wrong direction. Common specs are set by areal weight, layer count and angle combination; wind blade main beams and skins are its biggest application. Because the fiber layers are laid flat and straight, held only by stitching, with no woven crimp, property translation is clearly higher.

### 别名
Multiaxial fabric, stitched fabric, multiaxial stitch mat

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Multiaxial glass fabric: multiple glass fiber layers at 0/90/plus-minus 45 degrees stitched into a dry cloth that becomes a multi-directional glass-reinforced part after vacuum infusion"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Multiaxial glass fabric: blade skeleton</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">0/90/±45° plies stitched per load</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Stitched flat fibers, no crimp</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Vacuum infusion — dry cloth</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Wind blade main reinforcement</text></svg>
```


### 一句话
A 0/90/±45° stitched multi-directional fabric — the wind blade skeleton's reinforcement

### 演示注解
Figure note: the 0/90/±45° layers are stitched per load direction.

### 正文分点
#### The multiaxial layup account
The layup account is settled by loads: the 0° layer carries axial tension and bending, the 90° layer carries hoop and transverse loads, the ±45° layer carries shear and torsion — a multi-angle design stitched into one cloth, so laying it in the mold is a ply stack already in order. "Angle is structure" is the core parameter: at the same gram weight, different angle combinations differ several times over in stiffness and strength, so an order must come with a ply book, not just "a roll of multiaxial fabric". Against hand layup of chopped mat or unidirectional plies one layer at a time, it arrives in one shot, layer sequence cannot be wrong, angle precision is high, layup hours drop, and interlaminar consistency in thick parts is better. Areal weight and layer count set single-layer thickness, and total thickness is checked by summing the ply book.

#### Stitching is not weaving
Stitching is not weaving — this is its mechanical root: the fiber layers are locked up and down by stitching thread (mostly polyester), and the yarns stay flat and straight without the woven crimp that warp and weft make; under load the fibers need not first be "straightened", and the load travels along the fiber from the moment it is laid, so property translation is notably higher than woven fabric. "Flat straight fiber" is the mechanical confidence of multiaxial, but it also brings two usage rules: the stitch itself does not carry load, it only holds the layers, and stitch density and thread tension affect interlaminar strength and fiber damage; cutting and layup direction cannot be changed at will — turn the 0° layer wrong and the designed stiffness no longer stands. Stitching also leaves needle holes, and resin flows through them during infusion, so the flow design must count them in.

#### Wind blade application
Wind blades are its biggest application: main beam caps and skins use multiaxial glass fabric with vacuum infusion, and a blade tens of meters long with a section tens of millimeters thick forms in one shot because dry cloth lays up fast, flow distance is controllable and resin infuses fully under vacuum. The bigger the blade and the more plies, the more the "one cloth equals several plies" value shows — one less ply means one less chance of error and one less splice. Against the prepreg route (resin-laden semi-finished cloth, autoclave cure), "dry cloth plus infusion" needs no autoclave and has lower tooling investment, winning on cost and scale; the price is that resin content and porosity depend more on the infusion process, and dry patches, resin-rich areas and whitening must be handled by flow design and vacuum.

#### Selection and companion process
Selecting multiaxial fabric starts with three things: angle combination per principal stress direction, areal weight and layer count per total thickness and infusion capability, and width and roll format per cutting layout. Areal weight is not higher-is-better: too thick a single layer and resin cannot infuse through the thickness, giving dry patches and resin-rich areas. The companion process decides final quality: vacuum infusion suits large, low-pressure, one-shot parts; RTM suits smaller parts with higher surface and fiber-content requirements; pultrusion makes constant-section profiles. The resin system must match the fabric — epoxy, vinyl ester and polyurethane each have their own cure window and viscosity curve. Finally the stitching thread: polyester is cheap and bonds so-so with resin, glass thread resists temperature better but costs more — decide by service temperature and interlaminar requirements.

### 使用场景
**什么时候用**

- Wind blade main beams and skins — large thick sections by vacuum infusion
- Boats and storage tanks — large-area layer bonding with fast layup
- Pultruded profiles (bridge railings, cable trays, platform gratings) — constant-section continuous production
- Glass-reinforced parts for new energy vehicles and rail transit — medium batches with multi-directional loads

**什么时候不用**

- Ultra-thin high-precision layups — unidirectional prepreg is more controllable
- Low-curvature complex surfaces — drapability needs a separate assessment
- Aviation primary load-bearing parts — porosity and fiber volume fraction requirements are extremely high; the prepreg autoclave route is more reliable

### 容易混淆
- vs **prepreg**：Prepreg is a resin-impregnated semi-finished cloth (controlled resin content, cold-stored); multiaxial fabric is a dry fabric with resin infused on site — the "wet" and "dry" boundary decides process route and scale.
- vs **gfrp**：Glass-reinforced plastic is the cured product; multiaxial fabric is the intermediate reinforcement before cure — from "cloth" to "plastic" the resin step is still missing.
- vs **Chopped-strand mat**：Chopped mat has random fibers, isotropic, cheap and low in strength, suited to hand layup and surface sealing; multiaxial fabric has directional fibers, high strength and needs infusion equipment — "mat for surface, cloth for load".

### 选择题
Why does multiaxial stitched fabric have higher property translation than woven fabric?
- A. Woven fabric cannot be impregnated with resin
- B. Stitching thread is stronger
- C. Multiaxial fabric is thinner
- D. Woven fabric has warp and weft interlacing that forms crimp (straightened first under load, losing stiffness); stitched fibers lie flat and straight so load travels directly along them — higher property translation

答案: D

解析: Woven fabric's warp and weft interlace into crimp — under load the crimp straightens first, losing stiffness; stitching lays the layers flat and straight and holds them with polyester thread alone — the fiber stays straight and, after cure, load travels directly along it, giving higher property translation.

### 接下来学什么
- [[prepreg]] —— the resin-laden semi-finished comparison — CF prepreg
- [[gfrp]] —— the cured-product comparison — GFRP glass-reinforced plastic

### 来源
- Industry standard figures (as of 2026-11)
