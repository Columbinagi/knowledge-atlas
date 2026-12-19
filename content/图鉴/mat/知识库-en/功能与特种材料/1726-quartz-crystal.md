## 1726. Quartz Crystal

- id: `quartz-crystal`
- 主题: `t7`

### 是什么
Quartz crystal is a natural or man-grown α-quartz single crystal — its piezoelectric stability is what defines every tick of every second: the 32768 Hz of a watch, the clock of a PC motherboard and the frequency reference of a sensor all come from a slice of it. Its crystal structure has no center of symmetry, hence the piezoelectric effect: apply a voltage and the plate deforms, and the deformation in turn produces charge; coupled in both directions it makes a mechanical resonator of extremely high Q. The natural frequency of the plate is set by cut and thickness, so slicing quartz to the right size, adding electrodes and packaging it gives a crystal unit. The clock references of electronic watches, motherboards, communication equipment and instruments almost all start from such a slice of quartz. Industry ships it as crystal plate, resonator, oscillator (temperature-compensated or oven-controlled) and filter.

### 别名
Rock crystal, quartz plate, AT-cut crystal, quartz for crystal units

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Quartz crystal schematic: a piezoelectric resonator of very high Q sets the time and frequency reference, and 32768 Hz goes through 15 binary divider stages to a 1 Hz second signal; yearly aging is only ±1–5 ppm and ±0.5 ppm after temperature compensation, three orders of magnitude more accurate than a ceramic resonator; the cut sets the drift and the AT cut is flattest"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Quartz: cut one slice, get a clock</text><rect x="20" y="44" width="110" height="30" rx="6" fill="var(--brand)"/><text x="75" y="63" text-anchor="middle" font-size="12" fill="var(--on-brand)">32768 Hz XO</text><line x1="130" y1="59" x2="140" y2="59" stroke="var(--border)" stroke-width="1.5"/><polygon points="140,54 140,64 148,59" fill="var(--border)"/><rect x="148" y="44" width="104" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="200" y="63" text-anchor="middle" font-size="12" fill="var(--text-2)">÷2 × 15 stages</text><line x1="252" y1="59" x2="262" y2="59" stroke="var(--border)" stroke-width="1.5"/><polygon points="262,54 262,64 270,59" fill="var(--border)"/><rect x="270" y="44" width="96" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="318" y="63" text-anchor="middle" font-size="12" fill="var(--text-2)">1 Hz second tick</text><text x="200" y="92" text-anchor="middle" font-size="12" fill="var(--text-3)">2¹⁵ = 32768 — 15 stages → 1 Hz</text><rect x="30" y="112" width="56" height="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="30" y="120" width="56" height="28" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="58" y="138" text-anchor="middle" font-size="12" fill="var(--on-brand)">Quartz</text><rect x="30" y="148" width="56" height="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="100" y="126" text-anchor="start" font-size="12" fill="var(--text-2)">Piezo ↔ mechanical</text><text x="100" y="142" text-anchor="start" font-size="12" fill="var(--text-3)">Q 10⁵–10⁶ narrow peak</text><text x="100" y="158" text-anchor="start" font-size="12" fill="var(--text-3)">Shock-shy · 573°C</text><line x1="230" y1="112" x2="230" y2="180" stroke="var(--border)" stroke-width="1"/><text x="244" y="128" text-anchor="start" font-size="12" fill="var(--text-2)">Quartz: ±1–5 ppm/yr</text><text x="244" y="146" text-anchor="start" font-size="12" fill="var(--text-2)">TCXO: ±0.5 ppm</text><text x="244" y="164" text-anchor="start" font-size="12" fill="var(--text-3)">Ceramic: ±0.5%</text><text x="244" y="182" text-anchor="start" font-size="12" fill="var(--brand)">5000 ppm — far off</text><text x="104" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">AT cut: flattest at room temp</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Accuracy: quartz · cost: ceramic · no rival</text></svg>
```

### 一句话
Piezoelectric resonance with a Q of 10⁵–10⁶ makes the resonance peak very narrow, which is what keeps frequency steady — 32768 Hz is exactly 2¹⁵ and fifteen binary divider stages are the simplest way down to a 1 second tick; aging of ±1–5 ppm a year and ±0.5 ppm after temperature compensation, three orders of magnitude more accurate than a ceramic resonator — cut one slice of quartz and you have a clock.

### 演示注解
Figure note: the divider chain at the top is where the number 32768 comes from; the electrode-plate sandwich at lower left is the piezoelectric resonator itself, and the accuracy comparison on the right shows that accuracy is the real moat.

### 正文分点
#### The cut decides everything
Beyond the piezoelectric effect, the killer feature of quartz is frequency-temperature stability: different crystal-direction cuts (AT cut, BT cut and so on) have completely different frequency-temperature coefficients — the AT cut has a flat drift curve near room temperature and is the standard cut for crystal units.
Frequency is set by plate thickness (thin means high frequency) — cut one slice of quartz and you have a clock; industrial crystals are all grown artificially by the hydrothermal method in an autoclave, because natural rock crystal carries too many impurities and twins and is not consistent enough.
Besides the AT cut there are the BT and SC cuts: BT suits higher frequency bands, and SC adds stress compensation with higher stability but a harder process. The difference between cuts shows up directly on the drift curve.

#### Why it is a time and frequency reference
The quality factor Q is in the 10⁵–10⁶ class — the resonance peak is very narrow, which is what keeps frequency steady; yearly aging is ±1–5 ppm, and with temperature compensation (TCXO) it reaches the ±0.5 ppm class — accuracy is the moat that cannot be replaced.
The opposite face is the ceramic resonator (PZT): more than half the price but only ±0.5% (5000 ppm) accuracy — demand accuracy and use crystal, demand cheap and use ceramic.
High Q brings not only accuracy but low phase noise and strong frequency selectivity. Aging comes mainly from release of package stress, change of electrode material and contaminant adsorption, so the hermeticity of the crystal unit and process cleanliness directly decide how the years go. The substitute is the MEMS silicon oscillator: impact-resistant, small and fast to start, but its phase noise and long-term stability usually still cannot catch quartz.

#### Boundaries
Shy of impact and vibration (the plate cracks, the frequency jumps), and above 573°C an α-β phase change occurs and piezoelectricity fails — high-vibration situations use MEMS or add a buffering structure.
Mechanical brittleness comes first: the plate is thin, and a drop, vibration or excessive drive level can crack it or make the frequency jump; in high-vibration situations either switch to MEMS or add buffering and keep the crystal unit away from load points. The circuit boundary is easily overlooked: the nominal frequency is specified at a given load capacitance, so changing the oscillator circuit without re-matching will shift it. The thermal boundary is the phase change above 573°C, and the thermal stress of soldering and packaging also brings frequency shift and faster aging.

#### Which numbers matter in selection
Clock selection starts with four numbers: nominal frequency, total frequency tolerance (including initial deviation, temperature, voltage and load effects), yearly aging and operating temperature range. A passive crystal unit must work with the oscillator circuit inside the chip and match its load capacitance; an active oscillator packages the circuit together and outputs a clock directly, which saves trouble but costs more and draws more power. Then look at package and reliability: size, hermeticity, impact resistance, start-up time and phase noise. The 32.768 kHz used for RTC is the most power-sensitive, so choose a low-drive, low-load-capacitance type and also calculate the negative resistance of start-up instead of looking only at initial accuracy.

### 使用场景
**什么时候用**

- Clock crystals (32.768 kHz for watches, MCU main clock), reference frequency sources, QCM mass sensors
- Automotive and industrial clocks working over a wide temperature range (TCXO compensation required)
- Devices that use the piezoelectric effect, such as ultrasonic transducers and filters

**什么时候不用**

- Strong vibration and impact environments — the mechanical life of the plate is limited
- Low-cost timing with no accuracy requirement — ceramic resonator or RC
- Clocks that must be integrated monolithically with silicon processes (MEMS or on-chip RC fit better)

### 容易混淆
- vs **Ceramic resonator**：quartz single crystal vs PZT ceramic — three orders of magnitude of accuracy apart and more than half the price apart; what is sold as a ceramic crystal is in fact a resonator, not a crystal.
- vs **Quartz glass**：amorphous vs single-crystal state — glass handles optics and heat, the single crystal handles piezoelectricity and frequency; both are SiO2, and form decides use.
- vs **MEMS silicon oscillator**：a silicon micromechanical resonator plus compensation circuitry, impact-resistant, small and fast to start; quartz still wins on phase noise and long-term stability — consumer goods look at shock resistance, instruments and communications look at quartz.

### 选择题
Electronic watches all use a 32768 Hz quartz crystal. Why this frequency?
- A. 2 to the 15th power, so the fewest divider stages take it down to 1 Hz
- B. It is the frequency the human body is most sensitive to
- C. Quartz only vibrates at this frequency
- D. 32768 is the international standard second

答案: A

解析: 32768 = 2¹⁵, and fifteen binary divider stages are the cleanest way to divide the crystal frequency down to a 1 second tick — the simplicity of digital circuits is what made this number the common language of watches worldwide.

### 接下来学什么
- [[pzt]] —— piezoelectric ceramics, the energy-conversion side
- [[quartz-glass]] —— the amorphous form of SiO2

### 来源
- A quartz α-β phase change at 573°C, the drift behaviour of the AT cut and a Q of 10⁵–10⁶ are the common position of the time and frequency device industry (as of 2026-10)
- 32.768 kHz and the binary divider design are the historical standard of the electronic watch industry
