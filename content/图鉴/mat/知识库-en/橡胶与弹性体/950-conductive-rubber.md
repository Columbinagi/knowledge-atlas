## 950. Conductive Rubber

- id: `conductive-rubber`
- 主题: `t3`
- 分类: `c16`

### 是什么
Conductive rubber is a functional elastomer made by filling a rubber base with conductive filler — the filler can be conductive carbon black, carbon nanotubes, graphite, or silver-coated glass beads, aluminum particles or silver powder. It does two jobs at once: the rubber base compresses and seals, the filler forms a network in the base and conducts, so one part solves "shielding + water and dust proofing". The switch of conductivity is "percolation": with filler near the critical volume fraction the particles go from isolated to touching and volume resistivity drops off a cliff; more filler conducts better but elasticity, elongation and processability all worsen. By conductivity level there are roughly three tiers — anti-static, EMI shielding and electrode grade — and the filler system and cost differ widely between tiers.

### 别名
Shielding rubber, conductive elastomer, EMI rubber

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Conductive rubber schematic: once filler reaches the critical volume fraction the particles touch and form percolation paths, resistivity falls off a cliff, the rubber base compresses to seal and the filler network conducts, shielding and sealing in one"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Conductive rubber: the percolation knee</text><rect x="24" y="34" width="160" height="72" rx="8" fill="var(--surface)" stroke="var(--border)"/><text x="104" y="50" text-anchor="middle" font-size="12" fill="var(--text-2)">Below critical: insulating</text><circle cx="56" cy="70" r="6" fill="var(--border)"/><circle cx="90" cy="86" r="6" fill="var(--border)"/><circle cx="124" cy="64" r="6" fill="var(--border)"/><circle cx="150" cy="90" r="6" fill="var(--border)"/><circle cx="70" cy="96" r="5" fill="var(--border)"/><rect x="216" y="34" width="160" height="72" rx="8" fill="var(--surface)" stroke="var(--border)"/><text x="296" y="50" text-anchor="middle" font-size="12" fill="var(--brand)">Past knee: conducts</text><circle cx="248" cy="70" r="6" fill="var(--brand)"/><circle cx="278" cy="82" r="6" fill="var(--brand)"/><circle cx="308" cy="66" r="6" fill="var(--brand)"/><circle cx="338" cy="88" r="6" fill="var(--brand)"/><circle cx="262" cy="94" r="5" fill="var(--brand)"/><line x1="254" y1="72" x2="272" y2="80" stroke="var(--brand)" stroke-width="2"/><line x1="284" y1="80" x2="303" y2="68" stroke="var(--brand)" stroke-width="2"/><line x1="312" y1="70" x2="334" y2="86" stroke="var(--brand)" stroke-width="2"/><rect x="24" y="118" width="170" height="40" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/><text x="109" y="134" text-anchor="middle" font-size="12" fill="var(--text-2)">EMI: silver glass or Al</text><text x="109" y="151" text-anchor="middle" font-size="12" fill="var(--text-3)">Cabinet seams: shield + seal</text><rect x="206" y="118" width="170" height="40" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/><text x="291" y="134" text-anchor="middle" font-size="12" fill="var(--text-2)">ESD: conductive carbon</text><text x="291" y="151" text-anchor="middle" font-size="12" fill="var(--text-3)">Cheap · loose spec</text><text x="200" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">Self-regulating: hot = high R = low power</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Base seals; filler conducts — filled ≠ conductive</text></svg>
```

### 一句话
With filler at the critical volume fraction the particles touch and form percolation paths: resistivity falls off a cliff — the core of compound engineering is sitting at the knee where it "conducts enough without destroying elasticity", with the rubber base sealing and the filler network conducting.

### 演示注解
Figure note: in the left frame the dots are isolated (insulating), in the right frame the bright dots join into a line (past the knee, conducting) — the gap between "filled with carbon black" and "conductive rubber" is exactly that line.

### 正文分点
#### Conduction Comes from the Percolation Network
With filler near the critical volume fraction the particles go from isolated to overlapping, conductive paths suddenly form, and volume resistivity drops off a cliff — that knee is the "percolation threshold". The threshold depends on filler shape and dispersion: carbon black with small particle size and high structure has a low threshold; metal particles conduct by contact and need a higher loading to connect.

The core of compound engineering is sitting near the knee where it "conducts enough without destroying elasticity": too little filler and it does not conduct, too much and hardness shoots up, elongation and rebound fall sharply, and the softness sealing needs is gone. So conductive rubber's hardness tiers are usually higher than solid rubber on the same base — the price of trading elasticity for conductivity. Uneven mixing leaves "conductive islands" and the part's resistance fluctuates.

#### Two Main Uses, Two Fillers
EMI gaskets use silver-coated glass beads, silver-coated aluminum particles or nickel graphite — balancing conductivity, light weight and environmental sealing, with cabinet door seams, telecom equipment and shielded room joints as standard places; static discharge and keypads use conductive carbon black — cheap, with far looser resistance requirements.

The trade-off between the two fillers is direct: metal fillers conduct well and shield strongly but are dense, expensive and settle during mixing; carbon black is cheap and light but its resistance cannot drop as low as metal systems and shielding is limited. Selection first fixes "how conductive" — the carbon black tier for anti-static, the metal tier for shielding. Conductivity and sealing hold at the same time: the rubber base compresses and seals, the filler network conducts.

#### The Branch That Heats When Energized
Constant-power heat tracing tapes, heated desk mats and snow-melting mats use Joule heat — conductive rubber as a resistor, energized to heat, for freeze protection and insulation. Self-regulating tracing tape is more interesting: as temperature rises the base expands, filler spacing opens, resistance grows and power falls automatically, giving self-limiting protection without an extra thermostat.

The behavior comes from the structural sensitivity of the carbon black percolation network — conduction depends on particle contact, and anything that expands or contracts the base changes resistance. The reverse is its weakness: over long service, base aging and filler migration make resistance drift, so drawings for heating parts usually do not fix one resistance value but give a range and a power tier.

#### How Shielding Effectiveness Is Specified
Shielding effectiveness is expressed in decibels: a few tens of dB blocks most field strength, a higher tier counts as high shielding, and the specific figure is set by the equipment standard. Note that the shielding effectiveness of a conductive rubber gasket depends not only on the material's resistivity but even more on "contact" — insufficient compression, paint on the mating surface or oxidation drop it a whole tier.

So cabinet design treats the gasket as a structural part: groove width, compression ratio and fastener spacing must match gasket hardness, and joints must consider corrosion and electrochemical compatibility (silver-coated parts against aluminum housings need galvanic corrosion protection). Drawings usually state hardness tier, compression ratio range, surface resistance or shielding effectiveness tier, and the matching requirements for substrate cleanliness and conductive coating.

### 使用场景
**什么时候用**

- EMI shielding gaskets for cabinets and telecom equipment, anti-static work surfaces, self-regulating heat tracing tapes
- Housing shielding gaskets for medical electronics and test instruments (sealing and conduction in one)

**什么时候不用**

- Electrical insulation parts — it is essentially "rubber that leaks", forbidden for insulation
- High-current conduction — contact resistance and power capacity are insufficient, use metal
- Long-term sealing in strongly corrosive media — metal fillers corrode and resistance drifts

### 容易混淆
- vs **metal shielding mesh**：metal conducts well but does not seal; conductive rubber combines "shielding + sealing" and is the standard answer for cabinet seams.
- vs **ordinary carbon black filled rubber**：ordinary reinforcing carbon black does not form percolation paths and stays insulating; conductive carbon black conducts only at the critical loading — "filled with carbon black" is not "conductive rubber".
- vs **anti-static agent modified rubber**：anti-static agents release charge by migrating to the surface and absorbing moisture, reach only the anti-static tier and vary with humidity; conductive rubber conducts through the filler network in the bulk, with stable resistance up to the shielding tier — "surface release" and "bulk conduction" are two different things.

### 选择题
Cabinet door seams use conductive rubber gaskets rather than metal finger stock mainly because?
- A. Conductive rubber has lower resistance
- B. The rubber base also provides environmental sealing, integrating shielding with water and dust proofing
- C. Conductive rubber is cheaper
- D. Conductive rubber bears more pressure

答案: B

解析: Cabinet seams must block both electromagnetic leakage and dust and moisture — metal finger stock solves only the former; metal-filled rubber merges the two functions into one part, and sealing is exactly rubber's home ground.

### 接下来学什么
- [[emi-shielding]] —— the full landscape of shielding materials
- [[epdm]] —— the common base rubber

### 来源
- Percolation theory and EMI gasket applications are general practice of the functional composites industry (as of 2026-10)
