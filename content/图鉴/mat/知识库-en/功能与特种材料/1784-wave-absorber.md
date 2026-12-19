## 1784. Microwave Absorbing Material

- id: `wave-absorber`
- 主题: `t7`

### 是什么
Microwave absorbing material is a functional material that swallows electromagnetic waves through magnetic loss and dielectric loss - it does not reflect, it only dissipates; it is the core of stealth and of anechoic chambers, the exact opposite of the bounce of a shielding material. It works in the microwave bands used by radar and communications, and the core metric is reflectivity: by industry convention -10 dB means about nine tenths of the energy absorbed and -20 dB about nine tenths of nine. By loss mechanism it splits into a magnetic-loss type and a dielectric-loss type, and real formulations compound both fillers to gain thinner, lighter and broader bandwidth. Engineering rarely uses powder directly but builds coatings, tiles, pyramids or load-bearing structural parts, common matrices being epoxy, polyurethane or rubber, with the form chosen by mounting position and maintenance mode.

### 别名
Radar absorbing material (RAM), microwave absorbing material

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Microwave absorbing material: the wave enters through impedance matching and magnetic and dielectric losses dissipate it into heat with no echo; shielding bounces the wave straight back; shape scattering does most of the work and the material cleans the edges, with anechoic wedges and phone ferrite sheets as civil branches"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Absorb: in, never out</text><rect x="100" y="44" width="84" height="82" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/><line x1="30" y1="85" x2="92" y2="85" stroke="var(--text-2)" stroke-width="1.5"/><polygon points="90,81 90,89 98,85" fill="var(--text-2)"/><text x="62" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">Incoming</text><line x1="104" y1="85" x2="126" y2="85" stroke="var(--orange)" stroke-width="2"/><line x1="130" y1="85" x2="146" y2="85" stroke="var(--orange)" stroke-width="1.5"/><line x1="150" y1="85" x2="162" y2="85" stroke="var(--orange)" stroke-width="1"/><text x="171" y="80" text-anchor="middle" font-size="12" fill="var(--orange)">Heat</text><text x="99" y="140" text-anchor="middle" font-size="12" fill="var(--brand)">Absorb: no echo, just heat</text><line x1="200" y1="40" x2="200" y2="144" stroke="var(--border)" stroke-width="1"/><rect x="296" y="44" width="84" height="82" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.5"/><line x1="216" y1="85" x2="290" y2="85" stroke="var(--text-2)" stroke-width="1.5"/><polygon points="288,81 288,89 296,85" fill="var(--text-2)"/><text x="250" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">Incoming</text><line x1="294" y1="62" x2="234" y2="62" stroke="var(--text-2)" stroke-width="1.5"/><polygon points="236,58 236,66 228,62" fill="var(--text-2)"/><text x="262" y="54" text-anchor="middle" font-size="12" fill="var(--text-2)">Bounced back</text><text x="257" y="140" text-anchor="middle" font-size="12" fill="var(--text-3)">Shield: echo returns</text><text x="200" y="162" text-anchor="middle" font-size="12" fill="var(--text-2)">Match in, loss out, becomes heat</text><text x="200" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">Shape scatters most, coating cleans edges</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Stealth eats the echo, cabinets bounce it</text></svg>
```

### 一句话
"Gets in, cannot get out" is the whole design - the surface impedance is matched so the wave enters without reflecting, then magnetic and dielectric losses dissipate it into heat step by step and there is no echo left to form; shielding bounces it back, absorbing eats it, and in stealth engineering shape scattering takes the bulk while the material cleans up the corner residue.

### 演示注解
Figure note: inside the brand-color frame of the left column the orange arrows narrow stage by stage - the incoming wave is eaten into heat and no echo remains; the right column shows the shielding wall bouncing the wave straight back, the two philosophies distinct at a glance; the bottom row holds the formula and the applications.

### 正文分点
#### The two-step route: match plus loss
The wave has to get in - the surface impedance is matched to free space, so it does not reflect; once in it must not get out - magnetic loss (ferrites, carbonyl iron) and dielectric loss (carbon based) turn the energy into heat; "gets in, cannot get out" is the whole design. Matching is tuned through electromagnetic parameters: the closer the permittivity and permeability are to air, the smaller the surface reflection; loss is read from the loss tangent, so that admitted energy becomes heat as fast as possible.

Thickness is tied to the band: thin coatings suit high frequencies and narrow bands, while low frequencies and broad bands usually need thickness or multiple layers. A single layer rarely manages thin, light, broad and strong at once, so there are impedance-gradient multilayer structures and metamaterial schemes that place absorption peaks with periodic cells.

#### Magnetic loss and dielectric loss
Magnetic-loss types are led by ferrites and carbonyl iron powder: a ferrite has high resistivity and little high-frequency eddy-current loss and suits the gigahertz order; carbonyl iron powder has high permeability and can be made thin at low frequencies, at the cost of high density, easy oxidation and a need for coating treatment. Dielectric-loss types are led by carbon black, graphite, carbon nanotubes and conductive polymers, dissipating energy through conductive networks and interfacial polarization, light and corrosion resistant; but when conduction is too strong the surface turns into a mirror and reflects the wave, so conductivity has to stay in the semiconducting window.

Engineering formulations rarely use one alone: magnetic loss covers the low frequency and thin layers, dielectric loss fills in the high frequency and the broad band, and both are mixed into resin to make a workable paint. To judge a material, first see whether it lives on magnetism or on electricity - magnetic types fear high-temperature oxidation and dielectric types fear runaway conduction.

#### How geometry and material cooperate in stealth
The faceted F-117 and the curved F-22 - shape scattering design cuts strong reflections and the absorbing material cleans the corner residue; "shape stealth takes the bulk, material stealth tops up the detail" is the true weighting of stealth engineering. The shape pushes strong returns off the incoming direction: canted planes, edge shaping and cavity treatment of inlets and cockpits all aim the return away from the other side receiver.

The material side has gates to clear: bandwidth must cover several opposing radar frequencies; thickness and weight must not drag on aerodynamics and payload; temperature and weather resistance must survive aerodynamic heating, salt fog and rain erosion - if the coating cracks and falls off, absorbency is void at once.

#### Anechoic chambers and civil branches
A microwave anechoic chamber lines all six walls with absorbing pyramids - the premise of electromagnetic compatibility testing; on the civil side phones carry ferrite sheets inside to stop radio frequency interference, and absorbing is moving into consumer electronics. The pyramids make the wave reflect repeatedly between their tips and be absorbed stage by stage, simulating free space; the lowest usable frequency of a chamber is tied to pyramid height, and the lower the frequency the taller and costlier the pyramids.

The civil side shares three features: a defined band, cramped space and no room for a shield: ferrite sheets in phones and wearables suppress interference between the radio and the wireless charging coil; millimeter-wave radar covers and brackets in cars suppress false echoes; base stations and server cabinets handle cavity resonance.

### 使用场景
**什么时候用**

- Military stealth coatings and structures, microwave anechoic chambers and test ranges, decoupling tiles inside electronics
- Millimeter-wave radar covers and antenna surroundings in cars - suppressing false echoes from cavities and brackets

**什么时候不用**

- Cabinets that must block outside interference - reflective shielding is more direct
- High-power heat-dissipation scenes - absorbing material generates heat that needs management
- The main load-bearing face of a radome that must pass waves - absorbing and wave-transparent are two designs; fix the electromagnetic function before choosing the material

### 容易混淆
- vs **emi-shielding**：The philosophical divide of reflection and absorption - shielding bounces the wave back (containing leakage or intrusion) and absorbing makes it disappear (no secondary reflection); stealth requires absorbing and a cabinet usually requires shielding.
- vs **hard-ferrite permanent ferrite**：One ferrite family, two uses - a permanent magnet ferrite stores with magnetism and an absorbing ferrite consumes with magnetism; the formulations and microstructural orientation differ completely.
- vs **electromagnetic metamaterials and metasurfaces**：Metamaterials place absorption peaks with subwavelength structural cells, thin and tunable, but narrow in band and expensive to make; absorbing material lives on the loss mechanisms of the bulk material, mature in process and broadband but on the thick side - structure tunes the wave and material eats the wave, and in practice the two are stacked together.

### 选择题
Why must radar stealth be realized by absorption rather than reflection?
- A. Reflective materials are too expensive
- B. Reflection bounces the radar wave back to the opponent receiver - detection is precisely the echo; only absorption, or scattering elsewhere, makes the echo vanish
- C. Absorbing materials are lighter
- D. Reflection is not environmentally friendly

答案: B

解析: Radar detection is by definition receiving your own transmitted echo - full reflection like a shield is a high-brightness reply; absorbing material dissipates the incoming wave into heat and the echo has no way to form, which is what makes stealth work.

### 接下来学什么
- [[emi-shielding]] —— the contrast to the reflection route
- [[hard-ferrite]] —— the other branch of the ferrite family

### 来源
- GJB stealth and absorbing material standard system (general)
- Impedance matching and loss mechanisms are general industry practice for absorbing materials (as of 2026-10)
