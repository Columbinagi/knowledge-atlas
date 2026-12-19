## 1876. Optical Diffusion Film

- id: `diffusion-film`
- 主题: `t7`

### 是什么

Optical diffusion film is an optical film doped with scattering beads or given a surface microstructure, mostly on a PET base though PC and composite structures also exist: its job is to knead point sources such as LEDs into an even area light. The beads differ in refractive index from the base, so light crossing it is refracted and reflected again and again, the directions are scrambled and the emergent light is even. It is one of the standard film layers of a liquid-crystal display backlight module, working together with the light guide plate, the prism film and the polarizer; the two core parameters by which it is judged are haze (the share of light scattered away) and transmittance (the share that gets through), which naturally pull against each other, and the industry balances them with formulations of high haze and fairly high transmission. The common form is roll stock, from tens of micrometres to two or three hundred micrometres thick, split into lower and upper diffusers by the backlight structure.

### 别名

Diffusion film, light-evening film, diffuser film

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Optical diffusion film: PET beads scatter point light into an even area light"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Diffusion film: beads turn a point into an area</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">PET + beads · scattering evens the light</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Haze against transmittance: even vs bright</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Key to LCD backlight brightness uniformity</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话

In an LCD backlight module it evens LED point light into area light — the key film for display brightness uniformity.

### 演示注解

Figure note: PET plus dispersed beads — scattering evens the light out.

### 正文分点

#### How the Beads Randomize Direction
The trick of a diffusion film hides in its beads: transparent beads of about 2–10 μm are dispersed in a resin layer, and because bead and resin differ in refractive index, light entering a bead from the resin and leaving it again bends at every interface. A beam crossing the film passes many beads, its direction is scrambled over and over, and the emergent light spreads from a point into a patch — which the eye reads as even area light. Bead size, loading and index difference set the scattering strength: big beads in large numbers scatter strongly and give high haze; fine beads in small numbers lose little light and give high brightness. The beads may be doped into a coating or dispersed through the whole base film — the former concentrates the scattering, the latter is more scratch-resistant, and each process route has its trade-off.

#### The Haze-Transmittance Trade-Off
Haze is the share of the transmitted light that is scattered, transmittance the share of the incident light that gets through the film, and the two measures are born opposed: the stronger the scattering, the more light is absorbed inside the film or reflected back to the source and the lower the transmittance. The common diffusion-film grades in the industry are haze above 90% with transmittance at the 85% grade, bead formulation and film thickness bending even and bright to an acceptable point. With too little haze the LED images cannot be hidden and bright patches appear on the screen; with too much, brightness loss is large and the backlight has to add power. That is why a diffusion film is rarely judged alone but together with the prism film: the prism redirects the scattered-back light towards the viewing direction and recovers part of the brightness, and the film stack as a whole decides the final result more than any single film's data.

#### Lower Diffuser, Upper Diffuser, Prism: The Film Stack
A liquid-crystal backlight usually carries more than one diffusion film. In the edge-lit type, LEDs feed light in from the side, the light guide plate turns it to the front, the lower diffuser first evens out the point-and-stripe pattern of the output, the prism film recovers the scattered light towards the normal and lifts brightness, and the upper diffuser corrects uniformity once more while protecting the prism layer from scratches. The direct-lit type puts the LED array behind, covers the lamp images with a diffuser plate and a high-haze diffusion film, then adds prism and upper diffuser. Haze, thickness and order of each layer are matched to the backlight structure, and when the stack changes the brightness and uniformity accounts have to be redone — a diffusion film is a matched component, not a lone haze number picked in isolation.

#### Direct-Lit versus Edge-Lit
The two backlights ask different things of the diffuser. Edge-lit puts the LEDs along the side and relies on the light guide plate to spread the light, so the module can be very thin, but the guide plate output carries stripes and is brighter near the lamp end, and the diffuser must press those non-uniformities down while losing as little brightness as possible. Direct-lit puts the LED array behind, with obvious dark zones between lamps and a limited mixing distance, so the diffuser must knead the lamp images out with high haze; too thin a film or too little haze and bright patches appear one after another. Its advantage is that no light guide is needed and local dimming is possible. With mini-LED local dimming the lamps are denser and the zones smaller, and the diffuser has to find the balance once more — able to hide the lamp images without smearing the zone boundaries.

### 使用场景

**什么时候用**

- LCD backlight module diffusion
- LED light boxes and lighting evenness
- Base film for QD enhancement film on OLED panels
- Direct-lit backlight — wide LED spacing, hidden by a high-haze diffusion film
- Ultra-thin edge-lit modules — total film thickness is limited, so the diffuser trades thin against even
- Automotive and industrial displays — long on-time and wide temperature, requiring resistance to yellowing

**什么时候不用**

- Bead size has to match film thickness (haze versus brightness trade-off)
- High haze means brightness loss — the conflict of even and bright
- Collimated illumination or anti-peep display that needs direction control — a diffuser scrambles direction, the opposite of collimated

### 容易混淆

- vs **Polarizer**：the polarizer "filters the polarization direction", the diffuser film "scatters to even out" — different functional films of a backlight module.
- vs **BOPET**：BOPET is "base film with no scattering function", diffusion film is "BOPET plus scattering beads" — base film and functional film are different levels.
- vs **Quantum dot film**：a quantum dot film converts blue light into narrow-band red and green and widens the colour gamut; a diffusion film only scrambles direction and does not touch the spectrum — "changing colour" versus "changing direction", and the two are often stacked in the same film stack.

### 选择题

How do the scattering beads of a diffusion film turn a point source into an area source?
- A. The beads interfere and widen the light waveform
- B. The beads absorb the point source and re-emit it evenly
- C. The beads split the light into seven colours and mix them again
- D. The beads refract and reflect to change direction, and after many scatters the directions are randomized — point light becomes area light

答案: D

解析: beads dispersed through the film (2–10 μm) — light meeting a bead is refracted and reflected into another direction, and after many scatters the ray directions are randomized — "point light turned into area light".

### 接下来学什么

- [[polarizer]] —— polarizer comparison
- [[bopet]] —— the PET base film extended

### 来源

- Industry consensus (as of 2026-10)
