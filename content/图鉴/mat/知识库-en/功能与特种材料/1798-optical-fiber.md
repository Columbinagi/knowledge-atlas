## 1798. Silica Optical Fiber

- id: `optical-fiber`
- 主题: `t7`

### 是什么
Silica optical fiber is an optical waveguide drawn from high-purity fused silica - the refractive index difference between core and cladding makes light travel by total internal reflection, the copper-line replacement of the optical communication age. The material body is silicon dioxide: the core is germanium-doped to raise the index and the cladding fluorine-doped or pure silica to lower it, and a difference on the order of a few thousandths suffices to lock light in the core; outside, acrylic resin or polyimide is coated for mechanical protection, and the cladding outer diameter is on the 125μm order. By core diameter and mode there are two classes: single mode with a core of about 9μm, admitting only one mode, for long haul; multimode with a core of 50μm or 62.5μm, easy to couple but with large modal dispersion, guarding in-building and data centers. It is the classic case of material and product fused in one - the purity and doping uniformity of the silica glass set the loss, and the drawing accuracy sets the geometric consistency.

### 别名
Optical fiber, G.652 conventional single-mode fiber, light-guiding fiber

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Silica optical fiber: the Ge-doped core has a higher index than the pure silica cladding so light travels by total internal reflection in a zigzag; the loss bathtub bottoms out at 1550nm near 0.2 dB/km; single mode 9μm for long haul and multimode 50μm indoors; the farther it goes the more it uses light"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Silica fiber: total-reflection express</text><text x="104" y="44" text-anchor="middle" font-size="12" fill="var(--text-3)">Cladding: pure silica</text><rect x="14" y="50" width="180" height="50" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><rect x="14" y="68" width="180" height="14" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1"/><text x="186" y="79" text-anchor="end" font-size="12" fill="var(--text-2)">Core: Ge-doped</text><path d="M14 71 L72 80 L132 69 L194 79" stroke="var(--orange)" fill="none" stroke-width="2"/><text x="104" y="94" text-anchor="middle" font-size="12" fill="var(--orange)">Total internal reflection</text><circle cx="50" cy="126" r="8" fill="none" stroke="var(--brand)" stroke-width="1.5"/><text x="50" y="146" text-anchor="middle" font-size="12" fill="var(--text-3)">Single mode 9μm: long haul</text><circle cx="110" cy="126" r="14" fill="none" stroke="var(--border)" stroke-width="1.5"/><text x="110" y="132" text-anchor="middle" font-size="12" fill="var(--text-3)">Multimode 50μm: indoor</text><line x1="240" y1="40" x2="240" y2="150" stroke="var(--border)" stroke-width="1.5"/><line x1="240" y1="150" x2="386" y2="150" stroke="var(--border)" stroke-width="1.5"/><text x="228" y="52" text-anchor="middle" font-size="12" fill="var(--text-3)">Loss</text><text x="378" y="162" text-anchor="middle" font-size="12" fill="var(--text-3)">Wavelength</text><path d="M248 58 Q275 125 308 136 Q335 141 378 72" stroke="var(--brand)" fill="none" stroke-width="2"/><text x="266" y="66" text-anchor="middle" font-size="12" fill="var(--text-3)">Rayleigh scatter↑</text><text x="362" y="64" text-anchor="middle" font-size="12" fill="var(--text-3)">IR absorb↑</text><line x1="318" y1="136" x2="318" y2="150" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 2"/><text x="318" y="148" text-anchor="middle" font-size="12" fill="var(--brand)">1550nm bottom 0.2 dB/km</text><text x="282" y="166" text-anchor="middle" font-size="12" fill="var(--text-3)">1310nm</text><text x="140" y="166" text-anchor="middle" font-size="12" fill="var(--text-2)">Long haul: single; indoor: multimode</text><text x="200" y="184" text-anchor="middle" font-size="12" fill="var(--text-3)">Drawing tower 2000°C→125μm: km speed, µm precision</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Copper ends at 100m, fiber 100km no repeater: farther, use light</text></svg>
```

### 一句话
The germanium-doped core raises the refractive index above the cladding - light moves forward in a zigzag by total internal reflection at the interface; the loss curve of silica is a bathtub, and 1550nm sits exactly at its bottom (about 0.2 dB/km); single mode 9μm runs the long-haul subsea routes and multimode 50μm guards the data buildings, and distance is the watershed.

### 演示注解
Figure note: in the cross-section at left the orange zigzag line is the light's total internal reflection path, and the two circles contrast the core diameters of single mode and multimode; at right the bathtub curve turns up at both ends and its brand-colored bottom is exactly the physical and device meeting point of the 1550nm long-haul window.

### 正文分点
#### The transmission root of total internal reflection plus low loss
The germanium-doped core raises the index and the cladding is pure silica - light moves forward by total internal reflection at the interface; silica has intrinsically very low loss in the 1310/1550nm windows (on the 0.2 dB/km order), and 1550nm is the loss valley where long-haul trunks and submarine cables all run. Three sources of loss must be told apart: at the short-wavelength end Rayleigh scattering, falling with the fourth power of wavelength; at the long-wavelength end infrared absorption, rising with wavelength; between them near 1383nm the hydroxyl absorption peak, and the early water-peak removal was exactly shaving it off. Dispersion is near zero at 1310nm and loss lowest at 1550nm, and the two windows have their own division of labor; add bending loss and splice loss, and the link budget is the final ledger.

#### Division of labor between single mode and multimode
A 9μm core single mode - one mode only, small dispersion, long haul exclusively; 50/62.5μm multimode - modal dispersion limits distance but coupling is easy, used inside data center buildings; distance is the watershed between the two. Multimode systems usually pair with an 850nm VCSEL source, and at short range both source and connectors are cheap, but the bandwidth-distance product is limited and a few hundred meters is the end; single mode pairs with a DFB laser and runs a hundred kilometers without regeneration, at the price of a dearer source and coupling (especially alignment accuracy). Sizing starts from distance: in-building and cabinet-to-cabinet look to multimode, campus and metro look to single mode; then keep a bandwidth margin, so a long-lived system can upgrade without changing cables.

#### The process miracle of the drawing tower
A preform (deposited by MCVD/OVD/VAD) is drawn in a 2000°C drawing tower into a 125μm strand at kilometer-order speed with micrometer-order diameter fluctuation - drawing accuracy directly sets transmission consistency; the coating (acrylic resin) gives mechanical protection, and the silica body is actually more brittle than steel, strong only in the surface integrity of glass. The process chain runs from rod to strand: first deposit a preform tens of millimeters in diameter, then soften and thin it in a graphite furnace, measuring the diameter with a laser gauge and adjusting while measuring, and finally two coating passes and curing done in one. Silica's theoretical strength is very high, but one microcrack on the surface lets it break under stress, so after drawing tension screening and winding with limited bend are done; screening strength and coating quality set the lifetime after cabling.

#### Cabling and installation
A bare fiber cannot be laid directly: cabling adds loose tubes, aramid yarn and a sheath, limiting tensile force and bend radius, and the fiber keeps surplus length inside the tube to accommodate thermal expansion; during installation the bend radius, pulling force and splice closure sealing all have ceilings, and going beyond them adds loss. Splicing relies on a fusion splicer's arc discharge, with splice loss typically on the 0.1dB order; the equipment room side uses movable connectors, and cleanliness is the biggest killer - one speck of dust worsens return loss and insertion loss. Acceptance checks both ends: an OTDR measures the attenuation curve and event points, and a source and power meter confirm the total link loss - however good the material, poor installation wastes it.

### 使用场景
**什么时候用**

- Long-haul trunks, submarine cables, FTTH access - large-bandwidth long-distance transmission
- Industrial sensing (distributed temperature and vibration measurement), medical endoscope imaging
- Backbone and access of data centers and metro networks (mostly single mode, multimode indoors)
- Communication monitoring on power and railway rights of way sharing a cable (optical fiber composite overhead ground wire, composite cable forms)

**什么时候不用**

- Cost-sensitive short reach at the edge - copper is cheaper
- Mobile scenes with a tiny bend radius - bend-insensitive fiber or plastic optical fiber
- Robot joints and consumer electronics that bend repeatedly - switch to plastic optical fiber or bend-insensitive specialty fiber
- Strong radiation environments (reactor islands, space) - ordinary silica fiber darkens, and radiation-hardened specialty fiber is needed

### 容易混淆
- vs **quartz-glass**：The relation of material and product - fused silica is the SiO2 material (crucibles, windows), and silica optical fiber is the product that draws it into a waveguide with a precisely controlled index profile; doping design and geometric precision are the soul of the fiber.
- vs **cu**：The duel of copper cable and fiber - copper tops out at gigabit and a hundred meters, single-mode fiber does Tbps class over a hundred kilometers without regeneration; the bigger and farther it goes, the more it must use light.
- vs **plastic optical fiber**：The other cheap route for short reach - plastic fiber has a coarse core (the 1mm order) and cheap connectors, but its loss is large at the 0.1–0.2dB per meter order, enough only for a few meters to a few tens of meters; silica fiber's loss is two or three orders of magnitude lower, and that carries long distance and high speed. Short reach looks at cheapness, long reach at loss.

### 选择题
The decisive factor in choosing the 1550nm wavelength window for long-haul communication is?
- A. Silica glass has the lowest intrinsic loss in this window (about 0.2 dB/km) - Rayleigh scattering falls with wavelength and infrared absorption rises with it, and 1550nm is where the two hand over the lowest point
- B. Lasers are cheaper
- C. The fiber is thinner
- D. Immunity to electromagnetic interference

答案: A

解析: The loss curve of fiber is like a bathtub - short wavelengths are lifted by Rayleigh scattering, long wavelengths by infrared absorption, and 1550nm sits right at the bottom; the erbium-doped fiber amplifier (EDFA) also happens to work in this window, and physics and device met head-on at 1550nm.

### 接下来学什么
- [[quartz-glass]] —— the boundary of the fiber's parent material
- [[gaas]] —— the brother at the other end of optical communication (the laser)

### 来源
- GB/T 9771 and related standard systems for telecommunication single-mode optical fiber (general)
