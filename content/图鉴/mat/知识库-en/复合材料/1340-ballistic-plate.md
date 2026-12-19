## 1340. Ballistic Plate

- id: `ballistic-plate`
- 主题: `t5`
- 分类: `c21`

### 是什么
A ballistic plate is the plate inserted into the front and back pockets of a tactical vest; a typical build is a layered composite of "hard ceramic face + soft fiber backing": the face uses high-hardness ceramics such as aluminum oxide, silicon carbide or boron carbide and is there to shatter and blunt the incoming projectile core; the backing uses multiple layers of aramid or ultra-high-molecular-weight polyethylene (UHMWPE) fiber and is there to catch the ceramic fragments and residual projectile and spread the remaining kinetic energy. The two materials divide the work clearly — the hard face breaks the bullet, the soft face absorbs energy — and neither layer works alone: ceramic only would crack and spray fragments, fiber only would not stop a rifle bullet. Products are usually small single- or double-curved plates with bound edges and a waterproof, wear-resistant fabric cover.

### 别名
Ballistic ceramic plate, individual protection insert

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Ballistic plate schematic: the projectile shatters the ceramic face and its kinetic energy is ground down, while the aramid backing bulges and deforms to catch the debris and spread the energy; the hard face breaks the bullet and the soft face absorbs the energy"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Ballistic plate: hard breaks, soft absorbs</text><line x1="140" y1="28" x2="140" y2="44" stroke="var(--orange)" stroke-width="2"/><path d="M140 48 l-5 -9 h10 z" fill="var(--orange)"/><rect x="70" y="52" width="140" height="18" fill="var(--surface)" stroke="var(--border)"/><line x1="140" y1="60" x2="126" y2="53" stroke="var(--orange)" stroke-width="1"/><line x1="140" y1="60" x2="154" y2="53" stroke="var(--orange)" stroke-width="1"/><line x1="140" y1="60" x2="124" y2="64" stroke="var(--orange)" stroke-width="1"/><line x1="140" y1="60" x2="156" y2="64" stroke="var(--orange)" stroke-width="1"/><rect x="70" y="74" width="140" height="22" fill="var(--bg-soft)" stroke="var(--border)"/><path d="M70 96 Q 140 116 210 96" fill="none" stroke="var(--brand)" stroke-width="2"/><text x="64" y="64" text-anchor="end" font-size="12" fill="var(--text-3)">Ceramic</text><text x="64" y="88" text-anchor="end" font-size="12" fill="var(--text-3)">Backing</text><text x="252" y="62" font-size="12" fill="var(--text-2)">Face cracks = work</text><text x="252" y="82" font-size="12" fill="var(--text-2)">Backing spreads load</text><text x="252" y="106" font-size="12" fill="var(--orange)">Multi-hit by zoning</text><text x="140" y="140" text-anchor="middle" font-size="12" fill="var(--text-3)">Breaking is a mechanism</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Hard breaks, soft absorbs — each stops a hit</text></svg>
```

### 一句话
The ceramic face is extremely hard — the core shatters on impact and its kinetic energy is ground away; the fiber backing is extremely tough — it bulges, catches the debris and spreads the energy: hard breaks, soft absorbs, and the ceramic "sacrificing itself into a shield" is the mechanism, not a failure.

### 演示注解
Figure note: the orange projectile enters the upper ceramic layer, and the radiating short lines are cracking; the brand-colored bulge on the lower edge of the backing is the deformation that catches the debris.

### 正文分点
#### Two materials, one line of defense
The ceramic face (aluminum oxide/boron carbide/silicon carbide) is extremely hard — the core shatters on impact and its kinetic energy is ground away; the fiber backing (aramid or UHMWPE) is extremely tough — it catches the ceramic debris and residual projectile and spreads the deformation energy; "hard breaks, soft absorbs" is the classic division of ballistic design. The physical basis is the complementarity of hardness and toughness: ceramic hardness far exceeds that of the projectile core, the impact instantly raises enormous stress on the core surface, shaving, blunting or shattering it, while the ceramic itself forms a crushing cone that turns a point load into an area load, giving the backing its chance to absorb energy through large deformation. The backing's job is not to block but to catch — fibers stretch, break and pull out layer by layer, turning residual kinetic energy into fracture work and interlayer friction heat. So ceramic cracking is a design expectation, not a quality problem.

#### Material grades and the weight ledger
Aluminum oxide is cheap but heavy (entry-level body armor); boron carbide is the lightest and strongest but expensive (premium plates) — the protection level and the backing ply count together decide "can it be carried?"; steel plate armor is cheap and durable but several times heavier, still common on police vehicles, while individual troops moved to composites long ago. The trade-off among the three ceramics is density versus cost: aluminum oxide has the highest density and the lowest price, suited to mass issue; silicon carbide sits in the middle and is the common choice for individual plates; boron carbide has the lowest density and the highest hardness, but its sintering difficulty and cost are also the highest, so it goes into weight-sensitive grades. The weight ledger must be counted with the backing: at the same protection level, the weight saved on the face is often partly paid back by more backing plies — "the lightest ceramic" is not the same as "the lightest plate".

#### Single hit and multiple hits
After the ceramic cracks, secondary protection at the impact point drops — multi-hit protection relies on face zoning and backing design; this is also where the shot-count index in ballistic test standards comes from. Once a round hits, the ceramic near the impact has already broken into a cone-shaped zone, and a second round finds the constraint and hardness there reduced, so "single-hit plate" and "multi-hit plate" are two design targets. The usual multi-hit approach is face zoning: the ceramic is made into small tiles or grooved segments so damage stays inside one cell; the backing uses interlayer stitching and cross-plied layup to spread the impact over a larger area and avoid local penetration. Testing fires the specified number of rounds of the specified type at the specified spacing, and acceptance is that none penetrates — not just the first.

#### Choosing the backing fiber
The backing is the main energy absorber, and fiber choice looks at three things: specific strength, ballistic performance and environmental resistance. Aramid fiber resists heat, chemicals and creep, stays stable in hot-humid environments, and is the common choice for military and police plates; UHMWPE fiber has higher specific strength and lower density and is lighter at the same protection level, but its temperature ceiling is low and it creeps under long-term heat or load, so storage and service temperatures must follow the maker's rules. The two are often mixed by zone: aramid on the ceramic side for heat resistance, UHMWPE on the body side for lower weight. Layup calls for cross-plied layers and interlayer stitching — fibers must cross so the impact spreads in-plane; the backing also needs waterproof encapsulation, because aramid absorbs moisture and UHMWPE fears long-term UV.

### 使用场景
**什么时候用**

- Inserts for military and police body armor, local reinforcement of special vehicles
- High-level individual protection against rifle bullets — hard plates go on only for threats a soft ballistic layer cannot stop
- Local armor reinforcement for vehicles and fixed sentry posts — small-area, replaceable protective parts

**什么时候不用**

- Long-term sun and high-temperature storage — the resin backing and ceramic interface age, so service life must be managed
- Everyday stab protection — that is another flexible material system
- Protection covering limbs and joints — hard plates only suit the large flat front and back of the torso; bending and conforming are limited
- Continued use after one hit — protection at the cracked zone drops; manage it by the single-hit/multi-hit index and replacement rules

### 容易混淆
- vs **Steel ballistic plate**：An order-of-magnitude weight gap — a steel plate at the same protection level is 2–3 times heavier; steel holds and does not break, while ceramic sacrifices itself into a shield — different mechanisms.
- vs **Pure fiber soft ballistic layer**：A soft layer stops only low-velocity handgun bullets — a high-velocity rifle bullet needs the hard face plus soft backing combination; a soft backing alone cannot stop it.
- vs **Stab-resistant suit**：A different problem — stab protection looks at shear and puncture by sharp blades and relies on dense fabric or metal pieces; ballistic protection manages the kinetic energy of high-velocity projectiles through ceramic breaking the core plus fiber absorbing energy, and one plate can hardly optimize both threat types.

### 选择题
Why is it normal by design that the ceramic face of a ballistic plate cracks after being hit?
- A. The ceramic is not strong enough
- B. The face's mission is to break — the cracking process consumes the core's kinetic energy and the backing catches the debris; single-point multi-hit capability is ensured by zoning design
- C. Ceramic is lighter
- D. Cracking makes replacement easier

答案: B

解析: Ballistic protection is energy management: a hard face breaking the bullet is an active energy-consuming process, not a defect — the core is ground and blunted inside the ceramic and the residual energy is handed to the fiber backing to spread; breaking is the mechanism, not a failure.

### 接下来学什么
- [[b4c]] —— the face material of premium plates
- [[uhmwpe-fiber]] —— one of the main backing fibers

### 来源
- Police and civil ballistic equipment — common industry practice (as of 2026-10)
- The ceramic face plus fiber backing mechanism is common individual-protection industry practice
