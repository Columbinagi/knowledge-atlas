## 1930. Solder Paste

- id: `solder-paste`
- 主题: `t7`

### 是什么
Solder paste is a paste blended from alloy solder powder and a flux vehicle; the industry calls it toothpaste for solder: on an SMT line it is stencil-printed onto pads, components are placed, and one reflow pass completes hundreds of joints in a single furnace run. It consists of two parts — about ninety percent by weight is spherical alloy powder, and the rest is flux: rosin resin, activators, thixotropic agents, and solvents. The alloy powder sets the melting point and joint strength, while the flux breaks the oxide film during heating, protects the molten metal from re-oxidation, and keeps the paste in shape after printing. By alloy there are two major systems, leaded and lead-free; by powder size there are classes such as T4, T5, and T6; by activity there are no-clean, water-soluble, and rosin types — these three things must be fixed together when selecting. Solder paste has a short shelf life and must be used soon after opening; freshness itself is a process parameter.

### 别名
solder paste, SMT solder paste, reflow solder paste

### 图解

```html

<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Solder paste diagram: alloy powder and flux forming joints in reflow"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Solder paste: toothpaste for solder</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Alloy powder + flux blended into paste</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Reflow in four zones: preheat, soak, peak, cool</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">SMT: a thousand joints in one pass</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry common position (as of 2026-10)</text></svg>

```

### 一句话
Reflow soldering turns the paste into hundreds of joints in one heating pass.

### 演示注解
Figure note: alloy powder plus flux blended into paste.

### 正文分点
#### Powder size and viscosity work together
Powder size class is the first process parameter of solder paste. Classes such as T4, T5, and T6 correspond to different powder size distributions, and the larger the number the finer the powder: the smaller the pads and stencil apertures and the finer the component lead pitch, the finer the powder must be, otherwise grains jam in the apertures and nothing prints, or the printed edge slumps. Fine powder has a price too — a larger specific surface area and a stronger tendency to oxidize mean the flux must be more active and storage and warm-up requirements stricter. Viscosity and metal content (often in the 88%~91% class) decide formability after printing: too thin and the deposit slumps, too thick and it comes up short. Both must also match stencil thickness — fine pitch uses a thin stencil, and paste volume is set by aperture area rather than by thickening the stencil to force it in.

#### The four zones of the reflow profile
The reflow profile is the heat control that turns paste into joints: the preheat zone ramps slowly so solvents evaporate and spatter is reduced; the soak zone lets the flux remove the oxide films on pads and powder before the melting point; the peak zone goes above the liquidus of the alloy, so the powder melts, wets the pads, and coalesces into joints; the cooling zone controls the cooling rate so the interfacial intermetallic compound (IMC) grows thin and uniform. Each zone has its own window — too fast a ramp bursts solder beads and exhausts the flux early; too low a peak gives cold joints and no wetting; too fast cooling unbalances IMC growth and joint stress. Real profiles are set from alloy melting point and board heat capacity; a large board and a small board cannot share one profile, and the larger the board and the more uneven the component heat capacities, the more necessary zoned profiling becomes.

#### Lead-free transition and alloy choice
The lead-free transition pushed the mainstream alloys to the SAC family: SAC305 is the most common baseline composition; its melting point is higher than traditional tin-lead, its process window narrower, and both the reflow profile and component temperature tolerance face stricter demands. Low-temperature routes use SnBi alloys, whose melting point is much lower, serving heat-sensitive components, the lower joints of double-sided reflow, and thermally sensitive modules; but bismuth-bearing joints are brittle, and drop and thermal fatigue resistance fall short of SAC, so choose them only after working out the service conditions — the brittleness of low-temperature joints suffers most in drop and bending scenarios, so run a whole-device drop test before choosing SnBi. There are also low-silver formulas such as SAC0307 to cut cost, and high-lead or gold-based brazing fillers for high-temperature service — those already fall outside conventional SMT solder paste. The order for choosing an alloy: component temperature tolerance and service temperature first, then reliability and cost.

#### Flux systems
The flux is the invisible other half of solder paste; by post-solder residue it divides into three types. No-clean leaves little residue and does not absorb moisture, generally needs no board wash, and is the mainstream for consumer and industrial control boards; rosin type has medium activity and more residue, and high-reliability boards often need cleaning; water-soluble type is the most active and must be rinsed with pure water after soldering, otherwise the residue absorbs moisture and corrodes. The higher the activity, the stronger the oxide removal and the greater the corrosion and leakage risk of the residue — higher is not better. No-clean does not mean zero residue either; in high-reliability scenarios such as automotive and medical, the effect of residue on electrochemical migration still has to be evaluated. When selecting, weigh soldering difficulty together with acceptable residue, then decide the alloy and profile.

### 使用场景
**什么时候用**

- SMT reflow soldering
- BGA rework reballing
- Power module assembly
- Placement of fine-pitch QFN, CSP, and tiny chip components — fine powder with a thin stencil
- Reflow of automotive electronics and industrial control boards — no-clean type with SAC alloys

**什么时候不用**

- Manual touch-up soldering — solder wire is more flexible
- Chip-level interconnection — bonding wire or silver sintering
- Joints in long-term high-temperature service — high-temperature brazing filler (high-lead or gold-based) is more stable, while ordinary solder paste creeps and thermally fatigues

### 容易混淆
- vs **sac305**：SAC305 is the alloy composition baseline, and solder paste is the finished form of SAC305 powder plus flux — a material-and-formula relationship.
- vs **conductive-adhesive**：conductive adhesive conducts through silver powder and is a cold connection, while solder paste joins by alloy melting and metallurgy — electrical performance and temperature class differ.
- vs **solder wire**：the alloy composition can be identical, but solder wire feeds point by point with an iron and carries little flux core, suiting manual soldering and rework; solder paste is a printing medium formed in one stencil pass and reflowed board-wide — batch scale and precision are not on the same level.

### 选择题
Why must solder paste be heated along a reflow profile after printing instead of in one step?
- A. Slow heating saves electricity
- B. A higher temperature solders faster and better
- C. The profile lets the flux activate and remove films first, then melt and wet, then cool slowly to form IMC — violent heating bursts solder beads and creates voids
- D. Reflow is there to dry the paste out for storage

答案: C

解析: The reflow profile runs four zones — preheat, soak, peak, cool: first the flux activates and removes oxide films, then the powder melts and wets, then slow cooling forms IMC — direct violent heating bursts solder beads and leaves voids in the joints.

### 接下来学什么
- [[sac305]] —— SAC305 comparison
- [[conductive-adhesive]] —— conductive adhesive comparison

### 来源
- Industry common position (as of 2026-10)