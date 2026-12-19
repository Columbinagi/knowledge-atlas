## 336. Gear Shaving

- id: `gear-shaving`
- 主题: `t3`

### 你可能会说

> Soft gear surfaces need finishing, fast — shave one in seconds.

### 是什么
Gear Shaving free-meshes a shaving cutter with the work, micro-cutting the tooth form into shape — raising hobbed/shaped precision a tier before hardening with cleaner flanks; the volume gear's finishing mainstay.

### 别名
Shaving、Shaving operations、Soft-surface finishing (a positioning description)

### 正文分点
#### Principle
The shaving cutter is "a helical gear gashed with many little cutting slots", free-meshing with the work on crossed axes (no forced index chain — gear contact drives it); the cross angle makes the flanks slide relative to each other, the cutter's edges like countless tiny scrapers shaving the flanks' micro-stock — profile and lead errors micro-corrected, roughness markedly improved. "Free meshing + sliding cut" is its unique kinematics: no forced index chain, precision transmitted by the mesh itself, extremely fast (seconds a gear).

The edge scrapes at near-zero rake rather than rolls: each chip is microns thin, cutting force and heat stay low, and the flank forms under mixed shear and burnishing. That explains shaving's boundary — it lowers roughness well but cannot fix large errors: the bulk of the error lives in hobbing's indexing and eccentricity, and shaving only reworks the outermost layer.

#### What it makes
Pre-hardening (soft gear) finishing: automotive transmission gears (the classic hob → shave → heat chain), motorcycle gears. Correction: profile crowning and lead crowning can be deliberately applied (cutter modification is mature — the usual noise-reduction trick, mesh noise clearly down); one-two grades above hobbing/shaping. Stock: only tenths of a millimeter (micro-cutting). Limits: soft surfaces only (the cutter cannot cut hardened teeth — post-hardening goes grinding or honing), and narrow teeth beside shoulders (retract space). "Soft gears shave, hard gears grind" is gear finishing's basic split.

Hardness is the first boundary: shaving only works in the soft state it can cut, and a typical carburizing gear steel (a 20CrMnTi type) enters shaving after normalizing or quenching-and-tempering; the harder the flank, the faster the edge wears and the weaker the correction (the exact hardness ceiling follows the tool and process documents — this card fixes no number). Scatter is worse than the absolute value — a batch with uneven hardness makes the cutter yield at the soft/hard boundary, leaving profile steps and chatter, so shaving trouble often traces back to billet forging, normalizing and microstructure.

#### Managing the precision loss of "shave then harden"
Shave, then carburize and quench, and heat distortion eats part of the gain — so the shaving chain's precision design budgets "distortion" (shaved precision + distortion compensation = final); distortion-critical gears go "carburize-quench, then grind" or "nitride (low distortion)". The trade's "shaving + distortion control" combo costs far less than grinding — provided heat-treatment distortion is stable, which is exactly the coupling of heat-treatment capability and gear precision.

The distortion budget only pays off when broken down: heat-treatment distortion splits roughly into diameter growth-and-shrink, lead twist and profile distortion, with case depth, loading pattern and quench severity each owning a share; the compensation toolkit is split too — pre-shave counter-distortion (shaving the profile against the expected distortion), heat-treat fixtures that hold shape, and a tighter quench. Nitriding distorts little and preserves shaved precision, but its case is shallow and load capacity limited — the other trade-off.

#### Typical defects
Concave profiles: shaving's inherent tendency (uneven cutting near the pitch point), compensated by cutter modification. Chatter: system stiffness or dull cutters. Pitch error: eccentric clamping. Under-shaved: uneven stock. Shaving QC runs the gear measurement center (profile, lead, pitch, runout — the same big four as hobbing) plus noise testing (NVH — the automotive gear's final judge).

Troubleshoot in order or you will circle in the parameters: first check stock uniformity (back to hobbing's eccentricity and tooth-thickness scatter), then clamping centering and mandrel repeatability, then the cutter (dull edges, a matching modification curve), and only last stiffness and cutting parameters. Flank scoring is mostly not cut but pressed in — fine chips embedded in the flank — pointing at chip evacuation, oil filtration and gash cleaning, not at backing off the parameters.

#### Crossed-axis angle and sliding cut
The cross angle comes from combining the cutter's and the work's helix directions: too small, sliding is weak and the cut drags; too large, the contact line shortens, contact stress climbs and the profile distorts. Common cross angles sit in the 10°–15° range (indicative, varying with the helix combination), and every cutter or part change must re-check it.

Sliding is uneven across the flank: near the pitch point the two flanks almost purely roll and sliding falls to zero, so cutting is weakest there; farther from the pitch point sliding grows and the scrape bites harder. That distribution is the physical root of the concave profile — less cut at the pitch point, more at both ends, so the profile sags and only cutter modification bends the curve back.

#### Traverse: axial, diagonal and radial
Axial traverse: the work moves along its own axis relative to the cutter, shaving the full face width section by section — longest stroke, slowest cycle, but the most freedom for lead modification; crowning and end relief both come from traverse and cutter working together.

Diagonal traverse: the work carries both axial and tangential components along a slanted path, shortening the equivalent stroke and speeding the cycle, with lead-modification power between axial and radial — at the cost of a more complex changeover. Radial traverse: the work feeds in radially only while the cutter width covers the full face, suited to narrow teeth and teeth beside shoulders in high volume; its lead-modification power is weakest and the cutter width must match the part width.

#### Stock and allowance distribution
Shaving removes microns, so "how much stock and how even" decides the outcome earlier than "how precisely it shaves". Stock is set back at hobbing or shaping, typically a few tenths of a millimeter across the tooth thickness (indicative): too much and cutting force and heat rise, inviting chatter and cutter yield; too little and the cut does not clean up, leaving the previous operation's marks.

Uneven stock has three sources: hobbing's radial runout and tooth-thickness scatter, uneven structure and hardness after normalizing or quenching-and-tempering, and thickness drift from cutter wear. The engineering answer is to write the stock into the process card, sample it by tooth thickness or over-pin dimension, group by batch, and re-parameterize heavy batches rather than force the cut — forcing it costs both cutter life and concavity.

#### Cutter modification and life management
The cutter is no standard helical gear: gashes in the flank form the cutting edges, which must cut and also hold and clear chips; the cutter itself is modified to the work's target profile (profile crown, lead crown), writing the process intent into tool geometry — that is where shaving's deliberate noise-reducing modification comes from.

Edge wear shows first in roughness and chatter, then in profile error; cutters can be reground several times, each regrind thinning the tooth and needing centre-distance or stock compensation. Regrinds feed straight into unit cost — a key item of medium-volume economics (exact regrind counts follow the tool and process documents; not public). Group cutters by gear family and index them by modification curve, and judge a change on roughness, noise and profile trend together, not on edge appearance alone.

#### Clamping, centering and the price of free meshing
Free meshing drops the forced index chain: efficiency and precision transfer are direct, but the work is turned by the cutter — the fixture only centers, limits and carries load, transmitting no torque. Fixtures can therefore be light, yet centering error turns straight into pitch and runout error.

Mandrel radial stiffness and repeatability are the keys; thin-walled and web-type gears must be clamped without distortion, and when the face datum and the gear datum disagree, clamping eccentricity gets misread as a profile problem. Cutting force also pushes the work: with weak stiffness the cutter yields, thinning the middle of the lead — so shop-floor scatter is best chased through the work–fixture–spindle stiffness chain before the parameters.

#### Coolant, chip evacuation and thermal stability
Shaving chips are thin, fine and curled, easily lodging in the flank and in the cutter's gashes; pressed into the flank they become scoring, so high-flow flushing, filtration accuracy and gash cleaning are quality items, not auxiliaries.

Oil temperature sets the thermal growth of work and machine; drift over a long run slowly changes tooth thickness and lead, so oil-temperature control, machine warm-up and first-piece/patrol cadence are set together. The fluid also lubricates the edge, but the oil must be chosen alongside washing and heat treatment — residual oil affects the carburizing atmosphere, so cutting performance alone cannot decide it.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Gear shaving: the gashed shaving cutter free-meshes on crossed axes, flank sliding micro-cutting the profile into shape">
  <g transform="rotate(-18 190 70)">
    <circle cx="190" cy="70" r="38" fill="var(--brand)" opacity="0.85"/>
    <circle cx="190" cy="70" r="26" fill="none" stroke="var(--surface)" stroke-width="1.6" stroke-dasharray="6 4"/>
  </g>
  <circle cx="238" cy="136" r="48" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/>
  <g stroke="var(--gray-4)" stroke-width="2">
    <path d="M238 88 v9 M238 175 v9 M190 136 h9 M277 136 h9 M205 103 l6 6 M265 163 l6 6 M271 103 l-6 6 M211 163 l-6 6"/>
  </g>
  <path d="M104 30 A26 26 0 0 1 130 24" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M130 24 l-8 1 M130 24 l-2 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="52" y="20">Shaving cutter (gashed edges)</text>
    <text font-size="12" x="281.2" y="140">Work (soft flanks)</text>
    <text font-size="12" x="122" y="126">Crossed-axis mesh</text>
    <text font-size="12" x="100" y="208">Shave, then quench — budget the distortion</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="88" y1="26" x2="128" y2="44"/>
    <line x1="150" y1="120" x2="192" y2="106"/>
  </g>
</svg>
```

### 一句话
The cutter and work mesh on crossed axes, flank sliding rubbing the micro-edges into precision — the last tier before quenching.

### 使用场景
**什么时候用**
- Medium/large-volume soft-gear finishing (the transmission's standard chain)
- Gears wanting profile crowning for noise (EV and ICE alike)
- Lines whose heat treatment keeps distortion controlled
- Narrow-face, small-module gears with shoulders that allow cutter retract
- Lines with stable upstream hobbing and stock that can be grouped by batch

**什么时候不用**
- Hardened flanks — grinding or honing
- One-offs and small batches — cutter costs will not pay
- Narrow teeth beside shoulders — retract bound
- Batches whose heat distortion scatters too widely for pre-shave compensation — grinding is steadier
- Gears needing two or more accuracy grades higher, where NVH is critical

### 主线位置
当前: 1
标题: Shaving flow
说明: Free-mesh micro-cutting; seconds a gear

1. Hob or shape with stock —— cut the teeth, shaving allowance left
2. Clamp and set —— the crossed-axis angle set
3. Shave —— free-mesh sliding cuts, axial or diagonal traverse
4. Crown control —— traverse and cutter modification to the profile curve
5. Inspect teeth —— profile, lead and pitch checks; on to heat treatment

### 容易混淆
- vs **Gear Grinding**：soft vs hard faces — shaving runs before quenching (cheap, fast, crownable, lower ceiling); grinding after (dear, slow, top precision); "volume soft gears shave, high-precision hard gears grind". The difference is sequence position and precision tier.
- vs **Gear Honing**：cutting edges vs abrasive — honing's resin-abrasive gear lightly grinds and polishes (weak correction, post-hardening duty); shaving's metal edges correct strongly (soft surfaces); "shaving for precision, honing for polish". The difference is tool and correction power.
- vs **Gear Hobbing**：rough cut vs fine trim — hobbing cuts the teeth (with stock); shaving trues them (micro-removal); upstream and downstream, not rivals. The difference is sequence and removal.
- vs **Power Skiving**：free mesh vs forced synchronisation — shaving is driven by flank contact with no index chain and only micro-corrects soft flanks; power skiving is a generating cut with cutter and work force-synchronised, reaching hardened flanks and paying off even in small batches, but it needs a dedicated machine and synchronisation control; medium-volume soft-flank cycle time and modification cost remain shaving's ground. The difference is drive method and hardness window.

### 选择题
Why do transmission gears run "hob → shave → carburize-quench" rather than straight "hob → grind" — the economic logic?
- A. Shaving is cheaper than hobbing
- B. Shaving does a part in seconds with excellent crowning, and with heat distortion controlled its total cost beats grinding by far — grinding only enters when distortion runs away or precision climbs
- C. Shaving is more precise than grinding
- D. Grinding cannot crown
答案: B
解析: Gear finishing's cost lives in tempo and tooling — shaving's efficiency wins the controlled-distortion medium-volume chain outright; grinding's precision ceiling is higher (C backwards), grinding can crown too (D wrong), and hobbing is cheaper than shaving (A wrong).

### 接下来学什么
- [[gear-grinding]] —— hardened flanks' finishing: gear grinding
- [[gear-hobbing]] —— shaving's upstream: hobbing
- [[gear-honing]] —— post-hardening's light option: gear honing
- [[gear-shaping]] —— cluster and internal teeth: gear shaping
