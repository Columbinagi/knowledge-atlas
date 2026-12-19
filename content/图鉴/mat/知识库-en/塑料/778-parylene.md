## 778. Parylene Coating

- id: `parylene`
- 主题: `t2`
- 分类: `c9`

### 是什么
Parylene is a vapor-deposited conformal coating — the monomer gasifies and deposits "molecule by molecule" onto the surface: a film of a few micrometers wraps medical devices and circuit boards with no blind spot, and even needle-tip crevices are covered evenly, its unique skill. The process route is unusual: solid dimer first sublimes, then cracks at high temperature into monomer, and the monomer gas enters a room-temperature deposition chamber and spontaneously polymerizes into film — no solvent and no liquid flow anywhere, so it reaches any open path. Common types split by molecular structure into N, C, D and HT (C is chlorinated poly-para-xylylene, with better barrier and insulation), and film thickness runs in the typical few-to-tens-of-micrometers range by protection target. It is a surface protection material, not a structural one — strength and load stay with the substrate; cleanliness and surface activation before coating decide success.

### 别名
Parylene, para-xylylene coating, vapor deposition coating

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Parylene coating schematic: vapor-deposited conformal film"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Parylene: a molecular-level conformal coating</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Vapor deposition wraps every corner</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Medical catheters and PCB protection</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Catheters and needles · PCB · MEMS and magnets</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Parylene schematic: vapor-deposited conformal film</text></svg>
```

### 一句话
Vapor deposition with no blind spot — a "molecular-level coating" that wraps even needle-tip crevices.

### 演示注解
Figure note: vapor deposition wraps every corner with no blind spot.

### 正文分点
#### The Unique Skill of Vapor Deposition
Vacuum vapor-phase polymerization — monomer gas diffuses freely, film thickness uniformity within ±10%, no runs and no pinholes, which liquid coating cannot do. The process has three steps: the dimer sublimes in the 100°C class, cracks in a pyrolysis furnace in the 600°C class into monomer, and the monomer meets the substrate surface in a room-temperature deposition chamber and polymerizes into film. Because it is gas diffusion, not liquid flow, deep holes, crevices, needle tips and the back side of devices all get the same thickness, with none of liquid paint's "shadow zones" or runs; deposition happens under vacuum and the film holds no solvent, so there is neither solvent residue nor a bake-cure step. Process attention goes to chamber size and loading — how many parts per run and how they are arranged decide thickness distribution and throughput, the biggest difference from spray coating in production-line organization.

#### Protection at a Few Micrometers
A few micrometers of film combine high dielectric strength with biocompatibility — it serves both medical catheters and PCB protection, wrapping even needle-tip crevices. As insulation and barrier it delivers substantial breakdown strength and low moisture vapor transmission at a few micrometers, and resists salt fog, mold, and acid/alkali vapor; the material itself passes biocompatibility testing and can contact human tissue and blood directly, which is why catheters, guidewires, needles and implantable devices use it. For PCBs and MEMS its value is "thin, even, no blind spot": it protects solder joints and traces without changing part dimensions or flexibility. Note it protects the surface, not the bulk — the substrate's own heat resistance and strength problems are beyond a coating.

#### The Boundary of Adhesion
Its anchoring to the substrate is weak — adhesion depends on surface activation pretreatment, and untreated spots are delamination risks. Parylene films by surface polymerization with no chemical bond to the substrate, relying on van der Waals forces and mechanical anchoring; oil, mold release, oxide or moisture on the surface and the film will not hold. Standard practice is plasma cleaning or silane coupling agent before deposition to raise surface energy; on smooth metals and some plastics the coupling agent is almost mandatory. The engineering boundary to remember: do not expect it to take friction and scraping, since clamping and insertion during assembly wear the film away; and do not schedule a heavy cleaning step after deposition. Thicker film raises barrier, but adhesion does not rise with thickness and stress makes peeling more likely instead.

#### Type and Thickness Selection
Parylene is not one material but a family: type N is unsubstituted poly-para-xylylene, best balanced in dielectric performance and permeability; type C carries one chlorine on the benzene ring, with better barrier and insulation and a higher deposition rate, the mainstay of PCB protection; type D carries two chlorines, one grade higher in barrier, often used where lower moisture vapor transmission is wanted; type HT is the high-temperature modified grade, with a higher long-term service temperature, suited to automotive and avionics electronics. Selection reads three things first: protection target (moisture vapor, salt fog, chemicals), service temperature, and whether it touches the human body. Thickness follows the target, commonly a few micrometers for medical and electronic protection, rising to the teens or tens of micrometers for high barrier; thicker film brings stress and flexibility problems, and thin devices (flex boards, catheters) prefer multiple thinner depositions over one thick one.

### 使用场景
**什么时候用**

- Anti-slip insulation on medical catheters and needles
- PCB protection (moisture, salt fog, mold)
- Coating of MEMS and magnetic devices
- Insulation and encapsulation of implantable devices (biocompatible, dense, pinhole-free)
- High-reliability protection of automotive and avionics electronics (type HT, validation governs)

**什么时候不用**

- Thick coating requirements — a few to tens of micrometers is its territory
- Surfaces that must take friction and wear — the film is thin and adhesion limited, and it wears off
- Board-level protection needing on-site rework — coating removal needs dedicated equipment, rework is costly

### 容易混淆
- vs **PTFE**：PTFE is a solid fluoroplastic (hot, wear-resistant parts), Parylene a vapor-deposited thin film (micrometer surface protection) — "bulk material" versus "conformal film".
- vs **ePTFE**：ePTFE is an expanded microporous membrane (breathable, water-blocking), Parylene a dense pinhole-free film (all-round barrier) — "microporous function" versus "dense protection".
- vs **Liquid conformal coatings (acrylic/polyurethane/silicone)**：conformal coatings go on by brush, spray or dip, cheap and reworkable, but thickness is uneven and crevices have shadow zones; Parylene is vacuum vapor deposition, thinner, more even and with no blind spot, at the cost of large equipment investment and difficult removal. "Cheap and reworkable" versus "thin and even but costly".

### 选择题
How does Parylene achieve "no blind spot"?
- A. Parylene is vacuum vapor-phase polymerization — molecular-level deposition leaves no blind spot, which liquid paint cannot do
- B. Parylene is a spray paint coating
- C. Parylene film is millimeters thick
- D. Parylene does not insulate

答案: A

解析: The monomer gasifies, diffuses freely to any surface and polymerizes there — independent of liquid flow, the inner walls of pinholes and crevices receive the same thickness as the outer surface, which liquid coating cannot achieve.

### 接下来学什么
- [[ptfe]] —— raw-tape contrast
- [[eptfe]] —— ePTFE contrast

### 来源
- Industry common practice (as of 2026-11)
